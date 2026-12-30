import { AmbientLight, BackSide, BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight, Group, LinearMipmapLinearFilter, Mesh, MeshStandardMaterial, OrthographicCamera, PlaneGeometry, RepeatWrapping, SRGBColorSpace, Scene, ShaderMaterial, SphereGeometry, Texture, TorusGeometry, Vector3, WebGLRenderTarget } from 'three'
import { BRILLA, cristal, nevada, peana } from './esfera.js'
const { PI, sin, cos, sqrt, max, min, acos, exp, abs } = Math, RAD = PI / 180
export const punto = (la, lo, r = 1) => new Vector3(r * cos(la * RAD) * sin(lo * RAD), r * sin(la * RAD), r * cos(la * RAD) * cos(lo * RAD))
// Ciudades grandes: [latitud, longitud, tamaño]. Son las luces de noche.
const CIUDADES = [19.4, -99.1, 10, 20.7, -103.3, 5, 25.7, -100.3, 5, 40.7, -74, 10, 34, -118.2, 9, 41.9, -87.6, 7, 29.8, -95.4, 6, 32.8, -96.8, 6, 33.7, -84.4, 5, 25.8, -80.2, 5, 43.7, -79.4, 6, 45.5, -73.6, 4, 37.8, -122.4, 6, 47.6, -122.3, 4, 49.3, -123.1, 3, 39.7, -105, 4, 33.4, -112.1, 4, 42.4, -71.1, 5, 38.9, -77, 5, 14.6, -90.5, 3, 9.9, -84.1, 2, 9, -79.5, 2, 23.1, -82.4, 3, 18.5, -69.9, 3, 4.7, -74.1, 6, 6.2, -75.6, 3, 10.5, -66.9, 4, -0.2, -78.5, 3, -2.2, -79.9, 3, -12, -77, 6, -16.5, -68.1, 2, -23.6, -46.6, 10, -22.9, -43.2, 8, -19.9, -43.9, 4, -15.8, -47.9, 4, -12.9, -38.5, 3, -8, -34.9, 3, -3.7, -38.5, 3, -30, -51.2, 3, -34.6, -58.4, 8, -34.9, -56.2, 2, -33.4, -70.7, 5, -31.4, -64.2, 2, 51.5, -0.1, 8, 53.5, -2.2, 4, 48.9, 2.4, 8, 45.8, 4.8, 3, 43.3, 5.4, 3, 40.4, -3.7, 6, 41.4, 2.2, 5, 38.7, -9.1, 3, 52.4, 4.9, 5, 50.9, 4.4, 4, 51.2, 6.8, 6, 52.5, 13.4, 5, 48.1, 11.6, 4, 53.6, 10, 3, 45.5, 9.2, 5, 41.9, 12.5, 5, 40.9, 14.3, 4, 48.2, 16.4, 4, 47.5, 19, 3, 50.1, 14.4, 3, 52.2, 21, 4, 59.3, 18.1, 3, 59.9, 10.8, 2, 55.7, 12.6, 3, 60.2, 24.9, 2, 59.9, 30.3, 5, 55.8, 37.6, 9, 56.3, 44, 2, 56.8, 60.6, 3, 55, 82.9, 3, 50.5, 30.5, 4, 44.4, 26.1, 3, 38, 23.7, 4, 41, 29, 8, 39.9, 32.9, 4, 30, 31.2, 9, 31.2, 29.9, 4, 36.8, 3.1, 3, 33.6, -7.6, 4, 36.8, 10.2, 2, 14.7, -17.4, 3, 5.6, -0.2, 3, 6.5, 3.4, 8, 9.1, 7.4, 3, 12, 8.5, 3, -4.3, 15.3, 5, -8.8, 13.2, 4, 9, 38.7, 4, -1.3, 36.8, 4, -6.8, 39.3, 3, -26.2, 28, 6, -33.9, 18.4, 4, -29.9, 31, 3, 15.6, 32.5, 3, 24.7, 46.7, 5, 21.5, 39.2, 4, 25.2, 55.3, 5, 33.3, 44.4, 5, 35.7, 51.4, 7, 32.1, 34.8, 3, 33.9, 35.5, 2, 41.3, 69.3, 3, 43.2, 76.9, 2, 34.5, 69.2, 3, 31.5, 74.3, 6, 24.9, 67, 8, 28.6, 77.2, 10, 19.1, 72.9, 10, 22.6, 88.4, 8, 13.1, 80.3, 6, 13, 77.6, 6, 17.4, 78.5, 6, 23, 72.6, 5, 23.8, 90.4, 8, 6.9, 79.9, 2, 16.8, 96.2, 3, 13.8, 100.5, 7, 10.8, 106.7, 6, 21, 105.9, 5, 3.1, 101.7, 5, 1.3, 103.8, 6, -6.2, 106.8, 10, -7.3, 112.7, 4, 14.6, 121, 9, 25, 121.5, 5, 22.3, 114.2, 8, 23.1, 113.3, 9, 31.2, 121.5, 10, 30.3, 120.2, 5, 32.1, 118.8, 5, 39.9, 116.4, 10, 39.1, 117.2, 6, 30.6, 114.3, 6, 29.6, 106.6, 6, 30.7, 104.1, 6, 34.3, 108.9, 5, 41.8, 123.4, 5, 45.8, 126.5, 4, 36.1, 120.4, 5, 43.8, 87.6, 2, 37.6, 127, 9, 35.2, 129.1, 4, 39, 125.8, 2, 35.7, 139.7, 11, 34.7, 135.5, 8, 35.2, 136.9, 6, 33.6, 130.4, 4, 43.1, 141.3, 3, 43.1, 131.9, 2, -33.9, 151.2, 5, -37.8, 145, 5, -27.5, 153, 3, -32, 115.9, 3, -34.9, 138.6, 2, -36.8, 174.8, 2, 21.3, -157.9, 1]
// Rutas de barcos y aviones que de verdad cruzan esos mares.
const RUTAS = [[19.2, -96.1, 51.9, 4.5], [19.1, -104.3, 34, -118.2], [-24, -46.3, 31.2, 121.5], [26.5, 50.2, 1.3, 103.8], [31.2, 121.5, 34, -118.2], [1.3, 103.8, 51.9, 4.5], [-23.6, -70.4, 31.2, 121.5], [40.7, -74, 51.5, -0.1], [-33.9, 151.2, 35.7, 139.7], [6.5, 3.4, 41.4, 2.2], [-34.6, -58.4, 19.2, -96.1], [19.4, -99.1, 40.4, -3.7]]
function luces() {
  const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'
  let n = 7; const r = () => ((n = (n * 16807) % 2147483647) / 2147483647), mancha = (la, lo, k, a) => { const x = ((lo + 180) / 360) * W, y = ((90 - la) / 180) * H, e = 1 / max(0.3, cos(la * RAD)); g.save(); g.translate(x, y); g.scale(e, 1); const G = g.createRadialGradient(0, 0, 0, 0, 0, k); G.addColorStop(0, `rgba(255,236,205,${a})`); G.addColorStop(0.35, `rgba(255,196,120,${a * 0.42})`); G.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = G; g.fillRect(-k, -k, k * 2, k * 2); g.restore() }
  for (let i = 0; i < CIUDADES.length; i += 3) { const [la, lo, k] = CIUDADES.slice(i, i + 3); mancha(la, lo, 1.5 + k * 0.42, 0.95); for (let j = 0; j < k * 5; j++) { const a = r() * PI * 2, d = (0.5 + k * 0.42) * r() ** 0.7 * 1.5; mancha(la + sin(a) * d, lo + cos(a) * d, 0.7 + r() * 0.7, 0.16 + 0.4 * r()) } }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.wrapS = RepeatWrapping; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 4; return t
}
const carga = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })
function imagen(im, color) { const t = new Texture(im); if (color) t.colorSpace = SRGBColorSpace; t.wrapS = RepeatWrapping; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t }
// Las nubes se calculan una sola vez, en un mapa del mundo; después solo se desplazan.
const NUBES = `varying vec2 v;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float f3(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.07+1.7;a*=.5;}return s;}
vec3 pt(float la,float lo){la*=.0174533;lo*=.0174533;return vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo));}
// Ciclones: el aire gira alrededor de un centro, al revés en cada hemisferio.
vec3 gira(vec3 p,vec3 c,float a){float s=sin(a),k=cos(a);return p*k+cross(c,p)*s+c*dot(c,p)*(1.-k);}
void main(){vec3 p=pt((v.y-.5)*180.,(v.x-.5)*360.);float l=abs(v.y-.5)*180.,ex=0.;
 vec3 q=p;for(int i=0;i<8;i++){vec4 c=i==0?vec4(21.,-54.,.11,-1.):i==1?vec4(55.,-29.,.17,-1.):i==2?vec4(-47.,-18.,.22,1.):i==3?vec4(17.,133.,.12,-1.):i==4?vec4(49.,-168.,.24,-1.):i==5?vec4(-50.,78.,.24,1.):i==6?vec4(-44.,-122.,.22,1.):vec4(-16.,72.,.10,1.);
  vec3 o=pt(c.x,c.y);float d=distance(p,o)/c.z;q=gira(q,o,c.w*3.4*exp(-d*d*.8));ex+=(.16*exp(-d*d*.9)-.30*exp(-d*d*90.))*step(d,4.);}
 float cov=.43+.10*exp(-pow((l-5.)/6.,2.))-.13*exp(-pow((l-24.)/10.,2.))+.11*exp(-pow((l-56.)/13.,2.));
 vec3 w=vec3(f3(q*2.2+1.7),f3(q*2.2+9.2),f3(q*2.2+17.3))-.5;vec3 r=q*vec3(3.4,5.2,3.4)+w*2.1;
 float g=f3(r),d=f3(r*3.1+w*4.),e=f3(q*34.+w*9.+d*2.),h=f3(q*96.+e*2.);
 float c=g*.52+d*.27+e*.17+h*.09+ex,a=smoothstep(1.-cov-.02,1.-cov+.23,c);a*=mix(.62,1.,smoothstep(.36,.62,e*.6+h*.4+a*.2));
 gl_FragColor=vec4(vec3(a),1.);}`
