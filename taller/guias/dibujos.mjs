// Dibujos para colorear y retratos con fondo blanco, hechos con los mismos dinosaurios de Mesozoico. Quedan en fuentes/guias.
//   node taller/guias/dibujos.mjs            todos
//   node taller/guias/dibujos.mjs tyrannosaurus
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'esbuild'
import puppeteer from 'puppeteer-core'
import { POSES } from './tomas.mjs'
const MESO = path.resolve('../Mesozoico'), SALE = 'fuentes/guias/', pide = process.argv.slice(2)
const codigo = `
import * as T from 'three'
import { animal } from ${JSON.stringify(MESO + '/src/animal.js')}
globalThis.MESO_RAIZ = ${JSON.stringify(pathToFileURL(MESO + '/docs/modelos/').href)}
const W = 2000, H = 1300, R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true }); R.setSize(W, H); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; document.body.append(R.domElement)
globalThis.retrata = async (id, { az, el, cerca }) => {
  const a = await animal(id), E = new T.Scene(), o = a.raiz ?? a.grupo ?? a.group ?? a; E.add(o); globalThis.A = a
  E.add(new T.HemisphereLight('#eaf2ff', '#8d7a60', 2.1)); const s = new T.DirectionalLight('#fff3de', 3.4); s.position.set(3, 6, 5); E.add(s); const r = new T.DirectionalLight('#cfe0ff', 1.2); r.position.set(-5, 3, -4); E.add(r)
  a.mueve?.(0.016); o.updateMatrixWorld(true)
  const C = new T.PerspectiveCamera(22, W / H, 0.1, 400), B = new T.Box3(), v = new T.Vector3()
  o.traverse((m) => { if (m.isSkinnedMesh) { const P = m.geometry.attributes.position; for (let i = 0; i < P.count; i += 7) { m.getVertexPosition(i, v); B.expandByPoint(v.applyMatrix4(m.matrixWorld)) } } })
  const c = B.getCenter(new T.Vector3()), d = B.getSize(new T.Vector3()).length() / 2 / Math.tan(11 * Math.PI / 180) * (cerca || 0.62); C.position.set(c.x + Math.sin(az) * Math.cos(el) * d, c.y + Math.sin(el) * d, c.z + Math.cos(az) * Math.cos(el) * d); C.lookAt(c)
  R.setClearColor('#ffffff', 1); R.render(E, C); R.render(E, C); const color = R.domElement.toDataURL('image/png')
  // Contorno: donde la superficie cambia de rumbo o de distancia se pinta una línea.
  const guarda = []; o.traverse((m) => { if (m.isMesh) { guarda.push([m, m.material]); m.material = new T.MeshNormalMaterial({ side: T.DoubleSide }) } })
  R.toneMapping = T.NoToneMapping; R.setClearColor('#000000', 1); const g = new T.WebGLRenderTarget(W, H, { samples: 4 }), lee = () => { const b = new Uint8Array(W * H * 4); R.setRenderTarget(g); R.render(E, C); R.readRenderTargetPixels(g, 0, 0, W, H, b); R.setRenderTarget(null); return b }
  const n = lee(); C.near = Math.max(0.1, d - 12); C.far = d + 12; C.updateProjectionMatrix(); for (const [m] of guarda) m.material = new T.MeshDepthMaterial({ side: T.DoubleSide }); const z = lee()
  return { color, n: btoa(Array.from({ length: Math.ceil(n.length / 8192) }, (_, i) => String.fromCharCode(...n.subarray(i * 8192, (i + 1) * 8192))).join('')), z: btoa(Array.from({ length: Math.ceil(z.length / 8192) }, (_, i) => String.fromCharCode(...z.subarray(i * 8192, (i + 1) * 8192))).join('')), W, H }
}
globalThis.listo = 1`
const js = (await build({ stdin: { contents: codigo, resolveDir: MESO + '/src', loader: 'js' }, bundle: true, format: 'iife', write: false, target: 'es2022', nodePaths: [MESO + '/node_modules'] })).outputFiles[0].text
const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'dibujos-')), pag = path.join(tmp, 'a.html'); fs.writeFileSync(pag, `<!doctype html><meta charset="utf-8"><body><script>${js.replaceAll('</script', '<\\/script')}</script>`)
const chrome = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-first-run', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--mute-audio'] })
try {
  fs.mkdirSync(SALE, { recursive: true }); const p = await chrome.newPage(); p.on('pageerror', (e) => console.log('error', e.message.slice(0, 300))); await p.goto(pathToFileURL(pag).href); await p.waitForFunction(() => globalThis.listo, { timeout: 20000 })
  for (const [id, pose] of Object.entries(POSES)) {
    if (pide.length && !pide.includes(id)) continue
    try {
    const r = await Promise.race([p.evaluate((id, q) => retrata(id, q), id, pose), new Promise((_, mal) => setTimeout(() => mal(new Error('su modelo no cargó en 30 segundos')), 30000))]), { W, H } = r, n = Buffer.from(r.n, 'base64'), z = Buffer.from(r.z, 'base64')
    const L = new Float32Array(W * H), k = (x, y) => (y * W + x) * 4
    for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) { let a = 0, b = 0, f = 0; for (const [i, j] of [[2, 0], [0, 2], [1, 1], [1, -1]]) { const p1 = k(x + i, y + j), p2 = k(x - i, y - j); a = Math.max(a, Math.hypot(n[p1] - n[p2], n[p1 + 1] - n[p2 + 1], n[p1 + 2] - n[p2 + 2]) / 255); b = Math.max(b, Math.abs(z[p1] - z[p2]) / 255); if (!n[p1 + 2] !== !n[p2 + 2]) f = 1 } L[(H - 1 - y) * W + x] = Math.min(1, Math.max(f, (a - 0.24) * 3, (b - 0.012) * 26)) }
    // Recortados a lo que ocupan, en JPEG: es lo que un PDF guarda sin inflarse.
    const jpg = await p.evaluate(async (color, gris, W, H) => {
      const b = Uint8Array.from(atob(gris), (c) => c.charCodeAt(0)); let x0 = W, x1 = 0, y0 = H, y1 = 0; b.forEach((v, i) => { if (v < 120) { const x = i % W, y = (i / W) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) } })
      const m = 14, w = x1 - x0 + m * 2, h = y1 - y0 + m * 2, l = document.createElement('canvas'); l.width = W; l.height = H; const D = new ImageData(W, H); b.forEach((v, i) => { D.data.set([v, v, v, 255], i * 4) }); l.getContext('2d').putImageData(D, 0, 0)
      const im = new Image(); im.src = color; await im.decode(); const saca = (de, an, q) => { const c = document.createElement('canvas'); c.width = an; c.height = Math.round((an * h) / w); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high'; g.drawImage(de, x0 - m, y0 - m, w, h, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', q).split(',')[1] }
      return [saca(im, 900, 0.72), saca(l, 1300, 0.45)]
    }, r.color, Buffer.from(Uint8Array.from(L, (v) => 255 - Math.max(0, v) * 235)).toString('base64'), W, H)
    ;[id, id + '-linea'].forEach((n, i) => { fs.writeFileSync(`${SALE}${n}.jpg`, Buffer.from(jpg[i], 'base64')); console.log(n, Math.round(jpg[i].length * 0.75 / 1000), 'kB') })
    } catch (e) { process.exitCode = 1; console.log(`Error: ${id}: ${e.message}`) }
  }
} catch (e) { console.log(`Error: ${e.message}`); process.exitCode = 1 } finally { await Promise.race([chrome.close(), new Promise((r) => setTimeout(r, 1500))]); chrome.process()?.kill('SIGKILL'); fs.rmSync(tmp, { recursive: true }) }
process.exit()
