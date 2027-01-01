// Arma el HTML de la portada al compilar: así el texto aparece de inmediato y se puede leer sin JavaScript.
import { CLASE, FRASES, GUIAS, SALAS } from './textos.js'
import { PDF } from './comun/guia.js'
const uso = (i, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><use href="#${i}"/></svg>`
const TRAZOS = {
  flecha: '<path d="M4 12h16m-6-6 6 6-6 6"/>', atras: '<path d="M20 12H4m6-6-6 6 6 6"/>', abajo: '<path d="M12 5v14m-6-6 6 6 6-6"/>', mas: '<path d="m6 9 6 6 6-6"/>', bien: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2m0 15v2M2.5 12h2m15 0h2M5.3 5.3l1.4 1.4m10.6 10.6 1.4 1.4m0-13.4-1.4 1.4M6.7 17.3l-1.4 1.4"/>', luna: '<path d="M20 14.2A8.3 8.3 0 0 1 9.8 4 8.3 8.3 0 1 0 20 14.2Z"/>',
  suena: '<path d="M11 5 6.5 9H3v6h3.5L11 19Zm4 4a4.2 4.2 0 0 1 0 6m2.8-8.8a8.2 8.2 0 0 1 0 11.6"/>', calla: '<path d="M11 5 6.5 9H3v6h3.5L11 19Zm5 4.5 5 5m0-5-5 5"/>',
  agita: '<circle cx="12" cy="10" r="6.6"/><path d="M7.6 15.4 6 20h12l-1.6-4.6M2.6 6.4C2 8 1.9 10 2.4 11.8M21.4 6.4c.6 1.6.7 3.6.2 5.4M10 8.5h.01M13.5 7.5h.01M12.5 11.5h.01"/>',
  duda: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.8M12 16.6h.01"/>', descarga: '<path d="M12 4v11m-4.5-4L12 15.5 16.5 11M5 19.5h14"/>',
  logo: '<circle cx="12" cy="10.2" r="7.7"/><path d="M6.6 15.7 5 20.5h14l-1.6-4.8M4.7 12.6c4.2-2 10.4-2 14.6 0"/>',
}
const curiosa = (s, c) => `<li><button type="button" class="pregunta" data-cosa="${c.id}" aria-expanded="false" aria-controls="r-${c.id}"><span class="marca-c" aria-hidden="true">${uso('bien')}</span><span>${c.pregunta}</span>${uso('mas', 'gira')}</button><div class="respuesta" id="r-${c.id}" inert><div><p data-cuento="${c.id}">${c.respuesta}</p><div class="fila"><a class="liga" data-sala="${s.id}" href="${s.id}/${c.ir}">${c.mas}${uso('flecha')}</a><span data-voz="${c.id}"></span></div></div></div></li>`
export const cuerpo = (fotos, tapas) => `<svg hidden><defs>${Object.entries(TRAZOS).map(([k, d]) => `<symbol id="${k}" viewBox="0 0 24 24">${d}</symbol>`).join('')}</defs></svg>
<a class="salta" href="#clase">Ir a las actividades de clase</a>
<header class="barra">
  <a class="casa" href="#inicio">${uso('logo')}<span>Museo de Mundos</span></a>
  <nav aria-label="Menú">
    <a class="texto" href="#clase">Para la clase</a><a class="texto" href="#museo">El museo</a>
    <span class="chica"><span data-voz="bienvenida"></span></span>
    <button type="button" id="ayuda" data-do="guia" data-guia="boton" title="Guía: cómo se usa el museo">${uso('duda')}<span>Guía</span></button>
    <button type="button" id="luz" aria-pressed="false" title="Apagar la luz">${uso('sol', 'dia')}${uso('luna', 'noche')}<span class="solo-lector">Apagar la luz</span></button>
    <button type="button" id="sonido" aria-pressed="true" title="Quitar el sonido">${uso('suena', 'con')}${uso('calla', 'sin')}<span class="solo-lector">Sonido</span></button>
  </nav>
</header>
<main>
<section class="galeria" id="inicio" data-foco="" aria-label="Las cuatro salas del museo">
  <canvas id="lienzo" aria-hidden="true"></canvas>
  <div class="saludo"><h1>Asómate. <em>Están vivos.</em></h1><div class="linea"><p>Gíralos, tócalos y entra donde te gane la curiosidad.</p><span data-voz="bienvenida"></span></div></div>
  <button type="button" class="volver" data-do="volver" hidden>${uso('atras')}<span>Todos los mundos</span></button>
${SALAS.map((s, i) => `  <article class="mundo" data-sala="${s.id}" data-lugar="${i + 1}" style="--tinte:${s.tinte}">
    <button type="button" class="esfera" data-do="ver:${s.id}" aria-label="Acercar ${s.nombre}. ${s.lema}"><img src="${fotos(s.id)}" alt="" width="800" height="928" decoding="async" fetchpriority="high" draggable="false"></button>
    <div class="rotulo"><h2>${s.nombre}</h2><p>${s.lema}</p><a class="entra" data-sala="${s.id}" data-entra href="${s.id}/" aria-label="Entrar a ${s.nombre}">Entrar${uso('flecha')}</a></div>
  </article>`).join('\n')}
  <div class="puntos" aria-hidden="true">${SALAS.map((s) => s.curiosas.map((c) => `<button type="button" class="punto" tabindex="-1" data-de="${s.id}" data-cosa="${c.id}"${c.marca ? ' data-marca="1"' : ''} style="--tinte:${s.tinte}"><i></i>${c.marca ? `<b>${c.marca}</b>` : ''}</button>`).join('')).join('')}</div>
${SALAS.map((s) => `  <section class="ficha" data-ficha="${s.id}" style="--tinte:${s.tinte}" aria-labelledby="f-${s.id}" inert>
    <h2 id="f-${s.id}" tabindex="-1">${s.nombre}</h2>
    <p class="cuerpo">${s.texto}</p>
    <div class="fila"><a class="boton" data-sala="${s.id}" data-entra href="${s.id}/">Entrar a ${s.nombre}${uso('flecha')}</a><button type="button" class="boton suave" data-do="agita">${uso('agita')}Agitar</button></div>
    <h3>Busca las tres luces</h3>
    <ul class="curiosas">${s.curiosas.map((c) => curiosa(s, c)).join('')}</ul>
  </section>`).join('\n')}
  <div class="letrero" hidden><b></b><a href="#"></a></div>
  <p class="subtitulo" data-cuento="bienvenida" hidden>${FRASES.map((f, i) => `<span${i ? ' hidden' : ''}>${f}</span>`).join(' ')}</p>
  <div class="borde"><p class="cuenta"><span class="perlas" aria-hidden="true">${SALAS.map((s) => s.curiosas.map((c) => `<i data-perla="${c.id}" style="--tinte:${s.tinte}"></i>`).join('')).join('')}</span><span id="cuenta">Hay doce curiosidades escondidas</span></p><a class="baja" href="#clase">Para la clase${uso('abajo')}</a></div>
</section>
<section class="clase" id="clase">
  <div class="cabeza"><h2>Para la clase</h2><p>Elijan una pregunta, traten de responderla y después busquen las pistas. Cada actividad se abre dentro de su sala.</p></div>
  <div class="grupos">${CLASE.map((g) => { const s = SALAS.find((x) => x.id === g.sala); return `<div class="grupo" style="--tinte:${s.tinte}"><h3><img src="${fotos(s.id)}" alt="" width="800" height="928" loading="lazy" decoding="async"><span>${s.nombre}</span></h3><ul>${g.lista.map(([t, d, h]) => `<li><a data-sala="${s.id}" href="${s.id}/${h}"><b>${t}</b><small>${d}</small>${uso('flecha')}</a></li>`).join('')}</ul></div>` }).join('')}</div>
</section>
<section class="guias" id="guias">
  <div class="cabeza"><h2>Llévate el museo</h2><p>Dos PDF gratis, para leer en pantalla o imprimir. Los códigos de cada hoja se escanean con el celular y abren justo lo que están contando.</p></div>
  <ul class="pdf">${PDF.map((p, i) => `<li><a class="tapa" href="${p.a}" download tabindex="-1" aria-hidden="true"><img src="${tapas(i)}" alt="" width="480" height="621" loading="lazy" decoding="async"></a><div><h3>${p.t}</h3><p>${GUIAS[i].texto}</p><ul>${GUIAS[i].trae.map((x) => `<li>${x}</li>`).join('')}</ul><a class="boton" href="${p.a}" download aria-label="Bajar ${p.t} en PDF, ${p.n}">${uso('descarga')}Bajar PDF</a><small>${p.n}</small></div></li>`).join('')}</ul>
  <p class="vivo">¿Prefieres que te lo enseñemos en pantalla? <button type="button" class="boton suave" data-do="recorrido" data-guia="boton">Empezar el recorrido${uso('flecha')}</button></p>
</section>
<section class="museo" id="museo">
  <h2>Un museo para preguntar</h2>
  <div><p>Este es el museo que nos habría gustado visitar de niños. Puedes detener el paso de un dinosaurio, abrir una flor por la mitad, seguir la ruta de un aguacate o alejarte hasta ver la galaxia.</p>
  <p>Es gratis y no pide cuenta. Funciona en la computadora y en el celular, y las fuentes se consultan dentro de cada sala.</p>
  <p class="mini"><span data-voz="bienvenida"></span></p></div>
</section>
</main>
<footer><a class="casa" href="#inicio">${uso('logo')}<span>Museo de Mundos</span></a><div><a href="https://github.com/MartinCerda17/MartinCerda17.github.io">Código en GitHub</a><a href="LICENCIAS.txt">Créditos</a></div></footer>
<div id="aviso" role="status"></div>`
