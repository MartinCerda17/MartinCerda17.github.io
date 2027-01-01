// Un código QR como SVG, sin librerías: bytes, corrección M y hasta 106 letras (versiones 1 a 6). Sirve para las direcciones del museo.
// v: [bytes de datos por bloque, bytes de corrección, bloques, centro de la marca chica]
const V = [[16, 10, 1, 0], [28, 16, 1, 18], [44, 26, 1, 22], [32, 18, 2, 26], [43, 24, 2, 30], [27, 16, 4, 34]]
const E = [], L = []; for (let i = 0, x = 1; i < 255; i++) { E[i] = x; L[x] = i; x = (x << 1) ^ (x > 127 ? 0x11d : 0) }
const por = (a, b) => (a && b ? E[(L[a] + L[b]) % 255] : 0)
function corrige(d, n) { let g = [1]; for (let i = 0; i < n; i++) g = [...g, 0].map((c, k) => c ^ (k ? por(g[k - 1], E[i]) : 0)); const r = [...d, ...Array(n).fill(0)]; for (let i = 0; i < d.length; i++) { const f = r[i]; if (f) for (let k = 0; k <= n; k++) r[i + k] ^= por(g[k], f) } return r.slice(d.length) }
const MASCARA = [(y, x) => (y + x) % 2, (y) => y % 2, (y, x) => x % 3, (y, x) => (y + x) % 3, (y, x) => ((y >> 1) + Math.floor(x / 3)) % 2, (y, x) => ((y * x) % 2) + ((y * x) % 3), (y, x) => (((y * x) % 2) + ((y * x) % 3)) % 2, (y, x) => (((y + x) % 2) + ((y * x) % 3)) % 2]
export function matriz(texto) {
  const t = [...Buffer.from(texto)], v = V.findIndex(([d, , b]) => d * b >= t.length + 2); if (v < 0) throw Error('demasiado largo: ' + texto)
  const [nd, ne, nb, ali] = V[v], bits = []; const pon = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >> i) & 1) }
  pon(4, 4); pon(t.length, 8); for (const b of t) pon(b, 8); pon(0, Math.min(4, nd * nb * 8 - bits.length)); while (bits.length % 8) bits.push(0)
  const by = []; for (let i = 0; i < bits.length; i += 8) by.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let k = 0; by.length < nd * nb; k++) by.push(k % 2 ? 17 : 236)
  const B = Array.from({ length: nb }, (_, i) => by.slice(i * nd, (i + 1) * nd)), C = B.map((b) => corrige(b, ne)), todo = []
  for (let i = 0; i < nd; i++) for (const b of B) todo.push(b[i]); for (let i = 0; i < ne; i++) for (const c of C) todo.push(c[i])
  const N = 21 + v * 4, M = Array.from({ length: N }, () => Array(N).fill(null)), F = Array.from({ length: N }, () => Array(N).fill(false)), fija = (y, x, k) => { if (y >= 0 && x >= 0 && y < N && x < N) { M[y][x] = k ? 1 : 0; F[y][x] = true } }
  for (const [oy, ox] of [[0, 0], [0, N - 7], [N - 7, 0]]) for (let y = -1; y < 8; y++) for (let x = -1; x < 8; x++) { const r = Math.max(Math.abs(y - 3), Math.abs(x - 3)); fija(oy + y, ox + x, r !== 2 && r !== 4) }
  for (let i = 8; i < N - 8; i++) { fija(6, i, i % 2 === 0); fija(i, 6, i % 2 === 0) }
  if (ali) for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) fija(ali + y, ali + x, Math.max(Math.abs(y), Math.abs(x)) !== 1)
  const formato = (m) => { const d = m; let r = d << 10; for (let i = 14; i >= 10; i--) if ((r >> i) & 1) r ^= 0x537 << (i - 10); const f = ((d << 10) | r) ^ 0x5412, b = (i) => (f >> i) & 1
    for (let i = 0; i < 15; i++) { const k = b(i); if (i < 6) fija(i, 8, k); else if (i < 8) fija(i + 1, 8, k); else fija(N - 15 + i, 8, k); if (i < 8) fija(8, N - 1 - i, k); else if (i < 9) fija(8, 15 - i, k); else fija(8, 14 - i, k) } fija(N - 8, 8, 1) }
  formato(0); const orden = []; for (let x = N - 1, sube = true; x > 0; x -= 2, sube = !sube) { if (x === 6) x--; for (let i = 0; i < N; i++) { const y = sube ? N - 1 - i : i; for (const q of [x, x - 1]) if (!F[y][q]) orden.push([y, q]) } }
  orden.forEach(([y, x], i) => { M[y][x] = i >> 3 < todo.length ? (todo[i >> 3] >> (7 - (i & 7))) & 1 : 0 })
  const castigo = (A) => { let s = 0, neg = 0; for (const T of [A, A[0].map((_, x) => A.map((f) => f[x]))]) for (const f of T) { let r = 1; for (let i = 1; i <= N; i++) if (f[i] === f[i - 1]) r++; else { if (r > 4) s += r - 2; r = 1 } const j = f.join(''); for (const p of ['10111010000', '00001011101']) for (let k = j.indexOf(p); k >= 0; k = j.indexOf(p, k + 1)) s += 40 } for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { neg += A[y][x]; if (y && x && A[y][x] === A[y - 1][x] && A[y][x] === A[y][x - 1] && A[y][x] === A[y - 1][x - 1]) s += 3 } return s + Math.floor(Math.abs((neg / N / N) * 20 - 10)) * 10 }
  let mejor = null, menos = Infinity
  MASCARA.forEach((f, m) => { formato(m); const A = M.map((r, y) => r.map((c, x) => (F[y][x] ? c : c ^ (f(y, x) === 0 ? 1 : 0)))), k = castigo(A); if (k < menos) { menos = k; mejor = A } })
  return mejor
}
export function qr(texto, clase = 'qr') {
  const A = matriz(texto), N = A.length; let d = ''
  A.forEach((f, y) => { for (let x = 0; x < N; x++) if (f[x]) { let n = 1; while (f[x + n]) n++; d += `M${x + 2} ${y + 2.5}h${n}`; x += n } })
  return `<svg class="${clase}" viewBox="0 0 ${N + 4} ${N + 4}" role="img" aria-label="Código QR" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${N + 4}v${N + 4}H0z"/><path stroke="#101614" stroke-width="1.01" fill="none" d="${d}"/></svg>`
}
