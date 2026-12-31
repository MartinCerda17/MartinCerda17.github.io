// Cuánto tarda un cuadro completo (cálculo y tarjeta gráfica) en cada vista. 16.6 ms = 60 cuadros por segundo.
import { abre, assert, fin } from './base.mjs'
const r = []
for (const [nombre, o, tope] of [['computadora', { w: 1440, h: 810 }, 7], ['pantalla retina', { w: 1440, h: 900, dpr: 2 }, 13], ['celular', { w: 390, h: 844, dpr: 3, movil: true, q: '?nivel=1' }, 6], ['celular sencillo', { w: 390, h: 844, dpr: 2, movil: true, q: '?nivel=0' }, 5]]) {
  const { di, cierra, errores, tarda } = await abre('', o)
  try {
    const m = await di(async () => {
      const V = museo.V, G = V.G, gl = G.R.getContext(), px = new Uint8Array(4), fin = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px) }, mide = () => { for (let i = 0; i < 8; i++) G.cuadro(0.016); fin(); const t = performance.now(); for (let i = 0; i < 24; i++) G.cuadro(0.016); fin(); return (performance.now() - t) / 24 }
      await new Promise((r) => setTimeout(r, 2000)); const o = { todas: mide() }; for (const id of ['mesozoico', 'botanica', 'espacio']) { museo.acerca(id); await new Promise((r) => setTimeout(r, 1200)); o[id] = mide() }
      museo.abre('anillos'); await new Promise((r) => setTimeout(r, 1300)); o.asomado = mide(); museo.acerca('botanica'); museo.abre('jacaranda'); await new Promise((r) => setTimeout(r, 1300)); o['asomado a la jacaranda'] = mide()
      // Fuera de la vista no se dibuja nada.
      museo.acerca(''); document.querySelector('footer').scrollIntoView({ behavior: 'instant' }); await new Promise((r) => setTimeout(r, 700)); const f = gl.drawElements; let n = 0; gl.drawElements = function (...a) { n++; return f.apply(this, a) }; await new Promise((r) => setTimeout(r, 500)); gl.drawElements = f; o.fuera = n; return o
    })
    r.push(`${nombre}: lista en ${(tarda / 1000).toFixed(1)} s, ` + Object.entries(m).filter(([k]) => k !== 'fuera').map(([k, v]) => `${k} ${v.toFixed(1)}`).join(', ') + ' ms'); assert.equal(m.fuera, 0, 'sigue dibujando fuera de la vista')
    for (const [k, v] of Object.entries(m)) if (k !== 'fuera') assert(v < tope * (process.env.CI ? 4 : 1), `${nombre}, ${k}: ${v.toFixed(1)} ms, tope ${tope}`); assert.deepEqual(errores, [])
  } finally { await cierra() }
}
fin(r.join('\n'))
