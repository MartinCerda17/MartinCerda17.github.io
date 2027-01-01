// Arma la portada: una página ligera (index.html) y, aparte, los mundos en 3D (vitrina.js) y las fotos de la Tierra (tierra.js).
import { build } from 'esbuild'
import crypto from 'node:crypto'
import fs from 'node:fs'
import { gzipSync } from 'node:zlib'
import { cuerpo } from './src/pagina.js'
import { pon } from './taller/guias/cifras.mjs'
const lee = (p) => fs.readFileSync(p, 'utf8'), huella = (b) => crypto.createHash('sha1').update(b).digest('hex').slice(0, 8), kB = (b) => Math.round(gzipSync(b).length / 1000)
// Los jardines de la portada usan una docena de plantas: las fichas de las demás, de Botánica y Mesozoico, no viajan.
const nombra = ['vergel', 'jurasico'].map((n) => lee(`src/${n}.js`)).join()
const poda = { name: 'poda', setup(b) { b.onLoad({ filter: /vivo\/(jardin|antiguas|especies)\.js$/ }, ({ path }) => {
  const s = lee(path), otras = path.endsWith('especies.js') ? nombra + lee('src/vivo/jardin.js') + lee('src/vivo/antiguas.js') : nombra
  return { contents: s.replace(/^  '?([\w-]+)'?: \{(?:.*\},?$|[\s\S]*?^  \},?$)/gm, (t, id) => new RegExp(`['.[{ ]${id}\\b`).test(otras) ? t : '') }
}) } }
const arma = async (entrada, define = {}) => (await build({ entryPoints: [entrada], bundle: true, minify: true, write: false, target: 'es2022', legalComments: 'none', define, plugins: [poda] })).outputFiles[0].text
fs.mkdirSync('docs/esferas', { recursive: true })
// Las texturas van dentro de un script: así WebGL también las acepta al abrir la página con doble clic.
const b64 = (n) => 'data:image/webp;base64,' + fs.readFileSync(`fuentes/${n}.webp`).toString('base64')
const tierra = `globalThis.TIERRA={tierra:'${b64('tierra')}',relieve:'${b64('relieve')}'}`
const vitrina = await arma('src/vitrina.js')
fs.writeFileSync('docs/tierra.js', tierra); fs.writeFileSync('docs/vitrina.js', vitrina)
const js = await arma('src/main.js', { __VITRINA__: JSON.stringify('vitrina.js?v=' + huella(vitrina)), __TIERRA__: JSON.stringify('tierra.js?v=' + huella(tierra)) })
const css = (await build({ stdin: { contents: lee('src/estilo.css') + lee('src/comun/sonido.css') + lee('src/comun/guia.css'), loader: 'css' }, minify: true, write: false, target: 'es2022' })).outputFiles[0].text
const foto = (id) => { const f = `esferas/${id}.webp`, p = 'docs/' + f; return f + (fs.existsSync(p) ? '?v=' + huella(fs.readFileSync(p)) : '') }
const tapa = (i) => { const f = ['guia', 'cuaderno'][i] + '.webp', p = 'docs/tapas/' + f; return 'tapas/' + f + (fs.existsSync(p) ? '?v=' + huella(fs.readFileSync(p)) : '') }
// Las cifras de las salas ({{espacio.sucesos}}) salen de fuentes/guias/cifras.json, que se actualiza con `npm run guias`.
const html = pon(lee('src/index.html').replace('/*CSS*/', () => css).replace('<!--CUERPO-->', () => cuerpo(foto, tapa).replace(/\n\s+/g, '\n')).replace('/*APP*/', () => js.replaceAll('</script', '<\\/script')), true)
fs.writeFileSync('docs/index.html', html)
console.log(`Portada: página ${kB(html)} kB, mundos ${kB(vitrina)} kB, Tierra ${Math.round(tierra.length / 1000)} kB`)
