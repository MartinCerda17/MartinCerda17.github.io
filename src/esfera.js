import { BackSide, BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, Color, CustomBlending, DynamicDrawUsage, FrontSide, Group, LatheGeometry, LinearMipmapLinearFilter, Mesh, MeshStandardMaterial, OneFactor, OneMinusSrcAlphaFactor, Points, SRGBColorSpace, ShaderMaterial, SphereGeometry, TorusGeometry, Vector2, Vector3, ZeroFactor } from 'three'
import { RUIDO } from './vivo/horno.js'
import { comun } from './vivo/luz.js'
import { aire } from './vivo/materia.js'
const { PI, sin, cos, sqrt, hypot, asin, min, max, exp, random } = Math, TAU = PI * 2
// Suma luz sin tapar lo de atrás.
export const BRILLA = { blending: CustomBlending, blendSrc: OneFactor, blendDst: OneFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor }

// ---------- cristal ----------
// La galería se refleja en el vidrio: un ventanal arriba a la izquierda, una tira de luz a la derecha y el borde teñido
// por el mundo de adentro. Se dibuja sobre lo demás, sin oscurecerlo.
// En la pared de atrás vive el cielo de cada mundo: horizonte claro, nubes que se deslizan y estrellas de noche.
const vidrio = (lado, u) => new ShaderMaterial({
  uniforms: u, side: lado, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
  vertexShader: 'varying vec3 vN,vP,vO;void main(){vO=normalize(position);vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}',
  fragmentShader: `varying vec3 vN,vP,vO;uniform vec3 tinte,hor,cen;uniform float noche,brillo,aire,estre,piso,t,rp;
float caja(vec2 p,vec2 c,vec2 m,float b){vec2 q=abs(p-c)-m;return (1.-smoothstep(-b,b,q.x))*(1.-smoothstep(-b,b,q.y));}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 v=normalize(-vP),n=normalize(vN);${lado === BackSide ? 'n=-n;' : ''}
 // Ángulos del punto visto de frente: así el ventanal se curva con la esfera.
 vec3 d=normalize(vec3(n.x-v.x*.5,n.y-v.y*.5,n.z));float nz=clamp(dot(n,v),0.,1.),a=atan(d.x,max(d.z,.001)),e=asin(clamp(d.y,-1.,1.)),luz=1.-.86*noche;
 vec3 c=vec3(0.);float al=0.;
 ${lado === BackSide
    ? `if(aire>0.){float y=vO.y-piso,s=smoothstep(-.04,.10,y);vec3 q=vO*vec3(2.3,5.2,2.3)+vec3(t*.012,0.,t*.008);float nu=n3(q)*.55+n3(q*2.3+4.)*.28+n3(q*5.1+9.)*.17;
  vec3 k=mix(hor,cen,smoothstep(.0,.85,y));k+=hor*1.1*smoothstep(.50,.78,nu)*smoothstep(.04,.30,y)*smoothstep(1.35,.7,y);k*=mix(1.,.10,noche);k+=vec3(.014,.030,.066)*noche;float w=aire*s*mix(.80,.34,smoothstep(.1,1.1,y))*smoothstep(.0,.30,nz);c+=k*w;al+=w*.85;}
  if(estre+noche*aire>.01){vec3 g=vO*vec3(34.);for(int i=0;i<2;i++){vec3 o=floor(g),f=fract(g)-.5;float r=h3(o+3.7),b=smoothstep(.965,1.,r);f+=(vec3(h3(o+1.1),h3(o+2.2),h3(o+5.5))-.5)*.5;c+=mix(vec3(1.,.86,.70),vec3(.72,.84,1.),h3(o+8.))*b*exp(-dot(f,f)*mix(150.,60.,b))*1.7*(.72+.28*sin(t*(.5+r*40.-39.)+r*900.))*max(estre*.55,noche)*smoothstep(-.02,.16,vO.y-piso);g=g*1.7+11.;}}
  float w2=caja(vec2(a,e),vec2(.60,-.52),vec2(.15,.11),.05);c+=vec3(1.,.96,.9)*w2*.06*luz;c+=tinte*pow(1.-nz,2.6)*.08;`
    : `float w=caja(vec2(a,e),vec2(-.62,.66),vec2(.23,.20),.045)*(1.-.9*caja(vec2(a,e),vec2(-.62,.66),vec2(.012,1.),.012))*(1.-.9*caja(vec2(a,e),vec2(-.62,.67),vec2(1.,.012),.012));
 c+=vec3(1.,.97,.92)*w*(.10+.24*smoothstep(.46,.88,e))*luz;
 float q=caja(vec2(a,e),vec2(1.02,.16),vec2(.030,.46),.03);c+=vec3(1.,.93,.82)*q*.17*luz;
 float f=pow(1.-nz,3.4),g=pow(1.-nz,9.);c+=tinte*f*mix(.20,.42,noche)+mix(vec3(.80,.90,1.),tinte,.35)*g*mix(.72,.50,noche);al=f*.20+g*.30;`}
 // La orilla se desvanece en los últimos dos puntos: así el contorno queda liso.
 float or=smoothstep(.2,2.4,(1.-sqrt(max(0.,1.-nz*nz)))*rp);c*=or;al*=or;
 gl_FragColor=vec4(c*brillo,al*brillo);}`,
})
// hor y cen: color del cielo en el horizonte y arriba. piso: altura del suelo entre −1 y 1. estrellas: 1 para que se vean también de día.
export function cristal(R, tinte, { hor = '#000', cen = '#000', aire: ai = 0, estrellas = 0, piso = -1 } = {}) {
  const u = { tinte: { value: new Color(tinte) }, hor: { value: new Color(hor) }, cen: { value: new Color(cen) }, aire: { value: ai }, estre: { value: estrellas }, piso: { value: piso }, t: { value: 0 }, noche: { value: 0 }, brillo: { value: 1 }, rp: { value: 400 } }, g = new SphereGeometry(R, 128, 80), o = new Group()
  const atras = new Mesh(g, vidrio(BackSide, u)), frente = new Mesh(g, vidrio(FrontSide, u))
  atras.renderOrder = -1; frente.renderOrder = 50; for (const m of [atras, frente]) m.frustumCulled = false
  o.add(atras, frente); o.userData = { u, frente, atras }
  return o
}
// ---------- peana de nogal con aro de latón ----------
const V2 = (l) => l.map(([x, y]) => new Vector2(x, y))
// tono: compensa que cada mundo tiene su propia intensidad de sol. tapa: terciopelo que cierra la base por dentro.
export function peana(R, { tono = 1, tapa = null } = {}) {
  const o = new Group(), nogal = new MeshStandardMaterial({ color: new Color('#573119').multiplyScalar(tono), roughness: 0.4, metalness: 0 }), laton = new MeshStandardMaterial({ color: '#d2a659', roughness: 0.26, metalness: 1 })
  nogal.onBeforeCompile = (s) => {
    comun(s); s.uniforms.talla = { value: 1 / R }
    s.vertexShader = 'varying vec3 vO;uniform float talla;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position*talla;')
    s.fragmentShader = 'varying vec3 vO;' + RUIDO + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
 {vec3 q=vO;float an=abs(atan(q.x,-q.z)),v=fb(vec2(an*2.6+q.y*3.,q.y*60.+length(q.xz)*34.))*.72+fb(vec2(an*9.,q.y*210.+length(q.xz)*120.))*.28;diffuseColor.rgb*=mix(.55,1.55,smoothstep(.22,.74,v));}`)
  }
  const perfil = V2([[0.47, -0.8], [0.535, -0.782], [0.553, -0.8], [0.556, -0.838], [0.598, -0.852], [0.618, -0.878], [0.606, -0.912], [0.63, -0.93], [0.688, -0.958], [0.712, -0.992], [0.712, -1.03], [0.69, -1.045], [0.3, -1.045]].map(([x, y]) => [x * R, y * R]))
  const base = new Mesh(new LatheGeometry(perfil, 96), nogal), aro = new Mesh(new TorusGeometry(0.553 * R, 0.0135 * R, 12, 120).rotateX(PI / 2), laton), pie = new Mesh(new TorusGeometry(0.7 * R, 0.009 * R, 10, 120).rotateX(PI / 2), laton)
  aro.position.y = -0.806 * R; pie.position.y = -1.036 * R
  nogal.side = 2; o.add(base, aro, pie)
  if (tapa) { const d = new Mesh(new CircleGeometry(0.5 * R, 72).rotateX(-PI / 2), new MeshStandardMaterial({ color: tapa, roughness: 1 })); d.position.y = -0.8 * R; o.add(d) }
  o.traverse((m) => (m.frustumCulled = false))
  return o
}
// ---------- isla: el suelo recortado por el vidrio y las capas de tierra que se ven debajo ----------
// G: terreno con altura(x, z). cy: altura del centro de la esfera. capas: código que pinta la tierra según su profundidad.
export function isla(G, { R, cy, capas, dibujo, pinta = 1, gajos = 180, aros = 96 }) {
  const Rs = R * 0.985, orilla = new Float32Array(gajos + 1), alto = new Float32Array(gajos + 1)
  for (let i = 0; i <= gajos; i++) {
    const a = (i / gajos) * TAU; let r = Rs * 0.92, h = 0
    for (let k = 0; k < 9; k++) { h = G.altura(r * sin(a), r * cos(a)); r = sqrt(max(1, Rs * Rs - (h - cy) ** 2)) }
    orilla[i] = r; alto[i] = h
  }
  // Suelo en aros: usa el mismo material del terreno grande.
  const pos = [], nor = [], idx = [], N = gajos + 1, d = R * 0.02
  for (let j = 0; j <= aros; j++) for (let i = 0; i <= gajos; i++) {
    const a = (i / gajos) * TAU, r = orilla[i] * (j / aros), x = r * sin(a), z = r * cos(a), y = j === aros ? alto[i] : G.altura(x, z)
    const dx = G.altura(x + d, z) - G.altura(x - d, z), dz = G.altura(x, z + d) - G.altura(x, z - d), l = 1 / hypot(dx, 2 * d, dz)
    pos.push(x, y, z); nor.push(-dx * l, 2 * d * l, -dz * l)
    if (j < aros && i < gajos) { const k = j * N + i; idx.push(k, k + N, k + 1, k + 1, k + N, k + N + 1) }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); g.setIndex(idx)
  const suelo = G.malla; suelo.geometry.dispose(); suelo.geometry = g; suelo.receiveShadow = true
  // Corte de tierra: sigue la curva del vidrio desde la orilla hasta el fondo.
  const P = [], H = [], U = [], I = [], K = 40
  for (let j = 0; j <= K; j++) for (let i = 0; i <= gajos; i++) {
    const a = (i / gajos) * TAU, f0 = asin(max(-1, min(1, (alto[i] - cy) / Rs))), f = f0 + (-PI / 2 - f0) * (j / K) ** 1.15, r = Rs * cos(f), y = cy + Rs * sin(f)
    P.push(r * sin(a), y, r * cos(a)); H.push(alto[i] - y); U.push(a, f)
    if (j < K && i < gajos) { const k = j * N + i; I.push(k, k + N, k + 1, k + 1, k + N, k + N + 1) }
  }
  const c = new BufferGeometry(); c.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); c.setAttribute('hondo', new BufferAttribute(new Float32Array(H), 1)); c.setAttribute('gajo', new BufferAttribute(new Float32Array(U), 2)); c.setIndex(I)
  const dib = dibujo ? new CanvasTexture(dibujo) : null; if (dib) { dib.colorSpace = SRGBColorSpace; dib.minFilter = LinearMipmapLinearFilter; dib.anisotropy = 4 }
  const u = { sol: { value: new Vector3() }, solC: { value: new Color() }, cieloA: aire.cieloA, sueloA: aire.sueloA, R: { value: R }, cy: { value: cy }, dib: { value: dib }, hay: { value: dib ? pinta : 0 } }
  const m = new ShaderMaterial({ uniforms: u,
    vertexShader: 'attribute float hondo;attribute vec2 gajo;varying float vH;varying vec2 vG;varying vec3 vP;void main(){vH=hondo;vG=gajo;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying float vH;varying vec2 vG;varying vec3 vP;uniform vec3 sol,solC,cieloA,sueloA;uniform float R,cy,hay;uniform sampler2D dib;${RUIDO}
// Ruido que se repite cada n celdas: la tierra da la vuelta completa sin costura. w va de 0 a 1 alrededor de la esfera.
float rp(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,n),b=mod(i.x+1.,n);return mix(mix(hz(vec2(a,i.y)),hz(vec2(b,i.y)),f.x),mix(hz(vec2(a,i.y+1.)),hz(vec2(b,i.y+1.)),f.x),f.y);}
float fp(vec2 p,float n){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*rp(p,n);p=p*2.+vec2(0.,7.3);n*=2.;a*=.5;}return s;}
// Piedras sueltas de tamaño, forma y tono distintos: (borde, tono, cuál, luz).
vec4 piedras(vec2 p,float n){vec2 i=floor(p);vec4 m=vec4(9.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=i+vec2(float(x),float(y)),k=vec2(mod(g.x,n),g.y),o=hz2(k),e=hz2(k+31.7),r=p-g-.25-.5*o;float A=e.x*6.28,s=sin(A),c=cos(A),t=.10+.34*e.y*e.y;vec2 q=vec2(c*r.x+s*r.y,(c*r.y-s*r.x)*(1.15+o.y*.9))/t;float an=atan(q.y,q.x),d=length(q)*(1.+.13*sin(an*2.+o.x*30.)+.09*sin(an*3.+o.y*50.)+.05*sin(an*5.+e.x*20.));if(d<m.x)m=vec4(d,o.x,e.y>.0?hz(k+77.1):0.,dot(r/t,vec2(-.45,.85)));}return m;}
void main(){vec3 n=normalize(vec3(vP.x,vP.y-cy,vP.z));float k=vH/R,w=vG.x/6.2831853,h=vP.y;vec3 alb=vec3(.1);
 {${capas}}
 // Un poco de tierra húmeda y sombra justo debajo de la superficie.
 alb*=mix(.62,1.,smoothstep(0.,.05,k));
 // El dibujo ocupa la mitad del frente y se repite atrás.
 if(hay>0.){vec2 z=vec2(fract(w*2.+.5),1.-clamp(k/.62,0.,1.));vec4 b=textureGrad(dib,z,vec2(dFdx(w*2.+.5*0.),dFdx(z.y)),vec2(dFdy(w*2.),dFdy(z.y)));alb=mix(alb,b.rgb,b.a*hay*step(k,.62));}
 float l=max(dot(n,sol),0.)*.85+.10;vec3 c=alb/3.14159*(solC*l+mix(sueloA,cieloA,n.y*.5+.62)*.9);c*=mix(1.,.42,smoothstep(-.35,-.95,n.y));
 gl_FragColor=vec4(c,1.);}` })
  const cuerpo = new Mesh(c, m); cuerpo.frustumCulled = false
  return { suelo, cuerpo, u, orilla: (a) => orilla[Math.round((((a % TAU) + TAU) % TAU) / TAU * gajos)], sol(D) { u.sol.value.copy(D.dir); u.solC.value.copy(D.sol.color).multiplyScalar(D.sol.intensity) } }
}
// ---------- lo que flota al agitar la esfera ----------
// colores: lista; forma: 0 pétalo, 1 brasa o destello. Solo se calcula mientras algo se mueve.
export function nevada({ R, cy, n = 260, colores, talla = 0.03, forma = 0, piso = () => 0 }) {
  const p = new Float32Array(n * 3), v = new Float32Array(n * 3), c = new Float32Array(n * 3), e = new Float32Array(n * 2), g = new BufferGeometry(), C = new Color(), Rs = R * 0.95
  for (let i = 0; i < n; i++) { C.set(colores[i % colores.length]); c.set([C.r, C.g, C.b], i * 3); e[i * 2] = random(); e[i * 2 + 1] = 0; p[i * 3 + 1] = cy }
  g.setAttribute('position', new BufferAttribute(p, 3).setUsage(DynamicDrawUsage)); g.setAttribute('color', new BufferAttribute(c, 3)); g.setAttribute('dato', new BufferAttribute(e, 2).setUsage(DynamicDrawUsage))
  const u = { px: { value: 1 }, t: { value: 0 }, luz: { value: new Color(1, 1, 1) } }
  const m = new ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, ...(forma && BRILLA),
    vertexShader: 'attribute vec3 color;attribute vec2 dato;uniform float px,t;varying vec3 vC;varying vec2 vD;void main(){vC=color;vD=dato;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(.65+.7*dato.x)*step(.004,dato.y);}',
    fragmentShader: forma
      ? 'varying vec3 vC;varying vec2 vD;uniform float t;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float b=exp(-r*5.)*1.5+exp(-r*26.)*4.;gl_FragColor=vec4(vC*b*vD.y*(.6+.4*sin(t*(2.+vD.x*2.)+vD.x*40.)),1.);}'
      : 'varying vec3 vC;varying vec2 vD;uniform float t;uniform vec3 luz;void main(){vec2 q=gl_PointCoord*2.-1.;float a=vD.x*40.+t*(.5+vD.x)*(vD.x>.5?1.:-1.);q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;q.y/=.35+.6*abs(sin(t*(.8+vD.x)+vD.x*20.));q.x*=1.25+.55*q.y;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(vC*luz*(.75+.45*q.y),vD.y*smoothstep(1.,.75,r));}' })
  const o = new Points(g, m); o.frustumCulled = false; o.visible = false; o.renderOrder = 20
  let vida = 0
  return { o, u,
    agita(f = 1) {
      vida = 11; o.visible = true
      for (let i = 0; i < n; i++) {
        if (e[i * 2 + 1] < 0.05) { const a = random() * TAU, r = Rs * 0.86 * sqrt(random()); p[i * 3] = r * sin(a); p[i * 3 + 2] = r * cos(a); p[i * 3 + 1] = piso(p[i * 3], p[i * 3 + 2]) + R * 0.02; e[i * 2 + 1] = 0.02 }
        const k = R * f * (0.35 + random() * 0.9); v[i * 3] += (random() - 0.5) * k * 0.9; v[i * 3 + 1] += k; v[i * 3 + 2] += (random() - 0.5) * k * 0.9
      }
    },
    mueve(dt, t) {
      if (!vida) return false
      vida = max(0, vida - dt); u.t.value = t; const fin = min(1, vida / 2.5), roce = exp(-dt * 1.1), cae = R * 0.085
      for (let i = 0; i < n; i++) {
        const a = i * 3, x = p[a], y = p[a + 1], z = p[a + 2], q = e[i * 2]
        // Remolino que sube por el centro y baja por las orillas, y un vaivén propio de cada pétalo.
        v[a] = v[a] * roce + (-z * 0.55 + sin(t * 1.3 + q * 40) * R * 0.10) * dt; v[a + 2] = v[a + 2] * roce + (x * 0.55 + cos(t * 1.1 + q * 60) * R * 0.10) * dt; v[a + 1] = v[a + 1] * roce - cae * (1.2 + q) * dt * 1.6
        let X = x + v[a] * dt, Y = y + v[a + 1] * dt, Z = z + v[a + 2] * dt
        const l = hypot(X, Y - cy, Z); if (l > Rs) { const w = Rs / l; X *= w; Z *= w; Y = cy + (Y - cy) * w; const nx = X / Rs, ny = (Y - cy) / Rs, nz = Z / Rs, s = v[a] * nx + v[a + 1] * ny + v[a + 2] * nz; if (s > 0) { v[a] -= 1.4 * s * nx; v[a + 1] -= 1.4 * s * ny; v[a + 2] -= 1.4 * s * nz } }
        const h = piso(X, Z) + R * 0.008; let ve = min(1, e[i * 2 + 1] + dt * 3)
        if (Y < h) { Y = h; v[a] *= 0.1; v[a + 2] *= 0.1; v[a + 1] = max(0, v[a + 1]); ve = max(0, e[i * 2 + 1] - dt * 0.25) }
        p[a] = X; p[a + 1] = Y; p[a + 2] = Z; e[i * 2 + 1] = min(ve, fin)
      }
      g.attributes.position.needsUpdate = g.attributes.dato.needsUpdate = true
      if (!vida) { o.visible = false; v.fill(0) }
      return true
    },
  }
}
// ---------- luciérnagas ----------
export function luciernagas({ R, n = 60, piso, color = '#ffe08a', r = 0.8, alto = 0.34 }) {
  const p = new Float32Array(n * 3), d = new Float32Array(n), g = new BufferGeometry()
  for (let i = 0; i < n; i++) { const a = random() * TAU, q = R * r * sqrt(random()), x = q * sin(a), z = q * cos(a); p.set([x, piso(x, z) + R * (0.02 + alto * random() ** 2), z], i * 3); d[i] = random() }
  g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('dato', new BufferAttribute(d, 1))
  const u = { t: { value: 0 }, noche: { value: 0 }, px: { value: 1 }, R: { value: R }, c: { value: new Color(color) } }
  const m = new ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, ...BRILLA,
    vertexShader: 'attribute float dato;uniform float t,px,R,noche;varying float vB;void main(){vec3 q=position+vec3(sin(t*.31+dato*40.),sin(t*.43+dato*70.)*.5,cos(t*.27+dato*90.))*R*.05;vB=noche*pow(max(0.,sin(t*(.55+dato*.5)+dato*50.)),2.);vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=px*step(.01,vB);}',
    fragmentShader: 'varying float vB;uniform vec3 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(c*vB*(exp(-r*7.)*.9+exp(-r*60.)*7.),1.);}' })
  const o = new Points(g, m); o.frustumCulled = false; o.renderOrder = 21
  return { o, u }
}
// En la portada cada esfera conserva su tamaño: el cambio entre niveles de detalle puede ser de golpe y así no se ven plantas a medio borrar.
export function corta(g) {
  for (const k of g.sale) { const [a, b, c, d] = k.tramo; k.tramo = [b * 0.985, b, d * 0.985, d]; for (const o of k.mallas) for (const m of [o.material, o.customDepthMaterial]) m?.uniforms.tramo.value.set(...k.tramo) }
  return g
}

// ---------- luz de luna ----------
// Más clara y menos azul que en las salas: aquí todo se ve chico y los morados deben seguir siendo morados.
const PLATA = new Color('#e2e4f0'), SERENO = new Color('#8f98b8')
export function luna(D, noche, k) {
  if (noche < 0.01) return
  D.sol.color.lerp(PLATA, 0.7 * noche); D.sol.intensity *= 1 + (k - 1) * noche
  const c = aire.cieloA.value, l = (c.r + c.g + c.b) / 3; c.r += (SERENO.r * l * 3.1 - c.r) * 0.65 * noche; c.g += (SERENO.g * l * 3.1 - c.g) * 0.65 * noche; c.b += (SERENO.b * l * 3.1 - c.b) * 0.65 * noche; c.multiplyScalar(1 + (k - 1) * noche)
}
