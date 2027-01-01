// Lo que comparten todas las pruebas: abrir la portada en un Chrome de verdad y cerrarlo siempre.
import puppeteer from 'puppeteer-core'
import { rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { strict as assert } from 'node:assert'
// Si la prueba tarda de más y la detienen, también cierra y limpia.
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => process.exit(1))
export { assert }
// Al terminar la prueba, pase lo que pase, cierra un Chrome abierto aparte y borra su perfil temporal.
export const alSalir = (chrome) => process.on('exit', () => {
  const p = chrome.process(), perfil = p?.spawnargs.find((a) => a.startsWith('--user-data-dir='))?.slice(16)
  p?.kill('SIGKILL')
  if (/puppeteer_dev_chrome_profile/.test(perfil)) try { rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 60 }) } catch { /* si aún lo ocupa, el sistema lo limpia después */ }
})
export const espera = (n) => new Promise((r) => setTimeout(r, n))
// Dice qué se comprobó y termina: un navegador que tarda en cerrar no deja la prueba esperando.
export const fin = (dice, mal = 0) => { console.log(dice); process.exit(mal) }
export const direccion = process.env.URL || pathToFileURL(process.cwd() + '/docs/index.html').href
export async function abre(ruta = '', { w = 1440, h = 810, dpr = 1, movil = false, q = '?nivel=2', quieto = false, args = [], lista = true, guia = false } = {}) {
  const chrome = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-first-run', '--disable-background-networking', '--ignore-gpu-blocklist', '--allow-file-access-from-files', ...args] })
  // Pase lo que pase con la prueba, el navegador se cierra con ella: él y sus procesos auxiliares, que son su mismo grupo.
  const proceso = chrome.process()
  // El perfil temporal de Chrome pesa unos 20 MB y, al cerrarlo a la fuerza, nadie lo borraría.
  const perfil = proceso.spawnargs.find((a) => a.startsWith('--user-data-dir='))?.slice(16)
  const limpia = () => { try { if (/puppeteer_dev_chrome_profile/.test(perfil)) rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 60 }) } catch { /* si Chrome aún lo ocupa, el sistema lo borra después */ } }
  const mata = () => {
    try { process.kill(-proceso.pid, 'SIGKILL') } catch { proceso.kill('SIGKILL') }
    // Sus tuberías abiertas no dejarían terminar la prueba.
    proceso.stdout?.destroy(); proceso.stderr?.destroy()
    limpia()
  }
  process.on('exit', mata)
  const p = await chrome.newPage(), errores = []
  // Las pruebas entran sin bienvenida; de que suene una sola vez se encarga «visita», en la portada.
  await p.evaluateOnNewDocument(() => { try { sessionStorage.setItem('museo:saludos', 'no') } catch { /* sin memoria */ } })
  // La invitación al recorrido estorbaría a las demás; «guia» sí la revisa.
  if (!guia) await p.evaluateOnNewDocument(() => { try { localStorage.setItem('museo:guia', '{"no":1}') } catch { /* sin memoria */ } })
  await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr, isMobile: movil, hasTouch: movil })
  if (quieto) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  p.on('pageerror', (e) => { errores.push(e.message); console.log('error', e.message.slice(0, 300), (e.stack || '').split('\n')[1]) })
  p.on('console', (m) => { if (m.type() === 'error') { errores.push(m.text()); console.log(m.text().slice(0, 400)) } })
  p.on('requestfailed', (r) => { if (!/ERR_ABORTED/.test(r.failure()?.errorText)) errores.push('no cargó ' + r.url().slice(-70)) })
  const t = Date.now(); await p.goto(direccion + q + (ruta ? '#' + ruta : ''), { waitUntil: 'domcontentloaded', timeout: 60000 })
  if (lista) await p.waitForFunction(() => /completa|fotos/.test(document.body.className), { timeout: 40000 })
  const di = (f, ...a) => p.evaluate(f, ...a)
  return {
    p, errores, di, tarda: Date.now() - t,
    async cierra() { await Promise.race([chrome.close().catch(() => {}), espera(1500)]); mata() },
    // Centro y radio de una esfera, en pantalla.
    lugar: (id) => di((id) => { const r = document.querySelector(`.mundo[data-sala=${id}] .esfera`).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, r: r.width / 2 } }, id),
    foco: () => di(() => globalThis.museo?.foco ?? document.getElementById('inicio').dataset.foco),
    async toca(q, ms = 0) { const e = await p.waitForSelector(q, { visible: true }), b = await e.boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); if (ms) await espera(ms) },
  }
}