function nubes(R, W) {
  const t = new WebGLRenderTarget(W, W / 2, { depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, wrapS: RepeatWrapping, anisotropy: 8 }), S = new Scene(), q = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: NUBES }))
  q.frustumCulled = false; S.add(q); R.setRenderTarget(t); R.render(S, new OrthographicCamera(-1, 1, 1, -1, 0, 1)); R.setRenderTarget(null); q.geometry.dispose(); q.material.dispose(); return t.texture
}

export async function tierra(R, fotos, { nubesPx = 2048 } = {}) {
  const [a, b] = await Promise.all([carga(fotos.tierra), carga(fotos.relieve)]), S = new Scene(), RA = 1, r = 0.745, mundo = new Group(), eje = new Group()
  S.add(new AmbientLight('#8fb0d8', 0.5)); const sol = new DirectionalLight('#fff1dc', 4.2); sol.position.set(-2.2, 2.6, 2.6); S.add(sol)
  const u = { dia: { value: imagen(a, true) }, rel: { value: imagen(b) }, luz: { value: luces() }, nub: { value: nubes(R, nubesPx) }, sol: { value: new Vector3() }, noche: { value: 0 }, t: { value: 0 }, sale: { value: 0 }, giroN: { value: 0 } }
  const m = new ShaderMaterial({ uniforms: u,
    vertexShader: 'varying vec3 vL,vW,vV;varying vec2 vU;void main(){vL=normalize(position);vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=normalize(mat3(modelMatrix)*vL);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec3 vL,vW,vV;varying vec2 vU;uniform sampler2D dia,rel,luz,nub;uniform vec3 sol;uniform float noche,t,sale;
void main(){vec3 n=normalize(vW),v=normalize(vV);vec3 c=texture2D(dia,vU).rgb;float mar=smoothstep(1.12,1.45,c.b/(max(c.r,c.g)+.0015));
 // Relieve: la luz raspa las montañas.
 vec2 px=vec2(1./1024.,1./512.);float h=texture2D(rel,vU).r,hx=texture2D(rel,vU+vec2(px.x,0.)).r-h,hy=texture2D(rel,vU+vec2(0.,px.y)).r-h;
 vec3 e=normalize(cross(vec3(0.,1.,0.),n)+1e-4),o=cross(n,e);vec3 nr=normalize(n-(e*hx+o*hy)*4.2*(1.-mar));
 vec2 un=vU+vec2(t*.00045,0.);float nu=texture2D(nub,un).r;vec3 ts=normalize(sol-n*dot(sol,n)+1e-4);vec2 os=vec2(dot(ts,e)/max(.25,length(vL.xz)),dot(ts,o)*2.)*.0042;float so=texture2D(nub,un+os).r;
 float l=dot(n,sol),lr=dot(nr,sol),d=smoothstep(-.10,.22,l);c=mix(c*1.26,vec3(dot(c,vec3(.3,.6,.1))),-.02);c=mix(c,vec3(.008,.034,.084)+texture2D(dia,vU,2.5).rgb*.40,mar);
 vec3 alb=c;c=alb*(vec3(1.,.95,.87)*max(lr,0.)*3.3+vec3(.30,.44,.66)*.62);c*=1.-.42*so*d;
 vec3 hh=normalize(sol+v);c+=vec3(1.,.90,.74)*(pow(max(dot(n,hh),0.),420.)*.30+pow(max(dot(n,hh),0.),70.)*.045)*mar*(1.-nu)*d+vec3(.9,.8,.6)*pow(max(dot(n,hh),0.),7.)*mar*.030*d;
 float rn=clamp(1.+(nu-so)*1.5,.55,1.35);c=mix(c,vec3(.97,.98,1.)*(max(l,0.)*2.9*rn+.34),nu*.94);c*=mix(vec3(.13,.16,.23),vec3(1.),d)*mix(1.,.62,noche*(1.-d));
 vec3 lu=texture2D(luz,vU).rgb;c+=lu*lu*vec3(1.,.80,.52)*(1.-d)*10.*(1.-nu*.7);
 float f=pow(1.-max(dot(n,v),0.),2.6);c+=vec3(.16,.42,1.)*f*mix(.12,1.25,d);gl_FragColor=vec4(c*sale,1.);}` })
  const globo = new Mesh(new SphereGeometry(r, 128, 96).rotateY(-PI / 2), m)
  const aire = new Mesh(new SphereGeometry(r * 1.075, 96, 64), new ShaderMaterial({ side: BackSide, transparent: true, depthWrite: false, ...BRILLA, uniforms: u,
    vertexShader: 'varying vec3 vW,vV;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'varying vec3 vW,vV;uniform vec3 sol;uniform float sale;void main(){float k=max(0.,-dot(normalize(vW),normalize(vV)));float a=pow(smoothstep(0.,.37,k),2.4);float d=smoothstep(-.35,.45,dot(normalize(vW),sol));gl_FragColor=vec4(mix(vec3(.10,.22,.62),vec3(.24,.56,1.),d)*a*mix(.16,1.1,d)*sale,1.);}' }))
  // Rutas: una estela de luz que recorre cada arco despacio.
  const P = [], K = [], D = [], I = []; let base = 0
  RUTAS.forEach(([a1, o1, a2, o2], i) => {
    const p = punto(a1, o1), q = punto(a2, o2), an = acos(max(-1, min(1, p.dot(q)))), N = 56, c = new Vector3(), c2 = new Vector3(), tg = new Vector3()
    const en = (k, o) => { const s = sin(an), x = sin((1 - k) * an) / s, y = sin(k * an) / s; return o.copy(p).multiplyScalar(x).addScaledVector(q, y).normalize().multiplyScalar(r * (1.004 + 0.075 * sin(PI * k) * min(1, an * 0.9))) }
    for (let j = 0; j <= N; j++) { const k = j / N; en(k, c); en(min(1, k + 0.01), c2); tg.copy(c2).sub(en(max(0, k - 0.01), new Vector3())).normalize(); for (const l of [-1, 1]) { P.push(c.x, c.y, c.z); K.push(tg.x, tg.y, tg.z); D.push(k, l, i * 0.377, an) } if (j < N) { const v = base + j * 2; I.push(v, v + 1, v + 2, v + 2, v + 1, v + 3) } }
    base += (N + 1) * 2
  })
  const gr = new BufferGeometry(); gr.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); gr.setAttribute('lado', new BufferAttribute(new Float32Array(K), 3)); gr.setAttribute('dato', new BufferAttribute(new Float32Array(D), 4)); gr.setIndex(I)
  const rutas = new Mesh(gr, new ShaderMaterial({ side: 2, transparent: true, depthWrite: false, ...BRILLA, uniforms: u,
    vertexShader: 'attribute vec3 lado;attribute vec4 dato;varying vec4 vD;varying float vF;void main(){vD=dato;vec4 w=modelMatrix*vec4(position,1.);vec3 z=normalize(cross(normalize(mat3(modelMatrix)*lado),normalize(w.xyz-cameraPosition)));w.xyz+=z*dato.y*.0040;vF=smoothstep(-.02,.22,dot(normalize(mat3(modelMatrix)*position),normalize(cameraPosition)));gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'varying vec4 vD;varying float vF;uniform float t,sale,noche;void main(){float v=.075/max(.5,vD.w),k=fract(vD.x-t*v-vD.z),c=pow(k,9.),o=1.-vD.y*vD.y;float b=(.055+c*1.25)*o*o;b*=smoothstep(0.,.03,vD.x)*smoothstep(1.,.97,vD.x);gl_FragColor=vec4(mix(vec3(1.,.66,.26),vec3(1.,.84,.50),c)*b*vF*sale*mix(.55,1.25,noche),1.);}' }))
  rutas.frustumCulled = false; mundo.add(globo, rutas); eje.add(mundo); eje.rotation.z = -23.4 * RAD
  // Soporte de latón: el meridiano que le da nombre a la sala.
  const laton = new MeshStandardMaterial({ color: '#d7ac60', roughness: 0.24, metalness: 1 }), aro = new Mesh(new TorusGeometry(r * 1.115, 0.0125, 14, 200), laton), aro2 = new Mesh(new TorusGeometry(r * 1.115, 0.0195, 6, 200), laton); aro2.scale.z = 0.35
  const polo = (s) => { const c = new Mesh(new CylinderGeometry(0.011, 0.011, r * 0.13, 12), laton); c.position.y = s * r * 1.055; const p = new Mesh(new SphereGeometry(0.021, 20, 14), laton); p.position.y = s * r * 1.142; eje.add(c, p) }; polo(1); polo(-1)
  eje.add(aro, aro2); const pie = new Mesh(new CylinderGeometry(0.02, 0.034, 0.05, 24), laton); pie.position.y = -r * 1.115 + 0.01; const plato = new Mesh(new CylinderGeometry(0.115, 0.15, 0.03, 64), laton); plato.position.y = -0.785
  const ped = peana(RA, { tapa: '#0d1a33' }), vid = cristal(RA, '#4f9dff', { estrellas: 1 }), nev = nevada({ R: RA, cy: 0, n: 300, colores: ['#ffd98a', '#fff3cf', '#ffc55c', '#bfe0ff'], forma: 1 }); S.add(eje, pie, plato, ped, vid, nev.o); mundo.add(aire)
  const s1 = new Vector3(-0.62, 0.46, 0.64).normalize(), s2 = new Vector3(0.80, 0.30, -0.62).normalize(), tmp = new Vector3(), tm2 = new Vector3()
  return {
    S, R: RA, cy: 0, fija: true, nev,
    antes({ dt, t, giro: g, noche, crece, r: rp, dpr, quieto }) {
      mundo.rotation.y = -g; u.t.value = quieto ? 0 : t; u.noche.value = noche; u.sale.value = crece * crece * (3 - 2 * crece)
      u.sol.value.copy(s1).lerp(s2, noche).normalize(); sol.position.copy(u.sol.value).multiplyScalar(4); sol.intensity = 4.2 - 2.4 * noche; S.environmentIntensity = 1.15 - 0.75 * noche
      vid.userData.u.noche.value = noche; vid.userData.u.rp.value = rp * dpr; vid.userData.u.t.value = u.t.value; nev.u.px.value = rp * 0.05 * dpr; nev.mueve(dt, t)
    },
    agita: (f) => nev.agita(f),
    // Un lugar de la Tierra, en coordenadas de la esfera de cristal, y qué tanto mira hacia nosotros.
    lugar(la, lo, o) { eje.updateMatrixWorld(true); return mundo.localToWorld(o.copy(punto(la, lo, r * 1.01))) },
    frente(la, lo, C) { return tmp.copy(punto(la, lo)).transformDirection(mundo.matrixWorld).dot(tm2.copy(C.position).normalize()) },
    // Latitud y longitud del punto que se toca.
    toca(rayo) {
      const o = rayo.origin, d = rayo.direction, b = o.dot(d), k = b * b - o.dot(o) + r * r; if (k < 0) return null
      const p = mundo.worldToLocal(tmp.copy(d).multiplyScalar(-b - sqrt(k)).add(o)).normalize(); return { la: Math.asin(p.y) / RAD, lo: Math.atan2(p.x, p.z) / RAD }
    },
  }
}
