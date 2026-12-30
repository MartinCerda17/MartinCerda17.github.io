// Mide qué tan clara es la «s» de una voz. En español su soplo va de 6 a 10 kHz; si se queda entre 3 y 4, suena a «sh».
// Conviene saberlo antes de grabar: la primera voz del museo sonaba así, no se pudo corregir bien y hubo que cambiarla.
const { sqrt, cos, sin, PI, round } = Math, N = 1024, SALTO = N / 4
const VENTANA = Float64Array.from({ length: N }, (_, i) => sqrt(0.5 - 0.5 * cos((2 * PI * i) / N)))

function fft(re, im) {
  for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t } }
  for (let l = 2; l <= N; l <<= 1) {
    const a = (-2 * PI) / l
    for (let k = 0; k < l / 2; k++) { const c = cos(a * k), s = sin(a * k); for (let i = k; i < N; i += l) { const q = i + l / 2, x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c; re[q] = re[i] - x; im[q] = im[i] - y; re[i] += x; im[i] += y } }
  }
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
