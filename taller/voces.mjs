// Graba las historias del museo con la voz de Kate (ElevenLabs) y deja cada audio en su sala.
//
//   node taller/voces.mjs                                   qué está grabado, qué falta y cuántos créditos quedan
//   node taller/voces.mjs graba --tope 900 meridiano/romano botanica/cacao      o una sala: lo que le falte
//   node taller/voces.mjs prueba museo/bienvenida           revisa el pedido sin mandarlo
//   node taller/voces.mjs rescata                           baja del historial lo que se pagó y no alcanzó a guardarse
//   node taller/voces.mjs arma                              rehace los audios desde las tomas guardadas
//   node taller/voces.mjs revisa [sala]                     transcribe cada audio en esta computadora y lo compara
//   node taller/voces.mjs muestra <id de la voz>            mide la muestra gratuita de una voz antes de gastar en ella
//
// Solo «graba» gasta: un crédito por letra, y nunca más del tope. No la cortes a la mitad: lo pedido se cobra aunque
// no llegue, y entonces toca «rescata». Un texto ya grabado no se vuelve a pagar;
// si alguien cambia una coma, aparece como «cambió» y hay que decidir si vale la pena grabarlo otra vez.
// Usa el programa oficial de ElevenLabs con la cuenta que ya esté abierta en la computadora.
import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { oyeEses } from './eses.mjs'

const MODELO = 'eleven_v4', VOZ = { clave: 'kate', nombre: 'Kate', id: 'qWWAqFomnJ99VwQLREfT', ajustes: { stability: 0.5, similarity_boost: 0.9 } }
const AQUI = import.meta.dirname, RAIZ = path.resolve(AQUI, '../..'), TOMAS = path.join(AQUI, 'tomas')
const trae = async (p) => import(pathToFileURL(path.join(RAIZ, p)).href)
// Lo que dice cada sala al entrar por primera vez en una visita. No está escrito en pantalla.
const SALUDO = { meridiano: 'Bienvenidos a Meridiano.', mesozoico: 'Bienvenidos a Mesozoico.', botanica: 'Bienvenidos a Botánica.' }
const SALAS = {
  museo: { carpeta: 'MuseoDeMundos', textos: async () => (await trae('MuseoDeMundos/src/textos.js')).NARRADO },
  meridiano: { carpeta: 'Meridiano', textos: async () => Object.fromEntries(Object.entries((await trae('Meridiano/src/caidas.js')).default).map(([k, [, t]]) => [k, t])) },
  mesozoico: {
    carpeta: 'Mesozoico',
    textos: async () => ({
      ...Object.fromEntries(Object.entries((await trae('Mesozoico/src/fichas.js')).FICHAS).map(([k, f]) => [k, f.historia])),
      ...Object.fromEntries(Object.values((await trae('Mesozoico/src/flora.js')).FLORA).map((p) => ['planta-' + p.id, p.texto])),
    }),
  },
  botanica: { carpeta: 'Botanica', textos: async () => Object.fromEntries((await trae('Botanica/src/plantas.js')).PLANTAS.map((p) => [p.id, p.texto])) },
}
const huella = (s, n = 6) => createHash('sha1').update(s).digest('hex').slice(0, n), palabras = (t) => [...t.matchAll(/\S+/g)]

// ---------- estado ----------
const historias = []
for (const [sala, S] of Object.entries(SALAS)) {
  const lista = path.join(RAIZ, S.carpeta, 'src/voces.js')
  S.lista = lista; S.voces = fs.existsSync(lista) ? { ...(await trae(S.carpeta + '/src/voces.js')).VOCES } : {}
  S.textos = { ...(SALUDO[sala] && { saludo: SALUDO[sala] }), ...(await S.textos().catch(() => ({}))) }
  for (const [id, texto] of Object.entries(S.textos)) {
    const g = S.voces[id], h = huella(texto)
    historias.push({ sala, S, id, texto, toma: path.join(TOMAS, `${sala}-${id}-${h}-${VOZ.clave}`), clave: sala + '/' + id, estado: !g ? 'falta' : g.n !== VOZ.nombre ? 'otra voz' : g.h !== h ? 'cambió' : 'lista' })
  }
}
const grabada = (h) => fs.existsSync(h.toma + '.mp3')
// Una sala («botanica») o una historia («botanica/cacao»).
const elige = (R, si = () => true) => R.flatMap((c) => { const L = SALAS[c] ? historias.filter((h) => h.sala === c && si(h)) : historias.filter((h) => h.clave === c); if (!L.length && !SALAS[c]) throw Error('no existe ' + c); return L })
const cuesta = (L) => L.reduce((n, h) => n + h.texto.length, 0)

