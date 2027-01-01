// Las páginas de la Guía que no son de una sala: cómo empezar, cómo se conectan, la clase, si algo falla y qué tan cierto es.
import { pon } from './cifras.mjs'
export const GENERAL = pon({
  presenta: 'El Museo de Mundos son {{museo.paginas|letra}} páginas: una portada con {{museo.salas|letra}} esferas y {{museo.salas|letra}} salas a las que se entra desde ahí. Todo es gratis, sin anuncios y sin cuenta.',
  empieza: [
    { titulo: 'Empieza aquí' },
    { texto: 'Solo necesitas un navegador: Chrome, Safari, Edge o Firefox. Sirve en celular, tableta y computadora.' },
    { pasos: [
      'Abre <b>martincerda17.github.io</b> o escanea el código de abajo.',
      'Gira las esferas, toca la que te llame la atención y entra a esa sala.',
      'La primera vez, cada sala te invita a un recorrido corto. Se aprende haciendo: te señala un control, lo usas y pasas al siguiente.',
      'Si después se te olvida algo, toca <b>Guía</b>, el botón del signo de interrogación. Ahí están el recorrido, los controles, tu pasaporte y estos PDF.',
    ] },
    { ligas: [['La portada', 'martincerda17.github.io', ''], ['El recorrido', 'Abre la guía en pantalla', '#guia']] },
    { sub: 'Lo que es igual en todas las salas' },
    { secciones: [
      ['Atrás', 'El botón «atrás» del navegador cierra lo último que abriste. Con todo cerrado, sale de la sala. En la computadora, Escape también cierra.'],
      ['Sonido', 'Cada sala tiene su música y sus sonidos, y Kate, la voz del museo, cuenta algunas historias en todas menos en Espacio. La bocina quita la música en todo el museo y se acuerda la próxima vez. Si tocas «Escuchar», Kate habla de todos modos.'],
      ['Escuchar', 'Donde veas el botón «Escuchar», puedes oír el texto en lugar de leerlo.'],
      ['Compartir', 'La dirección del navegador cambia con lo que ves. Cópiala y quien la abra llega a la misma flor, al mismo país o al mismo planeta. En Meridiano, Países, Recursos, Comparar y Estudiar todavía no tienen dirección propia.'],
      ['De sala en sala', 'El nombre de la sala, arriba, te regresa a la portada. También los sellos de la Guía te llevan de una sala a otra.'],
    ] },
  ],
  cierre: {
    clase: [
      { titulo: 'Para la clase' },
      { texto: 'Las salas se pueden proyectar, repartir por equipos o dejar de tarea. No hay que registrar a nadie.' },
      { tabla: [['Actividad', 'Sala', 'Para quién', 'Dirección'], [
        ['¿Quién visita a las flores?', 'Botánica', '3.º de primaria a secundaria, 30 min', 'botanica/#clase/visitantes'],
        ['¿Cómo comen las plantas?', 'Botánica', '4.º de primaria a secundaria, 35 min', 'botanica/#clase/comida'],
        ['La milpa: un equipo de plantas', 'Botánica', '3.º a 6.º de primaria, 30 min', 'botanica/#clase/milpa'],
        ['¿Cuánto saben del Mesozoico?', 'Mesozoico', 'Reto de cinco preguntas en equipo', 'mesozoico/#clase'],
        ['¿Quién era más largo que un T. rex?', 'Mesozoico', 'Comparar tamaños', 'mesozoico/#comparar'],
        ['¿A dónde viajan los aguacates de México?', 'Meridiano', 'Rutas de comercio', 'meridiano/#comercio/MEX/080440/exp'],
        ['¿Cómo creció y cómo cayó Tenochtitlan?', 'Meridiano', 'Historia', 'meridiano/#historia/mexica'],
        ['¿Por qué se hizo de noche a mediodía en 2024?', 'Espacio', 'Eclipse total en México', 'espacio/#suceso/eclipse-mexico-2024'],
        ['¿Qué pasa si una roca choca con un planeta?', 'Espacio', 'Predecir y probar', 'espacio/#roca'],
      ]] },
      { parrafo: '<span style="display:block;margin-top:.1in;font-size:9.4pt;color:#55625c">Todas las direcciones empiezan con martincerda17.github.io/</span>' },
      { caja: ['Cuatro ideas que funcionan', [
        'Pide una predicción antes de tocar el botón. La sala da la respuesta y la clase discute por qué.',
        'Manda el enlace exacto. Todos llegan al mismo lugar sin perder tiempo buscando.',
        'Imprime el Cuaderno de misiones: trae hojas para primaria y para secundaria y prepa, con respuestas.',
        'Pregunta siempre qué es dato y qué es dibujo. Cada sala lo dice y pone sus fuentes.',
      ]] },
    ],
    falla: [
      { titulo: 'Si algo no funciona' },
      { tabla: [['Qué pasa', 'Qué hacer'], [
        ['Sale una foto quieta o un aviso en lugar del 3D', 'Tu navegador tiene apagada la aceleración gráfica o no tiene WebGL 2. Actualízalo o prueba otro. En la portada, quita también el ahorro de datos.'],
        ['Va lento', 'Cierra otras pestañas y quita el ahorro de batería. Las salas bajan solas la calidad del dibujo para no trabarse.'],
        ['No se oye nada', 'Toca una vez la pantalla: los navegadores no dejan sonar una página antes de eso. Revisa la bocina de la sala y el modo silencio del celular.'],
        ['Una parte tarda en abrir', 'Lo pesado, como los mapas y los modelos, se baja solo cuando lo pides. La primera vez depende de tu internet.'],
        ['Quiero ver otra vez el recorrido', 'Toca Guía y luego «Empezar» o «Repetir el recorrido». También puedes escoger un capítulo.'],
        ['El recorrido ya no me invita', 'Sale una sola vez por sala. Si elegiste «Ahora no», ya no sale en ninguna. El botón Guía sigue ahí.'],
      ]] },
      { sub: 'Para verlo y usarlo a tu manera' },
      { puntos2: [
        '<b>Menos movimiento.</b> Si tu equipo pide reducir el movimiento, las salas lo respetan.',
        '<b>Teclado.</b> Se puede llegar a los controles con Tab y usarlos con Enter.',
        '<b>Letra grande.</b> Puedes ampliar la página desde el navegador.',
        '<b>Lector de pantalla.</b> Fichas, botones y resultados tienen nombre.',
      ] },
    ],
    cierto: [
      { titulo: 'Qué es dato y qué es dibujo' },
      { texto: 'El museo mezcla mediciones con reconstrucciones. Cada sala dice cuál es cuál, y sus fuentes se abren desde ahí.' },
      { secciones: [
        ['Meridiano', 'Los países, el comercio y los recursos vienen de bases de datos públicas, con su año. Las fronteras antiguas son aproximadas y la gente que marcha sobre el mapa es una ilustración.'],
        ['Mesozoico', 'Los tamaños, las épocas y la dieta vienen de estudios de fósiles. El color de la piel, los sonidos y muchos comportamientos son hipótesis.'],
        ['Botánica', 'Las partes de cada planta y sus meses de flor tienen fuente. Los modelos están hechos con código: son dibujos cuidados, no escaneos.'],
        ['Espacio', 'Las posiciones de los planetas y las sondas se calculan con datos del JPL, de la NASA. De lejos, los mundos se dibujan más grandes para que se vean; se puede quitar.'],
      ] },
      { caja: ['Tu información se queda contigo', 'El museo no pide nombre ni correo. Lo que recuerda, como tus sellos o si apagaste el sonido, se guarda solo en tu navegador. Si borras los datos del sitio, empieza de cero.'] },
      { sub: 'Las direcciones' },
      { ligas: [['Meridiano', 'martincerda17.github.io/meridiano', 'meridiano/'], ['Mesozoico', 'martincerda17.github.io/mesozoico', 'mesozoico/'], ['Botánica', 'martincerda17.github.io/botanica', 'botanica/'], ['Espacio', 'martincerda17.github.io/espacio', 'espacio/']] },
      { parrafo: '<span style="display:block;margin-top:.2in;font-size:9.4pt;color:#55625c">El código de cada sala, sus licencias y sus créditos: github.com/MartinCerda17</span>' },
    ],
  },
  indice: [['museo', 'Para la clase', 'Actividades listas y cuatro ideas', 'clase'], ['museo', 'Si algo no funciona', 'Soluciones rápidas y accesibilidad', 'falla'], ['museo', 'Qué es dato y qué es dibujo', 'De dónde sale cada cosa, privacidad y direcciones', 'cierto']],
})
