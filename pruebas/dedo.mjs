import { abre, assert, espera, fin } from './base.mjs'
// En el celular, el dedo de lado gira y el dedo hacia arriba recorre la página.
const m = await abre('', { w: 390, h: 844, dpr: 2, movil: true, q: '?nivel=1' })
try {
  const c = await m.lugar('mesozoico'), T = m.p.touchscreen, giro = () => m.di(() => museo.V.Q.mesozoico.mano), pasa = async (dx, dy) => { await T.touchStart(c.x, c.y); for (let i = 1; i <= 8; i++) { await T.touchMove(c.x + dx * i, c.y + dy * i); await espera(14) } await T.touchEnd(); await espera(350) }
  const g = await giro(); await pasa(-11, 0); assert(Math.abs((await giro()) - g) > 0.4, 'el dedo no gira la esfera'); assert.equal(await m.di(() => scrollY), 0)
  await pasa(0, -26); assert(await m.di(() => scrollY) > 60, 'la esfera no deja recorrer la página'); await m.di(() => scrollTo(0, 0)); await espera(300)
  await m.p.tap('.mundo[data-sala=mesozoico] .esfera'); await espera(1300); assert.equal(await m.foco(), 'mesozoico'); assert.deepEqual(m.errores, [])
} finally { await m.cierra() }
// Sin tarjeta gráfica quedan las fotos y todo se puede leer y abrir.
const f = await abre('', { args: ['--disable-gpu', '--disable-3d-apis'] })
try {
  assert.equal(await f.di(() => document.body.className), 'fotos'); await f.toca('.mundo[data-sala=meridiano] .esfera', 600); assert.equal(await f.di(() => document.getElementById('inicio').dataset.foco), 'meridiano')
  await f.toca('.pregunta[data-cosa=roma]', 600); assert(await f.di(() => document.getElementById('r-roma').offsetHeight > 60)); assert.deepEqual(f.errores, [])
} finally { await f.cierra() }
fin('Dedo, recorrido de la página y portada sin 3D OK')
