// Las cifras de los dos PDF. Se leen de los datos de cada sala, así que al agregar un dinosaurio o una planta no hay que corregir los textos.
// En un texto se escriben así:  {{mesozoico.dinos}} → 32 · {{mesozoico.dinos|letra}} → treinta y dos · |Letra con mayúscula · |ellas y |ellos antes de lo que cuentan: treinta y una plantas, treinta y un imperios
// Lo leído queda en fuentes/guias/cifras.json: con eso se arman los PDF aunque falte la carpeta de una sala, y se sabe qué cambió.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { MUSEO } from './museo.mjs'
const raiz = path.resolve(import.meta.dirname, '../..'), GUARDA = raiz + '/fuentes/guias/cifras.json', V = (...r) => path.join(raiz, '..', ...r)
export const lee = (f) => { try { return JSON.parse(fs.readFileSync(raiz + '/fuentes/guias/' + f, 'utf8')) } catch { return {} } }
const J = (f) => { try { return JSON.parse(fs.readFileSync(V(f), 'utf8')) } catch (e) { throw new Error(`no se pudo leer ${f}: ${e.message}`) } }, M = (f) => import(pathToFileURL(V(f)).href), k = (x) => (Array.isArray(x) ? x.length : Object.keys(x).length), MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ')
const DE = {
  async museo() { const { CLASE, SALAS } = await import('../../src/textos.js'), n = Object.keys(MUSEO).length; return { paginas: n, salas: n - 1, curiosas: SALAS.reduce((t, s) => t + s.curiosas.length, 0), actividades: CLASE.reduce((n, g) => n + g.lista.length, 0) } },
  async meridiano() {
    const m = J('Meridiano/datos/mundo.json'), e = Object.values(J('Meridiano/datos/estados.json')), c = J('Meridiano/datos/comercio.json'), imperios = k(J('Meridiano/datos/piezas.json')), relatos = k((await M('Meridiano/src/cronicas.js')).default), años = fs.readdirSync(V('Meridiano/datos')).map((f) => +/^serie(\d+)\.json$/.exec(f)?.[1]).filter(Boolean)
    return { paises: k(m.countries), escenas: k((await M('Meridiano/src/escenas/datos.js')).default), relatos, imperios, culturas: relatos - imperios, dinos: k(J('Meridiano/datos/dinosaurios.json')), productos: Math.floor(k(c.products) / 100) * 100, desde: `${Math.min(...años)}`, hasta: `${c.year}`, estados: e.reduce((t, x) => t + k(x.d), 0), divididos: e.length }
  },
  async mesozoico() {
    const { list, eras } = await M('Mesozoico/src/atlas.js'), D = (x) => { const d = list.find((d) => d.id === x); if (!d) throw new Error(`ya no está «${x}» en Mesozoico, y de él salen cifras de la Guía y del Cuaderno: corrige taller/guias/cifras.mjs y taller/guias/misiones/mesozoico.mjs`); return d }, largos = [...list].sort((p, q) => q.length - p.length), voces = Object.keys((await M('Mesozoico/src/voces.js')).VOCES).filter((v) => v !== 'saludo')
    return { dinos: list.length, plantas: k((await M('Mesozoico/src/flora.js')).FLORA), valles: eras.length, voces: voces.length, masLargo: largos[0].name, masLargoM: largos[0].length, segundo: largos[1].name, segundoM: largos[1].length, personas: Math.floor(D('diplodocus').length / 1.5),
      rexEdad: D('tyrannosaurus').age, rexM: Math.round(D('tyrannosaurus').length), triM: Math.round(D('triceratops').length), stegoM: Math.round(D('stegosaurus').length), stegoEdad: D('stegosaurus').age, stegoRex: D('stegosaurus').age - D('tyrannosaurus').age, diloEdad: D('dilophosaurus').age, diloStego: D('dilophosaurus').age - D('stegosaurus').age, diplodocusM: D('diplodocus').length, velociM: D('velociraptor').length }
  },
  async botanica() {
    const { PLANTAS, COLECCIONES } = await M('Botanica/src/plantas.js'), { CLASES } = await M('Botanica/src/clases.js'), voces = Object.keys((await M('Botanica/src/voces.js')).VOCES).filter((v) => v !== 'saludo')
    const flor = (m) => PLANTAS.filter((p) => p.flor && p.meses.flor.includes(m)).length, fruto = (m) => PLANTAS.filter((p) => p.meses.fruto?.includes(m)).length, F = MESES.map((n, i) => [n, flor(i + 1)]).sort((a, b) => b[1] - a[1]), min = CLASES.map((c) => c.min)
    if (F[0][1] === F[1][1]) console.log(`OJO: ${F[0][0]} y ${F[1][0]} empatan como el mes con más flores; revisa la misión «El mes con más flores»`)
    return { plantas: PLANTAS.length, colecciones: COLECCIONES.length, voces: voces.length, lecciones: CLASES.length, corta: Math.min(...min), larga: Math.max(...min), mes1: F[0][0], mes1N: F[0][1], mes2: F[1][0], mes2N: F[1][1], mayoFlor: flor(5), mayoFruto: fruto(5), octubreFlor: flor(10), octubreFruto: fruto(10) }
  },
  async espacio() {
    const S = J('Espacio/datos/sucesos.json'), t = (...x) => S.filter((s) => x.includes(s.tipo)).length, { CIUDADES } = await M('Espacio/src/lugares.js'), { ESCALAS } = await M('Espacio/src/temas.js')
    return { naves: k(J('Espacio/datos/sondas.json')), sucesos: S.length, eclipses: t('eclipse'), cometas: t('cometa'), rocas: t('impacto', 'meteoro', 'asteroide'), misiones: t('misión'), ciudades: CIUDADES.length, escalas: ESCALAS.length }
  },
}
// Lee las cifras de hoy. Lo que se contó con la sala abierta viene de salas.json.
export async function cuenta() {
  const antes = lee('cifras.json'), vivo = lee('salas.json'), hoy = {}
  for (const id of Object.keys(MUSEO)) hoy[id] = DE[id] && fs.existsSync(V(MUSEO[id].carpeta, 'src')) ? { ...await DE[id](), ...vivo[id]?.cuenta } : antes[id] || {}
  return hoy
}
export const usa = (x) => { HOY = x }
export const guarda = (x) => { usa(x); fs.writeFileSync(GUARDA, JSON.stringify(x, null, 1) + '\n') }
export const cambios = (a, b) => Object.entries(b).flatMap(([id, x]) => Object.entries(x).filter(([c, v]) => a[id]?.[c] !== v).map(([c, v]) => `${id}.${c}: ${a[id]?.[c] ?? 'nueva'} → ${v}`))

