// Cada enlace de la portada abre lo que promete dentro de su sala. Usa las carpetas vecinas o, con URL, el sitio publicado.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'
import { assert, espera, fin } from './base.mjs'
import { CLASE, COSAS, SALAS } from '../src/textos.js'
import { JOVENES, NINOS } from '../taller/guias/misiones.mjs'
import { GENERAL } from '../taller/guias/general.mjs'
// Las misiones del Cuaderno y las actividades de la Guía también se abren: sus códigos ya van impresos.
const PDF = [...[...NINOS, ...JOVENES].flatMap((g) => g.hojas.flatMap((h) => (h.misiones || []).map((m) => m.r))), ...GENERAL.cierre.clase.find((x) => x.tabla).tabla[1].map((f) => f[3])].filter((r) => /^\w+\/#/.test(r)).map((r) => r.split('/#')).map(([s, h]) => [s, '#' + h])
const CARPETA = { meridiano: 'Meridiano', mesozoico: 'Mesozoico', botanica: 'Botanica', espacio: 'Espacio' }, L = [...SALAS.flatMap((s) => s.curiosas.map((c) => [s.id, c.ir])), ...CLASE.flatMap((g) => g.lista.map((x) => [g.sala, x[2]])), ...Object.entries(COSAS).flatMap(([s, o]) => Object.values(o).map((x) => [s, x[1]])), ...PDF].filter((x, i, a) => a.findIndex((y) => y[0] === x[0] && y[1] === x[1]) === i)
const chrome = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-first-run', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] }); process.on('exit', () => chrome.process()?.kill('SIGKILL'))
const mal = []
await Promise.all(Object.entries(CARPETA).map(async ([id, c]) => {
  const f = path.resolve('..', c, 'docs/index.html'), sala = process.env.URL ? process.env.URL + id + '/' : pathToFileURL(f).href; if (!process.env.URL && !fs.existsSync(f)) return console.log('sin la carpeta', c)
  const p = await chrome.newPage(), e = []; await p.evaluateOnNewDocument(() => { try { sessionStorage.setItem('espacio:entro', 1) } catch {} }); await p.setViewport({ width: 1100, height: 700 }); p.on('pageerror', (x) => e.push(x.message)); p.on('response', (r) => { if (r.status() >= 400) e.push(r.status() + ' ' + r.url()) }); const mios = L.filter((x) => x[0] === id)
  await p.goto(sala + (id === 'meridiano' ? '' : '?nivel=0') + mios[0][1]); await espera(6000)
  for (const [, h] of mios) {
    await p.evaluate((h) => (location.hash = h), h); await espera(id === 'meridiano' ? 1500 : 900)
    // La sala reconoce la dirección: la conserva (Meridiano le agrega el año) y no la cambia por su inicio.
    const r = await p.evaluate(() => decodeURIComponent(location.hash)); if (!r.toLowerCase().startsWith(h.toLowerCase())) mal.push(`${id}/${h} → ${r}`)
  }
  if (e.length) mal.push(id + ' ' + e[0]); await p.close()
}))
assert.deepEqual(mal, []); fin(L.length + ' enlaces abren su sala, su ficha o su actividad OK')
