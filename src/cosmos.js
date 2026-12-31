import { AmbientLight, BackSide, BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, Color, CustomBlending, CylinderGeometry, DataTexture, DirectionalLight, Group, LatheGeometry, LinearFilter, LinearMipmapLinearFilter, LineSegments, Matrix4, Mesh, MeshStandardMaterial, OneFactor, OneMinusSrcAlphaFactor, OrthographicCamera, PlaneGeometry, Points, Quaternion, RepeatWrapping, RingGeometry, SRGBColorSpace, Scene, ShaderMaterial, SphereGeometry, Texture, Vector2, Vector3, Vector4, WebGLRenderTarget } from 'three'
import { BRILLA, cristal, nevada, peana } from './esfera.js'
import { semilla } from './vivo/base.js'
const { PI, sin, cos, sqrt, max, min, log, tan, exp, abs, hypot, atan2 } = Math, RAD = PI / 180, TAU = PI * 2
// El espacio dentro de una esfera: la Vía Láctea en medio y, alrededor, algunos de nuestros vecinos.
// Es un dibujo: nada está a su tamaño ni en su lugar. La forma de la galaxia sí sigue los mapas de M. Reid y colegas
// (2019, ApJ 885:131), y los colores y rasgos de los planetas son los de la sala Espacio.
// La cámara no se mueve: gira lo de adentro sobre un eje inclinado, y así la espiral siempre queda a la vista.
const EJE = [27 * RAD, 13 * RAD], GAL = 0.66, SOL_G = [-0.534, 0] // el Sol, en radios de la galaxia
// a: distancia al centro · h: altura · ladea: qué tanto sube y baja · fase y vel: dónde empieza y qué tan rápido va
// Los cuatro planetas dan la vuelta al mismo paso y solo se mecen un poco, así ninguno alcanza a otro. El cometa va al revés, por arriba de todos.
const PASO = 0.017, MECE = 0.13
const VAN = {
  saturno: { r: 0.098, a: 0.665, h: -0.035, ladea: 0.05, fase: -0.62, vel: PASO, gira: 0.09, cara: 0, eje: [0.42, 0.40], anillo: [1.11, 2.328] },
  jupiter: { r: 0.112, a: 0.74, h: 0.13, ladea: 0.16, fase: 2.35, vel: PASO, gira: 0.10, cara: -1, eje: [0.16, -0.05] },
  tierra: { r: 0.066, a: 0.74, h: 0.02, ladea: -0.08, fase: 0.82, vel: PASO, gira: 0.05, cara: 0.05, eje: [0.30, 0.41] },
  marte: { r: 0.044, a: 0.72, h: 0.05, ladea: 0.10, fase: -1.75, vel: PASO, gira: 0.07, cara: -1.9, eje: [0.2, 0.44] },
  halley: { r: 0.012, a: 0.62, h: 0.405, ladea: 0.18, fase: -2.75, vel: -0.02 },
  voyager: { r: 0.085, a: 0.30, h: 0.56, ladea: 0.05, fase: 1.7, vel: 0.011 },
}
const PLANETAS = ['saturno', 'jupiter', 'tierra', 'marte']

// ---------- mapas que se calculan una sola vez ----------
const RUIDO = `
uvec3 rev(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
float h13(ivec3 p){uvec3 v=uvec3(p+ivec3(9000));uint n=v.x*1597334677u^v.y*3812015801u^v.z*2798796415u;n=(n^(n>>15u))*2246822519u;n=(n^(n>>13u))*3266489917u;return float(n^(n>>16u))*(1./4294967295.);}
float rd(vec3 x){ivec3 i=ivec3(floor(x));vec3 f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h13(i),h13(i+ivec3(1,0,0)),f.x),mix(h13(i+ivec3(0,1,0)),h13(i+ivec3(1,1,0)),f.x),f.y),mix(mix(h13(i+ivec3(0,0,1)),h13(i+ivec3(1,0,1)),f.x),mix(h13(i+ivec3(0,1,1)),h13(i+ivec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p,int n){float s=0.,a=.5;for(int i=0;i<n;i++){s+=a*rd(p);p=p*2.03+vec3(17.3,9.1,4.7);a*=.5;}return s;}
float cresta(vec3 p,int n){float s=0.,a=.5;for(int i=0;i<n;i++){float r=1.-abs(rd(p)*2.-1.);s+=a*r*r;p=p*2.07+vec3(3.1,11.7,7.3);a*=.5;}return s;}
`
// La galaxia vista desde arriba: en el color, la luz; en la transparencia, el polvo. Es el pincel de la sala Espacio sin estrellas sueltas.
const DISCO = `varying vec2 v;${RUIDO}
float brazo(float r,float t,vec4 z,float an,out float lado){float fi=3.14159265-(z.y-log(max(r,.2)/z.x)/tan(z.z*.0174533)*57.29578)*.0174533;float d=mod(t-fi+3.14159265,6.2831853)-3.14159265;lado=d*r*sin(z.z*.0174533);return exp(-lado*lado/(an*an));}
void main(){vec2 q=(v*2.-1.)*16.5;float r=length(q);float n=fb(vec3(q*.55,1.3),5)-.48;vec2 w=q+vec2(fb(vec3(q*.55,3.),4)-.48,fb(vec3(q*.55,9.),4)-.48)*1.5;float rw=length(w),tw=atan(w.y,w.x);
 float g=fb(vec3(w*1.5,5.),5)-.48,h=fb(vec3(w*5.,7.),4)-.48,hi=cresta(vec3(w*1.1+n,2.),5);
 float B=0.,P=0.,K=0.;for(int i=0;i<6;i++){vec4 z=i==0?vec4(4.46,18.,13.,.70):i==1?vec4(4.91,23.,13.2,1.15):i==2?vec4(6.04,24.,12.6,.85):i==3?vec4(8.87,40.,10.6,1.1):i==4?vec4(12.24,18.,9.4,.62):vec4(8.26,9.,11.4,.42);
  float l,an=.42+rw*.045,b=brazo(rw,tw,z,an,l);if(i==5)b*=smoothstep(1.2,.5,abs(mod(tw-3.+3.14159,6.28318)-3.14159));B+=b*z.w;
  P=max(P,exp(-pow((l+an*.75)/(an*.42),2.))*z.w*.9);K+=exp(-pow((l+an*.15)/(an*.5),2.))*z.w;}
 float fin=smoothstep(15.6,10.5,rw),en=smoothstep(2.6,4.2,rw)*fin;B*=en;P*=en;K*=en;
 // La barra, girada 28 grados respecto a la línea que nos une con el centro.
 float A=3.14159265-.4887;vec2 c=vec2(q.x*cos(A)+q.y*sin(A),-q.x*sin(A)+q.y*cos(A));float ba=exp(-pow(abs(c.x)/3.6,2.6)-pow(abs(c.y)/.95,1.6)),nu=exp(-length(c*vec2(.62,1.))/.62),vi=exp(-r/3.3)*fin;
 vec3 vieja=vec3(1.,.64,.31),joven=vec3(.33,.56,1.),col=vieja*(ba*.44+nu*1.25+vi*.46)*(1.+g*.5);col+=mix(vieja,joven,smoothstep(2.2,6.8,r))*B*(.26+max(g+.12,0.)*1.6+h*.45)*(.75+.5*n);
 col+=joven*fin*exp(-r/6.5)*.055*(1.+g);
 col+=vec3(.62,.80,1.)*smoothstep(.16,.42,g*.6+h*.9)*K*.55;col+=vec3(1.,.20,.38)*smoothstep(.18,.32,h*.75+fb(vec3(w*2.6,31.),3)-.46)*K*.80;
 float po=clamp(P*smoothstep(.30,.78,hi*.75+g*1.3+.16)*1.1+smoothstep(.50,.80,hi+g*.7)*.34*fin*smoothstep(1.,4.,r),0.,1.);
 po=max(po,exp(-pow((abs(c.y)-.42-abs(c.x)*.05)/.16,2.))*exp(-pow(c.x/3.2,4.))*step(0.,c.x*c.y)*smoothstep(.2,.6,hi+.1)*.75);
 col*=mix(vec3(1.),vec3(.22,.12,.07),po*.88);float al=smoothstep(16.2,9.,r+n*3.);
 gl_FragColor=vec4(sqrt(clamp(col*.42,0.,1.)),clamp(po*al,0.,1.));}`
