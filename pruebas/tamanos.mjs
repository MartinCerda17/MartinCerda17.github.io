// De 320 a 1920 px: nada se encima, nada se sale, los botones se alcanzan con el dedo y la página no se recorre de lado.
import { abre, assert, espera, fin } from './base.mjs'
const grupos = [[[320, 568], [360, 740], [390, 844]], [[667, 375], [844, 390], [768, 1024]], [[1024, 768], [1280, 720], [1366, 768], [1920, 1080]]]
const mide = () => {
  const w = innerWidth, h = innerHeight, ve = (e) => e && e.offsetWidth && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[inert]') && (() => { for (let x = e; x; x = x.parentElement) if (+getComputedStyle(x).opacity < 0.1) return false; return true })(), cajas = (s) => [...document.querySelectorAll(s)].filter(ve).map((e) => [s, e.getBoundingClientRect(), e])
  const choca = (a, b) => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1, mal = []
  // La base de cada esfera llega a 1.32 radios: los letreros no la pisan.
  const P = [...cajas('.barra .casa'), ...cajas('.barra nav'), ...cajas('.saludo h1'), ...cajas('.saludo p'), ...cajas('.saludo .voz'), ...cajas('.rotulo'), ...cajas('.volver'), ...cajas('.ficha.abierta'), ...cajas('.borde .cuenta'), ...cajas('.baja')]
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) if (choca(P[i][1], P[j][1])) mal.push(P[i][0] + ' con ' + P[j][0])
  // El subtítulo tiene libre la franja de abajo. En un celular acostado pisa la base de madera, no el cristal.
  for (const [s, t] of cajas('.subtitulo')) { for (const [q, r] of P) if (choca(t, r)) mal.push(s + ' con ' + q); if (t.left < 8 || t.right > w - 8 || t.bottom > h) mal.push('subtítulo cortado'); for (const [, r] of cajas('.esfera')) if (Math.hypot(Math.max(t.left - r.x - r.width / 2, 0, r.x + r.width / 2 - t.right), Math.max(t.top - r.y - r.height / 2, 0)) < r.width * 0.45) mal.push('subtítulo sobre una esfera') }
  const foco = document.getElementById('inicio').dataset.foco; if (!foco) for (const [, r, e] of cajas('.esfera')) { const R = r.width / 2, x = r.left + R, y = r.top + R; for (const [s, t] of P) { const dx = Math.max(t.left - x, 0, x - t.right), dy = Math.max(t.top - y, 0, y - t.bottom); if (Math.hypot(dx, dy) < R * 0.97 || (dx < R * 0.7 && t.top < y + R * 1.3 && t.bottom > y)) mal.push(s + ' sobre la esfera ' + e.getAttribute('aria-label').slice(8, 18)) } if (r.left < 0 || r.right > w) mal.push('esfera cortada') }
  const b = [...document.querySelectorAll('header a,header button,.rotulo a,.volver,.ficha.abierta a,.ficha.abierta button,.baja,.punto.ve,.voz')].filter(ve), fuera = b.filter((x) => { const r = x.getBoundingClientRect(); return r.left < -1 || r.right > w + 1 || (!x.closest('.ficha, .museo') && (r.top < -1 || r.bottom > h + 1)) }).map((x) => x.innerText || x.id)
  const m = matchMedia('(pointer: coarse)').matches ? 21 : 15, chicos = b.filter((x) => { const r = x.getBoundingClientRect(); return r.height < m * 2 || r.width < m * 2 }).map((x) => (x.innerText || x.id).slice(0, 24) + ' ' + Math.round(x.getBoundingClientRect().width) + '×' + Math.round(x.getBoundingClientRect().height))
  // La sala de cerca debe ofrecer la entrada sin tener que buscarla.
  const e = foco && document.querySelector('.ficha.abierta a[data-entra]').getBoundingClientRect(); if (e && (e.bottom > h || e.top < 0)) fuera.push('la entrada queda fuera de la vista')
  const corto = [...document.querySelectorAll('h1,h2,h3,.rotulo p,.boton,.entra,.pregunta span,.cuenta')].filter((x) => ve(x) && x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).display !== 'inline').map((x) => x.innerText.slice(0, 24))
  return { mal: [...new Set(mal)], fuera, chicos, corto, ancho: document.documentElement.scrollWidth - w }
}
const quejas = []
await Promise.all(grupos.map(async (g) => {
  const movil = g !== grupos[2], { p, errores, di, cierra } = await abre('', { w: g[0][0], h: g[0][1], movil, q: '?nivel=0', quieto: true })
  // Al girar el equipo o cambiar la ventana no se pierde ninguna planta dentro de las esferas.
  const plantas = () => di(() => Object.values(museo.V.Q).map((q) => q.m?.B?.visibles ?? 0).join()), todas = await plantas()
  try {
    for (const [n, f] of [['todas', () => museo.acerca('')], ...[0, 1, 2, 3].map((i) => ['frase' + i, new Function(`const e = document.querySelector('.subtitulo'); e.hidden = false; [...e.children].forEach((x, k) => (x.hidden = k !== ${i}))`)]), ['cerca', () => { document.querySelector('.subtitulo').hidden = true; museo.acerca('mesozoico') }], ['pregunta', () => museo.abre('placas')], ['espacio', () => museo.acerca('espacio')], ['aqui', () => museo.abre('galaxia')], ['clase', () => { museo.acerca(''); document.getElementById('clase').scrollIntoView() }]]) {
      await di(f)
      for (const [w, h] of g) {
        await p.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: movil, hasTouch: movil }); await espera(420); if (n !== 'clase') await di(() => scrollTo(0, 0))
        const r = await di(mide); if (n === 'todas' && (await plantas()) !== todas) r.mal.push(`plantas: había ${todas} y quedaron ${await plantas()}`)
        if (process.env.FOTOS) await p.screenshot({ path: `${process.env.FOTOS}/${n}-${w}.png` })
        if (n === 'clase') { r.mal = []; r.fuera = [] } if (n === 'pregunta' || n === 'aqui') r.fuera = r.fuera.filter((x) => !/entrada/.test(x))
        if (r.mal.length || r.fuera.length || r.chicos.length || r.corto.length || r.ancho > 0) quejas.push(`${n} ${w}×${h} ${JSON.stringify(r)}`)
      }
    }
    assert.deepEqual(errores, [])
  } finally { await cierra() }
}))
fin(quejas.length ? quejas.join('\n') : grupos.flat().map((x) => x.join('×')).join(', ') + ' OK', quejas.length ? 1 : 0)
