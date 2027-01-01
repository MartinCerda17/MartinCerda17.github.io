// Hace los dos PDF que se bajan de la portada y de cada sala. Casi siempre se usa desde `npm run guias`.
//   node taller/guias/pdf.mjs            los dos
//   node taller/guias/pdf.mjs cuaderno   solo uno
//   HOJAS=carpeta                        además, cada hoja como imagen, para revisarla a ojo
import fs from 'node:fs'
import puppeteer from 'puppeteer-core'
import { aprieta } from './aprieta.mjs'
import { lee } from './cifras.mjs'
import { SALAS } from './salas.mjs'
const QUE = { guia: 'guia-del-museo.pdf', cuaderno: 'cuaderno-de-misiones.pdf' }, pide = process.argv.slice(2), HOJAS = process.env.HOJAS
const listos = [], planos = lee('planos.json')
// Una foto con más o menos números que su lista diría mentiras.
for (const x of SALAS.flatMap((s) => s.hojas.flat())) if (x.plano) { const a = planos[x.plano.foto]?.length || 0, b = x.plano.partes.length; if (a !== b) { console.log(`Error: ${x.plano.foto}: su foto trae ${a} números y el texto, ${b}`); process.exitCode = 1 } }
const chrome = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-first-run'] })
try {
  for (const [k, archivo] of Object.entries(QUE)) {
    if (pide.length && !pide.includes(k)) continue
    const { html } = await import(`./${k}.mjs`), p = await chrome.newPage()
    await p.setViewport({ width: 816, height: 1056, deviceScaleFactor: 1.5 }); await p.setContent(html, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready)
    // Nada se corta: si algo no cabe en su hoja se dice, y los dos PDF anteriores se quedan como estaban.
    const mal = await p.evaluate(() => [...document.querySelectorAll('.hoja')].flatMap((h, i) => { const r = h.getBoundingClientRect(), pie = h.querySelector('.pie')?.getBoundingClientRect().top ?? r.bottom; return [...h.querySelectorAll('p, li, td, th, h1, h2, h3, h4, figcaption, .datos, .renglon, .qr, img')].filter((e) => { if (e.closest('.pie, .libre')) return false; const q = e.getBoundingClientRect(); return q.width && (q.right > r.right + 1 || q.left < r.left - 1 || (q.bottom > pie - 4 && !e.closest('.tapa, .diploma'))) }).slice(0, 3).map((e) => `hoja ${i + 1}: se sale «${(e.textContent || e.className || e.tagName).slice(0, 60)}»`) }))
    for (const m of mal) console.log('Error: ' + m)
    const guarda = (f, b) => listos.push([f, b]); if (mal.length) process.exitCode = 1
    // La tapa que se ve en el sitio sale de la primera hoja.
    const cara = await (await p.$('.hoja')).screenshot({ encoding: 'base64' }), tapa = await p.evaluate(async (b) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = 480; c.height = 621; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, 480, 621); return c.toDataURL('image/webp', 0.8).split(',')[1] }, cara)
    guarda(`docs/tapas/${k}.webp`, Buffer.from(tapa, 'base64'))
    if (HOJAS) { fs.mkdirSync(HOJAS, { recursive: true }); const l = await p.$$('.hoja'); for (let i = 0; i < l.length; i++) await l[i].screenshot({ path: `${HOJAS}/${k}-${String(i + 1).padStart(2, '0')}.png` }) }
    const b = aprieta(Buffer.from(await p.pdf({ width: '8.5in', height: '11in', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true }))); guarda('docs/' + archivo, b)
    console.log(archivo, await p.evaluate(() => document.querySelectorAll('.hoja').length), 'hojas ·', Math.round(b.length / 1000), 'kB'); await p.close()
  }
  // El tope se revisa antes de guardar, con el que no se pidió tal como está.
  const TOPE = 1450, suma = Math.round(Object.values(QUE).reduce((s, a) => s + (listos.find((x) => x[0] === 'docs/' + a)?.[1].length ?? (fs.existsSync('docs/' + a) ? fs.statSync('docs/' + a).size : 0)), 0) / 1000), tapas = listos.filter((x) => /tapas/.test(x[0]) && x[1].length >= 40e3)
  if (suma > TOPE) { console.log(`Error: los dos PDF sumarían ${suma} kB y el tope es ${TOPE}; baja el ancho o la calidad de alguna foto en taller/guias/tomas.mjs`); process.exitCode = 1 }
  for (const [f, b] of tapas) { console.log(`Error: ${f} pesaría ${Math.round(b.length / 1000)} kB y el tope es 40`); process.exitCode = 1 }
  if (process.exitCode || process.env.SOLO_HOJAS) console.log('Los PDF no se tocaron.')
  else { fs.mkdirSync('docs/tapas', { recursive: true }); for (const [f, b] of listos) fs.writeFileSync(f, b) }
} finally { await chrome.close() }
