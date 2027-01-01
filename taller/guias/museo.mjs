// El registro de las salas: lo que la documentación necesita saber de cada una. Una sala nueva empieza aquí: npm run guias -- nueva
//   carpeta    al lado de esta · nombre · color: [tinta, fondo] en papel
//   abre       con qué se abre para mirarla · G: dónde está su guía · listo: cuándo ya se puede usar
//   secciones  sus botones de arriba: si aparece uno nuevo, la Guía debe contarlo
//   cuenta     cifras que solo se saben con la sala abierta; las demás salen de sus datos, en cifras.mjs
export const MUSEO = {
  museo: { carpeta: 'MuseoDeMundos', nombre: 'Portada', color: ['#7d5a12', '#f7eedb'], abre: '?nivel=0', G: 'museo.G', listo: 'museo.G' },
  meridiano: { carpeta: 'Meridiano', nombre: 'Meridiano', color: ['#1c5fae', '#e7f0fa'], abre: '#pruebas', G: 'qa.guide', listo: 'qa.guide && qa.G.state()', secciones: '#top nav button', cuenta: '({ recursos: Object.keys(qa.R).length })' },
  mesozoico: { carpeta: 'Mesozoico', nombre: 'Mesozoico', color: ['#9a5212', '#faeee0'], abre: '?nivel=0', G: 'meso.G', listo: 'meso.M && meso.M.listo', secciones: '#header nav button',
    cuenta: `(async () => { const crias = new Set(), z = (n) => new Promise((r) => setTimeout(r, n)); for (const e of ['triasico', 'jurasico', 'cretacico-temprano', 'cretacico']) { location.hash = '#' + e; await z(300); for (let i = 0; i < 80 && !(meso.M.listo && document.getElementById('viaje').hidden); i++) await z(150); await z(300); for (const m of meso.V.mundo.M) if (m.ind.some((q) => q.k < 0.7)) crias.add(m.d.id) } return { crias: crias.size } })()` },
  botanica: { carpeta: 'Botanica', nombre: 'Botánica', color: ['#a82e50', '#fbe9ee'], abre: '?nivel=0', G: 'jardin.G', listo: 'jardin.P && jardin.P.listo', secciones: '#cabeza nav button',
    cuenta: '({ laminas: jardin.plantas.reduce((s, p) => s + jardin.laminas(p).length, 0) })' },
  espacio: { carpeta: 'Espacio', nombre: 'Espacio', color: ['#5b46b4', '#eeebfa'], abre: '?nivel=0', G: 'espacio.G', listo: 'espacio.listo', secciones: '#nav button',
    cuenta: `(async () => { espacio.actua('abre:mundos'); await new Promise((r) => setTimeout(r, 900)); const n = new Set([...document.querySelectorAll('#resultados [data-ir^="foco:"]')].map((b) => b.dataset.ir)).size; return { mundos: n } })()` },
}
export const IDS = Object.keys(MUSEO)
