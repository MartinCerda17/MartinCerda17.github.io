// La hoja carta de las guías: letras, colores y piezas que se repiten. El texto vive en guia.mjs y cuaderno.mjs.
import fs from 'node:fs'
import { qr } from './qr.mjs'
import { SELLOS } from '../../src/comun/guia.js'
import { MUSEO } from './museo.mjs'
export { qr }
export const SITIO = 'https://martincerda17.github.io/'
const raiz = new URL('../../', import.meta.url), letra = (n) => fs.readFileSync(new URL(`fuentes/guias/letras/${n}.woff2`, raiz)).toString('base64')
// Letras de un solo grueso, sacadas de las variables con fontTools: así el PDF guarda letras de verdad y no dibujos de letras.
const FAMILIAS = [['F', 430, 'fraunces-430'], ['F', 480, 'fraunces-480'], ['D', 400, 'dmsans-400'], ['D', 550, 'dmsans-550'], ['D', 650, 'dmsans-650']]
// Un color por sala, oscuro para que se lea sobre papel, y uno claro para fondos.
export const COLOR = Object.fromEntries(Object.entries(MUSEO).map(([k, s]) => [k, s.color])), NOMBRE = Object.fromEntries(Object.entries(MUSEO).map(([k, s]) => [k, s.nombre]))
export const foto = (n) => `data:image/jpeg;base64,${fs.readFileSync(new URL(`fuentes/guias/${n}.jpg`, raiz)).toString('base64')}`
// El borde del sello va como rayitas sueltas: un círculo punteado se vuelve miles de curvas en el PDF.
const RAYAS = Array.from({ length: 24 }, (_, i) => [0, 0.125].map((k) => { const a = ((i + k * 3.6) / 24) * 2 * Math.PI; return `${(24 + 21.5 * Math.cos(a)).toFixed(1)} ${(24 + 21.5 * Math.sin(a)).toFixed(1)}` }).join('L')).map((d) => 'M' + d).join('')
export const sello = (id, c = '') => `<svg viewBox="0 0 48 48" class="sello ${c}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${RAYAS}"/><circle cx="24" cy="24" r="18" stroke-width="1"/>${SELLOS[id][2]}</svg>`
// Código para el celular y la misma dirección escrita, que en la computadora se puede tocar.
export const liga = (ruta, texto, c = '') => `<a class="liga ${c}" href="${SITIO + ruta}">${qr(SITIO + ruta)}<span>${texto}</span></a>`
export const lista = (l, c = '') => `<ul class="${c}">${l.map((x) => `<li>${x}</li>`).join('')}</ul>`
export const CSS = `${FAMILIAS.map(([f, w, a]) => `@font-face{font-family:${f};font-weight:${w};src:url(data:font/woff2;base64,${letra(a)})}`).join('')}
@page { size: 8.5in 11in; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
html { color-scheme: light; -webkit-print-color-adjust: exact; print-color-adjust: exact }
body { font: 400 10.4pt/1.5 D; color: #1a2521; counter-reset: hoja }
h1, h2, h3, h4 { font-family: F; font-weight: 480; letter-spacing: -.02em; line-height: 1.08; text-wrap: balance }
p, li { text-wrap: pretty } ul, ol { list-style: none } a { color: inherit; text-decoration: none } b { font-weight: 650 }
.hoja { position: relative; background: #fff; width: 8.5in; height: 11in; overflow: hidden; break-after: page; padding: .72in .8in .85in; counter-increment: hoja; --c: #7d5a12; --k: #f7eedb }
.hoja:last-child { break-after: auto }
.pie { position: absolute; left: .8in; right: .8in; bottom: .42in; display: flex; justify-content: space-between; font-size: 8.4pt; color: #5c6863 } .pie::after { content: counter(hoja); font-weight: 650; color: var(--c) }
${Object.entries(COLOR).map(([k, [c, f]]) => `.${k} { --c: ${c}; --k: ${f} }`).join(' ')}
.sello { width: 1in; color: var(--c) } .qr { width: .82in; height: .82in; display: block; flex: none }
.liga { display: flex; align-items: center; gap: .12in; font-size: 9.4pt; line-height: 1.35 } .liga b { display: block; color: var(--c) }
`
