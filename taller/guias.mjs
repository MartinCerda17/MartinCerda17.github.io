// Pone al día los dos PDF y lo que se dice de ellos. Se corre cada vez que cambia algo en una sala; hace solo lo que hace falta.
//   npm run guias              todo lo que cambió
//   npm run guias -- revisa    dice qué está atrasado y no toca nada
//   npm run guias -- todo      repite también las fotos de las salas que no cambiaron
//   npm run guias -- nueva id "Nombre"   deja listos los archivos de una sala nueva
//   HOJAS=carpeta              dónde deja cada hoja como imagen, para mirarla
// Cómo se corrige cada cosa: GUIAS.md
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { cambios, cuenta, guarda, lee, usa } from './guias/cifras.mjs'
import { anota, dePdf, deSala, esferasViejas, faltan, hay, olvida, sinCompilar, viejos } from './guias/estado.mjs'
import { MUSEO } from './guias/museo.mjs'
process.on('uncaughtException', (e) => { console.log('\nMe detuve: ' + e.message); process.exit(1) })
const [modo = '', ...resto] = process.argv.slice(2), REVISA = modo === 'revisa', TODO = modo === 'todo', avisos = [], fallas = [], t0 = Date.now()
if (modo === 'nueva') { await import('./guias/nueva.mjs').then((m) => m.nueva(...resto)); process.exit(0) }
if (modo && !REVISA && !TODO) { console.log(`No conozco «${modo}». Se puede: revisa, todo, nueva`); process.exit(1) }
const titulo = (t) => console.log('\n' + t), IDS = Object.keys(MUSEO), nombre = (id) => MUSEO[id].nombre
// Corre un paso y enseña lo que dijo. Algo cuenta como hecho solo si el paso lo nombró al terminarlo.
const corre = (f, a = [], env = {}) => {
  const r = spawnSync(process.execPath, [f, ...a], { stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8', env: { ...process.env, ...env } })
  const s = (r.stdout + r.stderr).split('\n').filter((x) => x.trim() && !/^\s*(at |\^|#|Node\.js v|file:\/\/|throw |node:internal|triggerUncaught|generatedMessage|code:|actual:|expected:|operator:|diff:|[{}]\s*$)/.test(x)).join('\n'); if (s) console.log(s.replace(/^/gm, '   '))
  if (r.status) { const l = s.split('\n'), que = l.filter((x) => /Error/.test(x)).map((x) => x.replace(/^.*?Error(?: \[.*?\])?: /, '')); fallas.push(`${path.basename(f)}: ${(que.length ? que : l.slice(-1)).slice(0, 4).join(' · ') || 'se detuvo sin decir por qué'}`) }
  return { bien: !r.status, hizo: (n) => new RegExp(`^${n} `, 'm').test(s) }
}
const compila = (id) => {
  const cwd = path.resolve('..', MUSEO[id].carpeta); if (!fs.existsSync(cwd + '/node_modules')) { fallas.push(`${nombre(id)} no tiene sus piezas: corre npm install en ${MUSEO[id].carpeta}`); return false }
  const r = spawnSync('npm', ['run', 'build'], { cwd, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' }); olvida()
  if (!r.status) { console.log('   ' + nombre(id)); return true }
  const l = (r.stdout + r.stderr).split('\n'), i = l.findIndex((x) => /\[ERROR\]|^\w*Error( \[\w+\])?:/.test(x)), donde = l.slice(i + 1).find((x) => /^\s*\S+:\d+:\d+:?\s*$/.test(x))
  fallas.push(`no compiló ${nombre(id)}: ${i < 0 ? 'corre ahí npm run build para ver por qué' : l[i].replace(/^.*?(\[ERROR\]|Error( \[\w+\])?:)\s*/, '')}${donde ? ' · ' + donde.trim().replace(/:$/, '') : ''}`); return false
}

// 1. Las copias compartidas repartidas y las salas compiladas con lo último.
const MOTOR = path.resolve('../Botanica/motor.mjs'), reparte = (a = []) => spawnSync(process.execPath, [MOTOR, ...a], { cwd: path.dirname(MOTOR), encoding: 'utf8' }).stdout.split('\n')
const copias = fs.existsSync(MOTOR) ? reparte(['revisa']) : [], sinRepartir = copias.some((x) => x.startsWith('distinto'))
for (const x of copias) if (x.startsWith('sobra ')) { const [, sala, f] = x.split(' '); avisos.push(`${sala} tiene una copia de ${f}, que ya no está en Botanica: bórrala de su src/comun o src/vivo`) }
if (sinRepartir) { console.log(REVISA ? '\nHay copias sin repartir: npm run motor, en Botanica' : '\nReparto lo que comparten las salas'); if (!REVISA) reparte() }
const crudas = IDS.filter(sinCompilar), rotas = []
if (crudas.length) { titulo(REVISA ? 'Salas sin compilar:' : 'Compilo lo que cambió:'); for (const id of crudas) { if (REVISA) console.log('   ' + nombre(id)); else if (!compila(id)) rotas.push(id) } }
const sin = IDS.filter((id) => !hay(id)); if (sin.length) avisos.push(`no está la carpeta de ${sin.map(nombre).join(', ')}: uso lo último que se leyó de ahí`)
const sirve = (id) => hay(id) && !rotas.includes(id)

// 2. Lo que cada sala dice de sí misma, y las cifras.
const h = lee('huellas.json'), leer = IDS.filter((id) => sirve(id) && (TODO || h['sala:' + id] !== deSala(id))), salasA = lee('salas.json'), cifrasA = lee('cifras.json')
if (!REVISA && leer.length) { titulo('Leo los controles y los pasos de la pantalla:'); const r = corre('taller/guias/vivo.mjs', leer); for (const id of leer) if (!r.hizo(id)) rotas.push(id); anota(leer.filter(sirve).map((id) => ({ n: 'sala:' + id, huella: deSala(id) }))) }
const cifras = await cuenta(), otras = cambios(cifrasA, cifras), salasB = lee('salas.json')
if (otras.length) { titulo('Cifras que cambiaron:'); for (const x of otras) console.log('   ' + x) }
REVISA ? usa(cifras) : guarda(cifras)
// La portada también lleva cifras de las salas en sus textos.
if (!REVISA && otras.length) compila('museo')
for (const id of Object.keys(salasB)) for (const [que, k] of [['los controles', 'manejo'], ['los pasos del recorrido', 'pasos'], ['las secciones', 'secciones']]) if (salasA[id] && JSON.stringify(salasA[id][k]) !== JSON.stringify(salasB[id][k])) console.log(`   ${nombre(id)}: cambiaron ${que}`)

// 3. Las fotos y los dibujos de lo que cambió. Qué salas hay que mirar se anota desde ahora: si esto se interrumpe, la próxima vez las vuelve a decir.
const v = (await viejos()).filter((x) => x.con !== 'vivo' && sirve(x.id)), de = (con) => v.filter((x) => x.con === con).map((x) => x.n)
const tocadas = [...new Set([...(h.revisar || '').split(' ').filter((id) => MUSEO[id]), ...leer, ...v.map((x) => x.id)])]; if (!REVISA && tocadas.length) anota([{ n: 'revisar', huella: tocadas.join(' ') }])
if (REVISA) { if (v.length || leer.length) { titulo('Atrasado:'); if (leer.length) console.log('   leer otra vez: ' + leer.map(nombre).join(', ')); if (v.length) console.log('   fotos: ' + v.map((x) => x.n).join(', ')) } } else {
  const hechas = [], toma = (con, f, a) => { const l = v.filter((x) => x.con === con); if (TODO || l.length) { titulo({ fotos: 'Tomo las fotos:', dibujos: 'Hago los dibujos para colorear:', bolas: 'Preparo las esferas:' }[con]); const r = corre(f, a); hechas.push(...l.filter((x) => r.hizo(x.n))) } }
  toma('fotos', 'taller/guias/fotos.mjs', TODO ? [] : de('fotos').map((n) => '=' + n)); toma('dibujos', 'taller/guias/dibujos.mjs', TODO ? [] : de('dibujos')); toma('bolas', 'taller/guias/bolas.mjs', []); anota(hechas)
}

// 4. Los PDF, y su peso en las cinco páginas. Si algo falló antes, las hojas se pueden mirar pero los PDF no se tocan.
const HOJAS = process.env.HOJAS || path.join(os.tmpdir(), 'museo-hojas'), PESO = path.resolve('../Botanica/src/comun/pdf.js'), peso1 = (f) => { const b = fs.readFileSync('docs/' + f); return `${hojas(b)} hojas, ${(b.length / 1e6).toFixed(1)}\\u00a0MB` }
const { hojas } = await import('./guias/aprieta.mjs'), PDFS = ['guia-del-museo.pdf', 'cuaderno-de-misiones.pdf'], estan = [...PDFS, 'tapas/guia.webp', 'tapas/cuaderno.webp'].every((f) => fs.existsSync('docs/' + f)) && (!fs.existsSync(PESO) || PDFS.every((f) => fs.readFileSync(PESO, 'utf8').includes(`n: '${peso1(f)}'`)))
const alDia = estan && lee('huellas.json').pdf === dePdf()
let hechas = false, guardados = false
if (!REVISA && (!alDia || TODO || process.env.HOJAS)) {
  const mirar = alDia && !TODO, no = fallas.length > 0
  titulo(no ? 'Armo las hojas para mirarlas; los PDF siguen como estaban:' : mirar ? 'Los PDF ya llevan lo último. Hago sus hojas:' : 'Armo los PDF:')
  // De la carpeta que escogiste se quitan solo las hojas de antes.
  for (const f of fs.existsSync(HOJAS) ? fs.readdirSync(HOJAS) : []) if (/^(guia|cuaderno)-\d\d\.png$/.test(f)) fs.rmSync(path.join(HOJAS, f))
  const { bien } = corre('taller/guias/pdf.mjs', [], { HOJAS, SOLO_HOJAS: no || mirar ? '1' : '' }); hechas = true
  if (bien && !no && !mirar) {
    guardados = true; anota([{ n: 'pdf', huella: dePdf() }])
    if (fs.existsSync(PESO)) {
      const antes = fs.readFileSync(PESO, 'utf8'), luego = antes.replace(/(a: '([\w-]+\.pdf)'.*?n: ')[^']*'/g, (t, a, f) => `${a}${peso1(f)}'`)
      if (luego !== antes) { titulo('Cambió su tamaño. Lo pongo en las cinco páginas:'); fs.writeFileSync(PESO, luego); reparte(); for (const id of IDS) if (hay(id)) compila(id) } else compila('museo')
    }
  }
}
if (!REVISA && !fallas.length) { titulo('Compruebo:'); if (!corre('pruebas/pdf.mjs').bien) anota([{ n: 'pdf', huella: 'no pasó la prueba' }]) }

// 5. Lo que necesita ojos.
for (const x of await faltan()) avisos.push(x)
for (const id of esferasViejas()) avisos.push(`la esfera de ${nombre(id)} cambió después de su foto: node taller/fotos.mjs ${id}, y otra vez este comando`)
const atrasados = REVISA && !alDia
if (atrasados) avisos.unshift('los PDF no llevan lo último: npm run guias')
titulo(fallas.length ? 'Falló, y hay que corregirlo:' : 'Para revisar a mano:')
for (const a of fallas) console.log('   ✗ ' + a)
if (fallas.length) console.log((guardados ? '   Los PDF nuevos ya están en docs, pero no pasaron la prueba: no los publiques así.' : '   Los PDF siguen siendo los de antes.') + ' Corrige y corre npm run guias otra vez.' + (avisos.length || tocadas.length ? '\n\nPara revisar a mano:' : ''))
for (const a of avisos) console.log('   · ' + a)
if (tocadas.length) {
  const { NINOS, JOVENES } = await import('./guias/misiones.mjs')
  for (const id of tocadas) { const f = `taller/guias/misiones/${id}.mjs`, crudo = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '', l = [NINOS, JOVENES].flatMap((G) => G.filter((g) => g.id === id)).flatMap((g) => g.hojas.flatMap((x) => x.misiones || [])).filter((m) => { const i = crudo.indexOf(m.t); return !/\{\{/.test(crudo.slice(i, crudo.indexOf('\n', i))) }); console.log(`   · ${nombre(id)} cambió. Sus textos están en taller/guias/textos/${id}.mjs${l.length ? `; estas ${l.length} respuestas no se actualizan solas: ${l.map((m) => `«${m.t}»`).join(', ')}` : ''}`) }
}
if (hechas) console.log(`   · Mira las hojas en ${HOJAS}`)
if (!REVISA && !fallas.length) anota([{ n: 'revisar', huella: '' }])
const nada = !avisos.length && !fallas.length && !tocadas.length && !otras.length && !crudas.length && !sinRepartir; if (nada && !hechas) console.log('   nada: la documentación está al día')
const peso = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((s, f) => s + (f.isDirectory() ? peso(d + '/' + f.name) : fs.statSync(d + '/' + f.name).size), 0)
const pesa = peso('docs'); if (pesa > 4e6) console.log('   · La portada pasó de 4 MB: hay que quitarle peso a las fotos de los PDF o a los mundos')
console.log(`\nLa portada pesa ${(pesa / 1e6).toFixed(2)} de 4 MB · ${((Date.now() - t0) / 1000).toFixed(0)} s${REVISA ? '' : ' · nada se ha publicado'}`)
process.exit(fallas.length ? 1 : 0)
