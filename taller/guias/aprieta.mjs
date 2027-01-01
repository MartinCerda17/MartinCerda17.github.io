// Compacta un PDF de Chrome sin cambiar lo que se ve: junta los objetos sueltos (casi todos son etiquetas para lectores de pantalla) en paquetes comprimidos y rehace el índice. PDF 1.5 o posterior.
import zlib from 'node:zlib'
// Cuántas hojas tiene un PDF que ya pasó por aquí.
export const hojas = (b) => { const t = b.toString('latin1'); let n = 0; for (const m of t.matchAll(/\/Type \/ObjStm[^>]*\/Length (\d+)>>\nstream\n/g)) { const d = m.index + m[0].length; n += (zlib.inflateSync(b.subarray(d, d + +m[1])).toString('latin1').match(/\/Type \/Page\b(?!s)/g) || []).length } return n }
const z = (b) => zlib.deflateSync(b, { level: 9 })
export function aprieta(pdf) {
  const t = pdf.toString('latin1'), xref = +t.slice(t.lastIndexOf('startxref') + 9).trim().split(/\s/)[0]
  const cab = /^xref\s+0 (\d+)\s+/.exec(t.slice(xref, xref + 60)); if (!cab) throw Error('Este PDF no trae el índice que se esperaba')
  const n = +cab[1], ini = xref + cab[0].length, donde = Array.from({ length: n }, (_, i) => { const l = t.slice(ini + i * 20, ini + i * 20 + 18); return l[17] === 'n' ? +l.slice(0, 10) : -1 })
  const cola = t.slice(t.indexOf('trailer', xref) + 7, t.lastIndexOf('startxref')).trim().replace(/^<<|>>$/g, '').replace(/\/Size \d+/, '')
  const orden = donde.map((d, i) => [d, i]).filter(([d]) => d > 0).sort((a, b) => a[0] - b[0]), partes = [Buffer.from('%PDF-1.7\n%\xe2\xe3\xcf\xd3\n', 'latin1')], indice = Array.from({ length: n }, () => [0, 0, 65535]), sueltos = []
  let largo = partes[0].length; const pon = (b) => { const d = largo; partes.push(b); largo += b.length; return d }
  orden.forEach(([d, i], k) => {
    const fin = k + 1 < orden.length ? orden[k + 1][0] : xref, crudo = t.slice(d, fin), a = crudo.indexOf('obj') + 3, s = crudo.search(/>>\s*stream\r?\n/)
    if (s < 0) { sueltos.push([i, crudo.slice(a, crudo.lastIndexOf('endobj')).trim()]); return }
    // Los dibujos que ya venían comprimidos se vuelven a comprimir solo si ganan algo; las fotos JPEG no se tocan.
    const dic = crudo.slice(a, s + 2).trim(), des = d + s + /^>>\s*stream\r?\n/.exec(crudo.slice(s))[0].length, m = /\/Length (\d+)(?! \d+ R)/.exec(dic); let datos = m ? pdf.subarray(des, des + +m[1]) : null
    if (!datos) { indice[i] = [1, pon(Buffer.from(crudo.trimEnd() + '\n', 'latin1')), 0]; return }
    if (/\/Filter \/FlateDecode/.test(dic)) { const otra = z(zlib.inflateSync(datos)); if (otra.length < datos.length) datos = otra }
    indice[i] = [1, pon(Buffer.concat([Buffer.from(`${i} 0 obj\n${dic.replace(m[0], `/Length ${datos.length}`)}\nstream\n`, 'latin1'), datos, Buffer.from('\nendstream\nendobj\n')])), 0]
  })
  for (let k = 0; k < sueltos.length; k += 200) {
    const l = sueltos.slice(k, k + 200), id = indice.length; let p = 0; const lista = l.map(([i, c], j) => { indice[i] = [2, id, j]; const s = `${i} ${p}`; p += c.length + 1; return s }).join(' ') + '\n'
    const b = z(Buffer.from(lista + l.map(([, c]) => c).join('\n') + '\n', 'latin1')); indice.push([1, pon(Buffer.concat([Buffer.from(`${id} 0 obj\n<</Type /ObjStm /N ${l.length} /First ${lista.length} /Filter /FlateDecode /Length ${b.length}>>\nstream\n`), b, Buffer.from('\nendstream\nendobj\n')])), 0])
  }
  const id = indice.length, aqui = largo; indice.push([1, aqui, 0]); const fila = Buffer.alloc(indice.length * 7); indice.forEach(([q, a, b], i) => { fila[i * 7] = q; fila.writeUInt32BE(a, i * 7 + 1); fila.writeUInt16BE(b, i * 7 + 5) }); const b = z(fila)
  pon(Buffer.concat([Buffer.from(`${id} 0 obj\n<</Type /XRef /Size ${indice.length} /W [1 4 2] ${cola.trim()} /Filter /FlateDecode /Length ${b.length}>>\nstream\n`, 'latin1'), b, Buffer.from(`\nendstream\nendobj\nstartxref\n${aqui}\n%%EOF\n`)])); return Buffer.concat(partes)
}
