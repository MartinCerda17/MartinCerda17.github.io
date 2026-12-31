// Una visita por la portada y las salas: cada bienvenida suena una sola vez, y nunca a quien no la quiere. Usa las carpetas vecinas o, con URL, el sitio publicado.
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import puppeteer from 'puppeteer-core'
import { assert, espera, fin } from './base.mjs'
const CARPETA = { meridiano: 'Meridiano', mesozoico: 'Mesozoico', botanica: 'Botanica', espacio: 'Espacio' }, TIPO = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', m4a: 'audio/mp4' }
for (const c of Object.values(CARPETA)) if (!process.env.URL && !fs.existsSync(`../${c}/docs/index.html`)) fin('sin la carpeta ' + c)
// Las mismas rutas que en línea: la portada en la raíz y cada sala en su carpeta.
const servidor = http.createServer((q, r) => {
  const [, a, ...z] = decodeURIComponent(new URL(q.url, 'http://x').pathname).split('/'), f = path.resolve(CARPETA[a] ? `../${CARPETA[a]}/docs` : 'docs', (CARPETA[a] ? z.join('/') : [a, ...z].join('/')) || 'index.html')
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'content-type': TIPO[f.split('.').pop()] || 'application/octet-stream', 'content-length': fs.statSync(f).size }); fs.createReadStream(f).pipe(r)
})
await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok)); const U = process.env.URL || `http://localhost:${servidor.address().port}/`
// La regla real de Chrome: sin un toque, nada suena.
const chrome = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-first-run', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=document-user-activation-required'] }); process.on('exit', () => chrome.process()?.kill('SIGKILL'))
const errores = []
// Cada persona llega con el navegador limpio. Se pregunta sin «gesto», porque las consultas de puppeteer cuentan como un toque.
async function persona() {
  const x = await chrome.createBrowserContext(), p = await x.newPage(), c = await p.createCDPSession(); await p.setViewport({ width: 1280, height: 720 }); p.on('pageerror', (e) => errores.push(e.message)); p.on('response', (r) => { if (r.status() >= 400) errores.push(r.status() + ' ' + r.url()) })
  await p.evaluateOnNewDocument(() => { const f = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { const q = f.call(this), n = location.pathname + this.src.split('/').pop().split('.')[0]; q.then(() => localStorage.setItem('dicho', (localStorage.getItem('dicho') || '') + n + ' '), () => {}); return q } })
  const ve = async (f, ...a) => { const r = await c.send('Runtime.evaluate', { expression: `(${f})(${a.map((x) => JSON.stringify(x)).join(',')})`, returnByValue: true, awaitPromise: true, userGesture: false }); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description); return r.result.value }
  const hasta = async (f) => { for (let i = 0; i < 300; i++) { if (await ve(f).catch(() => 0)) return; await espera(120) } throw Error('no llegó: ' + f) }
  const lista = { '': () => /completa|fotos/.test(document.body.className), mesozoico: () => window.meso?.M?.listo && document.getElementById('viaje').hidden, botanica: () => window.jardin?.P?.listo, meridiano: () => window.qa?.music, espacio: () => window.espacio?.listo }
  const clic = async (q) => { const r = await ve((q) => { const r = document.querySelector(q).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, q); await p.mouse.click(...r) }
  return {
    p, ve, clic, toca: (x, y) => p.mouse.click(x, y), habla: () => ve(() => (globalThis.museo?.S ?? globalThis.meso?.audio ?? globalThis.jardin?.S ?? qa.music).habla),
    dicho: () => ve(() => { const d = localStorage.getItem('dicho') || ''; localStorage.removeItem('dicho'); return d.trim() }),
    async abre(id, cola = '?nivel=0') { await p.goto(U + (id && id + '/') + cola, { waitUntil: 'domcontentloaded' }); await hasta(lista[id]) },
    async entra(id) { await ve((id) => museo.acerca(id), id); await espera(500); await clic('.ficha.abierta a[data-entra]'); await hasta(`() => location.pathname === '/${id}/'`); await hasta(lista[id]) },
    // Qué tan fuerte sonaba la música justo antes de irse, comparada con lo que sonaba al tocar el botón.
    escucha: () => ve(() => { const c = museo.S.reloj, a = c.createAnalyser(), f = new Float32Array(8192), mide = () => { a.getFloatTimeDomainData(f); return Math.hypot(...f.filter((_, i) => i % 4 === 0)) }; a.fftSize = 8192; museo.S.prueba(a); let antes = 0; const i = setInterval(() => (antes = Math.max(antes, mide())), 120); addEventListener('click', () => clearInterval(i), { once: true, capture: true }); addEventListener('pagehide', () => localStorage.setItem('despedida', mide() / antes)) }),
    async atras() { await p.goBack({ waitUntil: 'domcontentloaded' }); await hasta(lista['']) },
  }
}
await Promise.all([
  async () => {
    const n = await persona(); await n.abre(''); await espera(700); assert.equal(await n.dicho(), '', 'habló antes del primer toque')
    // El primer toque es una esfera: la bienvenida sigue, y su texto se ve cuando están todas.
    await n.clic('.mundo[data-sala=mesozoico] .esfera'); await espera(1400); assert.deepEqual(await n.ve(() => [museo.foco, museo.S.habla, document.querySelector('.subtitulo').hidden]), ['mesozoico', 'bienvenida', true])
    await n.ve(() => museo.acerca('')); await espera(300); assert.equal(await n.ve(() => document.querySelector('.subtitulo').hidden), false, 'sin el texto en pantalla'); assert.equal(await n.dicho(), '/bienvenida')
    await n.entra('mesozoico'); await espera(3600); assert.equal(await n.dicho(), '/mesozoico/saludo', 'Mesozoico no saludó al llegar'); assert.deepEqual(await n.ve(() => [meso.audio.habla, meso.audio.reloj?.state]), [null, 'running'], 'la música no siguió')
    await n.atras(); await n.toca(640, 700); await espera(1300); assert.equal(await n.dicho(), '', 'la portada repitió su bienvenida')
    // Al entrar, la música baja antes de que la página se vaya, y en la sala sigue sola, sin esperar otro toque.
    await n.escucha(); await espera(2500); await n.entra('mesozoico'); const queda = await n.ve(() => +localStorage.getItem('despedida')); assert(queda > 0 && queda < 0.08, 'la música se cortó de golpe: quedaba ' + queda); await espera(1600); assert.equal(await n.ve(() => meso.audio.reloj?.state), 'running', 'la música no siguió en la segunda visita')
    await n.toca(300, 60); await espera(800); assert.equal(await n.dicho(), '', 'Mesozoico repitió su saludo')
  },
  async () => {
    // Enlace directo a una sala: saluda con el primer toque. La siguiente sala, a la que se llega sin haber entrado antes, también.
    const n = await persona(); await n.abre('meridiano', '#pruebas'); await espera(1600); assert.equal(await n.dicho(), ''); await n.toca(640, 400); await espera(1200); assert.equal(await n.dicho(), '/meridiano/saludo')
    await n.abre('botanica'); await espera(1500); await n.toca(640, 300); await espera(1200); assert.equal(await n.dicho(), '/botanica/saludo')
  },
  async () => {
    // Espacio todavía no tiene saludo grabado: se entra volando desde su esfera, llega sin voz y «atrás» regresa a la portada.
    const n = await persona(); await n.abre(''); await n.toca(640, 700); await espera(900); await n.dicho(); await n.entra('espacio'); await espera(1500); assert.equal(await n.dicho(), '', 'Espacio habló sin tener voz grabada')
    await n.atras(); assert.equal(await n.ve(() => location.pathname), '/')
  },
  async () => {
    // Quien detiene la bienvenida no vuelve a oír otra en esa visita.
    const n = await persona(); await n.abre(''); await n.toca(640, 700); await espera(1200); assert.equal(await n.habla(), 'bienvenida'); await n.clic('.linea [data-habla=bienvenida]'); await espera(400); assert.equal(await n.habla(), null); await n.dicho()
    await n.abre('botanica'); await espera(1200); await n.toca(640, 300); await espera(1000); assert.equal(await n.dicho(), '', 'saludó a quien ya la había detenido')
  },
  async () => {
    // El primer toque puede ser «Escuchar»: suena, no se apaga. La bocina calla todo y se recuerda.
    const n = await persona(); await n.abre(''); await n.clic('.linea [data-habla=bienvenida]'); await espera(900); assert.equal(await n.habla(), 'bienvenida', 'el primer toque en «Escuchar» la apagó'); await n.clic('#sonido'); await espera(400); assert.equal(await n.habla(), null, 'la bocina no calló la voz'); await n.dicho()
    await n.ve(() => sessionStorage.clear()); await n.abre(''); await n.toca(640, 700); await espera(900); assert.equal(await n.dicho(), '', 'habló con el sonido apagado')
  },
].map((f) => f()))
assert.deepEqual(errores, []); fin('Cada bienvenida suena una vez por visita, y nunca a quien no la quiere OK')
