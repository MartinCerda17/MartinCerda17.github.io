export const SALA = {
  id: 'meridiano', mira: '50% 12%', lema: 'La Tierra de hoy, la de los imperios y la de los dinosaurios', alt: 'El globo con el Imperio romano pintado alrededor del Mediterráneo',
  intro: 'Un globo que se gira, se acerca y se toca. Trae {{meridiano.paises}} países y territorios, {{meridiano.relatos}} imperios y culturas que se mueven, el comercio del mundo y {{meridiano.dinos}} dinosaurios donde aparecieron sus fósiles.',
  brilla: [['El mapa se mueve', 'Marchan ejércitos, zarpan canoas y los continentes viajan.'], ['Quién vende qué', 'Arcos entre países para más de {{meridiano.productos}} productos, de {{meridiano.desde}} a {{meridiano.hasta}}.'], ['Tu estado también está', '{{meridiano.estados}} estados y provincias de {{meridiano.divididos}} países, cada uno con su ficha.']],
  hojas: [
    [
      { sub: 'La pantalla, parte por parte' },
      { plano: { foto: 'meridiano-plano', alt: 'El globo de Meridiano con México elegido y su ficha', partes: [
        ['Secciones', 'Explorar, Países, Recursos, Comercio, Historia, Dinosaurios, Comparar y Estudiar.', ['#top nav', 0, 0.5]],
        ['Buscar', 'Encuentra países, recursos y estados.', ['.actions .search', 0, 0.5]],
        ['Guía, música y guardados', 'El recorrido, la bocina y tus países.', ['.actions [data-guia=boton]', 0.5, 1.75]],
        ['Capas del mapa', 'Pinta los países según su población, su economía o su energía.', ['#tools [data-do=layers]', 0, 0.5]],
        ['País al azar', 'Te lleva a uno sorpresa.', ['#tools [data-do=random]', 0.5, 1.8]],
        ['Sus estados', 'Abre las divisiones del país elegido.', ['#parts', 1, 0.5]],
        ['La ficha', 'Sus datos por temas y sus recursos en 3D.', ['#panel', 0, 0.12]],
        ['Ver ficha completa', 'Más datos. Toca uno y mira cómo cambió con los años.', ['#panel [data-do=full], #panel .full, #panel .cta', 0, 0.5]],
        ['Acercar y alejar', 'También con la rueda del ratón o con dos dedos.', ['#zoom', 1, 0.25]],
        ['Salir al espacio', 'Sigue el viaje en la sala Espacio.', ['#salir', 1, 0.5]],
      ] } },
    ],
    [
      { sub: 'Qué hay en cada sección' },
      { secciones: [
        ['Explorar', 'El globo y la ficha de cada país; en Países está la lista completa. Un segundo toque abre sus estados, con sus vecinos y el país que mide casi lo mismo.'],
        ['Recursos', '{{meridiano.recursos|Letra}}, de minerales y energía a alimentos y bosques, con su modelo 3D y los países que destacan.'],
        ['Comercio', 'Escoge un país, un producto y un año. Los arcos dicen a quién le vende y a quién le compra.'],
        ['Historia', 'Reproduce el viaje de {{meridiano.imperios}} imperios y {{meridiano.culturas}} culturas. «La caída» cuenta qué fue de cada uno. «El mundo en el año…» los junta en una misma fecha. En «Entrar en 360°» ves {{meridiano.escenas}} momentos por dentro: son reconstrucciones hechas con IA.'],
        ['Dinosaurios', 'Regresa los continentes a su lugar de entonces, toca la llama para ver caer el asteroide y juega a adivinar dónde los encontraron.'],
        ['Comparar', 'Dos países lado a lado, con el último año que tienen en común. Toca una cifra y mira cómo cambió con los años.'],
        ['Estudiar', 'Rondas de cinco preguntas hechas con los datos del atlas.'],
      ] },
      { fotos: [1.72, ['meridiano-escena', 'Ramsés apunta su arco desde el carro, en medio de la batalla', 'La carga de Ramsés, en 360°'], ['meridiano-pangea', 'Los continentes juntos en el Triásico', 'El mundo del Triásico']] },
      { caja: ['Para lucirte', ['Aléjate hasta el tope y sigue: sales a la sala Espacio.', 'En Historia, escoge Cartago, ve a 218 a. C. y toca «Entra»: estás entre los elefantes de Aníbal.', 'En la historia mexica, ve a 1521: «Otra mirada» te cuenta ese año desde España.', 'Escribe «jalisco» en el buscador y toca el resultado: llegas directo al estado.']] },
      { parrafo: '<span style="display:block;margin-top:.13in;font-size:9.4pt"><b>Lo que es aproximado.</b> Las fronteras antiguas, algunas rutas y las figuras que marchan. En Comercio, cada arco une a dos países y no dibuja el camino real de los barcos.</span>' },
    ],
  ],
}
