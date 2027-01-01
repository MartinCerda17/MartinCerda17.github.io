export const SALA = {
  id: 'museo', lema: '{{museo.salas|Letra}} mundos en esferas de cristal', alt: 'La portada con las cuatro esferas: la Tierra, el bosque de dinosaurios, el jardín y la galaxia',
  intro: 'Es la entrada. Cada esfera guarda un mundo vivo que puedes girar, ver de cerca y agitar antes de pasar a su sala.',
  brilla: [['{{museo.curiosas|Letra}} curiosidades', 'Hay tres luces escondidas en cada esfera. Si encuentras las {{museo.curiosas|letra}}, pasa algo.'], ['Todo se toca', 'De cerca, animales, plantas y planetas dicen su nombre. La Tierra te da la hora de cada lugar.'], ['De día y de noche', 'Apaga la luz: salen luciérnagas y se encienden las ciudades.']],
  hojas: [
    [
      { sub: 'La pantalla, parte por parte' },
      { plano: { foto: 'museo-plano', alt: 'La esfera de Mesozoico de cerca, con su ficha', partes: [
        ['Todos los mundos', 'Regresa a las {{museo.salas|letra}} esferas.', ['.volver', 1, 0.5]],
        ['La esfera', 'Arrástrala para girarla. Toca lo que hay adentro.', ['.mundo[data-sala=mesozoico] .esfera', 0.18, 0.3]],
        ['Entrar', 'Pasa al otro lado del cristal, a la sala completa.', ['.ficha.abierta .entrar, .ficha.abierta a[data-entra]', 0, 0.5]],
        ['Agitar', 'Vuelan hojas, pétalos o chispas.', ['.ficha.abierta [data-do=agita]', 1, 0.5]],
        ['Las tres luces', 'Una pregunta por luz, con su respuesta y un enlace a la sala.', ['.ficha.abierta .curiosas', 0, 0.5]],
        ['La esfera de al lado', 'Tócala para cambiar de mundo sin regresar.', ['.mundo[data-lugar=despues] .esfera', 0.12, 0.3]],
        ['Guía, luz y sonido', 'El recorrido, el día y la noche, y la bocina.', ['#ayuda', 0.5, 1.7]],
        ['Tu avance', 'Cuántas curiosidades llevas de las {{museo.curiosas|letra}}.', ['.cuenta', 1, 0.5]],
      ] } },
      { caja: ['Para lucirte', ['Bajo el bosque hay un esqueleto enterrado, y bajo el jardín vive una lombriz. Gira las esferas para encontrarlos.', 'Toca cualquier lugar de la Tierra y te dice qué hora es ahí según el sol.', 'En Espacio, al agitar la esfera, los planetas corren más rápido.', 'Más abajo hay {{museo.actividades|letra}} actividades para la clase y los dos PDF.']] },
    ],
  ],
}
