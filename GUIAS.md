# Cómo se actualiza la documentación

La Guía del museo, el Cuaderno de misiones y la hoja «Guía» de cada página salen del mismo lugar. Cuando cambia una sala no se hacen otra vez: se corre un comando y se corrige lo que él diga.

```bash
npm run guias
```

Se corre en `MuseoDeMundos`, con las cinco carpetas juntas. Tarda de 1 a 90 segundos, según cuánto cambió. No publica nada ni gasta créditos.

## Qué hace solo

1. Reparte lo que comparten las salas y compila las que cambiaron.
2. Abre cada sala que cambió y lee sus controles, los pasos de su recorrido y sus secciones.
3. Cuenta otra vez: dinosaurios, plantas, sucesos, países, láminas y lo demás.
4. Repite las fotos y los dibujos para colorear solo de lo que cambió, también si cambió un modelo 3D.
5. Arma los dos PDF, corrige su peso en las cinco páginas y comprueba todo.
6. Dice qué falta revisar a mano.

Si algo falla, dice qué corregir y deja los PDF anteriores como estaban. Al correrlo otra vez, repite solo lo que faltó.

| Orden | Para qué |
| --- | --- |
| `npm run guias` | Poner todo al día |
| `npm run guias -- revisa` | Saber qué está atrasado, sin tocar nada |
| `npm run guias -- todo` | Repetir también las fotos de lo que no cambió |
| `npm run guias -- nueva oceano "Océano"` | Dejar listos los archivos de una sala nueva |

## Si cambias esto, haz esto

| Cambio | Qué haces |
| --- | --- |
| Más animales, plantas, países o sucesos | Solo el comando |
| Un modelo, un color o el diseño de una pantalla | El comando, y miras las fotos nuevas |
| Un control (ratón, dedo o teclado) | Lo cambias en `manejo`, en el `src/guia.js` de la sala, y corres el comando |
| Un botón cambió de lugar | Solo el comando: los números de la foto lo siguen |
| Un botón cambió de nombre en el código | El comando dice cuál ya no encuentra. Se corrige en `partes`, en `taller/guias/textos/<sala>.mjs` |
| Una sección nueva, o una que se quitó | El comando avisa. Corriges el renglón «Secciones» de `partes` y su explicación en `secciones`, en ese mismo archivo |
| Un paso del recorrido | `src/guia.js` de la sala, y su prueba: `npm test -- guia` |
| La respuesta de una misión | `taller/guias/misiones/<sala>.mjs`. Antes, compruébala en pantalla |
| Una esfera de la portada | `node taller/fotos.mjs botanica` (o la que sea), y luego el comando, que avisa si falta |

## Dónde está cada cosa

Todo está en `taller/guias`.

- `museo.mjs`: el registro de las salas. De ahí salen nombres, colores y orden.
- `textos/<sala>.mjs`: las hojas de cada sala en la Guía. `general.mjs`: las que son de todo el museo.
- `misiones/<sala>.mjs`: los retos y sus respuestas. `palabras.mjs`: el glosario.
- `tomas.mjs`: desde dónde se toma cada foto y cada dibujo.
- `cifras.mjs`: de dónde sale cada número.
- `guia.mjs`, `cuaderno.mjs` y `plantilla.mjs`: el diseño de las hojas.

**Las cifras** no se escriben a mano. En un texto van así: `{{mesozoico.dinos}}` da 32, `{{mesozoico.dinos|letra}}` da «treinta y dos», `|Letra` empieza con mayúscula, y antes de lo que se cuenta van `|ellas` («treinta y una plantas») o `|ellos` («treinta y un imperios»). Sin acentos ni espacios entre las llaves: `{{botanica.plantas}}`. También sirven en `src/textos.js` de la portada, menos en lo que Kate ya grabó.

**Una foto nueva** es un renglón en `tomas.mjs` y su nombre en el texto: `{ foto: ['nombre', 'qué se ve', alto] }`, con el alto en pulgadas. Si la sala tarda en mostrar algo, `antes` y `lista` lo esperan: sirven más que agregar segundos.

## Una sala nueva

Primero va la carpeta de la sala, con su `src`, junto a las demás. Después, `npm run guias -- nueva` crea sus textos, sus misiones y su recorrido, y dice qué falta. Mientras algo diga POR ESCRIBIR, los PDF no se arman. El índice, el pasaporte y el diploma le hacen lugar solos.

## Lo que necesita ojos

- Las hojas. El comando dice en qué carpeta quedaron como imagen; con `HOJAS=carpeta` escoges dónde. Ahí solo reemplaza sus propias hojas.
- Las respuestas que se comprueban en pantalla. El comando nombra las de cada sala que cambió.
- Las direcciones. Las del Cuaderno ya van impresas en papel: ninguna se quita. `npm test -- enlaces` las abre todas.
- El peso. El sitio tiene un tope de 4 MB y los dos PDF, de 1.45 MB. Queda poco: una sala nueva obliga a quitar peso antes. Lo más pesado son las fotos de la Guía y `docs/vitrina.js`.
