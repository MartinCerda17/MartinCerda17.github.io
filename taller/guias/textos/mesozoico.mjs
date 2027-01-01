export const SALA = {
  id: 'mesozoico', mira: '50% 78%', lema: 'Dinosaurios sueltos en el bosque de su época', alt: 'Una manada de Triceratops entre magnolias en flor',
  intro: '{{mesozoico.valles|Letra}} valles con {{mesozoico.dinos}} dinosaurios y {{mesozoico.plantas}} plantas, del Triásico al último día de los gigantes. Las manadas caminan, comen y beben. Tú puedes bajar a caminar entre ellas.',
  brilla: [['A la altura de sus ojos', 'Camina por el bosque y párate frente a un Triceratops.'], ['Juega con ellos', 'Haz que rujan, dales de comer o acarícialos. Cada uno come lo suyo.'], ['Misiones', 'Cinco pistas para encontrar animales y plantas escondidos.']],
  hojas: [
    [
      { sub: 'La pantalla, parte por parte' },
      { plano: { foto: 'mesozoico-plano', alt: 'El valle del Jurásico con dos Brachiosaurus y los controles', partes: [
        ['Secciones', 'Valle, Dinosaurios, Plantas, Comparar y Modo clase.', ['#header nav', 0, 0.5]],
        ['Dónde y cuándo', 'Toca el nombre del periodo: cuenta su historia y te lleva a sus lugares.', ['#donde', 1, 0.4]],
        ['Las manadas', 'Los círculos con flecha señalan a las que no se ven.', ['#rotulos .rotulo', 0, 0.5]],
        ['Acercar y alejar', 'También con la rueda del ratón o con dos dedos.', ['#mando > div', 0, 0.5]],
        ['Punto de vista', 'Desde arriba, a pie, girar al arrastrar o ver el cielo. Las huellas también te regresan.', ['#mando [data-go="pie"]', 0, 0.5]],
        ['La hora', 'De día, al atardecer o de noche.', ['#mando [data-go^="hora:"]:nth-child(2)', 0, 0.5]],
        ['La brújula', 'Sus flechas giran el valle. Sale en pantallas anchas.', ['#giro', 0.9, 0.1]],
        ['Línea del tiempo', 'Los tres periodos, con el Cretácico en dos partes. Toca y viajas.', ['#dock .geoScale', 0, 0.1]],
        ['La tira', 'Dinosaurios y plantas de este valle. La palomita marca los que ya viste.', ['#strip', 0.02, 0.1]],
        ['Misión', 'Cinco pistas para buscar.', ['#dock [data-go="reto"]', 0, 0.5]],
        ['Guía, fuentes y música', 'Cómo se usa la sala, de dónde sale cada dato y la bocina.', ['#header .top-actions', 0, 0.5]],
      ] } },
    ],
    [
      { sub: 'Qué puedes hacer' },
      { secciones: [
        ['Su ficha', 'Cuánto medía, qué comía, con quién vivía y qué dicen sus fósiles. Kate cuenta la historia de {{mesozoico.voces}}. En {{mesozoico.crias}}, «La cría» te lleva con el más chico de la manada. En el celular, jálala hacia arriba para leerla.'],
        ['Verlo de cerca', 'Haz que ruja, dale de comer, tócalo para acariciarlo o pon lluvia y noche.'],
        ['En 3D', 'Gíralo sobre un piso de cuadros de un metro. Los números explican sus partes.'],
        ['Catálogos', 'Los {{mesozoico.dinos}} dinosaurios se buscan por nombre, dieta o país: prueba «mongolia». Las {{mesozoico.plantas}} plantas, por nombre.'],
        ['Comparar', 'Dos dinosaurios junto a una persona, o los {{mesozoico.dinos}} en fila del más chico al más grande.'],
        ['Modo clase', 'Un reto de cinco preguntas, una observación y una búsqueda para todo el grupo.'],
      ] },
      { foto: ['mesozoico-cerca', 'Spinosaurus junto al río, con su vela roja', 2.35] },
      { caja: ['Para lucirte', ['Dale de comer a Spinosaurus: un pez salta del río.', 'De noche, el telescopio te enseña la luna y las estrellas.', 'Si sale un aviso de que dos animales se encontraron, toca «Ver» antes de que se vaya.', 'En la ficha de muchas plantas, «Su pariente de hoy» abre Botánica.']] },
      { parrafo: '<span style="display:block;margin-top:.13in;font-size:9.4pt"><b>Lo que es interpretación.</b> Los fósiles dicen el tamaño, la forma y casi siempre la dieta. El color casi siempre se imagina, y la voz y los encuentros son suposiciones con pistas. Cada ficha lo aclara.</span>' },
    ],
  ],
}
