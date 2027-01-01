import { CanvasTexture, Ray, Scene, Vector3 } from 'three'
import { corta, cristal, isla, luciernagas, luna, nevada, peana } from './esfera.js'
import { manada } from './manada.js'
import { ANTIGUAS } from './vivo/antiguas.js'
import { agua } from './vivo/agua.js'
import { semilla } from './vivo/base.js'
import { bosque } from './vivo/bosque.js'
import { dia } from './vivo/dia.js'
import { especie } from './vivo/planta.js'
import { suelo } from './vivo/suelo.js'
import { terreno } from './vivo/terreno.js'
const { PI, sin, cos, hypot, sqrt, max, min, abs } = Math, TAU = PI * 2
// El Jurásico tardío, hace 150 millones de años: coníferas, ginkgos, cícadas y helechos junto a una poza.
// Todo está en metros reales; los árboles son ejemplares jóvenes para que quepan bajo el cristal.
const RA = 26, CY = 8.4, VUELTA = 17.2
const ARBOLES = {
  araucaria: [[-5.5, -4.5, 0.8], [2.5, -9.5, 0.64], [-11.5, 1.5, 0.56], [21, -7, 0.4]],
  ginkgo: [[-1.5, -0.5, 0.78], [10, -8, 0.6], [-20.5, -8.5, 0.52]],
  braquifilum: [[-8.5, -10, 0.62], [6.5, -3, 0.55], [-3, -21.3, 0.6], [12.5, -18, 0.5]],
  arborescente: [[-6.5, 5, 0.95], [-10.5, 7, 0.7], [1.5, 3.4, 0.62], [12.2, 0.5, 0.8], [-12, -5.5, 0.85], [6.5, 21.8, 0.4]],
}
// Un esqueleto en las capas de abajo: vértebras, costillas y patas, como aparecen en una excavación.
function fosil() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'), r = semilla(5)
  const hueso = (x1, y1, x2, y2, a) => { const d = hypot(x2 - x1, y2 - y1), w = Math.atan2(y2 - y1, x2 - x1); g.save(); g.translate(x1, y1); g.rotate(w); g.beginPath(); g.moveTo(0, -a); g.bezierCurveTo(d * 0.2, -a * 0.35, d * 0.8, -a * 0.35, d, -a); g.bezierCurveTo(d + a, -a, d + a, a, d, a); g.bezierCurveTo(d * 0.8, a * 0.35, d * 0.2, a * 0.35, 0, a); g.bezierCurveTo(-a, a, -a, -a, 0, -a); g.fill(); g.stroke(); g.restore() }
  g.shadowColor = 'rgba(24,12,8,.9)'; g.shadowBlur = 12; g.fillStyle = '#d2c199'; g.strokeStyle = 'rgba(48,28,18,.7)'; g.lineWidth = 2.4; g.lineCap = 'round'
  // Columna: del cuello a la cola, ligeramente doblada hacia atrás, postura típica de los fósiles.
  const P = []; for (let i = 0; i <= 46; i++) { const k = i / 46; P.push([250 + 545 * k, 300 - 120 * sin(PI * min(1, max(0, (0.3 - k) / 0.3)) * 0.5) - 34 * sin(PI * k) + 66 * max(0, k - 0.62) ** 1.3]) }
  for (let i = 5; i < 25; i++) { const [x, y] = P[i], k = (i - 5) / 20, l = 74 * sin(PI * (0.16 + 0.74 * k)); g.lineWidth = 7; g.strokeStyle = 'rgba(48,28,18,.8)'; for (const f of [0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 13, y + l * 0.55, x - 8 + r() * 5, y + l); if (f) { g.lineWidth = 4.4; g.strokeStyle = '#cdbb92' } g.stroke() } }
  g.strokeStyle = 'rgba(48,28,18,.85)'; g.lineWidth = 2
  P.forEach(([x, y], i) => { const k = i / 46, a = 10.5 * sin(PI * (0.1 + 0.62 * (1 - k) + 0.1)) + 1.5, n = P[min(46, i + 1)], w = Math.atan2(n[1] - y, n[0] - x); g.save(); g.translate(x, y); g.rotate(w); g.beginPath(); g.roundRect(-5, -a * 0.6, 9.5, a * 1.2, 3); g.fill(); g.stroke(); if (i > 3 && i < 36) { g.beginPath(); g.moveTo(-2, -a * 0.6); g.lineTo(5, -a * 1.75); g.lineTo(8, -a * 1.6); g.lineTo(4, -a * 0.5); g.fill(); g.stroke() } g.restore() })
  hueso(P[24][0], P[24][1] + 10, 556, 372, 9); hueso(556, 372, 520, 432, 7); hueso(520, 432, 566, 446, 5); hueso(P[26][0] - 14, P[26][1] + 4, 590, 356, 8); hueso(P[7][0], P[7][1] + 26, 318, 372, 6); hueso(318, 372, 352, 414, 5)
  // Cráneo.
  g.save(); g.translate(P[0][0] - 6, P[0][1] - 4); g.rotate(-0.35); g.beginPath(); g.moveTo(6, -17); g.bezierCurveTo(-22, -30, -58, -20, -84, -2); g.bezierCurveTo(-88, 6, -78, 9, -70, 8); g.lineTo(-20, 10); g.bezierCurveTo(-4, 14, 10, 6, 6, -17); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-6, 17); g.bezierCurveTo(-34, 22, -60, 20, -78, 14); g.lineTo(-76, 21); g.bezierCurveTo(-50, 30, -18, 30, 2, 24); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(48,28,18,.9)'; for (const [x, y, a, b] of [[-18, -9, 7, 8], [-40, -6, 8, 6], [-64, -3, 4, 3]]) { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fill() } g.fillStyle = '#e9ddc0'; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-72 + i * 6, 8); g.lineTo(-69 + i * 6, 15); g.lineTo(-67 + i * 6, 8); g.fill() } g.restore()
  return c
}
const CAPAS = `float o=(rp(vec2(w*9.,3.),9.)-.5)*2.4+(rp(vec2(w*43.,9.),43.)-.5)*.7,y=vH+o,ma=fp(vec2(w*72.,y*1.25),72.),mi=fp(vec2(w*230.,h*3.1),230.),gr=rp(vec2(w*620.,h*9.),620.),li=rp(vec2(w*26.,y*7.),26.);
 // Suelo vivo, arcilla roja, limo verdoso, arenisca, grava de un río antiguo y lodo oscuro.
 vec3 q=vec3(.052,.036,.024);q=mix(q,vec3(.150,.074,.046),smoothstep(.9,1.9,y));q=mix(q,vec3(.124,.122,.092),smoothstep(3.9,4.25,y));q=mix(q,vec3(.160,.070,.052),smoothstep(5.6,5.95,y));q=mix(q,vec3(.300,.220,.135),smoothstep(8.4,8.75,y));q=mix(q,vec3(.108,.068,.060),smoothstep(11.2,11.6,y));q=mix(q,vec3(.060,.046,.044),smoothstep(13.4,16.,y));
 float ar=smoothstep(8.4,8.8,y)*smoothstep(11.4,11.,y);
 alb=q*mix(.58,1.44,ma)*mix(.70,1.30,mi)*mix(.84,1.16,gr)*mix(1.,mix(.80,1.16,li),.35+.65*ar);
 // Grietas del lodo que se secó al sol hace millones de años.
 float gi=abs(fp(vec2(w*96.,h*.85),96.)-.47);alb*=1.-.45*smoothstep(.012,.0,gi)*(1.-ar)*smoothstep(1.6,2.6,y);
 vec4 pi=piedras(vec2(w*150.,h*.92),150.);float en=smoothstep(11.1,11.7,y)*smoothstep(13.4,12.8,y);alb=mix(alb,vec3(.25,.19,.145)*mix(.55,1.35,pi.y)*(1.+.35*pi.w)*mix(.75,1.2,mi),smoothstep(1.,.86,pi.x)*step(mix(.90,.25,en),pi.z)*smoothstep(1.2,2.2,y));`

