// Todo lo que se lee en la portada. Las respuestas repiten lo que ya está verificado en las fichas de cada sala.
// La bienvenida, en las frases que el subtítulo enseña de una en una. Si cambia una palabra, hay que grabarla otra vez.
export const FRASES = ['Aquí hay cuatro mundos dentro de cuatro esferas de cristal.', 'En una gira la Tierra, en otra caminan dinosaurios,', 'en otra florece un jardín y en la última gira la galaxia.', 'Gíralas, tócalas y entra donde te gane la curiosidad.']
export const BIENVENIDA = FRASES.join(' ')
export const SALAS = [
  {
    id: 'meridiano', nombre: 'Meridiano', lema: 'La Tierra de hoy y la de los imperios', tinte: '#4f9dff', fondo: '#06121f', giro: -1.1,
    texto: 'Toca un país y mira de qué vive, qué vende y a dónde lo manda. Después retrocede en el tiempo: {{meridiano.relatos|ellos}} imperios y culturas crecen y se acaban frente a ti. A {{meridiano.escenas|letra}} de esos momentos puedes entrar y mirar alrededor.',
    curiosas: [
      { id: 'aguacate', donde: [19.4, -102], pregunta: '¿A dónde se van los aguacates de México?', respuesta: 'De cada diez dólares que México ganó con ellos en 2024, casi nueve vinieron de Estados Unidos. Pero también llegaron a Japón, a Kuwait y a otros cincuenta países.', ir: '#comercio/MEX/080440/exp', mas: 'Seguir sus rutas' },
      { id: 'roma', donde: [41.9, 12.5], pregunta: '¿Quién fue el último emperador de Roma?', respuesta: 'En Occidente, Rómulo Augústulo, que era casi un niño. En el año 476, un jefe militar le quitó el trono. Al oriente, el Imperio siguió casi mil años más.', ir: '#historia/romano', mas: 'Ver crecer a Roma' },
      { id: 'pangea', donde: [6, -24], pregunta: '¿Se podía caminar de América a África?', respuesta: 'Sí. Hace unos 230 millones de años, casi toda la tierra firme era un solo continente: Pangea. Ahí vivieron los primeros dinosaurios.', ir: '#dinos', mas: 'Juntar los continentes' },
    ],
  },
  {
    id: 'mesozoico', nombre: 'Mesozoico', lema: 'Dinosaurios sueltos en su propio bosque', tinte: '#e3a552', fondo: '#0c1410', giro: 1.43,
    texto: 'Métete entre los árboles del Triásico, el Jurásico y el Cretácico, y encuentra a los {{mesozoico.dinos}} dinosaurios que viven ahí. Toca a uno y te cuenta su historia.',
    curiosas: [
      { id: 'huevo', donde: 'brachiosaurus', pregunta: '¿De qué tamaño era el huevo de un gigante así?', respuesta: 'Cabía entre tus dos manos. Un Brachiosaurus medía unos veintidós metros, y los huevos de saurópodo que se han encontrado son así de chicos.', ir: '#brachiosaurus', mas: 'Conocer a Brachiosaurus' },
      { id: 'placas', donde: 'stegosaurus', pregunta: '¿Para qué servían esas placas rojas?', respuesta: 'Quizá para lucirse o para regular su temperatura: todavía se discute. Para defenderse tenía otra cosa, cuatro púas en la cola.', ir: '#stegosaurus', mas: 'Conocer a Stegosaurus' },
      { id: 'ginkgo', donde: 'ginkgo', pregunta: '¿Qué árbol de este bosque sigue vivo?', respuesta: 'El ginkgo. Vio llegar y desaparecer a casi todos los dinosaurios. Hoy queda una sola especie, con sus hojas de abanico; quizá hay uno en tu calle.', ir: '#planta/ginkgo-j', mas: 'Ver sus hojas' },
    ],
  },
  {
    id: 'botanica', nombre: 'Botánica', lema: 'Un jardín que puedes abrir por dentro', tinte: '#8fdc9a', fondo: '#f7f2e4', giro: 0.1,
    texto: 'Son {{botanica.plantas}} plantas que cambian con los meses. Ábreles la raíz, el tronco, la flor y el fruto, y mira qué hay adentro.',
    curiosas: [
      { id: 'jacaranda', donde: 'jacaranda', pregunta: '¿Quién pintó de morado las calles de México?', respuesta: 'Un jardinero japonés, Tatsugoro Matsumoto. Propuso plantar jacarandas, que son de Sudamérica, y hoy florecen entre febrero y abril.', ir: '#jacaranda', mas: 'Abrir la jacaranda' },
      { id: 'girasol', donde: 'girasol', pregunta: '¿Cuántas flores hay en un girasol?', respuesta: 'Más de mil en los grandes. Lo que llamas flor es un ramo: cada puntito del centro es una flor completa.', ir: '#girasol', mas: 'Contar sus espirales' },
      { id: 'nenufar', donde: 'nenufar', pregunta: '¿Por dónde respira el nenúfar?', respuesta: 'Por arriba. Su hoja descansa sobre el agua, así que tiene los poros en la cara de arriba. En muchas plantas están abajo.', ir: '#nenufar', mas: 'Asomarse al estanque' },
    ],
  },
  {
    // Los datos salen de Espacio/datos y de Espacio/src/temas.js, con su fuente; «peso» comprueba que sigan ahí.
    id: 'espacio', nombre: 'Espacio', lema: 'Del Sistema Solar a la Vía Láctea', tinte: '#ffcf7d', fondo: '#04060d', giro: 0,
    texto: 'Mira los planetas donde están hoy y viaja a {{espacio.sucesos}} momentos: eclipses, cometas, misiones. Aléjate hasta ver toda la Vía Láctea. Esta esfera es un dibujo: aquí nada está a su tamaño.',
    curiosas: [
      { id: 'galaxia', donde: 'aqui', marca: 'Estás aquí', pregunta: '¿En qué parte de la Vía Láctea vivimos?', respuesta: 'En un brazo pequeño, a medio camino entre el centro y la orilla. Nadie la ha fotografiado desde fuera, porque estamos adentro: este dibujo sigue los mapas de sus brazos.', ir: '#galaxia', mas: 'Alejarse para verla' },
      { id: 'anillos', donde: 'saturno', pregunta: '¿Qué tan gruesos son los anillos de Saturno?', respuesta: 'Casi nada: los principales suelen medir unos 10 metros de alto. De orilla a orilla, en cambio, abarcan unos 273,600\u00a0km. Son trozos de hielo y roca.', ir: '#saturno', mas: 'Conocer Saturno' },
      { id: 'cometa', donde: 'halley', pregunta: '¿Cuándo vuelve el cometa Halley?', respuesta: 'En julio de 2061. Pasa junto al Sol cada 76 años, más o menos, y gira al revés que los planetas. ¿Cuántos años tendrás tú?', ir: '#suceso/halley-2061', mas: 'Viajar a 2061' },
    ],
  },
]
// Nombre y enlace de lo que se toca dentro de cada esfera.
export const COSAS = {
  mesozoico: { brachiosaurus: ['Brachiosaurus', '#brachiosaurus'], stegosaurus: ['Stegosaurus', '#stegosaurus'], araucaria: ['Araucaria', '#planta/araucaria'], ginkgo: ['Ginkgo', '#planta/ginkgo-j'], braquifilum: ['Brachyphyllum', '#planta/braquifilum'], arborescente: ['Helecho arbóreo', '#planta/dicksonia'], williamsonia: ['Williamsonia', '#planta/williamsonia'], cicadeoidea: ['Cycadeoidea', '#planta/cicadeoidea'], nilsonia: ['Nilssonia', '#planta/nilsonia'], coniopteris: ['Coniopteris, un helecho', '#planta/coniopteris'], cladophlebis: ['Helechos', '#plantas'], equisetites: ['Cola de caballo', '#planta/equisetum-j'] },
  botanica: { jacaranda: ['Jacaranda', '#jacaranda'], cerezo: ['Cerezo japonés', '#cerezo'], bugambilia: ['Bugambilia', '#bugambilia'], rosa: ['Rosal', '#rosa'], girasol: ['Girasol', '#girasol'], tulipan: ['Tulipanes', '#tulipan'], lavanda: ['Lavanda', '#lavanda'], amapola: ['Amapolas', '#amapola'], alcatraz: ['Alcatraz', '#alcatraz'], nenufar: ['Nenúfar', '#nenufar'] },
  espacio: { galaxia: ['Vía Láctea', '#galaxia'], saturno: ['Saturno', '#saturno'], jupiter: ['Júpiter', '#jupiter'], tierra: ['La Tierra', '#tierra'], luna: ['La Luna', '#luna'], marte: ['Marte', '#marte'], halley: ['Cometa Halley', '#halley'], voyager: ['Voyager 1', '#voyager-1'] },
}
export const CLASE = [
  { sala: 'botanica', lista: [['¿Quién visita a las flores?', '3.º de primaria a secundaria · 30\u00a0min', '#clase/visitantes'], ['¿Cómo comen las plantas?', '4.º de primaria a secundaria · 35\u00a0min', '#clase/comida'], ['La milpa: un equipo de plantas', '3.º a 6.º de primaria · 30\u00a0min', '#clase/milpa']] },
  { sala: 'mesozoico', lista: [['¿Cuánto saben del Mesozoico?', 'Reto de cinco preguntas en equipo', '#clase'], ['¿Quién era más largo que un T. rex?', 'Comparar tamaños', '#comparar'], ['¿Qué plantas había en cada época?', 'Flora de tres periodos', '#plantas']] },
  { sala: 'meridiano', lista: [['¿A dónde viajan los aguacates de México?', 'Rutas de comercio', '#comercio/MEX/080440/exp'], ['¿Qué se sabe y qué se imaginó de la batalla de Qadesh?', 'Escena de 360° con sus fuentes', '#historia/egipto/-1274/dentro'], ['¿Cómo creció y cómo cayó Tenochtitlan?', 'Historia del Imperio mexica', '#historia/mexica']] },
  { sala: 'espacio', lista: [['¿Por qué se hizo de noche a mediodía en 2024?', 'El eclipse total que cruzó México', '#suceso/eclipse-mexico-2024'], ['¿Cuánto tarda un mensaje en llegar a la Voyager 1?', 'Distancias medidas con luz', '#voyager-1'], ['¿Qué pasa si una roca choca con un planeta?', 'Experimento para predecir y probar', '#roca']] },
]
// Las dos guías en PDF. El archivo, su nombre y su peso están en src/comun/pdf.js; los hace y los actualiza `npm run guias`.
export const GUIAS = [
  { texto: 'Todo lo que hay en las cinco páginas y cómo se maneja, paso a paso.', trae: ['La pantalla de cada sala, parte por parte', 'Los controles con ratón, dedo y teclado', 'Trucos, ideas para la clase y qué hacer si algo falla'] },
  { texto: 'Para usarlo junto al museo, con lápiz en mano.', trae: ['Misiones para niños de 6 a 11 años', 'Retos para adolescentes de 12 a 17', 'Pasaporte, diploma y respuestas'] },
]
// Lo que se puede escuchar: el mismo texto que está en pantalla.
export const NARRADO = { bienvenida: BIENVENIDA, ...Object.fromEntries(SALAS.flatMap((s) => s.curiosas.map((c) => [c.id, c.respuesta]))) }
