import { Color, DepthTexture, HalfFloatType, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector3, Vector4, WebGLRenderTarget } from 'three'
import { aire } from './vivo/materia.js'
// Cámara de la portada: fondo de la galería, resplandor, reflejo en la mesa y revelado.
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', TOPE = 4
export function lentilla(R) {
  const H = { type: HalfFloatType, depthBuffer: false }, rt = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4 }), fondo = new WebGLRenderTarget(2, 2, H), baja = Array.from({ length: 5 }, () => new WebGLRenderTarget(2, 2, H)), sube = Array.from({ length: 4 }, () => new WebGLRenderTarget(2, 2, H))
  const S = new Scene(), C = new OrthographicCamera(-1, 1, 1, -1, 0, 1), q = new Mesh(new PlaneGeometry(2, 2)); q.frustumCulled = false; S.add(q)
  const mat = (f, uniforms) => new ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: VS, fragmentShader: 'varying vec2 v;\n' + f })
  // Cada esfera: centro y radio en puntos de pantalla (y hacia arriba), y qué tanto se ve.
  const esf = { value: Array.from({ length: TOPE }, () => new Vector4(0, 0, 1, 0)) }, tin = { value: Array.from({ length: TOPE }, () => new Color(0, 0, 0)) }, tam = { value: new Vector2(1, 1) }, noche = { value: 0 }, t = { value: 0 }
  const mFondo = mat(`uniform vec4 esf[${TOPE}];uniform vec3 tin[${TOPE}];uniform vec2 tam;uniform float noche;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=v*tam;vec3 c=mix(vec3(.0042,.0075,.0070),vec3(.0090,.0150,.0148),smoothstep(0.,1.,v.y));c*=mix(1.,.55,noche);
 for(int i=0;i<${TOPE};i++){vec4 e=esf[i];if(e.w<=0.)continue;vec2 q=(p-e.xy)/e.z;float d=length(q);vec3 T=tin[i];
  // Halo del mundo sobre la pared.
  c+=T*(exp(-d*d*.62)*.060+exp(-d*d*.16)*.016)*e.w*mix(1.,.85,noche);
  // La mesa: charco de luz tibia, sombra de contacto y una cáustica suave que cruza el cristal.
  vec2 b=(p-vec2(e.x,e.y-1.10*e.z))/e.z;float el=dot(b*vec2(.72,2.9),b*vec2(.72,2.9));c+=(vec3(.060,.046,.030)*mix(1.,.25,noche)+T*.018)*exp(-el*1.15)*e.w*smoothstep(.25,-.05,b.y);
  vec2 k=(b-vec2(.42,-.10))*vec2(1.5,7.5);c+=(vec3(.16,.12,.075)*mix(1.,.0,noche)+T*mix(.05,.10,noche))*exp(-dot(k,k)*1.4)*e.w*(.75+.5*ns(b*vec2(9.,30.)));
  vec2 s=(b-vec2(0.,.005))*vec2(1.22,7.6);c*=1.-.86*exp(-dot(s,s)*.95)*e.w;}
 gl_FragColor=vec4(c,0.);}`, { esf, tin, tam, noche })
  const mB = mat('uniform sampler2D a;uniform vec2 px;vec4 s(float x,float y){return min(texture2D(a,v+vec2(x,y)*px),vec4(18.));}void main(){gl_FragColor=s(0.,0.)*.25+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125+(s(-2.,0.)+s(2.,0.)+s(0.,-2.)+s(0.,2.))*.0625;}', { a: { value: null }, px: { value: new Vector2() } })
  const mU = mat('uniform sampler2D a,b;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<8;i++){float g=float(i)*.7854;c+=texture2D(a,v+vec2(cos(g),sin(g))*px*1.4).rgb;}gl_FragColor=vec4(texture2D(b,v).rgb+(c/8.)*.85,1.);}', { a: { value: null }, b: { value: null }, px: { value: new Vector2() } })
  // Huella de la peana en pantalla: altura del centro, medio alto y medio ancho de la elipse, en radios de la esfera.
  const pie = { value: Array.from({ length: TOPE }, () => new Vector3(1.012, 0.255, 0.675)) }
  const u = { tex: { value: rt.texture }, luzB: { value: sube[0].texture }, suave1: { value: baja[1].texture }, suave0: { value: baja[0].texture }, fon: { value: fondo.texture }, pie, esf, tam, noche, t, velo: { value: 0 }, veloC: { value: new Color() } }
  const mF = mat(`uniform sampler2D tex,luzB,suave0,suave1,fon;uniform vec4 esf[${TOPE}];uniform vec3 pie[${TOPE}];uniform vec2 tam;uniform float noche,t,velo;uniform vec3 veloC;
vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec2 p=v*tam;vec4 T=texture2D(tex,v);vec3 c=T.rgb+texture2D(fon,v).rgb*(1.-clamp(T.a,0.,1.));
 // Reflejo en la mesa pulida: la imagen de arriba, volteada, cada vez más borrosa y tenue.
 for(int i=0;i<${TOPE};i++){vec4 e=esf[i];if(e.w<=0.)continue;float x=(p.x-e.x)/e.z;if(abs(x)>1.05)continue;
  // La peana es redonda: su orilla de enfrente toca la mesa más abajo que los lados.
  float yc=e.y-e.z*(pie[i].x+pie[i].y*sqrt(max(0.,1.-x*x/(pie[i].z*pie[i].z)))),d=(yc-p.y)/e.z;if(d<0.||d>.9)continue;vec2 w=vec2(p.x,yc+d*e.z)/tam;vec4 r=mix(texture2D(suave0,w),texture2D(suave1,w),smoothstep(.0,.30,d));c+=r.rgb*min(r.a,1.)*.34*exp(-d*3.8)*e.w;}
 c+=texture2D(luzB,v).rgb*mix(.040,.085,noche);c=aces(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c,smoothstep(0.,1.,c),.14);
 c=mix(c,veloC,velo);float gr=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(t)*61.,vec2(.06711056,.00583715))));c=pow(max(c,0.),vec3(1./2.2));c+=(gr-.5)*.014;gl_FragColor=vec4(c,1.);}`, u)
  const pasa = (m, d) => { q.material = m; R.setRenderTarget(d); R.render(S, C) }
  let w = 0, h = 0, antes = ''; const T = new Vector2(), m2 = (x) => Math.max(2, Math.floor(x))
  function talla() { R.getDrawingBufferSize(T); if (T.x === w && T.y === h) return; w = T.x; h = T.y; antes = ''; rt.setSize(w, h); fondo.setSize(m2(w / 2), m2(h / 2)); baja.forEach((b, i) => b.setSize(m2(w / 2 ** (i + 1)), m2(h / 2 ** (i + 1)))); sube.forEach((b, i) => b.setSize(m2(w / 2 ** (i + 1)), m2(h / 2 ** (i + 1)))) }
  return { u, pie: pie.value, esf: esf.value, tin: tin.value, tam: tam.value, rt,
    // Con más puntos por pantalla bastan dos muestras por punto para que las orillas se vean lisas.
    muestras(n) { aire.muestras.value = Math.max(1, n); if (rt.samples !== n) { rt.dispose(); rt.samples = n; antes = '' } },
    // limpia: borra todo; si no, cada mundo borra solo su propio lugar.
    empieza(limpia) {
      talla(); const k = [noche.value, ...esf.value.flatMap((e) => [e.x, e.y, e.z, e.w]), ...tin.value.map((c) => c.r)].map((x) => x.toFixed(2)).join(' ')
      if (k !== antes) { antes = k; pasa(mFondo, fondo) }
      R.setRenderTarget(rt); if (limpia) R.clear()
    },
    acaba() {
      for (let i = 0; i < 5; i++) { const a = i ? baja[i - 1] : rt; mB.uniforms.a.value = a.texture; mB.uniforms.px.value.set(1 / a.width, 1 / a.height); pasa(mB, baja[i]) }
      for (let i = 3; i >= 0; i--) { const a = i === 3 ? baja[4] : sube[i + 1]; mU.uniforms.a.value = a.texture; mU.uniforms.b.value = baja[i].texture; mU.uniforms.px.value.set(1 / a.width, 1 / a.height); pasa(mU, sube[i]) }
      pasa(mF, null)
    },
  }
}
