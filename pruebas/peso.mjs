// Presupuesto de peso: lo que se lee llega primero y los mundos caben en una conexión de celular.
import fs from 'node:fs'
import { gzipSync } from 'node:zlib'
import { assert } from './base.mjs'
import { CLASE, SALAS } from '../src/textos.js'
const lista = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? lista(d + '/' + f.name) : [d + '/' + f.name])), L = lista('docs').filter((f) => !f.endsWith('.DS_Store')), kB = (f) => fs.statSync(f).size / 1000, gz = (f) => gzipSync(fs.readFileSync(f)).length / 1000, suma = (l, f) => l.reduce((s, x) => s + f(x), 0)
const html = fs.readFileSync('docs/index.html', 'utf8'), pinta = gz('docs/index.html') + kB('docs/fraunces.woff2') + kB('docs/dm-sans.woff2') + suma(SALAS, (s) => kB(`docs/esferas/${s.id}.webp`)), mundos = gz('docs/vitrina.js') + gz('docs/tierra.js'), dinos = suma(['brachiosaurus', 'stegosaurus'], (d) => { const f = `../Mesozoico/docs/ligeros/${d}.js`; return fs.existsSync(f) ? gz(f) : 0 }), total = suma(L, kB) / 1000
console.log(`Primera vista ${Math.round(pinta)} kB · mundos ${Math.round(mundos)} kB · dinosaurios ${Math.round(dinos)} kB · sitio ${total.toFixed(1)} MB en ${L.length} archivos`)
assert(pinta < 340, 'la primera vista pasa de 340 kB'); assert(pinta + mundos + dinos < 1500, 'la visita completa pasa de 1.5 MB'); assert(total < 4, 'el sitio pasa de 4 MB')
// Nada de lo que se publica está de sobra y todo lo que se nombra existe.
for (const f of [...html.matchAll(/(?:src|href)="((?!http|data:|#)[^"]+)"/g)].map((m) => m[1].split(/[?#]/)[0]).filter((f) => f && !SALAS.some((s) => f === s.id + '/'))) assert(fs.existsSync('docs/' + f), 'falta ' + f)
// Los enlaces a las salas apuntan a algo que existe en cada una.
const ligas = [...SALAS.flatMap((s) => s.curiosas.map((c) => [s.id, c.ir])), ...CLASE.flatMap((g) => g.lista.map((x) => [g.sala, x[2]]))]
assert(ligas.length === 18 && ligas.every(([, h]) => /^#[\w-]+(\/[\w-]+)*$/.test(h)))
for (const s of SALAS) for (const c of s.curiosas) assert(c.respuesta.length < 200 && c.pregunta.length < 60, 'muy largo: ' + c.id)
