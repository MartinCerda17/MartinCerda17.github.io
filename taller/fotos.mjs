// Retrata las esferas para la primera vista (y para quien no tiene 3D) y arma la imagen que se comparte en redes.
// node taller/fotos.mjs            todas. Compila antes, para no retratar la versión anterior, y después, para que la página use las nuevas
// node taller/fotos.mjs espacio    solo esa esfera y la imagen para redes
import puppeteer from 'puppeteer-core'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
import { SALAS } from '../src/textos.js'
import { anota, deEsfera } from './guias/estado.mjs'
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', LISTA = "document.body.classList.contains('completa')", CUALES = process.argv.slice(2)
const compila = () => { const r = spawnSync(process.execPath, ['compilar.mjs'], { encoding: 'utf8' }); if (r.status) { console.log(r.stderr); process.exit(1) } }
compila()
const b = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--ignore-gpu-blocklist', '--allow-file-access-from-files', '--hide-scrollbars'] })
const abre = async (w, h, dpr) => { const p = await b.newPage(); await p.evaluateOnNewDocument(() => { try { sessionStorage.setItem('museo:saludos', 'no') } catch { /* sin memoria */ } }); await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr }); await p.goto(pathToFileURL(process.cwd() + '/docs/index.html').href + '?nivel=2'); await p.waitForFunction(LISTA, { timeout: 60000 }); return p }
fs.mkdirSync('docs/esferas', { recursive: true })
try {
  const p = await abre(1800, 1010, 2)
  await p.addStyleTag({ content: '.barra,.saludo,.rotulo,.borde,.esfera img{display:none!important}' })
  // Cada esfera se retrata sola: así su foto no lleva el resplandor de las vecinas.
  for (const { id } of SALAS.filter((s) => !CUALES.length || CUALES.includes(s.id))) {
    const r = await p.evaluate(async (id) => {
      for (const a of museo.V.G.Q) { a.veM = a.id === id ? 1 : 0; if (a.id !== id) a.ve = 0 }
      await new Promise((r) => setTimeout(r, 2600)); const e = document.querySelector(`.mundo[data-sala="${id}"] .esfera`).getBoundingClientRect(), r = e.width / 2, x = e.left + r, y = e.top + r; return { x: x - r * 1.25, y: y - r * 1.15, width: r * 2.5, height: r * 2.9 }
    }, id)
    const png = (await p.screenshot({ clip: r, encoding: 'base64' }))
    const d = await p.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = 800; c.height = 928; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, 800, 928); return c.toDataURL('image/webp', 0.8).split(',')[1] }, png)
    fs.writeFileSync(`docs/esferas/${id}.webp`, Buffer.from(d, 'base64')); anota([{ n: 'esfera:' + id, huella: deEsfera(id) }]); console.log(id, Math.round(d.length * 0.75 / 1000), 'kB')
  }
  await p.close()
  const q = await abre(1200, 630, 1); await q.addStyleTag({ content: '.barra nav,.rotulo a,.rotulo p,.borde,.saludo .voz{display:none!important}' }); await new Promise((r) => setTimeout(r, 1800))
  await q.screenshot({ path: 'docs/museo.jpg', type: 'jpeg', quality: 84 }); console.log('museo.jpg', Math.round(fs.statSync('docs/museo.jpg').size / 1000), 'kB')
} finally { await Promise.race([b.close(), new Promise((r) => setTimeout(r, 1500))]); b.process()?.kill('SIGKILL') }
compila()
