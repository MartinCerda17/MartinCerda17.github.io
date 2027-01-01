// La página de la portada: qué esfera está de cerca, las curiosidades, la voz y la entrada a cada sala.
// Es ligera y funciona sola con fotos; los mundos en 3D (vitrina.js) llegan después y ocupan su lugar.
import { COSAS, SALAS } from './textos.js'
import { atmosphere } from './sonido.js'
import { nivelDeEquipo } from './vivo/ritmo.js'
import { recorrido } from './guia.js'
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], Q = new URLSearchParams(location.search)
const gal = $('#inicio'), lienzo = $('#lienzo'), letrero = $('.letrero'), quieto = matchMedia('(prefers-reduced-motion: reduce)'), tacto = matchMedia('(pointer: coarse)')
const SALA = Object.fromEntries(SALAS.map((s) => [s.id, s])), COSA = Object.fromEntries(SALAS.flatMap((s) => s.curiosas.map((c) => [c.id, { ...c, sala: s.id }]))), TOTAL = Object.keys(COSA).length
const local = location.protocol === 'file:', CARPETA = { meridiano: 'Meridiano', mesozoico: 'Mesozoico', botanica: 'Botanica', espacio: 'Espacio' }
// Con las cinco carpetas juntas, el museo completo se recorre con doble clic y sin conexión.
const ruta = (id, h = '') => (local ? `../../${CARPETA[id]}/docs/index.html` : `${id}/`) + h
for (const a of $$('a[data-sala]')) a.href = ruta(a.dataset.sala, a.hash)
const guarda = { lee(k) { try { return localStorage.getItem(k) } catch { return null } }, pon(k, v) { try { localStorage.setItem(k, v) } catch { /* sin memoria */ } } }
let foco = '', abierta = '', V = null, turno = 0

// ---------- avisos ----------
let reloj = 0
function avisa(t, s = 4.5) { const a = $('#aviso'); a.textContent = t; a.classList.add('ve'); clearTimeout(reloj); reloj = setTimeout(() => a.classList.remove('ve'), s * 1000) }
let relojL = 0
function rotula(x, y, texto, liga) {
  $('b', letrero).textContent = texto; const a = $('a', letrero); a.textContent = liga ? liga[0] : ''; if (liga) a.href = liga[1]
  letrero.hidden = false; const w = letrero.offsetWidth, W = gal.clientWidth; letrero.style.translate = `${Math.max(10, Math.min(W - w - 10, x - w / 2))}px ${Math.max(foco ? $('.volver').offsetTop + 52 : 70, y - 70)}px`
  clearTimeout(relojL); relojL = setTimeout(() => (letrero.hidden = true), 5200)
}

// ---------- sonido ----------
const S = atmosphere({ tema: 'museo', dato: 'data-do', clase: '', cambia: pintaSonido, avisa: subtitula, falla: () => avisa('No se pudo bajar la grabación. Revisa tu conexión.') })
function pintaSonido() { const b = $('#sonido'); b.setAttribute('aria-pressed', S.on); b.title = S.on ? 'Quitar el sonido' : 'Poner el sonido' }
pintaSonido()
for (const e of $$('[data-voz]')) e.outerHTML = S.boton(e.dataset.voz)
// La bienvenida se lee mientras se escucha; con una esfera de cerca, el letrero taparía su ficha.
function subtitula(id, si) { if (id === 'bienvenida') $('.subtitulo').hidden = !si || !!foco }

