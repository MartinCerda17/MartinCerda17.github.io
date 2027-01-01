// El recorrido de la portada: seis pasos para girar, acercarse, encontrar curiosidades y entrar. La tarjeta y el pasaporte son de src/comun/guia.js.
import { guia } from './comun/guia.js'
// M da lo que la página sabe hacer: foco(), abierta(), acerca(id), giros(), veces de agitar, viva() y la luz.
// En una pantalla chica la ficha y la tarjeta no caben juntas: en los pasos de ver la esfera, lo que queda libre es la esfera.
const chica = matchMedia('(max-aspect-ratio: 1/1), (max-width: 820px), (max-height: 520px)'), LIBRE = '.barra, .ficha.abierta, .volver, .saludo h1'
const deEsfera = () => (chica.matches ? '.barra, .volver, .mundo[data-lugar="centro"] .esfera' : LIBRE)
export const recorrido = (M) => guia({
  sala: 'museo', nombre: 'el museo', dura: 'un minuto', pdf: '', evita: LIBRE,
  ruta: M.ruta, limpia: M.limpia, puede: M.puede, cambia: M.cambia, quieta: M.quieta, calla: M.calla,
  capitulos: [
    { id: 'esferas', titulo: 'Las esferas', pasos: [
      { si: M.viva, t: 'Gira un mundo', d: 'Cada esfera guarda un mundo vivo. No se rompe.', haz: 'Arrastra una esfera hacia un lado', gesto: 'arrastra', en: '.mundo[data-sala="meridiano"] .esfera', antes: () => M.acerca(''), mira: M.giros, listo: (a, b) => b - a > 0.25, ya: '¡Eso! Así se mira por todos lados.' },
      { t: 'Acércate', evita: deEsfera, d: 'De cerca se ve mejor, y cada una te cuenta qué tiene.', haz: 'Toca una esfera', gesto: 'toca', en: '.mundo[data-sala="mesozoico"] .esfera', antes: () => M.acerca(''), mira: M.foco, listo: (a, b) => !!b && a !== b, ya: '¡Ya estás frente a ella!' },
      { t: 'Busca las luces', evita: LIBRE + ', .cuenta', d: 'En cada mundo hay tres curiosidades. Son doce en total.', haz: 'Toca una pregunta', gesto: 'toca', en: '.ficha.abierta .curiosas', antes: () => M.foco() || M.acerca('mesozoico'), mira: M.abierta, listo: (a, b) => !!b && a !== b, ya: 'Encontraste una. ¿Las hallas todas?' },
      { si: M.viva, t: 'Agítala', evita: deEsfera, d: 'Como las esferas con nieve. A ver qué cae.', haz: 'Toca Agitar', gesto: 'toca', en: '.ficha.abierta [data-do="agita"]', antes: () => M.foco() || M.acerca('mesozoico'), mira: M.agitadas, listo: (a, b) => b > a },
    ] },
    { id: 'entrar', titulo: 'Entrar y salir', pasos: [
      { t: 'Vuelve a verlas todas', d: 'El botón «atrás» del navegador hace lo mismo, aquí y en todas las salas.', haz: 'Toca Todos los mundos', gesto: 'toca', en: '.volver', antes: () => M.foco() || M.acerca('mesozoico'), mira: M.foco, listo: (a, b) => a && !b },
      { t: 'Entra a una sala', d: 'Con «Entrar» pasas al otro lado del cristal. Adentro, el nombre del museo te trae de regreso. Más abajo hay actividades para la clase y dos guías en PDF.', en: '.mundo[data-sala="espacio"] .entra', antes: () => M.acerca('') },
    ] },
  ],
  manejo: [['Girar una esfera', 'Arrastra', 'Arrastra hacia un lado', 'Flechas'], ['Verla de cerca', 'Clic', 'Toca', 'Tab y Enter'], ['Ver todas', 'Todos los mundos', 'Todos los mundos', 'Esc'], ['Música y voz', 'Botón de la bocina', 'Botón de la bocina', 'Tab y Enter']],
  ideas: [['Entrar a Mesozoico', M.ruta('mesozoico')], ['Entrar a Espacio', M.ruta('espacio')], ['Ver las actividades de clase', '#clase']],
})
