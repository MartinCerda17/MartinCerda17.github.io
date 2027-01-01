// Abre cada sala y apunta lo que ella misma dice de sí: cómo se maneja, los pasos de su recorrido, sus secciones y lo que hay que contar en pantalla.
// Queda en fuentes/guias/salas.json. Así la Guía y la hoja «Cómo se maneja» de la sala siempre dicen lo mismo.
//   node taller/guias/vivo.mjs            todas
//   node taller/guias/vivo.mjs espacio    solo esa
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'
import { lee } from './cifras.mjs'
import { MUSEO } from './museo.mjs'
const pide = process.argv.slice(2), van = Object.entries(MUSEO).filter(([id]) => !pide.length || pide.includes(id)), hoy = {}
const chrome = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-first-run', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--mute-audio', '--disable-background-timer-throttling'] })
try {
  await Promise.all(van.map(async ([id, s]) => {
    const roto = []
    try {
    const p = await (await chrome.createBrowserContext()).newPage(); await p.setViewport({ width: 1366, height: 768 }); p.on('pageerror', (e) => roto.push(e.message))
    await p.evaluateOnNewDocument(() => { sessionStorage.setItem('museo:saludos', 'no'); sessionStorage.setItem('espacio:entro', '1'); localStorage.setItem('museo:guia', '{"no":1}') })
    await p.goto(pathToFileURL(path.resolve('..', s.carpeta, 'docs/index.html')).href + s.abre, { waitUntil: 'load', timeout: 60000 })
    await p.waitForFunction((q) => { try { return !!(0, eval)(q) } catch { return false } }, { timeout: 45000 }, s.listo)
    const r = await p.evaluate(async (G, q, cuenta) => {
      const g = (0, eval)(G), limpio = (t) => t.replace(/\s+/g, ' ').trim()
      return { manejo: g.manejo, pasos: g.pasos.map((x) => x.t), secciones: q ? [...document.querySelectorAll(q)].map((b) => limpio(b.innerText || b.ariaLabel || '')).filter(Boolean) : [], cuenta: cuenta ? await (0, eval)(cuenta) : {} }
    }, s.G, s.secciones || '', s.cuenta || '')
    if (!r.manejo?.length || !r.pasos.length) throw new Error('su guía no dice cómo se maneja')
    hoy[id] = r; console.log(id, r.manejo.length, 'controles ·', r.pasos.length, 'pasos ·', r.secciones.length, 'secciones', JSON.stringify(r.cuenta))
    } catch (e) { process.exitCode = 1; console.log(`Error: ${id}: ${/exceeded/.test(e.message) ? 'no terminó de abrir' : e.message}${roto.length ? ` · la sala dijo: ${roto[0]}` : ''}`) }
  }))
  fs.writeFileSync('fuentes/guias/salas.json', JSON.stringify({ ...lee('salas.json'), ...hoy }, null, 1) + '\n')
} finally { await Promise.race([chrome.close(), new Promise((r) => setTimeout(r, 2000))]); chrome.process()?.kill('SIGKILL') }
process.exit(process.exitCode || 0)