// ---------- todas las esferas o una de cerca ----------
const LUGAR = (k, i) => (i < 0 ? k + 1 : k === i ? 'centro' : (k < i ? 'antes' : 'despues') + (Math.abs(k - i) > 1 ? '2' : ''))
let porTecla = false
function acerca(id, { historia = true, teclado = false } = {}) {
  if (id === foco) return
  const antes = foco, i = SALAS.findIndex((s) => s.id === id); foco = id; if (id) G.noInvita(); gal.dataset.foco = id; letrero.hidden = true; if (abierta) cierra()
  SALAS.forEach((s, k) => { $(`.mundo[data-sala="${s.id}"]`).dataset.lugar = LUGAR(k, i); const f = $(`[data-ficha="${s.id}"]`), si = s.id === id; f.classList.toggle('abierta', si); f.inert = !si; if (si) f.scrollTop = 0 })
  $('.volver').hidden = !id; S.calla(); subtitula(S.habla, true); V?.foco(id || null)
  for (const p of $$('.punto')) p.classList.toggle('ve', false)
  // El botón de regresar del navegador siempre lleva de una esfera a todas.
  if (historia && !G.capas) antes ? history.replaceState(history.state, '', '#' + (id || 'inicio')) : history.pushState({ todas: 1 }, '', '#' + id)
  if (id && teclado) $(`#f-${id}`).focus({ preventScroll: true })
  else if (!id && teclado) $(`.mundo[data-sala="${antes}"] .esfera`).focus({ preventScroll: true })
}
const segunUrl = () => { acerca(SALA[location.hash.slice(1)] ? location.hash.slice(1) : '', { historia: false, teclado: porTecla }); porTecla = false }
function aleja(teclado) { if (!foco) return; S.toca(0); if (history.state?.todas) { porTecla = teclado; history.back() } else acerca('', { teclado }) }
addEventListener('popstate', () => {
  if (queda) { history.replaceState(history.state, '', '#' + queda); queda = '' }
  if (history.state?.guia) return G.capas || G.abre() // se llegó con «adelante»
  if (G.capas && (!foco || G.hoja)) G.cierra()
  if (G.capas) { acerca('', { historia: false }); anotaGuia() } else segunUrl()
})
addEventListener('hashchange', () => { if (!history.state?.guia) location.hash === '#guia' && !G.capas ? enlaceGuia() : segunUrl() })

// ---------- curiosidades ----------
const vistas = new Set((guarda.lee('museo:curiosas') || '').split(',').filter((x) => COSA[x]))
function pintaCuenta() {
  for (const e of $$('[data-cosa], [data-perla]')) e.classList.toggle('vista', vistas.has(e.dataset.cosa || e.dataset.perla))
  const n = vistas.size; $('#cuenta').textContent = !n ? 'Hay doce curiosidades escondidas' : n < TOTAL ? `Llevas ${n} de ${TOTAL} curiosidades` : 'Encontraste las doce'
}
pintaCuenta()
function cierra() { const b = $(`.pregunta[data-cosa="${abierta}"]`); if (b) { b.setAttribute('aria-expanded', 'false'); $('#r-' + abierta).inert = true } if (S.habla === abierta) S.calla(); V?.suelta(COSA[abierta]?.sala); abierta = ''; gal.classList.remove('asoma') }
function abre(id) {
  if (id === abierta) return cierra()
  if (abierta) cierra()
  const c = COSA[id], b = $(`.pregunta[data-cosa="${id}"]`), r = $('#r-' + id); abierta = id; letrero.hidden = true; b.setAttribute('aria-expanded', 'true'); r.inert = false
  setTimeout(() => b.closest('li').scrollIntoView({ block: 'nearest', behavior: quieto.matches ? 'auto' : 'smooth' }), 420)
  const p = V?.punto(c.sala, c.donde), e = $(`.mundo[data-sala="${c.sala}"] .esfera`); if (p) { const q = lienzo.getBoundingClientRect(), k = e.getBoundingClientRect(); gal.style.setProperty('--alto', (((p.y + q.top - k.top) / k.height - 0.5) * 2).toFixed(3)) }
  gal.classList.add('asoma'); V?.mira(c.sala, c.donde); if (c.sala === 'mesozoico' && c.donde !== 'ginkgo') ruge(c.donde)
  if (vistas.has(id)) return S.toca(1)
  vistas.add(id); guarda.pon('museo:curiosas', [...vistas].join(',')); pintaCuenta(); S.toca(3)
  if (vistas.size === TOTAL) { for (const s of SALAS) V?.agita(s.id, 1.2); S.toca(6); avisa('Encontraste las doce. Adentro de cada sala hay cientos más.', 7) }
}
const LARGO = { brachiosaurus: 22, stegosaurus: 9 }
const ruge = (id) => S.call({ id, length: LARGO[id] })

