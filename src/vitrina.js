// La parte pesada de la portada: construye los mundos poco a poco y los dibuja donde la página los pone.
import { Vector3 } from 'three'
import { cosmos } from './cosmos.js'
import { galeria } from './galeria.js'
import { jurasico } from './jurasico.js'
import { tierra } from './tierra.js'
import { vergel } from './vergel.js'
import { ritmo } from './vivo/ritmo.js'
const { PI, abs, atan2, exp, hypot, max, min, sin } = Math, TAU = PI * 2, RAD = PI / 180
const gira = (d) => { d = (d + PI) % TAU; return (d < 0 ? d + TAU : d) - PI }
// 0: celular sencillo · 1: celular o tableta · 2: computadora
const CALIDAD = [
  { sombra: 1024, suelo: 256, px: 224, hierba: 0.35, variantes: 1, fino: 0.45, detalle: 0.62, cama: 0.55, nubes: 1024, astros: { n: 2600, fuera: 420, capas: 5, disco: 512, franjas: 4 } },
  { sombra: 1024, suelo: 256, px: 288, hierba: 0.6, variantes: 1, fino: 0.7, detalle: 0.8, cama: 0.8, nubes: 1024, astros: { n: 5200, fuera: 700, capas: 7, disco: 768, franjas: 4 } },
  { sombra: 2048, suelo: 512, px: 384, hierba: 1, variantes: 2, fino: 1, detalle: 1, cama: 1, nubes: 2048, astros: { n: 11000, fuera: 1300, capas: 9, disco: 1024, franjas: 2 } },
]
const HACE = {
  meridiano: (R, q, pausa, r) => tierra(R, r.tierra, { nubesPx: q.nubes }),
  mesozoico: (R, q, pausa, r) => jurasico(R, { q, pausa, ligeros: r.ligeros }),
  botanica: (R, q, pausa) => vergel(R, { q, pausa }),
  espacio: (R, q, pausa, r) => cosmos(R, { astros: q.astros, pausa, foto: r.tierra.tierra }),
}
// mundos: [{ id, el, tinte, giro }]. al: avisos hacia la página: listo(id), cambia().
export async function abre({ lienzo, mundos, nivel = 2, calma = false, rutas, al }) {
  const q = CALIDAD[nivel], G = galeria(lienzo, { nivel, calma }), Q = {}, L = G.Q, p3 = new Vector3()
  const tapados = {}
  let armado = false, foco = null, activo = 0, corre = false, u = 0, cuadro = 0, velo = 0, veloM = 0
  const toca = (s = 2.5) => (activo = max(activo, G.t + s)), rit = ritmo(1, (r) => { G.calidad(r.pr); G.turnos = r.ligero || !nivel })
  for (const [i, m] of mundos.entries()) {
    const a = G.agrega(m.el, m.tinte); Object.assign(a, { id: m.id, mano: m.giro || 0, meta: null, incM: 0, ve: 0, veM: 0, fase: i * 1.9, vaiven: 1, quieta: 0, espera: 0, vuelta: 0 }); Q[m.id] = a; arrastra(a)
  }
  // Girar con el dedo o el ratón, con un poco de inercia. Un toque sin arrastrar sigue siendo un clic.
  function arrastra(a) {
    let p = null, comio = false; const e = a.el
    e.addEventListener('pointerdown', (v) => { if (v.button || p) return; comio = false; p = { id: v.pointerId, x: v.clientX, y: v.clientY, x0: v.clientX, y0: v.clientY, t: v.timeStamp, v: 0, anda: false } })
    e.addEventListener('pointermove', (v) => {
      if (!p || v.pointerId !== p.id) return
      const dx = v.clientX - p.x, dy = v.clientY - p.y, dt = max(4, v.timeStamp - p.t) / 1000
      if (!p.anda) { if (hypot(v.clientX - p.x0, v.clientY - p.y0) < 7) return; p.anda = true; e.setPointerCapture(p.id); e.classList.add('girando'); a.meta = null; a.vel = 0 }
      const k = 1.15 / a.r; a.mano -= dx * k; a.vuelta += abs(dx * k); if (v.pointerType === 'mouse' || foco) a.incM = max(-0.06, min(0.42, a.incM + dy * k * 0.5)); a.inc = a.incM
      p.v += ((-dx * k) / dt - p.v) * 0.4; p.x = v.clientX; p.y = v.clientY; p.t = v.timeStamp; a.vaiven = 0; a.espera = 14; toca()
    })
    const suelta = (v) => { if (!p || v.pointerId !== p.id) return; if (p.anda) { comio = v.type === 'pointerup'; a.vel = calma || v.timeStamp - p.t > 90 ? 0 : max(-3.6, min(3.6, p.v * 0.8)); e.classList.remove('girando'); toca(4) } p = null }
    e.addEventListener('pointerup', suelta); e.addEventListener('pointercancel', suelta)
    e.addEventListener('click', (v) => { if (comio) { v.stopImmediatePropagation(); v.preventDefault(); comio = false } }, true)
    e.addEventListener('keydown', (v) => { const s = { ArrowLeft: -1, ArrowRight: 1 }[v.key]; if (!s) return; v.preventDefault(); a.meta = null; a.vaiven = 0; a.espera = 14; a.vuelta += 0.3; if (calma) a.mano += s * 0.3; else a.vel += s * 1.3; toca(4) })
  }
  // La página decide dónde va cada esfera; aquí solo se lee.
  function acomoda() { const c = lienzo.getBoundingClientRect(); for (const a of L) { const b = a.el.getBoundingClientRect(), x = (b.left + b.right) / 2 - c.left, y = (b.top + b.bottom) / 2 - c.top, r = b.width / 2; if (abs(x - a.x) + abs(y - a.y) + abs(r - a.r) > 0.05) toca(0.3); a.x = x; a.y = y; a.r = max(2, r) } }
  function mueve(dt) {
    for (const a of L) {
      a.vel *= exp(-dt * 1.7); if (abs(a.vel) < 0.004) a.vel = 0; a.mano += a.vel * dt
      if (a.meta !== null) { const d = gira(a.meta() - a.mano); a.mano += calma ? d : d * (1 - exp(-dt * 2.6)); a.quieta = 1 } else a.quieta = max(0, a.quieta - dt * 0.6)
      // La Tierra rota; los demás se mecen apenas, para que se note el volumen.
      if (!calma && a.id === 'meridiano') a.mano += dt * -0.045 * (1 - a.quieta)
      // El bosque gira al paso del gigante: siempre queda a la izquierda, contra el cielo. Quien lo giró a mano manda un rato.
      a.espera = max(0, a.espera - dt); const g = calma || a.meta !== null || a.espera ? null : a.m?.paso?.() ?? null
      if (g !== null) { const d = gira(g + 0.72 - a.mano) * (1 - exp(-dt * 0.6)); a.mano += max(-0.24 * dt, min(0.24 * dt, d)) }
      a.vaiven = a.meta === null ? min(1, a.vaiven + dt * 0.12) : max(0, a.vaiven - dt); a.inc += (a.incM - a.inc) * (1 - exp(-dt * 3))
      a.giro = a.mano + (calma || a.id === 'meridiano' ? 0 : sin(G.t * 0.21 + a.fase) * 0.17 * a.vaiven)
    }
    velo += (veloM - velo) * (1 - exp(-dt * 7)); G.L.u.velo.value = velo
  }
  function dibuja(ms) {
    cuadro = requestAnimationFrame(dibuja); const pasa = (ms - u) / 1000, vivo = G.t < activo
    // Cuando nadie toca nada bastan unos treinta cuadros por segundo: el celular no se calienta.
    if (pasa < (vivo ? 0.007 : 0.022)) return
    // Si el equipo no alcanza, primero baja la resolución; si aún no basta, dibuja un mundo por cuadro.
    // Va antes de dibujar: cambiar el tamaño del lienzo lo limpia y se vería un cuadro vacío.
    if (vivo && armado) rit.cuadro(pasa)
    u = ms; acomoda(); const dt = min(0.05, max(0.001, pasa)); mueve(dt); G.cuadro(dt); al.cambia?.()
  }
  const anda = (si) => { if (si === corre) return; corre = si; cancelAnimationFrame(cuadro); if (si) { u = performance.now(); cuadro = requestAnimationFrame(dibuja) } }
  new ResizeObserver(() => { G.mide(); toca() }).observe(lienzo)
  G.mide(); acomoda()
  const pausa = () => new Promise((r) => setTimeout(r))
  lienzo.addEventListener('webglcontextlost', (e) => { e.preventDefault(); anda(false); al.falla?.() })
  async function construye() {
    for (const a of L) {
      a.haciendo = true
      try {
        const m = await HACE[a.id](G.R, q, pausa, rutas); await pausa(); G.toma(Object.assign(a, { m })); a.m = null
        m.S.environment = G.entornos[0]; await G.R.compileAsync(m.S, G.C); a.m = m; a.listo = true; a.veM = 1; toca(1.5); al.listo(a.id)
      } catch (e) { console.warn('No se pudo armar la esfera ' + a.id, e); a.m = null } finally { a.haciendo = false }
      await new Promise((r) => setTimeout(r, 60))
    }
    // Los dinosaurios llegan al final: el bosque ya se ve completo sin ellos.
    try { await Q.mesozoico?.m?.animales() } catch (e) { console.warn('El bosque se queda sin dinosaurios por ahora', e.message) }
    armado = true; if (!nivel) G.turnos = true
    al.completo?.()
  }
  function despeja(a, donde, o, az, antes) {
    let mejor = 0, menos = 1e9
    for (const d of [0, 0.22, -0.22, 0.45, -0.45, 0.7, -0.7, 0.95, -0.95, 1.2, -1.2]) { const c = (a.m.tapa(donde, o, az + d) ? 3 : 0) + abs(d) * 0.7 + abs(d - antes) * 0.5; if (c < menos) { menos = c; mejor = d } }
    return mejor
  }
  const V = {
    G, Q, anda, construye,
    foco(id) { foco = id; for (const a of L) { a.incM = a.id === id ? 0.055 : 0; if (a.id !== id) a.meta = null } toca(2) },
    lampara(si, ya) { G.lampara(si ? 1 : 0, ya); toca(4) },
    agita(id, f = 1) { Q[id]?.m?.agita(f); toca(9) },
    // Gira hasta dejar al frente lo que se pregunta; si es un animal, lo sigue y voltea a vernos.
    mira(id, donde) {
      const a = Q[id]; if (!a?.m) return; toca(4); a.vel = 0
      if (Array.isArray(donde)) { const lo = donde[1] * RAD; a.meta = () => lo; return }
      // Los animales caminan: cada segundo se busca de nuevo un ángulo donde ningún árbol los tape.
      let lado = 0, toca1 = 0
      a.meta = () => {
        const o = a.m.ancla(donde, p3); if (!o) return a.mano
        const az = atan2(o.x, o.z); if (G.t >= toca1) { toca1 = G.t + 1.2; lado = despeja(a, donde, o, az + (a.m.desvio?.[donde] ?? 0), lado) }
        return az + lado + (a.m.desvio?.[donde] ?? 0)
      }
      a.m.mira?.(6); a.m.llama?.(donde)
    },
    vuelta: (id) => Q[id]?.vuelta ?? 0, // cuánto la giró alguien, sin contar lo que gira sola
    suelta(id) { const a = Q[id]; if (a) a.meta = null },
    // Dónde queda en pantalla algo de adentro. fuera: quedó del otro lado.
    punto(id, donde) {
      const a = Q[id]; if (!a?.m) return null
      if (Array.isArray(donde)) { const o = a.m.lugar(...donde, p3), r = G.proyecta(a, o), n = a.m.frente(...donde, G.C); return { x: r.x, y: r.y, fuera: n < 0.22 } }
      const o = a.m.ancla(donde, p3); if (!o) return null
      // Tapado por un árbol: la luz se esconde y hay que girar la esfera para encontrarla.
      const k = (tapados[donde] ||= { t: -1, si: false }); if (G.t > k.t) { k.t = G.t + 0.35; k.si = a.m.tapa(donde, o, a.giro) }
      // En una esfera fija gira lo de adentro: aquí se pasa a su lugar ya girado.
      a.m.alMundo?.(o); const r = G.proyecta(a, o); return { x: r.x, y: r.y, fuera: k.si }
    },
    toca(id, x, y) { const a = Q[id]; if (!a?.m) return null; toca(3); acomoda(); return a.m.toca(G.rayo(a, x, y), (24 / a.r) * a.m.R * 0.6) },
    entra(id, color) { G.L.u.veloC.value.set(color); toca(3); setTimeout(() => (veloM = 1), calma ? 0 : 420) },
    vuelve() { veloM = velo = 0; toca() },
  }
  return V
}
globalThis.VITRINA = abre
