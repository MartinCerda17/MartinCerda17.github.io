// Las páginas de cada sala en la Guía, en el orden del museo.
import { IDS } from './museo.mjs'
import { lee, pon } from './cifras.mjs'
const VIVO = lee('salas.json')
export const SALAS = (await Promise.all(IDS.map((id) => import(`./textos/${id}.mjs`)))).map((m) => ({ manejo: VIVO[m.SALA.id]?.manejo, ...pon(m.SALA) }))
