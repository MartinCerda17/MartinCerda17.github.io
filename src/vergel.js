import { Color, Ray, Scene, Vector3 } from 'three'
import { corta, cristal, isla, luciernagas, luna, nevada, peana } from './esfera.js'
import { agua } from './vivo/agua.js'
import { semilla } from './vivo/base.js'
import { bosque } from './vivo/bosque.js'
import { dia } from './vivo/dia.js'
import { ESPECIES } from './vivo/especies.js'
import { JARDIN, calidad } from './vivo/jardin.js'
import { especie } from './vivo/planta.js'
import { aire } from './vivo/materia.js'
import { suelo } from './vivo/suelo.js'
import { terreno } from './vivo/terreno.js'
const { PI, sin, cos, hypot, sqrt, max } = Math, TAU = PI * 2
// Un jardín de marzo: la jacaranda en flor, un cerezo, camas de flores y un estanque. Metros reales.
const RA = 9, CY = 3, LADO = 20, TIBIO = new Color(1.12, 0.97, 0.76)
// Camas de flores: [especie, x, z, radio en x, radio en z, giro, separación, talla mínima, talla máxima]
const CAMAS = [['tulipan', -3.7, 4.2, 1.9, 0.75, 0.55, 0.23, 0.9, 1.2], ['lavanda', 0.2, 6.6, 1.7, 0.55, -0.05, 0.42, 0.85, 1.15], ['amapola', 6.0, -0.8, 0.95, 1.5, 0.25, 0.3, 0.85, 1.2], ['alcatraz', 0.95, 2.1, 0.75, 0.45, 0.8, 0.42, 0.7, 0.95], ['tulipan', 2.6, -6.4, 1.7, 0.6, 0.35, 0.25, 0.9, 1.15], ['amapola', -4.6, -5.6, 1.5, 0.7, -0.6, 0.32, 0.85, 1.2]]
// La jacaranda, lejos del cristal: con su copa completa no lo toca por ningún lado.
const JAC = [-1.0, -1.25, 0.72], LAGO = [3.0, 3.1], CAMINO = [[-7.6, 5.2], [-5.6, 2.4], [-3.4, 1.2], [-1.0, 0.9], [0.6, -0.6], [2.2, -1.7], [4.6, -1.9], [7.6, -3.4], [9, -4]]
const dentro = ([, x, z, a, b, g], X, Z, k = 1) => { const c = cos(g), s = sin(g), u = (X - x) * c + (Z - z) * s, w = -(X - x) * s + (Z - z) * c; return hypot(u / a, w / b) < k }
function plano() {
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), p = (x) => (x / LADO + 0.5) * N; g.fillStyle = '#000'; g.fillRect(0, 0, N, N)
  g.filter = 'blur(2px)'; g.fillStyle = 'rgb(0,0,255)'; for (const [, x, z, a, b, gi] of CAMAS) { g.save(); g.translate(p(x), p(z)); g.rotate(gi); g.beginPath(); g.ellipse(0, 0, (a * 1.12 * N) / LADO, (b * 1.2 * N) / LADO, 0, 0, TAU); g.fill(); g.restore() }
  g.fillStyle = 'rgb(0,150,0)'; g.beginPath(); g.arc(p(JAC[0]), p(JAC[1]), (1.0 * N) / LADO, 0, TAU); g.fill()
  g.strokeStyle = 'rgb(255,0,0)'; g.lineWidth = (0.95 * N) / LADO; g.lineCap = g.lineJoin = 'round'; g.beginPath(); CAMINO.forEach(([x, z], i) => { const q = CAMINO[i + 1]; if (!i) g.moveTo(p(x), p(z)); else if (q) g.quadraticCurveTo(p(x), p(z), p((x + q[0]) / 2), p((z + q[1]) / 2)); else g.lineTo(p(x), p(z)) }); g.stroke(); return c
}
// Raíces, piedritas y una lombriz: lo que pasa debajo de un jardín.
function raices() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'), r = semilla(19); g.lineCap = 'round'
  const raiz = (x, y, a, w, n) => { if (w < 0.7 || n > 9) return; let X = x, Y = y, A = a; const L = 5 + ((r() * 9) | 0); for (let i = 0; i < L; i++) { A += (r() - 0.5) * 0.42 + (PI / 2 - A) * 0.035; const u = X + cos(A) * 11, v = Y + sin(A) * 11, W = w * (1 - (i / L) * 0.32); g.strokeStyle = `rgba(28,17,10,.55)`; g.lineWidth = W + 2.4; g.beginPath(); g.moveTo(X, Y + 1.5); g.lineTo(u, v + 1.5); g.stroke(); g.strokeStyle = `rgb(${150 - n * 5},${112 - n * 5},${74 - n * 4})`; g.lineWidth = W; g.beginPath(); g.moveTo(X, Y); g.lineTo(u, v); g.stroke(); X = u; Y = v } const w2 = w * 0.68; raiz(X, Y, A - 0.32 - r() * 0.4, w2, n + 1); raiz(X, Y, A + 0.32 + r() * 0.4, w2, n + 1); if (r() < 0.4) raiz(X, Y, A + (r() - 0.5) * 0.3, w2 * 0.7, n + 1) }
  for (const [x, w] of [[300, 15], [345, 10], [262, 9], [520, 5], [640, 6], [700, 4.4], [430, 4], [160, 4.4], [800, 5], [90, 3], [900, 3.4]]) raiz(x, -6, PI / 2 + (r() - 0.5) * 0.9, w, w > 8 ? 0 : 4)
  g.strokeStyle = 'rgba(30,14,12,.6)'; g.lineWidth = 15; g.beginPath(); g.moveTo(560, 190); g.bezierCurveTo(600, 160, 622, 226, 664, 196); g.stroke(); g.strokeStyle = '#b06a62'; g.lineWidth = 9; g.beginPath(); g.moveTo(562, 188); g.bezierCurveTo(600, 162, 622, 224, 662, 195); g.stroke(); g.strokeStyle = 'rgba(226,160,146,.75)'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(564, 185); g.bezierCurveTo(600, 159, 622, 221, 660, 192); g.stroke()
  return c
}
const CAPAS = `float y=vH/.35+(rp(vec2(w*11.,3.),11.)-.5)*3.,f=fp(vec2(w*46.,h*2.6),46.),mi=fp(vec2(w*190.,h*11.),190.),gr=rp(vec2(w*900.,h*42.),900.);
 // Tierra negra con migajón, tierra café y, al fondo, la roca que se va deshaciendo.
 vec3 q=vec3(.036,.024,.016);q=mix(q,vec3(.072,.044,.028),smoothstep(1.,3.4,y));q=mix(q,vec3(.135,.084,.050),smoothstep(5.,7.8,y));q=mix(q,vec3(.165,.132,.094),smoothstep(10.,13.,y));
 alb=q*mix(.55,1.5,f)*mix(.62,1.36,mi)*mix(.80,1.18,gr);
 vec4 pi=piedras(vec2(w*210.,h*3.7),210.),pj=piedras(vec2(w*76.,h*1.35),76.);
 alb=mix(alb,vec3(.17,.145,.115)*mix(.55,1.4,pi.y)*(1.+.4*pi.w),smoothstep(1.,.84,pi.x)*step(.80,pi.z)*smoothstep(1.4,3.,y));
 alb=mix(alb,vec3(.20,.175,.145)*mix(.6,1.3,pj.y)*(1.+.4*pj.w)*mix(.7,1.2,mi),smoothstep(1.,.90,pj.x)*step(mix(.95,.42,smoothstep(7.,12.,y)),pj.z)*smoothstep(5.,8.,y));`

