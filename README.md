# Museo de Mundos

**[Abrir el museo](https://martincerda17.github.io/)** · [Actividades de clase](https://martincerda17.github.io/#clase) · [Guía del museo (PDF)](https://martincerda17.github.io/guia-del-museo.pdf) · [Cuaderno de misiones (PDF)](https://martincerda17.github.io/cuaderno-de-misiones.pdf)

Cuatro salas interactivas en español para explorar en casa o en la escuela. En la portada, cada una vive dentro de una esfera de cristal: gírala, tócala y entra.

- [Meridiano](https://martincerda17.github.io/meridiano/) es un globo con fichas de países, recursos, rutas comerciales y 30 imperios y culturas que crecen en el mapa con sus ejércitos y sus barcos. [Código](https://github.com/MartinCerda17/meridiano)
- [Mesozoico](https://martincerda17.github.io/mesozoico/) son cuatro valles con 32 dinosaurios y las plantas de su tiempo. Puedes caminar entre ellos, alimentarlos, hacerlos rugir y ver qué hacen de noche. [Código](https://github.com/MartinCerda17/mesozoico)
- [Botánica](https://martincerda17.github.io/botanica/) es un jardín con 132 plantas que cambia con los meses. Se estudian por dentro: tronco, hoja, flor y fruto. [Código](https://github.com/MartinCerda17/botanica)
- [Espacio](https://martincerda17.github.io/espacio/) muestra los planetas donde están hoy, eclipses, cometas y misiones por fecha, y se aleja hasta ver la Vía Láctea completa.
- El [mapa de dinosaurios](https://martincerda17.github.io/meridiano/#dinos) une dos salas. Muestra dónde aparecieron los fósiles y mueve los continentes hasta la época de cada especie.

## La portada

Las esferas se dibujan en vivo. En la de Meridiano hay nubes, luces de ciudades y rutas de barcos; en la de Mesozoico camina un Brachiosaurus; en la de Botánica crece un jardín, y en la de Espacio gira la Vía Láctea con planetas, un cometa y una nave alrededor. Al tocar algo de adentro aparece una pregunta y un enlace al lugar de la sala donde se responde. También se puede usar con el teclado, y si el equipo no tiene 3D se ven fotos de las esferas y todo lo demás funciona igual.

La música es tranquila y empieza con el primer toque. Cada sala que ya tiene voz da la bienvenida una sola vez por visita; Espacio todavía no la tiene. El botón de la bocina apaga todo y las otras salas lo recuerdan.

## Aprender a usarlo

Cada página tiene un botón **Guía**, el del signo de interrogación. Abre un recorrido que se hace tocando: señala un control, lo usas y sigue. Al terminar ganas el sello de esa sala; son cinco. Ahí mismo están los controles y dos PDF gratis:

- **Guía del museo**: qué hay en cada sala, la pantalla parte por parte, los controles con ratón, dedo y teclado, ideas para la clase y qué hacer si algo falla.
- **Cuaderno de misiones**: retos para niños de 6 a 11 años y para adolescentes de 12 a 17, con hojas para colorear, pasaporte, diploma y respuestas. Cada código abre justo el lugar de la misión.

## Desarrollo

Con Node.js 22 y Chrome instalados: `npm ci`, `npm run build` y `npm test`. Si Chrome está en otra ruta, define `CHROME_PATH`. GitHub Pages sirve `docs` en la rama principal. Para probar los enlaces en tu computadora, las cinco carpetas deben estar juntas: `MuseoDeMundos`, `Meridiano`, `Mesozoico`, `Botanica` y `Espacio`.

| Orden | Para qué |
| --- | --- |
| `npm run build` | Compila `src` en `docs` |
| `npm test` | Recorrido con ratón, dedo y teclado, una visita por la portada y las salas, tamaños de pantalla, sonido, peso, enlaces y fluidez. Tarda alrededor de un minuto |
| `URL=https://martincerda17.github.io/ npm test -- enlaces visita recorrido` | Lo mismo, pero contra el sitio publicado. Conviene después de cada publicación |
| `node taller/fotos.mjs` | Retrata las esferas y la imagen que se comparte en redes. Con un nombre, como `espacio`, retrata solo esa. Compila antes y después |
| `npm run guias` | Pone al día la Guía y el Cuaderno: lee las salas, cuenta, retrata lo que cambió, arma los PDF y dice qué revisar. Todo está en [GUIAS.md](GUIAS.md) |
| `npm run voces` | Dice qué historias tienen voz, cuáles faltan y cuántos créditos quedan. No gasta |

- `src/textos.js` tiene todo lo que se lee. `src/pagina.js` arma la página con eso.
- `src/vitrina.js` dibuja las cuatro esferas. `src/esfera.js` es el cristal, y `src/tierra.js`, `src/jurasico.js`, `src/vergel.js` y `src/cosmos.js` son los mundos de adentro.
- `src/vivo` y `src/comun` son copias exactas de [Botánica](https://github.com/MartinCerda17/botanica). `src/animal.js`, `src/manada.js` y `src/sonido.js` son copias de Mesozoico. Se cambian allá y se reparten con `npm run motor` desde Botánica.
- `src/guia.js` tiene los pasos del recorrido de la portada. La tarjeta, la hoja y el pasaporte son de `src/comun/guia.js`.
- `taller/guias` tiene lo que se lee en los PDF: `textos` (una sala por archivo), `misiones` (con sus respuestas), `general.mjs` y `palabras.mjs`. Sus cifras salen de los datos de las salas, y `pruebas/pdf.mjs` revisa que sigan iguales.
- `taller/voces.mjs` graba las historias de todas las salas con ElevenLabs. Grabar cuesta créditos, y por eso siempre pide un tope. Las tomas originales quedan en `taller/tomas`, que no se publica. `taller/eses.mjs` mide qué tan clara es la «s» de una voz antes de pagarla.
- Las reglas con las que se construyen las salas están en [ESTANDAR.md](ESTANDAR.md).

La primera vista pesa alrededor de 305 kB. Los mundos llegan después. Toda la portada ocupa 3.9 MB, contando los dos PDF, que solo se bajan si alguien los pide.

## Créditos

La Tierra usa la imagen NASA Blue Marble y un mapa de relieve del [ejemplo de three-globe](https://github.com/vasturiano/three-globe/tree/master/example/img) de Vasco Asturiano. Las nubes, las luces de las ciudades y las rutas son ilustrativas. Los dinosaurios y las plantas son los mismos de Mesozoico y Botánica, y dentro de las esferas no están a escala con la Tierra. La esfera de Espacio es un dibujo hecho con código: los brazos de la galaxia siguen los mapas de [Mark Reid y colegas (2019)](https://doi.org/10.3847/1538-4357/ab4a11), pero los planetas, el cometa y la nave no están a su tamaño, a su distancia ni donde se encuentran hoy. Consulta también las [fuentes del atlas](https://github.com/MartinCerda17/meridiano/blob/main/FUENTES.md).

La portada usa three.js, Fraunces y DM Sans. Los avisos de licencia están en [LICENCIAS.txt](docs/LICENCIAS.txt).