// Los mundos, desenrollados. tipo 0: gigante con bandas · 1: piedra con manchas · 2: la Tierra con nubes · 3: el fondo del espacio
const MAPA = `varying vec2 v;uniform int tipo,cuantos;uniform sampler2D tira;uniform vec3 forma,claro,oscuro;uniform vec4 rasgo[14],tinte[14];uniform float semilla;${RUIDO}
vec3 gira(vec3 p,vec3 c,float a){float s=sin(a),k=cos(a);return p*k+cross(c,p)*s+c*dot(c,p)*(1.-k);}
void main(){float lo=(v.x-.5)*6.2831853,la=(v.y-.5)*3.1415927;vec3 p=vec3(cos(la)*cos(lo),cos(la)*sin(lo),sin(la)),q=p,c=vec3(0.),su=vec3(0.);float cu=0.;
 if(tipo==0){
  for(int i=0;i<cuantos;i++){vec4 r=rasgo[i];vec3 d=p-r.xyz;d.z*=1.7;float e=length(d)/r.w;q=gira(q,r.xyz,(r.z>0.?-1.:1.)*3.4*exp(-e*e*.9));float k=smoothstep(1.02,.62,e);su+=tinte[i].rgb*(.80+.34*(.5+.5*sin(e*17.+fb(p*30.,3)*5.)))*k;cu=max(cu,k);}
  vec3 z=q*vec3(forma.x,forma.x,forma.x*5.);float w1=fb(z+semilla,5)-.48,w2=fb(z*2.9+w1*3.+semilla,5)-.48,w3=fb(q*vec3(forma.x*5.,forma.x*5.,forma.x*16.)+w2*5.+semilla,4)-.48;
  c=texture2D(tira,vec2((asin(clamp(q.z,-1.,1.))+(w1*.10+w2*.060+w3*.026)*forma.y)/3.14159+.5,.5)).rgb;c*=1.+w2*forma.z*1.7+w3*forma.z*1.9;c=mix(c,su/max(cu,.001)*(1.+w2*.6),cu*.9);
 }else if(tipo==1){
  float w=fb(p*forma.x+semilla,6)-.48,f=fb(p*forma.x*6.+w*3.+semilla,5)-.48;c=mix(oscuro,claro,smoothstep(-.28,.22,w+f*.5+forma.y));
  for(int i=0;i<cuantos;i++){vec4 r=rasgo[i];float d=length(p-r.xyz)/r.w+(w*1.1+f*.7)*.55;c=mix(c,tinte[i].rgb,smoothstep(1.05,.70,d)*tinte[i].w);}
  // Cráteres sueltos: un aro claro y el fondo un poco más oscuro.
  if(forma.z>0.)for(int k=0;k<2;k++){vec3 g=p*(k==0?9.:19.),i=floor(g);float m=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 o=i+vec3(x,y,z);uvec3 h=rev(uvec3(ivec3(o)+9000));vec3 a=vec3(h)*(1./4294967295.);m=min(m,length(g-o-.2-a*.6)/(.18+.34*a.x*a.y));}c*=1.+forma.z*(.42*exp(-pow((m-1.)/.20,2.))-.24*smoothstep(1.,.6,m));}
  c*=1.+f*.55;
 }else if(tipo==2){
  c=texture2D(tira,v).rgb;float mar=smoothstep(1.12,1.45,c.b/(max(c.r,c.g)+.0015));c=mix(c*1.75,vec3(.012,.055,.15)+c*.5,mar);
  float a=abs(la)*57.3,co=.40+.12*exp(-pow((a-5.)/7.,2.))-.12*exp(-pow((a-24.)/10.,2.))+.12*exp(-pow((a-56.)/14.,2.));vec3 w=vec3(fb(p*2.6+1.7,4),fb(p*2.6+9.2,4),fb(p*2.6+17.3,4))-.5;float n=fb(p*vec3(3.6,3.6,5.6)+w*3.4,6);c=mix(c,vec3(.92,.95,1.),smoothstep(1.-co-.04,1.-co+.18,n+.04)*.95);
 }else{
  // Un azul casi negro con nubes de gas muy tenues.
  float w=fb(p*1.7+3.,5)-.48,n=fb(p*2.3+w*2.6+11.,6),m=fb(p*3.1-w*2.+27.,6),ba=exp(-pow(p.z/.5,2.));float hi=cresta(p*2.7+w*2.,6);c=vec3(.0022,.0042,.0125)+vec3(.012,.036,.110)*smoothstep(.40,.90,n)*(.30+ba)*(.45+hi)+vec3(.050,.016,.070)*smoothstep(.50,.92,m)*(.15+ba*.7)*(.3+hi);
 }
 gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),1.);}`
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
// El horno: un programa pinta varios mapas. Los grandes salen en franjas, para no detener la página.
function horno(R, frag, uniforms = {}) {
  const S = new Scene(), C = new OrthographicCamera(-1, 1, 1, -1, 0, 1), m = new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VS, fragmentShader: frag }), q = new Mesh(new PlaneGeometry(2, 2), m); q.frustumCulled = false; S.add(q)
  return {
    async pinta(w, h, valores, pausa, franjas = 1) {
      const t = new WebGLRenderTarget(w, h, { depthBuffer: false, minFilter: LinearMipmapLinearFilter, wrapS: RepeatWrapping, anisotropy: 4 }); for (const k in valores) uniforms[k].value = valores[k]
      t.scissorTest = true
      for (let i = 0; i < franjas; i++) { t.texture.generateMipmaps = i === franjas - 1; t.scissor.set(0, (h / franjas) * i, w, h / franjas); R.setRenderTarget(t); R.render(S, C); R.setRenderTarget(null); await pausa() }
      return t.texture
    },
    acaba() { q.geometry.dispose(); m.dispose() },
  }
}
const lin = (h) => new Color(h), v4 = (la, lo, g) => new Vector4(cos(la * RAD) * cos(lo * RAD), cos(la * RAD) * sin(lo * RAD), sin(la * RAD), 2 * sin((g * RAD) / 2))
// Rasgos con nombre en su lugar verdadero: latitud, longitud este, tamaño en grados y color.
function rasgos(l) { const r = [], t = []; for (let i = 0; i < 14; i++) { const [la, lo, g, c, f = 1] = l[i] ?? [0, 0, 1, '#000']; r.push(v4(la, lo, g)); const k = lin(c); t.push(new Vector4(k.r, k.g, k.b, f)) } return { rasgo: r, tinte: t, cuantos: l.length } }
const datos = (d, w) => { const t = new DataTexture(d, w, 1); t.colorSpace = SRGBColorSpace; t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.needsUpdate = true; return t }
const rgb = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16))
// Las bandas de un gigante, de polo a polo: [latitud, color].
function bandas(l) { const N = 256, d = new Uint8Array(N * 4); for (let k = 0, n = 0; k < N; k++) { const la = (k / (N - 1)) * 180 - 90; while (n < l.length - 2 && la > l[n + 1][0]) n++; const [a, A] = l[n], [b, B] = l[n + 1], s = max(0, min(1, (la - a) / (b - a))), f = s * s * (3 - 2 * s), x = rgb(A), y = rgb(B); for (let c = 0; c < 3; c++) d[k * 4 + c] = x[c] + (y[c] - x[c]) * f; d[k * 4 + 3] = 255 } return datos(d, N) }
const JUPITER = [[-90, '#7f7a78'], [-53, '#ab9e92'], [-46, '#9d897a'], [-35, '#d8cbb7'], [-30, '#bfa386'], [-27, '#e8dfd0'], [-20.5, '#eae1d1'], [-18, '#ad7650'], [-14, '#925738'], [-7.4, '#a26443'], [-5, '#e6d8bf'], [0, '#f1e7d2'], [5.5, '#e6d2ae'], [7, '#8a5134'], [16.5, '#b28059'], [18.5, '#ede1cb'], [22.5, '#e2cdac'], [24, '#a97650'], [28, '#c9ad8d'], [32, '#ddccb2'], [38, '#b1987f'], [56, '#9d9087'], [90, '#77726f']]
const SATURNO = [[-90, '#8d7a4e'], [-60, '#c4ad78'], [-52, '#ab935e'], [-45, '#d6c18c'], [-38, '#bfa56c'], [-30, '#e0cd9a'], [-22, '#c9b079'], [-16, '#e9d9ac'], [-9, '#d8c08a'], [0, '#f6ebc9'], [9, '#d3ba83'], [15, '#eadaac'], [22, '#c4a970'], [29, '#dec996'], [36, '#b99e68'], [44, '#cdb682'], [53, '#a8935f'], [70, '#8f8a68'], [90, '#536f74']]
const MARTE = [[8.4, 69.5, 13, '#5a3b2c'], [47, -22, 17, '#66453a', 0.8], [-4, 0, 9, '#5f4032'], [-25, -40, 17, '#6b4736'], [-33, 145, 22, '#6e4937'], [-20, 105, 17, '#6b4736'], [-28, -90, 8, '#6a4635'], [-42.4, 70.5, 17, '#dba274'], [18.65, -133.8, 6, '#d9a376', 0.8], [-10, -78, 5, '#64392a'], [-13.5, -59, 5, '#64392a'], [88, 0, 12, '#f4efe8'], [-87, -45, 8, '#f4efe8']]
const MAR = '#5b5650', LUNA = [[32.8, -15.6, 18.5, MAR], [28, 17.5, 11, MAR], [8.5, 31.4, 13, MAR], [17, 59.1, 8, MAR], [-7.8, 51.3, 12, MAR], [-15.2, 35.5, 6, MAR], [-21.3, -16.6, 11, MAR], [-24.4, -38.6, 7, MAR], [-10, -23.1, 7, MAR], [22, -58, 18, MAR], [2, -50, 17, MAR], [-43.3, -11.4, 4, '#e4dfd6', 0.8], [9.6, -20.1, 3.4, '#d8d3ca', 0.8]]
// Los anillos de Saturno de adentro hacia afuera, con sus huecos: C, B, la división de Cassini, A y Encke.
function aro() {
  const N = 1024, d = new Uint8Array(N * 4), sube = (x, p, q) => { const t = max(0, min(1, (x - p) / (q - p))); return t * t * (3 - 2 * t) }; let s = 7
  const az = () => ((s = (s * 16807) % 2147483647) / 2147483647), olas = Array.from({ length: 40 }, () => [az() * 500 + 20, az() * 6.3, az()])
  for (let k = 0; k < N; k++) {
    const u = k / (N - 1), r = 66900 + 73400 * u, w = olas.reduce((n, [f, p, a]) => n + sin(u * f + p) * a, 0) / 7; let o = 0, c = [214, 196, 164], q = 1
    if (r < 74500) o = 0.02
    else if (r < 91975) { o = 0.12 + 0.18 * sube(r, 74500, 91000) + w * 0.13; c = [148, 134, 114] }
    else if (r < 117570) { o = 0.80 + 0.18 * sube(r, 92000, 101000) + w * 0.16; q = 0.80 + 0.14 * sube(r, 92000, 108000) + w * 0.26; c = [240, 216, 178] }
    else if (r < 122050) { o = 0.07 + w * 0.05; c = [150, 142, 130] }
    else if (r < 136770) { o = 0.66 - 0.1 * sube(r, 122100, 136000) + w * 0.09; q = 0.90 + w * 0.12; c = [204, 188, 160]; if (abs(r - 133589) < 260) o = 0.02 }
    for (let m = 0; m < 3; m++) d[k * 4 + m] = max(0, min(255, c[m] * q)); d[k * 4 + 3] = max(0, min(1, o)) * 255
  }
  return datos(d, N)
}

