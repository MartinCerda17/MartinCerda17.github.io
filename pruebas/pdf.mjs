// Los dos PDF: que estén completos, que digan su tamaño verdadero y que sus cifras, controles y números sigan siendo los de cada sala.
// Si algo falla, casi siempre se arregla con `npm run guias`. Que una sala haya cambiado después de su foto solo se avisa.
import fs from 'node:fs'
import { assert } from './base.mjs'
import { PDF } from '../src/comun/guia.js'
import { hojas } from '../taller/guias/aprieta.mjs'
import { cambios, cuenta, lee } from '../taller/guias/cifras.mjs'
import { dePdf, faltan, viejos } from '../taller/guias/estado.mjs'
import { MUSEO } from '../taller/guias/museo.mjs'
import { SALAS } from '../taller/guias/salas.mjs'
import '../taller/guias/misiones.mjs'
const T = [], kB = {}
for (const f of PDF) {
  const b = fs.readFileSync('docs/' + f.a), t = b.toString('latin1'), k = /guia/.test(f.a) ? 'guia' : 'cuaderno'; assert(t.startsWith('%PDF-1.7') && t.trimEnd().endsWith('%%EOF'), f.a + ' está incompleto')
  const dice = `${hojas(b)} hojas, ${(b.length / 1e6).toFixed(1)}\u00a0MB`; assert.equal(f.n, dice, `${f.a}: las páginas dicen otro tamaño; corre npm run guias`); T.push(`${f.t} ${dice}`); kB[k] = b.length
  assert(fs.statSync(`docs/tapas/${k}.webp`).size < 40000, 'la tapa de ' + f.a + ' pesa de más')
}
assert(kB.guia + kB.cuaderno < 1.45e6, `los dos PDF suman ${Math.round((kB.guia + kB.cuaderno) / 1000)} kB; el tope es 1,450`)
// La huella de textos, fotos y diseño con que se armaron: si no es la de hoy, los PDF están atrasados.
assert.equal(lee('huellas.json').pdf, dePdf(), 'los PDF no llevan lo último: corre npm run guias')
// El peso que se lee en las otras páginas es el mismo.
for (const s of Object.values(MUSEO)) for (const f of [`../${s.carpeta}/docs/index.html`, `../${s.carpeta}/docs/atlas/app.js`]) if (fs.existsSync(f)) { const t = fs.readFileSync(f, 'utf8').replace(/\\xA0|\\u00a0|&nbsp;/gi, '\u00a0'); if (t.includes('hojas, ')) for (const x of PDF) assert(t.includes(x.n), `${s.nombre} dice otro tamaño de ${x.a}: corre npm run guias`) }
// Cifras y respuestas: las de los datos de hoy contra las que quedaron impresas.
const otras = cambios(lee('cifras.json'), await cuenta()); assert(!otras.length, 'corre npm run guias: cambió ' + otras.join(' · '))
// Cada foto numerada tiene un número por renglón, y las cinco salas dicen cómo se manejan.
const planos = lee('planos.json'); for (const s of SALAS) { assert(s.manejo?.length >= 3, `${s.id}: faltan sus controles; corre npm run guias`); for (const x of s.hojas.flat()) if (x.plano) assert.equal(planos[x.plano.foto]?.length, x.plano.partes.length, `${x.plano.foto}: los números de la foto no son los del texto`) }
assert.deepEqual(SALAS.map((s) => s.id), Object.keys(MUSEO))
const avisa = [...await faltan()], v = process.env.CI ? [] : [...new Set((await viejos()).map((x) => x.id))]; if (v.length) avisa.push(`cambió después de su foto: ${v.map((id) => MUSEO[id].nombre).join(', ')} (npm run guias)`)
console.log(T.join(' · ') + ' · cifras y números al día' + avisa.map((a) => '\nOJO: ' + a).join(''))
