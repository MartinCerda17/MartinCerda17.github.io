// Lo que hace una persona: girar, acercarse, tocar, preguntar, regresar y entrar a una sala. Con ratón y teclado.
import { abre, assert, espera, fin } from './base.mjs'
import { SALAS } from '../src/textos.js'
const a = await abre(), { p, di, lugar, foco, toca } = a, giro = (id) => di((id) => museo.V.Q[id].mano, id), texto = (q) => di((q) => { const e = document.querySelector(q); return e && !e.hidden ? e.innerText : null }, q)
try {
  // Arrastrar gira la esfera y no la abre.
  let c = await lugar('botanica'), g = await giro('botanica'); await p.mouse.move(c.x, c.y); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(c.x - i * 12, c.y); await espera(12) } await p.mouse.up()
  assert((await giro('botanica')) - g > 0.4, 'no giró'); assert.equal(await foco(), '', 'arrastrar abrió la esfera')
  // Un clic la acerca, el botón de atrás del navegador la aleja.
  await p.mouse.click(c.x, c.y); await espera(1200); assert.equal(await foco(), 'botanica'); assert.equal(await di(() => location.hash), '#botanica'); await p.goBack(); await espera(1100); assert.equal(await foco(), '')
  await p.goForward(); await espera(1100); assert.equal(await foco(), 'botanica'); await p.keyboard.press('Escape'); await espera(1100); assert.equal(await foco(), ''); assert.equal(await di(() => document.activeElement.dataset.do), 'ver:botanica', 'el teclado perdió su lugar')
  // Tocar algo de adentro dice qué es y ofrece conocerlo.
  await di(() => museo.acerca('botanica')); await espera(1200); const q = await di(() => museo.V.punto('botanica', 'jacaranda')); await di(() => document.querySelectorAll('.punto').forEach((e) => (e.style.pointerEvents = 'none'))); await p.mouse.click(q.x - 24, q.y + 6); await espera(200)
  assert.match((await texto('.letrero')) || '', /Jacaranda/); assert.match(await di(() => document.querySelector('.letrero a').href), /otanica.*#jacaranda$/)
  await di(() => museo.acerca('meridiano')); await espera(1300); c = await lugar('meridiano'); await p.mouse.click(c.x - c.r * 0.2, c.y + c.r * 0.1); await espera(200); assert.match((await texto('.letrero')) || '', /°.*Según el sol, ahí (es|son) la/)
  await di(() => museo.acerca('mesozoico')); await espera(1300)
  // En la Vía Láctea giran nuestros vecinos. Saturno, donde esté, dice su nombre; la galaxia también, y se agita sin salirse del cristal.
  await di(() => museo.acerca('espacio')); await espera(1500); await di(() => document.querySelectorAll('.punto').forEach((e) => (e.style.pointerEvents = 'none')))
  const sat = await di(() => museo.V.punto('espacio', 'saturno')); await p.mouse.click(sat.x, sat.y); await espera(200); assert.match((await texto('.letrero')) || '', /Saturno/); assert.match(await di(() => document.querySelector('.letrero a').href), /spacio.*#saturno$/)
  c = await lugar('espacio'); await p.mouse.click(c.x, c.y); await espera(200); assert.match((await texto('.letrero')) || '', /Vía Láctea/)
  const lejos = await di(async () => { const V = museo.V; V.agita('espacio'); let m = 0; for (let i = 0; i < 400; i++) { V.G.cuadro(0.05); for (const s of Object.values(V.Q.espacio.m.sitio)) m = Math.max(m, s.length()) } return m }); assert(lejos < 0.95, `algo se sale del cristal: ${lejos.toFixed(2)} radios`)
  // En una hora, ningún planeta alcanza a otro ni el cometa atraviesa a nadie.
  const cerca = await di(() => { const m = museo.V.Q.espacio.m, N = ['saturno', 'jupiter', 'tierra', 'marte', 'halley', 'voyager'], T = { saturno: 0.23, jupiter: 0.112, tierra: 0.066, marte: 0.044, halley: 0.012, voyager: 0.085 }; let peor = [9]; for (let i = 0; i < 7200; i++) { m.antes({ dt: 0.5, t: 0, giro: 0, noche: 0, crece: 1, r: 100, dpr: 1 }); N.forEach((x, j) => N.slice(j + 1).forEach((y) => { const d = m.sitio[x].distanceTo(m.sitio[y]) - T[x] - T[y]; if (d < peor[0]) peor = [d, x, y, i / 2] })) } return peor })
  assert(cerca[0] > 0.03, 'se atraviesan: ' + cerca.join(' '))
  // Las doce preguntas: cada una abre su respuesta, cuenta y lleva a un lugar que existe.
  let n = 0
  for (const s of SALAS) {
    await di((id) => museo.acerca(id), s.id); await espera(300)
    for (const x of s.curiosas) {
      await di((id) => document.querySelector(`.pregunta[data-cosa=${id}]`).click(), x.id); await espera(500); await p.waitForFunction((id) => document.getElementById('r-' + id).offsetHeight > 60, { timeout: 5000 }, x.id).catch(() => {}); n++
      const r = await di((id) => { const b = document.querySelector(`.pregunta[data-cosa=${id}]`), d = document.getElementById('r-' + id); return [b.getAttribute('aria-expanded'), d.offsetHeight > 60, d.inert, document.querySelectorAll('.pregunta[aria-expanded=true]').length, document.getElementById('cuenta').innerText] }, x.id)
      // Nuestro lugar en la galaxia se señala con su nombre mientras la pregunta está abierta; las demás luces se esconden al abrirse.
      if (s.id === 'espacio') { await espera(1500); const b = await di((id) => { const e = document.querySelector(`.punto[data-cosa=${id}]`), t = e.querySelector('b'); return [e.classList.contains('ve'), t ? +getComputedStyle(t).opacity > 0.9 && t.innerText : ''] }, x.id); assert.deepEqual(b, x.id === 'galaxia' ? [true, 'Estás aquí'] : [false, ''], x.id) }
      // Al crecer la esfera, la jacaranda sigue ahí: se cuenta cuánto morado hay en la foto.
      if (x.id === 'jacaranda') {
        await espera(1600); const c = await lugar(s.id), y = Math.max(0, c.y - c.r), foto = await p.screenshot({ encoding: 'base64', clip: { x: Math.max(0, c.x - c.r), y, width: c.r * 2, height: Math.min(810, c.y + c.r) - y } })
        const morado = await di(async (b) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const l = document.createElement('canvas'); l.width = i.width; l.height = i.height; const g = l.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, l.width, l.height).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (d[k + 2] > d[k + 1] * 1.4 && d[k + 2] > 90 && d[k] > d[k + 1] * 0.95) n++; return (n * 4) / d.length }, foto)
        assert(morado > 0.06, `la jacaranda casi no se ve: ${(morado * 100).toFixed(1)} % de morado`)
      }
      assert.deepEqual(r.slice(0, 4), ['true', true, false, 1], x.id); assert.match(r[4], n < 12 ? new RegExp(`Llevas ${n} de 12`) : /Encontraste las doce/)
    }
  }
  await p.reload(); await p.waitForFunction(() => /completa/.test(document.body.className)); assert.match(await texto('#cuenta'), /Encontraste las doce/, 'olvidó lo encontrado')
  // De noche y de día.
  await toca('#luz', 2600); assert(await di(() => museo.V.G.noche > 0.9)); await toca('#luz')
  // Teclado: girar con flechas, entrar con Enter y llegar al título.
  await di(() => museo.acerca('')); await espera(900); await di(() => document.querySelector('.mundo[data-sala=mesozoico] .esfera').focus()); g = await giro('mesozoico'); await p.keyboard.press('ArrowRight'); await espera(400); assert(Math.abs((await giro('mesozoico')) - g) > 0.1, 'las flechas no giran')
  await p.keyboard.press('Enter'); await espera(500); assert.equal(await foco(), 'mesozoico'); assert.equal(await di(() => document.activeElement.id), 'f-mesozoico')
  // Entrar lleva a la sala.
  await espera(700); await toca('.ficha.abierta a[data-entra]'); await p.waitForFunction(() => /esozoico\/(docs\/index\.html)?$/.test(location.pathname), { timeout: 8000 })
  assert.deepEqual(a.errores, [])
} finally { await a.cierra() }
fin('Girar, acercarse, tocar, doce curiosidades, noche, teclado, atrás y entrada OK')