// ---------- ponerlas en un texto ----------
const U = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' '), DEC = { 3: 'treinta', 4: 'cuarenta', 5: 'cincuenta', 6: 'sesenta', 7: 'setenta', 8: 'ochenta', 9: 'noventa' }
export const letra = (n) => (n < 30 ? U[n] : n < 100 ? DEC[(n / 10) | 0] + (n % 10 ? ' y ' + U[n % 10] : '') : n.toLocaleString('es-MX'))
let HOY = lee('cifras.json')
const alta = (t) => t[0].toUpperCase() + t.slice(1)
const COMO = { letra, Letra: (n) => (typeof n === 'number' ? alta(letra(n)) : alta(n)), ellas: (n) => letra(n).replace(/uno$/, 'una'), ellos: (n) => letra(n).replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un') }
const MAL = /\{\{\s*\p{L}[^{}]*\}\}/u, SOLA = new RegExp(`\\{\\s*(${Object.keys(MUSEO).join('|')}|botánica)\\.\\w+[^{}]*\\}`, 'u')
// pagina: es una página ya compilada; ahí una llave sencilla puede ser código.
export function pon(x, pagina) {
  if (Array.isArray(x)) return x.map((y) => pon(y))
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([c, v]) => [c, pon(v)]))
  if (typeof x === 'string' && x.includes('POR ESCRIBIR')) throw new Error(`falta escribir un texto de la guía: «${x.slice(0, 70)}». Busca POR ESCRIBIR en taller/guias/textos y en misiones`)
  if (typeof x !== 'string') return x
  const y = x.replace(/\{\{(\w+)\.(\w+)(?:\|(\w+))?\}\}/g, (t, id, c, como) => {
    const v = HOY[id]?.[c]; if (v === undefined || (como && !COMO[como])) throw new Error(`no existe la cifra ${t}: está en taller/guias/cifras.mjs`)
    return como ? COMO[como](v) : typeof v === 'number' ? v.toLocaleString('es-MX') : v
  })
  // Unas llaves mal escritas saldrían impresas.
  const mal = MAL.exec(y) || (!pagina && SOLA.exec(y)); if (mal) throw new Error(`cifra mal escrita: ${mal[0]}; va así, {{sala.cosa}}, sin acentos ni espacios`)
  return y
}
