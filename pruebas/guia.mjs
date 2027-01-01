// El recorrido completo, haciendo cada cosa con ratón o dedo de verdad: cada paso se cumple al hacerlo, y nunca solo.
import { abre, assert, espera, fin } from './base.mjs'
const G = () => { const t = document.querySelector('.guiaT.ve'), a = document.querySelector('.guiaA.ve'), c = (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } }; return { paso: museo.G.paso, hecho: museo.G.hecho, t: t && c(t), titulo: t?.querySelector('h2').textContent, a: a && !a.matches('.no') && +getComputedStyle(a).opacity > 0.5 ? c(a) : null } }
const cruza = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y))
async function recorre([w, h, movil]) {
  const de = `${w}×${h}`, { p, di, errores, cierra } = await abre('', { w, h, movil, q: '?nivel=0', args: ['--mute-audio'], guia: true })
  try {
    // La invitación llega sola, no roba el foco y sale una vez.
    await p.waitForSelector('.guiaI.ve', { timeout: 15000 }); assert(await di(() => document.activeElement === document.body), de + ': la invitación robó el foco')
    const r = await p.$eval('.guiaI', (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, innerWidth - r.right, innerHeight - r.bottom] }); assert(r.every((x) => x >= 0), de + ': la invitación se sale ' + r)
    const toca = async (q) => { const e = await p.waitForSelector(q, { visible: true }), b = await e.boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2; if (movil) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y) }
    const arrastra = async (q) => { const e = await p.$(q), b = await e.boundingBox(), y = b.y + b.height * 0.45, x = b.x + b.width * 0.3; if (movil) { await p.touchscreen.touchStart(x, y); for (let i = 1; i <= 8; i++) await p.touchscreen.touchMove(x + i * 9, y); await p.touchscreen.touchEnd() } else { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 90, y, { steps: 8 }); await p.mouse.up() } }
    await toca('.guiaI [data-guia=empieza]')
    const HACE = { 'Gira un mundo': () => arrastra('.mundo[data-sala=meridiano] .esfera'), 'Acércate': () => toca('.mundo[data-sala=mesozoico] .esfera'), 'Busca las luces': () => toca('.ficha.abierta .pregunta'), 'Agítala': () => toca('.ficha.abierta [data-do=agita]'), 'Vuelve a verlas todas': () => toca('.volver'), 'Entra a una sala': null }
    const n = await di(() => museo.G.pasos.length); assert(n === Object.keys(HACE).length, de + ': faltan pasos en la prueba')
    for (let i = 0; i < n; i++) {
      await p.waitForFunction((i) => museo.G.paso === i, { timeout: 5000 }, i); await espera(i ? 1300 : 5200)
      const g = await di(G); assert(g.titulo in HACE, 'paso desconocido: ' + g.titulo); assert(!g.hecho, `${de}: «${g.titulo}» se cumplió solo`)
      assert(g.t.x >= 0 && g.t.y >= 0 && g.t.x + g.t.w <= w + 1 && g.t.y + g.t.h <= h + 1, `${de}: la tarjeta de «${g.titulo}» se sale`)
      if (g.a) assert(cruza(g.t, g.a) < g.a.w * g.a.h * 0.12, `${de}: la tarjeta tapa lo que señala en «${g.titulo}»`)
      if (HACE[g.titulo]) { await HACE[g.titulo](); await p.waitForFunction(() => museo.G.hecho, { timeout: 5000 }).catch(() => assert(false, `${de}: «${g.titulo}» no se dio por hecho`)) }
      await espera(650) // la tarjeta acaba de moverse
      // En un celular, lo que cae al agitar y la esfera recién abierta se ven sin la tarjeta encima.
      if (movil && ['Acércate', 'Agítala'].includes(g.titulo)) { const e = await di(() => { const r = document.querySelector('.mundo[data-lugar=centro] .esfera').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } }), t = (await di(G)).t; assert(cruza(t, e) < e.w * e.h * 0.05, `${de}: al cumplir «${g.titulo}» la tarjeta tapa la esfera`) }
      await toca('.guiaT [data-guia=sigue]')
    }
    // Al terminar: el sello, y todo se cierra sin dejar rastro.
    await p.waitForFunction(() => museo.G.hoja); assert(await di(() => JSON.parse(localStorage['museo:guia']).sellos.includes('museo')), de + ': no se guardó el sello')
    await p.keyboard.press('Escape'); await espera(300); assert(await di(() => !museo.G.capas && !location.hash && !document.querySelector('.guiaT.ve, .guiaA.ve, .guiaH[open]')), de + ': Escape no cerró la guía')
    await di(() => scrollTo(0, 0)); await espera(500)
    await toca('header #ayuda'); await p.waitForFunction(() => museo.G.hoja); await p.goBack(); await espera(500); assert(await di(() => !museo.G.capas && document.activeElement.id === 'ayuda'), de + ': «atrás» no cerró la guía o el foco se perdió')
    // A media guía, Escape la quita y deja la esfera como estaba.
    await toca('header #ayuda'); await toca('.guiaH [data-guia="cap:entrar"]'); await p.waitForFunction(() => museo.G.paso === 4); await espera(900); await p.keyboard.press('Escape'); await espera(400); assert((await di(() => museo.G.capas + museo.foco)) === '0mesozoico', de + ': Escape cerró de más')
    assert(!errores.length, errores.join(' · '))
  } finally { await cierra() }
}
// Quien dice «Ahora no» ya no la vuelve a ver, y #guia abre la hoja.
async function invita() {
  const { p, di, cierra } = await abre('', { w: 1280, h: 720, q: '?nivel=0', guia: true, args: ['--mute-audio'] })
  try {
    await p.waitForSelector('.guiaI.ve', { timeout: 15000 }); await p.click('.guiaI [data-guia=no]'); await espera(300); assert(await di(() => !document.querySelector('.guiaI') && JSON.parse(localStorage['museo:guia']).no === 1))
    await di(() => { location.hash = '#guia' }); await p.waitForFunction(() => museo.G.hoja, { timeout: 4000 }); assert((await p.$$('.guiaH .gPdf a[download]')).length === 2)
  } finally { await cierra() }
}
// Sin ratón: de «Siguiente», un Tab llega a lo que se pide; al lograrlo, otro Tab regresa a «Siguiente».
async function teclado() {
  const { p, di, cierra } = await abre('', { w: 1366, h: 768, q: '?nivel=0', guia: true, args: ['--mute-audio'] }), foco = () => di(() => { const e = document.activeElement; return e.dataset.guia ?? (e.closest('.mundo, .ficha')?.dataset.sala ?? '') + ' ' + e.className.split(' ')[0] })
  const va = async (q, n) => { await p.keyboard.press('Tab'); await espera(120); const f = await foco(); assert(f.includes(q), `con teclado, ${n}: Tab llega a «${f}» y no a «${q}»`) }
  try {
    await di(() => museo.G.empieza()); await p.waitForSelector('.guiaT.ve')
    for (const [i, [q, ...l]] of [['meridiano', 'ArrowRight', 'ArrowRight', 'ArrowRight'], ['mesozoico', 'Enter'], ['pregunta', 'Enter'], ['', 'Enter'], ['volver', 'Enter'], ['espacio']].entries()) {
      const n = `paso ${i + 1}`; await p.waitForFunction((i) => museo.G.paso === i, { timeout: 5000 }, i); await espera(1100)
      await di(() => document.querySelector('.guiaT .gSigue').focus()); await va(q, n); await p.keyboard.down('Shift'); await va('sigue', n); await p.keyboard.up('Shift'); await va(q, n)
      for (const k of l) { await p.keyboard.press(k); await espera(150) }
      if (l.length) { await p.waitForFunction(() => museo.G.hecho, { timeout: 5000 }).catch(() => assert(false, n + ' no se cumple con el teclado')); await va('sigue', n + ', cumplido') } else await di(() => document.querySelector('.guiaT .gSigue').focus())
      await p.keyboard.press('Enter')
    }
    await p.waitForFunction(() => museo.G.hoja, { timeout: 5000 })
  } finally { await cierra() }
}
// La guía y las esferas comparten el historial: cada botón responde al primer toque y «atrás» nunca sale del museo con algo abierto.
async function historial() {
  const { p, di, toca, errores, cierra } = await abre('', { w: 1280, h: 720, q: '?nivel=0', args: ['--mute-audio'] }), es = async (q, n) => { await espera(550); assert.deepEqual(await di(() => [museo.foco, museo.G.capas, location.hash]), q, n) }
  try {
    const inicio = await di(() => history.length)
    await toca('.mundo[data-sala=mesozoico] .esfera'); await toca('header #ayuda'); await p.waitForFunction(() => museo.G.hoja); await espera(300); await toca('.guiaH [data-guia=cierra]'); await es(['mesozoico', 0, '#mesozoico'], 'cerrar la hoja cambió la esfera'); await toca('.volver'); await es(['', 0, ''], '«Todos los mundos» no respondió al primer toque')
    // Con la hoja sobre una esfera, «atrás» cierra la hoja y después aleja la esfera.
    await toca('.mundo[data-sala=botanica] .esfera'); await toca('header #ayuda'); await p.waitForFunction(() => museo.G.hoja); await p.goBack(); await es(['botanica', 0, '#botanica'], '«atrás» no cerró primero la hoja'); await p.goBack(); await es(['', 0, ''], '«atrás» no alejó la esfera')
    // En el paso que enseña «atrás», el segundo cierra la guía y no sale del museo.
    await di(() => museo.G.empieza('entrar')); await p.waitForFunction(() => museo.G.paso === 4); await espera(900); await p.goBack(); await espera(500); assert(await di(() => museo.G.hecho && museo.G.capas === 1 && !museo.foco), '«atrás» no cumple el paso que lo enseña'); await p.goBack(); await es(['', 0, ''], 'el segundo «atrás» no cerró la guía')
    // Alejar una esfera a medio recorrido no abre la hoja ni deja entradas de más.
    await di(() => { globalThis.hojas = 0; new MutationObserver(() => { if (document.querySelector('.guiaH[open]')) hojas++ }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] }); museo.G.empieza() }); await p.waitForFunction(() => museo.G.paso === 0); await espera(700)
    await di(() => document.querySelector('.mundo[data-sala=mesozoico] .esfera').click()); await espera(500); await toca('.guiaT [data-guia=cierra]'); await espera(400); await toca('.volver'); await es(['', 0, ''], 'al alejar la esfera'); assert.equal(await di(() => hojas), 0, 'la hoja se abrió sola'); assert((await di(() => history.length)) - inicio <= 2, 'quedaron entradas de más')
    assert.deepEqual(errores, [])
  } finally { await cierra() }
}
// Quien llega con la dirección de una esfera: «atrás» cierra la hoja sin moverla, y «Todos los mundos» las muestra todas al primer toque.
async function conEsfera([w, h, movil]) {
  const de = `${w}×${h}`, { p, di, toca, errores, cierra } = await abre('mesozoico', { w, h, movil, q: '?nivel=0', args: ['--mute-audio'] }), es = async (q, n) => { await espera(550); assert.deepEqual(await di(() => [museo.foco, museo.G.capas]), q, `${de}: ${n}`) }
  const hoja = async () => { await di(() => document.querySelector('header #ayuda').click()); await p.waitForFunction(() => museo.G.hoja); await espera(300) }, llega = async (id) => { await p.goto('about:blank'); await p.goto(RAIZ + '?nivel=0#' + id); await p.waitForFunction((id) => globalThis.museo?.foco === id, { timeout: 20000 }, id); await espera(500) }, RAIZ = p.url().split(/[?#]/)[0]
  try {
    await hoja(); await p.goBack(); await es(['mesozoico', 0], '«atrás» no cerró la hoja')
    await hoja(); await toca('.guiaH [data-guia=cierra]'); await espera(400); await toca('.volver'); await es(['', 0], 'después de la hoja, «Todos los mundos» no respondió')
    await llega('botanica'); await hoja(); await toca('.guiaH [data-guia="cap:entrar"]'); await p.waitForFunction(() => museo.G.paso === 4); await espera(900); await toca('.guiaT [data-guia=cierra]'); await espera(500); await toca('.volver'); await es(['', 0], 'después del recorrido, «Todos los mundos» abrió otra esfera')
    await di(() => document.querySelector('.mundo[data-sala=espacio] .esfera').click()); await espera(500); await di(() => museo.G.empieza()); await p.waitForFunction(() => museo.G.paso === 0); await espera(900); await toca('.guiaT [data-guia=sigue]'); await p.waitForFunction(() => museo.G.paso === 1); await espera(900)
    await di(() => document.querySelector('.mundo[data-sala=mesozoico] .esfera').click()); await espera(500); await toca('.guiaT [data-guia=cierra]'); await espera(500); await toca('.volver'); await es(['', 0], 'con otra esfera elegida en el recorrido, «Todos los mundos» no las mostró')
    assert.deepEqual(errores, [])
  } finally { await cierra() }
}
// Pasando con «Siguiente», la página no se mueve. Al terminar, «Ver las actividades de clase» lleva hasta ellas.
async function hastaClase([w, h, movil]) {
  const de = `${w}×${h}`, { p, di, toca, cierra } = await abre('', { w, h, movil, q: '?nivel=0', args: ['--mute-audio'] })
  try {
    await di(() => museo.G.empieza()); for (let i = 0; i < 6; i++) { await p.waitForFunction((i) => museo.G.paso === i, { timeout: 5000 }, i); await espera(900); assert.equal(await di(() => scrollY), 0, `${de}: en el paso ${i + 1} la página se movió`); if (i < 5) await toca('.guiaT [data-guia=sigue]') }
    await di(() => museo.G.empieza()); await p.waitForFunction(() => museo.G.paso === 0); await espera(900); await toca('.guiaT [data-guia=sigue]'); await p.waitForFunction(() => museo.G.paso === 1); await espera(900); await di(() => document.querySelector('.mundo[data-sala=mesozoico] .esfera').click()); await espera(600)
    for (const i of [2, 3, 4]) { await toca('.guiaT [data-guia=sigue]'); await p.waitForFunction((i) => museo.G.paso === i, { timeout: 5000 }, i); await espera(900) } await di(() => document.querySelector('.volver').click()); await espera(900); assert.equal(await di(() => scrollY), 0, de + ': «Todos los mundos» movió la página'); assert(await di(() => museo.G.hecho), de + ': «Todos los mundos» no cumplió su paso')
    await toca('.guiaT [data-guia=sigue]'); await p.waitForFunction(() => museo.G.paso === 5); await espera(900); await toca('.guiaT [data-guia=sigue]'); await p.waitForFunction(() => museo.G.hoja); await espera(400); await di(() => document.querySelector('.guiaH .gIdeas a[href="#clase"]').scrollIntoView({ block: 'center' })); await toca('.guiaH .gIdeas a[href="#clase"]'); await espera(1800)
    const y = await di(() => document.querySelector('#clase').getBoundingClientRect().top); assert(Math.abs(y) < h * 0.3, `${de}: «Ver las actividades de clase» la dejó a ${Math.round(y)} px`); assert.equal(await di(() => location.hash), '#clase', de + ': se perdió la dirección de la clase')
  } finally { await cierra() }
}
// Desde «Llévate el museo», abajo de la página, el recorrido empieza arriba y ahí se queda.
async function desdeAbajo([w, h, movil]) {
  const { p, di, cierra } = await abre('guias', { w, h, movil, q: '?nivel=0', args: ['--mute-audio'] })
  try {
    await espera(900); assert((await di(() => scrollY)) > 200, 'la prueba no llegó abajo'); await di(() => document.querySelector('#guias [data-do=recorrido]').click())
    for (let i = 0; i < 6; i++) { await p.waitForFunction((i) => museo.G.paso === i, { timeout: 5000 }, i); await espera(900); const y = await di(() => scrollY); assert(y <= 1, `${w}×${h}: en el paso ${i + 1} la página quedó en ${y}`); await di(() => document.querySelector('.guiaT .gSigue').click()) }
  } finally { await cierra() }
}
// La invitación no tapa los subtítulos, y se quita en cuanto alguien abre una esfera. Un letrero largo cabe en la pantalla.
async function sinEstorbar([w, h]) {
  const { p, di, cierra } = await abre('', { w, h, movil: true, q: '?nivel=0', guia: true, args: ['--mute-audio'] }), caja = (q) => p.$eval(q, (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })
  try {
    await p.waitForSelector('.guiaI.ve', { timeout: 15000 }); await di(() => (document.querySelector('.subtitulo').hidden = false))
    for (let k = 0, n = await di(() => document.querySelectorAll('.subtitulo span').length); k < n; k++) {
      await di((k) => document.querySelectorAll('.subtitulo span').forEach((e, i) => (e.hidden = i !== k)), k); await espera(120)
      const s = await caja('.subtitulo'), i = await caja('.guiaI'); assert(!cruza(s, i), `${w}×${h}: la invitación tapa la frase ${k + 1}`); assert(i.y >= 0 && i.x >= 0, `${w}×${h}: la invitación se sale`)
    }
    await di(() => { document.querySelector('.subtitulo').hidden = true; document.querySelector('.mundo[data-sala=meridiano] .esfera').click() }); await espera(400); assert(!(await p.$('.guiaI')), `${w}×${h}: la invitación sigue encima de la esfera abierta`)
    await di(() => { const l = document.querySelector('.letrero'); l.querySelector('b').textContent = '123° N, 123° O. Según el sol, ahí son las 12:59 de la madrugada'; l.hidden = false }); const l = await caja('.letrero'); assert(l.w <= w - 19 && l.h < 90, `${w}×${h}: el letrero mide ${l.w}×${l.h}`)
  } finally { await cierra() }
}
process.setMaxListeners(20) // una ventana por caso
const parte = process.argv[2]
if (!parte || parte === 'recorre') await Promise.all([[1366, 768, false], [390, 844, true], [320, 568, true]].map(recorre).concat(invita(), teclado()))
if (!parte || parte === 'casos') { await Promise.all([historial(), desdeAbajo([1440, 900, false]), desdeAbajo([390, 844, true])]); await Promise.all([[1280, 720, false], [390, 844, true]].flatMap((m) => [conEsfera(m), hastaClase(m)])); await Promise.all([[390, 844], [320, 568], [844, 390]].map(sinEstorbar)) }
fin(parte === 'casos' ? 'Historial, llegada con una esfera, página quieta, actividades de clase, arranque desde abajo, subtítulos y letreros OK' : 'Seis pasos con ratón, dedo y teclado en tres pantallas · invitación, sello, Escape y «atrás»')
