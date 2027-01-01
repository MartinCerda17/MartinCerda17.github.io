// Junta las misiones de cada sala y arma con ellas las respuestas del final.
import { IDS } from './museo.mjs'
import { pon } from './cifras.mjs'
// Primero la portada y las salas que más les gustan a los niños; una sala nueva se acomoda sola al final.
const ORDEN = ['museo', 'mesozoico', 'espacio', 'botanica', 'meridiano'], TODAS = [...ORDEN, ...IDS.filter((id) => !ORDEN.includes(id))]
const M = await Promise.all(TODAS.map((id) => import(`./misiones/${id}.mjs`)))
export const NINOS = pon(M.map((m) => m.NINOS)), JOVENES = pon(M.map((m) => m.JOVENES))
const grupos = (G) => G.flatMap((g) => { const pinta = g.hojas.filter((h) => h.colorea); return [...g.hojas.filter((h) => h.misiones).map((h) => [g.id, h.t, h.misiones.map((m) => m.s)]), ...(pinta.length ? [[g.id, 'Para colorear', pinta.map((h) => h.s)]] : [])] })
export const SOLUCIONES = [
  { t: 'Respuestas de Explorar', grupos: grupos(NINOS) },
  { t: 'Respuestas de Investigar', d: 'En las preguntas de opinión se vale otra respuesta, si la explicas con datos.', grupos: grupos(JOVENES) },
]
export { PALABRAS } from './palabras.mjs'
