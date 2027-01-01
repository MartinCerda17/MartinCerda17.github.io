export const SALA = {
  id: 'espacio', lema: 'Los planetas donde están hoy, y la Vía Láctea', alt: 'Saturno y sus anillos',
  intro: 'El Sistema Solar como está en este momento. Puedes visitar {{espacio.mundos}} mundos y {{espacio.naves}} naves, mover el reloj entre 1800 y 2100 y alejarte hasta ver la galaxia completa.',
  brilla: [['Un reloj que manda', 'Adelanta el tiempo y los planetas corren. Toca la fecha y ve a tu cumpleaños.'], ['{{espacio.sucesos}} sucesos para revivir', 'Eclipses, cometas, choques y misiones, con el cielo de ese día.'], ['Experimentos', 'Tira una roca, suelta un rayo de luz o lanza una tormenta solar.']],
  hojas: [
    [
      { sub: 'La pantalla, parte por parte' },
      { plano: { foto: 'espacio-plano', alt: 'La sala Espacio con Marte y su ficha', partes: [
        ['Secciones', 'Mundos, Sucesos, Naves, Cielo y Experimentos.', ['#nav', 0, 0.5]],
        ['La ficha', 'Distancias de ahora, tamaño, lugares y fuentes.', ['#ficha', 0, 0.12]],
        ['Acercar y alejar', 'También con la rueda del ratón o con dos dedos.', ['#mando > div', 0, 0.5]],
        ['Distancias', '{{espacio.escalas|Letra}} saltos, desde los planetas cercanos hasta la Vía Láctea.', ['#mando [data-ir="pop:escalas"]', 0, 0.5]],
        ['Qué se dibuja', 'Prende o apaga órbitas, nombres y capas. Aquí está «Tamaños verdaderos».', ['#mando [data-ir="pop:capas"]', 0, 0.5]],
        ['Los mundos', 'Un toque y vuelas hasta ahí.', ['#riel [data-ir="foco:sol"]', 0, 0.5]],
        ['El tiempo', 'Regresa, detén o adelanta. Cada toque va más rápido.', ['#reloj .pasos', 0, 0.5]],
        ['La fecha y «Hoy»', 'Escoge un día o vuelve al presente.', ['#reloj .hoy', 0, 0.5]],
        ['El año', 'Cada punto azul es un suceso. Sale en pantallas anchas.', ['#regla', 0.96, 0]],
        ['Guía y música', 'El recorrido y la bocina.', ['#ajustes', 0, 0.5]],
      ] } },
    ],
    [
      { sub: 'Qué hay en cada sección' },
      { secciones: [
        ['Mundos', 'Sol, planetas, lunas, planetas enanos, asteroides, cometas y tres visitantes de otras estrellas. En los planetas y las lunas grandes ves cuánto pesarías.'],
        ['Sucesos', '{{espacio.eclipses|Letra}} eclipses, {{espacio.cometas|letra}} cometas, {{espacio.rocas|ellas}} rocas y {{espacio.misiones|ellas}} misiones, entre otros. El reloj viaja a la fecha y lo ves pasar. Puedes pausar y girar mientras ocurre, y repetirlo al final.'],
        ['Naves', 'Las que van de viaje están ordenadas de la más lejana a la más cercana. «Ir a ese día» te lleva a un momento de su viaje.'],
        ['Cielo', 'El cielo de {{espacio.ciudades}} ciudades desde el suelo, a la hora que escojas. Si Saturno sale en «Lo que se ve», tócalo: lo miras como por un telescopio.'],
        ['Experimentos', 'Cuatro: el rayo de luz, la tormenta solar, los tamaños verdaderos y la roca, de 1 metro a 12 kilómetros.'],
      ] },
      { foto: ['espacio-galaxia', 'La Vía Láctea vista desde fuera, dibujada con código', 2.35] },
      { caja: ['Para lucirte', ['Acércate mucho a la Tierra: si sigues, entras a Meridiano sin pantalla de carga.', 'En Titán, toca «Quitar la bruma» para ver su suelo.', 'Prende «Tamaños verdaderos» y mira qué tan vacío está el espacio.', 'En la roca, toca el lugar exacto donde quieres que caiga.', 'Copia la dirección para compartir ese mundo, ese suceso o esa ciudad.']] },
      { parrafo: '<span style="display:block;margin-top:.16in;font-size:9.6pt"><b>Lo que es dibujo.</b> De lejos, los mundos se ven más grandes de lo que son. La galaxia vista desde fuera, el viento solar y las nubes también son dibujos. Lo futuro es un pronóstico. Y afuera de la pantalla, nunca mires un eclipse de Sol sin lentes especiales.</span>' },
    ],
  ],
}
