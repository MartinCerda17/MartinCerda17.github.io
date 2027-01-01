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
const suelto = html.replace(/<script[\s\S]*?<\/script>/g, '')
for (const f of [...suelto.matchAll(/(?:src|href)="((?!http|data:|#)[^"]+)"/g)].map((m) => m[1].split(/[?#]/)[0]).filter((f) => f && !SALAS.some((s) => f === s.id + '/'))) assert(fs.existsSync('docs/' + f), 'falta ' + f)
// Los enlaces a las salas apuntan a algo que existe en cada una.
const ligas = [...SALAS.flatMap((s) => s.curiosas.map((c) => [s.id, c.ir])), ...CLASE.flatMap((g) => g.lista.map((x) => [g.sala, x[2]]))]
assert(ligas.length === SALAS.length * 6 && ligas.every(([, h]) => /^#[\w-]+(\/[\w-]+)*$/.test(h)))
for (const s of SALAS) for (const c of s.curiosas) assert(c.respuesta.length < 200 && c.pregunta.length < 60, 'muy largo: ' + c.id)
// Toda sala tiene su foto, sus tres preguntas y sus actividades.
for (const s of SALAS) { assert(s.curiosas.length === 3 && CLASE.some((g) => g.sala === s.id), s.id + ' está incompleta'); assert(html.includes(`esferas/${s.id}.webp?v=`), 'sin foto de ' + s.id) }
// Lo que la portada dice del espacio sigue escrito en los datos de esa sala, junto a su fuente.
const D = '../Espacio/', datos = (f) => JSON.parse(fs.readFileSync(`${D}datos/${f}.json`, 'utf8'))
if (fs.existsSync(D + 'datos')) {
  const E = SALAS.find((s) => s.id === 'espacio'), dice = (id) => E.curiosas.find((c) => c.id === id).respuesta.replaceAll('\u00a0', ' '), con = (x) => /^https:/.test(x?.fuente?.[1]), suc = datos('sucesos'), hall = suc.find((s) => s.id === 'halley-2061'), an = datos('mundos').saturno.datos.find((d) => /anillos/.test(d.t)), temas = fs.readFileSync(D + 'src/temas.js', 'utf8')
  // Se mira la página ya compilada: las cifras de los textos las pone `npm run guias`.
  assert(html.includes(` ${suc.length} momentos`), `Espacio ya tiene ${suc.length} sucesos y la portada dice otra cosa: npm run guias`); assert(!/\{\{\w+\.\w+/.test(html), 'quedó una cifra sin poner en la portada')
  const cifras = (t) => (t.match(/[\d,]+ (metros|km)/g) || []).join(' y ')
  assert(con(an) && /metros y .*km$/.test(cifras(an.t)) && cifras(dice('anillos')) === cifras(an.t), 'los anillos de Saturno ya no coinciden')
  assert(con(hall) && /^2061-07/.test(hall.fecha) && /cada 76 años/.test(hall.texto) && /julio de 2061.*cada 76 años/.test(dice('cometa')), 'el Halley ya no coincide')
  assert(/brazo pequeño, a medio camino entre el centro y la orilla/.test(temas) && /brazo pequeño, a medio camino entre el centro y la orilla/.test(dice('galaxia')), 'el lugar del Sol ya no coincide')
}