export async function vergel(R, { q, pausa }) {
  calidad.fino = q.fino
  const S = new Scene(), D = dia(S, R, { sombra: q.sombra, reflejos: false, neblina: [1e6, 2e6] }), suelos = []
  D.bov.malla.visible = false; D.pon({ hora: 10, azimut: -52, era: 1, agua: 0, dorado: 0.12 })
  for (const [n, o] of [['pasto', { seco: 0.03, col: ['#43602a', '#6a8b3c', '#93ad54'] }], ['hojarasca', {}], ['grava', { col: ['#8f8064', '#cdbd9c'], base: ['#6e604a', '#a08e70', '#bcab8a'] }], ['barro', { col: ['#2b1f16', '#4c382a', '#634d3a'], piedras: 160 }]]) { suelos.push(suelo(R, n, o, q.suelo)); await pausa() }
  const G = terreno(R, { lado: LADO, semilla: 9, ondula: 0, menudo: 1.6, borde: 0, bulto: 0.03, vega: 2.6, hondo: 1.5, lagos: [{ x: LAGO[0], z: LAGO[1], r: 2.9, n: 5 }], plano: [{ x: 0, z: 0, r: 20, y: 0.75 }], dibujo: plano(), sotobosque: 0.12, verdor: [0.05, 0.075, 0.025, 0], escala: [2.6, 3, 2.2, 2.8] }, { suelos, malla: 128, mapa: 256 })
  suelos.forEach((x) => x.libera()) // el terreno ya tiene su copia
  await pausa()
  const I = isla(G, { R: RA, cy: CY, capas: CAPAS, dibujo: raices() }), A = agua(G, D); S.add(I.suelo, I.cuerpo, A)
  const B = bosque(S, R, { px: 64 }), r = semilla(77), tapa = []
  const planta = (sp, l, { n = 1, detalle = q.detalle, t = [1, 1, 0, 0], sombra = true } = {}) => { const E = especie(R, sp, { px: q.px, corte: q.px, variantes: n, detalle }); E.temporada?.value.set(...t); const g = B.siembra(E, l, { lejos: false, alcance: 4000, celda: 60, sombra }); g.crece.fill(1); return corta(g) }
  const en = (x, z, talla, o = {}) => ({ x, z, y: G.altura(x, z) - 0.02, giro: r() * TAU, talla, azar: r(), v: Math.floor(r() * 4), ...o })
  planta(JARDIN.jacaranda, [en(...JAC, { giro: 0.6 })], { t: [0.1, 1, 0, 0] }).id = 'jacaranda'; tapa.push([JAC[0], JAC[1], 0.6]); await pausa()
  planta(JARDIN.cerezo, [en(4.3, -4.2, 0.5), en(-6.1, -1.6, 0.35)], { t: [0.05, 1, 0, 0] }).id = 'cerezo'; tapa.push([4.3, -4.2, 0.4], [-6.1, -1.6, 0.3]); await pausa()
  planta(JARDIN.bugambilia, [en(-1.2, -5.9, 0.54), en(6.5, 2.0, 0.4)], { t: [1, 1, 0, 0] }).id = 'bugambilia'; tapa.push([-1.2, -5.9, 0.9], [6.5, 2.0, 0.6]); await pausa()
  planta(JARDIN.rosa, [[-5.5, 3.5, 0.8], [-2.2, 2.35, 0.72], [2.0, -3.1, 0.75], [-0.6, 4.6, 0.7], [6.3, -4.6, 0.7]].map(([x, z, k]) => (tapa.push([x, z, 0.5]), en(x, z, k)))).id = 'rosa'; await pausa()
  planta(JARDIN.girasol, [[-6.6, 1.7], [-7.0, 1.0], [-6.4, 0.9], [-7.2, 0.2], [-6.7, 2.4], [-7.0, 2.7], [-6.2, 0.2]].map(([x, z], i) => (tapa.push([x, z, 0.25]), en(x, z, 0.62 + (i % 3) * 0.08, { giro: 0.7 + r() * 0.8 })))).id = 'girasol'; await pausa()
  const camas = new Map()
  for (const c of CAMAS) { const [id, x, z, a, b, g, sep, k0, k1] = c, l = camas.get(id) || camas.set(id, []).get(id); for (let u = -a; u <= a; u += sep) for (let w = -b; w <= b; w += sep) { const U = u + (r() - 0.5) * sep * 0.7, V = w + (r() - 0.5) * sep * 0.7; if (hypot(U / a, V / b) > 1 || r() > q.cama) continue; l.push(en(x + U * cos(g) - V * sin(g), z + U * sin(g) + V * cos(g), k0 + (k1 - k0) * r())) } }
  for (const [id, l] of camas) { const sp = JARDIN[id], b = l.filter((p) => G.altura(p.x, p.z) > 0.05); planta({ ...sp, mata: { ...sp.mata, n: max(1, Math.round((sp.mata.n || 2) * 0.55)) } }, b, { detalle: q.detalle * 0.7 }).id = id; await pausa() }
  { const l = []; for (let i = 0; i < 300 && l.length < 11; i++) { const x = LAGO[0] + (r() - 0.5) * 4.6, z = LAGO[1] + (r() - 0.5) * 4.6; if (G.altura(x, z) > -0.28 || l.some((o) => hypot(o.x - x, o.z - z) < 0.62)) continue; l.push(en(x, z, 0.62 + r() * 0.3, { y: 0.02 })) } if (l.length) planta(JARDIN.nenufar, l).id = 'nenufar'; await pausa() }
  // Pasto con volumen: donde no hay camino, camas ni agua.
  const camino = (x, z) => { let m = 9; for (let i = 0; i < CAMINO.length - 1; i++) { const [a, b] = CAMINO[i], [c, d] = CAMINO[i + 1], u = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))); m = Math.min(m, hypot(x - a - (c - a) * u, z - b - (d - b) * u)) } return m }
  { const l = [], n = Math.round(1500 * q.hierba); for (let i = 0; i < n * 3 && l.length < n; i++) { const a = r() * TAU, R0 = 8.25 * sqrt(r()), x = R0 * sin(a), z = R0 * cos(a); if (G.altura(x, z) < 0.1 || camino(x, z) < 0.62 || CAMAS.some((c) => dentro(c, x, z, 1.1)) || hypot(x - JAC[0], z - JAC[1]) < 0.8) continue; l.push(en(x, z, 0.42 + 0.34 * r())) } planta(ESPECIES.hierba, l, { sombra: false }).id = 'hierba'; await pausa() }
  B.limpia(); await pausa()
  const ped = peana(RA, { tono: 0.52 }), vid = cristal(RA, '#8fdc9a', { hor: '#f3e3cb', cen: '#69a6d0', aire: 0.78, piso: -CY / RA }), nev = nevada({ R: RA, cy: CY, n: 320, colores: ['#8d6be0', '#a98bf0', '#7a55cf', '#f3b9cc', '#ffd9e4'], piso: G.altura }), luc = luciernagas({ R: RA, n: 64, piso: (x, z) => max(0, G.altura(x, z)) }); ped.position.y = vid.position.y = CY; S.add(ped, vid, nev.o, luc.o)
  const som = new Vector3(), cen = new Vector3(0, CY * 0.5, 0), v = new Vector3(), rayoT = new Ray(); let uGiro = 9, sombraT = 9
  return {
    S, R: RA, cy: CY, nev, B, G,
    antes({ dt, t, C, cambia, giro, noche, r: rp, dpr }) {
      D.pon({ hora: 10 + 10.4 * noche, azimut: -52 + (giro * 180) / PI - 48 * noche, dorado: 0.12 }); som.set(-D.dir.x / D.dir.y, 0, -D.dir.z / D.dir.y); aire.cieloA.value.multiply(TIBIO); luna(D, noche, 1.35); I.sol(D); S.environmentIntensity = 1.9 + noche * 2
      if (cambia) { uGiro = giro; B.reparte(C, som, null) }
      if ((sombraT += dt) > (rp > 200 ? 0.03 : 0.12)) { sombraT = 0; D.sigue(cen, RA * 0.95) }
      vid.userData.u.noche.value = noche; vid.userData.u.rp.value = rp * dpr; vid.userData.u.t.value = t; ped.rotation.y = giro; nev.u.px.value = rp * 0.042 * dpr; nev.u.luz.value.setScalar(1.7 - 1.3 * noche); nev.mueve(dt, t); luc.u.t.value = t; luc.u.noche.value = noche; luc.u.px.value = rp * 0.05 * dpr
    },
    mira() {}, agita: (f) => nev.agita(f),
    ancla(id, o = v) { const g = B.grupos.find((g) => g.id === id); if (!g) return null; let k = 0, m = 1e9; for (let i = 0; i < g.n; i++) { const d = -g.z[i] * cos(uGiro) - g.x[i] * sin(uGiro); if (d < m) ((m = d), (k = i)) } return o.set(g.x[k], g.y[k] + g.alto * g.t[k] * 0.78, g.z[k]) },
    tapa(id, o, g) { const D = 4.4 * RA; rayoT.origin.set(D * 0.98 * sin(g), CY + D * 0.2, D * 0.98 * cos(g)); rayoT.direction.copy(o).sub(rayoT.origin); const l = rayoT.direction.length(); rayoT.direction.divideScalar(l); const b = B.toca(rayoT, null, { chicas: false, vale: (g) => g.id !== id && g.id !== 'hierba' }); return !!b && b.t < l - 0.4 },
    toca(rayo) {
      let piso = null; for (let t = 0; t < RA * 8; t += 0.12) { v.copy(rayo.direction).multiplyScalar(t).add(rayo.origin); if (hypot(v.x, v.z) < 8.3 && v.y < Math.max(0, G.altura(v.x, v.z))) { piso = v.clone(); break } }
      const b = B.toca(rayo, piso, { vale: (g) => g.id !== 'hierba' }); return b && { id: b.g.id, planta: true }
    },
  }
}
