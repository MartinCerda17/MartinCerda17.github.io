// La guía es igual en las cinco páginas, y aquí se cuida lo que comparten: quien llega por un enlace o un código sale primero del recorrido
// y luego de la sala, el sello no necesita que el navegador guarde nada y el teclado no se queda pegado ni pierde su lugar.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'
import { assert, espera, fin } from './base.mjs'
import { MUSEO } from '../taller/guias/museo.mjs'
const LLEGA = {
  museo: ['mesozoico', 'inicio'], meridiano: ['pais/JPN', 'dinos/tyrannosaurus', 'historia/cartago/-218', 'estados/MEX/jalisco'], mesozoico: ['stegosaurus', 'stegosaurus/cerca', 'clase'],
  botanica: ['jacaranda', 'sauce/planta', 'herbario'], espacio: ['saturno', 'suceso/eclipse-mexico-1991', 'mundos'],
}
const chrome = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-first-run', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--mute-audio'] }); process.on('exit', () => chrome.process()?.kill('SIGKILL'))
const mal = [], ANTES = 'data:text/html,<title>antes</title>antes'
async function pagina(id, antes, movil) {
  const s = MUSEO[id], p = await (await chrome.createBrowserContext()).newPage(), q = id === 'meridiano' ? '?pruebas' : '?nivel=0'
  await p.setViewport(movil ? { width: 390, height: 844, isMobile: true, hasTouch: true } : { width: 1100, height: 700 }); p.on('pageerror', (e) => mal.push(`${id}: ${e.message}`))
  await p.evaluateOnNewDocument(() => { try { sessionStorage.setItem('museo:saludos', 'no'); sessionStorage.setItem('espacio:entro', '1') } catch { /* sin memoria */ } }); if (antes) await p.evaluateOnNewDocument(antes)
  const lista = () => p.waitForFunction((x) => { try { return !!(0, eval)(x) } catch { return false } }, { timeout: 40000 }, s.listo)
  return { p, G: (x) => p.evaluate((g, x) => (0, eval)(`${g}.${x}`), s.G, x), cuando: (x, n) => p.waitForFunction((g, x) => { try { return !!(0, eval)(`${g}.${x}`) } catch { return false } }, { timeout: 12000 }, s.G, x).catch(() => { throw new Error(n) }), async va(r) { await p.goto(pathToFileURL(path.resolve('..', s.carpeta, 'docs/index.html')).href + q + (r ? '#' + r : ''), { waitUntil: 'load', timeout: 60000 }); await lista() }, cierra: () => p.browserContext().close() }
}
const prueba = async (n, f) => { try { await f() } catch (e) { mal.push(`${n}: ${e.message.split('\n')[0]}`) } }
// 1. Con una dirección directa: el primer «atrás» quita el recorrido y el que sigue sale, sin pasos de más.
async function directo(id) {
  if (!fs.existsSync(path.resolve('..', MUSEO[id].carpeta))) return console.log('sin la carpeta', MUSEO[id].carpeta)
  await Promise.all(LLEGA[id].map((r) => prueba(`${id}/#${r}`, async () => {
    const { p, G, cuando, va, cierra } = await pagina(id, () => { try { localStorage.setItem('museo:guia', '{"no":1}') } catch { /* sin memoria */ } })
    try {
      await p.goto(ANTES); await va(r); await espera(1500); await G('empieza()'); await cuando('paso === 0', 'el recorrido no empezó'); await p.waitForSelector('.guiaT.ve'); await espera(1500)
      await p.goBack(); await espera(900); assert.notEqual(await p.title(), 'antes', '«atrás» se salió de la sala con el recorrido abierto'); assert.equal(await G('capas'), 0, '«atrás» no cerró el recorrido')
      // Lo que haya quedado abierto se cierra a su paso; a lo mucho son tres cosas.
      let n = 0; while (n < 3 && (await p.title()) !== 'antes') { await p.goBack().catch(() => {}); await espera(700); n++ } assert.equal(await p.title(), 'antes', 'después del recorrido no se puede salir')
    } finally { await cierra() }
  })))
}
// Con la guía abierta alguien se va a otra página y regresa: «adelante» vuelve a abrir la guía y luego llega a esa página.
const adelante = (id) => fs.existsSync(path.resolve('..', MUSEO[id].carpeta)) && prueba('adelante en ' + id, async () => {
  const { p, G, cuando, va, cierra } = await pagina(id), OTRA = 'data:text/html,<title>otra</title>otra'
  try {
    await va(''); await espera(1200); await G('abre()'); await cuando('hoja', 'no abrió la hoja'); await espera(700); await p.goto(OTRA); await p.goBack(); await p.waitForFunction((x) => { try { return !!(0, eval)(x) } catch { return false } }, { timeout: 40000 }, MUSEO[id].listo); await espera(1800)
    if (await G('capas')) { await p.goBack(); await espera(1200) } assert.equal(await G('capas'), 0, 'la guía no se cerró')
    await p.goForward(); await espera(1200); assert.equal(await p.title() === 'otra' ? 1 : await G('capas'), 1, '«adelante» no abrió la guía'); if ((await p.title()) !== 'otra') { await p.goForward(); await espera(1200) } assert.equal(await p.title(), 'otra', '«adelante» no llega a la otra página')
  } finally { await cierra() }
})
// 2. Con la memoria del navegador bloqueada también hay sello.
const sinMemoria = () => prueba('sin memoria', async () => {
  const { p, G, cuando, va, cierra } = await pagina('museo', () => { for (const n of ['localStorage', 'sessionStorage']) Object.defineProperty(window, n, { get() { throw new DOMException('no', 'SecurityError') } }) })
  try {
    await va(''); await G('empieza()'); for (let i = 0, n = await G('pasos.length'); i < n; i++) { await cuando(`paso === ${i}`, 'no llegó al paso ' + (i + 1)); await espera(500); await p.evaluate(() => document.querySelector('.guiaT [data-guia=sigue]').click()) }
    await cuando('hoja', 'no abrió la hoja al terminar'); assert.match(await p.$eval('.guiaH h2', (e) => e.textContent), /lograste/i, 'no felicita'); assert.equal((await p.$$('.guiaH .s.ya, .guiaH .sello.ya')).length || (await p.$eval('.guiaH', (e) => +/1 de 5/.test(e.textContent))), 1, 'no puso el sello')
  } finally { await cierra() }
})
// 3. Soltar una tecla con el foco en la tarjeta la suelta de verdad.
const tecla = (id, lee) => prueba('tecla pegada en ' + id, async () => {
  const { p, G, cuando, va, cierra } = await pagina(id)
  try {
    await va(''); await G('empieza()'); await cuando('paso === 0', 'no empezó'); await espera(1500); await p.evaluate(() => document.activeElement.blur()); await p.keyboard.down('d'); await espera(400); await p.focus('.guiaT .gSigue'); await p.keyboard.up('d'); await espera(300)
    await G('cierra()'); await espera(1500); const a = await p.evaluate(lee); await espera(1200); const b = await p.evaluate(lee); assert(Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.5, `la cámara camina sola, de ${a} a ${b}`)
  } finally { await cierra() }
})
// 4. La invitación espera a quien está en sus botones, y «Ahora no» deja el foco en «Guía».
const invitacion = () => prueba('invitación', async () => {
  const { p, va, cierra } = await pagina('museo', () => { const s = window.setTimeout; window.setTimeout = (f, ms, ...a) => s(f, ms === 24000 ? 1200 : ms, ...a) })
  try {
    await va(''); await p.waitForSelector('.guiaI.ve', { timeout: 20000 }); await p.focus('.guiaI [data-guia=no]'); await espera(2800); assert(await p.$('.guiaI.ve'), 'se quitó con el foco adentro')
    await p.keyboard.press('Enter'); await espera(300); assert.deepEqual(await p.evaluate(() => [!!document.querySelector('.guiaI'), document.activeElement.dataset.guia]), [false, 'boton'], '«Ahora no» perdió el foco')
    await p.evaluate(() => localStorage.clear()); await va(''); await p.reload({ waitUntil: 'load' }); await p.waitForSelector('.guiaI.ve', { timeout: 20000 }); await espera(2200); assert(!(await p.$('.guiaI')), 'sin nadie en sus botones, no se quitó')
  } finally { await cierra() }
})
// Unas cuantas ventanas a la vez: cada una dibuja en 3D.
const de = process.argv[2] // museo (con Meridiano), mesozoico, botanica, espacio o comun
for (const l of [['museo', 'meridiano'], ['mesozoico'], ['botanica'], ['espacio']]) if (!de || l[0] === de) await Promise.all(l.flatMap((id) => [directo(id), adelante(id)]))
if (!de || de === 'comun') await Promise.all([sinMemoria(), invitacion(), tecla('botanica', () => [jardin.P.cam.actual.x, jardin.P.cam.actual.z]), tecla('mesozoico', () => [meso.V.cam.actual.x, meso.V.cam.actual.z])])
assert.deepEqual(mal, []); const n = Object.entries(LLEGA).filter(([id]) => !de || id === de || (de === 'museo' && id === 'meridiano')).flatMap((x) => x[1]).length
fin([n && `${n} llegadas directas salen primero del recorrido, y «adelante» la vuelve a abrir`, (!de || de === 'comun') && 'sello sin memoria, teclas y foco de la invitación'].filter(Boolean).join(' · ') + ' OK')
