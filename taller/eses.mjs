// La «s» de la voz de Arturo suena a «sh»: su soplo se concentra entre 3 y 4 kHz, y en una «s» va de 5 a 10.
// Aquí se corrige sin volver a grabar. Solo cambia los instantes en que dice «s», «z» o «c» suave, y suaviza la «ll» y la «y»,
// que en Argentina también silban. La «ch», la «j», la «f» y las vocales no se tocan.
// Cuando todas las historias estén grabadas con Kate, este archivo ya no hace falta.
const { sqrt, cos, sin, PI, min, max, round } = Math, N = 1024, SALTO = N / 4
const VENTANA = Float64Array.from({ length: N }, (_, i) => sqrt(0.5 - 0.5 * cos((2 * PI * i) / N)))
// Decibeles que se suman a cada frecuencia, en Hz.
const CURVA = [[0, 0], [1000, 0], [1600, -8], [2200, -13], [3000, -16], [3900, -15], [4600, -5], [5200, 5], [6200, 8], [7600, 8], [9000, 4], [11000, 0], [14000, -2], [24000, -2]]
const CURVA_LL = [[0, 0], [2300, 0], [2800, -6], [3300, -11], [8000, -11], [11000, -7], [24000, -7]]
const paso = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const curva = (C, f) => { let i = 1; while (C[i][0] < f) i++; const [a, u] = C[i - 1], [b, v] = C[i]; return u + ((v - u) * (f - a)) / (b - a) }

function fft(re, im, vuelta) {
  for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t } }
  for (let l = 2; l <= N; l <<= 1) {
    const a = ((vuelta ? 2 : -2) * PI) / l
    for (let k = 0; k < l / 2; k++) { const c = cos(a * k), s = sin(a * k); for (let i = k; i < N; i += l) { const q = i + l / 2, x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c; re[q] = re[i] - x; im[q] = im[i] - y; re[i] += x; im[i] += y } }
  }
}

// x: la voz · letras, inicio y fin: qué dice en cada segundo, como lo entrega ElevenLabs
export function aclara(x, hz, letras, inicio, fin) {
  const cuadros = Math.ceil(x.length / SALTO) + 4, donde = new Float32Array(cuadros), ll = new Float32Array(cuadros), y = new Float32Array(x.length), L = letras.toLowerCase()
  const marca = (D, a, b, v) => { const p = max(0, round((a * hz) / SALTO)), q = min(cuadros - 1, round((b * hz) / SALTO)); for (let i = p; i <= q; i++) D[i] = v && min(v, (i - p + 1) / 3, (q - i + 1) / 3) > D[i] ? min(v, (i - p + 1) / 3, (q - i + 1) / 3) : v ? D[i] : 0 }
  const vocal = /[aeiouáéíóú]/
  // Los números escritos con cifras también traen eses («1368»); el 8 no, porque es «ocho».
  for (let i = 0; i < L.length; i++) if (/[szx0-79]/.test(L[i]) || (L[i] === 'c' && /[eiéí]/.test(L[i + 1] || ''))) marca(donde, inicio[i] - 0.07, fin[i] + 0.07, 1)
  for (let i = 0; i < L.length; i++) {
    if (L[i] === 'c' && L[i + 1] === 'h') marca(donde, inicio[i] - 0.02, fin[i + 1] + 0.02, 0)
    else if (/[jf8]/.test(L[i]) || (L[i] === 'g' && /[eiéí]/.test(L[i + 1] || ''))) marca(donde, inicio[i], fin[i], 0)
    else if ((L[i] === 'l' && L[i + 1] === 'l') || (L[i] === 'y' && vocal.test(L[i + 1] || ''))) { const z = fin[L[i] === 'l' ? i + 1 : i]; marca(donde, inicio[i], z, 0); marca(ll, inicio[i] - 0.02, z + 0.02, 1) }
  }
  const re = new Float64Array(N), im = new Float64Array(N), de = (f) => round((f * N) / hz), [G, H] = [CURVA, CURVA_LL].map((C) => Float64Array.from({ length: N / 2 + 1 }, (_, i) => curva(C, (i * hz) / N)))
  let cambiados = 0
  for (let c = 0; c < cuadros; c++) {
    const o = c * SALTO - N / 2
    for (let i = 0; i < N; i++) { re[i] = (x[o + i] || 0) * VENTANA[i]; im[i] = 0 }
    if (donde[c] || ll[c]) {
      fft(re, im)
      let bajo = 1e-12, alto = 0; for (let i = de(80); i < de(14000); i++) { const p = re[i] * re[i] + im[i] * im[i]; if (i < de(2000)) bajo += p; else alto += p }
      // Solo donde de verdad hay soplo; en la orilla con la vocal entra poco a poco.
      const cuanto = donde[c] * paso(0.5, 0.9, alto / (alto + bajo)); if (cuanto > 0.01 || ll[c]) cambiados++
      for (let i = 0; i <= N / 2; i++) { const g = 10 ** ((G[i] * cuanto + H[i] * ll[c]) / 20); re[i] *= g; im[i] *= g; if (i && i < N / 2) { re[N - i] *= g; im[N - i] *= g } }
      fft(re, im, true); for (let i = 0; i < N; i++) re[i] /= N
    }
    for (let i = 0; i < N; i++) if (o + i >= 0 && o + i < y.length) y[o + i] += re[i] * VENTANA[i] * 0.5
  }
  return { y, cambio: cambiados / cuadros }
}

// Qué tan clara es la «s» de una voz: el centro de su soplo en Hz y cuántas suenan a «sh». Una «s» clara pasa de 6,000.
export function oyeEses(x, hz) {
  const F = [], S = [], re = new Float64Array(N), im = new Float64Array(N), de = (f) => round((f * N) / hz); let g = []
  for (let o = 0; o + N < x.length; o += SALTO) {
    for (let i = 0; i < N; i++) { re[i] = x[o + i] * VENTANA[i] ** 2; im[i] = 0 }
    fft(re, im); let bajo = 1e-12, alto = 0, peso = 0; for (let i = de(80); i < de(14000); i++) { const p = re[i] * re[i] + im[i] * im[i]; if (i < de(1500)) bajo += p; else { alto += p; peso += (p * i * hz) / N } }
    F.push({ alto, peso, soplo: alto / (alto + bajo) })
  }
  const piso = F.map((f) => f.alto).sort((a, b) => b - a)[Math.floor(F.length * 0.02)] * 0.02
  for (const f of [...F, { soplo: 0 }]) if (f.soplo > 0.85 && f.alto > piso) g.push(f); else { if (g.length > 4) S.push(g.reduce((s, f) => s + f.peso, 0) / g.reduce((s, f) => s + f.alto, 0)); g = [] }
  S.sort((a, b) => a - b); return { n: S.length, centro: S[S.length >> 1] || 0, sh: S.filter((f) => f < 5400).length / (S.length || 1) }
}
