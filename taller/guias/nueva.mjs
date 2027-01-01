// Deja listos los archivos de una sala nueva, con la forma que la Guía y el Cuaderno esperan. No escribe encima de lo que ya existe.
//   npm run guias -- nueva oceano "Océano"
// Lo que diga POR ESCRIBIR no deja armar los PDF: así nada sale a medias.
import fs from 'node:fs'
import path from 'node:path'
import { MUSEO } from './museo.mjs'
const raiz = path.resolve(import.meta.dirname, '../..'), llano = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').replace(/(?:^|\s)+(\p{L})/gu, (_, l) => l.toUpperCase()).replace(/[^A-Za-z0-9]/g, '')
export function nueva(id = '', nombre = '') {
  if (!/^[a-z]+$/.test(id) || !nombre) { console.log('Falta algo: npm run guias -- nueva oceano "Océano"   (id sin acentos ni espacios, y su nombre)'); process.exit(1) }
  if (MUSEO[id]) { console.log(`Ya hay una sala «${id}» en taller/guias/museo.mjs.`); process.exit(1) }
  const carpeta = llano(nombre); if (!carpeta) { console.log('Ese nombre no deja con qué llamar a su carpeta. Usa letras del español.'); process.exit(1) }
  if (!fs.existsSync(path.resolve(raiz, '..', carpeta, 'src'))) { console.log(`Primero crea la carpeta de la sala, con su src: ../${carpeta}/src`); process.exit(1) }
  const J = (x) => `'${x.replace(/[\\']/g, '\\$&')}'`, hechos = [], crea = (f, t) => { const p = path.resolve(raiz, f); if (fs.existsSync(p)) { console.log('   ya existía', f); return } fs.writeFileSync(p, t); hechos.push(f) }
  const alFinal = (f, marca, t) => { const p = path.resolve(raiz, f), a = fs.readFileSync(p, 'utf8'), i = a.indexOf(marca); if (i < 0) throw new Error('no encuentro dónde agregar en ' + f); fs.writeFileSync(p, a.slice(0, i) + t + a.slice(i)); hechos.push(f + ' (renglón nuevo)') }
  crea(`taller/guias/textos/${id}.mjs`, `// Las hojas de ${nombre} en la Guía. Los controles no se escriben aquí: salen de la sala. Las cifras van como {{${id}.cosa}}; se cuentan en cifras.mjs.
export const SALA = {
  id: '${id}', lema: 'POR ESCRIBIR: de qué trata, en una línea', alt: 'POR ESCRIBIR: qué se ve en la foto grande',
  intro: 'POR ESCRIBIR: qué es y qué se puede hacer, en dos o tres frases.',
  // Lo mejor de la sala: tres cosas, con título corto.
  brilla: [['Uno', 'POR ESCRIBIR'], ['Dos', 'POR ESCRIBIR'], ['Tres', 'POR ESCRIBIR']],
  hojas: [
    [
      { sub: 'La pantalla, parte por parte' },
      // Cada renglón es un número en la foto: [nombre, qué hace, [selector, qué tan a la derecha, qué tan abajo]], de 0 a 1.
      { plano: { foto: '${id}-plano', alt: 'POR ESCRIBIR', partes: [
        ['Secciones', 'POR ESCRIBIR', ['#nav', 0, 0.5]],
        ['Guía y música', 'El recorrido y la bocina.', ['[data-guia=boton]', 0, 0.5]],
      ] } },
    ],
    [
      { sub: 'Qué hay en cada sección' },
      // Una por cada botón de arriba, con su mismo nombre.
      { secciones: [['Sección', 'POR ESCRIBIR']] },
      { caja: ['Para lucirte', ['POR ESCRIBIR: algo que pocos descubren.']] },
      { parrafo: '<span style="display:block;margin-top:.16in;font-size:9.6pt"><b>Lo que es dibujo.</b> POR ESCRIBIR: qué es dato y qué es aproximado o imaginado.</span>' },
    ],
  ],
}
`)
  crea(`taller/guias/misiones/${id}.mjs`, `// Misiones de ${nombre}. Comprueba cada respuesta en pantalla antes de imprimirla. t: título · d: qué hacer · r: dirección que abre · s: respuesta.
// Para contestar: lineas: 2 · caja: 1.05 (pulgadas) · opciones: ['a', 'b'] · cuadro: [['Columna'], [['']]]
export const NINOS = { id: '${id}', hojas: [
  { t: 'POR ESCRIBIR', d: 'POR ESCRIBIR: una frase que invite.', misiones: [
    { t: 'POR ESCRIBIR', d: 'POR ESCRIBIR', r: '${id}/', lineas: 1, s: 'POR ESCRIBIR' },
  ] },
] }
export const JOVENES = { id: '${id}', hojas: [
  { t: 'POR ESCRIBIR', d: 'POR ESCRIBIR: qué van a averiguar.', misiones: [
    { t: 'POR ESCRIBIR', d: 'POR ESCRIBIR', r: '${id}/', lineas: 2, s: 'POR ESCRIBIR' },
  ] },
] }
`)
  crea(`../${carpeta}/src/guia.js`, `// El recorrido de ${nombre}. La tarjeta, la hoja y el pasaporte son de src/comun/guia.js; ahí se explica cada campo. El de Espacio es un buen ejemplo completo.
import { guia } from './comun/guia.js'
// M es lo que la sala sabe hacer: inicio() la deja como al llegar, giro() cuenta cuánto se ha girado.
export const recorrido = (M) => guia({
  sala: '${id}', nombre: ${J(nombre)}, limpia: M.inicio, puede: M.puede, cambia: M.cambia, calla: M.calla,
  capitulos: [
    { id: 'mueve', titulo: 'Muévete', pasos: [
      { t: 'Gira la escena', d: 'POR ESCRIBIR', haz: 'Arrastra hacia un lado', gesto: 'arrastra', antes: M.inicio, mira: M.giro, listo: (a, b) => b - a > 0.25, ya: 'Eso.' },
    ] },
  ],
  // [qué, ratón, dedo, teclado]. De aquí sale también la tabla de la Guía en PDF.
  manejo: [['Girar', 'Arrastra', 'Arrastra con un dedo', 'Flechas'], ['Acercar y alejar', 'Rueda, o + y −', 'Pellizca', '+ y −'], ['Cerrar o regresar', 'La X, o «atrás»', 'La X, o el gesto «atrás»', 'Esc']],
  ideas: [],
})
`)
  alFinal('taller/guias/museo.mjs', '\n}\nexport const IDS', `\n  ${id}: { carpeta: '${carpeta}', nombre: ${J(nombre)}, color: ['#0f6f73', '#e2f3f2'], abre: '?nivel=0', G: '${id}.G', listo: '${id}.listo', secciones: '#nav button' },`)
  alFinal('taller/guias/tomas.mjs', '\n}', `\n  '${id}': { sala: '${carpeta}', q: '?nivel=2', w: 1480, h: 722, ms: 6000, quita: '#cabeza,#mando,#ficha' },\n  '${id}-plano': { sala: '${carpeta}', q: '?nivel=2', ms: 6000, plano: true },`)
  console.log(`Sala «${nombre}». Quedó listo:\n${hechos.map((f) => '   ' + f).join('\n')}\n\nFalta que tú pongas:
   1. Su sello, en SELLOS de Botanica/src/comun/guia.js, y repartir con npm run motor.
   2. Su esfera en la portada (src/textos.js y src/vitrina.js) y su foto: node taller/fotos.mjs ${id}
   3. Sus cifras en taller/guias/cifras.mjs, su color en museo.mjs y lo que dice POR ESCRIBIR.
   4. npm run guias, y mirar las hojas.`)
}