// ---------- ElevenLabs ----------
function programa() {
  const npx = path.join(process.env.HOME, '.npm/_npx')
  const L = [process.env.ELEVENLABS_BIN, ...(fs.existsSync(npx) ? fs.readdirSync(npx).map((d) => path.join(npx, d, 'node_modules/.bin/elevenlabs')) : [])]
  const p = L.find((x) => x && fs.existsSync(x)); if (!p) throw Error('No encontré el programa de ElevenLabs. Indica su ruta en ELEVENLABS_BIN.')
  return p
}
const llama = (a, entrada) => JSON.parse(execFileSync(programa(), [...a, '--format', 'json'], { input: entrada, maxBuffer: 1 << 28, env: { ...process.env, ELEVENLABS_TELEMETRY: 'off' }, stdio: ['pipe', 'pipe', 'pipe'] }))
function saldo() { try { const d = llama(['user', 'subscription', 'get']); return d.character_limit - d.character_count } catch { return null } }

// ---------- audio ----------
const HZ = 44100, ff = (a, input) => spawnSync('ffmpeg', ['-hide_banner', ...(input ? [] : ['-nostdin']), '-y', ...a], { input, maxBuffer: 1 << 28 })
const lee = (mp3) => { const b = ff(['-v', 'error', '-i', mp3, '-ac', '1', '-ar', String(HZ), '-f', 'f32le', '-']).stdout; return new Float32Array(b.buffer, b.byteOffset, b.length >> 2) }
// Recorta los silencios de las orillas, empareja el volumen con la música de las salas y comprime.
function arma(h) {
  const d = JSON.parse(fs.readFileSync(h.toma + '.json', 'utf8')), P = palabras(h.texto)
  if (d.texto !== h.texto) throw Error('la toma de ' + h.clave + ' dice otra cosa')
  const de = Math.max(0, d.inicio[P[0].index] - 0.12), hasta = d.fin.at(-1) + 0.45, corte = `atrim=${de}:${hasta},asetpts=PTS-STARTPTS,highpass=f=70`
  const x = lee(h.toma + '.mp3'), entra = ['-f', 'f32le', '-ar', String(HZ), '-ac', '1', '-i', '-'], voz = Buffer.from(x.buffer, x.byteOffset, x.byteLength)
  const m = JSON.parse(String(ff([...entra, '-af', corte + ',loudnorm=I=-18:TP=-2:LRA=11:print_format=json', '-f', 'null', '-'], voz).stderr).match(/\{[^{}]+\}/)[0])
  const sale = path.join(RAIZ, h.S.carpeta, 'docs/voces', h.id + '.m4a'); fs.mkdirSync(path.dirname(sale), { recursive: true })
  const cola = `,loudnorm=I=-18:TP=-2:LRA=11:linear=true:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset},aresample=32000`
  const r = ff([...entra, '-af', corte + cola, '-ac', '1', '-c:a', 'aac_at', '-b:a', '56k', '-map_metadata', '-1', '-movflags', '+faststart', sale], voz); if (r.status) throw Error(String(r.stderr).slice(-300))
  const s = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', sale], { encoding: 'utf8' })
  let t = 0, T = ''; for (const p of P) { const k = Math.max(0, Math.min(1295, Math.round((d.inicio[p.index] - de) * 50) - t)); t += k; T += k.toString(36).padStart(2, '0') }
  h.S.voces[h.id] = { n: VOZ.nombre, s: +s.toFixed(1), t: T, v: huella(fs.readFileSync(sale)), h: huella(h.texto) }; h.estado = 'lista'
  const V = Object.keys(h.S.voces).filter((k) => k in h.S.textos).sort()
  fs.writeFileSync(h.S.lista, '// Lo escribe MuseoDeMundos/taller/voces.mjs. No se edita a mano.\n// n: quién la cuenta · s: segundos · t: cuándo empieza cada palabra · v: versión del audio · h: huella del texto\nexport const VOCES = {\n' + V.map((k) => { const g = h.S.voces[k]; return `  '${k}': { n: '${g.n}', s: ${g.s}, v: '${g.v}', h: '${g.h}', t: '${g.t}' },\n` }).join('') + '}\n')
  return { s, kb: fs.statSync(sale).size / 1000, i: m.input_i }
}
function graba(h, semilla, ensayo) {
  const r = llama(['text-to-speech', 'convert_with_timestamps', '--voice-id', VOZ.id, '--output-format', 'mp3_44100_128', '--no-retry', ...(ensayo ? ['--dry-run'] : []), '--json', '-'],
    JSON.stringify({ text: h.texto, model_id: MODELO, language_code: 'es', voice_settings: VOZ.ajustes, ...(semilla && { seed: semilla }) }))
  if (ensayo) return r
  if (!r.audio_base64 || !r.alignment) throw Error('respuesta sin audio')
  guarda(h, Buffer.from(r.audio_base64, 'base64'), r.alignment)
}
function guarda(h, mp3, a) {
  const inicio = a.character_start_times_seconds, letras = a.characters.join(''); let fin = a.character_end_times_seconds
  if (fin.at(-1) < inicio.at(-1)) fin = fin.map((v, i) => +(inicio[i] + v).toFixed(3)) // en el historial, el fin viene como duración
  fs.mkdirSync(TOMAS, { recursive: true }); fs.writeFileSync(h.toma + '.mp3', mp3); fs.writeFileSync(h.toma + '.json', JSON.stringify({ texto: h.texto, letras, inicio, fin }))
  if (letras !== h.texto) console.log('  ojo: los tiempos de', h.clave, 'vienen con otro texto')
}

