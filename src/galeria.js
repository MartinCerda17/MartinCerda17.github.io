import { Color, PCFShadowMap, PerspectiveCamera, Raycaster, LinearSRGBColorSpace, NoToneMapping, Vector2, Vector3, WebGLRenderer } from 'three'
import { cielo, clima } from './vivo/luz.js'
import { aire } from './vivo/materia.js'
import { lentilla } from './lentilla.js'
const { PI, sin, cos, min, max, sqrt, abs, exp, tan } = Math

// Cada mundo es una escena aparte, en metros reales y con su propia cámara. El diseño de la página dice dónde va
// (centro y radio en puntos de pantalla) y aquí se calcula la toma: así la misma escena sirve en cualquier tamaño.
const FOV = 24, LEJOS = 4.4, ALZA = 8.5 * PI / 180
export function galeria(lienzo, { nivel = 2, calma = false } = {}) {
  const R = new WebGLRenderer({ canvas: lienzo, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false })
  R.outputColorSpace = LinearSRGBColorSpace; R.toneMapping = NoToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = PCFShadowMap; R.autoClear = false; R.info.autoReset = false
  const L = lentilla(R), C = new PerspectiveCamera(FOV, 1, 0.1, 100), Q = [], cen = new Vector3(), dir = new Vector3(), ray = new Raycaster(), v2 = new Vector2(), pr = new Vector3()
  // Un solo reflejo de cielo para todos los mundos: uno de día y uno de noche.
  const entornos = [0, 1].map((n) => { const b = cielo(); clima.noche.value = n; b.u.sol.value.set(-0.5, n ? -0.2 : 0.6, 0.6).normalize(); b.u.luna.value.set(-0.45, 0.62, 0.5).normalize(); return b.entorno(R) }); clima.noche.value = 0
  // La base vista en perspectiva: dónde toca la mesa por delante y por detrás.
  const K = sqrt(LEJOS * LEJOS - 1), huella = (o, p) => { const s = sin(p), c = cos(p), y = (z) => ((1.045 * c + z * s) * K) / (LEJOS + 1.045 * s - z * c), a = y(0.712), b = y(-0.712); o.set((a + b) / 2, (a - b) / 2, (0.712 * K) / (LEJOS + 1.045 * s) * 1.006) }
  let W = 1, H = 1, escala = 1, t = 0, noche = 0, nocheM = 0, turnos = false, toca = 0, quietas = 0, firma = ''
  const dprTope = [1.5, 1.75, 2][nivel]
  function mide() { W = max(1, lienzo.clientWidth); H = max(1, lienzo.clientHeight); R.setPixelRatio(min(devicePixelRatio || 1, dprTope) * escala); R.setSize(W, H, false); L.muestras(R.getPixelRatio() >= 1.45 ? 2 : 4); L.tam.set(W, H); C.aspect = W / H; quietas = 0 }
  function agrega(el, tinte) { const q = { el, tinte: new Color(tinte), m: null, x: 0, y: 0, r: 1, giro: 0, vel: 0, inc: 0, ve: 0, veM: 1, crece: 0, listo: false }; Q.push(q); return q }
  // Deja la cámara lista para el mundo q.
  function toma(q) {
    const m = q.m, D = LEJOS * m.R, g = m.fija ? 0 : q.giro, p = ALZA + q.inc
    cen.set(0, m.cy, 0); dir.set(sin(g) * cos(p), sin(p), cos(g) * cos(p)); C.position.copy(cen).addScaledVector(dir, D); C.lookAt(cen)
    C.near = D - m.R * 1.5; C.far = D + m.R * 1.6; C.zoom = (q.r * 2 * tan((FOV * PI) / 360) * sqrt(D * D - m.R * m.R)) / (H * m.R)
    C.setViewOffset(W, H, W / 2 - q.x, H / 2 - q.y, W, H); C.updateMatrixWorld()
    // Distancia equivalente: el motor de plantas elige cuánto detalle dibujar según qué tan grande se ve cada una.
    aire.ojo.value.copy(cen).addScaledVector(dir, max(m.R * 2.3, (1176 * m.R) / (q.r * 1.15)))
  }
  // ¿Hay que volver a escoger qué plantas se dibujan y con cuánto detalle? Sí, cuando la esfera gira o cambia de tamaño,
  // y también mientras la orilla de la pantalla la corta: lo que quedó fuera debe aparecer en cuanto entra.
  function cambia(q) {
    const k = q.r * 1.02, corte = q.x < k || q.x + k > W || q.y < k || q.y + k > H ? [q.x, q.y, q.r, W, H].map(Math.round).join() : '', a = q.vista
    if (a && a.corte === corte && abs(q.r / a.r - 1) < 0.03 && abs(q.giro - a.giro) < 0.05) return false
    q.vista = { corte, r: q.r, giro: q.giro }; return true
  }
  function cuadro(dt) {
    t += dt; aire.tiempo.value = clima.tiempo.value = t; clima.viento.value = 0.55; clima.copaP.value.z = 0
    noche += (nocheM - noche) * (1 - exp(-dt * 1.35)); if (abs(nocheM - noche) < 0.002) noche = nocheM
    L.u.noche.value = noche; L.u.t.value = t
    Q.forEach((q, i) => { q.ve += (q.veM - q.ve) * (1 - exp(-dt * 5)); L.esf[i].set(q.x, H - q.y, q.r, q.m ? q.ve : 0); huella(L.pie[i], ALZA + q.inc); L.tin[i].copy(q.tinte).multiplyScalar(0.35 + 0.65 * q.crece) })
    const visibles = Q.filter((q) => q.m && q.ve > 0.01 && q.x + q.r * 1.3 > 0 && q.x - q.r * 1.3 < W && q.y + q.r * 1.3 > 0 && q.y - q.r * 1.3 < H).sort((a, b) => a.r - b.r)
    // Por turnos solo si nada cambia de lugar ni se encima: lo que no toca en este cuadro se queda como estaba.
    const f = visibles.map((q) => [q.x, q.y, q.r, q.ve].map((x) => x.toFixed(1)).join()).join(' ') + R.getPixelRatio(); quietas = f === firma ? quietas + 1 : 0; firma = f
    const juntas = visibles.some((a, i) => visibles.some((b, j) => j > i && abs(a.x - b.x) < (a.r + b.r) * 1.02 && a.y - a.r * 1.02 < b.y + b.r * 1.32 && b.y - b.r * 1.02 < a.y + a.r * 1.32)), uno = turnos && visibles.length > 1 && quietas > 2 && !juntas; toca++
    R.info.reset(); L.empieza(!uno)
    // De la más lejana (chica) a la más cercana.
    visibles.forEach((q, i) => {
      q.dt = (q.dt || 0) + dt; if (uno && toca % visibles.length !== i) return
      const d = min(0.1, q.dt); q.dt = 0; q.crece = min(1, q.crece + d / (calma ? 0.01 : 1.9)); toma(q)
      q.m.S.environment = entornos[noche > 0.5 ? 1 : 0]
      q.m.antes({ dt: d, t, C, cambia: cambia(q), ojo: aire.ojo.value, giro: q.giro, noche, crece: q.crece, r: q.r, dpr: R.getPixelRatio(), quieto: calma })
      R.setRenderTarget(L.rt)
      if (uno) { L.rt.scissorTest = true; const k = R.getPixelRatio(); L.rt.scissor.set((q.x - q.r * 1.02) * k, (H - q.y - q.r * 1.32) * k, q.r * 2.04 * k, q.r * 2.34 * k); R.setRenderTarget(L.rt); R.clear() } else R.clearDepth()
      R.render(q.m.S, C); if (uno) L.rt.scissorTest = false
    })
    L.acaba()
  }
  return { R, L, Q, C, entornos, agrega, mide, cuadro, toma, get W() { return W }, get H() { return H }, get t() { return t }, get noche() { return noche },
    lampara(x, ya) { nocheM = x; if (ya) noche = x },
    calidad(x) { escala = x; mide() }, set turnos(x) { turnos = x }, get turnos() { return turnos },
    // Un punto del mundo en la pantalla. z: 1 si queda al frente, menor si queda detrás.
    proyecta(q, p) { toma(q); pr.copy(p).sub(cen).divideScalar(q.m.R); const z = pr.dot(dir); pr.copy(p).project(C); return { x: (pr.x + 1) * 0.5 * W, y: (1 - pr.y) * 0.5 * H, z } },
    rayo(q, x, y) { toma(q); ray.setFromCamera(v2.set((x / W) * 2 - 1, 1 - (y / H) * 2), C); return ray.ray },
  }
}
