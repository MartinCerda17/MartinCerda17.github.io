export const SALA = {
  id: 'botanica', lema: 'Un jardín que cambia con los meses y se abre por dentro', alt: 'Un campo de lavanda en el jardín, en julio',
  intro: 'Un jardín con {{botanica.plantas}} plantas en {{botanica.colecciones|letra}} colecciones. Cambia el mes y florecen otras. Abre una y mírala por dentro: tronco, hoja, flor y fruto.',
  brilla: [['El año en un control', 'Arrastra el punto de los meses: brotan hojas, salen flores y maduran frutos.'], ['{{botanica.laminas}} láminas en 3D', 'Desarma una flor, parte un fruto o cuenta los anillos de un tronco.'], ['A pie y de noche', 'Baja a caminar. En las noches de julio salen luciérnagas junto al lago.']],
  hojas: [
    [
      { sub: 'La pantalla, parte por parte' },
      { plano: { foto: 'botanica-plano', alt: 'El jardín de Botánica visto desde el aire, con sus controles', partes: [
        ['Secciones', 'Jardín, Herbario, Laboratorio y Clase.', ['#cabeza nav', 0, 0.5]],
        ['Dónde estás', 'La colección o el mes, y cuántas plantas hay en flor.', ['#donde', 0.5, 0.93]],
        ['Los letreros', 'Te llevan a las colecciones. En el celular, usa la lista «Colecciones».', ['.rotulo.zona[data-ir="coleccion:selva"]', 0, 0.5]],
        ['Acercar y alejar', 'También con la rueda del ratón o con dos dedos.', ['#mando > div', 0, 0.5]],
        ['Punto de vista', 'Desde arriba, a pie, girar al arrastrar o mirar al cielo.', ['#mando [data-ir="pie"]', 0, 0.5]],
        ['La luz', 'De día, al atardecer o de noche.', ['#mando [data-ir="hora:tarde"]', 0, 0.5]],
        ['La brújula', 'Sus flechas giran el jardín y la aguja regresa la vista. Sale en pantallas anchas.', ['#giro', 0.9, 0.1]],
        ['Los meses', 'Arrastra el punto. «Ver pasar el año» lo mueve solo.', ['#mes', 0.02, 0]],
        ['La tira', 'Las plantas en flor, con fruto o todas. Toca una y se abre.', ['#tira', 0.004, 0.78]],
        ['Guía, fuentes y música', 'El recorrido, de dónde sale cada dato y la bocina.', ['#cabeza .ajustes', 0, 0.5]],
      ] } },
    ],
    [
      { sub: 'Qué puedes abrir' },
      { secciones: [
        ['Ficha', 'La historia de la planta, su calendario, de dónde viene, quién lleva su polen y, si hace falta, un aviso de cuidado. En {{botanica.voces}} plantas, Kate te la cuenta. En el celular, jálala hacia arriba.'],
        ['Por dentro', '«Estudiar por dentro» la pone sola sobre papel: planta, tronco, hoja, flor y fruto. Puedes hacerla crecer desde semilla e imprimir una hoja de trabajo.'],
        ['Herbario', 'Las {{botanica.plantas}} en láminas. Busca por nombre, familia o lugar, y filtra las de México, los árboles o las que se comen.'],
        ['Laboratorio', 'Inventa una flor, maneja una fábrica de azúcar, acomoda semillas, sé detective de hojas y adivina qué parte te comes.'],
        ['Clase', '{{botanica.lecciones|Letra}} lecciones de {{botanica.corta}} a {{botanica.larga}} minutos, de primaria a secundaria. La escena se mueve sola y la guía docente se imprime.'],
      ] },
      { fotos: [2, ['botanica-flor', 'La flor del maracuyá desarmada, con sus piezas separadas', 'La flor del maracuyá, desarmada'], ['botanica-desierto', 'Saguaros, nopales y magueyes en flor con luz de tarde', 'El desierto en julio, al atardecer']] },
      { caja: ['Para lucirte', ['Pon julio, toca «El lago», escoge la noche y baja a caminar: ahí están las luciérnagas.', 'En el estudio, los botones ‹ y › pasan a otra planta y dejan la misma parte: así comparas.', 'Entra al invernadero de «Raras y carnívoras»: ahí vive la flor más apestosa.', 'Ordena el Herbario por «Parentesco» y mira en qué orden aparecieron semillas y flores.', 'El dado, «Sorpréndeme», te lleva a una planta al azar.']] },
      { parrafo: '<span style="display:block;margin-top:.16in;font-size:9.6pt"><b>Lo que es dibujo.</b> Cada planta es un dibujo ideal: la de tu calle es distinta. Los meses de flor y fruto son los habituales del lugar que dice su ficha. Y nunca comas una planta silvestre si no la identificó alguien que la conoce bien.</span>' },
    ],
  ],
}
