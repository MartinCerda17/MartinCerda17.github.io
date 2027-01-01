// Qué tan al día está la documentación. Cada foto guarda la huella de lo que retrató: si su sala cambió después, hay que repetirla.
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { lee, pon } from './cifras.mjs'
import { MUSEO } from './museo.mjs'
const raiz = path.resolve(import.meta.dirname, '../..'), V = (...r) => path.join(raiz, '..', ...r)
const lista = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.name.startsWith('.') ? [] : f.isDirectory() ? lista(path.join(d, f.name)) : [path.join(d, f.name)])).sort() : [])
const huella = (...x) => { const h = createHash('sha1'); for (const f of x.flat()) h.update(f.startsWith('/') && fs.existsSync(f) ? fs.readFileSync(f) : f); return h.digest('hex').slice(0, 12) }
// Cuenta el código, los datos y lo que la sala carga: modelos, hojas, mapas. Lo que no se ve en una foto (voces, comercio) y lo que escribe este mismo sistema no cuenta.
const NO = /comun\/pdf\.js$|\/docs\/(index\.html|atlas\/app\.js|voces\/|flujos\/|tapas\/|vitrina\.js|museo\.jpg|[^/]+\.(pdf|txt))/
const fuente = (id) => ['src', 'datos', 'docs'].flatMap((d) => lista(V(MUSEO[id].carpeta, d))).filter((f) => !NO.test(f))
export const hay = (id) => fs.existsSync(V(MUSEO[id].carpeta, 'src'))
const visto = {}
export const olvida = () => { for (const k in visto) delete visto[k] }
export const deSala = (id) => (visto[id] ??= hay(id) ? huella(fuente(id)) : lee('huellas.json')['sala:' + id])
// Lo que se compila sale del código, de los datos y de las fuentes: si algo de eso es más nuevo que la página, falta compilar.
export const sinCompilar = (id) => { const de = (d) => V(MUSEO[id].carpeta, d), d = de('docs/index.html'); return hay(id) && (!fs.existsSync(d) || Math.max(...[...['src', 'datos', 'fuentes', 'scripts'].flatMap((x) => lista(de(x))).filter((f) => !f.includes('/fuentes/guias/')), de('compilar.mjs'), de('build.mjs')].filter((f) => fs.existsSync(f)).map((f) => fs.statSync(f).mtimeMs)) > fs.statSync(d).mtimeMs) }
// La foto de cada esfera la hace taller/fotos.mjs, que anota con qué código la tomó: el de su mundo, todo lo que ese código usa y los dos dinosaurios que presta Mesozoico.
const LIGEROS = ['brachiosaurus', 'stegosaurus'].map((n) => V('Mesozoico/docs/ligeros', n + '.js'))
const usan = (f, ya = new Set()) => { if (ya.has(f) || !fs.existsSync(f)) return ya; ya.add(f); for (const m of fs.readFileSync(f, 'utf8').matchAll(/from\s*['"](\.[^'"]+)['"]/g)) usan(path.resolve(path.dirname(f), m[1]), ya); return ya }
export const deEsfera = (id) => { const t = fs.readFileSync(raiz + '/src/vitrina.js', 'utf8'), hace = new RegExp(`^\\s+${id}: \\(.*?=> (\\w+)\\(R`, 'm').exec(t)?.[1], de = hace && new RegExp(`import \\{ ${hace} \\} from '\\./(.+?)'`).exec(t)?.[1]; return de ? huella([...usan(`${raiz}/src/${de}`)].sort(), id === 'mesozoico' ? LIGEROS : []) : '' }
export const esferasViejas = () => { const h = lee('huellas.json'); return Object.keys(MUSEO).filter((id) => { const x = deEsfera(id); return x && h['esfera:' + id] !== x }) }
const idDe = (carpeta) => Object.keys(MUSEO).find((k) => MUSEO[k].carpeta === carpeta)
const marcas = (SALAS, n) => SALAS.flatMap((s) => s.hojas.flat()).find((x) => x.plano?.foto === n)?.plano.partes.map((p) => p[2])
// Todo lo que se retrata, con su huella de hoy.
export async function retratos() {
  const { FOTOS, POSES } = await import('./tomas.mjs'), { SALAS } = await import('./salas.mjs'), S = Object.fromEntries(Object.keys(MUSEO).map((id) => [id, deSala(id)])), r = {}
  // En las fotos de la portada también salen cifras de las salas y los dinosaurios de Mesozoico.
  const foto = { ...S, museo: huella(S.museo, pon(JSON.stringify(await import('../../src/textos.js'))), LIGEROS) }
  for (const [n, f] of Object.entries(FOTOS)) r[n] = { con: 'fotos', id: idDe(f.sala), huella: huella(foto[idDe(f.sala)] || '', JSON.stringify(f), JSON.stringify(marcas(SALAS, n) || '')) }
  if (hay('mesozoico')) for (const [n, pose] of Object.entries(POSES)) r[n] = { con: 'dibujos', id: 'mesozoico', huella: huella(lista(V('Mesozoico/docs/modelos')).filter((f) => path.basename(f).split('.')[0] === n), V('Mesozoico/src/animal.js'), JSON.stringify(pose)) }
  for (const id of Object.keys(MUSEO)) { const e = `${raiz}/docs/esferas/${id}.webp`; if (fs.existsSync(e)) r['bola-' + id] = { con: 'bolas', id, huella: huella(e) } }
  for (const id of Object.keys(MUSEO)) r['sala:' + id] = { con: 'vivo', id, huella: S[id] }
  return r
}
export async function viejos() {
  const h = lee('huellas.json'), r = await retratos()
  return Object.entries(r).filter(([n, x]) => hay(x.id) && (h[n] !== x.huella || (x.con !== 'vivo' && !fs.existsSync(`${raiz}/fuentes/guias/${n}.jpg`)))).map(([n, x]) => ({ n, ...x }))
}
// La huella de todo lo que entra en los PDF: textos, fotos, cifras y diseño. Si no es la que quedó anotada al guardarlos, están atrasados.
export const dePdf = () => huella(['textos', 'misiones'].flatMap((d) => lista(`${raiz}/taller/guias/${d}`)), ['guia', 'cuaderno', 'plantilla', 'general', 'palabras', 'museo', 'salas', 'misiones', 'cifras', 'pdf', 'aprieta', 'qr'].map((f) => `${raiz}/taller/guias/${f}.mjs`), `${raiz}/src/comun/guia.js`, lista(raiz + '/fuentes/guias').filter((f) => !f.endsWith('huellas.json')))
export const anota = (l) => fs.writeFileSync(raiz + '/fuentes/guias/huellas.json', JSON.stringify({ ...lee('huellas.json'), ...Object.fromEntries(l.map((x) => [x.n, x.huella])) }, null, 1) + '\n')
// Las secciones de cada sala deben ser las mismas que enumera su renglón «Secciones» en la Guía, ni más ni menos.
const llano = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
export const faltan = async () => {
  const v = lee('salas.json'), { SALAS } = await import('./salas.mjs')
  return SALAS.flatMap((s) => {
    const hoy = v[s.id]?.secciones || [], fila = s.hojas.flat().flatMap((x) => x.plano?.partes || []).find((p) => p[0] === 'Secciones'), dice = (fila?.[1] || '').replace(/\.$/, '').split(/, | y /).filter(Boolean), esta = (x, l) => l.some((y) => llano(y) === llano(x)), de = `taller/guias/textos/${s.id}.mjs`
    return [...hoy.filter((x) => !esta(x, dice)).map((x) => `${s.id}: la sección «${x}» no sale en la Guía; agrégala en «Secciones» y dale su renglón, en ${de}`), ...(hoy.length ? dice.filter((x) => !esta(x, hoy)).map((x) => `${s.id}: la Guía habla de la sección «${x}» y la sala ya no la tiene; corrígelo en ${de}`) : [])]
  })
}
