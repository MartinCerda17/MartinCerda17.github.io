// El sonido espera al primer toque, se quita con un botón, recuerda la elección y no gasta cuando está apagado.
import fs from 'node:fs'
import { abre, assert, espera, fin } from './base.mjs'
import { NARRADO } from '../src/textos.js'
import { VOCES } from '../src/voces.js'
const s = await abre('', { w: 1280, h: 720, q: '?nivel=0' }), { p, di, toca } = s, estado = () => di(() => museo.S.reloj?.state ?? 'nada'), boton = () => di(() => { const b = document.getElementById('sonido'); return [b.getAttribute('aria-pressed'), b.title] })
try {
  assert.notEqual(await estado(), 'running', 'sonó antes de que alguien tocara la página'); assert.deepEqual(await boton(), ['true', 'Quitar el sonido'])
  await p.mouse.click(640, 700); await espera(500); assert.equal(await estado(), 'running')
  const v = await di(async () => { const c = museo.S.reloj, a = c.createAnalyser(), f = new Float32Array(2048); a.fftSize = 2048; museo.S.prueba(a); let m = 0; for (let i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 100)); a.getFloatTimeDomainData(f); for (const x of f) m = Math.max(m, Math.abs(x)) } return m })
  assert(v > 0.002 && v < 0.35, `volumen fuera de lugar: ${v}`)
  await toca('#sonido'); assert.deepEqual(await boton(), ['false', 'Poner el sonido']); await espera(1000); assert.equal(await estado(), 'suspended', 'sigue gastando en silencio')
  await p.reload(); await p.waitForFunction(() => /completa/.test(document.body.className)); await p.mouse.click(640, 700); await espera(400); assert.equal(await estado(), 'nada', 'olvidó que se quitó el sonido'); await toca('#sonido', 500); assert.equal(await estado(), 'running')
  for (const [k, d] of Object.entries(VOCES)) { assert(NARRADO[k], 'sobra ' + k); assert(fs.existsSync(`docs/voces/${k}.m4a`), 'falta la grabación de ' + k); assert(d.s > 3 && d.t.length > 20, k) }
  // La bienvenida se lee mientras se escucha y se calla al entrar a otra parte.
  if (VOCES.bienvenida) {
    await toca('.linea [data-habla=bienvenida]', 2500); const e = await di(() => ({ on: document.querySelector('.linea [data-habla=bienvenida]').getAttribute('aria-pressed'), marca: CSS.highlights.get('voz')?.size, texto: !document.querySelector('.subtitulo').hidden })); assert.deepEqual(e, { on: 'true', marca: 1, texto: true })
    // El subtítulo enseña una sola frase, la que lleva la palabra marcada, y cambia con la voz.
    const frase = () => di(() => { const v = [...document.querySelectorAll('.subtitulo span')].filter((x) => x.offsetWidth), r = [...CSS.highlights.get('voz')][0]; return [v.length, v[0]?.contains(r?.startContainer), v[0]?.textContent] })
    const a = await frase(); await espera(4200); const b = await frase(); assert.deepEqual([a[0], a[1], b[0], b[1]], [1, true, 1, true]); assert.notEqual(a[2], b[2], 'la frase no cambia')
    await di(() => museo.acerca('botanica')); await espera(400); assert.deepEqual(await di(() => [museo.S.habla, document.querySelector('.subtitulo').hidden]), [null, true], 'siguió hablando')
  }
  assert.deepEqual(s.errores, []); } finally { await s.cierra() }
fin(`Música tras el primer toque, silencio que se recuerda y ${Object.keys(VOCES).length} grabación OK`)