// ---------- órdenes ----------
const [orden, ...resto] = process.argv.slice(2), opcion = (n) => { const i = resto.indexOf('--' + n); return i < 0 ? undefined : resto.splice(i, 2)[1] }
if (!orden) {
  for (const sala of Object.keys(SALAS)) {
    const L = historias.filter((h) => h.sala === sala), F = L.filter((h) => h.estado !== 'lista'), O = L.filter((h) => h.estado === 'otra voz')
    console.log(`${sala.padEnd(10)} ${String(L.length - F.length).padStart(3)} de ${String(L.length).padStart(3)} con ${VOZ.nombre}${O.length ? ` · ${O.length} con otra voz` : ''} · faltan ${cuesta(F).toLocaleString('es-MX')} letras`)
    for (const h of F.filter((h) => h.estado === 'cambió')) console.log('           cambió el texto de', h.id)
  }
  console.log('\nTotal pendiente:', cuesta(historias.filter((h) => h.estado !== 'lista')).toLocaleString('es-MX'), 'créditos · quedan', saldo()?.toLocaleString('es-MX') ?? 'no pude consultarlo')
} else if (orden === 'graba') {
  const tope = +opcion('tope'), semilla = +opcion('semilla') || undefined, otra = resto.includes('--otra')
  const L = elige(resto.filter((x) => !x.startsWith('--')), (h) => h.estado !== 'lista'), nuevas = L.filter((h) => otra || !grabada(h)), n = cuesta(nuevas), antes = saldo()
  if (!(tope > 0)) throw Error('Falta --tope: cuántos créditos se pueden gastar como máximo.')
  if (n > tope) throw Error(`Son ${n} letras y el tope es ${tope}.`)
  if (antes !== null && n > antes) throw Error(`Son ${n} letras y quedan ${antes} créditos.`)
  console.log(`${nuevas.length} historias, ${n} letras. Quedan ${antes} créditos.`)
  for (const h of L) { if (nuevas.includes(h)) graba(h, semilla); const r = arma(h); console.log(' ', h.clave.padEnd(26), h.texto.length, 'letras ·', r.s.toFixed(1), 's ·', r.kb.toFixed(0), 'kB · venía a', r.i, 'LUFS') }
  console.log(`Se gastaron ${n} créditos. El saldo tarda unos segundos en ponerse al día.`)
} else if (orden === 'prueba') {
  for (const h of elige(resto)) console.log(h.clave, h.texto.length, 'letras', JSON.stringify(graba(h, 0, true)).slice(0, 700))
} else if (orden === 'rescata') {
  const H = llama(['history', 'list', '--page-size', '200']).history
  for (const h of historias.filter((h) => !grabada(h))) {
    const x = H.find((x) => x.dialogue?.length === 1 && x.dialogue[0].voice_id === VOZ.id && x.dialogue[0].text === h.texto); if (!x) continue
    const id = ['--history-item-id', x.history_item_id], a = llama(['history', 'get', ...id]).alignments?.alignment; if (!a) continue
    guarda(h, execFileSync(programa(), ['history', 'get_audio', ...id, '--format', 'raw'], { maxBuffer: 1 << 28, env: { ...process.env, ELEVENLABS_TELEMETRY: 'off' } }), a); arma(h); console.log('rescatada', h.clave)
  }
} else if (orden === 'arma') {
  for (const h of (resto.length ? elige(resto) : historias).filter(grabada)) { const r = arma(h); console.log(h.clave.padEnd(28), r.s.toFixed(1), 's ·', r.kb.toFixed(0), 'kB') }
} else if (orden === 'revisa') {
  const modelo = process.env.WHISPER_MODELO || path.join(process.env.HOME, '.cache/hyperframes/whisper/models/ggml-small.bin'), llano = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+/g) || []
  const wav = path.join(TOMAS, `oye-${process.pid}.wav`)
  for (const h of (resto.length ? elige(resto) : historias).filter((h) => h.estado === 'lista')) {
    ff(['-i', path.join(RAIZ, h.S.carpeta, 'docs/voces', h.id + '.m4a'), '-ar', '16000', '-ac', '1', wav])
    const oido = llano(spawnSync('whisper-cli', ['-m', modelo, '-l', 'es', '-nt', '-np', '-f', wav], { encoding: 'utf8' }).stdout), dice = llano(h.texto)
    // Distancia entre lo escrito y lo que se oye, palabra por palabra.
    const D = Array.from({ length: dice.length + 1 }, (_, i) => [i, ...Array(oido.length).fill(0)]); for (let j = 0; j <= oido.length; j++) D[0][j] = j
    for (let i = 1; i <= dice.length; i++) for (let j = 1; j <= oido.length; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (dice[i - 1] === oido[j - 1] ? 0 : 1))
    const mal = []; for (let i = dice.length, j = oido.length; i || j;) { if (i && j && D[i][j] === D[i - 1][j - 1] + (dice[i - 1] === oido[j - 1] ? 0 : 1)) { if (dice[i - 1] !== oido[j - 1]) mal.unshift(dice[i - 1] + '→' + oido[j - 1]); i--; j-- } else if (i && D[i][j] === D[i - 1][j] + 1) mal.unshift('falta «' + dice[--i] + '»'); else mal.unshift('sobra «' + oido[--j] + '»') }
    const e = oyeEses(lee(path.join(RAIZ, h.S.carpeta, 'docs/voces', h.id + '.m4a')), HZ)
    console.log(h.clave.padEnd(26), `${(100 - (100 * D[dice.length][oido.length]) / dice.length).toFixed(0)} %`, `· «s» en ${(e.centro / 1000).toFixed(1)} kHz`, mal.length ? '· ' + mal.join(', ') : '')
  }
  fs.rmSync(wav, { force: true })
} else if (orden === 'muestra') {
  // La primera voz se escogió sin medirla y su «s» sonaba a «sh» en todas las historias.
  for (const id of resto.length ? resto : [VOZ.id]) {
    const v = llama(['voices', 'get', '--voice-id', id]), e = oyeEses(lee(v.preview_url), HZ), l = v.sharing?.labels || v.labels || {}
    console.log(v.name, '·', [l.language, l.locale || l.accent].filter(Boolean).join(' '), `· «s» en ${(e.centro / 1000).toFixed(1)} kHz · suenan a «sh» ${(100 * e.sh).toFixed(0)} % de ${e.n}`)
  }
} else throw Error('No conozco la orden ' + orden)