export async function jurasico(R, { q, pausa, ligeros }) {
  globalThis.MESO_LIGEROS = ligeros
  const S = new Scene(), D = dia(S, R, { sombra: q.sombra, reflejos: false, neblina: [1e6, 2e6] }), suelos = []
  D.bov.malla.visible = false; D.pon({ hora: 10, azimut: -52, era: 1, agua: 0, dorado: 0.18 })
  for (const [n, o] of [['hojarasca', { tierra: ['#2b2219', '#55422f', '#6a543c'], n: 900, verde: 0 }], ['musgo', {}], ['barro', {}], ['grava', {}]]) { suelos.push(suelo(R, n, o, q.suelo)); await pausa() }
  // El sendero da la vuelta completa: por ahí camina el gigante.
  const aro = Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * TAU; return [VUELTA * sin(a), VUELTA * cos(a)] })
  const G = terreno(R, { lado: 58, semilla: 23, ondula: 0, menudo: 5, borde: 0, bulto: 0.22, vega: 7, hondo: 1.4, lagos: [{ x: 6.4, z: 5.6, r: 5.4, n: 6 }], plano: [{ x: -4, z: -5, r: 9, y: 2.3 }], veredas: [{ puntos: aro, cierra: true, ancho: 1.5 }], claros: [{ x: -14, z: 12, r: 15 }, { x: 16, z: -8, r: 15 }, { x: 3, z: 15, r: 9 }, { x: -12, z: -12, r: 12 }], verdor: [0.045, 0.075, 0.022, 0.85], sotobosque: 0.6, escala: [3.6, 3.4, 3.2, 3.6] }, { suelos, malla: 160, mapa: 256 })
  suelos.forEach((x) => x.libera()) // el terreno ya tiene su copia
  await pausa()
  const I = isla(G, { R: RA, cy: CY, capas: CAPAS, dibujo: fosil() }), A = agua(G, D, { fondo: '#2c3a24' }); S.add(I.suelo, I.cuerpo, A)
  const B = bosque(S, R, { px: 64 }), r = semilla(41), tapa = []
  const planta = (sp, l, n = 1) => { const E = especie(R, sp, { px: q.px, corte: q.px, variantes: n }); const g = B.siembra(E, l, { lejos: false, alcance: 4000, celda: 60 }); g.crece.fill(1); return corta(g) }
  const en = (x, z, talla, o = {}) => ({ x, z, y: G.altura(x, z) - 0.05, giro: r() * TAU, talla, azar: r(), v: Math.floor(r() * 4), ...o })
  for (const [id, l] of Object.entries(ARBOLES)) { planta(ANTIGUAS[id], l.map(([x, z, k]) => en(x, z, k)), q.variantes).id = id; for (const [x, z] of l) tapa.push([x, z, 1.1]); await pausa() }
  // Sotobosque: se siembra al azar, lejos del sendero y del agua, y siempre dentro del cristal.
  const riega = (n, sep, k, vale) => { const l = []; for (let i = 0; i < n * 14 && l.length < n; i++) { const a = r() * TAU, R0 = 23.2 * sqrt(r()), x = R0 * sin(a), z = R0 * cos(a), v = abs(R0 - VUELTA); if (G.altura(x, z) < 0.12 || !vale(x, z, R0, v) || tapa.some(([a, b, c]) => hypot(a - x, b - z) < c * sep) || l.some((o) => hypot(o.x - x, o.z - z) < sep * 0.8)) continue; l.push(en(x, z, k[0] + (k[1] - k[0]) * r())) } return l }
  const d = q.hierba
  for (const [id, n, sep, k, vale] of [
    ['williamsonia', 9, 2.6, [0.7, 1.05], (x, z, R0, v) => v > 2.5], ['cicadeoidea', 10, 1.9, [0.7, 1.15], (x, z, R0, v) => v > 2.2], ['nilsonia', 44 * d, 1.05, [0.8, 1.3], (x, z, R0, v) => v > 1.7],
    ['coniopteris', 190 * d, 0.7, [0.8, 1.5], (x, z, R0, v) => v > 1.5], ['cladophlebis', 330 * d, 0.5, [0.8, 1.4], (x, z, R0, v) => v > 1.1], ['equisetites', 34, 0.8, [0.7, 1.1], (x, z) => G.altura(x, z) < 0.62]]) { const l = riega(Math.round(n), sep, k, vale); if (l.length) planta(ANTIGUAS[id], l).id = id; await pausa() }
  planta(ANTIGUAS.leno, [en(9.5, 11.6, 1.1, { giro: 0.5 }), en(-15, 13.5, 0.9, { giro: 2.2 })]).id = 'leno'
  planta(ANTIGUAS.roca, [[12.5, 7, 0.9], [2.4, 11.8, 0.6], [13.2, 9.2, 0.55], [-1.5, 8.2, 0.7], [-14, -13.5, 1.1], [0.6, 12.6, 0.35]].map(([x, z, k]) => en(x, z, k))).id = 'roca'
  B.limpia(); await pausa()
  const ped = peana(RA, { tono: 0.4 }), vid = cristal(RA, '#e3a552', { hor: '#f2d3a0', cen: '#6f9fb4', aire: 0.78, piso: -CY / RA }), nev = nevada({ R: RA, cy: CY, n: 280, colores: ['#8fae4a', '#c9a24a', '#a8572e', '#d9c06a'], piso: G.altura }), luc = luciernagas({ R: RA, n: 70, piso: (x, z) => max(0, G.altura(x, z)) }); ped.position.y = vid.position.y = CY; S.add(ped, vid, nev.o, luc.o)
  // Dinosaurios: un gigante de paso y, más adelante en el mismo sendero, una madre con su cría. Si no llegan, el bosque queda completo igual.
  const M = {}, LARGO = VUELTA * TAU, lista = async () => {
    const gira = (n) => Array.from({ length: n }, (_, i) => { const a = (-i / n) * TAU; return [VUELTA * sin(a), VUELTA * cos(a)] }), pon = (m, s) => { m.s = s; for (const p of m.ind) { p.s = s - p.gap; p.rumbo = null } }
    const g = await manada(S, G, { n: 1, tallas: [1.04] }, { id: 'brachiosaurus', length: 22, legs: 4 }, gira(40), { aniso: 4 }); pon(g, LARGO * 0.885); M.brachiosaurus = g; await pausa()
    const e = await manada(S, G, { n: 2, tallas: [1, 0.52] }, { id: 'stegosaurus', length: 9, legs: 4 }, gira(40), { aniso: 4 }), cria = e.ind[1]; cria.gap = 6.4; cria.lado = cria.ladoA = 1.7; pon(e, LARGO * 1.125); M.stegosaurus = e
  }
  // Nadie choca: quien alcanza al de adelante se detiene a comer y espera.
  function espacio() {
    const g = M.brachiosaurus, e = M.stegosaurus; if (!g || !e) return
    for (const [a, b, l] of [[g, e, 17], [e, g, 13]]) { const d = (((b.s - a.s) % LARGO) + LARGO) % LARGO; if (d < l + 3) { a.estado = 'quieta'; a.t = 0; a.dura = 4 } }
  }
  const som = new Vector3(), cen = new Vector3(0, CY * 0.4, 0), cerca = new Vector3(), v = new Vector3(), rayoT = new Ray()
  let uGiro = 9, cuenta = 0, mira = 0, sombraT = 9
  return {
    S, R: RA, cy: CY, nev, M, B, G, animales: lista,
    antes({ dt, t, C, cambia, ojo, giro, noche, r: rp, dpr, quieto }) {
      const h = 10 + 10.4 * noche
      D.pon({ hora: h, azimut: -52 + (giro * 180) / PI - 48 * noche, dorado: 0.18 }); luna(D, noche, 1.7); som.set(-D.dir.x / D.dir.y, 0, -D.dir.z / D.dir.y); I.sol(D); S.environmentIntensity = 3.2 + noche * 3.6
      if (cambia) { uGiro = giro; B.reparte(C, som, null) }
      mira = max(0, mira - dt); cerca.copy(C.position).sub(cen).setLength(RA * 0.98).add(cen)
      espacio(); for (const m of Object.values(M)) m.actualiza?.(quieto && cuenta++ > 9 ? 0 : dt, ojo, () => true, { atento: mira > 0 ? cerca : null })
      if ((sombraT += dt) > (rp > 200 ? 0 : 0.09)) { sombraT = 0; D.sigue(cen, RA * 0.95) }
      vid.userData.u.noche.value = noche; vid.userData.u.rp.value = rp * dpr; vid.userData.u.t.value = quieto ? 0 : t; ped.rotation.y = giro; nev.u.px.value = rp * 0.05 * dpr; nev.u.luz.value.setScalar(1.5 - 1.15 * noche); nev.mueve(dt, t); luc.u.t.value = t; luc.u.noche.value = noche; luc.u.px.value = rp * 0.05 * dpr
    },
    // Rumbo del gigante: la esfera gira a su paso para que siempre se vea.
    paso() { const p = M.brachiosaurus?.ind[0]; return p ? Math.atan2(p.x, p.z) : null },
    mira: (s = 3) => (mira = s), llama(id) { const m = M[id]; if (m?.ind) m.ruge(m.ind[0]) }, agita: (f) => nev.agita(f),
    // Punto que sigue una curiosidad: el lomo de un animal o la copa de un árbol.
    ancla(id, o = v) {
      const m = M[id]; if (m?.ind) { const p = m.ind[0]; return id === 'stegosaurus' ? o.set(p.x, p.y + p.alto * 0.86, p.z) : (p.an.cabeza(o), o) }
      const g = B.grupos.find((g) => g.id === id); return g ? o.set(g.x[0], g.y[0] + g.alto * g.t[0] * 0.8, g.z[0]) : id === 'fosil' ? o.set(RA * 0.75 * sin(uGiro + 0.1), CY - RA * 0.62, RA * 0.75 * cos(uGiro + 0.1)) : null
    },
    // ¿Queda una planta entre la cámara y el punto o, vista desde el rumbo g?
    tapa(id, o, g) { const D = 4.4 * RA; rayoT.origin.set(D * 0.98 * sin(g), CY + D * 0.2, D * 0.98 * cos(g)); rayoT.direction.copy(o).sub(rayoT.origin); const l = rayoT.direction.length(); rayoT.direction.divideScalar(l); const b = B.toca(rayoT, null, { chicas: false, vale: (g) => g.id !== id }); return !!b && b.t < l - 1 },
    toca(rayo, holgura) {
      let mej = null; for (const [id, m] of Object.entries(M)) { const x = m.toca?.(rayo, () => holgura); if (x && (!mej || x.t < mej.t)) mej = { t: x.t, id, q: x.q, m } }
      const b = B.toca(rayo, null, { chicas: false }); if (b && (!mej || b.t < mej.t - 6)) return { id: b.g.id, planta: true }
      if (mej) mej.m.ruge(mej.q); return mej && { id: mej.id, animal: true }
    },
  }
}