// ---------- tocar algo dentro de la esfera ----------
function hora(lo) { const h = (((Date.now() / 36e5) % 24) + lo / 15 + 24) % 24, H = Math.floor(h), m = Math.floor((h - H) * 60), p = H < 5 ? 'de la madrugada' : H < 12 ? 'de la mañana' : H < 19 ? 'de la tarde' : 'de la noche'; return `${H % 12 || 12}:${String(m).padStart(2, '0')} ${p}` }
function tocaMundo(e) {
  const c = lienzo.getBoundingClientRect(), x = e.clientX - c.left, y = e.clientY - c.top, r = V?.toca(foco, x, y)
  if (!r) { V?.agita(foco, 0.35); S.toca(1); return }
  if ('la' in r) { S.toca(2, 0.5); const n = (v, a, b) => `${Math.round(Math.abs(v))}° ${v < 0 ? b : a}`; return rotula(x, y, `${n(r.la, 'N', 'S')}, ${n(r.lo, 'E', 'O')}. Según el sol, ahí ${/^1:/.test(hora(r.lo)) ? 'es la' : 'son las'} ${hora(r.lo)}`) }
  const q = COSAS[foco]?.[r.id]; if (r.animal) ruge(r.id); else S.toca(2, 0.6)
  if (q) rotula(x, y, q[0], ['Conocer', ruta(foco, q[1])])
}

// ---------- entrar a una sala ----------
// Al regresar, la sala se desvanece sobre la portada. Solo se pide al llegar: al irse ya se vuela hacia el cristal, y no todas las salas lo aceptan.
const VUELTA = $('#vuelta')
addEventListener('pagehide', () => (VUELTA.disabled = false))
function entra(a) {
  const s = SALA[a.dataset.sala]; if (document.body.classList.contains('entrando')) return
  acerca(s.id, { historia: false }); S.corta(); letrero.hidden = true; if (abierta) cierra(); document.body.classList.add('entrando'); S.toca(5); S.sale(0.95); V.entra(s.id, s.fondo); setTimeout(() => (location.href = a.href), 980)
}
addEventListener('pageshow', (e) => { setTimeout(() => (VUELTA.disabled = true), 300); if (!e.persisted) return; document.body.classList.remove('entrando'); V?.vuelve(); segunUrl() })
// Al acercar el ratón o el foco, la sala se va bajando.
const pedidas = new Set()
function prepara(e) { const a = e.target.closest?.('a[data-sala]'), id = a?.dataset.sala; if (!id || local || pedidas.has(id) || navigator.connection?.saveData) return; pedidas.add(id); const l = document.createElement('link'); l.rel = 'prefetch'; l.href = ruta(id); document.head.append(l) }
document.addEventListener('pointerover', prepara, { passive: true }); document.addEventListener('focusin', prepara)

// ---------- toques y teclas ----------
document.addEventListener('click', (e) => {
  const b = e.target.closest('button, a'); if (!b) { if (!e.target.closest('.letrero')) letrero.hidden = true; return }
  const teclado = e.detail === 0, d = b.dataset.do || ''
  if (b.matches('a[data-entra]') && V && !quieto.matches && !e.button && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); return entra(b) }
  if (d.startsWith('ver:')) { const id = d.slice(4); if (foco !== id) { acerca(id, { teclado }); S.toca(4) } else if (!teclado) tocaMundo(e) }
  else if (d.startsWith('voz:')) S.alterna_voz(d.slice(4))
  else if (d === 'volver') aleja(teclado)
  else if (d === 'agita') { agitadas++; V?.agita(foco); S.toca(4) }
  else if (d === 'guia') G.abre()
  else if (d === 'recorrido') G.empieza()
  else if (b.dataset.cosa) abre(b.dataset.cosa)
  else if (b.id === 'sonido') S.alterna()
  else if (b.id === 'luz') lampara(b.getAttribute('aria-pressed') !== 'true')
})
function lampara(noche) { const b = $('#luz'); b.setAttribute('aria-pressed', noche); b.title = noche ? 'Prender la luz' : 'Apagar la luz'; V?.lampara(noche); S.toca(noche ? 0 : 3) }
addEventListener('keydown', (e) => { if (e.key === 'Escape') { S.corta(); aleja(true) } })