// ---------- las estrellas ----------
// Miles de puntos con lugar propio. Los de la galaxia siguen su barra y sus brazos; los demás llenan la esfera.
const KPC = 1 / 16.5, BRAZOS = [[4.46, 18, 13, 0.75], [4.91, 23, 13.2, 1.25], [6.04, 24, 12.6, 0.85], [8.87, 40, 10.6, 1.2], [12.24, 18, 9.4, 0.6]]
function estrellas(n, fuera) {
  const az = semilla(20261231), nor = () => sqrt(-2 * log(1 - az() * 0.999999)) * cos(TAU * az()); let P = [], C = [], T = []
  const brazo = (ancho) => { let x = az() * 4.65, B = BRAZOS[1]; for (const b of BRAZOS) if ((x -= b[3]) < 0) { B = b; break } const r = 3 + 11.2 * az() ** 0.8, t = PI - (B[1] - log(r / B[0]) / tan(B[2] * RAD) / RAD) * RAD, w = nor() * ancho * (0.5 + r * 0.075); return [(r + w) * cos(t) * KPC, (r + w) * sin(t) * KPC] }
  const A = PI - 28 * RAD, barra = (l, w) => { const x = nor() * l, y = nor() * w; return [(x * cos(A) - y * sin(A)) * KPC, (x * sin(A) + y * cos(A)) * KPC] }
  const pon = (x, y, z, c, f, tam) => { P.push(x, y, z); C.push(c[0] * f, c[1] * f, c[2] * f); T.push(tam) }
  const cunas = Array.from({ length: 90 }, () => [...brazo(0.10), az()])
  for (let k = 0; k < n; k++) {
    const u = az(); let x, y, alto, c, f, tam
    if (u < 0.17) { [x, y] = barra(1.8, 0.8); alto = 0.75; c = [1, 0.66 + az() * 0.12, 0.32 + az() * 0.18]; f = 0.16 + az() * 0.34; tam = 0.8 }
    else if (u < 0.36) { const r = 4.4 * -log(1 - az() * 0.96), t = az() * TAU; x = r * cos(t) * KPC; y = r * sin(t) * KPC; alto = 0.34; c = [1, 0.80, 0.58]; f = 0.10 + az() * 0.26; tam = 0.8 }
    // Nubes de hidrógeno donde nacen estrellas.
    else if (u < 0.385) { const q = cunas[(az() * 90) | 0]; x = q[0] + nor() * 0.011; y = q[1] + nor() * 0.011; alto = 0.05; c = [1, 0.13, 0.30]; f = 0.10 + q[2] * 0.26; tam = 2 + az() * 5 }
    else { [x, y] = brazo(0.30); alto = 0.15; const t = az(); c = t < 0.85 ? [0.34 + t * 0.30, 0.60 + t * 0.22, 1] : [1, 0.82, 0.62]; f = 0.12 + az() ** 9 * 2.6; tam = 0.75 + az() ** 24 * 2.2 }
    pon(x * GAL, nor() * alto * KPC * GAL * 1.7, -y * GAL, c, f, tam)
  }
  const junta = () => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(C), 3)); g.setAttribute('tam', new BufferAttribute(new Float32Array(T), 1)); P = []; C = []; T = []; return g }, dentro = junta()
  // Las que quedan entre la galaxia y el cristal: con ellas se nota la profundidad al girar.
  for (let k = 0; k < fuera; k++) { const z = az() * 2 - 1, t = az() * TAU, r = 0.94 * (0.25 + 0.75 * az()) ** 0.45, q = sqrt(1 - z * z), l = az(); if (abs(z * r) < 0.07 && r < GAL) continue; pon(r * q * cos(t), z * r, r * q * sin(t), l < 0.7 ? [0.74, 0.85, 1] : [1, 0.86, 0.68], 0.14 + az() ** 7 * 2.2, 0.75 + az() ** 18 * 1.7) }
  return [dentro, junta()]
}

