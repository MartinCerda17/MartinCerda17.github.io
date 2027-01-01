// Las fotos de la Guía y del Cuaderno: abre cada sala de verdad y la retrata. Quedan en fuentes/guias, listas para el PDF.
//   node taller/guias/fotos.mjs            todas
//   node taller/guias/fotos.mjs espacio    solo las que empiezan así; con «=espacio», solo esa
// Las cinco carpetas deben estar juntas y compiladas. Comercio necesita servidor: Meridiano se abre con el suyo.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'
const SALE = path.resolve('fuentes/guias'), pide = process.argv.slice(2), espera = (n) => new Promise((r) => setTimeout(r, n))
import { MUSEO } from './museo.mjs'
import { SALAS } from './salas.mjs'
import { FOTOS } from './tomas.mjs'
const docs = (s) => (s === 'Meridiano' ? atlas.url.replace(/\/$/, '') + '/' : pathToFileURL(path.resolve('..', s, 'docs/index.html')).href)
const DATOS = SALE + '/planos.json', PLANOS = {}
const MARCAS = Object.fromEntries(SALAS.flatMap((s) => s.hojas.flat().filter((x) => x.plano).map((x) => [x.plano.foto, x.plano.partes.map((p) => p[2])])))
const van = Object.entries(FOTOS).filter(([n]) => !pide.length || pide.some((p) => (p[0] === '=' ? n === p.slice(1) : n.startsWith(p))))
let atlas = null
if (van.some(([, f]) => f.sala === 'Meridiano')) { const { serve } = await import('../../../Meridiano/scripts/servidor.mjs'), aqui = process.cwd(); process.chdir('../Meridiano'); atlas = await serve(); process.chdir(aqui) }
const LISTO = Object.fromEntries(Object.values(MUSEO).map((s) => [s.carpeta, s.listo]))
const chrome = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-first-run', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--mute-audio', '--disable-background-timer-throttling'] })
try {
  // De tres en tres: más ventanas a la vez saturan la tarjeta gráfica y los dibujos llegan tarde.
  await Promise.all([0, 1, 2].map(async () => { while (van.length) {
    const [n, f] = van.shift(), roto = []
    try {
    const w = f.w || 1366, h = f.h || 768, p = await (await chrome.createBrowserContext()).newPage()
    await p.evaluateOnNewDocument(() => { sessionStorage.setItem('museo:saludos', 'no'); sessionStorage.setItem('espacio:entro', '1'); localStorage.setItem('museo:guia', '{"no":1}') })
    await p.setViewport({ width: w, height: h, deviceScaleFactor: f.dpr || 1.5, isMobile: !!f.movil, hasTouch: !!f.movil }); p.on('pageerror', (e) => roto.push(e.message))
    await p.goto(docs(f.sala) + (f.q || '') + (f.ruta ? '#' + f.ruta : ''), { waitUntil: 'load', timeout: 60000 })
    // Primero que la sala diga que está lista y después el tiempo para que se acomode: con la computadora ocupada, solo contar segundos sale mal.
    const cuando = (q, que) => q && p.waitForFunction((x) => { try { return !!(0, eval)(x) } catch { return false } }, { timeout: 30000 }, q).catch(() => { throw new Error(`no llegó a verse ${que} en 30 segundos`) })
    await cuando(LISTO[f.sala], 'la sala'); await espera(f.ms || 4000); await cuando(f.antes, 'lo de «antes»')
    if (f.saca) { await p.addStyleTag({ content: `${f.saca}{display:none!important}${f.css || ''}` }); await p.evaluate(() => dispatchEvent(new Event('resize'))); await espera(600) }
    if (f.haz) { await p.evaluate(f.haz); await espera(f.luego || 1200) }
    await cuando(f.lista, 'lo de «lista»')
    if (f.quita) { await p.addStyleTag({ content: `${f.quita}{visibility:hidden!important;transition:none!important}` }); await espera(400) }
    // Solo cuenta lo que de verdad se ve y cae dentro de la foto; si algo todavía no llega, se le espera.
    const visto = new Set(); let lugares = null; for (let k = 0; f.plano && k < 40; k++) {
      lugares = await p.evaluate((l) => l.map(([s, ax, ay]) => { for (const e of document.querySelectorAll(s)) { const r = e.getBoundingClientRect(), x = r.x + r.width * ax, y = r.y + r.height * ay, al = ay > 0 && ay < 1 ? (ax === 1) - (ax === 0) : 0; if (r.width && x >= 0 && x <= innerWidth && y >= 0 && y <= innerHeight && e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return [+((x / innerWidth) * 100 + al * 1.9).toFixed(1), +((y / innerHeight) * 100).toFixed(1)] } return s }), MARCAS[n])
      lugares.forEach((x, i) => Array.isArray(x) && visto.add(i)); if (lugares.every(Array.isArray)) break; await espera(500)
    }
    // Si un número ya no tiene dónde ir, se queda la foto anterior hasta que se corrija.
    const sin = (lugares || []).filter((x, i) => typeof x === 'string' && (visto.size === lugares.length || !visto.has(i))); if (sin.length) throw new Error(`ya no se encuentra ${sin.map((x) => `«${x}»`).join(', ')}; corrige su lugar en taller/guias/textos`)
    if (lugares) PLANOS[n] = lugares
    const c = f.corta, png = await p.screenshot({ encoding: 'base64', ...(c && { clip: { x: c[0], y: c[1], width: c[2], height: c[3] } }) }), an = f.an || 1000
    // La hoja mide 8.5 pulgadas: 1,000 puntos de ancho se ven bien impresos y pesan poco.
    const q = await chrome.newPage(); const jpg = await q.evaluate(async (b, an, c, k) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const e = document.createElement('canvas'); e.width = an; e.height = Math.round((an * i.height) / i.width); const x = e.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, e.width, e.height); return e.toDataURL('image/jpeg', k).split(',')[1] }, png, an, 0, f.k || (f.plano ? 0.56 : 0.5)); await q.close()
    fs.writeFileSync(`${SALE}/${n}.jpg`, Buffer.from(jpg, 'base64')); console.log(n, Math.round((jpg.length * 0.75) / 1000), 'kB'); await p.browserContext().close()
    } catch (e) { process.exitCode = 1; console.log(`Error: ${n}: ${e.message}${roto.length ? ` · la sala dijo: ${roto[0]}` : ''}`) }
  } }))
  // Se vuelve a leer al final: si se toman fotos en dos ventanas a la vez, ninguna borra lo de la otra.
  fs.writeFileSync(DATOS, JSON.stringify({ ...(fs.existsSync(DATOS) && JSON.parse(fs.readFileSync(DATOS))), ...PLANOS }))
} finally { await Promise.race([chrome.close(), espera(2000)]); chrome.process()?.kill('SIGKILL'); atlas?.server.close(); atlas?.server.closeAllConnections() }
process.exit(process.exitCode || 0)
