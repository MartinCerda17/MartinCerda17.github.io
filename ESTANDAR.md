# Estándar de desarrollo

Así se construyen las salas del Museo de Mundos: las que ya existen y las que vengan. Quien trabaje en ellas, persona o agente, empieza por aquí.

**La meta.** Que un niño se quede con la boca abierta en el celular que haya en su casa, y que su maestra pueda confiar en lo que lee. Todo lo que se agrega se paga en disco, en datos y en batería, así que tiene que valer lo que cuesta.

## 1. Ocupa poco

- Una sola carpeta por proyecto. Sin `-v2`, sin copias, sin respaldos: para eso está git.
- Antes de agregar un archivo, pregunta en este orden: ¿se puede dibujar o calcular con código?, ¿ya existe en otra sala?, ¿cuál es el tamaño más chico con el que se ve igual?
- Imágenes en WebP y al tamaño en que se muestran. Modelos y datos en binario compacto. Voz en AAC de un canal, a unos 56 kbps. La música se compone en el navegador y no pesa.
- Git guarda cada versión para siempre. Un archivo grande se sube cuando ya quedó, no en cada intento.
- No se suben `node_modules`, capturas de prueba ni las tomas originales de voz.
- GitHub Pages admite sitios de hasta 1 GB. Una sala nueva debería caber en 100 MB.

## 2. Gasta poco

- Primero llega lo que se lee. El 3D llega después, y lo pesado hasta que alguien lo pide.
- Lo que se descarga aparte lleva su huella en la dirección (`mundos.js?v=huella`). Así el navegador lo guarda y solo lo vuelve a bajar si cambió.
- Se dibuja cuando algo cambió. Si nada se mueve o la pestaña no se ve, no se dibuja.
- Ninguna tarea detiene la pantalla más de 50 ms seguidos. Lo largo se parte en pasos.
- No se crean objetos en cada cuadro. Lo que se repite se dibuja junto, y lo lejano se cambia por versiones simples.
- Las salas con paisaje tienen tres niveles de calidad. `src/vivo/ritmo.js` escoge uno según el equipo y, si no alcanza, baja la resolución antes que la fluidez. Para probarlos, agrega `?nivel=0`, `1` o `2` a la dirección.
- Primero se dibuja lo cercano y al final el suelo y el cielo, para no pintar lo que va a quedar tapado.
- Cada programa de la tarjeta gráfica se compila una sola vez y se vuelve a usar. Compilar de más es lo que hace lenta la entrada.
- Al salir de una vista se libera su memoria.
- Sin librerías para lo que el navegador ya hace.

## 3. Se ve muy bien

- Realista y actual: luz natural, sombras, materiales con detalle, animales y plantas con proporciones verdaderas.
- Al llegar ya se ve algo que asombra, sin tocar nada. Si es la sala de los dinosaurios, hay dinosaurios en la primera imagen.
- Movimiento tranquilo. Las transiciones son suaves, los pulsos tardan cuatro segundos o más y nada parpadea.
- Un mismo lenguaje en todas las salas: Fraunces para títulos, DM Sans para leer, iconos sencillos de línea y un color propio por sala.
- Los textos y botones no tapan lo que se vino a ver.
- **Las pruebas no tienen ojos.** Antes de entregar, mira capturas en computadora y en celular, de día y de noche, en cada época y en varios meses.

## 4. Corre en cualquier equipo

- De 320 a 1920 px, vertical y horizontal, con dedo, ratón y teclado.
- Para el dedo, 44 px es la meta y 40 px el mínimo, contando el margen invisible del botón.
- Contraste AA, foco visible y nombres para lectores de pantalla.
- Con «reducir movimiento» no hay vuelos de cámara. Sin WebGL 2 se explica qué pasa y lo demás sigue sirviendo.
- Abre con doble clic, sin servidor y sin internet. Por eso las texturas y los datos van empaquetados en archivos `.js`. La única excepción es Comercio, en Meridiano.
- Cada vista tiene su dirección para compartir.
- El botón «atrás» del navegador, que en el celular es un gesto, cierra lo que está abierto y solo sale de la sala cuando ya no queda nada. Lo resuelve `src/comun/regreso.js`.

- Se aprende tocando. Cada sala tiene su botón Guía con un recorrido corto: la tarjeta señala el control de verdad, pide usarlo y pone la palomita cuando pasó. Lo resuelve `src/comun/guia.js`, y cada sala escribe sus pasos en `src/guia.js`.
- El recorrido se ofrece una sola vez por sala, sin robar el foco ni tapar lo que asombra. «Ahora no» lo quita en todas. Ningún paso se cumple solo, y `pruebas/guia.mjs` los hace todos con ratón y con dedo.

## 5. Dice la verdad

- Cada dato lleva una fuente que se puede abrir. Primero museos, universidades, artículos e institutos; las enciclopedias abiertas, de apoyo.
- Lo aproximado, simplificado o imaginado se aclara en pantalla.
- Una fuente que no se pudo abrir no se cita como si se hubiera leído.
- Español de México, de tú y con frases cortas. Un niño de primaria debe entenderlo.