// ---------- la nave ----------
// Voyager: su gran antena, el cuerpo de diez lados, tres brazos y el disco de oro.
// La antena apunta hacia la Tierra, como la verdadera, y se abre un poco hacia quien mira.
const FRENTE = new Vector3(0.6, 0.6, 3)
function nave() {
  const o = new Group(), blanco = new MeshStandardMaterial({ color: '#f3f0e8', emissive: '#4a4c55', roughness: 0.55, metalness: 0.05, side: 2 }), gris = new MeshStandardMaterial({ color: '#b9b4aa', roughness: 0.4, metalness: 0.8 }), oro = new MeshStandardMaterial({ color: '#e0a93f', roughness: 0.28, metalness: 1 })
  const m = (g, mat, p = [0, 0, 0], r = [0, 0, 0]) => { const x = new Mesh(g, mat); x.position.set(...p); x.rotation.set(...r); o.add(x); return x }
  m(new LatheGeometry([[0.0, 0], [0.18, 0.02], [0.36, 0.085], [0.48, 0.16], [0.5, 0.175]].map(([x, y]) => new Vector2(x, y)), 40), blanco, [0, 0, 0.1], [PI / 2, 0, 0])
  m(new CylinderGeometry(0.21, 0.21, 0.13, 10), oro, [0, 0, 0.02], [PI / 2, 0, 0]); m(new CylinderGeometry(0.03, 0.06, 0.12, 12), gris, [0, 0, 0.32], [PI / 2, 0, 0])
  // El subreflector descansa en tres varillas.
  for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU, v = m(new CylinderGeometry(0.007, 0.007, 0.30, 6), gris); v.position.set(0.11 * cos(a), 0.11 * sin(a), 0.24); v.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(-0.17 * cos(a), -0.17 * sin(a), 0.22).normalize()) }
  const brazo = (a, l, w, mat = gris) => m(new CylinderGeometry(w, w, l, 6), mat, [cos(a) * (0.18 + l / 2), sin(a) * (0.18 + l / 2), 0], [0, 0, a - PI / 2])
  brazo(2.75, 1.7, 0.022); brazo(-0.5, 0.62, 0.028); brazo(0.75, 0.6, 0.026); brazo(-1.75, 1.0, 0.016); brazo(-2.35, 1.0, 0.016)
  for (const l of [0.42, 0.58, 0.74]) m(new CylinderGeometry(0.05, 0.05, 0.13, 10), gris, [cos(-0.5) * l, sin(-0.5) * l, 0], [0, 0, -0.5 - PI / 2]); m(new CylinderGeometry(0.075, 0.075, 0.12, 12), gris, [cos(0.75) * 0.8, sin(0.75) * 0.8, 0])
  m(new CircleGeometry(0.1, 24), oro, [cos(-2.05) * 0.206, sin(-2.05) * 0.206, 0.02], [PI / 2, -2.05 + PI / 2, 0])
  return o
}