// ---------- la guía ----------
// Abierta ocupa un lugar en el historial, para que «atrás» la cierre sin salir del museo. Si se cierra con una esfera de cerca, esa
// esfera se queda con su lugar: el de la guía, o el de la esfera que ya estaba abierta debajo («queda»).
let agitadas = 0, queda = ''
const G = recorrido({
  foco: () => foco, abierta: () => abierta, agitadas: () => agitadas, viva: () => !!V, giros: () => SALAS.reduce((s, x) => s + (V?.vuelta(x.id) || 0), 0), calla: () => S.corta(), ruta: (id) => (id === 'museo' ? '#inicio' : ruta(id)),
  acerca(id) { scrollTo({ top: 0, behavior: 'instant' }); acerca(id, { historia: false }) }, limpia: () => acerca('', { historia: false }),
  puede: () => !foco && scrollY < innerHeight * 0.4 && !document.body.classList.contains('entrando') && $('.subtitulo').hidden, cambia: anotaGuia, quieta: () => gal.offsetHeight <= innerHeight + 1,
})
function anotaGuia(como) {
  const h = history.state
  if (como === 'idea') return h?.guia && history.replaceState(null, '', location.pathname + location.search) // el enlace pone su propio lugar
  if (G.capas) { if (!h?.guia) history.pushState({ guia: 1, esfera: !!SALA[location.hash.slice(1)] }, '', '#guia') }
  else if (h?.guia) { if (foco && !h.esfera) history.replaceState({ todas: 1 }, '', '#' + foco); else { queda = foco; history.back() } }
}
function enlaceGuia() { history.replaceState(null, '', '#inicio'); G.abre() }

// ---------- los mundos en 3D ----------
// Sin tarjeta gráfica se quedan las fotos.
const lapiz = () => { try { return document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }) } catch { return null } }
const nivelDe = (gl) => (tacto.matches && !Q.has('nivel') ? +((navigator.deviceMemory || 6) >= 4 && (navigator.hardwareConcurrency || 6) >= 6) : nivelDeEquipo(gl))
const pide = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s) })
let aLaVista = true
const camina = () => V?.anda(aLaVista && !document.hidden)
function fotos() { document.body.classList.add('fotos'); S.saluda('bienvenida', 'museo'); llego() }
const llego = () => { if (!location.hash || location.hash === '#inicio') G.invita(3200) }
async function monta() {
  const gl = !navigator.connection?.saveData && lapiz(); if (!gl) return fotos()
  const nivel = nivelDe(gl); gl.getExtension('WEBGL_lose_context')?.loseContext()
  try { await Promise.all([pide(__VITRINA__), pide(__TIERRA__)]) } catch { return fotos() }
  V = await VITRINA({
    lienzo, nivel, calma: quieto.matches, mundos: SALAS.map((s) => ({ id: s.id, tinte: s.tinte, giro: s.giro, el: $(`.mundo[data-sala="${s.id}"] .esfera`) })),
    rutas: { tierra: globalThis.TIERRA, ligeros: local ? '../../Mesozoico/docs/ligeros/' : 'mesozoico/ligeros/' },
    al: {
      listo(id) { $(`.mundo[data-sala="${id}"] .esfera`).classList.add('lista') },
      completo() { document.body.classList.add('completa'); S.saluda('bienvenida', 'museo'); llego() },
      falla() { document.body.classList.remove('viva'); for (const e of $$('.esfera')) e.classList.remove('lista') },
      // Las luces siguen a lo que señalan; se esconden si queda del otro lado.
      cambia() { if (!foco) return; for (const p of $$(`.punto[data-de="${foco}"]`)) { const r = V.punto(foco, COSA[p.dataset.cosa].donde), aqui = p.dataset.cosa === abierta, si = !!r && !r.fuera && (!aqui || !!p.dataset.marca); if (p.classList.contains('abierto') !== aqui) p.classList.toggle('abierto', aqui); if (r) p.style.transform = `translate(${r.x.toFixed(1)}px,${r.y.toFixed(1)}px)`; if (p.classList.contains('ve') !== si) p.classList.toggle('ve', si) } },
    },
  })
  document.body.classList.add('viva'); if ($('#luz').getAttribute('aria-pressed') === 'true') V.lampara(true, true)
  if (foco) V.foco(foco); camina(); V.construye()
  new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; camina() }).observe(gal); document.addEventListener('visibilitychange', camina)
  setInterval(() => { if (aLaVista && !document.hidden) S.update(false, $('#luz').getAttribute('aria-pressed') === 'true', (turno += 0.6)) }, 600)
  globalThis.museo = { V, S, G, acerca, abre, entra, get foco() { return foco }, vistas }
}
history.state?.guia ? G.abre() : location.hash === '#guia' ? enlaceGuia() : segunUrl()
// Primero lo que se lee y se ve; el 3D empieza cuando la página ya está en pantalla.
const ya = () => (globalThis.requestIdleCallback ? requestIdleCallback(monta, { timeout: 500 }) : setTimeout(monta, 120))
document.readyState === 'complete' ? ya() : addEventListener('load', ya)