## 6. Suena bien y se puede callar

- La música acompaña: volumen bajo y sin golpes. Espera al primer toque.
- Un botón apaga todo, también la voz, en todas las salas, y el navegador lo recuerda.
- Nada habla solo, salvo la bienvenida de cada sala. Suena una vez por visita: no se repite al ir y volver, ni con el sonido apagado, ni si alguien ya detuvo otra. `pruebas/visita.mjs`, en la portada, lo comprueba.
- Lo que suena solo no tapa nada: el subtítulo enseña una frase a la vez, en una franja libre, y nunca encima de un botón.
- La voz del museo es Kate. Antes de usar otra, `node taller/voces.mjs muestra <id>` mide gratis su «s»: clara, pasa de 6 kHz; cerca de 4 suena a «sh». Graba primero una sola historia y pide que alguien la escuche.
- Las historias se graban con `taller/voces.mjs`, que siempre pide un tope de créditos. Un texto que cambia se tiene que volver a pagar: revísalo bien antes de grabarlo. El precio por letra depende del plan: graba una y mira cuánto baja el saldo antes de calcular el resto.
- Las tomas originales de `taller/tomas` costaron créditos y no están en git. No se borran.

## 7. El código

- JavaScript en módulos, CSS y HTML, compilados con esbuild. Lo que queda en `docs/index.html` nunca se edita a mano.
- Lo que comparten las salas vive una sola vez, en [Botánica](https://github.com/MartinCerda17/botanica): `src/vivo` son las plantas y el paisaje, y `src/comun` la música, la voz, la guía y el botón «atrás». Se cambia allá, se reparte con `npm run motor` y se compilan las salas que lo usan.
- Versiones fijas en `package.json` y `package-lock.json`. Una dependencia nueva necesita una muy buena razón.
- Los comentarios explican el porqué, en una o dos líneas.
- Lo que ya nadie usa se quita.

## 8. Se mide

`npm test` corre todas las pruebas en paralelo, en un minuto o minuto y medio. La fluidez se mide sola y al final, para que nada la estorbe.

| Sala | Primera visita | Sitio completo | Cada cuadro |
| --- | --- | --- | --- |
| Portada | 340 kB para leer, 1.5 MB con los cuatro mundos | 4 MB | 7 ms, 13 en pantalla retina |
| Meridiano | 2.6 MB | 250 MB | Nada en reposo |
| Mesozoico | 3.5 MB con un valle y sus animales | 120 MB | 9 ms desde arriba, 14 ms a pie |
| Botánica | 2.5 MB | 90 MB | 7 ms desde arriba, 9 ms a pie |
| Espacio | 1.6 MB | 100 MB | 9 ms en computadora, 14 ms en celular |

Estos son los topes que vigilan las pruebas; lo normal es quedar bastante abajo. Los milisegundos se miden en la computadora de desarrollo (una Mac con M4 Pro). Son bajos a propósito, para que un equipo sencillo tenga con qué llegar a 16.

- Si un tope se rebasa, se arregla la causa. No se sube el tope.
- Se mide antes y después de cada cambio grande.
- La fluidez se mide con la calidad de computadora, también en pantalla retina. Si la prueba adelanta el reloj, que sea con pasos cortos: con pasos largos la sala cree que el equipo es lento, baja su calidad y el resultado engaña.
- Un error que alguien encontró a ojo deja una prueba que lo atrape la próxima vez.
- Toda prueba cierra su navegador, también cuando falla.
- Una sala nueva trae, por lo menos, pruebas de peso, tamaños de pantalla, recorrido, guía, sonido y fluidez.

## 9. Se publica con permiso

1. `npm run build` y `npm test` sin fallas, y las capturas revisadas. La Guía y el Cuaderno al día: `npm run guias`, en `MuseoDeMundos`.
2. Permiso de quien mantiene el museo, para ese cambio en particular.
3. Primero la sala que tiene los archivos y después la que los usa. La portada muestra dinosaurios de Mesozoico, así que Mesozoico va antes.
4. Ya en línea, se abre el sitio y se prueba en un celular de verdad.

## Para empezar una sala nueva

1. Escribe en una frase qué va a sentir quien entre, y en otra qué va a aprender.
2. Haz primero la imagen de llegada. Si no asombra, todavía no sigas.
3. Copia de Botánica la estructura: `src`, `pruebas`, `taller`, `docs`, `compilar.mjs`. Súmala a `motor.mjs` para que reciba lo compartido.
4. Pon los topes de peso y fluidez desde el primer día.
5. Agrégala a la portada con su esfera, sus tres preguntas y sus actividades de clase.
6. Escribe su recorrido, su sello, sus páginas en la Guía del museo y sus misiones en el Cuaderno. `npm run guias -- nueva` deja listos esos archivos; lo demás está en [GUIAS.md](GUIAS.md).
