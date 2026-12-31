# Museo de Mundos: guía para agentes

La portada: cuatro mundos vivos dentro de esferas de cristal. Lee primero el [estándar de desarrollo](ESTANDAR.md). Ese archivo es el original; las otras salas enlazan a él.

## Reglas que no cambian

- Trabaja en esta carpeta. No hagas copias, versiones paralelas ni respaldos.
- No hagas commit, no publiques y no gastes créditos sin permiso de quien mantiene el museo, cada vez.
- Edita `src`, nunca `docs/index.html`. Después: `npm run build`, `npm test` y mirar capturas en computadora y celular.
- Ocupa poco y gasta poco: genera con código antes que agregar archivos, carga lo pesado cuando se pida y no dibujes si nada cambia.
- Cada dato lleva una fuente que se pueda abrir. Lo imaginado se aclara en pantalla.
- Textos en español de México, de tú y con frases cortas.

## Lo propio de la portada

- Primero llega lo que se lee, con fotos de las esferas; después los mundos en 3D, y al final los dinosaurios, que se piden a Mesozoico.
- `src/textos.js` tiene todo lo que se lee. Cada pregunta manda a un lugar que existe en su sala; `pruebas/enlaces.mjs` los abre todos.
- `src/vivo` y `src/comun` son copias de Botánica, y `src/animal.js`, `src/manada.js` y `src/sonido.js`, de Mesozoico. No se editan aquí.
- Si cambia cómo se ve una esfera: `node taller/fotos.mjs` y compilar otra vez.
- `npm run voces` dice qué falta por grabar y no gasta. `node taller/voces.mjs graba --tope N sala/historia` sí gasta: pide permiso con el número de letras. Las tomas de `taller/tomas` costaron créditos y no están en git; no se borran.
- La voz es Kate en las cuatro salas. Lo que falta por grabar no muestra el botón de escuchar: son plantas de las dos salas, los dinosaurios que llegaron el 30 de diciembre de 2026 y las culturas nuevas. `npm run voces` dice cuáles y cuántas letras. Nunca cortes un `graba` a la mitad: lo pedido se cobra aunque no llegue. Si pasa, `node taller/voces.mjs rescata` lo baja gratis del historial.
- La bienvenida suena sola una vez por visita. `S.saluda(historia, sala)` la pide y `sessionStorage` la recuerda.
- Topes: 340 kB para leer, 1.5 MB con todo, 4 MB el sitio y 7 ms por cuadro.
- En la consola, `museo` da acceso a las esferas y al sonido.
