// Todo lo que se lee en la portada. Las respuestas repiten lo que ya está verificado en las fichas de cada sala.
// La bienvenida, en las frases que el subtítulo enseña de una en una. Si cambia una palabra, hay que grabarla otra vez.
export const FRASES = ['Aquí hay tres mundos dentro de tres esferas de cristal.', 'En una gira la Tierra, en otra caminan dinosaurios', 'y en otra florece un jardín.', 'Gíralas, tócalas y entra donde te gane la curiosidad.']
export const BIENVENIDA = FRASES.join(' ')
export const SALAS = [
  {
    id: 'meridiano', nombre: 'Meridiano', lema: 'La Tierra de hoy y la de los imperios', tinte: '#4f9dff', fondo: '#06121f', giro: -1.1,
    texto: 'Toca un país y mira de qué vive, qué vende y a dónde lo manda. Después retrocede en el tiempo: veintiséis imperios y culturas crecen y se acaban frente a ti.',
    curiosas: [
      { id: 'aguacate', donde: [19.4, -102], pregunta: '¿A dónde se van los aguacates de México?', respuesta: 'De cada diez dólares que México ganó con ellos en 2024, casi nueve vinieron de Estados Unidos. Pero también llegaron a Japón, a Kuwait y a otros cincuenta países.', ir: '#comercio/MEX/080440/exp', mas: 'Seguir sus rutas' },
      { id: 'roma', donde: [41.9, 12.5], pregunta: '¿Quién fue el último emperador de Roma?', respuesta: 'En Occidente, Rómulo Augústulo, que era casi un niño. En el año 476, un jefe militar le quitó el trono. Al oriente, el Imperio siguió casi mil años más.', ir: '#historia/romano', mas: 'Ver crecer a Roma' },
      { id: 'pangea', donde: [6, -24], pregunta: '¿Se podía caminar de América a África?', respuesta: 'Sí. Hace unos 230 millones de años, casi toda la tierra firme era un solo continente: Pangea. Ahí vivieron los primeros dinosaurios.', ir: '#dinos', mas: 'Juntar los continentes' },
    ],
  },
  {
    id: 'mesozoico', nombre: 'Mesozoico', lema: 'Dinosaurios sueltos en su propio bosque', tinte: '#e3a552', fondo: '#0c1410', giro: 1.43,
    texto: 'Métete entre los árboles del Triásico, el Jurásico y el Cretácico, y encuentra a los 32 dinosaurios que viven ahí. Toca a uno y te cuenta su historia.',
    curiosas: [
      { id: 'huevo', donde: 'brachiosaurus', pregunta: '¿De qué tamaño era el huevo de un gigante así?', respuesta: 'Cabía entre tus dos manos. Un Brachiosaurus medía unos veintidós metros, y los huevos de saurópodo que se han encontrado son así de chicos.', ir: '#brachiosaurus', mas: 'Conocer a Brachiosaurus' },
      { id: 'placas', donde: 'stegosaurus', pregunta: '¿Para qué servían esas placas rojas?', respuesta: 'Quizá para lucirse o para regular su temperatura: todavía se discute. Para defenderse tenía otra cosa, cuatro púas en la cola.', ir: '#stegosaurus', mas: 'Conocer a Stegosaurus' },
      { id: 'ginkgo', donde: 'ginkgo', pregunta: '¿Qué árbol de este bosque sigue vivo?', respuesta: 'El ginkgo. Vio llegar y desaparecer a casi todos los dinosaurios. Hoy queda una sola especie, con sus hojas de abanico; quizá hay uno en tu calle.', ir: '#planta/ginkgo-j', mas: 'Ver sus hojas' },
    ],
  },
  {
    id: 'botanica', nombre: 'Botánica', lema: 'Un jardín que puedes abrir por dentro', tinte: '#8fdc9a', fondo: '#f7f2e4', giro: 0.1,
    texto: 'Setenta y cuatro plantas que cambian con los meses. Ábreles la raíz, el tronco, la flor y el fruto, y mira qué hay adentro.',
    curiosas: [
      { id: 'jacaranda', donde: 'jacaranda', pregunta: '¿Quién pintó de morado las calles de México?', respuesta: 'Un jardinero japonés, Tatsugoro Matsumoto. Propuso plantar jacarandas, que son de Sudamérica, y hoy florecen entre febrero y abril.', ir: '#jacaranda', mas: 'Abrir la jacaranda' },
      { id: 'girasol', donde: 'girasol', pregunta: '¿Cuántas flores hay en un girasol?', respuesta: 'Más de mil en los grandes. Lo que llamas flor es un ramo: cada puntito del centro es una flor completa.', ir: '#girasol', mas: 'Contar sus espirales' },
      { id: 'nenufar', donde: 'nenufar', pregunta: '¿Por dónde respira el nenúfar?', respuesta: 'Por arriba. Su hoja descansa sobre el agua, así que tiene los poros en la cara de arriba. En muchas plantas están abajo.', ir: '#nenufar', mas: 'Asomarse al estanque' },
    ],
  },
]
// Nombre y enlace de lo que se toca dentro de cada esfera.
export const COSAS = {
  mesozoico: { brachiosaurus: ['Brachiosaurus', '#brachiosaurus'], stegosaurus: ['Stegosaurus', '#stegosaurus'], araucaria: ['Araucaria', '#planta/araucaria'], ginkgo: ['Ginkgo', '#planta/ginkgo-j'], braquifilum: ['Brachyphyllum', '#planta/braquifilum'], arborescente: ['Helecho arbóreo', '#planta/dicksonia'], williamsonia: ['Williamsonia', '#planta/williamsonia'], cicadeoidea: ['Cycadeoidea', '#planta/cicadeoidea'], nilsonia: ['Nilssonia', '#planta/nilsonia'], coniopteris: ['Coniopteris, un helecho', '#planta/coniopteris'], cladophlebis: ['Helechos', '#plantas'], equisetites: ['Cola de caballo', '#planta/equisetum-j'] },
  botanica: { jacaranda: ['Jacaranda', '#jacaranda'], cerezo: ['Cerezo japonés', '#cerezo'], bugambilia: ['Bugambilia', '#bugambilia'], rosa: ['Rosal', '#rosa'], girasol: ['Girasol', '#girasol'], tulipan: ['Tulipanes', '#tulipan'], lavanda: ['Lavanda', '#lavanda'], amapola: ['Amapolas', '#amapola'], alcatraz: ['Alcatraz', '#alcatraz'], nenufar: ['Nenúfar', '#nenufar'] },
}
export const CLASE = [
  { sala: 'botanica', lista: [['¿Quién visita a las flores?', '3.º de primaria a secundaria · 30 min', '#clase/visitantes'], ['¿Cómo comen las plantas?', '4.º de primaria a secundaria · 35 min', '#clase/comida'], ['La milpa: un equipo de plantas', '3.º a 6.º de primaria · 30 min', '#clase/milpa']] },
  { sala: 'mesozoico', lista: [['¿Reconocen a estos cinco dinosaurios?', 'Reto para jugar en equipo', '#clase'], ['¿Quién era más largo que un T. rex?', 'Comparar tamaños', '#comparar'], ['¿Qué plantas había en cada época?', 'Flora de tres periodos', '#plantas']] },
  { sala: 'meridiano', lista: [['¿A dónde viajan los aguacates de México?', 'Rutas de comercio', '#comercio/MEX/080440/exp'], ['¿Cuánto carbonato de litio viaja de Chile a China?', 'Línea del tiempo', '#comercio/CHL/283691/exp/CHL-CHN/2017'], ['¿Cómo creció y cómo cayó Tenochtitlan?', 'Historia del Imperio mexica', '#historia/mexica']] },
]
// Lo que se puede escuchar: el mismo texto que está en pantalla.
export const NARRADO = { bienvenida: BIENVENIDA, ...Object.fromEntries(SALAS.flatMap((s) => s.curiosas.map((c) => [c.id, c.respuesta]))) }
