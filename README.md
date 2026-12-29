# Museo de Mundos

**[Abrir el museo](https://martincerda17.github.io/)** · [Actividades de clase](https://martincerda17.github.io/#clase)

Dos salas interactivas en español para explorar en casa o en la escuela.

- [Mesozoico](https://martincerda17.github.io/mesozoico/) presenta 15 dinosaurios animados. Puedes cambiar el clima, observar su anatomía y comparar sus longitudes. Aliméntalos, hazlos rugir o suelta rocas. [Código de la sala](https://github.com/MartinCerda17/mesozoico)
- [Meridiano](https://martincerda17.github.io/meridiano/) es un globo interactivo con fichas de países, recursos y rutas comerciales. [Código del atlas](https://github.com/MartinCerda17/meridiano)
- [Mapa de dinosaurios](https://martincerda17.github.io/meridiano/#dinos) une las dos salas. Muestra dónde aparecieron los fósiles y mueve los continentes hasta la época de cada especie.

## Estructura

GitHub Pages sirve `docs` en la rama principal. La portada se edita en `index.html`, `museo.css` y `museo.js` sin compilación. Las salas son sitios independientes. Para la vista local sin servidor, coloca la sala de dinosaurios en la carpeta hermana `Mesozoico`. El atlas se abre en línea para cargar las series históricas de comercio.

## Créditos

Las imágenes son capturas de los modelos 3D de las salas. La Tierra del mapa de dinosaurios corresponde a hace 150 millones de años y usa el modelo de placas MERDITH2021. Los animales que caminan sobre ella vienen de `docs/dinos` y no están a escala. La vista del planeta utiliza NASA Blue Marble y un mapa de relieve del [ejemplo de three-globe](https://github.com/vasturiano/three-globe/tree/master/example/img) de Vasco Asturiano. Consulta las [fuentes del atlas](https://github.com/MartinCerda17/meridiano/blob/main/FUENTES.md). La portada utiliza Fraunces y DM Sans. Los avisos de licencia correspondientes se incluyen en [LICENCIAS.txt](docs/LICENCIAS.txt).
