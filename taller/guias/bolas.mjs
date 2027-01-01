// Las esferas de la portada, en chico y sobre blanco, para las hojas del Cuaderno.
import fs from 'node:fs'
import puppeteer from 'puppeteer-core'
import { IDS } from './museo.mjs'
const chrome = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-first-run'] })
try {
  const p = await chrome.newPage()
  for (const id of IDS) {
    const f = `docs/esferas/${id}.webp`; if (!fs.existsSync(f)) continue
    try {
    // El cristal ocupa el centro de su foto; lo de alrededor es la base y el resplandor.
    const j = await p.evaluate(async (b) => { const i = new Image(); i.src = 'data:image/webp;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = c.height = 400; const g = c.getContext('2d'), r = i.width / 2.5; g.fillStyle = '#fff'; g.fillRect(0, 0, 400, 400); g.imageSmoothingQuality = 'high'; g.drawImage(i, r * 0.25, r * 0.15, r * 2, r * 2, 0, 0, 400, 400); return c.toDataURL('image/jpeg', 0.7).split(',')[1] }, fs.readFileSync(f).toString('base64'))
    fs.writeFileSync(`fuentes/guias/bola-${id}.jpg`, Buffer.from(j, 'base64')); console.log('bola-' + id, Math.round(j.length * 0.75 / 1000), 'kB')
    } catch (e) { process.exitCode = 1; console.log(`Error: bola-${id}: ${e.message || 'no se pudo leer su esfera'}`) }
  }
} finally { await Promise.race([chrome.close(), new Promise((r) => setTimeout(r, 1500))]); chrome.process()?.kill('SIGKILL') }
process.exit(process.exitCode || 0)
