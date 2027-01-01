// La «Guía del museo»: qué hay en cada página y cómo se usa. El texto de cada sala está en salas.mjs.
import fs from 'node:fs'
import { COLOR, CSS, NOMBRE, SITIO, foto, liga, lista, qr, sello } from './plantilla.mjs'
import { GENERAL } from './general.mjs'
import { SALAS } from './salas.mjs'
const PLANOS = JSON.parse(fs.readFileSync(new URL('../../fuentes/guias/planos.json', import.meta.url)))
const hoja = (c, dentro, pie = '') => `<section class="hoja ${c}">${dentro}${pie === null ? '' : `<div class="pie"><span>${pie || 'Guía del museo'}</span></div>`}</section>`
const tabla = (cab, filas) => `<table><thead><tr>${cab.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${filas.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map((x) => `<td>${x.replace(/\+ y −/g, '+\u00a0y\u00a0−').replace('W A S D', 'W\u00a0A\u00a0S\u00a0D')}</td>`).join('')}</tr>`).join('')}</tbody></table>`
const ESTILO = `
.tapa { padding: 0; background: #0b1012; color: #f7f1e3 } .tapa .fondo { position: absolute; left: 0; width: 100%; top: 1.62in; display: block }
.tapa .velo { position: absolute; inset: 0; background: linear-gradient(#0b1012 15%, #0b101200 24%, #0b101200 90%, #0b1012 100%) }
.tapa .letras { position: absolute; left: .8in; right: .8in; top: .85in } .tapa h1 { font-size: 62pt; font-weight: 420; line-height: .98 } .tapa h1 em { font-style: normal; color: #ebc583 }
.tapa .letras p { font-size: 14pt; margin-top: .16in; color: #cdd5cd; max-width: 5.4in } .tapa .abajo { position: absolute; left: .8in; right: .8in; bottom: .5in; display: flex; justify-content: space-between; font-size: 10.5pt; color: #cdd5cd }
.hoja > h2 { font-size: 34pt; color: var(--c) } .entrada { font-size: 13pt; line-height: 1.5; margin-top: .12in; max-width: 6.2in; color: #33423c }
h3 { font-size: 17pt; margin: .3in 0 .1in } h4 { font: 650 10.6pt/1.35 D; letter-spacing: 0 }
.indice { margin-top: .34in } .indice li { display: grid; grid-template-columns: .62in 1fr auto; align-items: center; gap: .2in; padding: min(.13in, (7.6in / var(--n) - .56in) / 2) 0; border-top: 1px solid #1a252122 } .indice .sello { width: .56in } .indice b { font: 480 16pt/1.1 F } .indice small { display: block; font-size: 9.6pt; color: #55625c } .indice i { font: 650 11pt D; color: var(--c) }
.pasos { counter-reset: p; display: grid; gap: .13in; margin-top: .2in } .pasos li { counter-increment: p; display: grid; grid-template-columns: .42in 1fr; gap: .12in } .pasos li::before { content: counter(p); font: 480 21pt/1 F; color: var(--c) }
.heroe { display: flex; flex-direction: column; padding-top: 0 } .heroe .grande { flex: 0 1 4.15in; min-height: 2.6in; width: 8.5in; margin: 0 -.8in .35in; object-fit: cover } .heroe > :not(img) { flex-shrink: 0 } .heroe table { font-size: 9.3pt } .heroe td, .heroe th { padding: .048in .12in .048in 0 } .heroe tbody th { width: 24% } .heroe h3 { margin-top: .24in } .heroe h2 { font-size: 46pt } .heroe .lado { display: grid; grid-template-columns: 1fr 1.32in; gap: .4in; align-items: start } .heroe .lado .liga { display: grid; gap: .06in; font-size: 8.6pt; justify-items: start; overflow-wrap: anywhere } .heroe .lado .qr { width: 1.15in; height: 1.15in; margin: -.03in 0 0 -.05in }
.tres { display: grid; grid-template-columns: repeat(3, 1fr); gap: .3in; margin-top: .3in } .tres h4 { color: var(--c); font: 480 14pt/1.15 F; margin-bottom: .05in } .tres p { font-size: 9.8pt; line-height: 1.45 }
.plano { position: relative; margin: .2in 0 .22in; border-radius: 9px; overflow: hidden; line-height: 0 } .plano img { width: 100% } .plano i, .partes li::before { font: 650 9.6pt/1 D; display: grid; place-items: center; width: .25in; height: .25in; border-radius: 50%; background: var(--c); color: #fff } .plano i { position: absolute; translate: -50% -50%; box-shadow: 0 0 0 2px #fff }
.partes { counter-reset: n; columns: 2; column-gap: .36in } .partes li { counter-increment: n; display: grid; grid-template-columns: .25in 1fr; gap: .12in; break-inside: avoid; padding: .055in 0; font-size: 9.8pt; line-height: 1.42 } .partes li::before { content: counter(n) }
table { width: 100%; border-collapse: collapse; font-size: 9.7pt; line-height: 1.38 } th, td { text-align: left; vertical-align: top; padding: .062in .16in .062in 0; border-bottom: 1px solid #1a252122 } thead th { font-weight: 650; color: var(--c); border-color: var(--c) } tbody th { font-weight: 650; width: 25% }
.secciones li { display: grid; grid-template-columns: 1.42in 1fr; gap: .2in; padding: .085in 0; border-top: 1px solid #1a252122; font-size: 9.8pt; line-height: 1.45 } .secciones b { font: 480 13.5pt/1.15 F; color: var(--c) }
.hoja > h2 + table, .entrada + table, .hoja > h2 + .secciones, .entrada + .secciones { margin-top: .26in } td a { color: inherit; text-decoration: underline; text-decoration-color: #1a252155; text-underline-offset: 2px }
.puntos li { padding: .05in 0 .05in .2in; position: relative; break-inside: avoid } .puntos li::before { content: ''; position: absolute; left: 0; top: .135in; width: .075in; height: .075in; border-radius: 50%; background: var(--c) }
.par { display: grid; grid-template-columns: 1fr 1fr; gap: .2in; margin: .2in 0 .1in } .par img { width: 100%; object-fit: cover; border-radius: 9px; display: block } .par figcaption { font-size: 8.8pt; color: #55625c; margin-top: .05in }
.dos { display: grid; grid-template-columns: 1fr 1fr; gap: .1in .42in } .caja { background: var(--k); border-radius: 12px; padding: .2in .24in; margin-top: .22in } .caja h3 { margin-top: 0 } .ligas { display: grid; grid-template-columns: 1fr 1fr; gap: .15in .3in; margin-top: .14in }
`
const sala = (s) => [
  hoja(`${s.id} heroe llena`, `<img class="grande" src="${foto(s.id)}" alt="${s.alt}"${s.mira ? ` style="object-position:${s.mira}"` : ''}><div class="lado"><div><h2>${NOMBRE[s.id]}</h2><p class="entrada">${s.intro}</p></div>${liga(s.id === 'museo' ? '' : s.id + '/', `martincerda17.github.io${s.id === 'museo' ? '' : '/' + s.id}`)}</div><div class="tres">${s.brilla.map(([t, d]) => `<div><h4>${t}</h4><p>${d}</p></div>`).join('')}</div>${s.manejo ? `<h3>Cómo se maneja</h3>${PIEZAS.manejo(s.manejo)}` : ''}`, NOMBRE[s.id]),
  ...s.hojas.map((h) => hoja(s.id, h.map(pieza).join(''), NOMBRE[s.id])),
]
const PIEZAS = {
  titulo: (t) => `<h2>${t}</h2>`, sub: (t) => `<h3>${t}</h3>`, texto: (t) => `<p class="entrada">${t}</p>`, parrafo: (t) => `<p>${t}</p>`,
  plano: ({ foto: f, alt, partes }) => `<div class="plano"><img src="${foto(f)}" alt="${alt}">${PLANOS[f].map(([x, y], i) => `<i style="left:${Math.min(98, Math.max(2, x))}%;top:${Math.min(97, Math.max(3, y))}%">${i + 1}</i>`).join('')}</div><ol class="partes">${partes.map(([n, d]) => `<li><span><b>${n}.</b> ${d}</span></li>`).join('')}</ol>`,
  secciones: (l) => `<ul class="secciones">${l.map(([n, d]) => `<li><b>${n}</b><span>${d}</span></li>`).join('')}</ul>`, manejo: (l) => tabla(['', 'Ratón', 'Dedo', 'Teclado'], l), tabla: ([c, l]) => tabla(c, l.map((f) => f.map((x) => (/^\w+\/#\S+$/.test(x) ? `<a href="${SITIO + x}">${x}</a>` : x)))),
  puntos: (l) => lista(l, 'puntos'), puntos2: (l) => lista(l, 'puntos dos'), pasos: (l) => `<ol class="pasos">${l.map((x) => `<li><span>${x}</span></li>`).join('')}</ol>`, caja: ([t, l]) => `<div class="caja"><h3>${t}</h3>${Array.isArray(l) ? lista(l, 'puntos') : `<p>${l}</p>`}</div>`,
  ligas: (l) => `<div class="ligas">${l.map(([t, d, r]) => liga(r, `<b>${t}</b>${d}`)).join('')}</div>`, fotos: ([alto, ...l]) => `<div class="par">${l.map(([f, alt, pie]) => `<figure><img src="${foto(f)}" alt="${alt}" style="height:${alto}in"><figcaption>${pie}</figcaption></figure>`).join('')}</div>`, foto: ([f, alt, alto]) => `<div class="plano"><img src="${foto(f)}" alt="${alt}"${alto ? ` style="height:${alto}in;object-fit:cover"` : ''}></div>`,
}
const pieza = (x) => { const [k, v] = Object.entries(x)[0]; return PIEZAS[k](v) }
const cuerpo = [], donde = {}
const mete = (l, k) => { if (k) donde[k] = cuerpo.length + 3; cuerpo.push(...l) }
mete([hoja('museo', GENERAL.empieza.map(pieza).join(''))], 'empieza')
for (const s of SALAS) mete(sala(s), s.id)
for (const [k, h] of Object.entries(GENERAL.cierre)) mete([hoja('museo', h.map(pieza).join(''))], k)
const indice = [['museo', 'Empieza aquí', 'Entrar, moverse, el sonido y el recorrido de cada sala', 'empieza'], ...SALAS.map((s) => [s.id, NOMBRE[s.id], s.lema, s.id]), ...GENERAL.indice]
export const html = `<!doctype html><html lang="es-MX"><head><meta charset="utf-8"><title>Guía del museo · Museo de Mundos</title><style>${CSS}${ESTILO}</style></head><body>
${hoja('tapa llena', `<img class="fondo" src="${foto('tapa')}" alt="Cuatro esferas de cristal: la Tierra, un bosque con dinosaurios, un jardín y la galaxia"><div class="velo"></div><div class="letras"><h1>Guía del <em>museo</em></h1><p>Qué hay en cada sala, qué puedes hacer y cómo se maneja.</p></div><div class="abajo"><span>Museo de Mundos</span><span>martincerda17.github.io</span></div>`, null)}
${hoja('museo', `<h2>Qué hay adentro</h2><p class="entrada">${GENERAL.presenta}</p><ul class="indice" style="--n:${indice.length}">${indice.map(([c, t, d, k]) => `<li class="${c}">${sello(c)}<span><b>${t}</b><small>${d}</small></span><i>${donde[k]}</i></li>`).join('')}</ul>`)}
${cuerpo.join('\n')}</body></html>`