// El fondo de la base lleva grabado un anillo de latón con los meses y los grados del cielo, como en un astrolabio.
function grabado() {
  const N = 512, c = document.createElement('canvas'), H = N / 2; c.width = c.height = N; const g = c.getContext('2d'); g.translate(H, H); g.strokeStyle = g.fillStyle = '#e3bc74'; g.lineCap = 'round'
  const aro = (r, w, a) => { g.globalAlpha = a; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke() }; aro(236, 3, 0.9); aro(214, 1.2, 0.7); aro(170, 1.6, 0.8); aro(96, 1, 0.5); aro(24, 1.6, 0.7)
  for (let i = 0; i < 180; i++) { const a = (i / 180) * TAU, l = i % 15 ? (i % 5 ? 226 : 221) : 214; g.globalAlpha = i % 15 ? 0.55 : 0.95; g.lineWidth = i % 15 ? 1 : 2; g.beginPath(); g.moveTo(l * cos(a), l * sin(a)); g.lineTo(235 * cos(a), 235 * sin(a)); g.stroke() }
  g.font = '600 25px Fraunces, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.globalAlpha = 0.9; [...'EFMAMJJASOND'].forEach((x, i) => { g.save(); g.rotate((-i - 0.5) * (TAU / 12)); g.fillText(x, 0, 191); g.restore() })
  for (let i = 0; i < 8; i++) { g.save(); g.rotate((i / 8) * TAU); const l = i % 2 ? 92 : 166; g.globalAlpha = 0.75; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, -l); g.lineTo(7, -26); g.moveTo(0, -l); g.lineTo(-7, -26); g.stroke(); g.restore() }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t
}
const carga = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })
// N: cuántas estrellas en la galaxia (n) y fuera de ella, cuántas capas y de qué tamaño se hornea el disco.
export async function cosmos(R, { astros: N, pausa, foto }) {
  const S = new Scene(), RA = 1, eje = new Group(), mundo = new Group(), im = await carga(foto)
  S.add(new AmbientLight('#8fb0d8', 0.42)); const sol = new DirectionalLight('#fff1dc', 4.2); S.add(sol)
  const luz = new Vector3(-0.80, 0.40, 0.46).normalize(); sol.position.copy(luz).multiplyScalar(4)
  // Los mapas.
  const chica = document.createElement('canvas'); chica.width = 512; chica.height = 256; chica.getContext('2d').drawImage(im, 0, 0, 512, 256); const suelo = new Texture(chica); suelo.colorSpace = SRGBColorSpace; suelo.wrapS = RepeatWrapping; suelo.needsUpdate = true
  const hd = horno(R, DISCO), disco = await hd.pinta(N.disco, N.disco, {}, pausa, N.franjas); hd.acaba()
  const hm = horno(R, MAPA, { tipo: { value: 0 }, cuantos: { value: 0 }, tira: { value: null }, forma: { value: new Vector3() }, claro: { value: new Color() }, oscuro: { value: new Color() }, rasgo: { value: rasgos([]).rasgo }, tinte: { value: rasgos([]).tinte }, semilla: { value: 0 } })
  const tj = bandas(JUPITER), ts = bandas(SATURNO), M = {}
  M.jupiter = await hm.pinta(512, 256, { tipo: 0, tira: tj, forma: new Vector3(2.1, 1.15, 0.36), semilla: 2, ...rasgos([[-22.4, -50, 8.5, '#bb4f2c'], [-33, 20, 3.4, '#efe3d2']]) }, pausa)
  M.saturno = await hm.pinta(256, 128, { tira: ts, forma: new Vector3(2, 0.62, 0.17), semilla: 9, cuantos: 0 }, pausa)
  M.marte = await hm.pinta(512, 256, { tipo: 1, forma: new Vector3(1.5, 0.1, 0.35), claro: lin('#d9925c'), oscuro: lin('#a65c36'), semilla: 7, ...rasgos(MARTE) }, pausa)
  M.luna = await hm.pinta(256, 128, { forma: new Vector3(1.4, 0.12, 1), claro: lin('#b4afa7'), oscuro: lin('#8b867f'), semilla: 11, ...rasgos(LUNA) }, pausa)
  M.tierra = await hm.pinta(512, 256, { tipo: 2, tira: suelo, cuantos: 0 }, pausa)
  const fondo = await hm.pinta(512, 256, { tipo: 3 }, pausa); hm.acaba(); suelo.dispose(); tj.dispose(); ts.dispose()

  // El fondo: oscurece el cristal por dentro para que la galaxia resalte.
  const uD = { disco: { value: disco }, luz: { value: 0 }, n: { value: N.capas } }, uF = { mapa: { value: fondo }, luz: { value: 0 } }
  const cupula = new Mesh(new SphereGeometry(RA * 0.975, 64, 40), new ShaderMaterial({ side: BackSide, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: uF,
    vertexShader: 'varying vec2 v;varying vec3 n,p;void main(){v=uv;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}',
    fragmentShader: 'varying vec2 v;varying vec3 n,p;uniform sampler2D mapa;uniform float luz;void main(){float z=max(0.,dot(normalize(n),normalize(p))),a=smoothstep(.0,.24,z);vec3 c=texture2D(mapa,v).rgb;gl_FragColor=vec4(c*c*(.35+.65*luz)*a,a*.97);}' })); cupula.renderOrder = -2

  // La galaxia en capas: cada una tiene el dibujo del disco con la luz que toca a su altura. Juntas dan grosor de verdad.
  const cp = [], cu = [], ch = [], ci = []
  for (let k = 0; k < N.capas; k++) { const u = (k / (N.capas - 1)) * 2 - 1, h = Math.sign(u) * abs(u) ** 1.5 * 0.17; for (const [x, z] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) { cp.push(x * GAL, h, z * GAL); cu.push(x * 0.5 + 0.5, -z * 0.5 + 0.5); ch.push(h) } const b = k * 4; ci.push(b, b + 1, b + 2, b, b + 2, b + 3) }
  const cg = new BufferGeometry(); cg.setAttribute('position', new BufferAttribute(new Float32Array(cp), 3)); cg.setAttribute('uv', new BufferAttribute(new Float32Array(cu), 2)); cg.setAttribute('h', new BufferAttribute(new Float32Array(ch), 1)); cg.setIndex(ci)
  // Cuánto suman las capas en el centro y en la orilla: con pocas o con muchas, la galaxia brilla igual.
  const suma = (H) => { let s = 0; for (let k = 0; k < N.capas; k++) s += exp(-((ch[k * 4] / H) ** 2)); return 1 / s }
  const capas = new Mesh(cg, new ShaderMaterial({ side: 2, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: uD,
    vertexShader: 'attribute float h;varying vec2 v;varying float vh;void main(){v=uv;vh=h;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 v;varying float vh;uniform sampler2D disco;uniform float luz;void main(){vec2 q=v*2.-1.;float r=length(q);if(r>1.)discard;float a=abs(vh);
 float H=mix(.100,.020,smoothstep(.02,.34,r)),w=exp(-vh*vh/(H*H))*mix(${suma(0.1).toFixed(4)},${suma(0.02).toFixed(4)},smoothstep(.02,.34,r));
 vec4 c=texture2D(disco,v,step(.001,a)*.8+a*30.);float o=smoothstep(1.,.80,r),po=c.a*.88*step(a,.001)*o;vec3 e=c.rgb*c.rgb;
 gl_FragColor=vec4(e*w*luz*o*4.7,po*min(1.,luz));}` })); capas.renderOrder = 5
  // El resplandor del centro.
  const brillo = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ transparent: true, depthWrite: false, ...BRILLA, uniforms: uD,
    vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);c.xy+=v*vec2(.46,.34);gl_Position=projectionMatrix*c;}',
    fragmentShader: 'varying vec2 v;uniform float luz;void main(){float r=length(v);if(r>1.)discard;float f=1.-r;f*=f;gl_FragColor=vec4((vec3(1.,.50,.17)*.20*exp(-r*r*5.)+vec3(1.,.70,.36)*.70*exp(-r*r*70.)+vec3(1.,.90,.72)*2.2*exp(-r*r*700.))*f*luz,1.);}' })); brillo.renderOrder = 6; brillo.frustumCulled = false
  const uE = { px: { value: 1 }, luz: { value: 0 } }, chispa = new ShaderMaterial({ transparent: true, depthWrite: false, ...BRILLA, uniforms: uE,
    // Una estrella más chica que un punto de pantalla no se achica: se apaga en proporción.
    vertexShader: 'attribute vec3 color;attribute float tam;uniform float px,luz;varying vec3 c;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;float s=tam*px*4.4/-p.z,k=max(s,1.5);gl_PointSize=k;c=color*luz*min(1.,s*s/(k*k));}',
    fragmentShader: 'varying vec3 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(c*(exp(-r*4.2)-.015)*1.5,1.);}' }), [puntos, lejos] = estrellas(N.n, N.fuera).map((g) => new Points(g, chispa)); puntos.renderOrder = lejos.renderOrder = 7
  const galaxia = new Group(); galaxia.add(capas, brillo); mundo.add(cupula, galaxia, puntos, lejos); eje.add(mundo); eje.rotation.set(EJE[0], 0, EJE[1]); S.add(eje)

  // Los mundos: una sola esfera y un solo programa para todos.
  const bola = new SphereGeometry(1, 48, 32), tAro = aro(), cuerpos = {}, polo = new Vector3()
  const cuerpo = (id, { mapa, aire = [0, 0, 0], brillo = 1, an = null }) => {
    const u = { mapa: { value: mapa }, sol: { value: luz }, cen: { value: new Vector3() }, aire: { value: new Vector3(...aire) }, brillo: { value: brillo }, dia: { value: 1 }, polo: { value: polo }, an: { value: new Vector2(...(an ?? [0, 0])) }, aro: { value: tAro } }
    const m = new Mesh(bola, new ShaderMaterial({ uniforms: u, vertexShader: 'varying vec2 v;varying vec3 n,p,o;void main(){v=uv;vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;o=normalize(mat3(modelMatrix)*position);n=normalize(transpose(inverse(mat3(modelMatrix)))*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: `varying vec2 v;varying vec3 n,p,o;uniform sampler2D mapa,aro;uniform vec3 sol,cen,aire,polo;uniform vec2 an;uniform float brillo,dia;
void main(){vec3 N=normalize(n),V=normalize(cameraPosition-p);vec3 a=texture2D(mapa,v).rgb;a*=a;float l=dot(N,sol),mu=max(dot(N,V),0.),d=smoothstep(-.10,.25,l)*max(l+.05,0.);
 // La sombra de los anillos sobre las nubes.
 if(an.y>0.){float k=dot(sol,polo),t=-dot(o,polo)/k;if(t>0.){float r=(length(o+sol*t)-an.x)/(an.y-an.x);if(r>0.&&r<1.)d*=1.-texture2D(aro,vec2(r,.5),1.).a*.80;}}
 // El centro de la galaxia ilumina con luz tibia el lado que no ve al Sol.
 float g=max(dot(N,normalize(-p)),0.);vec3 c=a*brillo*(vec3(1.,.95,.87)*d*2.35*dia+vec3(1.,.66,.36)*g*g*.42+vec3(.10,.15,.28)*.34);
 c+=aire*pow(1.-mu,2.4)*(.08+1.15*smoothstep(-.25,.5,l)*dia);gl_FragColor=vec4(c,1.);}` })); m.frustumCulled = false; S.add(m); return { m, u, id }
  }
  cuerpos.saturno = cuerpo('saturno', { mapa: M.saturno, brillo: 1.05, aire: [0.30, 0.25, 0.14], an: VAN.saturno.anillo }); cuerpos.jupiter = cuerpo('jupiter', { mapa: M.jupiter, brillo: 1.08, aire: [0.24, 0.20, 0.15] })
  cuerpos.tierra = cuerpo('tierra', { mapa: M.tierra, brillo: 1.15, aire: [0.18, 0.46, 1.15] }); cuerpos.marte = cuerpo('marte', { mapa: M.marte, brillo: 1.35, aire: [0.34, 0.20, 0.12] }); cuerpos.luna = cuerpo('luna', { mapa: M.luna, brillo: 1.25 })
  const uA = { aro: { value: tAro }, sol: { value: luz }, polo: { value: polo }, an: { value: new Vector2(...VAN.saturno.anillo) }, dia: { value: 1 } }
  const anillo = new Mesh(new RingGeometry(VAN.saturno.anillo[0], VAN.saturno.anillo[1], 128, 1).rotateX(-PI / 2), new ShaderMaterial({ side: 2, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: uA,
    vertexShader: 'varying vec3 q,p;varying vec2 l;void main(){l=position.xz;q=mat3(modelMatrix)*position/length(modelMatrix[0].xyz);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec3 q,p;varying vec2 l;uniform sampler2D aro;uniform vec3 sol,polo;uniform vec2 an;uniform float dia;void main(){float r=(length(l)-an.x)/(an.y-an.x);vec4 a=texture2D(aro,vec2(r,.5));float b=dot(q,sol),s=b<0.?smoothstep(.97,1.03,length(q-sol*b)):1.;
 float m=step(0.,dot(sol,polo)*dot(normalize(cameraPosition-p),polo));gl_FragColor=vec4(a.rgb*vec3(1.,.95,.87)*mix(.28,1.18,m)*(s*.97+.03)*dia*a.a,a.a);}` })); anillo.frustumCulled = false; S.add(anillo)
  // Las lunas grandes de Júpiter: cuatro puntitos, como los vio Galileo.
  const uL = { px: { value: 1 }, dia: { value: 1 } }, lg = new BufferGeometry(); lg.setAttribute('position', new BufferAttribute(new Float32Array(12), 3)); const lunas = new Points(lg, new ShaderMaterial({ transparent: true, depthWrite: false, ...BRILLA, uniforms: uL, vertexShader: 'uniform float px;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(2.2,px);}', fragmentShader: 'uniform float dia;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(vec3(1.,.93,.80)*exp(-r*4.)*1.5*dia,1.);}' })); lunas.frustumCulled = false; lunas.renderOrder = 8; S.add(lunas)
  const voy = nave(); voy.scale.setScalar(VAN.voyager.r * 1.5); S.add(voy); voy.traverse((m) => (m.frustumCulled = false))

  // El cometa: núcleo, melena y dos colas que se alejan del Sol, una azul y recta de gas y otra ancha y curva de polvo.
  const kP = [], kI = []; for (const cola of [0, 1]) for (let j = 0; j <= 18; j++) { const b = kP.length / 3; kP.push(j / 18, -1, cola, j / 18, 1, cola); if (j < 18) kI.push(b, b + 1, b + 2, b + 2, b + 1, b + 3) }
  const kg = new BufferGeometry(); kg.setAttribute('position', new BufferAttribute(new Float32Array(kP), 3)); kg.setIndex(kI)
  const uK = { cen: { value: new Vector3() }, sol: { value: luz }, va: { value: new Vector3() }, t: { value: 0 }, luz: { value: 1 } }
  const cola = new Mesh(kg, new ShaderMaterial({ side: 2, transparent: true, depthWrite: false, ...BRILLA, uniforms: uK,
    vertexShader: 'uniform vec3 cen,sol,va;varying vec3 d;varying float s;void main(){float k=position.x;d=position;vec3 e=normalize(-sol),p=cen+e*k*mix(.56,.44,position.z)-va*k*k*mix(.02,.17,position.z);vec3 z=normalize(cross(e,cameraPosition-p));p+=z*position.y*mix(.008+.022*k,.012+.085*k,position.z);s=smoothstep(.955,.84,length(p));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
    fragmentShader: 'varying vec3 d;varying float s;uniform float t,luz;void main(){float l=min(1.,abs(d.y)),k=clamp(d.x,0.,1.),a=exp(-l*l*3.2)*smoothstep(1.,.7,l)*smoothstep(0.,.02,k)*pow(1.-k,1.7);a*=d.z<.5?.72+.28*sin(d.y*9.+k*22.-t*.5)*sin(d.y*4.-k*13.+t*.3):.86+.14*sin(d.y*13.+k*5.);gl_FragColor=vec4((d.z<.5?vec3(.26,.56,1.)*1.15:vec3(1.,.86,.66)*.62)*a*s*luz,1.);}' })); cola.frustumCulled = false; cola.renderOrder = 9; S.add(cola)
  const melena = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ transparent: true, depthWrite: false, ...BRILLA, uniforms: uK, vertexShader: 'uniform vec3 cen;varying vec2 v;void main(){v=uv*2.-1.;vec4 c=viewMatrix*vec4(cen,1.);c.xy+=v*.075;gl_Position=projectionMatrix*c;}', fragmentShader: 'varying vec2 v;uniform float luz;void main(){float r=dot(v,v);if(r>1.)discard;gl_FragColor=vec4((vec3(.42,.86,.86)*.42*exp(-r*7.)*(1.-r)+vec3(1.,.98,.92)*2.6*exp(-r*150.))*luz,1.);}' })); melena.frustumCulled = false; melena.renderOrder = 10; S.add(melena)

  // Sus caminos: una estela de luz detrás de cada uno, que se va apagando.
  const nombres = Object.keys(VAN), oP = [], oD = []
  nombres.forEach((id, i) => { const K = 96; for (let j = 0; j < K; j++) for (const e of [0, 1]) { const w = lugar(id, 0, new Vector3(), ((j + e) / K) * TAU); oP.push(w.x, w.y, w.z); oD.push(((j + e) / K) * TAU, i) } })
  const og = new BufferGeometry(); og.setAttribute('position', new BufferAttribute(new Float32Array(oP), 3)); og.setAttribute('dato', new BufferAttribute(new Float32Array(oD), 2)); const uO = { va: { value: nombres.map(() => 0) }, luz: { value: 0 } }
  const caminos = new LineSegments(og, new ShaderMaterial({ transparent: true, depthWrite: false, ...BRILLA, uniforms: uO,
    vertexShader: `attribute vec2 dato;uniform float va[${nombres.length}];varying float k;void main(){int i=int(dato.y+.5);float s=i==4?-1.:1.;k=mod((va[i]-dato.x)*s,6.2831853)/6.2831853;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: 'varying float k;uniform float luz;void main(){gl_FragColor=vec4(vec3(1.,.80,.48)*(.030+.30*pow(1.-k,7.))*luz,1.);}' })); caminos.renderOrder = 4; mundo.add(caminos)

  // Dónde va cada uno, sin contar el giro de la esfera.
  const rumbo = (id, t) => VAN[id].fase + VAN[id].vel * t + (id in cuerpos ? MECE * sin(t * (0.011 + VAN[id].r * 0.06)) : 0)
  function lugar(id, t, o, ang) { const c = VAN[id], a = ang ?? rumbo(id, t); return o.set(c.a * sin(a), c.h + c.ladea * sin(a - 0.9), c.a * cos(a)) }
  const ped = peana(RA, { tapa: '#080c1c' }), sello = new Mesh(new CircleGeometry(0.465, 64).rotateX(-PI / 2), new MeshStandardMaterial({ map: grabado(), transparent: true, roughness: 0.32, metalness: 0.75, depthWrite: false })), vid = cristal(RA, '#ffa63f', { estrellas: 1 }), nev = nevada({ R: RA, cy: 0, n: 300, colores: ['#ffe2a6', '#fff6dc', '#9fc4ff', '#ff9fb4', '#ffffff'], forma: 1 }); sello.position.y = -0.796; S.add(ped, sello, vid, nev.o)
  const qEje = new Quaternion(), qG = new Quaternion(), Y = new Vector3(0, 1, 0), p = new Vector3(), v = new Vector3(), w = new Vector3(), M4 = new Matrix4(), qt = new Quaternion(), sitio = Object.fromEntries([...nombres, 'luna'].map((id) => [id, new Vector3()])), polos = Object.fromEntries(PLANETAS.map((id) => { const [x, z] = VAN[id].eje; return [id, new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), x).multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), z))] }))
  polo.copy(Y).applyQuaternion(polos.saturno)
  let T = 0, brio = 0, vuelta = 0, tg = 0
  const alMundo = (o) => o.applyQuaternion(qG).applyQuaternion(qEje)
  const radio = { saturno: VAN.saturno.r * 1.5, jupiter: VAN.jupiter.r, tierra: VAN.tierra.r, luna: 0.03, marte: VAN.marte.r, halley: 0.06, voyager: 0.11 }
  return {
    S, R: RA, cy: 0, fija: true, nev, sitio,
    // El cometa se mira arriba a la izquierda, contra lo oscuro: de frente se perdería sobre la galaxia.
    desvio: { halley: 2.05 },
    antes({ dt, t, giro, noche, crece, r: rp, dpr, quieto }) {
      const k = crece * crece * (3 - 2 * crece); if (!quieto) T += dt * (1 + brio * 6); brio *= exp(-dt * 0.55); if (brio < 0.002) brio = 0
      // Vista desde el norte, la galaxia gira como las manecillas del reloj, con los brazos hacia atrás. Los planetas van al revés.
      if (!quieto) vuelta -= dt * (0.012 + brio * 0.9)
      tg = vuelta - (1 - k) * -1.4; mundo.rotation.y = -giro; galaxia.rotation.y = puntos.rotation.y = tg; galaxia.scale.setScalar(0.55 + 0.45 * k); puntos.scale.setScalar(0.7 + 0.3 * k)
      qEje.copy(eje.quaternion); qG.setFromAxisAngle(Y, -giro)
      const gl = k * (1 + 0.32 * noche), dia = 1 - 0.45 * noche; uD.luz.value = gl; uE.luz.value = k * (1 + 0.5 * noche); uF.luz.value = k; uE.px.value = rp * dpr * 0.0046; uO.luz.value = k * (1 + 0.6 * noche); uK.luz.value = k; uK.t.value = quieto ? 0 : t; uA.dia.value = uL.dia.value = dia; uL.px.value = rp * dpr * 0.020
      for (const id of nombres) alMundo(lugar(id, T, sitio[id])); alMundo(p.set(sin(T * 0.11 + 2.2) * 0.125, 0.03 * sin(T * 0.11 + 1), cos(T * 0.11 + 2.2) * 0.125)); sitio.luna.copy(sitio.tierra).add(p)
      for (const [i, id] of nombres.entries()) uO.va.value[i] = rumbo(id, T)
      const s = 0.2 + 0.8 * k
      for (const id of PLANETAS) { const c = cuerpos[id]; c.m.position.copy(sitio[id]); c.m.quaternion.copy(polos[id]).multiply(qt.setFromAxisAngle(Y, T * VAN[id].gira + VAN[id].cara)); c.m.scale.setScalar(VAN[id].r * s); if (id === 'jupiter') c.m.scale.y *= 0.935; if (id === 'saturno') c.m.scale.y *= 0.90; c.u.dia.value = dia }
      cuerpos.luna.m.position.copy(sitio.luna); cuerpos.luna.m.scale.setScalar(0.0185 * s); cuerpos.luna.u.dia.value = dia
      anillo.position.copy(sitio.saturno); anillo.quaternion.copy(polos.saturno); anillo.scale.setScalar(VAN.saturno.r * s)
      // Los anillos se dibujan antes o después de la galaxia, según de qué lado de ella estén.
      anillo.renderOrder = v.copy(sitio.saturno).applyQuaternion(qt.copy(qEje).invert()).y < 0 && sitio.saturno.z < 0 ? 3 : 11
      for (let i = 0; i < 4; i++) { const d = VAN.jupiter.r * [1.55, 1.95, 2.5, 3.2][i], a = T * [0.21, 0.15, 0.10, 0.06][i] + i * 1.9; lg.attributes.position.setXYZ(i, sitio.jupiter.x + d * cos(a), sitio.jupiter.y + d * 0.12 * sin(a), sitio.jupiter.z + d * sin(a)) } lg.attributes.position.needsUpdate = true; lunas.visible = k > 0.6
      voy.position.copy(sitio.voyager); M4.lookAt(p.copy(sitio.tierra).lerp(FRENTE, 0.32), sitio.voyager, w.set(0.35, 1, 0)); voy.quaternion.setFromRotationMatrix(M4)
      uK.cen.value.copy(sitio.halley); uK.va.value.copy(alMundo(lugar('halley', T + 3, v))).sub(sitio.halley).normalize()
      sol.intensity = 4.2 - 2.2 * noche; S.environmentIntensity = 1.15 - 0.75 * noche
      const x = vid.userData.u; x.noche.value = noche; x.rp.value = rp * dpr; x.t.value = quieto ? 0 : t; nev.u.px.value = rp * 0.05 * dpr; nev.mueve(dt, t)
    },
    agita(f = 1) { brio = min(1, brio + 0.8 * f); nev.agita(f) }, mira() {},
    // Dónde está algo, sin el giro de la esfera (así se sabe hacia dónde girar), y su lugar ya girado.
    ancla(id, o = v) { if (id === 'aqui') return o.set(SOL_G[0] * GAL, 0, -SOL_G[1] * GAL).applyAxisAngle(Y, tg); if (!sitio[id]) return null; return id === 'luna' ? o.copy(sitio.luna).applyQuaternion(qt.copy(qEje).invert()).applyQuaternion(qt.copy(qG).invert()) : lugar(id, T, o) },
    alMundo,
    // ¿Queda detrás de otro mundo o del otro lado de la galaxia, visto con ese giro?
    tapa(id, o, g) {
      const cam = w.set(0, 4.4 * sin(8.5 * RAD), 4.4 * cos(8.5 * RAD)), q = new Quaternion().setFromAxisAngle(Y, -g), a = v.copy(o).applyQuaternion(q).applyQuaternion(qEje); if (a.z < -0.3) return true
      const d = p.copy(a).sub(cam), l = d.length(); d.divideScalar(l)
      for (const n of ['saturno', 'jupiter', 'tierra', 'marte']) { if (n === id) continue; const b = lugar(n, T, new Vector3()).applyQuaternion(q).applyQuaternion(qEje).sub(cam), k = b.dot(d); if (k < l && b.addScaledVector(d, -k).length() < radio[n]) return true }
      return false
    },
    // Lo que se toca: el cuerpo más cercano al dedo; si no hay ninguno, la galaxia.
    toca(rayo, cerca) {
      let id = null, m = 1; for (const n in sitio) { const b = p.copy(sitio[n]).sub(rayo.origin), k = b.dot(rayo.direction), d = b.addScaledVector(rayo.direction, -k).length() / max(radio[n], cerca * (n === 'luna' ? 0.45 : 0.8)); if (d < m) { m = d; id = n } }
      if (id) return { id }
      v.copy(Y).applyQuaternion(qEje); const k = -rayo.origin.dot(v) / rayo.direction.dot(v); return k > 0 && p.copy(rayo.direction).multiplyScalar(k).add(rayo.origin).length() < GAL ? { id: 'galaxia' } : null
    },
  }
}
