(()=>{var Lm=Object.defineProperty;var $f=(n,e)=>{for(var t in e)Lm(n,t,{get:e[t],enumerable:!0})};var Nd=0,hu=1,Ud=2;var ro=1,zd=2,hr=3,Jn=0,tn=1,cn=2,ai=0,pr=1,pu=2,mu=3,gu=4,gs=5;var so=100,Fd=101,Od=102,Bd=103,kd=104,ic=200,lo=201,Vd=202,Gd=203,vu=204,vs=205,Hd=206,Wd=207,jd=208,qd=209,Xd=210,Yd=211,Zd=212,Jd=213,$d=214,Pl=0,Il=1,Ll=2,Qo=3,Dl=4,Nl=5,Ul=6,zl=7,ac=0,Kd=1,Qd=2,pi=0,xu=1,bu=2,_u=3,yu=4,Su=5,Mu=6,wu=7,iu="attached",eh="detached",Au=300,co=301,mr=302,oc=303,rc=304,On=1e3,Vi=1001,Fl=1002,ln=1003,th=1004;var xs=1005;var Zt=1006,sc=1007;var Kt=1008;var mn=1009,Tu=1010,Eu=1011,gr=1012,lc=1013,Pi=1014,oi=1015,Vn=1016,cc=1017,uc=1018,uo=1020,Cu=35902,Ru=35899,Pu=1021,Iu=1022,Mn=1023,ca=1026,pa=1027,vr=1028,fc=1029,za=1030,dc=1031;var hc=1033,bs=33776,_s=33777,ys=33778,Ss=33779,pc=35840,mc=35841,gc=35842,vc=35843,xc=36196,bc=37492,_c=37496,yc=37488,Sc=37489,Ms=37490,Mc=37491,wc=37808,Ac=37809,Tc=37810,Ec=37811,Cc=37812,Rc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,Nc=37818,Uc=37819,zc=37820,Fc=37821,Oc=36492,Bc=36494,kc=36495,Vc=36283,Gc=36284,ws=36285,Hc=36286;var Jr=2300,Ol=2301,Cl=2302,au=2303,ou=2400,ru=2401,su=2402;var nh=3200,As=3201;var Ts=0,ih=1,Ii="",hn="srgb",ua="srgb-linear",$r="linear",Ot="srgb";var Rl=7680;var ah=519,oh=512,rh=513,sh=514,Lu=515,lh=516,ch=517,Du=518,Nu=519,uh=35044,Wc=35048;var ma="300 es",fi=2e3,er=2001;function Dm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Nm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fh(){let n=Kr("canvas");return n.style.display="block",n}var Kf={},tr=null;function Uu(...n){let e="THREE."+n.shift();tr?tr("log",e,...n):console.log(e,...n)}function dh(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=dh(n);let e="THREE."+n.shift();if(tr)tr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function pt(...n){n=dh(n);let e="THREE."+n.shift();if(tr)tr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function no(...n){let e=n.join(" ");e in Kf||(Kf[e]=!0,lt(...n))}function hh(n,e,t){return new Promise(function(i,a){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var ph={[Pl]:Pl,[Ll]:Ul,[Dl]:Dl,[Qo]:Nl,[Il]:Il,[Ul]:Ll,[zl]:zl,[Nl]:Qo},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let o=a.indexOf(t);o!==-1&&a.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let o=0,r=a.length;o<r;o++)a[o].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qf=1234567,Yr=Math.PI/180,nr=180/Math.PI;function fo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function bt(n,e,t){return Math.max(e,Math.min(t,n))}function zu(n,e){return(n%e+e)%e}function Um(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function zm(n,e,t){return n!==e?(t-n)/(e-n):0}function Zr(n,e,t){return(1-t)*n+t*e}function Fm(n,e,t,i){return Zr(n,e,1-Math.exp(-t*i))}function Om(n,e=1){return e-Math.abs(zu(n,e*2)-e)}function Bm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function km(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Vm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gm(n,e){return n+Math.random()*(e-n)}function Hm(n){return n*(.5-Math.random())}function Wm(n){n!==void 0&&(Qf=n);let e=Qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jm(n){return n*Yr}function qm(n){return n*nr}function Xm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ym(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Fu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zm(n,e,t,i,a){let o=Math.cos,r=Math.sin,s=o(t/2),l=r(t/2),c=o((e+i)/2),u=r((e+i)/2),d=o((e-i)/2),f=r((e-i)/2),h=o((i-e)/2),p=r((i-e)/2);switch(a){case"XYX":n.set(s*u,l*d,l*f,s*c);break;case"YZY":n.set(l*f,s*u,l*d,s*c);break;case"ZXZ":n.set(l*d,l*f,s*u,s*c);break;case"XZX":n.set(s*u,l*p,l*h,s*c);break;case"YXY":n.set(l*h,s*u,l*p,s*c);break;case"ZYZ":n.set(l*p,l*h,s*u,s*c);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Ou(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mh(n,e){if(e.constructor===Float32Array)return n;let t=Ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function gh(n,e){if(e.constructor===Float32Array)return n;let t=Ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ji={DEG2RAD:Yr,RAD2DEG:nr,generateUUID:fo,clamp:bt,euclideanModulo:zu,mapLinear:Um,inverseLerp:zm,lerp:Zr,damp:Fm,pingpong:Om,smoothstep:Bm,smootherstep:km,randInt:Vm,randFloat:Gm,randFloatSpread:Hm,seededRandom:Wm,degToRad:jm,radToDeg:qm,isPowerOfTwo:Xm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Fu,setQuaternionFromProperEuler:Zm,normalize:gh,denormalize:mh},qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*a+e.x,this.y=o*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,o,r,s){let l=i[a+0],c=i[a+1],u=i[a+2],d=i[a+3],f=o[r+0],h=o[r+1],p=o[r+2],v=o[r+3];if(d!==v||l!==f||c!==h||u!==p){let g=l*f+c*h+u*p+d*v;g<0&&(f=-f,h=-h,p=-p,v=-v,g=-g);let m=1-s;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);m=Math.sin(m*x)/y,s=Math.sin(s*x)/y,l=l*m+f*s,c=c*m+h*s,u=u*m+p*s,d=d*m+v*s}else{l=l*m+f*s,c=c*m+h*s,u=u*m+p*s,d=d*m+v*s;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,a,o,r){let s=i[a],l=i[a+1],c=i[a+2],u=i[a+3],d=o[r],f=o[r+1],h=o[r+2],p=o[r+3];return e[t]=s*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-s*h,e[t+2]=c*p+u*h+s*f-l*d,e[t+3]=u*p-s*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,o=e._z,r=e._order,s=Math.cos,l=Math.sin,c=s(i/2),u=s(a/2),d=s(o/2),f=l(i/2),h=l(a/2),p=l(o/2);switch(r){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],o=t[8],r=t[1],s=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+s+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(o-c)*h,this._z=(r-a)*h}else if(i>s&&i>d){let h=2*Math.sqrt(1+i-s-d);this._w=(u-l)/h,this._x=.25*h,this._y=(a+r)/h,this._z=(o+c)/h}else if(s>d){let h=2*Math.sqrt(1+s-i-d);this._w=(o-c)/h,this._x=(a+r)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-s);this._w=(r-a)/h,this._x=(o+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,o=e._z,r=e._w,s=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*s+a*c-o*l,this._y=a*u+r*l+o*s-i*c,this._z=o*u+r*c+i*l-a*s,this._w=r*u-i*s-a*l-o*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,o=e._z,r=e._w,s=this.dot(e);s<0&&(i=-i,a=-a,o=-o,r=-r,s=-s);let l=1-t;if(s<.9995){let c=Math.acos(s),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*a,this.y=o[1]*t+o[4]*i+o[7]*a,this.z=o[2]*t+o[5]*i+o[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*a+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*a+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*a+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*a+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,o=e.x,r=e.y,s=e.z,l=e.w,c=2*(r*a-s*i),u=2*(s*t-o*a),d=2*(o*i-r*t);return this.x=t+l*c+r*d-s*u,this.y=i+l*u+s*c-o*d,this.z=a+l*d+o*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*a,this.y=o[1]*t+o[5]*i+o[9]*a,this.z=o[2]*t+o[6]*i+o[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,o=e.z,r=t.x,s=t.y,l=t.z;return this.x=a*l-o*s,this.y=o*r-i*l,this.z=i*s-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return N0.copy(this).projectOnVector(e),this.sub(N0)}reflect(e){return this.sub(N0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},N0=new X,ed=new In,xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,a,o,r,s,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,o,r,s,l,c)}set(e,t,i,a,o,r,s,l,c){let u=this.elements;return u[0]=e,u[1]=a,u[2]=s,u[3]=t,u[4]=o,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,o=this.elements,r=i[0],s=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],v=a[0],g=a[3],m=a[6],x=a[1],y=a[4],M=a[7],S=a[2],w=a[5],b=a[8];return o[0]=r*v+s*x+l*S,o[3]=r*g+s*y+l*w,o[6]=r*m+s*M+l*b,o[1]=c*v+u*x+d*S,o[4]=c*g+u*y+d*w,o[7]=c*m+u*M+d*b,o[2]=f*v+h*x+p*S,o[5]=f*g+h*y+p*w,o[8]=f*m+h*M+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*s*c-i*o*u+i*s*l+a*o*c-a*r*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=u*r-s*c,f=s*l-u*o,h=c*o-r*l,p=t*d+i*f+a*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=d*v,e[1]=(a*c-u*i)*v,e[2]=(s*i-a*r)*v,e[3]=f*v,e[4]=(u*t-a*l)*v,e[5]=(a*o-s*t)*v,e[6]=h*v,e[7]=(i*l-c*t)*v,e[8]=(r*t-i*o)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,o,r,s){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*s)+r+e,-a*c,a*l,-a*(-c*r+l*s)+s+t,0,0,1),this}scale(e,t){return no("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(U0.makeScale(e,t)),this}rotate(e){return no("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(U0.makeRotation(-e)),this}translate(e,t){return no("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(U0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},U0=new xt,td=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nd=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jm(){let n={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(a,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ot&&(a.r=la(a.r),a.g=la(a.g),a.b=la(a.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[o].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ot&&(a.r=Ko(a.r),a.g=Ko(a.g),a.b=Ko(a.b))),a},workingToColorSpace:function(a,o){return this.convert(a,this.workingColorSpace,o)},colorSpaceToWorking:function(a,o){return this.convert(a,o,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ii?$r:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,o=this.workingColorSpace){return a.fromArray(this.spaces[o].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,o,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ua]:{primaries:e,whitePoint:i,transfer:$r,toXYZ:td,fromXYZ:nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:td,fromXYZ:nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var At=Jm();function la(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zo,Bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zo===void 0&&(zo=Kr("canvas")),zo.width=e.width,zo.height=e.height;let a=zo.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=zo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),o=a.data;for(let r=0;r<o.length;r++)o[r]=la(o[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(la(t[i]/255)*255):t[i]=la(t[i]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$m=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=fo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let o;if(Array.isArray(a)){o=[];for(let r=0,s=a.length;r<s;r++)a[r].isDataTexture?o.push(z0(a[r].image)):o.push(z0(a[r]))}else o=z0(a);i.url=o}return t||(e.images[this.uuid]=i),i}};function z0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var Km=0,F0=new X,vn=class n extends Gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Vi,a=Vi,o=Zt,r=Kt,s=Mn,l=mn,c=n.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=fo(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(F0).x}get height(){return this.source.getSize(F0).y}get depth(){return this.source.getSize(F0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Au;vn.DEFAULT_ANISOTROPY=1;var st=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,o,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(h+1)/2,S=(m+1)/2,w=(u+f)/4,b=(d+v)/4,T=(p+g)/4;return y>M&&y>S?y<.01?(i=0,a=.707106781,o=.707106781):(i=Math.sqrt(y),a=w/i,o=b/i):M>S?M<.01?(i=.707106781,a=0,o=.707106781):(a=Math.sqrt(M),i=w/a,o=T/a):S<.01?(i=.707106781,a=.707106781,o=0):(o=Math.sqrt(S),i=b/o,a=T/o),this.set(i,a,o,t),this}let x=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-v)/x,this.z=(f-u)/x,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=new vn({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,o=this.textures.length;a<o;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends kl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qr=class extends vn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=ln,this.minFilter=ln,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends vn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=ln,this.minFilter=ln,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,a,o,r,s,l,c,u,d,f,h,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,o,r,s,l,c,u,d,f,h,p,v,g)}set(e,t,i,a,o,r,s,l,c,u,d,f,h,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=a,m[1]=o,m[5]=r,m[9]=s,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/Fo.setFromMatrixColumn(e,0).length(),o=1/Fo.setFromMatrixColumn(e,1).length(),r=1/Fo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,o=e.z,r=Math.cos(i),s=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let f=r*u,h=r*d,p=s*u,v=s*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-v*c,t[9]=-s*l,t[2]=v-f*c,t[6]=p+h*c,t[10]=r*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,p=c*u,v=c*d;t[0]=f+v*s,t[4]=p*s-h,t[8]=r*c,t[1]=r*d,t[5]=r*u,t[9]=-s,t[2]=h*s-p,t[6]=v+f*s,t[10]=r*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,p=c*u,v=c*d;t[0]=f-v*s,t[4]=-r*d,t[8]=p+h*s,t[1]=h+p*s,t[5]=r*u,t[9]=v-f*s,t[2]=-r*c,t[6]=s,t[10]=r*l}else if(e.order==="ZYX"){let f=r*u,h=r*d,p=s*u,v=s*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=h*c-p,t[2]=-c,t[6]=s*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,h=r*c,p=s*l,v=s*c;t[0]=l*u,t[4]=v-f*d,t[8]=p*d+h,t[1]=d,t[5]=r*u,t[9]=-s*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-v*d}else if(e.order==="XZY"){let f=r*l,h=r*c,p=s*l,v=s*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=r*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=s*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qm,e,e1)}lookAt(e,t,i){let a=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Aa.crossVectors(i,ei),Aa.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Aa.crossVectors(i,ei)),Aa.normalize(),il.crossVectors(ei,Aa),a[0]=Aa.x,a[4]=il.x,a[8]=ei.x,a[1]=Aa.y,a[5]=il.y,a[9]=ei.y,a[2]=Aa.z,a[6]=il.z,a[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,o=this.elements,r=i[0],s=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],y=i[7],M=i[11],S=i[15],w=a[0],b=a[4],T=a[8],D=a[12],N=a[1],E=a[5],P=a[9],_=a[13],C=a[2],R=a[6],I=a[10],U=a[14],H=a[3],L=a[7],F=a[11],G=a[15];return o[0]=r*w+s*N+l*C+c*H,o[4]=r*b+s*E+l*R+c*L,o[8]=r*T+s*P+l*I+c*F,o[12]=r*D+s*_+l*U+c*G,o[1]=u*w+d*N+f*C+h*H,o[5]=u*b+d*E+f*R+h*L,o[9]=u*T+d*P+f*I+h*F,o[13]=u*D+d*_+f*U+h*G,o[2]=p*w+v*N+g*C+m*H,o[6]=p*b+v*E+g*R+m*L,o[10]=p*T+v*P+g*I+m*F,o[14]=p*D+v*_+g*U+m*G,o[3]=x*w+y*N+M*C+S*H,o[7]=x*b+y*E+M*R+S*L,o[11]=x*T+y*P+M*I+S*F,o[15]=x*D+y*_+M*U+S*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],o=e[12],r=e[1],s=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],v=e[7],g=e[11],m=e[15],x=l*h-c*f,y=s*h-c*d,M=s*f-l*d,S=r*h-c*u,w=r*f-l*u,b=r*d-s*u;return t*(v*x-g*y+m*M)-i*(p*x-g*S+m*w)+a*(p*y-v*S+m*b)-o*(p*M-v*w+g*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],o=e[1],r=e[5],s=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-s*c)-i*(o*u-s*l)+a*(o*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],v=e[13],g=e[14],m=e[15],x=t*s-i*r,y=t*l-a*r,M=t*c-o*r,S=i*l-a*s,w=i*c-o*s,b=a*c-o*l,T=u*v-d*p,D=u*g-f*p,N=u*m-h*p,E=d*g-f*v,P=d*m-h*v,_=f*m-h*g,C=x*_-y*P+M*E+S*N-w*D+b*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=(s*_-l*P+c*E)*R,e[1]=(a*P-i*_-o*E)*R,e[2]=(v*b-g*w+m*S)*R,e[3]=(f*w-d*b-h*S)*R,e[4]=(l*N-r*_-c*D)*R,e[5]=(t*_-a*N+o*D)*R,e[6]=(g*M-p*b-m*y)*R,e[7]=(u*b-f*M+h*y)*R,e[8]=(r*P-s*N+c*T)*R,e[9]=(i*N-t*P-o*T)*R,e[10]=(p*w-v*M+m*x)*R,e[11]=(d*M-u*w-h*x)*R,e[12]=(s*D-r*E-l*T)*R,e[13]=(t*E-i*D+a*T)*R,e[14]=(v*y-p*S-g*x)*R,e[15]=(u*S-d*y+f*x)*R,this}scale(e){let t=this.elements,i=e.x,a=e.y,o=e.z;return t[0]*=i,t[4]*=a,t[8]*=o,t[1]*=i,t[5]*=a,t[9]*=o,t[2]*=i,t[6]*=a,t[10]*=o,t[3]*=i,t[7]*=a,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),o=1-i,r=e.x,s=e.y,l=e.z,c=o*r,u=o*s;return this.set(c*r+i,c*s-a*l,c*l+a*s,0,c*s+a*l,u*s+i,u*l-a*r,0,c*l-a*s,u*l+a*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,o,r){return this.set(1,i,o,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,o=t._x,r=t._y,s=t._z,l=t._w,c=o+o,u=r+r,d=s+s,f=o*c,h=o*u,p=o*d,v=r*u,g=r*d,m=s*d,x=l*c,y=l*u,M=l*d,S=i.x,w=i.y,b=i.z;return a[0]=(1-(v+m))*S,a[1]=(h+M)*S,a[2]=(p-y)*S,a[3]=0,a[4]=(h-M)*w,a[5]=(1-(f+m))*w,a[6]=(g+x)*w,a[7]=0,a[8]=(p+y)*b,a[9]=(g-x)*b,a[10]=(1-(f+v))*b,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let r=Fo.set(a[0],a[1],a[2]).length(),s=Fo.set(a[4],a[5],a[6]).length(),l=Fo.set(a[8],a[9],a[10]).length();o<0&&(r=-r),Si.copy(this);let c=1/r,u=1/s,d=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,t.setFromRotationMatrix(Si),i.x=r,i.y=s,i.z=l,this}makePerspective(e,t,i,a,o,r,s=fi,l=!1){let c=this.elements,u=2*o/(t-e),d=2*o/(i-a),f=(t+e)/(t-e),h=(i+a)/(i-a),p,v;if(l)p=o/(r-o),v=r*o/(r-o);else if(s===fi)p=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(s===er)p=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,o,r,s=fi,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-a),f=-(t+e)/(t-e),h=-(i+a)/(i-a),p,v;if(l)p=1/(r-o),v=r/(r-o);else if(s===fi)p=-2/(r-o),v=-(r+o)/(r-o);else if(s===er)p=-1/(r-o),v=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Fo=new X,Si=new rt,Qm=new X(0,0,0),e1=new X(1,1,1),Aa=new X,il=new X,ei=new X,id=new rt,ad=new In,di=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,o=a[0],r=a[4],s=a[8],l=a[1],c=a[5],u=a[9],d=a[2],f=a[6],h=a[10];switch(t){case"XYZ":this._y=Math.asin(bt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(s,h));break;case"XZY":this._z=Math.asin(-bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-u,h),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(id,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ad.setFromEuler(this),this.setFromQuaternion(ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},t1=0,od=new X,Oo=new In,na=new rt,al=new X,Vr=new X,n1=new X,i1=new In,rd=new X(1,0,0),sd=new X(0,1,0),ld=new X(0,0,1),cd={type:"added"},a1={type:"removed"},Bo={type:"childadded",child:null},O0={type:"childremoved",child:null},Ln=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new di,i=new In,a=new X(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new rt},normalMatrix:{value:new xt}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.premultiply(Oo),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(sd,e)}rotateZ(e){return this.rotateOnAxis(ld,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(sd,e)}translateZ(e){return this.translateOnAxis(ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(na.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?al.copy(e):al.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?na.lookAt(Vr,al,this.up):na.lookAt(al,Vr,this.up),this.quaternion.setFromRotationMatrix(na),a&&(na.extractRotation(a.matrixWorld),Oo.setFromRotationMatrix(na),this.quaternion.premultiply(Oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cd),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a1),O0.child=e,this.dispatchEvent(O0),O0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),na.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),na.multiply(e.parent.matrixWorld)),e.applyMatrix4(na),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cd),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let o=0,r=a.length;o<r;o++)a[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,n1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,i1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,a=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*a,o[13]+=i-o[1]*t-o[5]*i-o[9]*a,o[14]+=a-o[2]*t-o[6]*i-o[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(s=>({...s})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function o(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=o(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(o(e.materials,this.material[l]));a.material=s}else a.material=o(e.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];a.animations.push(o(e.animations,l))}}if(t){let s=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),d=r(e.shapes),f=r(e.skeletons),h=r(e.animations),p=r(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=a,i;function r(s){let l=[];for(let c in s){let u=s[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new X(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},o1={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,o=null,r=null,s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&o!==null&&(a=o),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(o1)))}return s!==null&&(s.visible=a!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ta={h:0,s:0,l:0},ol={h:0,s:0,l:0};function B0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=At.workingColorSpace){if(e=zu(e,1),t=bt(t,0,1),i=bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=B0(r,o,e+1/3),this.g=B0(r,o,e),this.b=B0(r,o,e-1/3)}return At.colorSpaceToWorking(this,a),this}setStyle(e,t=hn){function i(o){o!==void 0&&parseFloat(o)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=a[1],s=a[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=a[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let i=vh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}copyLinearToSRGB(e){return this.r=Ko(e.r),this.g=Ko(e.g),this.b=Ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return At.workingToColorSpace(Fn.copy(this),e),Math.round(bt(Fn.r*255,0,255))*65536+Math.round(bt(Fn.g*255,0,255))*256+Math.round(bt(Fn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Fn.copy(this),t);let i=Fn.r,a=Fn.g,o=Fn.b,r=Math.max(i,a,o),s=Math.min(i,a,o),l,c,u=(s+r)/2;if(s===r)l=0,c=0;else{let d=r-s;switch(c=u<=.5?d/(r+s):d/(2-r-s),r){case i:l=(a-o)/d+(a<o?6:0);break;case a:l=(o-i)/d+2;break;case o:l=(i-a)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=hn){At.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,i=Fn.g,a=Fn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Ta),this.setHSL(Ta.h+e,Ta.s+t,Ta.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ta),e.getHSL(ol);let i=Zr(Ta.h,ol.h,t),a=Zr(Ta.s,ol.s,t),o=Zr(Ta.l,ol.l,t);return this.setHSL(i,a,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*a,this.g=o[1]*t+o[4]*i+o[7]*a,this.b=o[2]*t+o[5]*i+o[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ve;Ve.NAMES=vh;var es=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pn=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new X,ia=new X,k0=new X,aa=new X,ko=new X,Vo=new X,ud=new X,V0=new X,G0=new X,H0=new X,W0=new st,j0=new st,q0=new st,Pa=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Mi.subVectors(e,t),a.cross(Mi);let o=a.lengthSq();return o>0?a.multiplyScalar(1/Math.sqrt(o)):a.set(0,0,0)}static getBarycoord(e,t,i,a,o){Mi.subVectors(a,t),ia.subVectors(i,t),k0.subVectors(e,t);let r=Mi.dot(Mi),s=Mi.dot(ia),l=Mi.dot(k0),c=ia.dot(ia),u=ia.dot(k0),d=r*c-s*s;if(d===0)return o.set(0,0,0),null;let f=1/d,h=(c*l-s*u)*f,p=(r*u-s*l)*f;return o.set(1-h-p,p,h)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,aa)===null?!1:aa.x>=0&&aa.y>=0&&aa.x+aa.y<=1}static getInterpolation(e,t,i,a,o,r,s,l){return this.getBarycoord(e,t,i,a,aa)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,aa.x),l.addScaledVector(r,aa.y),l.addScaledVector(s,aa.z),l)}static getInterpolatedAttribute(e,t,i,a,o,r){return W0.setScalar(0),j0.setScalar(0),q0.setScalar(0),W0.fromBufferAttribute(e,t),j0.fromBufferAttribute(e,i),q0.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(W0,o.x),r.addScaledVector(j0,o.y),r.addScaledVector(q0,o.z),r}static isFrontFacing(e,t,i,a){return Mi.subVectors(i,t),ia.subVectors(e,t),Mi.cross(ia).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),ia.subVectors(this.a,this.b),Mi.cross(ia).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,o=this.c,r,s;ko.subVectors(a,i),Vo.subVectors(o,i),V0.subVectors(e,i);let l=ko.dot(V0),c=Vo.dot(V0);if(l<=0&&c<=0)return t.copy(i);G0.subVectors(e,a);let u=ko.dot(G0),d=Vo.dot(G0);if(u>=0&&d<=u)return t.copy(a);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(i).addScaledVector(ko,r);H0.subVectors(e,o);let h=ko.dot(H0),p=Vo.dot(H0);if(p>=0&&h<=p)return t.copy(o);let v=h*c-l*p;if(v<=0&&c>=0&&p<=0)return s=c/(c-p),t.copy(i).addScaledVector(Vo,s);let g=u*p-h*d;if(g<=0&&d-u>=0&&h-p>=0)return ud.subVectors(o,a),s=(d-u)/(d-u+(h-p)),t.copy(a).addScaledVector(ud,s);let m=1/(g+v+f);return r=v*m,s=f*m,t.copy(i).addScaledVector(ko,r).addScaledVector(Vo,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,s=o.count;r<s;r++)e.isMesh===!0?e.getVertexPosition(r,wi):wi.fromBufferAttribute(o,r),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rl.copy(i.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}let a=e.children;for(let o=0,r=a.length;o<r;o++)this.expandByObject(a[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),sl.subVectors(this.max,Gr),Go.subVectors(e.a,Gr),Ho.subVectors(e.b,Gr),Wo.subVectors(e.c,Gr),Ea.subVectors(Ho,Go),Ca.subVectors(Wo,Ho),Ka.subVectors(Go,Wo);let t=[0,-Ea.z,Ea.y,0,-Ca.z,Ca.y,0,-Ka.z,Ka.y,Ea.z,0,-Ea.x,Ca.z,0,-Ca.x,Ka.z,0,-Ka.x,-Ea.y,Ea.x,0,-Ca.y,Ca.x,0,-Ka.y,Ka.x,0];return!X0(t,Go,Ho,Wo,sl)||(t=[1,0,0,0,1,0,0,0,1],!X0(t,Go,Ho,Wo,sl))?!1:(ll.crossVectors(Ea,Ca),t=[ll.x,ll.y,ll.z],X0(t,Go,Ho,Wo,sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new X,new X,new X,new X,new X,new X,new X,new X],wi=new X,rl=new Ti,Go=new X,Ho=new X,Wo=new X,Ea=new X,Ca=new X,Ka=new X,Gr=new X,sl=new X,ll=new X,Qa=new X;function X0(n,e,t,i,a){for(let o=0,r=n.length-3;o<=r;o+=3){Qa.fromArray(n,o);let s=a.x*Math.abs(Qa.x)+a.y*Math.abs(Qa.y)+a.z*Math.abs(Qa.z),l=e.dot(Qa),c=t.dot(Qa),u=i.dot(Qa);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>s)return!1}return!0}var sa=r1();function r1(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,a[l]=24,a[l|256]=24):(i[l]=31744,i[l|256]=64512,a[l]=13,a[l|256]=13)}let o=new Uint32Array(2048),r=new Uint32Array(64),s=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,o[l]=c|u}for(let l=1024;l<2048;++l)o[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(s[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:a,mantissaTable:o,exponentTable:r,offsetTable:s}}function s1(n){Math.abs(n)>65504&&lt("DataUtils.toHalfFloat(): Value out of range."),n=bt(n,-65504,65504),sa.floatView[0]=n;let e=sa.uint32View[0],t=e>>23&511;return sa.baseTable[t]+((e&8388607)>>sa.shiftTable[t])}function l1(n){let e=n>>10;return sa.uint32View[0]=sa.mantissaTable[sa.offsetTable[e]+(n&1023)]+sa.exponentTable[e],sa.floatView[0]}var ts=class{static toHalfFloat(e){return s1(e)}static fromHalfFloat(e){return l1(e)}},dn=new X,cl=new qe,c1=0,Xe=class extends Gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uh,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?Ou(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,o=this.itemSize;a<o;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gh(e,this.array)}};var ns=class extends Xe{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var is=class extends Xe{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Bt=class extends Xe{constructor(e,t,i){super(new Float32Array(e),t,i)}},u1=new Ti,Hr=new X,Y0=new X,ni=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):u1.setFromPoints(e).getCenter(i);let a=0;for(let o=0,r=e.length;o<r;o++)a=Math.max(a,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Hr,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Y0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Y0)),this.expandByPoint(Hr.copy(e.center).sub(Y0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},f1=0,ui=new rt,Z0=new Ln,jo=new X,ti=new Ti,Wr=new Ti,Sn=new X,It=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dm(e)?is:ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new xt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return Z0.lookAt(e),Z0.updateMatrix(),this.applyMatrix4(Z0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jo).negate(),this.translate(jo.x,jo.y,jo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,o=e.length;a<o;a++){let r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let o=e[a];t.setXYZ(a,o.x,o.y,o.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let o=t[i];ti.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let s=t[o];Wr.setFromBufferAttribute(s),this.morphTargetsRelative?(Sn.addVectors(ti.min,Wr.min),ti.expandByPoint(Sn),Sn.addVectors(ti.max,Wr.max),ti.expandByPoint(Sn)):(ti.expandByPoint(Wr.min),ti.expandByPoint(Wr.max))}ti.getCenter(i);let a=0;for(let o=0,r=e.count;o<r;o++)Sn.fromBufferAttribute(e,o),a=Math.max(a,i.distanceToSquared(Sn));if(t)for(let o=0,r=t.length;o<r;o++){let s=t[o],l=this.morphTargetsRelative;for(let c=0,u=s.count;c<u;c++)Sn.fromBufferAttribute(s,c),l&&(jo.fromBufferAttribute(e,c),Sn.add(jo)),a=Math.max(a,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,o=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let s=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)s[D]=new X,l[D]=new X;let u=new X,d=new X,f=new X,h=new qe,p=new qe,v=new qe,g=new X,m=new X;function x(D,N,E){c[D]=c[N]=c[E]=1,u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,N),f.fromBufferAttribute(i,E),h.fromBufferAttribute(o,D),p.fromBufferAttribute(o,N),v.fromBufferAttribute(o,E),d.sub(u),f.sub(u),p.sub(h),v.sub(h);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(P),s[D].add(g),s[N].add(g),s[E].add(g),l[D].add(m),l[N].add(m),l[E].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,N=y.length;D<N;++D){let E=y[D],P=E.start,_=E.count;for(let C=P,R=P+_;C<R;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let M=new X,S=new X,w=new X,b=new X;function T(D){w.fromBufferAttribute(a,D),b.copy(w);let N=s[D];M.copy(N),M.sub(w.multiplyScalar(w.dot(N))).normalize(),S.crossVectors(b,N);let P=S.dot(l[D])<0?-1:1;r.setXYZW(D,M.x,M.y,M.z,P)}for(let D=0,N=i.count;D<N;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xe(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let a=new X,o=new X,r=new X,s=new X,l=new X,c=new X,u=new X,d=new X;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);a.fromBufferAttribute(t,p),o.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),u.subVectors(r,o),d.subVectors(a,o),u.cross(d),s.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),s.add(u),l.add(u),c.add(u),i.setXYZ(p,s.x,s.y,s.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)a.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,o),d.subVectors(a,o),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(s,l){let c=s.array,u=s.itemSize,d=s.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let v=0,g=l.length;v<g;v++){s.isInterleavedBufferAttribute?h=l[v]*s.data.stride+s.offset:h=l[v]*u;for(let m=0;m<u;m++)f[p++]=c[h++]}return new Xe(f,u,d)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let s in a){let l=a[s],c=e(l,i);t.setAttribute(s,c)}let o=this.morphAttributes;for(let s in o){let l=[],c=o[s];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let s=0,l=r.length;s<l;s++){let c=r[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(a[l]=u,o=!0)}o&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(t))}let o=e.morphAttributes;for(let c in o){let u=[],d=o[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var J0=new X,d1=new X,h1=new xt,Ai=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=J0.subVectors(i,t).cross(d1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(J0),o=this.normal.dot(a);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||h1.getNormalMatrix(e),a=this.coplanarPoint(J0).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},p1=0,hi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=pr,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=vs,this.blendEquation=so,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(o){let r=[];for(let s in o){let l=o[s];delete l.metadata,r.push(l)}return r}if(t){let o=a(e.textures),r=a(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ai().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let o=0;o!==a;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ra=new X,$0=new X,ul=new X,fl=new X,Ei=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ra)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ra.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ra.copy(this.origin).addScaledVector(this.direction,t),ra.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){$0.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),fl.copy(this.origin).sub($0);let o=e.distanceTo(t)*.5,r=-this.direction.dot(ul),s=fl.dot(this.direction),l=-fl.dot(ul),c=fl.lengthSq(),u=Math.abs(1-r*r),d,f,h,p;if(u>0)if(d=r*l-s,f=r*s-l,p=o*u,d>=0)if(f>=-p)if(f<=p){let v=1/u;d*=v,f*=v,h=d*(d+r*f+2*s)+f*(r*d+f+2*l)+c}else f=o,d=Math.max(0,-(r*f+s)),h=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(r*f+s)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-r*o+s)),f=d>0?-o:Math.min(Math.max(-o,-l),o),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-o,-l),o),h=f*(f+2*l)+c):(d=Math.max(0,-(r*o+s)),f=d>0?o:Math.min(Math.max(-o,-l),o),h=-d*d+f*(f+2*l)+c);else f=r>0?-o:o,d=Math.max(0,-(r*f+s)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy($0).addScaledVector(ul,f),h}intersectSphere(e,t){if(e.radius<0)return null;ra.subVectors(e.center,this.origin);let i=ra.dot(this.direction),a=ra.dot(ra)-i*i,o=e.radius*e.radius;if(a>o)return null;let r=Math.sqrt(o-a),s=i-r,l=i+r;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,o,r,s,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,a=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,a=(e.min.x-f.x)*c),u>=0?(o=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),i>r||o>a||((o>i||isNaN(i))&&(i=o),(r<a||isNaN(a))&&(a=r),d>=0?(s=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(s=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||s>a)||((s>i||i!==i)&&(i=s),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,ra)!==null}intersectTriangle(e,t,i,a,o){let r=this.origin,s=this.direction,l=s.x,c=s.y,u=s.z,d=e.x-r.x,f=e.y-r.y,h=e.z-r.z,p=t.x-r.x,v=t.y-r.y,g=t.z-r.z,m=i.x-r.x,x=i.y-r.y,y=i.z-r.z,M=Math.abs(l),S=Math.abs(c),w=Math.abs(u),b,T,D,N,E,P,_,C,R,I,U,H;if(M>=S&&M>=w?(D=l,P=d,R=p,H=m,l>=0?(b=c,T=u,N=f,E=h,_=v,C=g,I=x,U=y):(b=u,T=c,N=h,E=f,_=g,C=v,I=y,U=x)):S>=w?(D=c,P=f,R=v,H=x,c>=0?(b=u,T=l,N=h,E=d,_=g,C=p,I=y,U=m):(b=l,T=u,N=d,E=h,_=p,C=g,I=m,U=y)):(D=u,P=h,R=g,H=y,u>=0?(b=l,T=c,N=d,E=f,_=p,C=v,I=m,U=x):(b=c,T=l,N=f,E=d,_=v,C=p,I=x,U=m)),D===0)return null;let L=b/D,F=T/D,G=1/D,j=N-L*P,J=E-F*P,W=_-L*R,ee=C-F*R,ie=I-L*H,_e=U-F*H,le=ie*ee-_e*W,re=j*_e-J*ie,pe=W*J-ee*j;if(a){if(le<0||re<0||pe<0)return null}else if((le<0||re<0||pe<0)&&(le>0||re>0||pe>0))return null;let Se=le+re+pe;if(Se===0)return null;let Me=G*(le*P+re*R+pe*H);return(Se>0?Me<0:Me>0)?null:this.at(Me/Se,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rr=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fd=new rt,eo=new Ei,dl=new ni,dd=new X,hl=new X,pl=new X,ml=new X,K0=new X,gl=new X,hd=new X,vl=new X,ut=class extends Ln{constructor(e=new It,t=new rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=a.length;o<r;o++){let s=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let s=this.morphTargetInfluences;if(o&&s){gl.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let u=s[l],d=o[l];u!==0&&(K0.fromBufferAttribute(d,e),r?gl.addScaledVector(K0,u):gl.addScaledVector(K0.sub(t),u))}t.add(gl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,o=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(o),eo.copy(e.ray).recast(e.near),!(dl.containsPoint(eo.origin)===!1&&(eo.intersectSphere(dl,dd)===null||eo.origin.distanceToSquared(dd)>(e.far-e.near)**2))&&(fd.copy(o).invert(),eo.copy(e.ray).applyMatrix4(fd),!(i.boundingBox!==null&&eo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,eo)))}_computeIntersections(e,t,i){let a,o=this.geometry,r=this.material,s=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,h=o.drawRange;if(s!==null)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=r[g.materialIndex],x=Math.max(g.start,h.start),y=Math.min(s.count,Math.min(g.start+g.count,h.start+h.count));for(let M=x,S=y;M<S;M+=3){let w=s.getX(M),b=s.getX(M+1),T=s.getX(M+2);a=xl(this,m,e,i,c,u,d,w,b,T),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let p=Math.max(0,h.start),v=Math.min(s.count,h.start+h.count);for(let g=p,m=v;g<m;g+=3){let x=s.getX(g),y=s.getX(g+1),M=s.getX(g+2);a=xl(this,r,e,i,c,u,d,x,y,M),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=r[g.materialIndex],x=Math.max(g.start,h.start),y=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let M=x,S=y;M<S;M+=3){let w=M,b=M+1,T=M+2;a=xl(this,m,e,i,c,u,d,w,b,T),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let p=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let g=p,m=v;g<m;g+=3){let x=g,y=g+1,M=g+2;a=xl(this,r,e,i,c,u,d,x,y,M),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function m1(n,e,t,i,a,o,r,s){let l;if(e.side===tn?l=i.intersectTriangle(r,o,a,!0,s):l=i.intersectTriangle(a,o,r,e.side===Jn,s),l===null)return null;vl.copy(s),vl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(vl);return c<t.near||c>t.far?null:{distance:c,point:vl.clone(),object:n}}function xl(n,e,t,i,a,o,r,s,l,c){n.getVertexPosition(s,hl),n.getVertexPosition(l,pl),n.getVertexPosition(c,ml);let u=m1(n,e,t,i,hl,pl,ml,hd);if(u){let d=new X;Pa.getBarycoord(hd,hl,pl,ml,d),a&&(u.uv=Pa.getInterpolatedAttribute(a,s,l,c,d,new qe)),o&&(u.uv1=Pa.getInterpolatedAttribute(o,s,l,c,d,new qe)),r&&(u.normal=Pa.getInterpolatedAttribute(r,s,l,c,d,new X),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:s,b:l,c,normal:new X,materialIndex:0};Pa.getNormal(hl,pl,ml,f.normal),u.face=f,u.barycoord=d}return u}var jr=new st,pd=new st,md=new st,g1=new st,gd=new rt,bl=new X,Q0=new ni,vd=new rt,eu=new Ei,io=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=iu,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bl),this.boundingBox.expandByPoint(bl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bl),this.boundingSphere.expandByPoint(bl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,a=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Q0.copy(this.boundingSphere),Q0.applyMatrix4(a),e.ray.intersectsSphere(Q0)!==!1&&(vd.copy(a).invert(),eu.copy(e.ray).applyMatrix4(vd),!(this.boundingBox!==null&&eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,eu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let i=0,a=t.count;i<a;i++){e.fromBufferAttribute(t,i);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===eh?this.bindMatrixInverse.copy(this.bindMatrix).invert():lt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,a=this.geometry;pd.fromBufferAttribute(a.attributes.skinIndex,e),md.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(jr.copy(t),t.set(0,0,0,0)):(jr.set(t.x,t.y,t.z,1),t.set(0,0,0)),jr.applyMatrix4(this.bindMatrix);for(let o=0;o<4;o++){let r=md.getComponent(o);if(r!==0){let s=pd.getComponent(o);gd.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(g1.copy(jr).applyMatrix4(gd),r)}}return t.isVector4&&(t.w=jr.w),t.applyMatrix4(this.bindMatrixInverse)}},sr=class extends Ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bn=class extends vn{constructor(e=null,t=1,i=1,a,o,r,s,l,c=ln,u=ln,d,f){super(null,r,s,l,c,u,a,o,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xd=new rt,v1=new rt,as=class n{constructor(e=[],t=[]){this.uuid=fo(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){lt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,a=this.bones.length;i<a;i++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new rt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,a=this.boneTexture;for(let o=0,r=e.length;o<r;o++){let s=e[o]?e[o].matrixWorld:v1;xd.multiplyMatrices(s,t[o]),xd.toArray(i,o*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Bn(t,e,e,Mn,oi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,a=e.bones.length;i<a;i++){let o=e.bones[i],r=t[o];r===void 0&&(lt("Skeleton: No bone found with UUID:",o),r=new sr),this.bones.push(r),this.boneInverses.push(new rt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let a=0,o=t.length;a<o;a++){let r=t[a];e.bones.push(r.uuid);let s=i[a];e.boneInverses.push(s.toArray())}return e}},fa=class extends Xe{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qo=new rt,bd=new rt,_l=[],_d=new Ti,x1=new rt,qr=new ut,Xr=new ni,ao=class extends ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,x1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qo),_d.copy(e.boundingBox).applyMatrix4(qo),this.boundingBox.union(_d)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qo),Xr.copy(e.boundingSphere).applyMatrix4(qo),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,o=i.length+1,r=e*o+1;for(let s=0;s<i.length;s++)i[s]=a[r+s]}raycast(e,t){let i=this.matrixWorld,a=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(i),e.ray.intersectsSphere(Xr)!==!1))for(let o=0;o<a;o++){this.getMatrixAt(o,qo),bd.multiplyMatrices(i,qo),qr.matrixWorld=bd,qr.raycast(e,_l);for(let r=0,s=_l.length;r<s;r++){let l=_l[r];l.instanceId=o,l.object=this,t.push(l)}_l.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bn(new Float32Array(a*this.count),a,this.count,vr,oi));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let s=this.geometry.morphTargetsRelative?1:1-r,l=a*e;return o[l]=s,o.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},to=new ni,b1=new qe(.5,.5),yl=new X,Hi=class{constructor(e=new Ai,t=new Ai,i=new Ai,a=new Ai,o=new Ai,r=new Ai){this.planes=[e,t,i,a,o,r]}set(e,t,i,a,o,r){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(a),s[4].copy(o),s[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fi,i=!1){let a=this.planes,o=e.elements,r=o[0],s=o[1],l=o[2],c=o[3],u=o[4],d=o[5],f=o[6],h=o[7],p=o[8],v=o[9],g=o[10],m=o[11],x=o[12],y=o[13],M=o[14],S=o[15];if(a[0].setComponents(c-r,h-u,m-p,S-x).normalize(),a[1].setComponents(c+r,h+u,m+p,S+x).normalize(),a[2].setComponents(c+s,h+d,m+v,S+y).normalize(),a[3].setComponents(c-s,h-d,m-v,S-y).normalize(),i)a[4].setComponents(l,f,g,M).normalize(),a[5].setComponents(c-l,h-f,m-g,S-M).normalize();else if(a[4].setComponents(c-l,h-f,m-g,S-M).normalize(),t===fi)a[5].setComponents(c+l,h+f,m+g,S+M).normalize();else if(t===er)a[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),to.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),to.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(to)}intersectsSprite(e){to.center.set(0,0,0);let t=b1.distanceTo(e.center);return to.radius=.7071067811865476+t,to.applyMatrix4(e.matrixWorld),this.intersectsSphere(to)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(yl.x=a.normal.x>0?e.max.x:e.min.x,yl.y=a.normal.y>0?e.max.y:e.min.y,yl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new rt,Gl=class n{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let o=t[a];yd.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[a]===void 0&&(i[a]=new Hi),i[a].setFromProjectionMatrix(yd,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new Hi),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Hl=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sd=new rt,lu=new Ei,Sl=new ni,Ml=new X,lr=class extends Ln{constructor(e=new It,t=new Hl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(a),Sl.radius+=o,e.ray.intersectsSphere(Sl)===!1)return;Sd.copy(a).invert(),lu.copy(e.ray).applyMatrix4(Sd);let s=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let p=f,v=h;p<v;p++){let g=c.getX(p);Ml.fromBufferAttribute(d,g),Md(Ml,g,l,a,e,t,this)}}else{let f=Math.max(0,r.start),h=Math.min(d.count,r.start+r.count);for(let p=f,v=h;p<v;p++)Ml.fromBufferAttribute(d,p),Md(Ml,p,l,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=a.length;o<r;o++){let s=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}};function Md(n,e,t,i,a,o,r){let s=lu.distanceSqToPoint(n);if(s<t){let l=new X;lu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;o.push({distance:c,distanceToRay:Math.sqrt(s),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var os=class extends vn{constructor(e=[],t=co,i,a,o,r,s,l,c,u){super(e,t,i,a,o,r,s,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ci=class extends vn{constructor(e,t,i,a,o,r,s,l,c){super(e,t,i,a,o,r,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var da=class extends vn{constructor(e,t,i=Pi,a,o,r,s=ln,l=ln,c,u=ca,d=1){if(u!==ca&&u!==pa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,a,o,r,s,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rs=class extends da{constructor(e,t=Pi,i=co,a,o,r=ln,s=ln,l,c=ca){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,a,o,r,s,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ss=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cr=class n extends It{constructor(e=1,t=1,i=1,a=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:o,depthSegments:r};let s=this;a=Math.floor(a),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,i,t,e,r,o,0),p("z","y","x",1,-1,i,t,-e,r,o,1),p("x","z","y",1,1,e,i,t,a,r,2),p("x","z","y",1,-1,e,i,-t,a,r,3),p("x","y","z",1,-1,e,t,i,a,o,4),p("x","y","z",-1,-1,e,t,-i,a,o,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2));function p(v,g,m,x,y,M,S,w,b,T,D){let N=M/b,E=S/T,P=M/2,_=S/2,C=w/2,R=b+1,I=T+1,U=0,H=0,L=new X;for(let F=0;F<I;F++){let G=F*E-_;for(let j=0;j<R;j++){let J=j*N-P;L[v]=J*x,L[g]=G*y,L[m]=C,c.push(L.x,L.y,L.z),L[v]=0,L[g]=0,L[m]=w>0?1:-1,u.push(L.x,L.y,L.z),d.push(j/b),d.push(1-F/T),U+=1}}for(let F=0;F<T;F++)for(let G=0;G<b;G++){let j=f+G+R*F,J=f+G+R*(F+1),W=f+(G+1)+R*(F+1),ee=f+(G+1)+R*F;l.push(j,J,ee),l.push(J,W,ee),H+=6}s.addGroup(h,H,D),h+=H,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ls=class n extends It{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);let o=[],r=[],s=[],l=[],c=new X,u=new qe;r.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=i+d/t*a;c.x=e*Math.cos(h),c.y=e*Math.sin(h),r.push(c.x,c.y,c.z),s.push(0,0,1),u.x=(r[f]/e+1)/2,u.y=(r[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(s,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oo=class n extends It{constructor(e=1,t=1,i=1,a=32,o=1,r=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:o,openEnded:r,thetaStart:s,thetaLength:l};let c=this;a=Math.floor(a),o=Math.floor(o);let u=[],d=[],f=[],h=[],p=0,v=[],g=i/2,m=0;x(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Bt(d,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(h,2));function x(){let M=new X,S=new X,w=0,b=(t-e)/i;for(let T=0;T<=o;T++){let D=[],N=T/o,E=N*(t-e)+e;for(let P=0;P<=a;P++){let _=P/a,C=_*l+s,R=Math.sin(C),I=Math.cos(C);S.x=E*R,S.y=-N*i+g,S.z=E*I,d.push(S.x,S.y,S.z),M.set(R,b,I).normalize(),f.push(M.x,M.y,M.z),h.push(_,1-N),D.push(p++)}v.push(D)}for(let T=0;T<a;T++)for(let D=0;D<o;D++){let N=v[D][T],E=v[D+1][T],P=v[D+1][T+1],_=v[D][T+1];(e>0||D!==0)&&(u.push(N,E,_),w+=3),(t>0||D!==o-1)&&(u.push(E,P,_),w+=3)}c.addGroup(m,w,0),m+=w}function y(M){let S=p,w=new qe,b=new X,T=0,D=M===!0?e:t,N=M===!0?1:-1;for(let P=1;P<=a;P++)d.push(0,g*N,0),f.push(0,N,0),h.push(.5,.5),p++;let E=p;for(let P=0;P<=a;P++){let C=P/a*l+s,R=Math.cos(C),I=Math.sin(C);b.x=D*I,b.y=g*N,b.z=D*R,d.push(b.x,b.y,b.z),f.push(0,N,0),w.x=R*.5+.5,w.y=I*.5*N+.5,h.push(w.x,w.y),p++}for(let P=0;P<a;P++){let _=S+P,C=E+P;M===!0?u.push(C,C+1,_):u.push(C+1,C,_),T+=3}c.addGroup(m,T,M===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cs=class n extends It{constructor(e=[new qe(0,-.5),new qe(.5,0),new qe(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=bt(a,0,Math.PI*2);let o=[],r=[],s=[],l=[],c=[],u=1/t,d=new X,f=new qe,h=new X,p=new X,v=new X,g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,h.x=m*1,h.y=-g,h.z=m*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,h.x=m*1,h.y=-g,h.z=m*0,p.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(p)}for(let x=0;x<=t;x++){let y=i+x*u*a,M=Math.sin(y),S=Math.cos(y);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*M,d.y=e[w].y,d.z=e[w].x*S,r.push(d.x,d.y,d.z),f.x=x/t,f.y=w/(e.length-1),s.push(f.x,f.y);let b=l[3*w+0]*M,T=l[3*w+1],D=l[3*w+0]*S;c.push(b,T,D)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let M=y+x*e.length,S=M,w=M+e.length,b=M+e.length+1,T=M+1;o.push(S,w,T),o.push(b,T,w)}this.setIndex(o),this.setAttribute("position",new Bt(r,3)),this.setAttribute("uv",new Bt(s,2)),this.setAttribute("normal",new Bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Dn=class n extends It{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let o=e/2,r=t/2,s=Math.floor(i),l=Math.floor(a),c=s+1,u=l+1,d=e/s,f=t/l,h=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let x=m*f-r;for(let y=0;y<c;y++){let M=y*d-o;p.push(M,-x,0),v.push(0,0,1),g.push(y/s),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<s;x++){let y=x+c*m,M=x+c*(m+1),S=x+1+c*(m+1),w=x+1+c*m;h.push(y,M,w),h.push(M,S,w)}this.setIndex(h),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zn=class n extends It{constructor(e=1,t=32,i=16,a=0,o=Math.PI*2,r=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:o,thetaStart:r,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+s,Math.PI),c=0,u=[],d=new X,f=new X,h=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let x=[],y=m/i,M=r+y*s,S=e*Math.cos(M),w=Math.sqrt(e*e-S*S),b=0;m===0&&r===0?b=.5/t:m===i&&l===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let D=T/t,N=a+D*o;d.x=-w*Math.cos(N),d.y=S,d.z=w*Math.sin(N),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(D+b,1-y),x.push(c++)}u.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let y=u[m][x+1],M=u[m][x],S=u[m+1][x],w=u[m+1][x+1];(m!==0||r>0)&&h.push(y,M,w),(m!==i-1||l<Math.PI)&&h.push(M,S,w)}this.setIndex(h),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ha=class n extends It{constructor(e=1,t=.4,i=12,a=48,o=Math.PI*2,r=0,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:o,thetaStart:r,thetaLength:s},i=Math.floor(i),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=new X,h=new X,p=new X;for(let v=0;v<=i;v++){let g=r+v/i*s;for(let m=0;m<=a;m++){let x=m/a*o;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),c.push(h.x,h.y,h.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(m/a),d.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=a;g++){let m=(a+1)*v+g-1,x=(a+1)*(v-1)+g-1,y=(a+1)*(v-1)+g,M=(a+1)*v+g;l.push(m,x,M),l.push(x,y,M)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ho(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];if(wd(a))a.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(wd(a[0])){let o=[];for(let r=0,s=a.length;r<s;r++)o[r]=a[r].clone();e[t][i]=o}else e[t][i]=a.slice();else e[t][i]=a}}return e}function Gn(n){let e={};for(let t=0;t<n.length;t++){let i=ho(n[t]);for(let a in i)e[a]=i[a]}return e}function wd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var xh={clone:ho,merge:Gn},y1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y1,this.fragmentShader=S1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=_1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(a.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(a.value);break;case"v3":this.uniforms[i].value=new X().fromArray(a.value);break;case"v4":this.uniforms[i].value=new st().fromArray(a.value);break;case"m3":this.uniforms[i].value=new xt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new rt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wi=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kn=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ts,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ur=class extends kn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return no('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){no('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ri=class extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ts,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=ac,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ia=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wl=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var La=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<a)){for(let s=i+2;;){if(a===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(o=a,a=t[++i],e<a)break e}r=t.length;break t}if(!(e>=o)){let s=t[1];e<s&&(i=2,o=s);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let s=i+r>>>1;e<t[s]?r=s:i=s+1}if(a=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,a)}return this.interpolate_(i,o,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,o=e*a;for(let r=0;r!==a;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jl=class extends La{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(e,t,i){let a=this.parameterPositions,o=e-2,r=e+1,s=a[o],l=a[r];if(s===void 0)switch(this.getSettings_().endingStart){case ru:o=e,s=2*t-i;break;case su:o=a.length-2,s=t+a[o]-a[o+1];break;default:o=e,s=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ru:r=e,l=2*i-t;break;case su:r=1,l=i+a[1]-a[0];break;default:r=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(l-i),this._offsetPrev=o*u,this._offsetNext=r*u}interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(i-t)/(a-t),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,y=(-1-h)*g+(1.5+h)*v+.5*p,M=h*g-h*v;for(let S=0;S!==s;++S)o[S]=m*r[u+S]+x*r[c+S]+y*r[l+S]+M*r[d+S];return o}},ql=class extends La{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=(i-t)/(a-t),d=1-u;for(let f=0;f!==s;++f)o[f]=r[c+f]*d+r[l+f]*u;return o}},Xl=class extends La{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Yl=class extends La{interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(a-t),v=1-p;for(let g=0;g!==s;++g)o[g]=r[c+g]*v+r[l+g]*p;return o}let f=s*2,h=e-1;for(let p=0;p!==s;++p){let v=r[c+p],g=r[l+p],m=h*f+p*2,x=d[m],y=d[m+1],M=e*f+p*2,S=u[M],w=u[M+1],b=w1(i,t,x,S,a);o[p]=bh(b,v,y,w,g)}return o}};function bh(n,e,t,i,a){let o=1-n;return o*o*o*e+3*o*o*n*t+3*o*n*n*i+n*n*n*a}function M1(n,e,t,i,a){let o=1-n;return 3*o*o*(t-e)+6*o*n*(i-t)+3*n*n*(a-i)}function w1(n,e,t,i,a){let o=(n-e)/(a-e);for(let r=0;r<8;r++){let s=bh(o,e,t,i,a)-n;if(Math.abs(s)<1e-10)break;let l=M1(o,e,t,i,a);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-s/l))}return o}var ii=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xo(t,this.TimeBufferType),this.values=Xo(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xo(e.times,Array),values:Xo(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),wl(e.settings)&&(i.settings={inTangents:Xo(e.settings.inTangents,Array),outTangents:Xo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Jr:t=this.InterpolantFactoryMethodDiscrete;break;case Ol:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break;case au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return lt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Cl;case this.InterpolantFactoryMethodBezier:return au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;wl(this.settings)&&(Ad(this.settings.inTangents,e),Ad(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;wl(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,o=0,r=a-1;for(;o!==a&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==a){o>=r&&(r=Math.max(r,1),o=r-1);let s=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*s,r*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,o=i.length;o===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let s=0;s!==o;s++){let l=i[s];if(typeof l=="number"&&isNaN(l)){pt("KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(r!==null&&r>l){pt("KeyframeTrack: Out of order keys.",this,s,l,r),e=!1;break}r=l}if(a!==void 0&&Nm(a))for(let s=0,l=a.length;s!==l;++s){let c=a[s];if(isNaN(c)){pt("KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===Cl,o=e.length-1,r=1;for(let s=1;s<o;++s){let l=!1,c=e[s],u=e[s+1];if(c!==u&&(s!==1||c!==e[0]))if(a)l=!0;else{let d=s*i,f=d-i,h=d+i;for(let p=0;p!==i;++p){let v=t[d+p];if(v!==t[f+p]||v!==t[h+p]){l=!0;break}}}if(l){if(s!==r){e[r]=e[s];let d=s*i,f=r*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++r}}if(o>0){e[r]=e[o];for(let s=o*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[s+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,wl(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function Ad(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Td(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Ol;var Da=class extends ii{constructor(e,t,i){super(e,t,i)}};Da.prototype.ValueTypeName="bool";Da.prototype.ValueBufferType=Array;Da.prototype.DefaultInterpolation=Jr;Da.prototype.InterpolantFactoryMethodLinear=void 0;Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends ii{constructor(e,t,i,a){super(e,t,i,a)}};Zl.prototype.ValueTypeName="color";var Jl=class extends ii{constructor(e,t,i,a){super(e,t,i,a)}};Jl.prototype.ValueTypeName="number";var $l=class extends La{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=(i-t)/(a-t),c=e*s;for(let u=c+s;c!==u;c+=4)In.slerpFlat(o,0,r,c-s,r,c,l);return o}},us=class extends ii{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}};us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends ii{constructor(e,t,i){super(e,t,i)}};Na.prototype.ValueTypeName="string";Na.prototype.ValueBufferType=Array;Na.prototype.DefaultInterpolation=Jr;Na.prototype.InterpolantFactoryMethodLinear=void 0;Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends ii{constructor(e,t,i,a){super(e,t,i,a)}};Kl.prototype.ValueTypeName="vector";var Ql=class{constructor(e,t,i){let a=this,o=!1,r=0,s=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){s++,o===!1&&a.onStart!==void 0&&a.onStart(u,r,s),o=!0},this.itemEnd=function(u){r++,a.onProgress!==void 0&&a.onProgress(u,r,s),r===s&&(o=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_h=new Ql,ec=class{constructor(e){this.manager=e!==void 0?e:_h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,o){i.load(e,a,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=class extends Ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var tu=new rt,Ed=new X,Cd=new X,tc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(tu,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,r=a?a.z/o.x:1,s=a?a.w/o.y:1,l=a?a.x/o.x:0,c=a?a.y/o.y:0;e.coordinateSystem===er||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*s,0,.5*s+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*s,0,.5*s+c,0,0,.5,.5,0,0,0,1),t.multiply(tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Al=new X,Tl=new In,ki=new X,ds=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Al,Tl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Tl,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Al,Tl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Tl,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ra=new X,Rd=new qe,Pd=new qe,jn=class extends ds{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ra.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ra.x,Ra.y).multiplyScalar(-e/Ra.z),Ra.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ra.x,Ra.y).multiplyScalar(-e/Ra.z)}getViewSize(e,t){return this.getViewBounds(e,Rd,Pd),t.subVectors(Pd,Rd)}setViewOffset(e,t,i,a,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,o=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*a/l,t-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}let s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qn=class extends ds{constructor(e=-1,t=1,i=1,a=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,o=i-e,r=i+e,s=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cu=class extends tc{constructor(){super(new qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hs=class extends fs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var fr=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Yo=-90,Zo=1,dr=class extends Ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new jn(Yo,Zo,e,t);a.layers=this.layers,this.add(a);let o=new jn(Yo,Zo,e,t);o.layers=this.layers,this.add(o);let r=new jn(Yo,Zo,e,t);r.layers=this.layers,this.add(r);let s=new jn(Yo,Zo,e,t);s.layers=this.layers,this.add(s);let l=new jn(Yo,Zo,e,t);l.layers=this.layers,this.add(l);let c=new jn(Yo,Zo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,o,r,s,l]=t;for(let c of t)this.remove(c);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===er)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,s,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},nc=class extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ku="\\[\\]\\.:\\/",A1=new RegExp("["+ku+"]","g"),Vu="[^"+ku+"]",T1="[^"+ku.replace("\\.","")+"]",E1=/((?:WC+[\/:])*)/.source.replace("WC",Vu),C1=/(WCOD+)?/.source.replace("WCOD",T1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),P1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),I1=new RegExp("^"+E1+C1+R1+P1+"$"),L1=["material","materials","bones","map"],uu=class{constructor(e,t,i){let a=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,o=i.length;a!==o;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(A1,"")}static parseTrackName(e){let t=I1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let o=i.nodeName.substring(a+1);L1.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let s=o[r];if(s.name===t||s.uuid===t)return s;let l=i(s.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[a];if(r===void 0){let c=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=uu;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T3=new Float32Array(1);var Id=new rt,ps=class{constructor(e,t,i=0,a=1/0){this.ray=new Ei(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Id.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Id),this}intersectObject(e,t=!0,i=[]){return fu(e,this,i,t),i.sort(Ld),i}intersectObjects(e,t=!0,i=[]){for(let a=0,o=e.length;a<o;a++)fu(e[a],this,i,t);return i.sort(Ld),i}};function Ld(n,e){return n.distance-e.distance}function fu(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){let o=n.children;for(let r=0,s=o.length;r<s;r++)fu(o[r],e,t,!0)}}var du=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=a,this}};var Dd=new X,El=new X,Jo=new X,$o=new X,nu=new X,D1=new X,N1=new X,ms=class{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Dd.subVectors(e,this.start),El.subVectors(this.end,this.start);let i=El.dot(El);if(i===0)return 0;let o=El.dot(Dd)/i;return t&&(o=bt(o,0,1)),o}closestPointToPoint(e,t,i){let a=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(a).add(this.start)}distanceSqToLine3(e,t=D1,i=N1){let a=10000000000000001e-32,o,r,s=this.start,l=e.start,c=this.end,u=e.end;Jo.subVectors(c,s),$o.subVectors(u,l),nu.subVectors(s,l);let d=Jo.dot(Jo),f=$o.dot($o),h=$o.dot(nu);if(d<=a&&f<=a)return t.copy(s),i.copy(l),t.distanceToSquared(i);if(d<=a)o=0,r=h/f,r=bt(r,0,1);else{let p=Jo.dot(nu);if(f<=a)r=0,o=bt(-p/d,0,1);else{let v=Jo.dot($o),g=d*f-v*v;g!==0?o=bt((v*h-p*f)/g,0,1):o=0,r=(v*o+h)/f,r<0?(r=0,o=bt(-p/d,0,1)):r>1&&(r=1,o=bt((v-p)/d,0,1))}}return t.copy(s).addScaledVector(Jo,o),i.copy(l).addScaledVector($o,r),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Gu(n,e,t,i){let a=U1(i);switch(t){case Pu:return n*e;case vr:return n*e/a.components*a.byteLength;case fc:return n*e/a.components*a.byteLength;case za:return n*e*2/a.components*a.byteLength;case dc:return n*e*2/a.components*a.byteLength;case Iu:return n*e*3/a.components*a.byteLength;case Mn:return n*e*4/a.components*a.byteLength;case hc:return n*e*4/a.components*a.byteLength;case bs:case _s:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ys:case Ss:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:case vc:return Math.max(n,16)*Math.max(e,8)/4;case pc:case gc:return Math.max(n,8)*Math.max(e,8)/2;case xc:case bc:case yc:case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _c:case Ms:case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oc:case Bc:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ws:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function U1(n){switch(n){case mn:case Tu:return{byteLength:1,components:1};case gr:case Eu:case Vn:return{byteLength:2,components:1};case cc:case uc:return{byteLength:2,components:4};case Pi:case lc:case oi:return{byteLength:4,components:1};case Cu:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gh(){let n=null,e=!1,t=null,i=null;function a(o,r){i=n.requestAnimationFrame(a),t(o,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function F1(n){let e=new WeakMap;function t(s,l){let c=s.array,u=s.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),s.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:d}}function i(s,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,s),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],v=d[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,d[f]=v)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let v=d[h];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=e.get(s);l&&(n.deleteBuffer(l.buffer),e.delete(s))}function r(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:a,remove:o,update:r}}var O1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,j1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,X1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,K1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Rg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ug=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ov=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$v=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Kv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,n2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,a2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,o2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,l2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,d2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,m2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,g2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,St={alphahash_fragment:O1,alphahash_pars_fragment:B1,alphamap_fragment:k1,alphamap_pars_fragment:V1,alphatest_fragment:G1,alphatest_pars_fragment:H1,aomap_fragment:W1,aomap_pars_fragment:j1,batching_pars_vertex:q1,batching_vertex:X1,begin_vertex:Y1,beginnormal_vertex:Z1,bsdfs:J1,iridescence_fragment:$1,bumpmap_pars_fragment:K1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:tg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:ag,color_pars_vertex:og,color_vertex:rg,common:sg,defaultnormal_vertex:lg,displacementmap_pars_vertex:cg,displacementmap_vertex:ug,emissivemap_fragment:fg,emissivemap_pars_fragment:dg,colorspace_fragment:hg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:vg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Rg,envmap_vertex:bg,fog_vertex:_g,fog_pars_vertex:yg,fog_fragment:Sg,fog_pars_fragment:Mg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Cg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Lg,lights_phong_pars_fragment:Dg,lights_physical_fragment:Ng,lights_physical_pars_fragment:Ug,lights_fragment_begin:zg,lights_fragment_maps:Fg,lights_fragment_end:Og,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Hg,map_fragment:Wg,map_pars_fragment:jg,map_particle_fragment:qg,map_particle_pars_fragment:Xg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Jg,morphcolor_vertex:$g,morphnormal_vertex:Kg,morphtarget_pars_vertex:Qg,morphtarget_vertex:ev,normal_fragment_begin:tv,normal_fragment_maps:nv,normal_pars_fragment:iv,normal_pars_vertex:av,normal_vertex:ov,normalmap_pars_fragment:rv,clearcoat_normal_fragment_begin:sv,clearcoat_normal_fragment_maps:lv,clearcoat_pars_fragment:cv,iridescence_pars_fragment:uv,opaque_fragment:fv,packing:dv,premultiplied_alpha_fragment:hv,project_vertex:pv,dithering_fragment:mv,dithering_pars_fragment:gv,roughnessmap_fragment:vv,roughnessmap_pars_fragment:xv,shadowmap_pars_fragment:bv,shadowmap_pars_vertex:_v,shadowmap_vertex:yv,shadowmask_pars_fragment:Sv,skinbase_vertex:Mv,skinning_pars_vertex:wv,skinning_vertex:Av,skinnormal_vertex:Tv,specularmap_fragment:Ev,specularmap_pars_fragment:Cv,tonemapping_fragment:Rv,tonemapping_pars_fragment:Pv,transmission_fragment:Iv,transmission_pars_fragment:Lv,uv_pars_fragment:Dv,uv_pars_vertex:Nv,uv_vertex:Uv,worldpos_vertex:zv,background_vert:Fv,background_frag:Ov,backgroundCube_vert:Bv,backgroundCube_frag:kv,cube_vert:Vv,cube_frag:Gv,depth_vert:Hv,depth_frag:Wv,distance_vert:jv,distance_frag:qv,equirect_vert:Xv,equirect_frag:Yv,linedashed_vert:Zv,linedashed_frag:Jv,meshbasic_vert:$v,meshbasic_frag:Kv,meshlambert_vert:Qv,meshlambert_frag:e2,meshmatcap_vert:t2,meshmatcap_frag:n2,meshnormal_vert:i2,meshnormal_frag:a2,meshphong_vert:o2,meshphong_frag:r2,meshphysical_vert:s2,meshphysical_frag:l2,meshtoon_vert:c2,meshtoon_frag:u2,points_vert:f2,points_frag:d2,shadow_vert:h2,shadow_frag:p2,sprite_vert:m2,sprite_frag:g2},He={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Xi={basic:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Gn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Gn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ve(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Gn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Gn([He.points,He.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Gn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Gn([He.common,He.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Gn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Gn([He.sprite,He.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Gn([He.common,He.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Gn([He.lights,He.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Xi.physical={uniforms:Gn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var jc={r:0,b:0,g:0},v2=new rt,Hh=new xt;Hh.set(-1,0,0,0,1,0,0,0,1);function x2(n,e,t,i,a,o){let r=new Ve(0),s=a===!0?0:1,l,c,u=null,d=0,f=null;function h(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let M=x.backgroundBlurriness>0;y=e.get(y,M)}return y}function p(x){let y=!1,M=h(x);M===null?g(r,s):M&&M.isColor&&(g(M,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,y){let M=h(y);M&&M.isCubeTexture?(c===void 0&&(c=new ut(new cr(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:ho(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(v2.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hh),c.material.toneMapped=At.getTransfer(M.colorSpace)!==Ot,(u!==M||d!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ut(new Dn(2,2),new $t({name:"BackgroundMaterial",uniforms:ho(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=At.getTransfer(M.colorSpace)!==Ot,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,y){x.getRGB(jc,Bu(n)),t.buffers.color.setClear(jc.r,jc.g,jc.b,y,o)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,y=1){r.set(x),s=y,g(r,s)},getClearAlpha:function(){return s},setClearAlpha:function(x){s=x,g(r,s)},render:p,addToRenderList:v,dispose:m}}function b2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=f(null),o=a,r=!1;function s(E,P,_,C,R){let I=!1,U=d(E,C,_,P);o!==U&&(o=U,c(o.object)),I=h(E,C,_,R),I&&p(E,C,_,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(I||r)&&(r=!1,M(E,P,_,C),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function d(E,P,_,C){let R=C.wireframe===!0,I=i[P.id];I===void 0&&(I={},i[P.id]=I);let U=E.isInstancedMesh===!0?E.id:0,H=I[U];H===void 0&&(H={},I[U]=H);let L=H[_.id];L===void 0&&(L={},H[_.id]=L);let F=L[R];return F===void 0&&(F=f(l()),L[R]=F),F}function f(E){let P=[],_=[],C=[];for(let R=0;R<t;R++)P[R]=0,_[R]=0,C[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:_,attributeDivisors:C,object:E,attributes:{},index:null}}function h(E,P,_,C){let R=o.attributes,I=P.attributes,U=0,H=_.getAttributes();for(let L in H)if(H[L].location>=0){let G=R[L],j=I[L];if(j===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(j=E.instanceColor)),G===void 0||G.attribute!==j||j&&G.data!==j.data)return!0;U++}return o.attributesNum!==U||o.index!==C}function p(E,P,_,C){let R={},I=P.attributes,U=0,H=_.getAttributes();for(let L in H)if(H[L].location>=0){let G=I[L];G===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(G=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(G=E.instanceColor));let j={};j.attribute=G,G&&G.data&&(j.data=G.data),R[L]=j,U++}o.attributes=R,o.attributesNum=U,o.index=C}function v(){let E=o.newAttributes;for(let P=0,_=E.length;P<_;P++)E[P]=0}function g(E){m(E,0)}function m(E,P){let _=o.newAttributes,C=o.enabledAttributes,R=o.attributeDivisors;_[E]=1,C[E]===0&&(n.enableVertexAttribArray(E),C[E]=1),R[E]!==P&&(n.vertexAttribDivisor(E,P),R[E]=P)}function x(){let E=o.newAttributes,P=o.enabledAttributes;for(let _=0,C=P.length;_<C;_++)P[_]!==E[_]&&(n.disableVertexAttribArray(_),P[_]=0)}function y(E,P,_,C,R,I,U){U===!0?n.vertexAttribIPointer(E,P,_,R,I):n.vertexAttribPointer(E,P,_,C,R,I)}function M(E,P,_,C){v();let R=C.attributes,I=_.getAttributes(),U=P.defaultAttributeValues;for(let H in I){let L=I[H];if(L.location>=0){let F=R[H];if(F===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(F=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(F=E.instanceColor)),F!==void 0){let G=F.normalized,j=F.itemSize,J=e.get(F);if(J===void 0)continue;let W=J.buffer,ee=J.type,ie=J.bytesPerElement,_e=ee===n.INT||ee===n.UNSIGNED_INT||F.gpuType===lc;if(F.isInterleavedBufferAttribute){let le=F.data,re=le.isInterleavedBuffer===!0?le.stride:le.itemSize,pe=F.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Se=0;Se<L.locationSize;Se++)m(L.location+Se,le.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Se=0;Se<L.locationSize;Se++)g(L.location+Se);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Se=0;Se<L.locationSize;Se++)y(L.location+Se,j/L.locationSize,ee,G,re*ie,(pe+j/L.locationSize*Se)*ie,_e)}else{if(F.isInstancedBufferAttribute){for(let le=0;le<L.locationSize;le++)m(L.location+le,F.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let le=0;le<L.locationSize;le++)g(L.location+le);n.bindBuffer(n.ARRAY_BUFFER,W);for(let le=0;le<L.locationSize;le++)y(L.location+le,j/L.locationSize,ee,G,j*ie,j/L.locationSize*le*ie,_e)}}else if(U!==void 0){let G=U[H];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(L.location,G);break;case 3:n.vertexAttrib3fv(L.location,G);break;case 4:n.vertexAttrib4fv(L.location,G);break;default:n.vertexAttrib1fv(L.location,G)}}}}x()}function S(){D();for(let E in i){let P=i[E];for(let _ in P){let C=P[_];for(let R in C){let I=C[R];for(let U in I)u(I[U].object),delete I[U];delete C[R]}}delete i[E]}}function w(E){if(i[E.id]===void 0)return;let P=i[E.id];for(let _ in P){let C=P[_];for(let R in C){let I=C[R];for(let U in I)u(I[U].object),delete I[U];delete C[R]}}delete i[E.id]}function b(E){for(let P in i){let _=i[P];for(let C in _){let R=_[C];if(R[E.id]===void 0)continue;let I=R[E.id];for(let U in I)u(I[U].object),delete I[U];delete R[E.id]}}}function T(E){for(let P in i){let _=i[P],C=E.isInstancedMesh===!0?E.id:0,R=_[C];if(R!==void 0){for(let I in R){let U=R[I];for(let H in U)u(U[H].object),delete U[H];delete R[I]}delete _[C],Object.keys(_).length===0&&delete i[P]}}}function D(){N(),r=!0,o!==a&&(o=a,c(o.object))}function N(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:D,resetDefaultState:N,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function _2(n,e,t){let i;function a(l){i=l}function o(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function s(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,i,1)}this.setMode=a,this.render=o,this.renderInstances=r,this.renderMultiDraw=s}function y2(n,e,t,i){let a;function o(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(b){return!(b!==Mn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(b){let T=b===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==mn&&b!==oi&&!T&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(lt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:w}}function S2(n){let e=this,t=null,i=0,a=!1,o=!1,r=new Ai,s=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||a;return a=f,i=d.length,h},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!a||p===null||p.length===0||o&&!g)o?u(null):c();else{let x=o?0:i,y=x*4,M=m.clippingState||null;l.value=M,M=u(p,f,y,h);for(let S=0;S!==y;++S)M[S]=t[S];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=h+v*4,x=f.matrixWorldInverse;s.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=h;y!==v;++y,M+=4)r.copy(d[y]).applyMatrix4(x,s),r.normal.toArray(g,M),g[M+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Rs=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new os(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new cr(5,5,5),o=new $t({name:"CubemapFromEquirect",uniforms:ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:ai});o.uniforms.tEquirect.value=t;let r=new ut(a,o),s=t.minFilter;return t.minFilter===Kt&&(t.minFilter=Zt),new dr(1,10,this).update(e,r),t.minFilter=s,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(o)}},yh=256,M2=3,w2=20,Wh=256,jh=16,A2=3,T2=new X,E2=new Ve,br=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dr(1,10,null),this._boxMesh=new ut(new cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,o={}){let{size:r=256,position:s=T2}=o,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(E2));let g=new dr(i,a,u);return g.position.copy(s),g.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yh,Fu(e))}_fromTexture(e,t){e.mapping===co||e.mapping===mr?this._setSize(e.image.length===0?yh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Sh(e,!1,!1),i=Math.log2(e)-M2;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Sh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let a=this._boxMesh,o=this._cubeCamera;a.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),o.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===co||e.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=C2(),this._integrationMaterial=R2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/jh);for(let r=0;r<=i;r++){let s=n.lodToRoughness(r,i);if(r>i-A2)o.roughness.value=s,this._renderCube(e,r,this._integrationMaterial);else{let l=s>0?Math.log2(t)+.5*Math.log2(6/(Wh*Math.pow(s,4)))+.5:0;a.roughness.value=s,a.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P2());let i=this._blurMaterial,a=i.uniforms,o=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=o.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(o,0,i)}};function Sh(n,e,t){return new Rs(n,{minFilter:Kt,generateMipmaps:e,type:Vn,colorSpace:ua,depthBuffer:t})}function Ps(n,e,t){return new $t({name:n,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:tn,blending:ai,depthTest:!1,depthWrite:!1})}function C2(){return Ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function R2(){return Ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function P2(){return Ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Mh(){return Ps("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wh(){return Ps("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I2(n){let e=new WeakMap,t=new WeakMap,i=null;function a(f,h=!1){return f==null?null:h?r(f):o(f)}function o(f){if(f&&f.isTexture){let h=f.mapping;if(h===oc||h===rc)if(e.has(f)){let p=e.get(f).texture;return s(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Rs(p.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),s(v.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===oc||h===rc,v=h===co||h===mr;if(p||v){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new br(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new br(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function s(f,h){return h===oc?f.mapping=co:h===rc&&(f.mapping=mr),f}function l(f){let h=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function L2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&no("WebGLRenderer: "+i+" extension not supported."),a}}}function D2(n,e,t,i){let a={},o=new WeakMap,r=new FinalizationRegistry(p=>delete a[p]);function s(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",s),delete a[p.id],r.unregister(p);let v=o.get(p);v&&(e.remove(v),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return a[v.id]!==void 0||(v.addEventListener("dispose",s),a[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function d(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=v!==null?v.array.length:g.array.length/3-1,y=g.count>=65535?is:ns,M=new y(Math.ceil(x/3)*6,1),S=M.array;if(v!==null){let b=v.array;m=v.version;for(let T=0,D=0;T<x;T+=3){let N=b[T+0],E=b[T+1],P=b[T+2];S[D++]=N,S[D++]=E,S[D++]=E,S[D++]=P,S[D++]=P,S[D++]=N}}else{m=g.version;for(let b=0,T=0;b<x;b+=3){let D=b+0,N=b+1,E=b+2;S[T++]=D,S[T++]=N,S[T++]=N,S[T++]=E,S[T++]=E,S[T++]=D}}M.version=m;let w=o.get(p);w&&e.remove(w),o.set(p,M)}function f(p){let v=o.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return o.get(p)}function h(){for(let p in a){let v=a[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function N2(n,e,t){let i;function a(d){i=d}let o,r;function s(d){o=d.type,r=d.bytesPerElement}function l(d,f){n.drawElements(i,f,o,d*r),t.update(f,i,1)}function c(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,o,d*r,h),t.update(f,i,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,d,0,h);let v=0;for(let g=0;g<h;g++)v+=f[g];t.update(v,i,1)}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function U2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,s){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=s*(o/3);break;case n.LINES:t.lines+=s*(o/2);break;case n.LINE_STRIP:t.lines+=s*(o-1);break;case n.LINE_LOOP:t.lines+=s*o;break;case n.POINTS:t.points+=s*o;break;default:pt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function z2(n,e,t){let i=new WeakMap,a=new st;function o(r,s,l){let c=r.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(s);if(f===void 0||f.count!==d){let D=function(){b.dispose(),i.delete(s),s.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let h=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],x=s.morphAttributes.color||[],y=0;h===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let M=s.attributes.position.count*y,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*S*4*d),b=new Qr(w,M,S,d);b.type=oi,b.needsUpdate=!0;let T=y*4;for(let N=0;N<d;N++){let E=g[N],P=m[N],_=x[N],C=M*S*4*N;for(let R=0;R<E.count;R++){let I=R*T;h===!0&&(a.fromBufferAttribute(E,R),w[C+I+0]=a.x,w[C+I+1]=a.y,w[C+I+2]=a.z,w[C+I+3]=0),p===!0&&(a.fromBufferAttribute(P,R),w[C+I+4]=a.x,w[C+I+5]=a.y,w[C+I+6]=a.z,w[C+I+7]=0),v===!0&&(a.fromBufferAttribute(_,R),w[C+I+8]=a.x,w[C+I+9]=a.y,w[C+I+10]=a.z,w[C+I+11]=_.itemSize===4?a.w:1)}}f={count:d,texture:b,size:new qe(M,S)},i.set(s,f),s.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];let p=s.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function F2(n,e,t,i,a){let o=new WeakMap;function r(c){let u=a.render.frame,d=c.geometry,f=e.get(c,d);if(o.get(f)!==u&&(e.update(f),o.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;o.get(h)!==u&&(h.update(),o.set(h,u))}return f}function s(){o=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:s}}var O2={[xu]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[yu]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[Su]:"CUSTOM_TONE_MAPPING"};function B2(n,e,t,i,a,o){let r=new Jt(e,t,{type:n,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,c=null,u=new It;u.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let d=new Wi({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ut(u,d),h=new qn(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,x=null,y=[],M=!1;this.setSize=function(S,w){r.setSize(S,w),s!==null&&s.setSize(S,w),l!==null&&l.setSize(S,w);for(let b=0;b<y.length;b++){let T=y[b];T.setSize&&T.setSize(S,w)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let w=r.width,b=r.height;y.length>0&&s===null&&(s=new Jt(w,b,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Jt(w,b,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let T=a===!0&&y.some(D=>D.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&c===null&&(c=new da(w,b),o===!0&&(c.format=pa,c.type=uo)),r.dispose(),r.depthTexture=T?c:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let D=0;D<y.length;D++){let N=y[D];N.setSize&&N.setSize(w,b),T&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,w){if(g||S.toneMapping===pi&&y.length===0)return!1;if(x=w,w!==null){let b=w.width,T=w.height;(r.width!==b||r.height!==T)&&this.setSize(b,T)}return M===!1&&S.setRenderTarget(r),m=S.toneMapping,S.toneMapping=pi,!0},this.hasRenderPass=function(){return M},this.end=function(S,w){S.toneMapping=m,g=!0;let b=r,T=s;for(let D=0;D<y.length;D++){let N=y[D];N.enabled!==!1&&(N.render(S,T,b,w),N.needsSwap!==!1&&(b=T,T=T===s?l:s))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,d.defines={},At.getTransfer(p)===Ot&&(d.defines.SRGB_TRANSFER="");let D=O2[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(x),S.render(f,h),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var qh=new vn,Xh=new da(1,1),Yh=new rs(1),Zh=new Qr,Jh=new Vl,$h=new os,Ah=[],Th=[],Eh=new Float32Array(16),Ch=new Float32Array(9),Rh=new Float32Array(4);function _r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,o=Ah[a];if(o===void 0&&(o=new Float32Array(a),Ah[a]=o),e!==0){i.toArray(o,0);for(let r=1,s=0;r!==e;++r)s+=t,n[r].toArray(o,s)}return o}function xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yc(n,e){let t=Th[e];t===void 0&&(t=new Int32Array(e),Th[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function k2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function V2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function G2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function H2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function W2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,i))return;Rh.set(i),n.uniformMatrix2fv(this.addr,!1,Rh),bn(t,i)}}function j2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,i))return;Ch.set(i),n.uniformMatrix3fv(this.addr,!1,Ch),bn(t,i)}}function q2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,i))return;Eh.set(i),n.uniformMatrix4fv(this.addr,!1,Eh),bn(t,i)}}function X2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Y2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function Z2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function J2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function $2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function K2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function Q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function Zc(n){return n.version===0&&(n.compareFunction=Nu,n.needsUpdate=!0),n}function tx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let o;this.type===n.SAMPLER_2D_SHADOW?o=Zc(Xh):o=qh,t.setTexture2D(e||o,a)}function nx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Jh,a)}function ix(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Zc(Yh):o=$h,t.setTextureCube(e||o,a)}function ax(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Zh,a)}function ox(n){switch(n){case 5126:return k2;case 35664:return V2;case 35665:return G2;case 35666:return H2;case 35674:return W2;case 35675:return j2;case 35676:return q2;case 5124:case 35670:return X2;case 35667:case 35671:return Y2;case 35668:case 35672:return Z2;case 35669:case 35673:return J2;case 5125:return $2;case 36294:return K2;case 36295:return Q2;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return ax}}function rx(n,e){n.uniform1fv(this.addr,e)}function sx(n,e){let t=_r(e,this.size,2);n.uniform2fv(this.addr,t)}function lx(n,e){let t=_r(e,this.size,3);n.uniform3fv(this.addr,t)}function cx(n,e){let t=_r(e,this.size,4);n.uniform4fv(this.addr,t)}function ux(n,e){let t=_r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fx(n,e){let t=_r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dx(n,e){let t=_r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hx(n,e){n.uniform1iv(this.addr,e)}function px(n,e){n.uniform2iv(this.addr,e)}function mx(n,e){n.uniform3iv(this.addr,e)}function gx(n,e){n.uniform4iv(this.addr,e)}function vx(n,e){n.uniform1uiv(this.addr,e)}function xx(n,e){n.uniform2uiv(this.addr,e)}function bx(n,e){n.uniform3uiv(this.addr,e)}function _x(n,e){n.uniform4uiv(this.addr,e)}function yx(n,e,t){let i=this.cache,a=e.length,o=Yc(t,a);xn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Zc(Xh):r=qh;for(let s=0;s!==a;++s)t.setTexture2D(e[s]||r,o[s])}function Sx(n,e,t){let i=this.cache,a=e.length,o=Yc(t,a);xn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Jh,o[r])}function Mx(n,e,t){let i=this.cache,a=e.length,o=Yc(t,a);xn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Zc(Yh):r=$h;for(let s=0;s!==a;++s)t.setTextureCube(e[s]||r,o[s])}function wx(n,e,t){let i=this.cache,a=e.length,o=Yc(t,a);xn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Zh,o[r])}function Ax(n){switch(n){case 5126:return rx;case 35664:return sx;case 35665:return lx;case 35666:return cx;case 35674:return ux;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return hx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return vx;case 36294:return xx;case 36295:return bx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return wx}}var ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}},qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ax(t.type)}},Xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let o=0,r=a.length;o!==r;++o){let s=a[o];s.setValue(e,t[s.id],i)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function Ph(n,e){n.seq.push(e),n.map[e.id]=e}function Tx(n,e,t){let i=n.name,a=i.length;for(Hu.lastIndex=0;;){let o=Hu.exec(i),r=Hu.lastIndex,s=o[1],l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&r+2===a){Ph(t,c===void 0?new ju(s,n,e):new qu(s,n,e));break}else{let d=t.map[s];d===void 0&&(d=new Xu(s),Ph(t,d)),t=d}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),l=e.getUniformLocation(t,s.name);Tx(s,l,this)}let a=[],o=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):o.push(r);a.length>0&&(this.seq=a.concat(o))}setValue(e,t,i,a){let o=this.map[t];o!==void 0&&o.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let o=0,r=t.length;o!==r;++o){let s=t[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,o=e.length;a!==o;++a){let r=e[a];r.id in t&&i.push(r)}return i}};function Ih(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ex=37297,Cx=0;function Rx(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=a;r<o;r++){let s=r+1;i.push(`${s===e?">":" "} ${s}: ${t[r]}`)}return i.join(`
`)}var Lh=new xt;function Px(n){At._getMatrix(Lh,At.workingColorSpace,n);let e=`mat3( ${Lh.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case $r:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+Rx(n.getShaderSource(e),s)}else return o}function Ix(n,e){let t=Px(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[xu]:"Linear",[bu]:"Reinhard",[_u]:"Cineon",[yu]:"ACESFilmic",[Mu]:"AgX",[wu]:"Neutral",[Su]:"Custom"};function Dx(n,e){let t=Lx[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new X;function Nx(){At.getLuminanceCoefficients(qc);let n=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function zx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let o=n.getActiveAttrib(e,a),r=o.name,s=1;o.type===n.FLOAT_MAT2&&(s=2),o.type===n.FLOAT_MAT3&&(s=3),o.type===n.FLOAT_MAT4&&(s=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:s}}return t}function Cs(n){return n!==""}function Nh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(n){return n.replace(Ox,Bx)}function Bx(n,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(n){return n.replace(kx,Vx)}function Vx(n,e,t,i){let a="";for(let o=parseInt(e);o<parseInt(t);o++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function Fh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Gx={[ro]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function Hx(n){return Gx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[mr]:"ENVMAP_MODE_REFRACTION"};function jx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[ac]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};function Xx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qx[n.combine]||"ENVMAP_BLENDING_NONE"}function Yx(n,e,t,i){let a=n.getContext(),o=t.defines,r=t.vertexShader,s=t.fragmentShader,l=Hx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=jx(t),d=Xx(t),f=Ux(t),h=zx(o),p=a.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Cs).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Cs).join(`
`),g.length>0&&(g+=`
`)):(v=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),g=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?St.tonemapping_pars_fragment:"",t.toneMapping!==pi?Dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,Ix("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),r=Yu(r),r=Nh(r,t),r=Uh(r,t),s=Yu(s),s=Nh(s,t),s=Uh(s,t),r=zh(r),s=zh(s),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===ma?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ma?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+v+r,y=m+g+s,M=Ih(a,a.VERTEX_SHADER,x),S=Ih(a,a.FRAGMENT_SHADER,y);a.attachShader(p,M),a.attachShader(p,S),t.index0AttributeName!==void 0?a.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(p,0,"position"),a.linkProgram(p);function w(N){if(n.debug.checkShaderErrors){let E=a.getProgramInfoLog(p)||"",P=a.getShaderInfoLog(M)||"",_=a.getShaderInfoLog(S)||"",C=E.trim(),R=P.trim(),I=_.trim(),U=!0,H=!0;if(a.getProgramParameter(p,a.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,p,M,S);else{let L=Dh(a,M,"vertex"),F=Dh(a,S,"fragment");pt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(p,a.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+C+`
`+L+`
`+F)}else C!==""?lt("WebGLProgram: Program Info Log:",C):(R===""||I==="")&&(H=!1);H&&(N.diagnostics={runnable:U,programLog:C,vertexShader:{log:R,prefix:v},fragmentShader:{log:I,prefix:g}})}a.deleteShader(M),a.deleteShader(S),b=new xr(a,p),T=Fx(a,p)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(p,Ex)),D},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var Zx=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ju(e),t.set(e,i)),i}},Ju=class{constructor(e){this.id=Zx++,this.code=e,this.usedTimes=0}};function Jx(n){return n===za||n===Ms||n===ws}function $x(n,e,t,i,a,o){let r=new ar,s=new Zu,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,T,D,N,E,P){let _=N.fog,C=E.geometry,R=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,I=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,U=e.get(b.envMap||R,I),H=f[b.type],L=i.precision;b.precision!==null&&(L=i.getMaxPrecision(b.precision),L!==b.precision&&lt("WebGLProgram.getParameters:",b.precision,"not supported, using",L,"instead."));let F=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,G=F!==void 0?F.length:0,j=0;C.morphAttributes.position!==void 0&&(j=1),C.morphAttributes.normal!==void 0&&(j=2),C.morphAttributes.color!==void 0&&(j=3);let J,W,ee,ie;if(H){let ke=Xi[H];J=ke.vertexShader,W=ke.fragmentShader}else{J=b.vertexShader,W=b.fragmentShader;let ke=s.getVertexShaderStage(b),Ct=s.getFragmentShaderStage(b);s.update(b,ke,Ct),ee=ke.id,ie=Ct.id}let _e=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),re=E.isInstancedMesh===!0,pe=E.isBatchedMesh===!0,Se=!!b.map,Me=!!b.matcap,Ee=!!U,be=Ee&&U.isPMREMTexture===!0,Fe=!!b.aoMap,Je=!!b.lightMap,ft=!!b.bumpMap&&b.wireframe===!1,gt=!!b.normalMap,Xt=!!b.displacementMap,Pt=!!b.emissiveMap,on=!!b.metalnessMap,Ye=!!b.roughnessMap,Cn=b.anisotropy>0,$=b.clearcoat>0,jt=b.diffuseRoughness>0,Ft=b.dispersion>0,Ut=b.retroreflectivity>0,Z=b.iridescence>0,Ge=b.sheen>0,De=b.transmission>0,Ae=Cn&&!!b.anisotropyMap,V=$&&!!b.clearcoatMap,z=$&&!!b.clearcoatNormalMap,K=$&&!!b.clearcoatRoughnessMap,ae=jt&&!!b.diffuseRoughnessMap,ve=Z&&!!b.iridescenceMap,ye=Z&&!!b.iridescenceThicknessMap,Te=Ge&&!!b.sheenColorMap,ue=Ge&&!!b.sheenRoughnessMap,se=!!b.specularMap,Ce=!!b.specularColorMap,q=!!b.specularIntensityMap,ge=De&&!!b.transmissionMap,he=De&&!!b.thicknessMap,Ne=!!b.gradientMap,Re=!!b.alphaMap,Ue=b.alphaTest>0,Qe=!!b.alphaHash,dt=!!b.extensions,Pe=pi;b.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Pe=n.toneMapping);let ot=be?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,vt={shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:J,fragmentShader:W,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:L,batching:pe,batchingColor:pe&&E._colorsTexture!==null,instancing:re,instancingColor:re&&E.instanceColor!==null,instancingMorph:re&&E.morphTexture!==null,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Se,matcap:Me,envMap:Ee,envMapMode:Ee&&U.mapping,envMapPMREM:be,envMapMaxLod:be?ot.length-1:null,envMapSize:be?ot[0].width:null,aoMap:Fe,lightMap:Je,bumpMap:ft,normalMap:gt,displacementMap:Xt,emissiveMap:Pt,normalMapObjectSpace:gt&&b.normalMapType===ih,normalMapTangentSpace:gt&&b.normalMapType===Ts,packedNormalMap:gt&&b.normalMapType===Ts&&Jx(b.normalMap.format),metalnessMap:on,roughnessMap:Ye,anisotropy:Cn,anisotropyMap:Ae,clearcoat:$,clearcoatMap:V,clearcoatNormalMap:z,clearcoatRoughnessMap:K,diffuseRoughness:jt,diffuseRoughnessMap:ae,dispersion:Ft,retroreflection:Ut,iridescence:Z,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:Ge,sheenColorMap:Te,sheenRoughnessMap:ue,specularMap:se,specularColorMap:Ce,specularIntensityMap:q,transmission:De,transmissionMap:ge,thicknessMap:he,gradientMap:Ne,opaque:b.transparent===!1&&b.blending===pr&&b.alphaToCoverage===!1,alphaMap:Re,alphaTest:Ue,alphaHash:Qe,combine:b.combine,mapUv:Se&&h(b.map.channel),aoMapUv:Fe&&h(b.aoMap.channel),lightMapUv:Je&&h(b.lightMap.channel),bumpMapUv:ft&&h(b.bumpMap.channel),normalMapUv:gt&&h(b.normalMap.channel),displacementMapUv:Xt&&h(b.displacementMap.channel),emissiveMapUv:Pt&&h(b.emissiveMap.channel),metalnessMapUv:on&&h(b.metalnessMap.channel),roughnessMapUv:Ye&&h(b.roughnessMap.channel),anisotropyMapUv:Ae&&h(b.anisotropyMap.channel),clearcoatMapUv:V&&h(b.clearcoatMap.channel),clearcoatNormalMapUv:z&&h(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&h(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&h(b.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&h(b.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&h(b.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&h(b.sheenColorMap.channel),sheenRoughnessMapUv:ue&&h(b.sheenRoughnessMap.channel),specularMapUv:se&&h(b.specularMap.channel),specularColorMapUv:Ce&&h(b.specularColorMap.channel),specularIntensityMapUv:q&&h(b.specularIntensityMap.channel),transmissionMapUv:ge&&h(b.transmissionMap.channel),thicknessMapUv:he&&h(b.thicknessMap.channel),alphaMapUv:Re&&h(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(gt||Cn),vertexNormals:!!C.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!C.attributes.uv&&(Se||Re),fog:!!_,useFog:b.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||C.attributes.normal===void 0&&gt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:j,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:P.filter(ke=>ke.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Se&&b.map.isVideoTexture===!0&&At.getTransfer(b.map.colorSpace)===Ot,decodeVideoTextureEmissive:Pt&&b.emissiveMap.isVideoTexture===!0&&At.getTransfer(b.emissiveMap.colorSpace)===Ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===cn,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:dt&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&b.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function v(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)T.push(D),T.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(g(T,b),m(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function g(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function m(b,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),b.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),b.push(r.mask)}function x(b){let T=f[b.type],D;if(T){let N=Xi[T];D=xh.clone(N.uniforms)}else D=b.uniforms;return D}function y(b,T){let D=u.get(T);return D!==void 0?++D.usedTimes:(D=new Yx(n,T,b,a),c.push(D),u.set(T,D)),D}function M(b){if(--b.usedTimes===0){let T=c.indexOf(b);c[T]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function S(b){s.remove(b)}function w(){s.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:w}}function Kx(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let s=n.get(r);return s===void 0&&(s={},n.set(r,s)),s}function i(r){n.delete(r)}function a(r,s,l){n.get(r)[s]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:o}}function Qx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Oh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bh(){let n=[],e=0,t=[],i=[],a=[];function o(){e=0,t.length=0,i.length=0,a.length=0}function r(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function s(f,h,p,v,g,m){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:h,material:p,materialVariant:r(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},n[e]=x):(x.id=f.id,x.object=f,x.geometry=h,x.material=p,x.materialVariant=r(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=g,x.group=m),e++,x}function l(f,h,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);let y=s(f,h,p,v,g,m);p.transmission>0?i.push(y):p.transparent===!0?a.push(y):t.push(y)}function c(f,h,p,v,g,m){let x=s(f,h,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?a.unshift(x):t.unshift(x)}function u(f,h){t.length>1&&t.sort(f||Qx),i.length>1&&i.sort(h||Oh),a.length>1&&a.sort(h||Oh)}function d(){for(let f=e,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:a,init:o,push:l,unshift:c,finish:d,sort:u}}function eb(){let n=new WeakMap;function e(i,a){let o=n.get(i),r;return o===void 0?(r=new Bh,n.set(i,[r])):a>=o.length?(r=new Bh,o.push(r)):r=o[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function tb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Ve};break;case"SpotLight":t={position:new X,direction:new X,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function nb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ib=0;function ab(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ob(n){let e=new tb,t=nb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let a=new X,o=new rt,r=new rt;function s(c){let u=0,d=0,f=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let h=0,p=0,v=0,g=0,m=0,x=0,y=0,M=0,S=0,w=0,b=0,T=0,D=0,N=0;c.sort(ab);for(let P=0,_=c.length;P<_;P++){let C=c[P],R=C.color,I=C.intensity,U=C.distance,H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===za?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=R.r*I,d+=R.g*I,f+=R.b*I;else if(C.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(C.sh.coefficients[L],I);N++}else if(C.isSunLight){let L=e.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,G=t.get(C);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[p]=G,i.sunShadowMap[p]=H;let j=F.getViewportCount();for(let J=0;J<j;J++)i.sunShadowMatrix[v+J]=F.getMatrix(J),i.sunShadowCascade[v+J]=F._cascadeData[J];v+=j,p++}i.sun[h]=L,h++}else if(C.isDirectionalLight){let L=e.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,G=t.get(C);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,i.directionalShadow[g]=G,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=C.shadow.matrix,S++}i.directional[g]=L,g++}else if(C.isSpotLight){let L=e.get(C);L.position.setFromMatrixPosition(C.matrixWorld),L.color.copy(R).multiplyScalar(I),L.distance=U,L.coneCos=Math.cos(C.angle),L.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),L.decay=C.decay,i.spot[x]=L;let F=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,F.updateMatrices(C),C.castShadow&&D++),i.spotLightMatrix[x]=F.matrix,C.castShadow){let G=t.get(C);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=H,b++}x++}else if(C.isRectAreaLight){let L=e.get(C);L.color.copy(R).multiplyScalar(I),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=L,y++}else if(C.isPointLight){let L=e.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),L.distance=C.distance,L.decay=C.decay,C.castShadow){let F=C.shadow,G=t.get(C);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=L,m++}else if(C.isHemisphereLight){let L=e.get(C);L.skyColor.copy(C.color).multiplyScalar(I),L.groundColor.copy(C.groundColor).multiplyScalar(I),i.hemi[M]=L,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let E=i.hash;(E.sunLength!==h||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==y||E.hemiLength!==M||E.numSunShadows!==p||E.numDirectionalShadows!==S||E.numPointShadows!==w||E.numSpotShadows!==b||E.numSpotMaps!==T||E.numLightProbes!==N)&&(i.sun.length=h,i.directional.length=g,i.spot.length=x,i.rectArea.length=y,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=N,E.sunLength=h,E.directionalLength=g,E.pointLength=m,E.spotLength=x,E.rectAreaLength=y,E.hemiLength=M,E.numSunShadows=p,E.numDirectionalShadows=S,E.numPointShadows=w,E.numSpotShadows=b,E.numSpotMaps=T,E.numLightProbes=N,i.version=ib++)}function l(c,u){let d=0,f=0,h=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let M=c[x];if(M.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){let S=i.point[h];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:s,setupView:l,state:i}}function kh(n){let e=new ob(n),t=[],i=[],a=[];function o(d){u.camera=d,t.length=0,i.length=0,a.length=0}function r(d){d.isLightProbeGrid?a.push(d):t.push(d)}function s(d){i.push(d)}function l(){e.setup(t),a.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:s}}function rb(n){let e=new WeakMap;function t(a,o=0){let r=e.get(a),s;return r===void 0?(s=new kh(n),e.set(a,[s])):o>=r.length?(s=new kh(n),r.push(s)):s=r[o],s}function i(){e=new WeakMap}return{get:t,dispose:i}}var sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cb=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],ub=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Vh=new rt,Es=new X,Wu=new X;function fb(n,e,t){let i=new Hi,a=new qe,o=new qe,r=new st,s=new Ia,l=new Wl,c={},u=t.maxTextureSize,d={[Jn]:tn,[tn]:Jn,[cn]:cn},f=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:sb,fragmentShader:lb}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new It;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ut(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let m=this.type;this.render=function(w,b,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===zd&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let D=n.getRenderTarget(),N=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),P=n.state;P.setBlending(ai),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let _=m!==this.type;_&&b.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(R=>R.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,R=w.length;C<R;C++){let I=w[C],U=I.shadow;if(U===void 0){lt("WebGLShadowMap:",I,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;a.copy(U.mapSize);let H=U.getFrameExtents();a.multiply(H),o.copy(U.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(o.x=Math.floor(u/H.x),a.x=o.x*H.x,U.mapSize.x=o.x),a.y>u&&(o.y=Math.floor(u/H.y),a.y=o.y*H.y,U.mapSize.y=o.y));let L=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=L,U.map===null||_===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===hr){if(I.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Jt(a.x,a.y,{format:za,type:Vn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),U.map.texture.name=I.name+".shadowMap",U.map.depthTexture=new da(a.x,a.y,oi),U.map.depthTexture.name=I.name+".shadowMapDepth",U.map.depthTexture.format=ca,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ln,U.map.depthTexture.magFilter=ln}else I.isPointLight?(U.map=new Rs(a.x),U.map.depthTexture=new rs(a.x,Pi)):(U.map=new Jt(a.x,a.y),U.map.depthTexture=new da(a.x,a.y,Pi)),U.map.depthTexture.name=I.name+".shadowMap",U.map.depthTexture.format=ca,this.type===ro?(U.map.depthTexture.compareFunction=L?Du:Lu,U.map.depthTexture.minFilter=Zt,U.map.depthTexture.magFilter=Zt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ln,U.map.depthTexture.magFilter=ln);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==a.x||U.map.height!==a.y)&&U.map.setSize(a.x,a.y);let F=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();I.isPointLight!==!0&&U.updateMatrices(I,T);let G=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:T.layers;for(let j=0;j<F;j++){let J=U.getCamera(j);if(I.isPointLight){let W=U.camera,ee=U.matrix,ie=I.distance||W.far;ie!==W.far&&(W.far=ie,W.updateProjectionMatrix()),Es.setFromMatrixPosition(I.matrixWorld),W.position.copy(Es),Wu.copy(W.position),Wu.add(cb[j]),W.up.copy(ub[j]),W.lookAt(Wu),W.updateMatrixWorld(),ee.makeTranslation(-Es.x,-Es.y,-Es.z),Vh.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Vh,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,j),n.clear();else{j===0&&(n.setRenderTarget(U.map),n.clear());let W=U.getViewport(j);r.set(o.x*W.x,o.y*W.y,o.x*W.z,o.y*W.w),P.viewport(r)}i=U.getFrustum(j),M(b,T,J,I,G,this.type)}U.isPointLightShadow!==!0&&this.type===hr&&x(U,T),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(D,N,E)};function x(w,b){let T=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new Jt(a.x,a.y,{format:za,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(b,null,T,f,v,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(b,null,T,h,v,null)}function y(w,b,T,D){let N=null,E=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)N=E;else if(N=T.isPointLight===!0?l:s,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let P=N.uuid,_=b.uuid,C=c[P];C===void 0&&(C={},c[P]=C);let R=C[_];R===void 0&&(R=N.clone(),C[_]=R,b.addEventListener("dispose",S)),N=R}if(N.visible=b.visible,N.wireframe=b.wireframe,D===hr?N.side=b.shadowSide!==null?b.shadowSide:b.side:N.side=b.shadowSide!==null?b.shadowSide:d[b.side],N.alphaMap=b.alphaMap,N.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,N.map=b.map,N.clipShadows=b.clipShadows,N.clippingPlanes=b.clippingPlanes,N.clipIntersection=b.clipIntersection,N.displacementMap=b.displacementMap,N.displacementScale=b.displacementScale,N.displacementBias=b.displacementBias,N.wireframeLinewidth=b.wireframeLinewidth,N.linewidth=b.linewidth,T.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let P=n.properties.get(N);P.light=T}return N}function M(w,b,T,D,N,E){if(w.visible===!1)return;if(w.layers.test(N)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===hr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let C=e.update(w),R=w.material;if(Array.isArray(R)){let I=C.groups;for(let U=0,H=I.length;U<H;U++){let L=I[U],F=R[L.materialIndex];if(F&&F.visible){let G=y(w,F,D,E);w.onBeforeShadow(n,w,b,T,C,G,L),n.renderBufferDirect(T,null,C,G,w,L),w.onAfterShadow(n,w,b,T,C,G,L)}}}else if(R.visible){let I=y(w,R,D,E);w.onBeforeShadow(n,w,b,T,C,I,null),n.renderBufferDirect(T,null,C,I,w,null),w.onAfterShadow(n,w,b,T,C,I,null)}}let _=w.children;for(let C=0,R=_.length;C<R;C++)M(_[C],b,T,D,N,E)}function S(w){w.target.removeEventListener("dispose",S);for(let T in c){let D=c[T],N=w.target.uuid;N in D&&(D[N].dispose(),delete D[N])}}}function db(n,e){function t(){let q=!1,ge=new st,he=null,Ne=new st(0,0,0,0);return{setMask:function(Re){he!==Re&&!q&&(n.colorMask(Re,Re,Re,Re),he=Re)},setLocked:function(Re){q=Re},setClear:function(Re,Ue,Qe,dt,Pe){Pe===!0&&(Re*=dt,Ue*=dt,Qe*=dt),ge.set(Re,Ue,Qe,dt),Ne.equals(ge)===!1&&(n.clearColor(Re,Ue,Qe,dt),Ne.copy(ge))},reset:function(){q=!1,he=null,Ne.set(-1,0,0,0)}}}function i(){let q=!1,ge=!1,he=null,Ne=null,Re=null;return{setReversed:function(Ue){if(ge!==Ue){let Qe=e.get("EXT_clip_control");Ue?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),ge=Ue;let dt=Re;Re=null,this.setClear(dt)}},getReversed:function(){return ge},setTest:function(Ue){Ue?le(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(Ue){he!==Ue&&!q&&(n.depthMask(Ue),he=Ue)},setFunc:function(Ue){if(ge&&(Ue=ph[Ue]),Ne!==Ue){switch(Ue){case Pl:n.depthFunc(n.NEVER);break;case Il:n.depthFunc(n.ALWAYS);break;case Ll:n.depthFunc(n.LESS);break;case Qo:n.depthFunc(n.LEQUAL);break;case Dl:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Ul:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=Ue}},setLocked:function(Ue){q=Ue},setClear:function(Ue){Re!==Ue&&(Re=Ue,ge&&(Ue=1-Ue),n.clearDepth(Ue))},reset:function(){q=!1,he=null,Ne=null,Re=null,ge=!1}}}function a(){let q=!1,ge=null,he=null,Ne=null,Re=null,Ue=null,Qe=null,dt=null,Pe=null;return{setTest:function(ot){q||(ot?le(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(ot){ge!==ot&&!q&&(n.stencilMask(ot),ge=ot)},setFunc:function(ot,vt,ke){(he!==ot||Ne!==vt||Re!==ke)&&(n.stencilFunc(ot,vt,ke),he=ot,Ne=vt,Re=ke)},setOp:function(ot,vt,ke){(Ue!==ot||Qe!==vt||dt!==ke)&&(n.stencilOp(ot,vt,ke),Ue=ot,Qe=vt,dt=ke)},setLocked:function(ot){q=ot},setClear:function(ot){Pe!==ot&&(n.clearStencil(ot),Pe=ot)},reset:function(){q=!1,ge=null,he=null,Ne=null,Re=null,Ue=null,Qe=null,dt=null,Pe=null}}}let o=new t,r=new i,s=new a,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],v=null,g=!1,m=null,x=null,y=null,M=null,S=null,w=null,b=null,T=new Ve(0,0,0),D=0,N=!1,E=null,P=null,_=null,C=null,R=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(L)[1]),U=H>=1):L.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),U=H>=2);let F=null,G={},j=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),W=new st().fromArray(j),ee=new st().fromArray(J);function ie(q,ge,he,Ne){let Re=new Uint8Array(4),Ue=n.createTexture();n.bindTexture(q,Ue),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<he;Qe++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(ge+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return Ue}let _e={};_e[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),s.setClear(0),le(n.DEPTH_TEST),r.setFunc(Qo),ft(!1),gt(hu),le(n.CULL_FACE),Fe(ai);function le(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function re(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function pe(q,ge){return f[q]!==ge?(n.bindFramebuffer(q,ge),f[q]=ge,q===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ge),q===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function Se(q,ge){let he=p,Ne=!1;if(q){he=h.get(ge),he===void 0&&(he=[],h.set(ge,he));let Re=q.textures;if(he.length!==Re.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Ue=0,Qe=Re.length;Ue<Qe;Ue++)he[Ue]=n.COLOR_ATTACHMENT0+Ue;he.length=Re.length,Ne=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(he)}function Me(q){return v!==q?(n.useProgram(q),v=q,!0):!1}let Ee={[so]:n.FUNC_ADD,[Fd]:n.FUNC_SUBTRACT,[Od]:n.FUNC_REVERSE_SUBTRACT};Ee[Bd]=n.MIN,Ee[kd]=n.MAX;let be={[ic]:n.ZERO,[lo]:n.ONE,[Vd]:n.SRC_COLOR,[vu]:n.SRC_ALPHA,[Xd]:n.SRC_ALPHA_SATURATE,[jd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[Gd]:n.ONE_MINUS_SRC_COLOR,[vs]:n.ONE_MINUS_SRC_ALPHA,[qd]:n.ONE_MINUS_DST_COLOR,[Wd]:n.ONE_MINUS_DST_ALPHA,[Yd]:n.CONSTANT_COLOR,[Zd]:n.ONE_MINUS_CONSTANT_COLOR,[Jd]:n.CONSTANT_ALPHA,[$d]:n.ONE_MINUS_CONSTANT_ALPHA};function Fe(q,ge,he,Ne,Re,Ue,Qe,dt,Pe,ot){if(q===ai){g===!0&&(re(n.BLEND),g=!1);return}if(g===!1&&(le(n.BLEND),g=!0),q!==gs){if(q!==m||ot!==N){if((x!==so||S!==so)&&(n.blendEquation(n.FUNC_ADD),x=so,S=so),ot)switch(q){case pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pu:n.blendFunc(n.ONE,n.ONE);break;case mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pt("WebGLState: Invalid blending: ",q);break}else switch(q){case pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mu:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",q);break}y=null,M=null,w=null,b=null,T.set(0,0,0),D=0,m=q,N=ot}return}Re=Re||ge,Ue=Ue||he,Qe=Qe||Ne,(ge!==x||Re!==S)&&(n.blendEquationSeparate(Ee[ge],Ee[Re]),x=ge,S=Re),(he!==y||Ne!==M||Ue!==w||Qe!==b)&&(n.blendFuncSeparate(be[he],be[Ne],be[Ue],be[Qe]),y=he,M=Ne,w=Ue,b=Qe),(dt.equals(T)===!1||Pe!==D)&&(n.blendColor(dt.r,dt.g,dt.b,Pe),T.copy(dt),D=Pe),m=q,N=!1}function Je(q,ge){q.side===cn?re(n.CULL_FACE):le(n.CULL_FACE);let he=q.side===tn;ge&&(he=!he),ft(he),q.blending===pr&&q.transparent===!1?Fe(ai):Fe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),o.setMask(q.colorWrite);let Ne=q.stencilWrite;s.setTest(Ne),Ne&&(s.setMask(q.stencilWriteMask),s.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),s.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Pt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function ft(q){E!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),E=q)}function gt(q){q!==Nd?(le(n.CULL_FACE),q!==P&&(q===hu?n.cullFace(n.BACK):q===Ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),P=q}function Xt(q){q!==_&&(U&&n.lineWidth(q),_=q)}function Pt(q,ge,he){q?(le(n.POLYGON_OFFSET_FILL),(C!==ge||R!==he)&&(C=ge,R=he,r.getReversed()&&(ge=-ge,he=-he),n.polygonOffset(ge,he))):re(n.POLYGON_OFFSET_FILL)}function on(q){q?le(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function Ye(q){q===void 0&&(q=n.TEXTURE0+I-1),F!==q&&(n.activeTexture(q),F=q)}function Cn(q,ge,he){he===void 0&&(F===null?he=n.TEXTURE0+I-1:he=F);let Ne=G[he];Ne===void 0&&(Ne={type:void 0,texture:void 0},G[he]=Ne),(Ne.type!==q||Ne.texture!==ge)&&(F!==he&&(n.activeTexture(he),F=he),n.bindTexture(q,ge||_e[q]),Ne.type=q,Ne.texture=ge)}function $(){let q=G[F];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function jt(){try{n.compressedTexImage2D(...arguments)}catch(q){pt("WebGLState:",q)}}function Ft(){try{n.compressedTexImage3D(...arguments)}catch(q){pt("WebGLState:",q)}}function Ut(){try{n.texSubImage2D(...arguments)}catch(q){pt("WebGLState:",q)}}function Z(){try{n.texSubImage3D(...arguments)}catch(q){pt("WebGLState:",q)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(q){pt("WebGLState:",q)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(q){pt("WebGLState:",q)}}function Ae(){try{n.texStorage2D(...arguments)}catch(q){pt("WebGLState:",q)}}function V(){try{n.texStorage3D(...arguments)}catch(q){pt("WebGLState:",q)}}function z(){try{n.texImage2D(...arguments)}catch(q){pt("WebGLState:",q)}}function K(){try{n.texImage3D(...arguments)}catch(q){pt("WebGLState:",q)}}function ae(q){return d[q]!==void 0?d[q]:n.getParameter(q)}function ve(q,ge){d[q]!==ge&&(n.pixelStorei(q,ge),d[q]=ge)}function ye(q){W.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),W.copy(q))}function Te(q){ee.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),ee.copy(q))}function ue(q,ge){let he=c.get(ge);he===void 0&&(he=new WeakMap,c.set(ge,he));let Ne=he.get(q);Ne===void 0&&(Ne=n.getUniformBlockIndex(ge,q.name),n.uniformBlockBinding(ge,Ne,Ne),he.set(q,Ne))}function se(q,ge,he){let Re=c.get(ge).get(q);l[Re]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Re,he),l[Re]=he)}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,G={},f={},l={},h=new WeakMap,p=[],v=null,g=!1,m=null,x=null,y=null,M=null,S=null,w=null,b=null,T=new Ve(0,0,0),D=0,N=!1,E=null,P=null,_=null,C=null,R=null,W.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),s.reset()}return{buffers:{color:o,depth:r,stencil:s},enable:le,disable:re,bindFramebuffer:pe,drawBuffers:Se,useProgram:Me,setBlending:Fe,setMaterial:Je,setFlipSided:ft,setCullFace:gt,setLineWidth:Xt,setPolygonOffset:Pt,setScissorTest:on,activeTexture:Ye,bindTexture:Cn,unbindTexture:$,compressedTexImage2D:jt,compressedTexImage3D:Ft,texImage2D:z,texImage3D:K,pixelStorei:ve,getParameter:ae,updateUBOMapping:ue,uniformBlockBinding:se,texStorage2D:Ae,texStorage3D:V,texSubImage2D:Ut,texSubImage3D:Z,compressedTexSubImage2D:Ge,compressedTexSubImage3D:De,scissor:ye,viewport:Te,reset:Ce}}function hb(n,e,t,i,a,o,r){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,v=new FinalizationRegistry(V=>p.delete(V)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(V,z){return g?new OffscreenCanvas(V,z):Kr("canvas")}function x(V,z,K){let ae=1,ve=Ae(V);if((ve.width>K||ve.height>K)&&(ae=K/Math.max(ve.width,ve.height)),ae<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let ye=Math.floor(ae*ve.width),Te=Math.floor(ae*ve.height);f===void 0&&(f=m(ye,Te));let ue=z?m(ye,Te):f;return ue.width=ye,ue.height=Te,ue.getContext("2d").drawImage(V,0,0,ye,Te),lt("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ye+"x"+Te+")."),ue}else return"data"in V&&lt("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),V;return V}function y(V){return V.generateMipmaps}function M(V){n.generateMipmap(V)}function S(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(V,z,K,ae,ve,ye=!1){if(V!==null){if(n[V]!==void 0)return n[V];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Te;ae&&(Te=e.get("EXT_texture_norm16"),Te||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=z;if(z===n.RED&&(K===n.FLOAT&&(ue=n.R32F),K===n.HALF_FLOAT&&(ue=n.R16F),K===n.UNSIGNED_BYTE&&(ue=n.R8),K===n.UNSIGNED_SHORT&&Te&&(ue=Te.R16_EXT),K===n.SHORT&&Te&&(ue=Te.R16_SNORM_EXT)),z===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.R8UI),K===n.UNSIGNED_SHORT&&(ue=n.R16UI),K===n.UNSIGNED_INT&&(ue=n.R32UI),K===n.BYTE&&(ue=n.R8I),K===n.SHORT&&(ue=n.R16I),K===n.INT&&(ue=n.R32I)),z===n.RG&&(K===n.FLOAT&&(ue=n.RG32F),K===n.HALF_FLOAT&&(ue=n.RG16F),K===n.UNSIGNED_BYTE&&(ue=n.RG8),K===n.UNSIGNED_SHORT&&Te&&(ue=Te.RG16_EXT),K===n.SHORT&&Te&&(ue=Te.RG16_SNORM_EXT)),z===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.RG8UI),K===n.UNSIGNED_SHORT&&(ue=n.RG16UI),K===n.UNSIGNED_INT&&(ue=n.RG32UI),K===n.BYTE&&(ue=n.RG8I),K===n.SHORT&&(ue=n.RG16I),K===n.INT&&(ue=n.RG32I)),z===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),K===n.UNSIGNED_INT&&(ue=n.RGB32UI),K===n.BYTE&&(ue=n.RGB8I),K===n.SHORT&&(ue=n.RGB16I),K===n.INT&&(ue=n.RGB32I)),z===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),K===n.UNSIGNED_INT&&(ue=n.RGBA32UI),K===n.BYTE&&(ue=n.RGBA8I),K===n.SHORT&&(ue=n.RGBA16I),K===n.INT&&(ue=n.RGBA32I)),z===n.RGB&&(K===n.UNSIGNED_SHORT&&Te&&(ue=Te.RGB16_EXT),K===n.SHORT&&Te&&(ue=Te.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ue=n.R11F_G11F_B10F)),z===n.RGBA){let se=ye?$r:At.getTransfer(ve);K===n.FLOAT&&(ue=n.RGBA32F),K===n.HALF_FLOAT&&(ue=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ue=se===Ot?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Te&&(ue=Te.RGBA16_EXT),K===n.SHORT&&Te&&(ue=Te.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function b(V,z){let K;return V?z===null||z===Pi||z===uo?K=n.DEPTH24_STENCIL8:z===oi?K=n.DEPTH32F_STENCIL8:z===gr&&(K=n.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===Pi||z===uo?K=n.DEPTH_COMPONENT24:z===oi?K=n.DEPTH_COMPONENT32F:z===gr&&(K=n.DEPTH_COMPONENT16),K}function T(V,z){return y(V)===!0||V.isFramebufferTexture&&V.minFilter!==ln&&V.minFilter!==Zt?Math.log2(Math.max(z.width,z.height))+1:V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?z.mipmaps.length:1}function D(V){let z=new WeakRef(V);i.get(V).__ref=z,p.add(z),v.register(V,z,z)}function N(V){let z=i.get(V).__ref;z!==void 0&&(p.delete(z),v.unregister(z))}function E(V){_(V.target)}function P(V){C(V.target)}function _(V){V.removeEventListener("dispose",E),N(V),I(V),V.isVideoTexture&&u.delete(V),V.isHTMLTexture&&d.delete(V)}function C(V){V.removeEventListener("dispose",P),N(V),H(V)}function R(){for(let V of p){let z=V.deref();z!==void 0&&(z.isRenderTarget===!0?C(z):_(z))}p.clear(),d.clear()}function I(V){let z=i.get(V);if(z.__webglInit===void 0)return;let K=V.source,ae=h.get(K);if(ae){let ve=ae[z.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&U(V),Object.keys(ae).length===0&&h.delete(K)}i.remove(V)}function U(V){let z=i.get(V);n.deleteTexture(z.__webglTexture);let K=V.source,ae=h.get(K);delete ae[z.__cacheKey],r.memory.textures--}function H(V){let z=i.get(V);z.__depthDisposeCallback&&z.__depthDisposeCallback();let K=V.depthTexture;if(K&&K.renderTarget===V&&_(K),V.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(z.__webglFramebuffer[ve]))for(let ye=0;ye<z.__webglFramebuffer[ve].length;ye++)n.deleteFramebuffer(z.__webglFramebuffer[ve][ye]);else n.deleteFramebuffer(z.__webglFramebuffer[ve]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[ve])}else{if(Array.isArray(z.__webglFramebuffer))for(let ve=0;ve<z.__webglFramebuffer.length;ve++)n.deleteFramebuffer(z.__webglFramebuffer[ve]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let ve=0;ve<z.__webglColorRenderbuffer.length;ve++)z.__webglColorRenderbuffer[ve]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[ve]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let ae=V.textures;for(let ve=0,ye=ae.length;ve<ye;ve++){let Te=i.get(ae[ve]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),r.memory.textures--),i.remove(ae[ve])}i.remove(V)}let L=0;function F(){L=0}function G(){return L}function j(V){L=V}function J(){let V=L;return V>=a.maxTextures&&lt("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+a.maxTextures),L+=1,V}function W(V){let z=[];return z.push(V.wrapS),z.push(V.wrapT),z.push(V.wrapR||0),z.push(V.magFilter),z.push(V.minFilter),z.push(V.anisotropy),z.push(V.internalFormat),z.push(V.format),z.push(V.type),z.push(V.generateMipmaps),z.push(V.mipmapsAutoUpdate),z.push(V.premultiplyAlpha),z.push(V.flipY),z.push(V.unpackAlignment),z.push(V.colorSpace),z.join()}function ee(V,z){let K=i.get(V);if(V.isVideoTexture&&Ge(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&K.__version!==V.version){let ae=V.image;if(ae===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(K,V,z);return}}else V.isExternalTexture&&(K.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+z)}function ie(V,z){let K=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&K.__version!==V.version){Je(K,V,z);return}else V.isExternalTexture&&(K.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+z)}function _e(V,z){let K=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&K.__version!==V.version){Je(K,V,z);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+z)}function le(V,z){let K=i.get(V);if(V.version>0&&K.__version!==V.version){ft(K,V,z);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+z)}let re={[On]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[Fl]:n.MIRRORED_REPEAT},pe={[ln]:n.NEAREST,[th]:n.NEAREST_MIPMAP_NEAREST,[xs]:n.NEAREST_MIPMAP_LINEAR,[Zt]:n.LINEAR,[sc]:n.LINEAR_MIPMAP_NEAREST,[Kt]:n.LINEAR_MIPMAP_LINEAR},Se={[oh]:n.NEVER,[Nu]:n.ALWAYS,[rh]:n.LESS,[Lu]:n.LEQUAL,[sh]:n.EQUAL,[Du]:n.GEQUAL,[lh]:n.GREATER,[ch]:n.NOTEQUAL};function Me(V,z){if(z.type===oi&&e.has("OES_texture_float_linear")===!1&&(z.magFilter===Zt||z.magFilter===sc||z.magFilter===xs||z.magFilter===Kt||z.minFilter===Zt||z.minFilter===sc||z.minFilter===xs||z.minFilter===Kt)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(V,n.TEXTURE_WRAP_S,re[z.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,re[z.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,re[z.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,pe[z.magFilter]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,pe[z.minFilter]),z.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,Se[z.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===ln||z.minFilter!==xs&&z.minFilter!==Kt||z.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||i.get(z).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(V,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,a.getMaxAnisotropy())),i.get(z).__currentAnisotropy=z.anisotropy}}}function Ee(V,z){let K=!1;V.__webglInit===void 0&&(V.__webglInit=!0,z.addEventListener("dispose",E),D(z));let ae=z.source,ve=h.get(ae);ve===void 0&&(ve={},h.set(ae,ve));let ye=W(z);if(ye!==V.__cacheKey){ve[ye]===void 0&&(ve[ye]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,K=!0),ve[ye].usedTimes++;let Te=ve[V.__cacheKey];Te!==void 0&&(ve[V.__cacheKey].usedTimes--,Te.usedTimes===0&&U(z)),V.__cacheKey=ye,V.__webglTexture=ve[ye].texture}return K}function be(V,z,K){return Math.floor(Math.floor(V/K)/z)}function Fe(V,z,K,ae){let ye=V.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,z.width,z.height,K,ae,z.data);else{ye.sort((q,ge)=>q.start-ge.start);let Te=0;for(let q=1;q<ye.length;q++){let ge=ye[Te],he=ye[q],Ne=ge.start+ge.count,Re=be(he.start,z.width,4),Ue=be(ge.start,z.width,4);he.start<=Ne+1&&Re===Ue&&be(he.start+he.count-1,z.width,4)===Re?ge.count=Math.max(ge.count,he.start+he.count-ge.start):(++Te,ye[Te]=he)}ye.length=Te+1;let ue=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,z.width);for(let q=0,ge=ye.length;q<ge;q++){let he=ye[q],Ne=Math.floor(he.start/4),Re=Math.ceil(he.count/4),Ue=Ne%z.width,Qe=Math.floor(Ne/z.width),dt=Re,Pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(n.TEXTURE_2D,0,Ue,Qe,dt,Pe,K,ae,z.data)}V.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ue),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function Je(V,z,K){let ae=n.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),z.isData3DTexture&&(ae=n.TEXTURE_3D);let ve=Ee(V,z),ye=z.source;t.bindTexture(ae,V.__webglTexture,n.TEXTURE0+K);let Te=i.get(ye);if(ye.version!==Te.__version||ve===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let Pe=At.getPrimaries(At.workingColorSpace),ot=z.colorSpace===Ii?null:At.getPrimaries(z.colorSpace),vt=z.colorSpace===Ii||Pe===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}t.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment);let se=x(z.image,!1,a.maxTextureSize);se=De(z,se);let Ce=o.convert(z.format,z.colorSpace),q=o.convert(z.type),ge=w(z.internalFormat,Ce,q,z.normalized,z.colorSpace,z.isVideoTexture);Me(ae,z);let he,Ne=z.mipmaps,Re=z.isVideoTexture!==!0,Ue=Te.__version===void 0||ve===!0,Qe=ye.dataReady,dt=T(z,se);if(z.isDepthTexture)ge=b(z.format===pa,z.type),Ue&&(Re?t.texStorage2D(n.TEXTURE_2D,1,ge,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,ge,se.width,se.height,0,Ce,q,null));else if(z.isDataTexture)if(Ne.length>0){Re&&Ue&&t.texStorage2D(n.TEXTURE_2D,dt,ge,Ne[0].width,Ne[0].height);for(let Pe=0,ot=Ne.length;Pe<ot;Pe++)he=Ne[Pe],Re?Qe&&t.texSubImage2D(n.TEXTURE_2D,Pe,0,0,he.width,he.height,Ce,q,he.data):t.texImage2D(n.TEXTURE_2D,Pe,ge,he.width,he.height,0,Ce,q,he.data);z.generateMipmaps=!1}else Re?(Ue&&t.texStorage2D(n.TEXTURE_2D,dt,ge,se.width,se.height),Qe&&Fe(z,se,Ce,q)):t.texImage2D(n.TEXTURE_2D,0,ge,se.width,se.height,0,Ce,q,se.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){Re&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,ge,Ne[0].width,Ne[0].height,se.depth);for(let Pe=0,ot=Ne.length;Pe<ot;Pe++)if(he=Ne[Pe],z.format!==Mn)if(Ce!==null)if(Re){if(Qe)if(z.layerUpdates.size>0){let vt=Gu(he.width,he.height,z.format,z.type);for(let ke of z.layerUpdates){let Ct=he.data.subarray(ke*vt/he.data.BYTES_PER_ELEMENT,(ke+1)*vt/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pe,0,0,ke,he.width,he.height,1,Ce,Ct)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pe,0,0,0,he.width,he.height,se.depth,Ce,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Pe,ge,he.width,he.height,se.depth,0,he.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Qe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Pe,0,0,0,he.width,he.height,se.depth,Ce,q,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Pe,ge,he.width,he.height,se.depth,0,Ce,q,he.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{Re&&Ue&&t.texStorage2D(n.TEXTURE_2D,dt,ge,Ne[0].width,Ne[0].height);for(let Pe=0,ot=Ne.length;Pe<ot;Pe++)he=Ne[Pe],z.format!==Mn?Ce!==null?Re?Qe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Pe,0,0,he.width,he.height,Ce,he.data):t.compressedTexImage2D(n.TEXTURE_2D,Pe,ge,he.width,he.height,0,he.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Qe&&t.texSubImage2D(n.TEXTURE_2D,Pe,0,0,he.width,he.height,Ce,q,he.data):t.texImage2D(n.TEXTURE_2D,Pe,ge,he.width,he.height,0,Ce,q,he.data)}else if(z.isDataArrayTexture)if(Re){if(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,ge,se.width,se.height,se.depth),Qe)if(z.layerUpdates.size>0){let Pe=Gu(se.width,se.height,z.format,z.type);for(let ot of z.layerUpdates){let vt=se.data.subarray(ot*Pe/se.data.BYTES_PER_ELEMENT,(ot+1)*Pe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,se.width,se.height,1,Ce,q,vt)}z.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ce,q,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ge,se.width,se.height,se.depth,0,Ce,q,se.data);else if(z.isData3DTexture)Re?(Ue&&t.texStorage3D(n.TEXTURE_3D,dt,ge,se.width,se.height,se.depth),Qe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ce,q,se.data)):t.texImage3D(n.TEXTURE_3D,0,ge,se.width,se.height,se.depth,0,Ce,q,se.data);else if(z.isFramebufferTexture){if(Ue)if(Re)t.texStorage2D(n.TEXTURE_2D,dt,ge,se.width,se.height);else{let Pe=se.width,ot=se.height;for(let vt=0;vt<dt;vt++)t.texImage2D(n.TEXTURE_2D,vt,ge,Pe,ot,0,Ce,q,null),Pe>>=1,ot>>=1}}else if(z.isHTMLTexture){if("texElementImage2D"in n){let Pe=n.canvas;if(Pe.hasAttribute("layoutsubtree")||Pe.setAttribute("layoutsubtree","true"),se.parentNode!==Pe){Pe.appendChild(se),d.add(z),Pe.onpaint=ot=>{let vt=ot.changedElements;for(let ke of d)vt.includes(ke.image)&&(ke.needsUpdate=!0)},Pe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let vt=n.RGBA,ke=n.RGBA,Ct=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,vt,ke,Ct,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Re&&Ue){let Pe=Ae(Ne[0]);t.texStorage2D(n.TEXTURE_2D,dt,ge,Pe.width,Pe.height)}for(let Pe=0,ot=Ne.length;Pe<ot;Pe++)he=Ne[Pe],Re?Qe&&t.texSubImage2D(n.TEXTURE_2D,Pe,0,0,Ce,q,he):t.texImage2D(n.TEXTURE_2D,Pe,ge,Ce,q,he);z.generateMipmaps=!1}else if(Re){if(Ue){let Pe=Ae(se);t.texStorage2D(n.TEXTURE_2D,dt,ge,Pe.width,Pe.height)}Qe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,q,se)}else t.texImage2D(n.TEXTURE_2D,0,ge,Ce,q,se);y(z)&&z.mipmapsAutoUpdate===!0&&M(ae),Te.__version=ye.version,z.onUpdate&&z.onUpdate(z)}V.__version=z.version}function ft(V,z,K){if(z.image.length!==6)return;let ae=Ee(V,z),ve=z.source;t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+K);let ye=i.get(ve);if(ve.version!==ye.__version||ae===!0){t.activeTexture(n.TEXTURE0+K);let Te=At.getPrimaries(At.workingColorSpace),ue=z.colorSpace===Ii?null:At.getPrimaries(z.colorSpace),se=z.colorSpace===Ii||Te===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ce=z.isCompressedTexture||z.image[0].isCompressedTexture,q=z.image[0]&&z.image[0].isDataTexture,ge=[];for(let ke=0;ke<6;ke++)!Ce&&!q?ge[ke]=x(z.image[ke],!0,a.maxCubemapSize):ge[ke]=q?z.image[ke].image:z.image[ke],ge[ke]=De(z,ge[ke]);let he=ge[0],Ne=o.convert(z.format,z.colorSpace),Re=o.convert(z.type),Ue=w(z.internalFormat,Ne,Re,z.normalized,z.colorSpace),Qe=z.isVideoTexture!==!0,dt=ye.__version===void 0||ae===!0,Pe=ve.dataReady,ot=T(z,he);Me(n.TEXTURE_CUBE_MAP,z);let vt;if(z.isDepthTexture){if(Ue=b(z.format===pa,z.type),dt)if(Qe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ue,he.width,he.height);else for(let ke=0;ke<6;ke++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ue,he.width,he.height,0,Ne,Re,null)}else if(Ce){Qe&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Ue,he.width,he.height);for(let ke=0;ke<6;ke++){vt=ge[ke].mipmaps;for(let Ct=0;Ct<vt.length;Ct++){let ct=vt[Ct];z.format!==Mn?Ne!==null?Qe?Pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ct,0,0,ct.width,ct.height,Ne,ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ct,Ue,ct.width,ct.height,0,ct.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ct,0,0,ct.width,ct.height,Ne,Re,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ct,Ue,ct.width,ct.height,0,Ne,Re,ct.data)}}}else{if(vt=z.mipmaps,Qe&&dt){vt.length>0&&ot++;let ke=Ae(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Ue,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(q){Qe?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ge[ke].width,ge[ke].height,Ne,Re,ge[ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ue,ge[ke].width,ge[ke].height,0,Ne,Re,ge[ke].data);for(let Ct=0;Ct<vt.length;Ct++){let yt=vt[Ct].image[ke].image;Qe?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ct+1,0,0,yt.width,yt.height,Ne,Re,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ct+1,Ue,yt.width,yt.height,0,Ne,Re,yt.data)}}else{Qe?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Ne,Re,ge[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ue,Ne,Re,ge[ke]);for(let Ct=0;Ct<vt.length;Ct++){let ct=vt[Ct];Qe?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ct+1,0,0,Ne,Re,ct.image[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ct+1,Ue,Ne,Re,ct.image[ke])}}}y(z)&&z.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ye.__version=ve.version,z.onUpdate&&z.onUpdate(z)}V.__version=z.version}function gt(V,z,K,ae,ve,ye){let Te=o.convert(K.format,K.colorSpace),ue=o.convert(K.type),se=w(K.internalFormat,Te,ue,K.normalized,K.colorSpace),Ce=i.get(z),q=i.get(K);if(q.__renderTarget=z,!Ce.__hasExternalTextures){let ge=Math.max(1,z.width>>ye),he=Math.max(1,z.height>>ye);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,ye,se,ge,he,z.depth,0,Te,ue,null):t.texImage2D(ve,ye,se,ge,he,0,Te,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,V),Z(z)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ve,q.__webglTexture,0,Ut(z)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ve,q.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(V,z,K){if(n.bindRenderbuffer(n.RENDERBUFFER,V),z.depthBuffer){let ae=z.depthTexture,ve=ae&&ae.isDepthTexture?ae.type:null,ye=b(z.stencilBuffer,ve),Te=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Z(z)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(z),ye,z.width,z.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(z),ye,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,ye,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,V)}else{let ae=z.textures;for(let ve=0;ve<ae.length;ve++){let ye=ae[ve],Te=o.convert(ye.format,ye.colorSpace),ue=o.convert(ye.type),se=w(ye.internalFormat,Te,ue,ye.normalized,ye.colorSpace);Z(z)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(z),se,z.width,z.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(z),se,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,se,z.width,z.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(V,z,K){let ae=z.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,V),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ve=i.get(z.depthTexture);ve.__renderTarget=z;let ye=ae?z.depthTexture.image[0]:z.depthTexture.image;(!ve.__webglTexture||ye.width!==z.width||ye.height!==z.height)&&(ye.width=z.width,ye.height=z.height,z.depthTexture.needsUpdate=!0),ae?le(z.depthTexture,0):ee(z.depthTexture,0);let Te=ve.__webglTexture,ue=Ut(z),se=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Ce=z.depthTexture.format===pa?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(z.depthTexture.format===ca)Z(z)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,se,Te,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,se,Te,0);else if(z.depthTexture.format===pa)Z(z)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,se,Te,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,se,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(V){let z=i.get(V),K=V.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==V.depthTexture){let ae=V.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),ae){let ve=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,ae.removeEventListener("dispose",ve)};ae.addEventListener("dispose",ve),z.__depthDisposeCallback=ve}z.__boundDepthTexture=ae}if(V.depthTexture&&!z.__autoAllocateDepthBuffer)if(K)for(let ae=0;ae<6;ae++)Pt(z.__webglFramebuffer[ae],V,ae);else V.texture.mipmaps.length>0?Pt(z.__webglFramebuffer[0],V,0):Pt(z.__webglFramebuffer,V,0);else if(K){z.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer[ae]),z.__webglDepthbuffer[ae]===void 0)z.__webglDepthbuffer[ae]=n.createRenderbuffer(),Xt(z.__webglDepthbuffer[ae],V,!1);else{let ve=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=z.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,ye)}}else if(V.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=n.createRenderbuffer(),Xt(z.__webglDepthbuffer,V,!1);else{let ve=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=z.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(V,z,K){let ae=i.get(V);z!==void 0&&gt(ae.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&on(V)}function Cn(V){let z=V.texture,K=i.get(V),ae=i.get(z);V.addEventListener("dispose",P),D(V);let ve=V.textures,ye=V.isWebGLCubeRenderTarget===!0,Te=ve.length>1;if(Te||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=z.version,r.memory.textures++),ye){K.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(z.mipmaps.length>0){K.__webglFramebuffer[ue]=[];for(let se=0;se<z.mipmaps.length;se++)K.__webglFramebuffer[ue][se]=n.createFramebuffer()}else K.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(z.mipmaps.length>0){K.__webglFramebuffer=[];for(let ue=0;ue<z.mipmaps.length;ue++)K.__webglFramebuffer[ue]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ue=0,se=ve.length;ue<se;ue++){let Ce=i.get(ve[ue]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),r.memory.textures++)}if(V.samples>0&&Z(V)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ue=0;ue<ve.length;ue++){let se=ve[ue];K.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ue]);let Ce=o.convert(se.format,se.colorSpace),q=o.convert(se.type),ge=w(se.internalFormat,Ce,q,se.normalized,se.colorSpace,V.isXRRenderTarget===!0),he=Ut(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,ge,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,K.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Xt(K.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Me(n.TEXTURE_CUBE_MAP,z);for(let ue=0;ue<6;ue++)if(z.mipmaps.length>0)for(let se=0;se<z.mipmaps.length;se++)gt(K.__webglFramebuffer[ue][se],V,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,se);else gt(K.__webglFramebuffer[ue],V,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);y(z)?M(n.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ue=0,se=ve.length;ue<se;ue++){let Ce=ve[ue],q=i.get(Ce),ge=n.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(ge=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,q.__webglTexture),Me(ge,Ce),gt(K.__webglFramebuffer,V,Ce,n.COLOR_ATTACHMENT0+ue,ge,0),y(Ce)&&M(ge)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(ue=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,ae.__webglTexture),Me(ue,z),z.mipmaps.length>0)for(let se=0;se<z.mipmaps.length;se++)gt(K.__webglFramebuffer[se],V,z,n.COLOR_ATTACHMENT0,ue,se);else gt(K.__webglFramebuffer,V,z,n.COLOR_ATTACHMENT0,ue,0);y(z)?M(ue):z.mipmaps.length>0&&n.texParameteri(ue,n.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),t.unbindTexture()}V.depthBuffer&&on(V)}function $(V){let z=V.textures;for(let K=0,ae=z.length;K<ae;K++){let ve=z[K];if(y(ve)&&ve.mipmapsAutoUpdate===!0){let ye=S(V),Te=i.get(ve).__webglTexture;t.bindTexture(ye,Te),M(ye),t.unbindTexture()}}}let jt=[];function Ft(V){if(V.samples>0){if(Z(V)===!1){let z=V.textures,K=V.width,ae=V.height,ve=n.COLOR_BUFFER_BIT,ye=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(V),ue=z.length>1;if(ue)for(let Ce=0;Ce<z.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ce=0;Ce<z.length;Ce++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ce]);let q=i.get(z[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,q,0)}n.blitFramebuffer(0,0,K,ae,0,0,K,ae,ve,n.NEAREST),l===!0&&(jt.length=0,jt.push(n.COLOR_ATTACHMENT0+Ce),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&jt.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Ce=0;Ce<z.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ce]);let q=i.get(z[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,q,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&l){let z=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[z])}}}function Ut(V){return Math.min(a.maxSamples,V.samples)}function Z(V){let z=i.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function Ge(V){let z=r.render.frame;u.get(V)!==z&&(u.set(V,z),V.update())}function De(V,z){let K=V.colorSpace,ae=V.format,ve=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||K!==ua&&K!==Ii&&(At.getTransfer(K)===Ot?(ae!==Mn||ve!==mn)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",K)),z}function Ae(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=F,this.getTextureUnits=G,this.setTextureUnits=j,this.setTexture2D=ee,this.setTexture2DArray=ie,this.setTexture3D=_e,this.setTextureCube=le,this.rebindTextures=Ye,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Z,this.dispose=R}function pb(n,e){function t(i,a=Ii){let o,r=At.getTransfer(a);if(i===mn)return n.UNSIGNED_BYTE;if(i===cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tu)return n.BYTE;if(i===Eu)return n.SHORT;if(i===gr)return n.UNSIGNED_SHORT;if(i===lc)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===Pu)return n.ALPHA;if(i===Iu)return n.RGB;if(i===Mn)return n.RGBA;if(i===ca)return n.DEPTH_COMPONENT;if(i===pa)return n.DEPTH_STENCIL;if(i===vr)return n.RED;if(i===fc)return n.RED_INTEGER;if(i===za)return n.RG;if(i===dc)return n.RG_INTEGER;if(i===hc)return n.RGBA_INTEGER;if(i===bs||i===_s||i===ys||i===Ss)if(r===Ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===bs)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_s)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ys)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ss)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===bs)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_s)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ys)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ss)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pc||i===mc||i===gc||i===vc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===pc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xc||i===bc||i===_c||i===yc||i===Sc||i===Ms||i===Mc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===xc||i===bc)return r===Ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===_c)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===yc)return o.COMPRESSED_R11_EAC;if(i===Sc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Ms)return o.COMPRESSED_RG11_EAC;if(i===Mc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wc||i===Ac||i===Tc||i===Ec||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===zc||i===Fc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===wc)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ac)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tc)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ec)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cc)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uc)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return r===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oc||i===Bc||i===kc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Oc)return r===Ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vc||i===Gc||i===ws||i===Hc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Vc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ws)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ss(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $t({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends Gi{constructor(e,t){super();let i=this,a=null,o=1,r=null,s="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,v=typeof XRWebGLBinding<"u",g=new $u,m={},x=t.getContextAttributes(),y=null,M=null,S=[],w=[],b=new qe,T=null,D=null,N=new jn;N.viewport=new st;let E=new jn;E.viewport=new st;let P=[N,E],_=new nc,C=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ee=S[W];return ee===void 0&&(ee=new or,S[W]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(W){let ee=S[W];return ee===void 0&&(ee=new or,S[W]=ee),ee.getGripSpace()},this.getHand=function(W){let ee=S[W];return ee===void 0&&(ee=new or,S[W]=ee),ee.getHandSpace()};function I(W){let ee=w.indexOf(W.inputSource);if(ee===-1)return;let ie=S[ee];ie!==void 0&&(ie.update(W.inputSource,W.frame,c||r),ie.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){a.removeEventListener("select",I),a.removeEventListener("selectstart",I),a.removeEventListener("selectend",I),a.removeEventListener("squeeze",I),a.removeEventListener("squeezestart",I),a.removeEventListener("squeezeend",I),a.removeEventListener("end",U),a.removeEventListener("inputsourceschange",H);for(let W=0;W<S.length;W++){let ee=w[W];ee!==null&&(w[W]=null,S[W].disconnect(ee))}C=null,R=null,g.reset();for(let W in m)delete m[W];if(e.setRenderTarget(y),h=null,f=null,d=null,a=null,M=null,J.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),D!==null){let W=D.camera;W.fov=D.fov,W.zoom=D.zoom,W.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){s=W,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return p},this.getSession=function(){return a},this.setSession=async function(W){if(a=W,a!==null){if(y=e.getRenderTarget(),a.addEventListener("select",I),a.addEventListener("selectstart",I),a.addEventListener("selectend",I),a.addEventListener("squeeze",I),a.addEventListener("squeezestart",I),a.addEventListener("squeezeend",I),a.addEventListener("end",U),a.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,_e=null,le=null;x.depth&&(le=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?pa:ca,_e=x.stencil?uo:Pi);let re={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:o};d=this.getBinding(),f=d.createProjectionLayer(re),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Jt(f.textureWidth,f.textureHeight,{format:Mn,type:mn,depthTexture:new da(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(a,t,ie),a.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Jt(h.framebufferWidth,h.framebufferHeight,{format:Mn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(s),J.setContext(a),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(W){for(let ee=0;ee<W.removed.length;ee++){let ie=W.removed[ee],_e=w.indexOf(ie);_e>=0&&(w[_e]=null,S[_e].disconnect(ie))}for(let ee=0;ee<W.added.length;ee++){let ie=W.added[ee],_e=w.indexOf(ie);if(_e===-1){for(let re=0;re<S.length;re++)if(re>=w.length){w.push(ie),_e=re;break}else if(w[re]===null){w[re]=ie,_e=re;break}if(_e===-1)break}let le=S[_e];le&&le.connect(ie)}}function L(W,ee){ee===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ee.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(a===null)return;let ee=W.near,ie=W.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),_.near=E.near=N.near=ee,_.far=E.far=N.far=ie,(C!==_.near||R!==_.far)&&(a.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,R=_.far),_.layers.mask=W.layers.mask|6,N.layers.mask=_.layers.mask&-5,E.layers.mask=_.layers.mask&-3;let _e=W.parent,le=_.cameras;L(_,_e);for(let re=0;re<le.length;re++)L(le[re],_e);_.projectionMatrix.copy(N.projectionMatrix),_.projectionMatrixInverse.copy(N.projectionMatrixInverse),D===null&&W.isPerspectiveCamera&&(D={camera:W,fov:W.fov,zoom:W.zoom}),F(W,_,_e)};function F(W,ee,ie){ie===null?W.matrix.copy(ee.matrixWorld):(W.matrix.copy(ie.matrixWorld),W.matrix.invert(),W.matrix.multiply(ee.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ee.projectionMatrix),W.projectionMatrixInverse.copy(ee.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=nr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(_)},this.getCameraTexture=function(W){return m[W]};let G=null;function j(W,ee){if(u=ee.getViewerPose(c||r),p=ee,u!==null){let ie=u.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let _e=!1;ie.length!==_.cameras.length&&(_.cameras.length=0,_e=!0);for(let Se=0;Se<ie.length;Se++){let Me=ie[Se],Ee=null;if(h!==null)Ee=h.getViewport(Me);else{let Fe=d.getViewSubImage(f,Me);Ee=Fe.viewport,Se===0&&(e.setRenderTargetTextures(M,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(M))}let be=P[Se];be===void 0&&(be=new jn,be.layers.enable(Se),be.viewport=new st,P[Se]=be),be.matrix.fromArray(Me.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Me.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Se===0&&(_.matrix.copy(be.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),_e===!0&&_.cameras.push(be)}let le=a.enabledFeatures;if(le&&le.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Se=d.getDepthInformation(ie[0]);Se&&Se.isValid&&Se.texture&&g.init(Se,a.renderState)}if(le&&le.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let Se=0;Se<ie.length;Se++){let Me=ie[Se].camera;if(Me){let Ee=m[Me];Ee||(Ee=new ss,m[Me]=Ee);let be=d.getCameraImage(Me);Ee.sourceTexture=be}}}}for(let ie=0;ie<S.length;ie++){let _e=w[ie],le=S[ie];_e!==null&&le!==void 0&&le.update(_e,ee,c||r)}G&&G(W,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),p=null}let J=new Gh;J.setAnimationLoop(j),this.setAnimationLoop=function(W){G=W},this.dispose=function(){}}},vb=new rt,Kh=new xt;Kh.set(-1,0,0,0,1,0,0,0,1);function xb(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Bu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,x,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(g,m):m.isMeshLambertMaterial?(o(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(g,m),d(g,m)):m.isMeshPhongMaterial?(o(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(g,m),f(g,m),m.isMeshPhysicalMaterial&&h(g,m,M)):m.isMeshMatcapMaterial?(o(g,m),p(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),v(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&s(g,m)):m.isPointsMaterial?l(g,m,x,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),y=x.envMap,M=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(vb.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function s(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function bb(n,e,t,i){let a={},o={};function r(x,y){let M=y.program;i.uniformBlockBinding(x,M,a[x.id])}function s(x,y){let M=a[x.id];M===void 0&&(p(x),M=l(x),a[x.id]=M,x.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(x,S);let w=e.render.frame;o[x.id]!==w&&(c(x),o[x.id]=w)}function l(x){let y=n.createBuffer(),M=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(x){let y=a[x.id],M=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,b=M.length;w<b;w++){let T=M[w];if(Array.isArray(T))for(let D=0,N=T.length;D<N;D++)u(T[D],w,D,S);else u(T,w,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,y,M,S){if(f(x,y,M,S)===!0){let w=x.__offset,b=x.value;if(Array.isArray(b)){let T=0;for(let D=0;D<b.length;D++){let N=b[D],E=v(N,!0);d(N,x.__data,T),T+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,x.__data)}}function d(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function f(x,y,M,S){let w=x.value,b=y+"_"+M;if(Array.isArray(w)){S[b]===void 0&&(S[b]=[]);let T=S[b],D=!1;for(let N=0;N<w.length;N++)h(w[N],T,N)===!0&&(D=!0);return D}return h(w,S,b)}function h(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{let S=y[M];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function p(x){let y=x.uniforms,M=0,S=16;for(let b=0,T=y.length;b<T;b++){let D=Array.isArray(y[b])?y[b]:[y[b]];for(let N=0,E=D.length;N<E;N++){let P=D[N],_=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(y[b])||Array.isArray(P.value),R=M;for(let U=0,H=_.length;U<H;U++){let L=_[U],F=v(L,C),G=M%S,j=G%F.boundary,J=G+j;M+=j,J!==0&&S-J<F.storage&&(M+=S-J),U===0&&(R=M),M+=F.storage}let I=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new I((M-R)/Float32Array.BYTES_PER_ELEMENT),P.__offset=R}}let w=M%S;return w>0&&(M+=S-w),x.__size=M,x.__cache={},this}function v(x,y){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let y=x.target;y.removeEventListener("dispose",g),n.deleteBuffer(a[y.id]),delete a[y.id],delete o[y.id]}function m(){for(let x in a)n.deleteBuffer(a[x]);a={},o={}}return{bind:r,update:s,dispose:m}}var _b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function yb(){return qi===null&&(qi=new Bn(_b,16,16,za,Vn),qi.name="DFG_LUT",qi.minFilter=Zt,qi.magFilter=Zt,qi.wrapS=Vi,qi.wrapT=Vi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Xc=class{constructor(e={}){let{canvas:t=fh(),context:i=null,depth:a=!0,stencil:o=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=mn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let v=h,g=new Set([hc,dc,fc]),m=new Set([mn,Pi,gr,uo,cc,uc]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,w=null,b=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,E=!1,P=null,_=null,C=null,R=null;this._outputColorSpace=hn;let I=0,U=0,H=null,L=-1,F=null,G=new st,j=new st,J=null,W=new Ve(0),ee=0,ie=t.width,_e=t.height,le=1,re=null,pe=null,Se=new st(0,0,ie,_e),Me=new st(0,0,ie,_e),Ee=!1,be=new Hi,Fe=new Gl,Je=!1,ft=!1,gt=new rt,Xt=new X,Pt=new st,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Cn(){return H===null?le:1}let $=i;function jt(B,Y){return t.getContext(B,Y)}let Ft,Ut,Z,Ge,De,Ae,V,z,K,ae,ve,ye,Te,ue,se,Ce,q,ge,he,Ne,Re,Ue,Qe;try{let B={alpha:!0,depth:a,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",ke,!1),$===null){let Y="webgl2";if($=jt(Y,B),$===null)throw jt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(B){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),pt("WebGLRenderer: "+B.message),B}function dt(){Ft=new L2($),Ft.init(),Re=new pb($,Ft),Ut=new y2($,Ft,e,Re),Z=new db($,Ft),Ut.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),_=$.createFramebuffer(),C=$.createFramebuffer(),R=$.createFramebuffer(),Ge=new U2($),De=new Kx,Ae=new hb($,Ft,Z,De,Ut,Re,Ge),V=new I2(N),z=new F1($),Ue=new b2($,z),K=new D2($,z,Ge,Ue),ae=new F2($,K,z,Ue,Ge),ge=new z2($,Ut,Ae),se=new S2(De),ve=new $x(N,V,Ft,Ut,Ue,se),ye=new xb(N,De),Te=new eb,ue=new rb(Ft),q=new x2(N,V,Z,ae,p,l),Ce=new fb(N,ae,Ut),Qe=new bb($,Ge,Ut,Z),he=new _2($,Ft,Ge),Ne=new N2($,Ft,Ge),Ge.programs=ve.programs,N.capabilities=Ut,N.extensions=Ft,N.properties=De,N.renderLists=Te,N.shadowMap=Ce,N.state=Z,N.info=Ge}v!==mn&&(D=new B2(v,t.width,t.height,s,a,o));let Pe=new Ku(N,$);this.xr=Pe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let B=Ft.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Ft.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(B){B!==void 0&&(le=B,this.setSize(ie,_e,!1))},this.getSize=function(B){return B.set(ie,_e)},this.setSize=function(B,Y,ce=!0){if(Pe.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=B,_e=Y,t.width=Math.floor(B*le),t.height=Math.floor(Y*le),ce===!0&&(t.style.width=B+"px",t.style.height=Y+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,B,Y)},this.getDrawingBufferSize=function(B){return B.set(ie*le,_e*le).floor()},this.setDrawingBufferSize=function(B,Y,ce){ie=B,_e=Y,le=ce,t.width=Math.floor(B*ce),t.height=Math.floor(Y*ce),this.setViewport(0,0,B,Y)},this.setEffects=function(B){if(v===mn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let Y=0;Y<B.length;Y++)if(B[Y].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(G)},this.getViewport=function(B){return B.copy(Se)},this.setViewport=function(B,Y,ce,ne){B.isVector4?Se.set(B.x,B.y,B.z,B.w):Se.set(B,Y,ce,ne),Z.viewport(G.copy(Se).multiplyScalar(Cn()).round())},this.getScissor=function(B){return B.copy(Me)},this.setScissor=function(B,Y,ce,ne){B.isVector4?Me.set(B.x,B.y,B.z,B.w):Me.set(B,Y,ce,ne),Z.scissor(j.copy(Me).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(B){Z.setScissorTest(Ee=B)},this.setOpaqueSort=function(B){re=B},this.setTransparentSort=function(B){pe=B},this.getClearColor=function(B){return B.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(B=!0,Y=!0,ce=!0){let ne=0;if(B){let oe=!1;if(H!==null){let Be=H.texture.format;oe=g.has(Be)}if(oe){let Be=H.texture.type,$e=m.has(Be),Oe=q.getClearColor(),je=q.getClearAlpha(),it=Oe.r,_t=Oe.g,Mt=Oe.b;$e?(x[0]=it,x[1]=_t,x[2]=Mt,x[3]=je,$.clearBufferuiv($.COLOR,0,x)):(y[0]=it,y[1]=_t,y[2]=Mt,y[3]=je,$.clearBufferiv($.COLOR,0,y))}else ne|=$.COLOR_BUFFER_BIT}Y&&(ne|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ne|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&$.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),P=B},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),q.dispose(),Te.dispose(),ue.dispose(),Ae.dispose(),De.dispose(),V.dispose(),ae.dispose(),K.dispose(),Ue.dispose(),Qe.dispose(),ve.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Qs),Pe.removeEventListener("sessionend",el),Bi.stop()};function ot(B){B.preventDefault(),Uu("WebGLRenderer: Context Lost."),E=!0}function vt(){Uu("WebGLRenderer: Context Restored."),E=!1;let B=Ge.autoReset,Y=Ce.enabled,ce=Ce.autoUpdate,ne=Ce.needsUpdate,oe=Ce.type;dt(),Ge.autoReset=B,Ce.enabled=Y,Ce.autoUpdate=ce,Ce.needsUpdate=ne,Ce.type=oe}function ke(B){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ct(B){let Y=B.target;Y.removeEventListener("dispose",Ct),ct(Y)}function ct(B){yt(B),De.remove(B)}function yt(B){let Y=De.get(B).programs;Y!==void 0&&(Y.forEach(function(ce){ve.releaseProgram(ce)}),B.isShaderMaterial&&ve.releaseShaderCache(B))}this.renderBufferDirect=function(B,Y,ce,ne,oe,Be){Y===null&&(Y=on);let $e=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Oe=Rm(B,Y,ce,ne,oe);Z.setMaterial(ne,$e);let je=ce.index,it=1;if(ne.wireframe===!0){if(je=K.getWireframeAttribute(ce),je===void 0)return;it=2}let _t=ce.drawRange,Mt=ce.attributes.position,et=_t.start*it,wt=(_t.start+_t.count)*it;Be!==null&&(et=Math.max(et,Be.start*it),wt=Math.min(wt,(Be.start+Be.count)*it)),je!==null?(et=Math.max(et,0),wt=Math.min(wt,je.count)):Mt!=null&&(et=Math.max(et,0),wt=Math.min(wt,Mt.count));let fn=wt-et;if(fn<0||fn===1/0)return;Ue.setup(oe,ne,Oe,ce,je);let qt,Ht=he;if(je!==null&&(qt=z.get(je),Ht=Ne,Ht.setIndex(qt)),oe.isMesh)ne.wireframe===!0?(Z.setLineWidth(ne.wireframeLinewidth*Cn()),Ht.setMode($.LINES)):Ht.setMode($.TRIANGLES);else if(oe.isLine){let Nn=ne.linewidth;Nn===void 0&&(Nn=1),Z.setLineWidth(Nn*Cn()),oe.isLineSegments?Ht.setMode($.LINES):oe.isLineLoop?Ht.setMode($.LINE_LOOP):Ht.setMode($.LINE_STRIP)}else oe.isPoints?Ht.setMode($.POINTS):oe.isSprite&&Ht.setMode($.TRIANGLES);if(oe.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))Ht.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Nn=oe._multiDrawStarts,tt=oe._multiDrawCounts,Wn=oe._multiDrawCount,zt=je?z.get(je).bytesPerElement:1,Ja=De.get(ne).currentProgram.getUniforms();for(let Un=0;Un<Wn;Un++)Ja.setValue($,"_gl_DrawID",Un),Ht.render(Nn[Un]/zt,tt[Un])}else if(oe.isInstancedMesh)Ht.renderInstances(et,fn,oe.count);else if(ce.isInstancedBufferGeometry){let Nn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,tt=Math.min(ce.instanceCount,Nn);Ht.renderInstances(et,fn,tt)}else Ht.render(et,fn)};function Ma(B,Y,ce,ne){P!==null&&B.isNodeMaterial&&P.setObject(ne,B),Je===!0&&se.setState(B,ce,!1),B.transparent===!0&&B.side===cn&&B.forceSinglePass===!1?(B.side=tn,B.needsUpdate=!0,kr(B,Y,ne),B.side=Jn,B.needsUpdate=!0,kr(B,Y,ne),B.side=cn):kr(B,Y,ne)}this.compile=function(B,Y,ce=null){ce===null&&(ce=B),P!==null&&P.renderStart(B,Y,ce),w=ue.get(ce),w.init(Y),T.push(w),ce.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Y.layers)&&(w.pushLight(oe),oe.castShadow&&w.pushShadow(oe))}),B!==ce&&B.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Y.layers)&&(w.pushLight(oe),oe.castShadow&&w.pushShadow(oe))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),ft=this.localClippingEnabled,Je=se.init(this.clippingPlanes,ft),Je===!0&&se.setGlobalState(this.clippingPlanes,Y),P!==null&&Ce.render(w.state.shadowsArray,ce,Y);let ne=new Set;return B.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Be=oe.material;if(Be)if(Array.isArray(Be))for(let $e=0;$e<Be.length;$e++){let Oe=Be[$e];Ma(Oe,ce,Y,oe),ne.add(Oe)}else Ma(Be,ce,Y,oe),ne.add(Be)}),w=T.pop(),P!==null&&P.renderEnd(),ne},this.compileAsync=function(B,Y,ce=null){let ne=this.compile(B,Y,ce);return new Promise(oe=>{function Be(){if(ne.forEach(function($e){let je=De.get($e).currentProgram;(je===void 0||je.isReady())&&ne.delete($e)}),ne.size===0){oe(B);return}setTimeout(Be,10)}Ft.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Or=null;function D0(B){Or&&Or(B)}function Qs(){Bi.stop()}function el(){Bi.start()}let Bi=new Gh;Bi.setAnimationLoop(D0),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(B){Or=B,Pe.setAnimationLoop(B),B===null?Bi.stop():Bi.start()},Pe.addEventListener("sessionstart",Qs),Pe.addEventListener("sessionend",el),this.render=function(B,Y){if(Y!==void 0&&Y.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P!==null&&P.renderStart(B,Y);let ce=Pe.enabled===!0&&Pe.isPresenting===!0,ne=D!==null&&(H===null||ce)&&D.begin(N,H);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(Y),Y=Pe.getCamera()),B.isScene===!0&&B.onBeforeRender(N,B,Y,H),w=ue.get(B,T.length),w.init(Y),w.state.textureUnits=Ae.getTextureUnits(),T.push(w),gt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Fe.setFromArrayCamera(Y):be.setFromProjectionMatrix(gt,fi,Y.reversedDepth),ft=this.localClippingEnabled,Je=se.init(this.clippingPlanes,ft),S=Te.get(B,b.length),S.init(),b.push(S),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){let $e=N.xr.getDepthSensingMesh();$e!==null&&Uo($e,Y,-1/0,N.sortObjects)}Uo(B,Y,0,N.sortObjects),S.finish(),P!==null&&P.updateLights(w.state.lightsArray),N.sortObjects===!0&&S.sort(re,pe),Ye=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Ye&&q.addToRenderList(S,B),this.info.autoReset===!0&&this.info.reset(),Je===!0&&se.beginShadows();let oe=w.state.shadowsArray;if(Ce.render(oe,B,Y),Je===!0&&se.endShadows(),(ne&&D.hasRenderPass())===!1){let $e=S.opaque,Oe=S.transmissive;if(w.setupLights(),Y.isArrayCamera){let je=Y.cameras;if(Oe.length>0)for(let it=0,_t=je.length;it<_t;it++){let Mt=je[it];tl($e,Oe,B,Mt)}Ye&&q.render(B);for(let it=0,_t=je.length;it<_t;it++){let Mt=je[it];Br(S,B,Mt,Mt.viewport)}}else Oe.length>0&&tl($e,Oe,B,Y),Ye&&q.render(B),Br(S,B,Y)}H!==null&&U===0&&(Ae.updateMultisampleRenderTarget(H),Ae.updateRenderTargetMipmap(H)),ne&&D.end(N),B.isScene===!0&&B.onAfterRender(N,B,Y),Ue.resetDefaultState(),L=-1,F=null,T.pop(),T.length>0?(w=T[T.length-1],Ae.setTextureUnits(w.state.textureUnits),Je===!0&&se.setGlobalState(N.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,P!==null&&P.renderEnd()};function Uo(B,Y,ce,ne){if(B.visible===!1)return;if(B.layers.test(Y.layers)){if(B.isGroup)ce=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(Y);else if(B.isLight)w.pushLight(B),B.castShadow&&w.pushShadow(B);else if(B.isSprite){let $e=Y.isArrayCamera?Fe:be;if(!B.frustumCulled||B.intersectsFrustum($e)){ne&&Pt.setFromMatrixPosition(B.matrixWorld).applyMatrix4(gt);let Oe=ae.update(B),je=B.material;je.visible&&S.push(B,Oe,je,ce,Pt.z,null,Y)}}else if(B.isMesh||B.isLine||B.isPoints){let $e=Y.isArrayCamera?Fe:be;if(!B.frustumCulled||B.intersectsFrustum($e)){let Oe=ae.update(B),je=B.material;if(ne&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Pt.copy(B.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Pt.copy(Oe.boundingSphere.center)),Pt.applyMatrix4(B.matrixWorld).applyMatrix4(gt)),Array.isArray(je)){let it=Oe.groups;for(let _t=0,Mt=it.length;_t<Mt;_t++){let et=it[_t],wt=je[et.materialIndex];wt&&wt.visible&&S.push(B,Oe,wt,ce,Pt.z,et,Y)}}else je.visible&&S.push(B,Oe,je,ce,Pt.z,null,Y)}}}let Be=B.children;for(let $e=0,Oe=Be.length;$e<Oe;$e++)Uo(Be[$e],Y,ce,ne)}function Br(B,Y,ce,ne){let{opaque:oe,transmissive:Be,transparent:$e}=B;w.setupLightsView(ce),Je===!0&&se.setGlobalState(N.clippingPlanes,ce),ne&&Z.viewport(G.copy(ne)),oe.length>0&&_i(oe,Y,ce),Be.length>0&&_i(Be,Y,ce),$e.length>0&&_i($e,Y,ce),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function tl(B,Y,ce,ne){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ne.id]===void 0){let et=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ne.id]=new Jt(1,1,{generateMipmaps:!0,type:et?Vn:mn,minFilter:Kt,samples:Math.max(4,Ut.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Be=w.state.transmissionRenderTarget[ne.id],$e=ne.viewport||G;Be.setSize($e.z*N.transmissionResolutionScale,$e.w*N.transmissionResolutionScale);let Oe=N.getRenderTarget(),je=N.getActiveCubeFace(),it=N.getActiveMipmapLevel();N.setRenderTarget(Be),N.getClearColor(W),ee=N.getClearAlpha(),ee<1&&N.setClearColor(16777215,.5),N.clear(),Ye&&q.render(ce);let _t=N.toneMapping;N.toneMapping=pi;let Mt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),w.setupLightsView(ne),Je===!0&&se.setGlobalState(N.clippingPlanes,ne),_i(B,ce,ne),Ae.updateMultisampleRenderTarget(Be),Ae.updateRenderTargetMipmap(Be),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let wt=0,fn=Y.length;wt<fn;wt++){let qt=Y[wt],{object:Ht,geometry:Nn,material:tt,group:Wn}=qt;if(tt.side===cn&&Ht.layers.test(ne.layers)){let zt=tt.side;tt.side=tn,tt.needsUpdate=!0,jf(Ht,ce,ne,Nn,tt,Wn),tt.side=zt,tt.needsUpdate=!0,et=!0}}et===!0&&(Ae.updateMultisampleRenderTarget(Be),Ae.updateRenderTargetMipmap(Be))}N.setRenderTarget(Oe,je,it),N.setClearColor(W,ee),Mt!==void 0&&(ne.viewport=Mt),N.toneMapping=_t}function _i(B,Y,ce){let ne=Y.isScene===!0?Y.overrideMaterial:null;for(let oe=0,Be=B.length;oe<Be;oe++){let $e=B[oe],{object:Oe,geometry:je,group:it}=$e,_t=$e.material;_t.allowOverride===!0&&ne!==null&&(_t=ne),Oe.layers.test(ce.layers)&&jf(Oe,Y,ce,je,_t,it)}}function jf(B,Y,ce,ne,oe,Be){P!==null&&oe.isNodeMaterial&&P.setObject(B,oe),B.onBeforeRender(N,Y,ce,ne,oe,Be),B.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),oe.onBeforeRender(N,Y,ce,ne,B,Be),oe.transparent===!0&&oe.side===cn&&oe.forceSinglePass===!1?(oe.side=tn,oe.needsUpdate=!0,N.renderBufferDirect(ce,Y,ne,oe,B,Be),oe.side=Jn,oe.needsUpdate=!0,N.renderBufferDirect(ce,Y,ne,oe,B,Be),oe.side=cn):N.renderBufferDirect(ce,Y,ne,oe,B,Be),B.onAfterRender(N,Y,ce,ne,oe,Be)}function qf(B){let Y=0;for(let ce of B)ce.texture!==null&&Y++;return Y}function kr(B,Y,ce){Y.isScene!==!0&&(Y=on);let ne=De.get(B),oe=w.state.lights,Be=w.state.shadowsArray,$e=oe.state.version,Oe=ve.getParameters(B,oe.state,Be,Y,ce,w.state.lightProbeGridArray),je=ve.getProgramCacheKey(Oe),it=ne.programs;ne.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?Y.environment:null,ne.fog=Y.fog;let _t=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;ne.envMap=V.get(B.envMap||ne.environment,_t),ne.envMapRotation=ne.environment!==null&&B.envMap===null?Y.environmentRotation:B.envMapRotation,it===void 0&&(B.addEventListener("dispose",Ct),it=new Map,ne.programs=it,ne.programVariants=new Map);let Mt=it.get(je);if(Mt!==void 0){if(ne.currentProgram===Mt&&ne.lightsStateVersion===$e)return Yf(B,Oe),Mt}else Oe.uniforms=ve.getUniforms(B),P!==null&&B.isNodeMaterial&&P.build(B,ce,Oe),B.onBeforeCompile(Oe,N),Mt=ve.acquireProgram(Oe,je),it.set(je,Mt),ne.uniforms=Oe.uniforms;let et=ne.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(et.clippingPlanes=se.uniform),Yf(B,Oe),ne.needsLights=Im(B),ne.lightsStateVersion=$e,ne.needsLights&&(et.ambientLightColor.value=oe.state.ambient,et.lightProbe.value=oe.state.probe,et.sunLights.value=oe.state.sun,et.sunLightShadows.value=oe.state.sunShadow,et.directionalLights.value=oe.state.directional,et.directionalLightShadows.value=oe.state.directionalShadow,et.spotLights.value=oe.state.spot,et.spotLightShadows.value=oe.state.spotShadow,et.rectAreaLights.value=oe.state.rectArea,et.ltc_1.value=oe.state.rectAreaLTC1,et.ltc_2.value=oe.state.rectAreaLTC2,et.pointLights.value=oe.state.point,et.pointLightShadows.value=oe.state.pointShadow,et.hemisphereLights.value=oe.state.hemi,et.sunShadowMatrix.value=oe.state.sunShadowMatrix,et.sunShadowCascade.value=oe.state.sunShadowCascade,et.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,et.spotLightMatrix.value=oe.state.spotLightMatrix,et.spotLightMap.value=oe.state.spotLightMap,et.pointShadowMatrix.value=oe.state.pointShadowMatrix),ne.numLightProbeGrids=qf(w.state.lightProbeGridArray),ne.currentProgram=Mt,ne.uniformsList=null,Mt}function Cm(B,Y,ce,ne,oe){let Be=De.get(B),$e=Be.currentProgram.id+","+ne+","+oe,Oe=Be.programVariants.get($e);return Oe===void 0?(Oe=kr(B,Y,ce),Be.programVariants.set($e,Oe)):(Be.currentProgram=Oe,Be.uniformsList=null,Be.outputColorSpace=ne,Be.toneMapping=oe),Oe}function Xf(B){if(B.uniformsList===null){let Y=B.currentProgram.getUniforms();B.uniformsList=xr.seqWithValue(Y.seq,B.uniforms)}return B.uniformsList}function Yf(B,Y){let ce=De.get(B);ce.outputColorSpace=Y.outputColorSpace,ce.batching=Y.batching,ce.batchingColor=Y.batchingColor,ce.instancing=Y.instancing,ce.instancingColor=Y.instancingColor,ce.instancingMorph=Y.instancingMorph,ce.skinning=Y.skinning,ce.morphTargets=Y.morphTargets,ce.morphNormals=Y.morphNormals,ce.morphColors=Y.morphColors,ce.morphTargetsCount=Y.morphTargetsCount,ce.numClippingPlanes=Y.numClippingPlanes,ce.numIntersection=Y.numClipIntersection,ce.vertexAlphas=Y.vertexAlphas,ce.vertexTangents=Y.vertexTangents,ce.toneMapping=Y.toneMapping}function Rm(B,Y,ce,ne,oe){Y.isScene!==!0&&(Y=on),Ae.resetTextureUnits();let Be=Y.fog,$e=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?Y.environment:null,Oe=H===null?N.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:At.workingColorSpace,je=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,it=V.get(ne.envMap||$e,je),_t=ne.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Mt=!!ce.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),et=!!ce.morphAttributes.position,wt=!!ce.morphAttributes.normal,fn=!!ce.morphAttributes.color,qt=pi;ne.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(qt=N.toneMapping);let Ht=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Nn=Ht!==void 0?Ht.length:0,tt=De.get(ne),Wn=w.state.lights;if(Je===!0&&(ft===!0||B!==F)){let en=B===F&&ne.id===L;se.setState(ne,B,en)}let zt=!1,Ja=!1;ne.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==Wn.state.version||oe.isBatchedMesh&&tt.batching===!1||!oe.isBatchedMesh&&tt.batching===!0||oe.isBatchedMesh&&tt.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&tt.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&tt.instancing===!1||!oe.isInstancedMesh&&tt.instancing===!0||oe.isSkinnedMesh&&tt.skinning===!1||!oe.isSkinnedMesh&&tt.skinning===!0||oe.isInstancedMesh&&tt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&tt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&tt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&tt.instancingMorph===!1&&oe.morphTexture!==null||tt.envMap!==it||ne.fog===!0&&tt.fog!==Be||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==se.numPlanes||tt.numIntersection!==se.numIntersection)||tt.vertexAlphas!==_t||tt.vertexTangents!==Mt||tt.morphTargets!==et||tt.morphNormals!==wt||tt.morphColors!==fn||tt.morphTargetsCount!==Nn||tt.numLightProbeGrids!==qf(w.state.lightProbeGridArray)?zt=!0:(tt.outputColorSpace!==Oe||tt.toneMapping!==qt)&&(Ja=!0):(zt=!0,tt.__version=ne.version);let Un=tt.currentProgram;(zt===!0||Ja===!0)&&(Un=Ja===!0?Cm(ne,Y,oe,Oe,qt):kr(ne,Y,oe),P&&ne.isNodeMaterial&&P.onUpdateProgram(ne,Un,tt));let nl=!1,wa=!1,$a=!1,Dt=Un.getUniforms(),Rn=tt.uniforms;if(Z.useProgram(Un.program)&&(nl=!0,wa=!0,$a=!0),ne.id!==L&&(L=ne.id,wa=!0),nl||F!==B){Z.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Dt.setValue($,"projectionMatrix",B.projectionMatrix),Dt.setValue($,"viewMatrix",B.matrixWorldInverse);let yn=Dt.map.cameraPosition;yn!==void 0&&yn.setValue($,Xt.setFromMatrixPosition(B.matrixWorld)),Ut.logarithmicDepthBuffer&&Dt.setValue($,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Dt.setValue($,"isOrthographic",B.isOrthographicCamera===!0),F!==B&&(F=B,wa=!0,$a=!0)}if(tt.needsLights&&(Wn.state.sunShadowMap.length>0&&Dt.setValue($,"sunShadowMap",Wn.state.sunShadowMap,Ae),Wn.state.directionalShadowMap.length>0&&Dt.setValue($,"directionalShadowMap",Wn.state.directionalShadowMap,Ae),Wn.state.spotShadowMap.length>0&&Dt.setValue($,"spotShadowMap",Wn.state.spotShadowMap,Ae),Wn.state.pointShadowMap.length>0&&Dt.setValue($,"pointShadowMap",Wn.state.pointShadowMap,Ae)),oe.isSkinnedMesh){Dt.setOptional($,oe,"bindMatrix"),Dt.setOptional($,oe,"bindMatrixInverse");let en=oe.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Dt.setValue($,"boneTexture",en.boneTexture,Ae))}oe.isBatchedMesh&&(Dt.setOptional($,oe,"batchingTexture"),Dt.setValue($,"batchingTexture",oe._matricesTexture,Ae),Dt.setOptional($,oe,"batchingIdTexture"),Dt.setValue($,"batchingIdTexture",oe._indirectTexture,Ae),Dt.setOptional($,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Dt.setValue($,"batchingColorTexture",oe._colorsTexture,Ae));let yi=ce.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&ge.update(oe,ce,Un),(wa||tt.receiveShadow!==oe.receiveShadow)&&(tt.receiveShadow=oe.receiveShadow,Dt.setValue($,"receiveShadow",oe.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&Y.environment!==null&&(Rn.envMapIntensity.value=Y.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=yb()),wa){if(Dt.setValue($,"toneMappingExposure",N.toneMappingExposure),tt.needsLights&&Pm(Rn,$a),Be&&ne.fog===!0&&ye.refreshFogUniforms(Rn,Be),ye.refreshMaterialUniforms(Rn,ne,le,_e,w.state.transmissionRenderTarget[B.id]),tt.needsLights&&tt.numLightProbeGrids>0){let en=M,yn=0;for(let ta of w.state.lightProbeGridArray)ta.texture!==null&&(en.textures[yn]=ta.texture,en.min[yn]=ta.boundingBox.min,en.max[yn]=ta.boundingBox.max,en.resolution[yn]=ta.resolution,yn++);for(let ta in en)en[ta].length=yn;Rn.probesSH.value=en.textures,Rn.probesMin.value=en.min,Rn.probesMax.value=en.max,Rn.probesResolution.value=en.resolution}xr.upload($,Xf(tt),Rn,Ae)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(xr.upload($,Xf(tt),Rn,Ae),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Dt.setValue($,"center",oe.center),Dt.setValue($,"modelViewMatrix",oe.modelViewMatrix),Dt.setValue($,"normalMatrix",oe.normalMatrix),Dt.setValue($,"modelMatrix",oe.matrixWorld),ne.uniformsGroups!==void 0){let en=ne.uniformsGroups;for(let yn=0,ta=en.length;yn<ta;yn++){let Jf=en[yn];Qe.update(Jf,Un),Qe.bind(Jf,Un)}}return Un}function Pm(B,Y){B.ambientLightColor.needsUpdate=Y,B.lightProbe.needsUpdate=Y,B.sunLights.needsUpdate=Y,B.sunLightShadows.needsUpdate=Y,B.directionalLights.needsUpdate=Y,B.directionalLightShadows.needsUpdate=Y,B.pointLights.needsUpdate=Y,B.pointLightShadows.needsUpdate=Y,B.spotLights.needsUpdate=Y,B.spotLightShadows.needsUpdate=Y,B.rectAreaLights.needsUpdate=Y,B.hemisphereLights.needsUpdate=Y}function Im(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(B,Y,ce){let ne=De.get(B);ne.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),De.get(B.texture).__webglTexture=Y,De.get(B.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ce,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,Y){let ce=De.get(B);ce.__webglFramebuffer=Y,ce.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(B,Y=0,ce=0){H=B,I=Y,U=ce;let ne=null,oe=!1,Be=!1;if(B){let Oe=De.get(B);if(Oe.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer($.FRAMEBUFFER,Oe.__webglFramebuffer),G.copy(B.viewport),j.copy(B.scissor),J=B.scissorTest,Z.viewport(G),Z.scissor(j),Z.setScissorTest(J),L=-1;return}else if(Oe.__webglFramebuffer===void 0)Ae.setupRenderTarget(B);else if(Oe.__hasExternalTextures)Ae.rebindTextures(B,De.get(B.texture).__webglTexture,De.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let _t=B.depthTexture;if(Oe.__boundDepthTexture!==_t){if(_t!==null&&De.has(_t)&&(B.width!==_t.image.width||B.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(B)}}let je=B.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Be=!0);let it=De.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(it[Y])?ne=it[Y][ce]:ne=it[Y],oe=!0):B.samples>0&&Ae.useMultisampledRTT(B)===!1?ne=De.get(B).__webglMultisampledFramebuffer:Array.isArray(it)?ne=it[ce]:ne=it,G.copy(B.viewport),j.copy(B.scissor),J=B.scissorTest}else G.copy(Se).multiplyScalar(le).floor(),j.copy(Me).multiplyScalar(le).floor(),J=Ee;if(ce!==0&&(ne=_),Z.bindFramebuffer($.FRAMEBUFFER,ne)&&Z.drawBuffers(B,ne),Z.viewport(G),Z.scissor(j),Z.setScissorTest(J),oe){let Oe=De.get(B.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Oe.__webglTexture,ce)}else if(Be){let Oe=Y;for(let je=0;je<B.textures.length;je++){let it=De.get(B.textures[je]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+je,it.__webglTexture,ce,Oe)}}else if(B!==null&&ce!==0){let Oe=De.get(B.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Oe.__webglTexture,ce)}L=-1};function Zf(B){let Y=De.get(B);return(Y.__readFormat!==B.format||Y.__readType!==B.type)&&(Y.__readFormat=B.format,Y.__readType=B.type,Y.__formatReadable=Ut.textureFormatReadable(B.format),Y.__typeReadable=Ut.textureTypeReadable(B.type)),Y}this.readRenderTargetPixels=function(B,Y,ce,ne,oe,Be,$e,Oe=0){if(!(B&&B.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=De.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&$e!==void 0&&(je=je[$e],Array.isArray(je)&&(je=je[0])),je){Z.bindFramebuffer($.FRAMEBUFFER,je);try{let it=B.textures[Oe],_t=it.format,Mt=it.type;B.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Oe);let et=Zf(it);if(et.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=B.width-ne&&ce>=0&&ce<=B.height-oe&&$.readPixels(Y,ce,ne,oe,Re.convert(_t),Re.convert(Mt),Be)}finally{let it=H!==null?De.get(H).__webglFramebuffer:null;Z.bindFramebuffer($.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(B,Y,ce,ne,oe,Be,$e,Oe=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=De.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&$e!==void 0&&(je=je[$e],Array.isArray(je)&&(je=je[0])),je)if(Y>=0&&Y<=B.width-ne&&ce>=0&&ce<=B.height-oe){Z.bindFramebuffer($.FRAMEBUFFER,je);let it=B.textures[Oe],_t=it.format,Mt=it.type;B.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Oe);let et=Zf(it);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,wt),$.bufferData($.PIXEL_PACK_BUFFER,Be.byteLength,$.STREAM_READ),$.readPixels(Y,ce,ne,oe,Re.convert(_t),Re.convert(Mt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let fn=H!==null?De.get(H).__webglFramebuffer:null;Z.bindFramebuffer($.FRAMEBUFFER,fn);let qt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await hh($,qt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,wt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Be),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(wt),$.deleteSync(qt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,Y=null,ce=0){let ne=Math.pow(2,-ce),oe=Math.floor(B.image.width*ne),Be=Math.floor(B.image.height*ne),$e=Y!==null?Y.x:0,Oe=Y!==null?Y.y:0;Ae.setTexture2D(B,0),$.copyTexSubImage2D($.TEXTURE_2D,ce,0,0,$e,Oe,oe,Be),Z.unbindTexture()},this.copyTextureToTexture=function(B,Y,ce=null,ne=null,oe=0,Be=0){let $e,Oe,je,it,_t,Mt,et,wt,fn,qt=B.isCompressedTexture?B.mipmaps[Be]:B.image;if(ce!==null)$e=ce.max.x-ce.min.x,Oe=ce.max.y-ce.min.y,je=ce.isBox3?ce.max.z-ce.min.z:1,it=ce.min.x,_t=ce.min.y,Mt=ce.isBox3?ce.min.z:0;else{let Dt=Math.pow(2,-oe);$e=Math.floor(qt.width*Dt),Oe=Math.floor(qt.height*Dt),B.isDataArrayTexture?je=qt.depth:B.isData3DTexture?je=Math.floor(qt.depth*Dt):je=1,it=0,_t=0,Mt=0}ne!==null?(et=ne.x,wt=ne.y,fn=ne.z):(et=0,wt=0,fn=0);let Ht=Re.convert(Y.format),Nn=Re.convert(Y.type),tt;Y.isData3DTexture?(Ae.setTexture3D(Y,0),tt=$.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ae.setTexture2DArray(Y,0),tt=$.TEXTURE_2D_ARRAY):(Ae.setTexture2D(Y,0),tt=$.TEXTURE_2D),Z.activeTexture($.TEXTURE0),Z.pixelStorei($.UNPACK_FLIP_Y_WEBGL,Y.flipY),Z.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Z.pixelStorei($.UNPACK_ALIGNMENT,Y.unpackAlignment);let Wn=Z.getParameter($.UNPACK_ROW_LENGTH),zt=Z.getParameter($.UNPACK_IMAGE_HEIGHT),Ja=Z.getParameter($.UNPACK_SKIP_PIXELS),Un=Z.getParameter($.UNPACK_SKIP_ROWS),nl=Z.getParameter($.UNPACK_SKIP_IMAGES);Z.pixelStorei($.UNPACK_ROW_LENGTH,qt.width),Z.pixelStorei($.UNPACK_IMAGE_HEIGHT,qt.height),Z.pixelStorei($.UNPACK_SKIP_PIXELS,it),Z.pixelStorei($.UNPACK_SKIP_ROWS,_t),Z.pixelStorei($.UNPACK_SKIP_IMAGES,Mt);let wa=B.isDataArrayTexture||B.isData3DTexture,$a=Y.isDataArrayTexture||Y.isData3DTexture;if(B.isDepthTexture){let Dt=De.get(B),Rn=De.get(Y),yi=De.get(Dt.__renderTarget),en=De.get(Rn.__renderTarget);Z.bindFramebuffer($.READ_FRAMEBUFFER,yi.__webglFramebuffer),Z.bindFramebuffer($.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let yn=0;yn<je;yn++)wa&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,De.get(B).__webglTexture,oe,Mt+yn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,De.get(Y).__webglTexture,Be,fn+yn)),$.blitFramebuffer(it,_t,it+$e,_t+Oe,et,wt,et+$e,wt+Oe,$.DEPTH_BUFFER_BIT,$.NEAREST);Z.bindFramebuffer($.READ_FRAMEBUFFER,null),Z.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(oe!==0||B.isRenderTargetTexture||De.has(B)){let Dt=De.get(B),Rn=De.get(Y);Z.bindFramebuffer($.READ_FRAMEBUFFER,C),Z.bindFramebuffer($.DRAW_FRAMEBUFFER,R);for(let yi=0;yi<je;yi++)wa?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Dt.__webglTexture,oe,Mt+yi):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Dt.__webglTexture,oe),$a?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Rn.__webglTexture,Be,fn+yi):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Rn.__webglTexture,Be),oe!==0?$.blitFramebuffer(it,_t,it+$e,_t+Oe,et,wt,et+$e,wt+Oe,$.COLOR_BUFFER_BIT,$.NEAREST):$a?$.copyTexSubImage3D(tt,Be,et,wt,fn+yi,it,_t,$e,Oe):$.copyTexSubImage2D(tt,Be,et,wt,it,_t,$e,Oe);Z.bindFramebuffer($.READ_FRAMEBUFFER,null),Z.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else $a?B.isDataTexture||B.isData3DTexture?$.texSubImage3D(tt,Be,et,wt,fn,$e,Oe,je,Ht,Nn,qt.data):Y.isCompressedArrayTexture?$.compressedTexSubImage3D(tt,Be,et,wt,fn,$e,Oe,je,Ht,qt.data):$.texSubImage3D(tt,Be,et,wt,fn,$e,Oe,je,Ht,Nn,qt):B.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Be,et,wt,$e,Oe,Ht,Nn,qt.data):B.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Be,et,wt,qt.width,qt.height,Ht,qt.data):$.texSubImage2D($.TEXTURE_2D,Be,et,wt,$e,Oe,Ht,Nn,qt);Z.pixelStorei($.UNPACK_ROW_LENGTH,Wn),Z.pixelStorei($.UNPACK_IMAGE_HEIGHT,zt),Z.pixelStorei($.UNPACK_SKIP_PIXELS,Ja),Z.pixelStorei($.UNPACK_SKIP_ROWS,Un),Z.pixelStorei($.UNPACK_SKIP_IMAGES,nl),Be===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&$.generateMipmap(tt),Z.unbindTexture()},this.initRenderTarget=function(B){De.get(B).__webglFramebuffer===void 0&&Ae.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Ae.setTextureCube(B,0):B.isData3DTexture?Ae.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Ae.setTexture2DArray(B,0):Ae.setTexture2D(B,0),Z.unbindTexture()},this.resetState=function(){I=0,U=0,H=null,Z.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Qh=(n,e,t)=>new X(n,e,t),Hn={humedad:{value:0},viento:{value:1},tiempo:{value:0},avance:{value:0},noche:{value:0},copa:{value:null},copaP:{value:new st(0,0,0,3)}},Jc=St;if(!Jc.shadowmap_pars_fragment.includes("canopia")){Jc.shadowmap_pars_fragment+=`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 uniform sampler2D copa;uniform vec4 copaP;
 float canopia(vec3 c){if(copaP.z<.01)return 1.;vec2 u=c.xy*copaP.w+copaP.xy;float a=texture2D(copa,u,1.6).r,b=texture2D(copa,u*.5+.31,2.4).r;
  return mix(1.,mix(.07,1.22,smoothstep(.30,.72,a*.55+b*.52)),copaP.z);}
 float orillaS(vec3 c){vec2 q=abs(c.xy-.5);return smoothstep(.44,.497,max(q.x,q.y));}
#endif
`;let n="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",e=Jc.lights_fragment_begin,t=e;e=e.replace(n,`#if UNROLLED_LOOP_INDEX == 0
  if(directLight.visible&&receiveShadow){float sC=1.;vec3 cS=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;
   #if NUM_DIR_LIGHT_SHADOWS > 1
    float oS=orillaS(cS),lS=max(oS,smoothstep(26.,48.,length(geometryPosition)));if(oS<1.)sC=getShadow( directionalShadowMap[ 0 ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ 0 ] );
    // Los \xE1rboles que se dibujan como retrato no entran en la sombra cercana: a esa distancia se suma la del terreno.
    if(lS>0.){float fS=getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ] );sC=mix(min(sC,mix(1.,fS,lS)),fS,oS);}
   #else
    sC=getShadow( directionalShadowMap[ 0 ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ 0 ] );
   #endif
   directLight.color*=sC*canopia(vDirectionalShadowCoord[0].xyz);}
  #endif`),e===t&&console.warn("sin sombra de copas");let i=e.indexOf("#if ( NUM_DIR_LIGHTS > 0 )"),a=e.indexOf("#pragma unroll_loop_end",i),o=e.slice(i,a);o=o.replace("directionalLight = directionalLights[ i ];",`
#if UNROLLED_LOOP_INDEX == 0
 directionalLight = directionalLights[ i ];`).replace("RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
`).replace(`#if UNROLLED_LOOP_INDEX == 0
  if(`,`{
  if(`).replace(`canopia(vDirectionalShadowCoord[0].xyz);}
  #endif`,`canopia(vDirectionalShadowCoord[0].xyz);}
  }`),Jc.lights_fragment_begin=e.slice(0,i)+o+e.slice(a)}var mi=n=>{n.uniforms.copa=Hn.copa,n.uniforms.copaP=Hn.copaP};hi.prototype.onBeforeCompile=mi;function Sb(n){return()=>(n=Math.imul(n^n>>>15,2246822519)+2654435769|0,((n^n>>>13)>>>0)/4294967296)}function Mb(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=Sb(91);t.fillStyle="#fff",t.fillRect(0,0,512,512);for(let o=0;o<54;o++){let r=i()*512,s=i()*512,l=i()*6.3,c=60+i()*90;for(let u=0;u<30;u++){let d=u/30,f=c*.42*Math.sin(Math.PI*(.12+.86*d));for(let h of[-1,1])for(let p of[-512,0,512])for(let v of[-512,0,512]){let g=r+p+Math.cos(l)*c*d,m=s+v+Math.sin(l)*c*d;g<-90||g>602||m<-90||m>602||(t.save(),t.translate(g,m),t.rotate(l+h*1.1),t.fillStyle="rgba(0,0,0,.8)",t.beginPath(),t.ellipse(f/2,0,f/2,2.6,0,0,6.3),t.fill(),t.restore())}}}let a=new Ci(e);return a.wrapS=a.wrapT=On,a.generateMipmaps=!0,a.minFilter=Kt,a}Hn.copa.value=Mb();var ep=`
uniform vec3 sol,luna;uniform vec4 fugaz;uniform float t,noche,lluvia,era,corre;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
float fb3(vec2 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
vec3 horizonte(){float seco=1.-smoothstep(0.,1.,era);vec3 d=mix(vec3(.60,.72,.76),vec3(.83,.70,.55),seco);
 d=mix(d,vec3(.40,.47,.50),lluvia*.85);float o=1.-abs(noche*2.-1.);d=mix(d,vec3(.95,.48,.26),o*.55*(1.-lluvia));return mix(d,vec3(.030,.062,.115)*(1.-.4*lluvia),smoothstep(.3,1.,noche));}
vec3 cupula(vec3 d){
 float y=max(d.y,0.),seco=1.-smoothstep(0.,1.,era),o=1.-abs(noche*2.-1.);vec3 h=horizonte();
 vec3 z=mix(mix(vec3(.075,.215,.50),vec3(.12,.25,.47),seco),vec3(.20,.24,.27),lluvia*.9);z=mix(z,vec3(.13,.13,.27),o*.6);z=mix(z,vec3(.0045,.010,.030),smoothstep(.3,1.,noche));
 vec3 c=mix(h,z,1.-pow(1.-min(1.,y*1.15),2.6));
 float mu=max(dot(d,sol),0.),dia=1.-smoothstep(.25,.75,noche);
 c+=vec3(1.,.72,.42)*(.30*pow(mu,6.)+.5*pow(mu,40.)+1.6*pow(mu,420.))*dia*(1.-lluvia*.92);
 c+=vec3(26.,21.,14.)*smoothstep(.99955,.99975,mu)*dia*(1.-lluvia);
 return c;}
vec3 cielo(vec3 d){
 vec3 c=cupula(d);float n=smoothstep(.3,1.,noche);
 if(d.y>.0&&n>.01){
  // Dos capas de estrellas: pocas grandes y de color, muchas peque\xF1as. Se apagan junto al horizonte y cerca de la luna.
  float lj=smoothstep(.0,.24,d.y)*(1.-.75*pow(max(dot(d,luna),0.),14.));vec3 es=vec3(0.);
  // Cada estrella vive en una celda del espacio, no en un mapa plano: por eso sale redonda en todo el cielo.
  for(int k=0;k<2;k++){float K=k==0?24.:62.;vec3 i=floor(d*K);vec2 h2=i.xy+i.z*vec2(17.13,31.7)+float(k)*7.7;float b=hs(h2),b2=hs(h2+9.1);
   if(b>(k==0?.62:.40)){vec3 e=normalize(i+.5+.6*(vec3(hs(h2+3.1),hs(h2+7.7),hs(h2+5.3))-.5));if(floor(e*K)==i){vec3 g=(d-e)*K;float gr=k==0?.62+.75*b2*b2:1.;
   vec3 tn=mix(vec3(.70,.82,1.),vec3(1.,.84,.62),smoothstep(.45,1.,b2));
   es+=tn*pow(smoothstep(k==0?.62:.40,1.,b),k==0?1.7:2.4)*exp(-dot(g,g)*(k==0?720.:210.)/gr)*(k==0?3.4:1.05)*(.88+.12*sin(t*(.6+b2)+b*90.));}}}
  // La V\xEDa L\xE1ctea: una banda inclinada con nubes y grietas de polvo.
  float ej=dot(d,vec3(.50,.36,-.79));float bn=exp(-ej*ej*9.);vec2 mp=vec2(atan(d.y+.2*d.x,dot(d,vec3(.8,0.,.6))),ej)*vec2(2.2,3.4);float nb=fb(mp*1.7+4.),po=fb3(mp*vec2(2.6,5.)+11.);
  vec3 via=mix(vec3(.16,.21,.42),vec3(.62,.50,.46),smoothstep(.45,.8,nb)*exp(-ej*ej*30.))*bn*smoothstep(.28,.82,nb)*(1.-.72*smoothstep(.46,.68,po)*exp(-ej*ej*40.));
  es=es*(1.+1.3*bn)+via*.20;
  if(fugaz.w>0.){vec3 f0=normalize(vec3(sin(fugaz.x),fugaz.y,cos(fugaz.x))),fd=normalize(cross(f0,vec3(.3,1.,.2)));vec3 fp=normalize(f0+fd*fugaz.z*.62);float al=dot(d-fp,fd),la=length((d-fp)-fd*al);es+=vec3(.85,.93,1.)*5.*fugaz.w*exp(-la*la*4.2e5)*smoothstep(-.17,0.,al)*step(al,.002)*step(0.,dot(d,f0));}
  c+=n*(1.-lluvia)*es*lj;
  float m=dot(d,luna);if(m>.9985){vec3 u=normalize(cross(luna,vec3(0,1,0))),w=cross(u,luna);vec2 k=vec2(dot(d,u),dot(d,w))/.0475;float rr=dot(k,k);if(rr<1.){// Mares oscuros, tierras claras y unos cuantos cr\xE1teres con su borde.
   float cr=fb(k*1.5+4.),ma=smoothstep(.40,.60,cr),bo=0.;for(int j=0;j<5;j++){vec2 o=vec2(hs(vec2(float(j),2.7)),hs(vec2(4.1,float(j))))*1.3-.65;float q=length(k-o)/(.07+.10*hs(o+3.));bo+=exp(-pow((q-1.)*4.,2.))*.16-.10*smoothstep(1.,.5,q);}
   vec3 su=vec3(1.,.965,.88)*(.30+.62*ma+.20*(fb3(k*9.)-.4)+bo)*sqrt(max(0.,1.-rr*.80));c=mix(c,su*.92*n*(1.-lluvia*.9),smoothstep(1.,.955,rr));}}
  c+=n*(1.-lluvia*.8)*vec3(.35,.48,.75)*(.10*pow(max(m,0.),26.)+.26*pow(max(m,0.),420.));}
 if(d.y>.015){vec2 p=d.xz/(d.y+.16)*1.25+vec2(t*.010+corre*.003,t*.003);float w=fb3(p*.7+3.);float q=fb(p+w*.9),cob=mix(.52,.22,lluvia);
  float den=smoothstep(cob,cob+.30,q);if(den>.002){vec3 lz=mix(sol,luna,n);float q2=fb(p+w*.9+lz.xz*.22);float ab=clamp(.55+(q-q2)*2.8,0.,1.);
   vec3 cl=mix(vec3(.50,.57,.66),vec3(1.25,1.14,.98),ab);cl=mix(cl,mix(vec3(.17,.20,.23),vec3(.44,.48,.50),ab),lluvia);float o=1.-abs(noche*2.-1.);cl=mix(cl,cl*vec3(1.1,.62,.45),o*.7);cl=mix(cl,vec3(.020,.032,.058)+ab*vec3(.055,.075,.11),n);
   cl+=(1.-lluvia)*mix(vec3(1.,.7,.4)*.8*pow(max(dot(d,sol),0.),12.),vec3(.2,.27,.4)*pow(max(dot(d,luna),0.),20.),n);
   c=mix(c,cl,den*smoothstep(.015,.16,d.y)*.94);}}
 return c;}
`;function $c(){let n={sol:{value:Qh(0,1,0)},luna:{value:Qh(0,1,0)},t:Hn.tiempo,noche:Hn.noche,lluvia:{value:0},era:{value:1},corre:{value:0},inv:{value:new rt},cam:{value:new rt},rel:{value:0},fugaz:{value:new st}},e=new $t({uniforms:n,depthWrite:!1,vertexShader:"varying vec3 d;uniform mat4 inv,cam;void main(){vec4 p=inv*vec4(position.xy,1.,1.);d=mat3(cam)*(p.xyz/p.w);gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec3 d;"+ep+`
 float cresta(float a,float f,float s){float x=a*f+s,h=0.,k=.5;for(int i=0;i<6;i++){h+=k*(1.-abs(ns(vec2(x,s))*2.-1.));x=x*2.07+3.1;k*=.48;}return h;}
 void main(){vec3 r=normalize(d);vec3 c=cielo(r);
  float n=smoothstep(.3,1.,noche);vec3 hz=horizonte();float az=atan(r.x,-r.z);vec3 lz=mix(sol,luna,n);
  float dia=mix(1.,.05,n)*(1.-.45*lluvia);
  if(r.y<.42&&r.y>-.2){
   if(era>1.5){float a0=az-.30+corre*.0004;float q=abs(a0);float hv=.205-.42*pow(q,.80)+.016*(ns(vec2(a0*30.,2.))-.5);hv=min(hv,.172+.010*sin(a0*60.));
    // columna de humo del volc\xE1n
    vec2 s=vec2(a0-.10*pow(max(0.,r.y-.17),.8)*3.,r.y);float an=.018+.42*max(0.,r.y-.165);float hu=exp(-pow(s.x/an,2.))*smoothstep(.160,.175,r.y)*(1.-smoothstep(.30,.42,r.y));float f=fb(vec2(s.x*22./(1.+an*16.),r.y*15.-t*.09));hu*=smoothstep(.28,.62,f);c=mix(c,mix(vec3(.30,.29,.31),vec3(.72,.68,.66),f)*dia+vec3(1.4,.30,.05)*n*exp(-(r.y-.165)*34.),hu*.9*(1.-.5*lluvia));
    if(r.y<hv){float g=fb(vec2(a0*26.,r.y*34.));float som=smoothstep(-.12,.14,a0*sign(lz.x)+(g-.5)*.16);vec3 k=mix(vec3(.10,.09,.10),vec3(.30,.25,.22),som)*(.6+.8*g)*dia;float la=smoothstep(.030,.0,abs(a0+.012+.020*sin(r.y*60.)+.02*(g-.5)))*smoothstep(.08,.17,r.y);k+=vec3(2.2,.42,.05)*la*(.10+.9*n)*(.6+.4*sin(t*1.3+r.y*80.));c=mix(k,hz,mix(.50,.93,smoothstep(.16,.0,r.y)));}}
   for(int i=0;i<3;i++){float fi=float(i),a=az+corre*(.0006+.0007*fi);float h=cresta(a,2.2+fi*1.6,3.+fi*9.)*(.200-.052*fi)-.062-.006*fi;
    if(r.y<h){float p=(h-r.y)/.1;float g=fb(vec2(a*(18.+fi*9.),r.y*(30.+fi*16.)));float g2=fb(vec2(a*(18.+fi*9.)+lz.x*.35,r.y*(30.+fi*16.)-lz.y*.25));
     vec3 rc=mix(vec3(.26,.25,.24),vec3(.40,.25,.17),1.-smoothstep(0.,1.,era));vec3 bo=mix(vec3(.060,.105,.060),vec3(.16,.14,.075),1.-smoothstep(0.,1.,era));
     vec3 k=mix(rc,bo,smoothstep(.05,.55,p*.8+(g-.5)*1.3+.12*fi));k*=clamp(.62+(g-g2)*4.5,.18,1.7)*dia*1.35;
     c=mix(k,hz,clamp(.74-.17*fi+.45*smoothstep(.0,1.3,p),0.,.97));}}
  }
  if(r.y<0.)c=mix(c,hz,smoothstep(0.,-.04,r.y));
  gl_FragColor=vec4(min(c,vec3(40.)),1.);}`}),t=new ut(new Dn(2,2),e);t.frustumCulled=!1,t.renderOrder=900,t.onBeforeRender=(s,l,c)=>{n.inv.value.copy(c.projectionMatrixInverse),n.cam.value.copy(c.matrixWorld)};let i=new $t({side:tn,uniforms:{...n,suelo:{value:new Ve("#4a4330")}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 suelo;"+ep+`void main(){vec3 r=normalize(d);vec3 c=cielo(vec3(r.x,abs(r.y),r.z));float n=smoothstep(.3,1.,noche);vec3 lz=mix(sol,luna,n);c=min(c,vec3(9.));
  vec3 g=suelo*(horizonte()*.55+vec3(.9,.75,.5)*(1.-n)*(1.-lluvia)*.35);vec3 bosque=mix(vec3(.035,.060,.030),vec3(.010,.018,.022),n)*(1.6-n);c=mix(bosque+c*.10,c,smoothstep(.10,.34,r.y+.10*ns(r.xz*9.)));gl_FragColor=vec4(mix(g,c,smoothstep(-.05,.03,r.y)),1.);}`}),a=new pn;a.add(new ut(new Zn(20,48,32),i));let o,r;return{malla:t,u:n,suelo:i.uniforms.suelo.value,entorno(s){o??=new br(s);let l=o.fromScene(a,.015,.1,60);return r?.dispose(),r=l,l.texture}}}function tp(n,e,t,i=new Ve){let a=(s,l,c)=>s.map((u,d)=>u+(l[d]-u)*c),o=(s,l,c)=>(c=Math.min(1,Math.max(0,(c-s)/(l-s))),c*c*(3-2*c)),r=a([.6,.72,.76],[.83,.7,.55],1-o(0,1,n));return r=a(r,[.4,.47,.5],t*.85),r=a(r,[.95,.48,.26],(1-Math.abs(e*2-1))*.55*(1-t)),r=a(r,[.03,.062,.115].map(s=>s*(1-.4*t)),o(.3,1,e)),i.setRGB(...r,ua)}var{sin:A,cos:O,abs:kt,PI:fe,min:at,max:Le,sqrt:Tt,exp:po,floor:mt,pow:te,hypot:Wt,atan2:GS,acos:HS,asin:WS,round:ze,log:jS,ceil:mo,sign:op}=Math,me=fe*2,Ze=fe/180,We=137.50776*Ze,we=(n,e=0,t=1)=>at(t,Le(e,n)),k=(n,e,t)=>n+(e-n)*t,Nt=(n,e,t)=>(t=we((t-n)/(e-n)),t*t*(3-2*t)),Gt=n=>()=>(n=Math.imul(n^n>>>15,2246822519)+2654435769|0,((n^n>>>13)>>>0)/4294967296),ef=new Map;function wn(n){return typeof n!="string"?n:(ef.has(n)||ef.set(n,new Ve(n).toArray()),ef.get(n))}var Qt=(n,e,t)=>(n=wn(n),e=wn(e),[0,1,2].map(i=>k(n[i],e[i],t)));function Ie(n,e){if(!Array.isArray(n)||typeof n[0]=="number")return wn(n);let t=we(e)*(n.length-1),i=at(n.length-2,mt(t));return n.length===1?wn(n[0]):Qt(n[i],n[i+1],t-i)}var xe=(n,e,t=1)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],nn=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],go=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],gn=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Li=n=>Tt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),nt=n=>{let e=Li(n)||1;return[n[0]/e,n[1]/e,n[2]/e]};function rp(n,e,t){let i=O(t),a=A(t),o=go(e,n)*(1-i),r=gn(e,n);return[0,1,2].map(s=>n[s]*i+r[s]*a+e[s]*o)}var Fa=n=>{let e=kt(n[1])<.9?[0,1,0]:[1,0,0];return nt(gn(n,e))},np=new In,ip=new In,ap=new X(0,1,0),wb=new X;function de(n,e=[0,1,0],t=0,i=1){return np.setFromUnitVectors(ap,wb.set(...nt(e))),ip.setFromAxisAngle(ap,t),new rt().compose(new X(...n),np.multiply(ip),typeof i=="number"?new X(i,i,i):new X(...i))}var Q={tallo:0,hoja:1,paralela:2,petalo:3,piel:4,aguja:5,polen:6,seco:7,espina:8,abanico:9,mano:10,arco:11},tf=[0,0,0,1,0,-1,1,0,-1,0,1,1,-1,-1],_n=class{pos=[];nor=[];uv=[];col=[];dat=[];idx=[];ver=[];verticilo=0;m=new rt;get n(){return this.pos.length/3}con(e,t){let i=this.m;return this.m=i.clone().multiply(e),t(this),this.m=i,this}brota(e,t,i,a){let o=this.n,r=this.m.elements,s=e==="flor"?100+mt(t*70):e==="fruto"?180+mt(t*70):10+ze(we(e)*85),l=[0,1,2].map(c=>r[c]*i[0]+r[c+4]*i[1]+r[c+8]*i[2]+r[c+12]);for(a(this),this.ejes??=[];this.ejes.length<o*3;)this.ejes.push(0);for(let c=o;c<this.n;c++)this.ver[c]=s,this.ejes.push(...l);return this}pega(e,t,i=1){let a=this.m.clone().multiply(t).elements,o=this.n,{pos:r,nor:s,uv:l,col:c,dat:u,ver:d,idx:f}=this,h=e.pos,p=e.nor;for(let v=0;v<h.length;v+=3){let g=h[v],m=h[v+1],x=h[v+2],y=p[v],M=p[v+1],S=p[v+2],w=a[0]*y+a[4]*M+a[8]*S,b=a[1]*y+a[5]*M+a[9]*S,T=a[2]*y+a[6]*M+a[10]*S,D=1/(Tt(w*w+b*b+T*T)||1);r.push(a[0]*g+a[4]*m+a[8]*x+a[12],a[1]*g+a[5]*m+a[9]*x+a[13],a[2]*g+a[6]*m+a[10]*x+a[14]),s.push(w*D,b*D,T*D)}for(let v=0;v<e.uv.length;v++)l.push(e.uv[v]);for(let v=0;v<e.dat.length;v++)u.push(e.dat[v]);for(let v=0;v<e.ver.length;v++)d.push(e.ver[v]);for(let v=0;v<e.col.length;v++)c.push(e.col[v]*i);for(let v=0;v<e.idx.length;v++)f.push(e.idx[v]+o);return this}parche(e,t,i,{col:a="#ffffff",dat:o=[0,0,.3,.5],uv:r,cierra:s=!1,voltea:l=!1}={}){let c=this.m.elements,u=this.n,d=e+1,f=new Float64Array(d*(t+1)*3),h=typeof a=="function",p=typeof o=="function",v=h?null:wn(a),g=l?-1:1;for(let x=0,y=0;x<=t;x++)for(let M=0;M<=e;M++,y+=3){let S=M/e,w=x/t,b=i(S,w),T=b[0],D=b[1],N=b[2];f[y]=c[0]*T+c[4]*D+c[8]*N+c[12],f[y+1]=c[1]*T+c[5]*D+c[9]*N+c[13],f[y+2]=c[2]*T+c[6]*D+c[10]*N+c[14];let E=h?a(S,w):v;if(this.col.push(E[0],E[1],E[2]),r){let _=r(S,w);this.uv.push(_[0],_[1])}else this.uv.push(S,w);let P=p?o(S,w):o;this.dat.push(P[0],P[1],P[2],P[3]),this.ver.push(this.verticilo)}let m=x=>s?(x%e+e)%e:x<0?0:x>e?e:x;for(let x=0,y=0;x<=t;x++)for(let M=0;M<=e;M++,y+=3){let S=0,w=0,b=0,T=0;for(let D=0;D<14;D+=2){let N=we(x+tf[D+1],0,t),E=s?M+tf[D]:we(M+tf[D],0,e),P=m(E),_=(N*d+m(E+1))*3,C=(N*d+m(E-1))*3,R=(at(t,N+1)*d+P)*3,I=(Le(0,N-1)*d+P)*3,U=f[_]-f[C],H=f[_+1]-f[C+1],L=f[_+2]-f[C+2],F=f[R]-f[I],G=f[R+1]-f[I+1],j=f[R+2]-f[I+2];if(S=H*j-L*G,w=L*F-U*j,b=U*G-H*F,T=Tt(S*S+w*w+b*b),T>1e-14)break}T=g/(T||1),this.pos.push(f[y],f[y+1],f[y+2]),this.nor.push(S*T,w*T,b*T)}for(let x=0;x<t;x++)for(let y=0;y<e;y++){let M=u+x*d+y,S=M+d;l?this.idx.push(M,S,M+1,M+1,S,S+1):this.idx.push(M,M+1,S,M+1,S+1,S)}return this}tubo(e,t,i={}){let a=e.length-1,o=[],r=Fa(nt(nn(e[1],e[0])));for(let l=0;l<=a;l++){let c=nt(nn(e[at(a,l+1)],e[Le(0,l-1)]));r=nt(nn(r,c.map(u=>u*go(r,c)))),o.push([r,gn(c,r)])}let s=e.reduce((l,c,u)=>u?l+Li(nn(c,e[u-1])):0,0);return this.parche(t,a,(l,c)=>{let u=ze(c*a),d=e[u],[f,h]=o[u],p=O(l*me)*d[3],v=A(l*me)*d[3];return[d[0]+f[0]*p+h[0]*v,d[1]+f[1]*p+h[1]*v,d[2]+f[2]*p+h[2]*v]},{cierra:!0,uv:(l,c)=>[l,c*s],voltea:!0,...i})}torno(e,t,i,a={}){return this.parche(e,t,(o,r)=>{let[s,l]=i(r,o*me);return[O(o*me)*s,l,-A(o*me)*s]},{cierra:!0,...a})}esfera(e,t=10,i={},a=1){return this.torno(t,Le(4,ze(t*.6)),o=>[A(o*fe)*e,-O(o*fe)*e*a],i)}geometria({verticilos:e=!1,ejes:t=!1}={}){let i=new It;i.setAttribute("position",new Bt(this.pos,3));let a=(r,s,l)=>{let c=new r(s.length/3*4);for(let u=0,d=0;u<s.length;u+=3,d+=4)for(let f=0;f<3;f++)c[d+f]=l(s[u+f]);return new Xe(c,4,!0)};i.setAttribute("normal",a(Int8Array,this.nor,r=>ze(r*127))),i.setAttribute("uv",new Bt(this.uv,2)),i.setAttribute("color",a(Uint8Array,this.col,r=>ze(255*Tt(we(r)))));let o=new Uint8Array(this.dat.length);for(let r=0;r<o.length;r++)o[r]=r%4?ze(255*we(this.dat[r])):this.dat[r];if(i.setAttribute("dato",new Xe(o,4,!1)),e&&i.setAttribute("verticilo",new Xe(Uint8Array.from(this.ver),1,!1)),t){let r=new Float32Array(this.pos.length);r.set(this.ejes||[]),i.setAttribute("eje",new Xe(r,3))}return i.setIndex(this.n>65535?new Xe(Uint32Array.from(this.idx),1):new Xe(Uint16Array.from(this.idx),1)),i}};var ri=`
float hz(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 hz2(vec2 p){float n=hz(p);return vec2(n,hz(p+n+17.3));}
float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1,0)),f.x),mix(hz(i+vec2(0,1)),hz(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ru(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
`,Ls=`
void tejido(vec2 q,vec4 d,inout vec3 c,inout vec2 rel,inout float tr,inout float br,inout float som){
 float k=floor(d.x+.5),x=abs(q.x-.5)*2.,l=sign(q.x-.5);
 tr=d.y;br=d.z;som=1.;
 if(k==1.){
  float w=.055*(1.-q.y*.7),m=smoothstep(w,w*.25,x),f=q.y*9.-pow(x,.82)*2.6+l*.18+d.w,s=abs(fract(f)-.5)*2.;
  float v=smoothstep(.80,.97,s)*(1.-x*.7)*smoothstep(1.,.86,q.y),g=ru(vec2(q.x*46.,q.y*88.)+d.w*40.),h=ru(vec2(q.x*7.,q.y*11.)+d.w*31.);
  c*=.80+.30*h+.16*(g-.5);c=mix(c,c*1.55+vec3(.020,.026,.006),max(m*.75,v*.42));
  c*=1.-.20*smoothstep(.82,1.,x);
  rel=vec2(l*(m*.9-x*.10),(fract(f)-.5)*.55*(1.-v)*(1.-m)*smoothstep(0.,.2,x));tr*=1.-.55*max(m,v*.5);
 }else if(k==2.){
  float p=q.x*22.+d.w*9.,v=abs(fract(p)-.5)*2.,m=smoothstep(.075,.0,x);
  c*=.82+.26*ru(vec2(q.x*30.,q.y*4.)+d.w*17.)+.10*v;c=mix(c,c*1.5+vec3(.015,.02,.004),m*.7);rel=vec2((fract(p)-.5)*.35+l*m*.8,0.);tr*=1.-.4*m;
 }else if(k==3.){
  float p=(q.x-.5)*(16.+10.*q.y)+ru(q*vec2(6.,9.)+d.w*20.)*1.2,v=abs(fract(p)-.5)*2.;
  c*=.93+.09*ru(q*vec2(26.,40.)+d.w*50.);c=mix(c,c*vec3(.86,.80,.86),smoothstep(.72,1.,v)*.40*(1.-q.y*.55));rel=vec2((fract(p)-.5)*.16,0.);
 }else if(k==4.){
  float g=ru(q*vec2(70.,60.)+d.w*9.),h=fb(q*vec2(9.,7.)+d.w*13.);c*=.84+.30*h;c=mix(c,c*1.4+.02,smoothstep(.86,.98,g)*.5);rel=vec2(g-.5,ru(q*vec2(70.,60.)+31.)-.5)*.16;
 }else if(k==5.){
  float m=smoothstep(.34,.0,x);c*=.78+.34*q.y+.12*(d.w-.5);c=mix(c,c*.72,m*.5);rel=vec2(l*.35*(1.-m),0.);
 }else if(k==6.){
  vec2 p=q*vec2(26.,22.);float g=ru(p*2.),h=length(fract(p)-.5);c*=.62+.62*smoothstep(.55,.1,h)+.2*(g-.5);rel=(fract(p)-.5)*1.1*smoothstep(.55,.2,h);som=.72+.28*smoothstep(.55,.1,h);
 }else if(k==7.){
  float p=q.x*18.,g=fb(vec2(q.x*40.,q.y*6.)+d.w*9.);c*=.62+.75*g;rel=vec2((fract(p)-.5)*.5,(g-.5)*.4);tr*=.35;
 }else if(k==8.){
  // q.x cuenta costillas y q.y cuenta areolas: en la cresta de cada costilla nace un haz de espinas. d.y = 1: penca lisa, sin costillas.
  float u=fract(q.x)-.5,y=fract(q.y+step(.5,fract(q.x*.5))*.5)-.5,e=length(vec2(u*1.25,y)),a=atan(y,u*1.25),g=ru(vec2(q.x*9.,q.y*5.));
  c*=mix(mix(.42,1.12,smoothstep(.50,.10,abs(u))),1.,d.y)*(.86+.24*g);float ar=smoothstep(.15,.06,e)*mix(1.,.8,d.y),es=smoothstep(.50,.16,e)*smoothstep(.55,.92,abs(cos(a*3.5+floor(q.y)*1.7)));
  c=mix(c,vec3(.52,.44,.28),clamp(ar+es*mix(.85,.3,d.y),0.,1.)*.9);rel=vec2(u*.4,y*.25)*(1.-ar)*(1.-d.y);tr=0.;br*=1.-ar;
 }else if(k>=9.){
  // Hojas que nacen de un punto: p es el lugar en la hoja, con el pec\xEDolo en el origen. d.w guarda la medida de cada estilo.
  vec2 p=(q-.5)/.45,g2;float R=length(p),a=atan(p.x,p.y),m=0.,v=0.,g=ru(p*34.),h=ru(p*5.+d.w*31.);l=p.x<0.?-1.:1.;
  if(k<9.5){
   // Abanico: cada nervio se parte en dos conforme se aleja, y as\xED la distancia entre ellos no cambia.
   float N=d.w*10.,o=log2(max(1.,R*(4.6+(d.w-.35)*11.7))),F=N*exp2(floor(o)),c2=fract(a*F)-.5,s=abs(c2)-.25*fract(o),z=abs(s)*2.;
   v=smoothstep(.30,.06,z)*smoothstep(1.02,.90,R);g2=vec2(cos(a),-sin(a))*sign(s)*sign(c2)*v*.55;
  }else if(k<10.5){
   // Mano: varios nervios grandes salen del pec\xEDolo y de cada uno nacen los dem\xE1s.
   float D=d.w*1.5708,i=clamp(floor(a/D+.5),-2.,2.),e=i*D,al=R*cos(a-e),pe=R*sin(a-e),ap=abs(pe),w=.020*(1.-.8*min(R,1.))+.004,f=(al-ap*.80-ap*ap*.45)*8.6+(pe>0.?.45:0.),s=abs(fract(f)-.5)*2.;
   m=smoothstep(w,w*.3,ap)*step(0.,al);v=smoothstep(.84,.97,s)*smoothstep(1.,.80,R)*step(.0,f);
   g2=vec2(cos(e),-sin(e))*sign(pe)*(m*.8-ap*.15)+vec2(sin(e),cos(e))*(fract(f)-.5)*.42*(1.-v)*(1.-m);
  }else{
   // Arco: un nervio central y muchos que salen de \xE9l y se curvan hacia la orilla.
   float X=abs(p.x),y0=p.y-X*.50-X*X*.9,f=y0>0.?y0*15.:-atan(-y0,X)*7.,s=abs(fract(f)-.5)*2.,w=.026*(1.-.75*max(p.y,0.));
   m=smoothstep(w,w*.3,X)*step(0.,p.y);v=smoothstep(.78,.97,s)*.8;g2=vec2(l*(m*.9-X*.1),(fract(f)-.5)*.34*(1.-v)*(1.-m));
  }
  c*=.80+.30*h+.16*(g-.5);c=mix(c,c*1.55+vec3(.020,.026,.006),max(m*.75,v*.42));rel=g2;tr*=1.-.55*max(m,v*.5);
 }else{
  float g=fb(vec2(q.x*24.,q.y*30.)+d.w*7.);c*=.74+.52*g;rel=vec2(g-.5,ru(q*vec2(30.,50.))-.5)*.5;tr=0.;
 }
}
// Marco local a partir de las derivadas: no hace falta guardar tangentes.
vec3 relieve(vec3 p,vec3 n,vec2 q,vec2 r){
 vec3 a=dFdx(p),b=dFdy(p);vec2 s=dFdx(q),t=dFdy(q);vec3 u=cross(b,n),w=cross(n,a);
 vec3 T=u*s.x+w*t.x,B=u*s.y+w*t.y;float m=max(dot(T,T),dot(B,B));if(m<1e-20)return n;m=inversesqrt(m);
 return normalize(n-(T*r.x+B*r.y)*m*.9);
}
`,Ab=`in vec3 position;in vec3 normal;in vec2 uv;in vec4 color;in vec4 dato;uniform mat4 projectionMatrix,modelViewMatrix;
out vec3 vP,vN,vC;out vec2 vQ;flat out vec4 vD;
void main(){vP=position;vN=normal;vC=color.rgb*color.rgb;vQ=uv;vD=vec4(dato.x,dato.yzw/255.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,lp=`precision highp float;in vec3 vP,vN,vC;in vec2 vQ;flat in vec4 vD;uniform vec2 hondo;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
${ri}${Ls}
void main(){vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.),c=vC;vec2 r=vec2(0.);float tr,br,so;tejido(vQ,vD,c,r,tr,br,so);
 n=relieve(vP,n,vQ,r);if(n.z<0.)n.z=-n.z;n=normalize(n);
 // Lo que queda detr\xE1s recibe menos cielo: ese oscurecimiento da volumen a una carta plana.
 float z=smoothstep(hondo.x,hondo.y,vP.z);c*=mix(.42,1.,z)*so;
 o0=vec4(sqrt(clamp(c,0.,1.)),1.);o1=vec4(n.xy*.5+.5,tr,br);}`,Di=new qn(-.5,.5,1,0,.01,8);Di.position.z=4;var vo=null;function Qc(n,e){return(vo?.width!==n||vo.height!==e)&&(vo?.dispose(),vo=new Jt(n,e,{count:2,samples:4,depthBuffer:!0,generateMipmaps:!1,minFilter:ln,magFilter:ln})),vo}function cp(){vo?.dispose(),vo=null}var Kc;function e0(n,e,t){Kc??=Is("precision highp float;in vec2 v;uniform sampler2D a,b;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){ivec2 p=ivec2(gl_FragCoord.xy);o0=texelFetch(a,p,0);o1=texelFetch(b,p,0);}",{a:{value:null},b:{value:null}},nf,{depthTest:!1,depthWrite:!1}),Kc.uniforms.a.value=e.textures[0],Kc.uniforms.b.value=e.textures[1],Ns.material=Kc,n.setRenderTarget(t),n.render(t0,Di),n.setRenderTarget(null)}function Ds(n,e,{repite:t=!1,aniso:i=4}={}){let a=new Jt(n,e,{count:2,samples:0,depthBuffer:!1,generateMipmaps:!0,minFilter:Kt,magFilter:Zt});for(let o of a.textures)o.anisotropy=i,t&&(o.wrapS=o.wrapT=On);return a}var sp=new Map;function Is(n,e={},t=Ab){let i=n.length+t+n,a=sp.get(i);if(!a)sp.set(i,a=new Wi({glslVersion:ma,vertexShader:t,fragmentShader:n,uniforms:e,side:cn,blending:ai}));else for(let o in e)a.uniforms[o].value=e[o].value;return a}function up(n,e,{columnas:t=2,ancho:i=512,alto:a=512,margen:o=.02}={}){let r=Math.ceil(e.length/t),s=Ds(t*i,r*a),l=Qc(t*i,r*a),c=Is(lp,{hondo:{value:new qe(-.12,.1)}}),u=new pn;n.setRenderTarget(l),n.setClearColor(0,0),n.clear();let d=n.autoClear,f=n.getScissorTest();return n.autoClear=!1,e.forEach((h,p)=>{if(!h)return;let v=new _n;if(h(v),!v.idx.length)return;let g=v.geometria(),m=1e9,x=-1e9;for(let w=2;w<v.pos.length;w+=3)m=Math.min(m,v.pos[w]),x=Math.max(x,v.pos[w]);c.uniforms.hondo.value.set(m-(x-m)*.15,x);let y=new ut(g,c);y.frustumCulled=!1,u.add(y);let M=p%t*i,S=Math.floor(p/t)*a;Di.left=-.5-o,Di.right=.5+o,Di.bottom=-o,Di.top=1+o,Di.updateProjectionMatrix(),l.viewport.set(M,S,i,a),l.scissor.set(M+1,S+1,i-2,a-2),l.scissorTest=!0,n.setRenderTarget(l),n.render(u,Di),u.remove(y),g.dispose()}),l.scissorTest=!1,l.viewport.set(0,0,l.width,l.height),n.setScissorTest(f),n.autoClear=d,e0(n,l,s),{color:s.textures[0],normal:s.textures[1],columnas:t,filas:r,libera:()=>s.dispose()}}var nf="in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fp=`precision highp float;in vec2 v;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
uniform vec3 c1,c2,c3;uniform float f1,f2,px;uniform int tipo;uniform vec3 musgo;uniform float cuanto;
float hz(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// Ruido peri\xF3dico: n es el n\xFAmero de celdas por lado.
float rp(vec2 p,vec2 n){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,n),b=mod(i+1.,n);return mix(mix(hz(a),hz(vec2(b.x,a.y)),f.x),mix(hz(vec2(a.x,b.y)),hz(b),f.x),f.y);}
float fp(vec2 u,vec2 n,float s){float r=0.,a=.5;for(int i=0;i<5;i++){r+=a*rp(u*n+s,n);n*=2.;a*=.5;s+=3.;}return r;}
// Celdas: x = distancia al borde, y = azar de la celda, z = distancia al centro.
vec3 ce(vec2 u,vec2 n,float j){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.,e=9.,h=0.;vec2 m=vec2(0.);
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=g+.5+(vec2(hz(c),hz(c+7.7))-.5)*j-f;float q=dot(o,o);if(q<d){d=q;m=o;h=hz(c+3.3);}}
 for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=g+.5+(vec2(hz(c),hz(c+7.7))-.5)*j-f;if(dot(o-m,o-m)>1e-4)e=min(e,dot(.5*(o+m),normalize(o-m)));}
 return vec3(e,h,sqrt(d));}
float alto(vec2 u){
 float w=fp(u,vec2(4.,3.),1.);
 if(tipo==0){vec2 q=u+vec2((fp(u,vec2(3.,3.),5.)-.5)*.16+(fp(u,vec2(9.,12.),8.)-.5)*.035,0.);
  // Crestas alargadas que se unen y separan, con grietas finas atravesadas.
  vec3 k=ce(q,vec2(f1,max(1.,floor(f1*.28+.5))),.95);float g=smoothstep(-.02,.34,k.x+.10*(fp(u,vec2(22.,9.),6.)-.5));g=.25+.75*g;float t=smoothstep(.10,.0,abs(fract(q.y*f1*1.6+k.y*5.+(fp(u,vec2(12.,8.),3.)-.5)*1.4)-.5)-.02)*.22;
  return clamp(g*(.62+.24*k.y)-t*g+.26*(fp(u,vec2(30.,12.),4.)-.5)+.06,0.,1.);}
 if(tipo==1){vec2 q=u+(vec2(fp(u,vec2(5.),3.),fp(u,vec2(5.),8.))-.5)*.09;vec3 k=ce(q,vec2(f1,f1*f2),.92);float g=smoothstep(-.01,.15,k.x+.05*(fp(u,vec2(18.),6.)-.5));vec3 k2=ce(q+.37,vec2(f1*3.,f1*f2*2.),.9);return clamp(.12+g*(.46+.30*k.y+.14*smoothstep(0.,.12,k2.x))+.20*(fp(u,vec2(20.,34.),6.)-.5)*g,0.,1.);}
 if(tipo==2){return clamp(.62+.30*(fp(u,vec2(5.,14.),2.)-.5)+.12*(fp(u,vec2(28.,40.),7.)-.5)-.22*smoothstep(.62,.75,fp(u,vec2(3.,22.),12.)),0.,1.);}
 if(tipo==3){float a=fp(u,vec2(3.,30.),4.),l=smoothstep(.60,.72,a)*smoothstep(.35,.6,fp(u,vec2(9.,7.),21.));return clamp(.66-.45*l+.10*(fp(u,vec2(24.,60.),3.)-.5),0.,1.);}
 if(tipo==4){vec2 q=u+vec2((fp(u,vec2(4.,2.),5.)-.5)*.13,0.);float a=fp(q,vec2(f1*4.,2.),2.),b=1.-abs(fp(q,vec2(f1*1.5,1.),9.)*2.-1.),d=1.-abs(fp(q+.4,vec2(f1*5.,2.),5.)*2.-1.);return clamp(.42+a*.75-.42*pow(b,5.)-.24*pow(d,4.),0.,1.);}
 if(tipo==5){float y=u.y*f1+(fp(u,vec2(3.,2.),3.)-.5)*.35,r=abs(fract(y)-.5)*2.;return clamp(.72-.55*smoothstep(.80,1.,r)+.22*(fp(u,vec2(30.,8.),4.)-.5),0.,1.);}
 if(tipo==6){vec2 p=u*vec2(f1,floor(f1*f2+.5));vec2 d=vec2(p.x+p.y,p.x-p.y),f=fract(d)-.5,i=floor(d);float r=max(abs(f.x),abs(f.y)),z=hz(mod(vec2(i.x+i.y,i.x-i.y),vec2(f1*2.,floor(f1*f2+.5)*2.)));
  float a=1.-smoothstep(.34,.50,r);return clamp(.06+a*(.50+.40*smoothstep(.45,-.35,f.x-f.y))*(.80+.35*z)+.22*(fp(u,vec2(30.,30.),4.)-.5),0.,1.);}
 return clamp(.5+.9*(w-.5),0.,1.);}
void main(){vec2 e=vec2(px,0.);float h=alto(v),hx=alto(v+e)-alto(v-e),hy=alto(v+e.yx)-alto(v-e.yx);
 float g=fp(v,vec2(5.,4.),31.),k=fp(v,vec2(40.,40.),14.);vec3 c=mix(c1,c2,smoothstep(.12,.82,h+(k-.5)*.30));c=mix(c,c3,smoothstep(.46,.72,g+(h-.5)*.25)*.55);
 c*=.88+.42*k;float s=smoothstep(.0,.55,h);c*=mix(.52,1.08,s);
 float mu=smoothstep(.52,.66,fp(v,vec2(6.,5.),44.)+(k-.5)*.3)*cuanto;c=mix(c,musgo*(.6+.8*k),mu);
 vec3 n=normalize(vec3(-hx,-hy,px*22.));o0=vec4(sqrt(clamp(c,0.,1.)),mix(.45,1.,s));o1=vec4(n.xy*.5+.5,h,.5+.4*k);}`,Tb=`in vec3 position;in vec3 normal;in vec2 uv;in vec4 color;in vec4 dato;uniform vec2 mueve;
out vec3 vP,vN,vC;out vec2 vQ;flat out vec4 vD;
void main(){vP=position;vN=normal;vC=color.rgb*color.rgb;vQ=uv;vD=vec4(dato.x,dato.yzw/255.);vec2 p=(position.xy+mueve)*2.-1.;gl_Position=vec4(p,.5-position.z*4.,1.);}`;function dp(n,{base:e,dibuja:t,px:i=1024,hondo:a=[-.004,.03]}){let o=Ds(i,i,{repite:!0,aniso:8}),r=Qc(i,i),s=e.col.map(u=>new X(...wn(u))),l=Is(fp,{c1:{value:s[0]},c2:{value:s[1]},c3:{value:s[2]||s[1]},f1:{value:e.celdas??6},f2:{value:e.razon??1},px:{value:1/i},tipo:{value:hp[e.tipo??"tierra"]},musgo:{value:new X(...wn(e.musgo||"#5b6b32"))},cuanto:{value:e.cubre??0}},nf,{depthTest:!1,depthWrite:!1}),c=n.autoClear;if(n.setRenderTarget(r),n.setClearColor(0,0),n.clear(),n.autoClear=!1,Ns.material=l,n.render(t0,Di),t){let u=new _n;t(u);let d=u.geometria(),f=Is(lp,{hondo:{value:new qe(...a)},mueve:{value:new qe}},Tb),h=new ut(d,f),p=new pn;h.frustumCulled=!1,p.add(h);for(let v of[0,1,-1])for(let g of[0,1,-1])f.uniforms.mueve.value.set(v,g),n.render(p,Di);d.dispose()}return n.autoClear=c,e0(n,r,o),{color:o.textures[0],normal:o.textures[1],libera:()=>o.dispose()}}var hp={fisurada:0,placas:1,lisa:2,lenticelas:3,fibrosa:4,anillos:5,bases:6,tierra:7},Ns=new ut(new Dn(2,2));Ns.frustumCulled=!1;var t0=new pn;t0.add(Ns);function pp(n,e,t=512){let i=Ds(t,t,{repite:!0,aniso:8}),a=(e.col||["#3d3227","#7d6a55","#8f8370"]).map(r=>new X(...wn(r))),o=Is(fp,{c1:{value:a[0]},c2:{value:a[1]},c3:{value:a[2]||a[1]},f1:{value:e.celdas??6},f2:{value:e.razon??.6},px:{value:1/t},tipo:{value:hp[e.tipo]??0},musgo:{value:new X(...wn(e.musgo||"#5b6b32"))},cuanto:{value:e.cubre??0}},nf,{depthTest:!1,depthWrite:!1});return Ns.material=o,n.setRenderTarget(i),n.render(t0,Di),n.setRenderTarget(null),{color:i.textures[0],normal:i.textures[1],libera:()=>i.dispose()}}var rn={tiempo:{value:0},viento:{value:1},sacude:{value:new st(0,0,1,0)},ojo:{value:new X},cieloA:{value:new Ve(1,1,1)},sueloA:{value:new Ve(.4,.4,.3)},muestras:{value:1},lupa:{value:1}},vp=()=>{},xp=n=>vp=n,Eb=`
float trama(vec2 p){p=floor(p);return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,af=`uniform vec4 tramo;uniform vec3 ojo;uniform float lupa;attribute vec4 ind;varying vec3 vTramo;varying vec4 vInd;varying float vPegada;
// Lo que queda pegado a la c\xE1mara se desvanece: nada tapa la vista de golpe.
void midePegada(vec3 p,float a,float b){vPegada=smoothstep(a,b,distance(p,ojo));}
float azV(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void mideTramo(vec3 o,float esc){float d=distance(o,ojo)*lupa/max(esc,.001);// Primero entra el nivel nuevo completo y despu\xE9s sale el viejo: nunca quedan huecos.
 vTramo.x=tramo.y>0.?smoothstep(tramo.x,mix(tramo.x,tramo.y,.5),d):1.;vTramo.y=1.-smoothstep(mix(tramo.z,tramo.w,.5),tramo.w,d);vTramo.z=ind.w;vInd=ind;}
`,yr=`
varying vec3 vTramo;varying vec4 vInd;varying float vPegada;${Eb}
// Lo que se desvanece pierde muestras de cada pixel, no pixeles completos: con cuatro muestras se funde sin punteado.
uniform float muestras;float velo=1.;
void cortaTramo(){float f=vTramo.x*vTramo.y*vTramo.z*vPegada;if(f<.999)velo=floor(f*muestras+trama(gl_FragCoord.xy))/muestras;if(velo<=0.)discard;}
void cortaTramoS(){float t=trama(gl_FragCoord.xy);if(t>=vTramo.y||t<1.-vTramo.x)discard;}
`,of=`uniform float tiempo,viento;uniform vec2 porte;uniform vec4 sacude;
vec3 mece(vec3 p,vec3 o,float hoja,float az){float h=clamp(p.y/porte.x,0.,1.2),f=dot(o.xz,vec2(.045,.062)),r=.55+.45*sin(tiempo*.31+f*1.7);
 float a=viento*r*porte.y*porte.x*h*h;
 vec3 d=vec3(sin(tiempo*.9+f*9.)+.4*sin(tiempo*2.3+f*21.),0.,.7*sin(tiempo*.7+f*13.+1.))*a;
 d+=hoja*viento*vec3(sin(tiempo*2.6+az*40.+p.x),.7*sin(tiempo*3.1+az*61.+p.z),sin(tiempo*2.2+az*23.+p.y))*(.35+.65*r);
 // Alguien jala las ramas de este \xE1rbol.
 if(sacude.w>0.){vec2 q=o.xz-sacude.xy;float w=sacude.w*step(dot(q,q),sacude.z*sacude.z);d+=w*(hoja*4.+h*.10)*vec3(sin(tiempo*7.+az*9.+p.y),.6*sin(tiempo*8.3+az*21.),cos(tiempo*6.1+az*13.));}
 return d;}
`,rf=n=>n,Cb=["tiempo","viento","sacude","ojo","cieloA","sueloA","muestras","lupa"],xo=`uniform vec3 cieloA,sueloA;
vec3 ambiente(vec3 n){float y=dot(n,viewMatrix[1].xyz)*.5+.5;return mix(sueloA,cieloA,y*y*(3.-2.*y));}
`;function gi(n,e,t,i,a){return n.onBeforeCompile=o=>{vp(o);for(let r of Cb)o.uniforms[r]=rn[r];Object.assign(o.uniforms,t);for(let[r,s]of i)o.vertexShader.includes(r)||console.warn("sin ancla (v\xE9rtice)",e,r),o.vertexShader=o.vertexShader.replace(r,()=>s);for(let[r,s]of a)o.fragmentShader.includes(r)||console.warn("sin ancla (fragmento)",e,r),o.fragmentShader=o.fragmentShader.replace(r,()=>s)},n.customProgramCacheKey=()=>e,n.uniforms=t,n}var mp=`attribute vec4 fuera;attribute vec4 vida;uniform float tam,crece;uniform vec2 rejilla,pega;uniform vec4 temporada;uniform vec4 cuales;varying vec2 vHoja;varying vec4 vDato;varying vec3 vLado;
${af}${of}
vec3 hojaPunto(vec4 q,out float cual,out float talla){
 // El azar q.w es el mismo en toda la carta: si cada esquina decidiera por su lado, una flor a medio abrir se estirar\xEDa sin fin.
 float cr=crece*ind.y,nace=smoothstep(vida.x*.92-.02,vida.x*.92+.13,cr*1.07);
 cual=floor(vida.y*255.+.5);float r=fract(q.w*11.01);talla=nace;
 if(vida.w>.5){if(r>=temporada.y)talla=0.;return talla<.002?vec3(1e5):position+fuera.xyz*tam*talla;}
 bool fl=cuales.y>=0.&&r<temporada.y,fr=cuales.w>=0.&&fract(r*9.7+.3)<temporada.w;
 // En los meses con flor y fruto a la vez se ven los dos: la mayor\xEDa de las cartas lleva fruto.
 if(fl&&!(fr&&fract(r*3.1+ind.x)<.7))cual=cuales.y;else if(fr)cual=cuales.w;
 else if(fract(r*5.3+.17)>temporada.x){if(cuales.z>=0.)cual=cuales.z;else talla=0.;}
 // Lo que no ha nacido o ya cay\xF3 se saca de la vista: plegado en su rama dejaba motitas.
 return talla<.002?vec3(1e5):position+fuera.xyz*tam*talla;}
`,gp=`
#ifdef USE_INSTANCING
 mat4 mIns=modelMatrix*instanceMatrix;vec3 oIns=mIns[3].xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 mat4 mIns=modelMatrix;vec3 oIns=mIns[3].xyz;float eIns=1.;
#endif
 float cualH,tallaH;vec4 qH=uv4;vec3 transformed=hojaPunto(qH,cualH,tallaH);transformed+=mece(transformed,oIns,.016*tam,vida.z);
 mideTramo(oIns,eIns);midePegada((mIns*vec4(position,1.)).xyz,pega.x*eIns,pega.y*eIns+.1);
 vec2 cH=vec2(mod(cualH,rejilla.x),floor(cualH/rejilla.x));vHoja=(cH+(qH.xy+.02)/1.04)/rejilla;vDato=vec4(qH.z,qH.w,vida.z,max(vida.w,cualH==cuales.y?.8:0.));
`,bp=`
 vec3 aP=dFdx(-vViewPosition),bP=dFdy(-vViewPosition);vec2 sU=dFdx(vHoja),tU=dFdy(vHoja);vec3 uP=cross(bP,normal),wP=cross(normal,aP);vec3 tT=uP*sU.x+wP*tU.x,bT=uP*sU.y+wP*tU.y;float mT=max(dot(tT,tT),dot(bT,bT));
 if(mT>1e-20){mT=inversesqrt(mT);normal=normalize(normal+(tT*nCarta.x+bT*nCarta.y)*mT*relieveC);}
`,Rb=`
 {vec3 L=directLight.direction,lc=directLight.color*RECIPROCAL_PI;float nl=dot(normal,L),at=clamp(-nl*.75+.35,0.,1.),vl=pow(clamp(dot(-geometryViewDir,L),0.,1.),3.);
 vec3 cT=diffuseColor.rgb*mix(vec3(1.),mix(pasa,vec3(1.16,1.,1.08),esFlor),trH);reflectedLight.directDiffuse+=lc*cT*trH*(at*.42+vl*.60)*PI*.45;
 vec3 H=normalize(L+geometryViewDir);reflectedLight.directDiffuse+=directLight.color*pow(max(dot(normal,H),0.),mix(9.,46.,brH))*brH*.030*step(0.,nl);}
`;function _p({cartas:n,tam:e,porte:t,columnas:i=2,filas:a=1,tramo:o=[0,0,1e9,1e9],cuales:r=[0,-1,-1,-1],plana:s=!1,relieve:l=.7,pasa:c=[1.25,1.35,.42],temporada:u,tinte:d,crece:f,clave:h=""}){let p=rf({atlas:{value:n.color},atlasN:{value:n.normal},tam:{value:e},pega:{value:h==="m"?new qe(e*.1,e*.3):new qe(e*.35,e*1.5+.2)},porte:{value:new qe(...t)},rejilla:{value:new qe(i,a)},tramo:{value:new st(...o)},cuales:{value:new st(...r)},temporada:u||{value:new st(1,0,0,0)},tinteA:{value:new X(1,1,1)},tinteB:{value:new X(1,1,1)},crece:f||{value:1},pasa:{value:new X(...c)},relieveC:{value:l},...d||{}}),v=new Ri({side:cn,alphaToCoverage:!0}),g=`${xo}uniform sampler2D atlas,atlasN;uniform vec4 temporada;uniform vec3 tinteA,tinteB,pasa;uniform float relieveC;varying vec2 vHoja;varying vec4 vDato;
${yr}
// El promedio de los mapas peque\xF1os adelgaza las hojas; se compensa seg\xFAn qu\xE9 tan lejos se ve.
float cubre(vec2 q){vec2 t=vec2(textureSize(atlas,0)),a=dFdx(q)*t,b=dFdy(q)*t;return 1.+max(0.,.5*log2(max(dot(a,a),dot(b,b))))*${s?".34":".12"};}
`;gi(v,"follaje"+(s?1:0)+h,p,[["#include <common>",`#include <common>
#define uv4 uvH
attribute vec4 uvH;
`+mp],["#include <begin_vertex>",gp]],[["#include <common>",`#include <common>
`+g],["#include <map_fragment>",`cortaTramo();vec4 cA=texture2D(atlas,vHoja,-.9);float aA=cA.a*cubre(vHoja);aA=(aA-.5)/max(fwidth(aA),.0001)+.5;if(aA<.02)discard;${s?"":"vec3 gC=cross(dFdx(vViewPosition),dFdy(vViewPosition));if(vDato.w<.9)aA=min(aA,1.)*smoothstep(.09,.27,abs(dot(normalize(gC),normalize(vViewPosition))));if(aA<.04)discard;"}diffuseColor.a=clamp(aA,0.,1.)*velo;
 // La muestra n\xEDtida se compara con el promedio de su rama: as\xED cada hoja se separa de la de atr\xE1s.
 vec3 alb=cA.rgb/max(cA.a,.02);alb*=alb;vec4 cM=texture2D(atlas,vHoja,3.);vec3 mM=cM.rgb/max(cM.a,.02);alb=max(alb*.4,mix(mM*mM,alb,1.65));float esFlor=step(.5,vDato.w),lumH=dot(alb,vec3(.3,.6,.1));
 vec3 oto=mix(tinteA,tinteB,fract(vDato.y*3.1+vInd.x*2.3))*(.45+lumH*4.2);alb=mix(alb,oto,clamp(temporada.z*1.5-fract(vDato.y*5.7+vInd.x)*.5,0.,1.)*(1.-esFlor));
 alb*=mix(.93,1.07,fract(vDato.y*8.3))*mix(vec3(.93,.98,.90),vec3(1.09,1.03,1.02),vInd.x);// El verde real es m\xE1s apagado de lo que uno recuerda.
 float grH=dot(alb,vec3(.3,.6,.1));alb=mix(mix(vec3(grH),alb,.80)*vec3(1.05,.95,.92),alb,esFlor);diffuseColor.rgb=alb;`],["#include <normal_fragment_begin>",s?"float faceDirection=gl_FrontFacing?1.:-1.;vec3 normal=normalize(vNormal)*faceDirection;":"float faceDirection=1.;vec3 normal=normalize(vNormal);"],["#include <normal_fragment_maps>","vec4 nA=texture2D(atlasN,vHoja,-.9);nA/=max(cA.a,.02);vec2 nCarta=nA.xy*2.-1.;float trH=nA.z,brH=nA.w;"+bp],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
`+Rb+"float luzH=vDato.x*vDato.x;reflectedLight.directDiffuse*=mix(.45,1.,luzH);irradiance+=ambiente(normal)*mix(.40,1.,luzH)+(diffuseColor.rgb*3.+vec3(.02,.05,.0))*directionalLights[0].color*.085*(1.3-luzH);"]]);let m=new Ia({side:cn,depthPacking:As});return gi(m,"follajeS"+h,p,[["#include <common>",`#include <common>
#define uv4 uvH
attribute vec4 uvH;
`+mp],["#include <begin_vertex>",gp]],[["#include <common>",`#include <common>
uniform sampler2D atlas;varying vec2 vHoja;`+yr],["#include <map_fragment>","cortaTramoS();if(texture2D(atlas,vHoja,-.5).a<.42)discard;"]]),{m:v,d:m,uniforms:p}}function yp({corteza:n,porte:e,tramo:t=[0,0,1e9,1e9],crece:i,conEje:a=!1,liquen:o=0,clave:r=""}){let s=rf({pielC:{value:n.color},pielN:{value:n.normal},porte:{value:new qe(...e)},tramo:{value:new st(...t)},crece:i||{value:1},liquen:{value:o}}),l=`attribute vec4 vida;${a?"attribute vec3 eje;":""}uniform float crece;varying vec2 vPiel;varying vec4 vMad;varying vec3 vMundo;
${af}${of}`,c=`
#ifdef USE_INSTANCING
 vec3 oIns=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 vec3 oIns=modelMatrix[3].xyz;float eIns=1.;
#endif
 vec3 transformed=position;
 ${a?"float cr=crece*ind.y,nace=smoothstep(vida.x-.02,vida.x+.30,cr*1.32)*(.3+.7*cr);transformed=mix(eje,position,nace);":""}
 transformed+=mece(transformed,oIns,0.,0.);mideTramo(oIns,eIns);midePegada(oIns,-1.,0.);vTramo.z=max(ind.w,1.-smoothstep(.2,1.7,(position.y+length(position.xz)*.7)*eIns));// Del \xE1rbol que se aparta queda el pie del tronco, para saber que ah\xED est\xE1.
 vPiel=uv;vMad=vida;${a?"vMad.y=nace;":""}vMundo=(modelMatrix*vec4(transformed,1.)).xyz;
`,u=gi(new Ri({side:Jn,alphaToCoverage:!0}),"madera"+(a?1:0)+r,s,[["#include <common>",`#include <common>
`+l],["#include <begin_vertex>",c]],[["#include <common>",`#include <common>
`+xo+"uniform sampler2D pielC,pielN;uniform float liquen;varying vec2 vPiel;varying vec4 vMad;varying vec3 vMundo;"+yr+ri],["#include <map_fragment>",`${a?"if(vMad.y<.004)discard;":""}cortaTramo();vec4 cA=texture2D(pielC,vPiel);vec3 alb=cA.rgb*cA.rgb;float aoM=cA.a;alb*=mix(.82,1.12,vInd.x);
 float lq=smoothstep(.55,.75,ru(vMundo.xz*1.7+vMundo.y*vec2(1.3,.9)))*liquen;alb=mix(alb,vec3(.115,.150,.060)*(.6+cA.a),lq*.7);diffuseColor=vec4(alb,velo);`],["#include <normal_fragment_maps>","vec4 nA=texture2D(pielN,vPiel);vec2 nCarta=nA.xy*2.-1.;float relieveC=.95;vec2 vHoja=vPiel;"+bp],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
float oc=aoM*mix(.45,1.,vMad.w);irradiance+=ambiente(normal);irradiance*=oc;reflectedLight.directDiffuse*=mix(.6,1.,aoM);`]]),d=gi(new Ia({depthPacking:As}),"maderaS"+(a?1:0)+r,s,[["#include <common>",`#include <common>
`+l],["#include <begin_vertex>",c]],[["#include <common>",`#include <common>
`+(a?"varying vec4 vMad;":"")+yr],["#include <map_fragment>",(a?"if(vMad.y<.004)discard;":"")+"cortaTramoS();"]]);return{m:u,d,uniforms:s}}var Pb=`attribute vec4 dato;attribute float verticilo;uniform float crece;uniform vec4 temporada;
float epoca(float cr){if(verticilo>179.5)return smoothstep(0.,.12,temporada.w-(verticilo-180.)/70.)*smoothstep(.45,.75,cr);if(verticilo>99.5)return smoothstep(0.,.12,temporada.y-(verticilo-100.)/70.)*smoothstep(.4,.7,cr);if(verticilo>9.5)return smoothstep(0.,.22,cr*1.25-(verticilo-10.)/85.);return 1.;}
`;function Sp({porte:n,tramo:e=[0,0,1e9,1e9],temporada:t,crece:i,conEje:a=!1}){let o=rf({porte:{value:new qe(...n)},tramo:{value:new st(...e)},crece:i||{value:1},temporada:t||{value:new st(1,0,0,0)}}),r=`${a?"attribute vec3 eje;":""}varying vec2 vQ;flat varying vec4 vDt;
${Pb}${af}${of}`,s=`
#ifdef USE_INSTANCING
 vec3 oIns=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 vec3 oIns=modelMatrix[3].xyz;float eIns=1.;
#endif
 float crS=crece*ind.y,epS=epoca(crS);vec3 transformed=${a?"mix(eje,position,epS)":"position*step(.5,epS)"};transformed*=mix(.04,1.,crS);
 transformed+=mece(transformed,oIns,0.,0.);mideTramo(oIns,eIns);midePegada(oIns,-1.,0.);vQ=uv;vDt=vec4(dato.x,dato.yzw/255.);
`,l=gi(new Ri({side:cn,vertexColors:!0,alphaToCoverage:!0}),"solido"+(a?1:0),o,[["#include <common>",`#include <common>
`+r],["#include <begin_vertex>",s],["#include <color_vertex>",`#include <color_vertex>
vColor.rgb=color.rgb*color.rgb;`]],[["#include <common>",`#include <common>
`+xo+"varying vec2 vQ;flat varying vec4 vDt;"+yr+ri+Ls],["#include <color_fragment>","cortaTramo();vec3 alb=vColor.rgb;vec2 rel=vec2(0.);float trH,brH,soH;tejido(vQ,vDt,alb,rel,trH,brH,soH);diffuseColor=vec4(alb*mix(.94,1.06,vInd.x),velo);vec3 pasa=vDt.x==3.?vec3(1.25,1.1,1.1):vec3(1.2,1.25,.55);"],["#include <normal_fragment_maps>","normal=relieve(-vViewPosition,normal,vQ,rel*faceDirection);"],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 {vec3 L=directLight.direction,H=normalize(L+geometryViewDir);float nl=dot(normal,L),at=clamp(-nl*.8+.30,0.,1.),vl=pow(clamp(dot(-geometryViewDir,L),0.,1.),4.);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*mix(vec3(1.),pasa,trH)*trH*(at*.40+vl*.5)*.30;
 reflectedLight.directDiffuse+=directLight.color*pow(max(dot(normal,H),0.),mix(12.,70.,brH))*brH*.035*step(0.,nl);}irradiance+=ambiente(normal);irradiance*=soH;`]]),c=gi(new Ia({side:cn,depthPacking:As}),"solidoS"+(a?1:0),o,[["#include <common>",`#include <common>
`+r],["#include <begin_vertex>",s]],[["#include <common>",`#include <common>
`+yr],["#include <map_fragment>","cortaTramoS();"]]);return{m:l,d:c,uniforms:o}}var Ib="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",ga=4;function Mp(n){let e={type:Vn,depthBuffer:!1},t=new Jt(4,4,{type:Vn,samples:4}),i=new Jt(2,2,e),a=Array.from({length:5},()=>new Jt(2,2,e)),o=Array.from({length:4},()=>new Jt(2,2,e)),r=new pn,s=new qn(-1,1,1,-1,0,1),l=new ut(new Dn(2,2));l.frustumCulled=!1,r.add(l);let c=(P,_)=>new $t({uniforms:_,depthTest:!1,depthWrite:!1,vertexShader:Ib,fragmentShader:`varying vec2 v;
`+P}),u={value:Array.from({length:ga},()=>new st(0,0,1,0))},d={value:Array.from({length:ga},()=>new Ve(0,0,0))},f={value:new qe(1,1)},h={value:0},p={value:0},v=c(`uniform vec4 esf[${ga}];uniform vec3 tin[${ga}];uniform vec2 tam;uniform float noche;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=v*tam;vec3 c=mix(vec3(.0042,.0075,.0070),vec3(.0090,.0150,.0148),smoothstep(0.,1.,v.y));c*=mix(1.,.55,noche);
 for(int i=0;i<${ga};i++){vec4 e=esf[i];if(e.w<=0.)continue;vec2 q=(p-e.xy)/e.z;float d=length(q);vec3 T=tin[i];
  // Halo del mundo sobre la pared.
  c+=T*(exp(-d*d*.62)*.060+exp(-d*d*.16)*.016)*e.w*mix(1.,.85,noche);
  // La mesa: charco de luz tibia, sombra de contacto y una c\xE1ustica suave que cruza el cristal.
  vec2 b=(p-vec2(e.x,e.y-1.10*e.z))/e.z;float el=dot(b*vec2(.72,2.9),b*vec2(.72,2.9));c+=(vec3(.060,.046,.030)*mix(1.,.25,noche)+T*.018)*exp(-el*1.15)*e.w*smoothstep(.25,-.05,b.y);
  vec2 k=(b-vec2(.42,-.10))*vec2(1.5,7.5);c+=(vec3(.16,.12,.075)*mix(1.,.0,noche)+T*mix(.05,.10,noche))*exp(-dot(k,k)*1.4)*e.w*(.75+.5*ns(b*vec2(9.,30.)));
  vec2 s=(b-vec2(0.,.005))*vec2(1.22,7.6);c*=1.-.86*exp(-dot(s,s)*.95)*e.w;}
 gl_FragColor=vec4(c,0.);}`,{esf:u,tin:d,tam:f,noche:h}),g=c("uniform sampler2D a;uniform vec2 px;vec4 s(float x,float y){return min(texture2D(a,v+vec2(x,y)*px),vec4(18.));}void main(){gl_FragColor=s(0.,0.)*.25+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125+(s(-2.,0.)+s(2.,0.)+s(0.,-2.)+s(0.,2.))*.0625;}",{a:{value:null},px:{value:new qe}}),m=c("uniform sampler2D a,b;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<8;i++){float g=float(i)*.7854;c+=texture2D(a,v+vec2(cos(g),sin(g))*px*1.4).rgb;}gl_FragColor=vec4(texture2D(b,v).rgb+(c/8.)*.85,1.);}",{a:{value:null},b:{value:null},px:{value:new qe}}),x={value:Array.from({length:ga},()=>new X(1.012,.255,.675))},y={tex:{value:t.texture},luzB:{value:o[0].texture},suave1:{value:a[1].texture},suave0:{value:a[0].texture},fon:{value:i.texture},pie:x,esf:u,tam:f,noche:h,t:p,velo:{value:0},veloC:{value:new Ve}},M=c(`uniform sampler2D tex,luzB,suave0,suave1,fon;uniform vec4 esf[${ga}];uniform vec3 pie[${ga}];uniform vec2 tam;uniform float noche,t,velo;uniform vec3 veloC;
vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec2 p=v*tam;vec4 T=texture2D(tex,v);vec3 c=T.rgb+texture2D(fon,v).rgb*(1.-clamp(T.a,0.,1.));
 // Reflejo en la mesa pulida: la imagen de arriba, volteada, cada vez m\xE1s borrosa y tenue.
 for(int i=0;i<${ga};i++){vec4 e=esf[i];if(e.w<=0.)continue;float x=(p.x-e.x)/e.z;if(abs(x)>1.05)continue;
  // La peana es redonda: su orilla de enfrente toca la mesa m\xE1s abajo que los lados.
  float yc=e.y-e.z*(pie[i].x+pie[i].y*sqrt(max(0.,1.-x*x/(pie[i].z*pie[i].z)))),d=(yc-p.y)/e.z;if(d<0.||d>.9)continue;vec2 w=vec2(p.x,yc+d*e.z)/tam;vec4 r=mix(texture2D(suave0,w),texture2D(suave1,w),smoothstep(.0,.30,d));c+=r.rgb*min(r.a,1.)*.34*exp(-d*3.8)*e.w;}
 c+=texture2D(luzB,v).rgb*mix(.040,.085,noche);c=aces(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c,smoothstep(0.,1.,c),.14);
 c=mix(c,veloC,velo);float gr=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(t)*61.,vec2(.06711056,.00583715))));c=pow(max(c,0.),vec3(1./2.2));c+=(gr-.5)*.014;gl_FragColor=vec4(c,1.);}`,y),S=(P,_)=>{l.material=P,n.setRenderTarget(_),n.render(r,s)},w=0,b=0,T="",D=new qe,N=P=>Math.max(2,Math.floor(P));function E(){n.getDrawingBufferSize(D),!(D.x===w&&D.y===b)&&(w=D.x,b=D.y,T="",t.setSize(w,b),i.setSize(N(w/2),N(b/2)),a.forEach((P,_)=>P.setSize(N(w/2**(_+1)),N(b/2**(_+1)))),o.forEach((P,_)=>P.setSize(N(w/2**(_+1)),N(b/2**(_+1)))))}return{u:y,pie:x.value,esf:u.value,tin:d.value,tam:f.value,rt:t,muestras(P){rn.muestras.value=Math.max(1,P),t.samples!==P&&(t.dispose(),t.samples=P,T="")},empieza(P){E();let _=[h.value,...u.value.flatMap(C=>[C.x,C.y,C.z,C.w]),...d.value.map(C=>C.r)].map(C=>C.toFixed(2)).join(" ");_!==T&&(T=_,S(v,i)),n.setRenderTarget(t),P&&n.clear()},acaba(){for(let P=0;P<5;P++){let _=P?a[P-1]:t;g.uniforms.a.value=_.texture,g.uniforms.px.value.set(1/_.width,1/_.height),S(g,a[P])}for(let P=3;P>=0;P--){let _=P===3?a[4]:o[P+1];m.uniforms.a.value=_.texture,m.uniforms.b.value=a[P].texture,m.uniforms.px.value.set(1/_.width,1/_.height),S(m,o[P])}S(M,null)}}}var{PI:Cp,sin:sf,cos:n0,min:lf,max:cf,sqrt:wp,abs:i0,exp:Ap,tan:Lb}=Math,Tp=24,Us=4.4,Ep=8.5*Cp/180;function Rp(n,{nivel:e=2,calma:t=!1}={}){let i=new Xc({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});i.outputColorSpace=ua,i.toneMapping=pi,i.shadowMap.enabled=!0,i.shadowMap.type=ro,i.autoClear=!1,i.info.autoReset=!1;let a=Mp(i),o=new jn(Tp,1,.1,100),r=[],s=new X,l=new X,c=new ps,u=new qe,d=new X,f=[0,1].map(R=>{let I=$c();return Hn.noche.value=R,I.u.sol.value.set(-.5,R?-.2:.6,.6).normalize(),I.u.luna.value.set(-.45,.62,.5).normalize(),I.entorno(i)});Hn.noche.value=0;let h=wp(Us*Us-1),p=(R,I)=>{let U=sf(I),H=n0(I),L=j=>(1.045*H+j*U)*h/(Us+1.045*U-j*H),F=L(.712),G=L(-.712);R.set((F+G)/2,(F-G)/2,.712*h/(Us+1.045*U)*1.006)},v=1,g=1,m=1,x=0,y=0,M=0,S=!1,w=0,b=0,T="",D=[1.5,1.75,2][e];function N(){v=cf(1,n.clientWidth),g=cf(1,n.clientHeight),i.setPixelRatio(lf(devicePixelRatio||1,D)*m),i.setSize(v,g,!1),a.muestras(i.getPixelRatio()>=1.45?2:4),a.tam.set(v,g),o.aspect=v/g,b=0}function E(R,I){let U={el:R,tinte:new Ve(I),m:null,x:0,y:0,r:1,giro:0,vel:0,inc:0,ve:0,veM:1,crece:0,listo:!1};return r.push(U),U}function P(R){let I=R.m,U=Us*I.R,H=I.fija?0:R.giro,L=Ep+R.inc;s.set(0,I.cy,0),l.set(sf(H)*n0(L),sf(L),n0(H)*n0(L)),o.position.copy(s).addScaledVector(l,U),o.lookAt(s),o.near=U-I.R*1.5,o.far=U+I.R*1.6,o.zoom=R.r*2*Lb(Tp*Cp/360)*wp(U*U-I.R*I.R)/(g*I.R),o.setViewOffset(v,g,v/2-R.x,g/2-R.y,v,g),o.updateMatrixWorld(),rn.ojo.value.copy(s).addScaledVector(l,cf(I.R*2.3,1176*I.R/(R.r*1.15)))}function _(R){let I=R.r*1.02,U=R.x<I||R.x+I>v||R.y<I||R.y+I>g?[R.x,R.y,R.r,v,g].map(Math.round).join():"",H=R.vista;return H&&H.corte===U&&i0(R.r/H.r-1)<.03&&i0(R.giro-H.giro)<.05?!1:(R.vista={corte:U,r:R.r,giro:R.giro},!0)}function C(R){x+=R,rn.tiempo.value=Hn.tiempo.value=x,Hn.viento.value=.55,Hn.copaP.value.z=0,y+=(M-y)*(1-Ap(-R*1.35)),i0(M-y)<.002&&(y=M),a.u.noche.value=y,a.u.t.value=x,r.forEach((F,G)=>{F.ve+=(F.veM-F.ve)*(1-Ap(-R*5)),a.esf[G].set(F.x,g-F.y,F.r,F.m?F.ve:0),p(a.pie[G],Ep+F.inc),a.tin[G].copy(F.tinte).multiplyScalar(.35+.65*F.crece)});let I=r.filter(F=>F.m&&F.ve>.01&&F.x+F.r*1.3>0&&F.x-F.r*1.3<v&&F.y+F.r*1.3>0&&F.y-F.r*1.3<g).sort((F,G)=>F.r-G.r),U=I.map(F=>[F.x,F.y,F.r,F.ve].map(G=>G.toFixed(1)).join()).join(" ")+i.getPixelRatio();b=U===T?b+1:0,T=U;let H=I.some((F,G)=>I.some((j,J)=>J>G&&i0(F.x-j.x)<(F.r+j.r)*1.02&&F.y-F.r*1.02<j.y+j.r*1.32&&j.y-j.r*1.02<F.y+F.r*1.32)),L=S&&I.length>1&&b>2&&!H;w++,i.info.reset(),a.empieza(!L),I.forEach((F,G)=>{if(F.dt=(F.dt||0)+R,L&&w%I.length!==G)return;let j=lf(.1,F.dt);if(F.dt=0,F.crece=lf(1,F.crece+j/(t?.01:1.9)),P(F),F.m.S.environment=f[y>.5?1:0],F.m.antes({dt:j,t:x,C:o,cambia:_(F),ojo:rn.ojo.value,giro:F.giro,noche:y,crece:F.crece,r:F.r,dpr:i.getPixelRatio(),quieto:t}),i.setRenderTarget(a.rt),L){a.rt.scissorTest=!0;let J=i.getPixelRatio();a.rt.scissor.set((F.x-F.r*1.02)*J,(g-F.y-F.r*1.32)*J,F.r*2.04*J,F.r*2.34*J),i.setRenderTarget(a.rt),i.clear()}else i.clearDepth();i.render(F.m.S,o),L&&(a.rt.scissorTest=!1)}),a.acaba()}return{R:i,L:a,Q:r,C:o,entornos:f,agrega:E,mide:N,cuadro:C,toma:P,get W(){return v},get H(){return g},get t(){return x},get noche(){return y},lampara(R,I){M=R,I&&(y=R)},calidad(R){m=R,N()},set turnos(R){S=R},get turnos(){return S},proyecta(R,I){P(R),d.copy(I).sub(s).divideScalar(R.m.R);let U=d.dot(l);return d.copy(I).project(o),{x:(d.x+1)*.5*v,y:(1-d.y)*.5*g,z:U}},rayo(R,I,U){return P(R),c.setFromCamera(u.set(I/v*2-1,1-U/g*2),o),c.ray}}}var{PI:zs,sin:bo,cos:_o,sqrt:ff,hypot:Ip,asin:Db,min:a0,max:Fs,exp:Nb,random:Yi}=Math,va=zs*2,Os={blending:gs,blendSrc:lo,blendDst:lo,blendSrcAlpha:ic,blendDstAlpha:lo},Pp=(n,e)=>new $t({uniforms:e,side:n,transparent:!0,depthWrite:!1,blending:gs,blendSrc:lo,blendDst:vs,vertexShader:"varying vec3 vN,vP,vO;void main(){vO=normalize(position);vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 vN,vP,vO;uniform vec3 tinte,hor,cen;uniform float noche,brillo,aire,estre,piso,t,rp;
float caja(vec2 p,vec2 c,vec2 m,float b){vec2 q=abs(p-c)-m;return (1.-smoothstep(-b,b,q.x))*(1.-smoothstep(-b,b,q.y));}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 v=normalize(-vP),n=normalize(vN);${n===tn?"n=-n;":""}
 // \xC1ngulos del punto visto de frente: as\xED el ventanal se curva con la esfera.
 vec3 d=normalize(vec3(n.x-v.x*.5,n.y-v.y*.5,n.z));float nz=clamp(dot(n,v),0.,1.),a=atan(d.x,max(d.z,.001)),e=asin(clamp(d.y,-1.,1.)),luz=1.-.86*noche;
 vec3 c=vec3(0.);float al=0.;
 ${n===tn?`if(aire>0.){float y=vO.y-piso,s=smoothstep(-.04,.10,y);vec3 q=vO*vec3(2.3,5.2,2.3)+vec3(t*.012,0.,t*.008);float nu=n3(q)*.55+n3(q*2.3+4.)*.28+n3(q*5.1+9.)*.17;
  vec3 k=mix(hor,cen,smoothstep(.0,.85,y));k+=hor*1.1*smoothstep(.50,.78,nu)*smoothstep(.04,.30,y)*smoothstep(1.35,.7,y);k*=mix(1.,.10,noche);k+=vec3(.014,.030,.066)*noche;float w=aire*s*mix(.80,.34,smoothstep(.1,1.1,y))*smoothstep(.0,.30,nz);c+=k*w;al+=w*.85;}
  if(estre+noche*aire>.01){vec3 g=vO*vec3(34.);for(int i=0;i<2;i++){vec3 o=floor(g),f=fract(g)-.5;float r=h3(o+3.7),b=smoothstep(.965,1.,r);f+=(vec3(h3(o+1.1),h3(o+2.2),h3(o+5.5))-.5)*.5;c+=mix(vec3(1.,.86,.70),vec3(.72,.84,1.),h3(o+8.))*b*exp(-dot(f,f)*mix(150.,60.,b))*1.7*(.72+.28*sin(t*(.5+r*40.-39.)+r*900.))*max(estre*.55,noche)*smoothstep(-.02,.16,vO.y-piso);g=g*1.7+11.;}}
  float w2=caja(vec2(a,e),vec2(.60,-.52),vec2(.15,.11),.05);c+=vec3(1.,.96,.9)*w2*.06*luz;c+=tinte*pow(1.-nz,2.6)*.08;`:`float w=caja(vec2(a,e),vec2(-.62,.66),vec2(.23,.20),.045)*(1.-.9*caja(vec2(a,e),vec2(-.62,.66),vec2(.012,1.),.012))*(1.-.9*caja(vec2(a,e),vec2(-.62,.67),vec2(1.,.012),.012));
 c+=vec3(1.,.97,.92)*w*(.10+.24*smoothstep(.46,.88,e))*luz;
 float q=caja(vec2(a,e),vec2(1.02,.16),vec2(.030,.46),.03);c+=vec3(1.,.93,.82)*q*.17*luz;
 float f=pow(1.-nz,3.4),g=pow(1.-nz,9.);c+=tinte*f*mix(.20,.42,noche)+mix(vec3(.80,.90,1.),tinte,.35)*g*mix(.72,.50,noche);al=f*.20+g*.30;`}
 // La orilla se desvanece en los \xFAltimos dos puntos: as\xED el contorno queda liso.
 float or=smoothstep(.2,2.4,(1.-sqrt(max(0.,1.-nz*nz)))*rp);c*=or;al*=or;
 gl_FragColor=vec4(c*brillo,al*brillo);}`});function Sr(n,e,{hor:t="#000",cen:i="#000",aire:a=0,estrellas:o=0,piso:r=-1}={}){let s={tinte:{value:new Ve(e)},hor:{value:new Ve(t)},cen:{value:new Ve(i)},aire:{value:a},estre:{value:o},piso:{value:r},t:{value:0},noche:{value:0},brillo:{value:1},rp:{value:400}},l=new Zn(n,128,80),c=new Pn,u=new ut(l,Pp(tn,s)),d=new ut(l,Pp(Jn,s));u.renderOrder=-1,d.renderOrder=50;for(let f of[u,d])f.frustumCulled=!1;return c.add(u,d),c.userData={u:s,frente:d,atras:u},c}var Ub=n=>n.map(([e,t])=>new qe(e,t));function Mr(n,{tono:e=1,tapa:t=null}={}){let i=new Pn,a=new kn({color:new Ve("#573119").multiplyScalar(e),roughness:.4,metalness:0}),o=new kn({color:"#d2a659",roughness:.26,metalness:1});a.onBeforeCompile=u=>{mi(u),u.uniforms.talla={value:1/n},u.vertexShader=`varying vec3 vO;uniform float talla;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position*talla;`),u.fragmentShader="varying vec3 vO;"+ri+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 {vec3 q=vO;float an=abs(atan(q.x,-q.z)),v=fb(vec2(an*2.6+q.y*3.,q.y*60.+length(q.xz)*34.))*.72+fb(vec2(an*9.,q.y*210.+length(q.xz)*120.))*.28;diffuseColor.rgb*=mix(.55,1.55,smoothstep(.22,.74,v));}`)};let r=Ub([[.47,-.8],[.535,-.782],[.553,-.8],[.556,-.838],[.598,-.852],[.618,-.878],[.606,-.912],[.63,-.93],[.688,-.958],[.712,-.992],[.712,-1.03],[.69,-1.045],[.3,-1.045]].map(([u,d])=>[u*n,d*n])),s=new ut(new cs(r,96),a),l=new ut(new ha(.553*n,.0135*n,12,120).rotateX(zs/2),o),c=new ut(new ha(.7*n,.009*n,10,120).rotateX(zs/2),o);if(l.position.y=-.806*n,c.position.y=-1.036*n,a.side=2,i.add(s,l,c),t){let u=new ut(new ls(.5*n,72).rotateX(-zs/2),new kn({color:t,roughness:1}));u.position.y=-.8*n,i.add(u)}return i.traverse(u=>u.frustumCulled=!1),i}function o0(n,{R:e,cy:t,capas:i,dibujo:a,pinta:o=1,gajos:r=180,aros:s=96}){let l=e*.985,c=new Float32Array(r+1),u=new Float32Array(r+1);for(let P=0;P<=r;P++){let _=P/r*va,C=l*.92,R=0;for(let I=0;I<9;I++)R=n.altura(C*bo(_),C*_o(_)),C=ff(Fs(1,l*l-(R-t)**2));c[P]=C,u[P]=R}let d=[],f=[],h=[],p=r+1,v=e*.02;for(let P=0;P<=s;P++)for(let _=0;_<=r;_++){let C=_/r*va,R=c[_]*(P/s),I=R*bo(C),U=R*_o(C),H=P===s?u[_]:n.altura(I,U),L=n.altura(I+v,U)-n.altura(I-v,U),F=n.altura(I,U+v)-n.altura(I,U-v),G=1/Ip(L,2*v,F);if(d.push(I,H,U),f.push(-L*G,2*v*G,-F*G),P<s&&_<r){let j=P*p+_;h.push(j,j+p,j+1,j+1,j+p,j+p+1)}}let g=new It;g.setAttribute("position",new Xe(new Float32Array(d),3)),g.setAttribute("normal",new Xe(new Float32Array(f),3)),g.setIndex(h);let m=n.malla;m.geometry.dispose(),m.geometry=g,m.receiveShadow=!0;let x=[],y=[],M=[],S=[],w=40;for(let P=0;P<=w;P++)for(let _=0;_<=r;_++){let C=_/r*va,R=Db(Fs(-1,a0(1,(u[_]-t)/l))),I=R+(-zs/2-R)*(P/w)**1.15,U=l*_o(I),H=t+l*bo(I);if(x.push(U*bo(C),H,U*_o(C)),y.push(u[_]-H),M.push(C,I),P<w&&_<r){let L=P*p+_;S.push(L,L+p,L+1,L+1,L+p,L+p+1)}}let b=new It;b.setAttribute("position",new Xe(new Float32Array(x),3)),b.setAttribute("hondo",new Xe(new Float32Array(y),1)),b.setAttribute("gajo",new Xe(new Float32Array(M),2)),b.setIndex(S);let T=a?new Ci(a):null;T&&(T.colorSpace=hn,T.minFilter=Kt,T.anisotropy=4);let D={sol:{value:new X},solC:{value:new Ve},cieloA:rn.cieloA,sueloA:rn.sueloA,R:{value:e},cy:{value:t},dib:{value:T},hay:{value:T?o:0}},N=new $t({uniforms:D,vertexShader:"attribute float hondo;attribute vec2 gajo;varying float vH;varying vec2 vG;varying vec3 vP;void main(){vH=hondo;vG=gajo;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float vH;varying vec2 vG;varying vec3 vP;uniform vec3 sol,solC,cieloA,sueloA;uniform float R,cy,hay;uniform sampler2D dib;${ri}
// Ruido que se repite cada n celdas: la tierra da la vuelta completa sin costura. w va de 0 a 1 alrededor de la esfera.
float rp(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,n),b=mod(i.x+1.,n);return mix(mix(hz(vec2(a,i.y)),hz(vec2(b,i.y)),f.x),mix(hz(vec2(a,i.y+1.)),hz(vec2(b,i.y+1.)),f.x),f.y);}
float fp(vec2 p,float n){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*rp(p,n);p=p*2.+vec2(0.,7.3);n*=2.;a*=.5;}return s;}
// Piedras sueltas de tama\xF1o, forma y tono distintos: (borde, tono, cu\xE1l, luz).
vec4 piedras(vec2 p,float n){vec2 i=floor(p);vec4 m=vec4(9.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=i+vec2(float(x),float(y)),k=vec2(mod(g.x,n),g.y),o=hz2(k),e=hz2(k+31.7),r=p-g-.25-.5*o;float A=e.x*6.28,s=sin(A),c=cos(A),t=.10+.34*e.y*e.y;vec2 q=vec2(c*r.x+s*r.y,(c*r.y-s*r.x)*(1.15+o.y*.9))/t;float an=atan(q.y,q.x),d=length(q)*(1.+.13*sin(an*2.+o.x*30.)+.09*sin(an*3.+o.y*50.)+.05*sin(an*5.+e.x*20.));if(d<m.x)m=vec4(d,o.x,e.y>.0?hz(k+77.1):0.,dot(r/t,vec2(-.45,.85)));}return m;}
void main(){vec3 n=normalize(vec3(vP.x,vP.y-cy,vP.z));float k=vH/R,w=vG.x/6.2831853,h=vP.y;vec3 alb=vec3(.1);
 {${i}}
 // Un poco de tierra h\xFAmeda y sombra justo debajo de la superficie.
 alb*=mix(.62,1.,smoothstep(0.,.05,k));
 // El dibujo ocupa la mitad del frente y se repite atr\xE1s.
 if(hay>0.){vec2 z=vec2(fract(w*2.+.5),1.-clamp(k/.62,0.,1.));vec4 b=textureGrad(dib,z,vec2(dFdx(w*2.+.5*0.),dFdx(z.y)),vec2(dFdy(w*2.),dFdy(z.y)));alb=mix(alb,b.rgb,b.a*hay*step(k,.62));}
 float l=max(dot(n,sol),0.)*.85+.10;vec3 c=alb/3.14159*(solC*l+mix(sueloA,cieloA,n.y*.5+.62)*.9);c*=mix(1.,.42,smoothstep(-.35,-.95,n.y));
 gl_FragColor=vec4(c,1.);}`}),E=new ut(b,N);return E.frustumCulled=!1,{suelo:m,cuerpo:E,u:D,orilla:P=>c[Math.round((P%va+va)%va/va*r)],sol(P){D.sol.value.copy(P.dir),D.solC.value.copy(P.sol.color).multiplyScalar(P.sol.intensity)}}}function wr({R:n,cy:e,n:t=260,colores:i,talla:a=.03,forma:o=0,piso:r=()=>0}){let s=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t*3),u=new Float32Array(t*2),d=new It,f=new Ve,h=n*.95;for(let x=0;x<t;x++)f.set(i[x%i.length]),c.set([f.r,f.g,f.b],x*3),u[x*2]=Yi(),u[x*2+1]=0,s[x*3+1]=e;d.setAttribute("position",new Xe(s,3).setUsage(Wc)),d.setAttribute("color",new Xe(c,3)),d.setAttribute("dato",new Xe(u,2).setUsage(Wc));let p={px:{value:1},t:{value:0},luz:{value:new Ve(1,1,1)}},v=new $t({uniforms:p,transparent:!0,depthWrite:!1,...o&&Os,vertexShader:"attribute vec3 color;attribute vec2 dato;uniform float px,t;varying vec3 vC;varying vec2 vD;void main(){vC=color;vD=dato;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(.65+.7*dato.x)*step(.004,dato.y);}",fragmentShader:o?"varying vec3 vC;varying vec2 vD;uniform float t;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float b=exp(-r*5.)*1.5+exp(-r*26.)*4.;gl_FragColor=vec4(vC*b*vD.y*(.6+.4*sin(t*(2.+vD.x*2.)+vD.x*40.)),1.);}":"varying vec3 vC;varying vec2 vD;uniform float t;uniform vec3 luz;void main(){vec2 q=gl_PointCoord*2.-1.;float a=vD.x*40.+t*(.5+vD.x)*(vD.x>.5?1.:-1.);q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;q.y/=.35+.6*abs(sin(t*(.8+vD.x)+vD.x*20.));q.x*=1.25+.55*q.y;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(vC*luz*(.75+.45*q.y),vD.y*smoothstep(1.,.75,r));}"}),g=new lr(d,v);g.frustumCulled=!1,g.visible=!1,g.renderOrder=20;let m=0;return{o:g,u:p,agita(x=1){m=11,g.visible=!0;for(let y=0;y<t;y++){if(u[y*2+1]<.05){let S=Yi()*va,w=h*.86*ff(Yi());s[y*3]=w*bo(S),s[y*3+2]=w*_o(S),s[y*3+1]=r(s[y*3],s[y*3+2])+n*.02,u[y*2+1]=.02}let M=n*x*(.35+Yi()*.9);l[y*3]+=(Yi()-.5)*M*.9,l[y*3+1]+=M,l[y*3+2]+=(Yi()-.5)*M*.9}},mueve(x,y){if(!m)return!1;m=Fs(0,m-x),p.t.value=y;let M=a0(1,m/2.5),S=Nb(-x*1.1),w=n*.085;for(let b=0;b<t;b++){let T=b*3,D=s[T],N=s[T+1],E=s[T+2],P=u[b*2];l[T]=l[T]*S+(-E*.55+bo(y*1.3+P*40)*n*.1)*x,l[T+2]=l[T+2]*S+(D*.55+_o(y*1.1+P*60)*n*.1)*x,l[T+1]=l[T+1]*S-w*(1.2+P)*x*1.6;let _=D+l[T]*x,C=N+l[T+1]*x,R=E+l[T+2]*x,I=Ip(_,C-e,R);if(I>h){let L=h/I;_*=L,R*=L,C=e+(C-e)*L;let F=_/h,G=(C-e)/h,j=R/h,J=l[T]*F+l[T+1]*G+l[T+2]*j;J>0&&(l[T]-=1.4*J*F,l[T+1]-=1.4*J*G,l[T+2]-=1.4*J*j)}let U=r(_,R)+n*.008,H=a0(1,u[b*2+1]+x*3);C<U&&(C=U,l[T]*=.1,l[T+2]*=.1,l[T+1]=Fs(0,l[T+1]),H=Fs(0,u[b*2+1]-x*.25)),s[T]=_,s[T+1]=C,s[T+2]=R,u[b*2+1]=a0(H,M)}return d.attributes.position.needsUpdate=d.attributes.dato.needsUpdate=!0,m||(g.visible=!1,l.fill(0)),!0}}}function r0({R:n,n:e=60,piso:t,color:i="#ffe08a",r:a=.8,alto:o=.34}){let r=new Float32Array(e*3),s=new Float32Array(e),l=new It;for(let f=0;f<e;f++){let h=Yi()*va,p=n*a*ff(Yi()),v=p*bo(h),g=p*_o(h);r.set([v,t(v,g)+n*(.02+o*Yi()**2),g],f*3),s[f]=Yi()}l.setAttribute("position",new Xe(r,3)),l.setAttribute("dato",new Xe(s,1));let c={t:{value:0},noche:{value:0},px:{value:1},R:{value:n},c:{value:new Ve(i)}},u=new $t({uniforms:c,transparent:!0,depthWrite:!1,...Os,vertexShader:"attribute float dato;uniform float t,px,R,noche;varying float vB;void main(){vec3 q=position+vec3(sin(t*.31+dato*40.),sin(t*.43+dato*70.)*.5,cos(t*.27+dato*90.))*R*.05;vB=noche*pow(max(0.,sin(t*(.55+dato*.5)+dato*50.)),2.);vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=px*step(.01,vB);}",fragmentShader:"varying float vB;uniform vec3 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(c*vB*(exp(-r*7.)*.9+exp(-r*60.)*7.),1.);}"}),d=new lr(l,u);return d.frustumCulled=!1,d.renderOrder=21,{o:d,u:c}}function s0(n){for(let e of n.sale){let[t,i,a,o]=e.tramo;e.tramo=[i*.985,i,o*.985,o];for(let r of e.mallas)for(let s of[r.material,r.customDepthMaterial])s?.uniforms.tramo.value.set(...e.tramo)}return n}var zb=new Ve("#e2e4f0"),uf=new Ve("#8f98b8");function l0(n,e,t){if(e<.01)return;n.sol.color.lerp(zb,.7*e),n.sol.intensity*=1+(t-1)*e;let i=rn.cieloA.value,a=(i.r+i.g+i.b)/3;i.r+=(uf.r*a*3.1-i.r)*.65*e,i.g+=(uf.g*a*3.1-i.g)*.65*e,i.b+=(uf.b*a*3.1-i.b)*.65*e,i.multiplyScalar(1+(t-1)*e)}var{sin:Rt,cos:c0,abs:Lp,PI:Ui,min:Ar,max:Oa,atan2:Bs,sqrt:pf,acos:Dp,exp:yo,hypot:u0}=Math,Np=Ui*2,So=ji.clamp,Ba=ji.lerp,ka=ji.smoothstep,An=(n=0,e=0,t=0)=>new X(n,e,t);var d0=new Map,zp=new Map;globalThis.MESO_PAQUETE=(n,e)=>{d0.set(n,e),zp.get(n)?.(e)};function Fb(n){return d0.has(n)?Promise.resolve(d0.get(n)):new Promise((e,t)=>{zp.set(n,e);let i=document.createElement("script");i.src=n.endsWith("~")?(globalThis.MESO_LIGEROS||"ligeros/")+n.slice(0,-1)+".js":(globalThis.MESO_RAIZ||"modelos/")+n+".js",i.onerror=()=>t(new Error("No se pudo cargar "+n)),document.head.append(i)})}var Fp=async n=>{try{return new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+n)).arrayBuffer())}catch{return Uint8Array.from(atob(n),e=>e.charCodeAt(0))}};async function df(n,e,t){let i=new Blob([await Fp(n)],{type:"image/webp"}),a=await createImageBitmap(i,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=new vn(a);return o.flipY=!1,o.colorSpace=e?hn:Ii,o.anisotropy=t,o.needsUpdate=!0,o}var Ni;function Up(){if(Ni)return Ni;let n=256,e=20,t=new Uint8Array(n*n*4),i=99,a=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=Array.from({length:e*e},()=>[.15+.7*a(),.15+.7*a()]),r=l=>(l+e)%e,s=new Float32Array(n*n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){let u=c/n*e,d=l/n*e,f=u|0,h=d|0,p=9,v=9;for(let g=h-1;g<=h+1;g++)for(let m=f-1;m<=f+1;m++){let[x,y]=o[r(m)+r(g)*e],M=(m+x-u)**2+(g+y-d)**2;M<p?(v=p,p=M):M<v&&(v=M)}s[l*n+c]=Ar(1,(pf(v)-pf(p))*2.6)*.8+(1-p)*.25+a()*.05}for(let l=0;l<n;l++)for(let c=0;c<n;c++){let u=(f,h)=>s[(l+h+n)%n*n+(c+f+n)%n],d=(l*n+c)*4;t[d]=128+So((u(-1,0)-u(1,0))*95,-127,127),t[d+1]=128+So((u(0,-1)-u(0,1))*95,-127,127),t[d+2]=s[l*n+c]*230,t[d+3]=255}return Ni=new Bn(t,n,n),Ni.wrapS=Ni.wrapT=On,Ni.magFilter=Zt,Ni.minFilter=Kt,Ni.generateMipmaps=!0,Ni.anisotropy=4,Ni.needsUpdate=!0,Ni}var hf=new Map;function Ob(n,e){let t=n+e;if(hf.has(t))return hf.get(t);let i=new ur({color:"#fff",roughness:.12,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.25});return i.onBeforeCompile=a=>{mi(a),a.uniforms.iris={value:new Ve(n)},a.uniforms.ran={value:e==="ranura"?1:0},a.vertexShader=`varying vec3 vO;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),a.fragmentShader=`varying vec3 vO;uniform vec3 iris;uniform float ran;
float hh(float n){return fract(sin(n*91.7)*4375.5);}
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec3 o=normalize(vO);vec2 q=o.yz;float r=length(q),a=atan(q.y,q.x),k=a*38.;
  float fib=mix(hh(floor(k)),hh(floor(k)+1.),smoothstep(0.,1.,fract(k)));
  vec2 pq=mix(q*vec2(1.),q*vec2(3.1,.82),ran);float pup=1.-smoothstep(mix(.40,.27,ran),mix(.44,.31,ran),length(pq));
  vec3 ir=iris*(.20+.42*fib*smoothstep(.2,.45,r)+.34*smoothstep(.82,.36,r));
  ir=mix(ir,iris*vec3(1.35,1.15,.7),exp(-pow((r-mix(.50,.36,ran))/.07,2.))*.38);
  vec3 c=mix(ir,vec3(.030,.020,.015)*(.6+.6*fib),smoothstep(.70,.84,r));
  c*=1.-.72*smoothstep(.10,.72,o.z);
  c*=1.-.8*exp(-pow((r-.84)/.06,2.));
  c=mix(c,vec3(.004),o.x>0.?pup:0.);diffuseColor.rgb=c;`)},hf.set(t,i),i}var Op=new kn({vertexColors:!0,roughness:.4});Op.onBeforeCompile=n=>{mi(n),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.66,.33,smoothstep(.02,.35,dot(vColor.rgb,vec3(.33))));")};var Bp=new kn({vertexColors:!0,roughness:.92});Bp.onBeforeCompile=n=>{mi(n),n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor*=.12;material.specularF90=.06;`)};var f0=new Map,Bb=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());function kb(n,e,t,i,a){let o=new i(t),r=t/a,s=i.BYTES_PER_ELEMENT;for(let l=0;l<a;l++){let c=e+l*r*s,u=0;for(let d=0;d<r;d++){let f=n[c+d];for(let h=1;h<s;h++)f|=n[c+h*r+d]<<8*h;u=u+f|0,o[d*a+l]=u}}return o}async function Vb(n,e){let t=await Fb(n),i=await Fp(t.bin),a=t.z?await Bb(i):i,o=new DataView(a.buffer),r=o.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(a.subarray(4,4+r))),l=4+r,c={uint16:Uint16Array,int8:Int8Array,uint8:Uint8Array,uint32:Uint32Array},u=w=>{let[b,T,D,N]=s.buf[w];return t.z?kb(a,l+b,T,c[D],N):new c[D](a.buffer.slice(l+b,l+b+T*c[D].BYTES_PER_ELEMENT))},d=w=>{let b=u(w),T=b.length/4,D=new Float32Array(T*3);for(let N=0;N<T;N++)for(let E=0;E<3;E++)D[N*3+E]=b[N*4+E]/65535*s.esc+s.min[E];return new Xe(D,3)},f=new It;f.setAttribute("position",d("pos")),f.setAttribute("normal",new Xe(u("nor"),4,!0)),f.setAttribute("uv",new Xe(u("uv"),2,!0)),f.setAttribute("skinIndex",new Xe(u("hue"),4)),f.setAttribute("skinWeight",new Xe(u("pes"),4,!0)),f.setIndex(new Xe(u("idx"),1));let h=new It,p=u("xhue"),v=new Uint8Array(p.length);for(let w=0;w<v.length;w+=4)v[w]=255,p[w+1]=p[w+2]=p[w+3]=0;let g=u("xcol"),m=new Float32Array(g.length/4*3);for(let w=0;w<m.length/3;w++)for(let b=0;b<3;b++)m[w*3+b]=(g[w*4+b]/255)**2.2;h.setAttribute("position",d("xpos")),h.setAttribute("normal",new Xe(u("xnor"),4,!0)),h.setAttribute("color",new Xe(m,3)),h.setAttribute("skinIndex",new Xe(p,4)),h.setAttribute("skinWeight",new Xe(v,4,!0)),h.setIndex(new Xe(u("xidx"),1));let[x,y,M]=await Promise.all([df(t.color,!0,e),df(t.normal,!1,e),df(t.orm,!1,4)]),S=[];{let w=f.attributes.position.array,b=f.attributes.skinIndex.array,T=s.huesos.length,D=Array.from({length:T},()=>[]),N=s.huesos.map((R,I)=>s.huesos.findIndex((U,H)=>U[1]===I&&U[0]!=="mandibula")),E=An(),P=An(),_=An(),C=new ms;for(let R=0;R<w.length/3;R+=n.endsWith("~")?1:5){let I=b[R*4],U=N[I];U<0||(E.set(...s.huesos[I][2]),P.set(...s.huesos[U][2]),_.set(w[R*3],w[R*3+1],w[R*3+2]),(s.huesos[I][0][0]==="p"||s.huesos[I][0][0]==="l")&&(_.y*=.8),C.set(E,P).closestPointToPoint(_,!0,E),D[I].push(E.distanceTo(_)))}s.huesos.forEach(([R],I)=>{let U=N[I];if(R==="cabeza"){S.push({k:I,h:-1,r:s.cabeza.e*.24,nm:R});return}U<0||D[I].length<8||(D[I].sort((H,L)=>H-L),S.push({k:I,h:U,r:D[I][D[I].length*.6|0],nm:R}))})}return{D:s,g:f,x:h,map:x,normalMap:y,orm:M,tramos:S}}async function mf(n,{aniso:e=8}={}){let t=f0.get(n);t||f0.set(n,t={usos:0,p:Vb(n,e)}),t.usos++;let i=await t.p.catch(Z=>{throw f0.delete(n),Z}),{D:a,g:o,x:r,map:s,normalMap:l,orm:c}=i,u=a.talla,d=new Pn,f=new Pn;f.rotation.x=-Ui/2,d.add(f);let h=a.huesos.map(([Z])=>{let Ge=new sr;return Ge.name=Z,Ge}),p={},v={};a.huesos.forEach(([Z,Ge,De],Ae)=>{p[Z]=h[Ae],v[Z]=An(...De),Ge<0?(h[Ae].position.set(...De),f.add(h[Ae])):(h[Ae].position.set(De[0]-a.huesos[Ge][2][0],De[1]-a.huesos[Ge][2][1],De[2]-a.huesos[Ge][2][2]),h[Ge].add(h[Ae]))}),d.updateMatrixWorld(!0);let g=new as(h),m=new kn({map:s,normalMap:l,aoMap:c,roughnessMap:c,roughness:1,metalness:0,aoMapIntensity:1.15,normalScale:new qe(1.25,1.25)}),x=v.lomo2||v.lomo1||v.pelvis,y={resp:{value:0},voz:{value:0},temblor:{value:An()},toque:{value:new st(0,0,0,0)}};m.onBeforeCompile=Z=>{mi(Z),Object.assign(Z.uniforms,y,{fina:{value:Up()},humedad:Hn.humedad,pecho:{value:x},garganta:{value:v.cuello2||v.cabeza},E:{value:u}}),Z.vertexShader=`uniform float resp,voz,E;uniform vec3 pecho,garganta,temblor;uniform vec4 toque;varying float vAlto;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  {vec3 a=(position-pecho-vec3(.0,0.,-.35*E))/(vec3(1.15,.95,.95)*E);float w=exp(-dot(a,a));
  transformed+=objectNormal*w*resp*.030*E;transformed+=temblor*w;
  vec3 b=(position-garganta+vec3(-.1,0.,.25)*E)/(vec3(.6,.5,.5)*E);transformed+=objectNormal*exp(-dot(b,b))*voz*.032*E;
  vec3 c=(position-toque.xyz)/(.34*E);float h=dot(c,c);transformed-=objectNormal*(exp(-h)-.35*exp(-h*.35))*toque.w*.05*E;
  vAlto=objectNormal.z;}`),Z.fragmentShader=`uniform sampler2D fina;uniform float humedad;varying float vAlto;
`+Z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec3 fn=texture2D(fina,vMapUv*31.).xyz;vec3 fn2=texture2D(fina,vMapUv*vec2(73.,67.)+.37).xyz;
  float bocaM=texture2D(aoMap,vMapUv).b;
  float cerca=1.-smoothstep(.0008,.0045,max(length(dFdx(vMapUv)),length(dFdy(vMapUv))));
  cerca*=1.-.9*bocaM;diffuseColor.rgb*=mix(1.,.62+.62*fn.z*(.6+.4*fn2.z),cerca*.75);
  float moja=humedad*(.45+.55*smoothstep(-.5,.6,vAlto));
  diffuseColor.rgb*=1.-.38*moja;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor=clamp(mix(roughnessFactor*1.02+.05,.23+.25*fn.z,moja*.85),.08,1.);`).replace("#include <normal_fragment_maps>",`
  vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;mapN.xy*=normalScale;
  mapN.xy+=((fn.xy-.502)*1.15+(fn2.xy-.502)*.7)*cerca;normal=normalize(tbn*normalize(mapN));`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
  // A la sombra, el cielo ti\xF1e de azul; el ojo lo compensa y la piel conserva su color.
  iblIrradiance=mix(vec3(dot(iblIrradiance,vec3(.34,.42,.24))),iblIrradiance,.42);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  // luz que atraviesa la piel en el borde de la sombra
  reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.16,.045,.02)*pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),2.)*.5;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
  reflectedLight.indirectSpecular*=1.-.95*bocaM;reflectedLight.directSpecular*=1.-.86*bocaM;reflectedLight.indirectDiffuse+=diffuseColor.rgb*bocaM*vec3(.20,.10,.09);`)};let M=new io(o,m);f.add(M),M.bind(g),M.frustumCulled=!1,M.castShadow=M.receiveShadow=!0;let S=new io(r,a.extra.plumas?Bp:Op);f.add(S),S.bind(g),S.frustumCulled=!1,S.castShadow=!0;let w=null,b=a.extra.plumas;if(b){if(!i.gp){let V=o.attributes.position.count,z=new Float32Array(V),K=o.attributes.skinIndex.array,ae=o.attributes.skinWeight.array,ve=a.huesos.map(([se])=>(b.pelonas||[]).some(Ce=>se.startsWith(Ce))?0:se==="cabeza"?.34:se==="mandibula"?.12:/^cuello/.test(se)?1.12:/^(musloI|musloD|brazo|antebrazo)/.test(se)?.72:/^cola/.test(se)?.86:1);for(let se=0;se<V;se++){let Ce=0;for(let q=0;q<4;q++)Ce+=ae[se*4+q]/255*ve[K[se*4+q]];z[se]=Ce}let ye=o.attributes.position.array,Te=a.ojo.p[0];for(let se=0;se<V;se++)ye[se*3]>Te-.02*u&&(z[se]*=Oa(0,1-(ye[se*3]-Te+.02*u)/(a.cabeza.e*.22)));let ue=new fr;ue.index=o.index;for(let se in o.attributes)ue.setAttribute(se,o.attributes[se]);ue.setAttribute("aPlu",new Xe(z,1)),i.gp=ue}let Z=new fr;Z.index=i.gp.index;for(let V in i.gp.attributes)Z.setAttribute(V,i.gp.attributes[V]);Z.instanceCount=8;let Ge=new kn({map:s,roughness:.92,metalness:0}),De={capas:{value:8},largoP:{value:b.largo},densa:{value:b.densa||1/(b.largo*.12+.0018)},puntaP:{value:new Ve(b.punta||"#fff")}};Ge.onBeforeCompile=V=>{mi(V),Object.assign(V.uniforms,y,De,{pecho:{value:x},E:{value:u}}),V.vertexShader=`uniform float capas,largoP,resp,E;uniform vec3 pecho,temblor;attribute float aPlu;varying float vCapa,vPlu;varying vec3 vRep;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vCapa=(float(gl_InstanceID)+1.)/capas;vPlu=aPlu;vRep=position;
   {vec3 a=(position-pecho-vec3(.0,0.,-.35*E))/(vec3(1.15,.95,.95)*E);float w=exp(-dot(a,a));transformed+=objectNormal*w*resp*.030*E+temblor*w;
   vec3 at=vec3(-1.,0.,-.22)-objectNormal*dot(objectNormal,vec3(-1.,0.,-.22));transformed+=(objectNormal*(.62-.22*vCapa)+at*vCapa*1.15)*largoP*aPlu*vCapa;}`),V.fragmentShader=`uniform float densa;uniform vec3 puntaP;varying float vCapa,vPlu;varying vec3 vRep;float hP(vec3 p){p=fract(p*.3183+vec3(.11,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
`+V.fragmentShader.replace("#include <map_fragment>",`
   if(vPlu<.04)discard;vec3 qP=vRep*densa;qP.x*=.24;qP.y+=sin(vRep.x*densa*.11)*.35;vec3 cP=floor(qP),fP=fract(qP)-.5;float hh=hP(cP);
   if(vCapa>.28+.80*hh||length(fP.yz)>.66*(1.-vCapa*.62))discard;
   #include <map_fragment>
   diffuseColor.rgb*=mix(.46,1.18,vCapa)*(.80+.36*hP(cP+7.3));diffuseColor.rgb=mix(diffuseColor.rgb,puntaP,.16*vCapa);`)};let Ae=new io(Z,Ge);f.add(Ae),Ae.bind(g),Ae.frustumCulled=!1,Ae.receiveShadow=!0,w={o:Ae,U:De,gp:Z,mp:Ge}}let T=Z=>{!w||w.n===Z||(w.n=Z,w.o.visible=Z>0,w.gp.instanceCount=Oa(1,Z),w.U.capas.value=Oa(1,Z))};T(n.endsWith("~")?6:16);let D=[],{ojo:N}=a,E=new kn({color:new Ve().fromArray(N.parpado),roughness:.62});E.onBeforeCompile=Z=>{mi(Z),Z.uniforms.fina={value:Up()},Z.fragmentShader=`uniform sampler2D fina;
`+Z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 fp=texture2D(fina,vUv*vec2(1.7,.9)).xyz;diffuseColor.rgb*=.45+.9*fp.z;`)},E.defines={USE_UV:""};let P=new Zn(1,40,28),_=new Zn(1.075,40,14,0,Ui,0,Ui);for(let Z of[1,-1]){let Ge=new Pn;Ge.position.set(N.p[0],N.p[1]*Z,N.p[2]).sub(v.cabeza),Ge.scale.setScalar(N.r*1.02);let De=An(N.mira[0],N.mira[1]*Z,N.mira[2]).normalize(),Ae=new In().setFromUnitVectors(An(1,0,0),De);Ge.quaternion.copy(Ae);let V=new ut(P,Ob(N.iris,N.pupila)),z=new ut(_,E),K=new ut(_,E);z.castShadow=K.castShadow=!0,Ge.add(V,z,K),p.cabeza.add(Ge),D.push({o:Ge,globo:V,sup:z,inf:K,s:Z})}let C=(Z,Ge)=>{Z.quaternion.setFromAxisAngle(An(0,1,0),Ge)};for(let Z of D)Z.sup.geometry=Z.sup.geometry;let R=(Z,Ge)=>({h:v[Z],k:v[Ge]}),I=[],U=(Z,Ge,De)=>{let[Ae,V,z,K]=Z.map(Ce=>Ce+Ge),ae=[v[Ae],v[V],v[z],v[K]],ve=De?a.huesos[a.huesos.findIndex(Ce=>Ce[0]===Ae)][1]:0,ye=u0(ae[1].x-ae[0].x,ae[1].z-ae[0].z),Te=u0(ae[2].x-ae[1].x,ae[2].z-ae[1].z),ue=(Ce,q)=>Bs(q.x-Ce.x,-(q.z-Ce.z)),se=(ae[1].x-ae[0].x)*(ae[2].z-ae[0].z)-(ae[1].z-ae[0].z)*(ae[2].x-ae[0].x);return{b:[p[Ae],p[V],p[z],p[K]],q:ae,l1:ye,l2:Te,t:[ue(ae[0],ae[1]),ue(ae[1],ae[2]),ue(ae[2],ae[3])],dobla:se<0?1:-1,padre:h[ve],delante:De,izq:Ge==="I",meta:An().subVectors(ae[3],ae[2]),lat:Bs(ae[2].y-ae[0].y,-(ae[2].z-ae[0].z))}},H=["muslo","tibia","meta","dedos"],L=["humero","antebrazo","mano","dedosm"];for(let Z of["I","D"])I.push(U(H,Z,!1));if(a.cuad)for(let Z of["I","D"])I.push(U(L,Z,!0));let F=v.cadera||v.musloI,G=v.musloI.z,j=a.extra.paso||(a.cuad?.4:.46)*G*(a.cuad?1:1.12),J=a.cuad?.68:.62,W=new rt,ee=new rt,ie=An(),_e=new In,le=new In,re=An(1,0,0),pe=An(0,1,0),Se=An(0,0,1),Me=new di,Ee=I.map(()=>({pos:An(),peso:0,antes:0,golpe:!1}));function be(Z){W.identity();for(let Ge=Z;Ge&&Ge!==f;Ge=Ge.parent)Ge.updateMatrix(),W.premultiply(Ge.matrix);return W}function Fe(Z,Ge,De,Ae,V){let z=(De+(Z.izq?0:.5)+(Z.delante?a.extra.desfase??.23:0))%1,K=z<J,ae=K?z/J:(z-J)/(1-J),ve=ae*ae*(3-2*ae),ye=(K?Ba(.5,-.5,ae):Ba(-.5,.5,ve))*j,ue=(K?0:Rt(Ui*Ar(1,ae*1.02))**1.2)*G*(a.cuad?.105:.17)*Ae,se=K?ka(ae,.55,1):1-ka(ae,.35,1),Ce=(Z.delante?.35:a.cuad?.42:.62)*Ae,q=se*Ce+(K?-(.5-ae)*.12*Ae:Rt(Ui*Ar(1,ae*1.5))*.3*Ae-ka(ae,.6,1)*.06*Ae),ge=Z.q[3],he=ge.z,Ne=ge.x+ye*Ae+(1-Ae)*(Z.izq?.05:-.05)*G*.6,Re=ge.y*(1-.1*Ae),Ue=he+ue,Qe=c0(q),dt=Rt(q),Pe=Z.meta.x*Qe+Z.meta.z*dt,ot=-Z.meta.x*dt+Z.meta.z*Qe;ie.set(Ne-Pe,Re-Z.meta.y,Ue-ot);let vt=be(Z.b[0].parent),ke=Bs(-vt.elements[2],vt.elements[0]);ee.copy(vt).invert(),ie.applyMatrix4(ee).sub(Z.b[0].position);let Ct=Bs(ie.y,-ie.z)-Z.lat,ct=u0(ie.y,ie.z),yt=So(u0(ie.x,ct),Lp(Z.l1-Z.l2)*1.02,(Z.l1+Z.l2)*.9985),Ma=Bs(ie.x,ct),Or=Dp(So((Z.l1**2+yt*yt-Z.l2**2)/(2*Z.l1*yt),-1,1)),D0=Dp(So((Z.l2**2+yt*yt-Z.l1**2)/(2*Z.l2*yt),-1,1)),Qs=Ma+Z.dobla*Or,el=Ma-Z.dobla*D0,Bi=-(Qs-Z.t[0]),Uo=-(el-Z.t[1]),Br=q-ke,tl=(K?0:Rt(Ui*ae)*.62*Ae)-ke;Z.b[0].quaternion.setFromAxisAngle(re,Ct).multiply(le.setFromAxisAngle(pe,Bi)),Z.b[1].quaternion.setFromAxisAngle(pe,Uo-Bi),Z.b[2].quaternion.setFromAxisAngle(re,-Ct*.8).multiply(le.setFromAxisAngle(pe,Br-Uo)),Z.b[3].quaternion.setFromAxisAngle(pe,tl*1-Br);let _i=Ee[Ge];_i.pos.set(Ne,Re,0),_i.peso=K?ka(ae,0,.1)*(1-ka(ae,.88,1)):0,Ae<.5&&(_i.peso=1),_i.golpe=Ae>.3&&_i.antes>J&&K,_i.antes=z}let Je=i.tramos.map(({k:Z,h:Ge,r:De,nm:Ae})=>Ge<0?{a:h[Z],b:null,punta:An(a.cabeza.e*.75,0,a.cabeza.e*.1),r:De,nm:Ae}:{a:h[Z],b:h[Ge],r:De,nm:Ae}),ft=a.huesos.filter(Z=>/^cola/.test(Z[0])).map(Z=>p[Z[0]]),gt=[...a.huesos.filter(Z=>/^cuello/.test(Z[0])).map(Z=>p[Z[0]]),p.cabeza],Xt=Z=>Array.from({length:Z},()=>({y:0,p:0,vy:0,vp:0})),Pt=Xt(ft.length),on=Xt(gt.length),Ye={t:0,giro:0,mira:null,mx:0,my:0,parp:0,sigue:2,abre:0,azote:0,ta:0,jig:0,vj:0,golpes:[]},Cn=a.extra.cuello0||0;function $(Z,Ge,De,Ae,V){for(let z=0;z<Z.length;z++){let K=Z[z],ae=Z[z-1],[ve,ye]=V(z),Te=De*(1-.45*z/Z.length);K.vy+=((ve-K.y)*Te+(ae?(ae.y-K.y)*Te*.35:0)-K.vy*Ae)*Ge,K.vp+=((ye-K.p)*Te+(ae?(ae.p-K.p)*Te*.25:0)-K.vp*Ae)*Ge,K.y+=K.vy*Ge,K.p+=K.vp*Ge}}let jt=1/pf(u);function Ft(Z,{fase:Ge=0,mov:De=1,ruge:Ae=0,come:V=0,giro:z=0,masca:K=0}={}){let ae=Ar(Z,.05);Ye.t+=ae,Ye.giro=Ba(Ye.giro,z,1-yo(-ae*3));let ve=Ye.giro,ye=Ye.t,Te=Ge*Np,ue=(a.cuad?.035:.055)*De,se=c0(Te*2+(a.cuad?.4:.9)),Ce=p.pelvis;Ce.position.copy(v.pelvis),Ce.position.z+=(se*.014-.018)*G*De+Rt(ye*1.3)*.0035*G-(V?.05*G*V:0),Ce.position.y+=Rt(Te+.4)*(a.cuad?.018:.028)*G*De,Me.set(Rt(Te+.35)*ue*.55,Rt(Te*2+.4)*.012*De+Ae*(a.extra.alza??.05)*-1+V*.13,Rt(Te-.6)*ue*.9-(Ye.azote?Rt(Ye.ta*Np)*.1*Ye.azote:0),"ZYX"),Ce.quaternion.setFromEuler(Me);let q=[p.lomo1,p.lomo2].filter(Boolean);for(let ct of q)Me.set(-Rt(Te+.35)*ue*.45,-Rt(Te*2+.4)*.008*De-Ae*.03+V*.09,-Rt(Te-.6)*ue*.95+ve*.14,"ZYX"),ct.quaternion.setFromEuler(Me);let ge=Ye.mira,he=Rt(ye*.37)*.22+Rt(ye*.83+1)*.1,Ne=Rt(ye*.53+2)*.06;ge&&(he=So(ge.x,-1.05,1.05),Ne=So(ge.y,-.5,.6)),Ye.mx=Ba(Ye.mx,he,1-yo(-ae*2.6)),Ye.my=Ba(Ye.my,Ne,1-yo(-ae*2.6));let Re=gt.length;$(on,ae,95*jt,13*jt,ct=>{let yt=ct===Re-1?.36:.64/(Re-1);return[Ye.mx*yt+ve*.55*yt+Rt(Te-.5-ct*.35)*.016*De+Ae*Rt(ye*17+ct)*.01,-Ye.my*yt-Ae*(a.extra.levanta??.3)*(ct===Re-1?-.35:1)/(Re-1)*1.3+V*(a.extra.baja??1)/Re+c0(Te*2-.8-ct*.5)*.013*De+Rt(ye*1.15-ct*.4)*.006]}),gt.forEach((ct,yt)=>{Me.set(yt===Re-1?Rt(ye*.61)*.05+Ye.mx*.1+Ae*Rt(ye*21)*.03:0,on[yt].p,on[yt].y,"ZYX"),ct.quaternion.setFromEuler(Me)});let Ue=ft.length,Qe=a.extra.cola??1;Ye.azote&&(Ye.ta+=ae/1.25,Ye.ta>=1&&(Ye.ta=0,Ye.azote=0));let dt=Ye.ta,Pe=Ye.azote?(dt<.34?-.85*ka(dt,0,.34):dt<.56?Ba(-.85,1.55,ka(dt,.34,.56)):1.55*(1-ka(dt,.6,1)))*Ye.azote*.52:0;$(Pt,ae,Ye.azote?150*jt:46*jt,Ye.azote?10*jt:6.2*jt,ct=>{let yt=(ct+1)/Ue;return[(Rt(Te-.9-ct*.52)*(.028+.05*yt)*De+Rt(ye*.72-ct*.42)*(.012+.035*yt)+Ae*Rt(ye*3.1-ct*.5)*.04)*Qe-ve*.62/Ue+Pe*2.6/Ue*(1.25-yt*.5),(c0(Te*2-1.2-ct*.5)*.012*De+Rt(ye*.55-ct*.35)*.012+Ae*.022)*Qe]}),ft.forEach((ct,yt)=>{Me.set(0,Pt[yt].p,Pt[yt].y,"ZYX"),ct.quaternion.setFromEuler(Me)});let ot=a.extra.jadeo??.1,vt=Ae>.02?Ba(a.abertura*ot,a.abertura*(a.extra.ruge??1.75),Ar(1,Ae*1.15)):a.abertura*(ot+.05*Rt(ye*1.9))+(V||K?Oa(0,Rt(ye*7))*a.abertura*.7*Oa(V,K):0);if(Ye.abre=Ba(Ye.abre,vt,1-yo(-ae*9)),p.mandibula.quaternion.setFromAxisAngle(pe,Ye.abre-a.abertura),y.resp.value=(.5+.5*Rt(ye*(1.25+De*.55)*jt*1.15))*(1+De*.35)+Ae*.9,y.voz.value=Ae*(.6+.4*Rt(ye*41))+Oa(0,Rt(ye*.9)-.93)*4,!a.cuad&&p.humeroI)for(let[ct,yt]of[["I",1],["D",-1]]){let Ma=Rt(Te+(yt>0?Ui:0))*.1*De+Rt(ye*.9+yt)*.05;p["humero"+ct].quaternion.setFromEuler(Me.set(-yt*.05-yt*Ae*.12,.1+Ma-Ae*.25,0,"ZYX")),p["antebrazo"+ct].quaternion.setFromAxisAngle(pe,-.12-Ma*.6-Ae*.35),p["mano"+ct].quaternion.setFromAxisAngle(pe,.18*Rt(ye*1.7+yt*2)*(.4+Ae))}Ye.golpes.length=0,I.forEach((ct,yt)=>{Fe(ct,yt,Ge,De,0),Ee[yt].golpe&&(Ye.golpes.push(Ee[yt].pos),Ye.vj-=.9)}),Ye.vj+=(-Ye.jig*210*jt-Ye.vj*9)*ae,Ye.jig+=Ye.vj*ae,y.temblor.value.set(0,0,Ye.jig*.55*u),y.toque.value.w*=yo(-ae*3.2),ye>Ye.sigue&&(Ye.sigue=ye+1.8+(Rt(ye*91.7)*.5+.5)**2*5,Ye.parp=1),Ye.parp=Oa(0,Ye.parp-ae*5.2);let ke=Rt(Ui*Ar(1,Ye.parp)),Ct=((ye*.7|0)*37%7-3)*.035+Ye.mx*.12;for(let ct of D){let yt=Oa(ke,Ae*.3);C(ct.sup,-Ui/2+0),ct.sup.rotation.set(0,-(.13-.39*yt),0),ct.inf.rotation.set(Ui,-(.42-.32*yt),0),ct.globo.rotation.set(0,Ne*.12,Ct*ct.s*0+Ct)}}function Ut(Z,Ge=1){ie.copy(Z),f.worldToLocal(ie),y.toque.value.set(ie.x,ie.y,ie.z,Ge);let De=ie.y>=0?-1:1;ie.x<v.pelvis.x-.3*u?Pt.forEach((Ae,V)=>{let z=Lp(ft[V].getWorldPosition(An()).distanceTo(Z));Ae.vy+=De*3.2*Ge*yo(-z*.5),Ae.vp+=1.1*Ge*yo(-z*.5)}):ie.x>v.cuello1.x&&on.forEach(Ae=>{Ae.vy+=De*1.6*Ge,Ae.vp-=.8*Ge}),Ye.vj-=1.1*Ge}return Ft(.016,{fase:.1,mov:0}),Ft(.016,{fase:.1,mov:0}),{id:n,raiz:d,cuerpo:f,capas:T,malla:M,marfil:S,ojos:D,piel:m,D:a,H:p,R0:v,E:u,alto:G,paso:j/J,pisadas:Ee,est:Ye,mueve:Ft,toca:Ut,capsulas:Je,azota(Z=1){Ye.azote=Z},mira(Z){Ye.mira=Z},cabeza:(Z=An())=>p.cabeza.getWorldPosition(Z),punto(Z,Ge,De=An()){return De.set(...Ge).sub(v[Z]).applyMatrix4(p[Z].matrixWorld)},libera(){if(m.dispose(),E.dispose(),w?.mp.dispose(),!(--t.usos>0)){for(let Z of[o,r,s,l,c])Z.dispose();for(let Z of[s,l,c])Z.image.close?.();f0.delete(n),d0.delete(n)}}}}var{sin:ks,cos:gf,abs:Vs,min:Va,max:Mo,exp:zi,hypot:Ga,atan2:Ha,random:Zi,PI:yf}=Math,Wa=ji.clamp,vf=ji.lerp,p0=()=>new X,h0=p0(),xf=p0(),bf=p0(),wo=p0(),_f=yf*2,Gs=(n,e)=>{let t=(e-n)%_f;return t>yf&&(t-=_f),t<-yf&&(t+=_f),t},Gb=n=>n>13?.44:n>6?.6:.92;async function Sf(n,e,t,i,a,{aniso:o=4,estorbos:r=null}={}){let s=a.length,l=[0];for(let _=0;_<s;_++){let C=a[_],R=a[(_+1)%s];l.push(l[_]+Ga(R[0]-C[0],R[1]-C[1]))}let c=l[s],u=Math.ceil(c/.5),d=new Float32Array(u),f=new Float32Array(u);for(let _=0,C=0;_<u;_++){let R=_/u*c;for(;l[C+1]<R;)C++;let I=(R-l[C])/(l[C+1]-l[C]||1),U=a[C%s],H=a[(C+1)%s];d[_]=vf(U[0],H[0],I),f[_]=vf(U[1],H[1],I)}let h=Mo(2,Math.round(i.length*.5));for(let _=0;_<3;_++)for(let C of[d,f]){let R=C.slice(),I=0;for(let U=-h;U<=h;U++)I+=R[(U+u)%u];for(let U=0;U<u;U++)C[U]=I/(2*h+1),I+=R[(U+h+1)%u]-R[(U-h+u)%u]}let p=(_,C)=>{let R=(C/c%1+1)%1*u,I=R|0,U=R-I;return _[I%u]*(1-U)+_[(I+1)%u]*U},v=await Promise.all(t.tallas.slice(0,t.n).map(()=>mf(i.id+"~",{aniso:o}))),g=Gb(i.length),m=i.length,x=0,y=v.map((_,C)=>{let R=t.tallas[C],I=i.meat;C&&(x+=(R<.7?.42:m>13?1.12:.86)*m);let U=C?(C%2?1:-1)*(m>13?.2:.42)*m*(R<.7?1.25:.8+.4*Zi()):0;return _.raiz.scale.setScalar(R),_.raiz.rotation.order="YZX",n.add(_.raiz),{an:_,k:R,i:C,gap:x,s:0,lado:U,ladoA:U,fase:Zi(),mov:.8,rumbo:0,x:0,y:0,z:0,meta:null,libre:!1,dx:0,dz:0,prisa:1,alza:0,alzaM:0,masca:0,mascaM:0,atento:null,L:m*R,cad:g/Math.sqrt(R),come:0,comeM:0,ruge:-9,t0:Zi()*9,deuda:0,dt:0,manada:null,d:i,vis:!0}}),M=Va(...y.map(_=>_.cad*_.an.paso*_.k))*.8,S={d:i,m:t,ind:y,vel:M,s:Zi()*c,estado:"anda",t:0,dura:9+Zi()*14,largo:c,region:t.region,alto:0,prisa:1,alParar:null};S.alto=v[0].malla.geometry.boundingBox?.max.z||(v[0].malla.geometry.computeBoundingBox(),v[0].malla.geometry.boundingBox.max.z);for(let _ of y)_.manada=S,_.alto=S.alto*_.k,_.s=S.s-_.gap,_.rumbo=null;function w(_,C){let R=p(d,_.s),I=p(f,_.s),U=Mo(1.2,_.L*.22),H=p(d,_.s+U),L=p(f,_.s+U),F=p(d,_.s-U),G=p(f,_.s-U),j=H-F,J=L-G,W=Ga(j,J)||1;j/=W,J/=W,_.ladoA+=(_.lado*(1+.25*ks(S.s*.05+_.i*2.1))-_.ladoA)*(C?1-zi(-C*.5):1),_.dx*=C?zi(-C*.9):0,_.dz*=C?zi(-C*.9):0,_.x=R-J*_.ladoA+_.dx,_.z=I+j*_.ladoA+_.dz;let ee=Ha(-J,j);_.rumbo===null&&(_.rumbo=ee);let ie=Gs(_.rumbo,ee),_e=C?1-zi(-C*(1.1+_.mov*1.6)):1;_.rumbo+=ie*_e;let le=Ha(-(L-I),H-R),re=Ha(-(I-G),R-F);_.giro=Wa(Gs(re,le)*1.1,-.9,.9)*Va(1,_.mov*1.4),b(_,C)}function b(_,C){let R=Mo(1,_.L*.24)*(i.legs===4?1:.5),I=gf(_.rumbo),U=-ks(_.rumbo),H=e.altura(_.x,_.z),L=e.altura(_.x+I*R,_.z+U*R),F=Mo(H,-1.7),G=Wa(Ha(Mo(L,-1.7)-F,R),-.35,.35)*(i.legs===4?1:.35);_.y+=(F-.02-_.y)*(C?1-zi(-C*9):1),_.pen=vf(_.pen||0,G,C?1-zi(-C*4):1);let j=_.an.raiz;j.position.set(_.x,_.y,_.z),j.rotation.set(0,_.rumbo,_.pen)}function T(_,C){let R=Mo(1.2,_.L*.22),I=p(d,_.s),U=p(f,_.s),H=p(d,_.s+R)-p(d,_.s-R),L=p(f,_.s+R)-p(f,_.s-R),F=Ga(H,L)||1;return H/=F,L/=F,C.x=I-L*_.ladoA,C.z=U+H*_.ladoA,C.rumbo=Ha(-L,H),C}let D={x:0,z:0,rumbo:0};function N(_,C){let R=_.meta||T(_,D),I=R.x-_.x,U=R.z-_.z,H=Ga(I,U),L=_.meta?R.cerca??_.L*.1+.25:_.L*.12+.5;if(!_.meta&&H<L*1.6&&Vs(Gs(_.rumbo,R.rumbo))<1.1)return _.libre=!1,_.dx=I*-1,_.dz=U*-1,w(_,C);let F=I/(H||1),G=U/(H||1),j=gf(_.rumbo),J=-ks(_.rumbo);if(r&&H>L)for(let Me of r(_.x+j*_.L*.45,_.z+J*_.L*.45)){let Ee=_.x+j*_.L*.35-Me.x,be=_.z+J*_.L*.35-Me.z,Fe=Ga(Ee,be),Je=Me.r+_.L*.16+1.1;if(Fe<Je&&Fe>.01){let ft=(1-Fe/Je)*1.7;F+=Ee/Fe*ft,G+=be/Fe*ft}}let W=H>L,ee=W?Ha(-G,F):R.rumbo??_.rumbo,ie=Gs(_.rumbo,ee),_e=_.prisa,le=W?Wa(H/(_.L*.4+.6),.42,1)*(Vs(ie)>1.1?.55:1):Vs(ie)>.16?.34:0;_.mov+=(le-_.mov)*(1-zi(-C*2.2)),!le&&_.mov<.05&&(_.mov=0);let re=(.2+.62*_.mov*_e)*(_.L>13?.62:_.L<4?1.9:1.15);_.rumbo+=Wa(ie*2.4,-re,re)*C,_.giro=Wa(ie*.8,-.8,.8)*Va(1,_.mov*1.4);let pe=C*_.cad*_e*(_.mov>.01?.4+.6*_.mov:0),Se=W?pe*_.an.paso*Va(1.1,_.mov)*_.k:0;_.fase=(_.fase+pe)%1,_.x+=gf(_.rumbo)*Se,_.z-=ks(_.rumbo)*Se,b(_,C),_.meta&&!_.meta.ya&&!W&&Vs(ie)<.2&&(_.meta.ya=!0,_.meta.alLlegar?.(_))}y.forEach(_=>w(_,0));function E(_,C,R,{noche:I=0,atento:U=null}={}){let H=y.some(L=>L.meta||L.libre);H||(S.t+=_),S.t>S.dura&&S.prisa<=1&&(S.t=0,S.estado==="anda"?(S.estado="quieta",S.dura=7+Zi()*11,S.alParar?.(S)):(S.estado="anda",S.dura=14+Zi()*20)),S.estado==="anda"&&!H&&(S.s+=M*S.prisa*_);for(let L of y){if(L.meta&&!L.libre&&(L.libre=!0),L.libre)N(L,_);else{let pe=S.s-L.gap-L.s,Me=L.ruge>0?0:S.estado==="anda"?Wa(.8+pe/(L.L*.6+1),0,1.2):pe>L.L*.22?.7:0;L.mov+=(Me-L.mov)*(1-zi(-_*1.5)),!Me&&L.mov<.05&&(L.mov=0);let Ee=_*L.cad*S.prisa*(L.mov>.01?.4+.6*L.mov:0);L.fase=(L.fase+Ee)%1,L.s+=Ee*L.an.paso*Va(1.1,L.mov)*L.k,w(L,_)}L.libre?L.comeM=L.meta?.ya&&L.meta.come?L.meta.come:0:(L.t0-=_)<0&&(L.t0=3.5+Zi()*6,L.comeM=L.mov<.05&&!i.meat&&Zi()<.72||i.id==="spinosaurus"&&L.mov<.05&&Zi()<.5?1:0),L.mov>.3&&(L.comeM=0),L.alza+=(L.alzaM-L.alza)*(1-zi(-_*1.4)),L.masca+=(L.mascaM-L.masca)*(1-zi(-_*3)),L.come+=(L.comeM-L.come)*(1-zi(-_*1.6)),L.ruge>-5&&(L.ruge-=_);let F=L.x-C.x,G=L.y-C.y,j=L.z-C.z,J=Ga(F,G,j);if(L.D=J,L.vis=R(L.x,L.y+L.alto*.5,L.z,L.L*.75+L.alto*.6),L.an.raiz.visible=L.vis,!L.vis){L.dt=0;continue}L.dt+=_;let W=J>L.L*16?.066:J>L.L*8?.033:0;if(L.dt<W)continue;let ee=2.3-L.ruge,ie=L.ruge>0?ji.smoothstep(ee,.12,.55)*(1-ji.smoothstep(ee,1.55,2.25)):0,_e=L.atento,le=_e?{x:_e.x,y:_e.y+_e.alto*.7,z:_e.z}:U;if(L.alza>.05)L.an.mira({x:.12*ks(S.t*.7+L.i),y:.62*L.alza});else if(le&&(_e||Ga(le.x-L.x,le.z-L.z)<Mo(14,L.L*2.4))&&L.come<.3){L.an.cabeza(wo);let pe=Gs(L.rumbo,Ha(-(le.z-wo.z),le.x-wo.x));L.an.mira(Vs(pe)<2?{x:Wa(pe,-1,1),y:Wa(Ha(le.y-wo.y,Ga(le.x-wo.x,le.z-wo.z))*.8,-.35,.4)}:null)}else L.an.mira(null);L.an.mueve(Va(.05,L.dt),{fase:L.fase,mov:Va(1,L.mov),ruge:ie,come:L.come,giro:L.giro,masca:L.masca}),L.dt=0;let re=J<L.L*3+14;for(let pe of L.an.ojos)pe.o.visible!==re&&(pe.o.visible=re);L.an.capas(J<L.L*3+10?12:J<L.L*8+26?6:0),L.an.marfil.visible=J<L.L*9+20}}function P(_,C){let R=null;for(let I of y)if(I.vis&&(h0.set(I.x,I.y+I.alto*.5,I.z),!(_.distanceSqToPoint(h0)>(I.L*.75+I.alto+C(I.D))**2))){I.an.raiz.updateMatrixWorld(!0);for(let U of I.an.capsulas){h0.setFromMatrixPosition(U.a.matrixWorld),U.b?xf.setFromMatrixPosition(U.b.matrixWorld):xf.copy(U.punta).applyMatrix4(U.a.matrixWorld);let H=_.distanceSqToSegment(h0,xf,bf,wo),L=U.r*I.k*1.1+C(I.D);if(H<L*L){let F=bf.distanceTo(_.origin);(!R||F<R.t)&&(R={t:F,q:I,p:bf.clone()})}}}return R}return Object.assign(S,{actualiza:E,toca:P,lleva(_){S.s=_;for(let C of y)C.meta=null,C.libre=!1,C.atento=null,C.alzaM=C.mascaM=C.dx=C.dz=0,C.prisa=1,C.s=_-C.gap,C.rumbo=null,w(C,0)},async viste(_,C,R){if(!(_.fino===C||_.vistiendo)){_.vistiendo=!0;try{let I=await mf(i.id+(C?"":"~"),{aniso:o});if(R&&await R(I),S.fuera){I.libera();return}I.raiz.scale.setScalar(_.k),I.raiz.rotation.order="YZX",I.est.t=_.an.est.t;for(let U=0;U<24;U++)I.mueve(1/30,{fase:_.fase,mov:Va(1,_.mov),come:_.come,giro:_.giro,masca:_.masca});I.raiz.position.copy(_.an.raiz.position),I.raiz.rotation.copy(_.an.raiz.rotation),I.raiz.visible=_.vis,n.add(I.raiz),_.an.raiz.removeFromParent(),_.an.libera(),_.an=I,_.fino=C}finally{_.vistiendo=!1}}},ruge(_=y[0]){if(_.ruge<=0)return _.ruge=2.3,_.comeM=0,!0},libera(){S.fuera=!0;for(let _ of y)_.an.raiz.removeFromParent(),_.an.libera()}})}var wf={};$f(wf,{SILUETA:()=>$i,foliolo:()=>Tr,hoja:()=>Ki,lamina:()=>ht,nervio:()=>Ji,palmeada:()=>Er,ramita:()=>ja});var Hb=([n,e])=>{let t=n/(n+e),i=te(t,n)*te(1-t,e);return a=>a<=0||a>=1?0:te(a,n)*te(1-a,e)/i},Mf=n=>1-(n-mt(n));function ht(n,e,t,{fino:i=1}={}){let a=e.largo*(1+(t()-.5)*(e.varia??.25)),o=e.ancho*a/2,r=Hb(e.beta||[.9,1.2]),[s,l]=e.lobulos||[0,0],[c,u,d=0]=e.dientes||[0,0],f=Le(3,ze((e.pasos??8+s*5)*i)),h=ze((e.cara??(i<.6?2:4))*Le(1,at(2.5,i))),p=(e.cae??.5)*(.7+.6*t()),v=e.pliegue??.18,g=(e.onda??at(.03,e.ancho*.12))*a,m=t()*me,x=t()*me,y=e.copa||0,M=e.muesca||0,S=t(),w=e.clase??Q.hoja,b=e.col||["#4d7a2c","#6b9a3a"],T=e.trans??.8,D=(E,P)=>{let _=r(k(.004,.996,E));return e.vaina&&(_=Le(_,e.vaina*(1-E*1.5))),s&&(_*=1-l*te(.5+.5*O(me*(s*te(E,.92)+(P<0?.12:0))),.8)*Nt(.03,.2,E)),c&&(_*=1-u*(1-Mf(E*c))*(d?Nt(d,d+.12,E):1)),_},N=[[0,0,0]];for(let E=1;E<=f;E++){let P=p*((E-.5)/f)*fe*.5+(e.alza||0)*Ze,[_,C]=N[E-1];N.push([_+O(P)*a/f,C-A(P)*a/f,P])}n.parche(h,f,(E,P)=>{let _=E*2-1,C=ze(P*f),[R,I,U]=N[C],H=o*D(P,_),L=_*H,F=kt(_),G=v*F*H+y*F*F*H+g*A(P*9+m+_*2)*F+g*.6*A(P*17+x)*F*_,j=M?M*a*po(-te(_/.35,2))*Nt(.75,1,P):0;return[L,R-j+A(U)*G,I+O(U)*G]},{dat:[w,T,e.brillo??.45,S],col:e.pinta?(E,P)=>e.pinta(E*2-1,P,S):(E,P)=>Ie(b,we(P*.8+(S-.5)*.5+.12)),uv:(E,P)=>[E,P]})}var $i={arce:{nervios:["mano",42],contorno:[[0,1],[3,.87],[5.6,.79],[9.5,.75],[14.5,.77],[15.5,.64],[18.5,.46],[24,.53],[28,.63],[30,.71],[34.5,.73],[38.5,.84],[43,1],[46.5,.85],[50,.78],[55,.79],[57,.66],[60,.53],[64,.44],[73,.52],[82,.64],[88,.5],[100,.42],[116,.32],[134,.21],[152,.1],[168,.02]]},liquidambar:{nervios:["mano",62],dientes:[70,.03],contorno:[[0,1],[4,.87],[9,.73],[16,.59],[24,.48],[32,.42],[40,.49],[48,.64],[55,.8],[62,.95],[68,.79],[75,.61],[83,.47],[92,.38],[101,.41],[110,.5],[119,.6],[128,.43],[140,.31],[155,.23],[168,.13],[180,.02]]},ginkgo:{nervios:["abanico",.6],contorno:[[0,.56],[2.4,.8],[5,.95],[11,1],[18,.975],[25,1],[32,.965],[39,.975],[46,.94],[53,.91],[59,.85],[64,.74],[68,.52],[71,.3],[73,.02]]},girasol:{nervios:["mano",38],dientes:[30,.045],contorno:[[0,1],[5,.92],[12,.84],[22,.77],[35,.72],[50,.68],[68,.62],[88,.55],[108,.49],[128,.45],[146,.43],[158,.38],[167,.22],[175,.04]]},calabaza:{nervios:["mano",58],dientes:[40,.05],contorno:[[0,1],[9,.93],[18,.83],[27,.76],[34,.77],[44,.86],[56,.93],[67,.87],[78,.75],[86,.68],[95,.69],[106,.74],[118,.75],[131,.69],[145,.6],[157,.46],[167,.24],[175,.05]]},maracuya:{nervios:["mano",58],dientes:[70,.05],contorno:[[0,1],[7,.9],[15,.72],[22,.57],[29,.5],[36,.55],[44,.71],[52,.86],[58,.93],[64,.84],[73,.63],[84,.43],[98,.31],[116,.23],[138,.15],[158,.07],[172,.02]]},alcatraz:{nervios:["arco"],contorno:[[0,1],[4,.93],[10,.85],[18,.77],[28,.69],[40,.6],[55,.52],[72,.46],[92,.43],[112,.44],[130,.49],[144,.55],[154,.56],[162,.47],[169,.27],[175,.05]]}};function Er(n,e,t,{fino:i=1}={}){let a=e.largo*(1+(t()-.5)*(e.varia??.2)),o=e.polar,r=t(),s=(o.abre??165)*Ze,l=o.contorno&&(i<.6?o.contorno.filter((w,b,T)=>!(b%2)||b===T.length-1):o.contorno),c=l?l.length-1:0,u=l?2*c*Le(1,ze(i*(o.dientes?5:3)/1.6)):ze((o.pasos??60)*i),d=i<.6?2:i>=2?9:4,[f,h=0]=o.nervios||[],p=(o.lobulos||[]).map(([w,b,T])=>[w*Ze,b,T*Ze]),v=e.cae??.4,g=(e.onda??.03)*a,m=t()*me,x=e.col||["#4d7a2c","#6b9a3a"],y=w=>{if(o.radio)return o.radio(w);let b=o.fondo??.28;for(let[T,D,N]of p){let E=kt(w-T)/N;if(E<1){let P=D*(1-(o.agudo??.62)*te(E,o.filo??.8));o.dientes&&(P*=1-o.dientes[1]*(1-Mf(E*o.dientes[0]))),b=Le(b,P)}}return b},M=w=>{let b=w*2-1,T=kt(b)*c,D=at(c-1,mt(T)),N=T-D,E=k(l[D][0],l[D+1][0],N),P=o.dientes?1-o.dientes[1]*(1-Mf(E/180*o.dientes[0]))*Nt(2,9,E):1;return[op(b)*E*Ze,k(l[D][1],l[D+1][1],N)*P]},S=w=>{if(!p.length)return w/s*.5+.5;let b=p[0];for(let T of p)kt(w-T[0])/T[2]<kt(w-b[0])/b[2]&&(b=T);return we((w-b[0])/b[2],-1,1)*.5+.5};n.parche(u,d,(w,b)=>{let[T,D]=l?M(w):[k(-s,s,w)],N=(l?D:y(T))*a,E=b*N,P=A(T)*E,_=O(T)*E,C=(o.copa||0)*b*b*N*.5-v*.35*a*te(E/a,2)+g*A(T*7+m)*b*b;return[P,_,C]},{voltea:!0,dat:[f?Q[f]:e.clase??Q.hoja,e.trans??.85,e.brillo??.4,f==="mano"?h/90:f?h:r],col:e.pinta?(w,b)=>e.pinta(w*2-1,b,r):(w,b)=>Ie(x,we(b*.7+(r-.5)*.5+.15)),uv:f?(w,b)=>{let[T,D]=l?M(w):[k(-s,s,w)],N=b*(l?D:y(T));return[.5+.45*A(T)*N,.5+.45*O(T)*N]}:(w,b)=>[S(k(-s,s,w)),b]})}var m0=!1;function Tr(n,e,t,i,a,o,r,s=Q.hoja,l=0){if(m0&&i>0){let h=nt([A(t),O(t),.1+l]),p=r,v=()=>p=(p*7.13+.37)%1;return s===Q.aguja?n.tubo([0,.3,.75,1].map(g=>[e[0]+h[0]*i*g,e[1]+h[1]*i*g,e[2]+(h[2]*g-.1*g*g)*i,a*[.5,1,.75,.05][ze(g*3.2)>2?3:ze(g*3)]]),5,{col:o,dat:[s,.4,.5,r]}):n.con(de(e,h),()=>ht(n,{largo:i,ancho:a*2.1/i,beta:[.6,.72],cae:.14,pliegue:.22,pasos:7,cara:4,varia:.04,col:[o,o.map(g=>g*1.25)],trans:.8,brillo:.35},v))}let c=[A(t),O(t)],u=[c[1],-c[0]],d=n.m.elements,f=n.n;for(let[h,p,v,g,m]of[[0,0,0,.5,0],[a,i*.45,l*i,1,.45],[-a,i*.45,l*i,0,.45],[0,i,l*i*.7,.5,1]]){let x=e[0]+u[0]*h+c[0]*p,y=e[1]+u[1]*h+c[1]*p,M=e[2]+v;n.pos.push(d[0]*x+d[4]*y+d[8]*M+d[12],d[1]*x+d[5]*y+d[9]*M+d[13],d[2]*x+d[6]*y+d[10]*M+d[14]);let S=[u[0]*(g-.5)*.7,u[1]*(g-.5)*.7,1],w=d[0]*S[0]+d[4]*S[1]+d[8]*S[2],b=d[1]*S[0]+d[5]*S[1]+d[9]*S[2],T=d[2]*S[0]+d[6]*S[1]+d[10]*S[2],D=1/(Wt(w,b,T)||1);n.nor.push(w*D,b*D,T*D),n.uv.push(g,m),n.col.push(...o),n.dat.push(s,.8,.35,r),n.ver.push(n.verticilo)}n.idx.push(f,f+1,f+2,f+1,f+3,f+2)}var Ji=(n,e,t,i,a={})=>n.tubo([[0,0,0,t],[0,e*.5,a.arco||0,t*.7],[0,e,(a.arco||0)*.6,t*.25]],a.lados||5,{col:i,dat:[Q.tallo,.2,.3,.5]});function Ki(n,e,t,i={}){m0=(i.fino??1)>=2,Wb(n,e,t,i),m0=!1}var kp=(n,e,t,i,a)=>m0&&n.tubo([[...e,i],[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2+(t[2]?-t[2]*.25:0),i*.75],[...t,i*.3]],5,{col:a,dat:[Q.tallo,.2,.3,.5]});function Wb(n,e,t,i={}){let a=e.nervio||"#7d9050",o=(e.peciolo??.12)*e.largo,r=(e.tallito||0)*e.largo;o>0&&!e.sinPeciolo&&Ji(n,(o+r)*1.04,e.largo*(e.grueso??.012),a,{lados:4}),n.con(de([0,o,0]),()=>{switch(e.tipo){case"propia":return e.dibuja(n,e,t,i);case"palmeada":return Er(n,e,t,i);case"pinnada":{let s=e.foliolos,l=e.largo,c={...e,tipo:"simple",...e.folio||{},varia:.15};Ji(n,l*.98,l*.009,a);for(let u=0;u<s;u++)for(let d of[-1,1]){let f=(u+.9+(d>0&&e.alterna||0))/(s+.6),h=(e.silueta?e.silueta(f):.75+.25*A(f*fe))*(e.folio?.largo??.3)*l;n.con(de([0,f*l,0],[d*A((e.abre??62)*Ze),O((e.abre??62)*Ze),.05+.1*t()],0,1),()=>ht(n,{...c,largo:h},t,i))}e.par||n.con(de([0,l*.97,0]),()=>ht(n,{...c,largo:(e.folio?.largo??.3)*l*1.05},t,i));return}case"bipinnada":{let s=e.foliolos,l=e.folio?.n??18,c=e.largo,u=e.col||["#4d7a2c","#6b9a3a"];Ji(n,c,c*.008,a);for(let d=0;d<s;d++)for(let f of[-1,1]){let h=(d+.7)/(s+.2),p=c*(e.folio?.largo??.3)*(.62+.38*A(te(h,.8)*fe)),v=f*k(78,28,h)*Ze,g=t();kp(n,[0,h*c,0],[A(v)*p,h*c+O(v)*p,-.1*p],c*.0042,a);for(let m=0;m<l;m++)for(let x of[-1,1]){let y=(m+.5)/l,M=[A(v)*p*y,h*c+O(v)*p*y,-.1*p*y*y];Tr(n,M,v+x*62*Ze,p*(e.folio?.talla??.13)*(1-.45*y*y),p*.024,Ie(u,we(.2+g*.5+y*.3)),g)}}return}case"digitada":{let s=e.foliolos,l={...e,...e.folio||{},tipo:"simple",varia:.1};for(let c=0;c<s;c++){let u=k(-1,1,s>1?c/(s-1):.5)*(e.abre??125)*Ze;n.con(de([0,u?0:r,0],[A(u),O(u),.1],0,1),()=>ht(n,{...l,largo:e.largo*k(1,.62,kt(u)/(130*Ze))},t,i))}return}case"fronda":{let s=e.pinnas,l=e.largo,c=e.folio?.n??14,u=e.col||["#41702a","#76a13d"],d=e.silueta||(f=>te(A(fe*te(we(f*.93+.07),.62)),.75));Ji(n,l,l*.008,a,{arco:0});for(let f=0;f<s;f++)for(let h of[-1,1]){let p=(f+.4+(h>0?.25:0))/(s+.4),v=l*e.ancho*.5*d(p),g=h*k(e.abre??84,40,te(p,2.5))*Ze,m=t();if(!c){Tr(n,[0,p*l,0],g,v,l/s*(e.folio?.ancho??.42),Ie(u,we(.15+m*.6+p*.2)),m,Q.hoja,.05);continue}kp(n,[0,p*l,0],[A(g)*v,p*l+O(g)*v,0],l*.0036,a);for(let x=0;x<c;x++)for(let y of[-1,1]){let M=(x+.35)/c,S=[A(g)*v*M,p*l+O(g)*v*M,.03*v*A(M*3)];Tr(n,S,g+y*k(72,48,M)*Ze,(l/s*.62+v*.02)*te(1-M,.55),v/c*.46,Ie(u,we(.12+m*.5+M*.35)),m)}}return}case"agujas":{let s=e.n,l=e.col||["#2f5a2c","#5f8a3f"],c=e.largo*(e.grueso??.012);if(e.filas){Ji(n,e.largo,e.largo*.009,a);for(let u=0;u<s;u++)for(let d of[-1,1]){let f=(u+.5)/s,h=e.largo*e.ancho*.5*te(A(fe*we(f*.9+.06)),.45)*(.9+.2*t());Tr(n,[0,f*e.largo,0],d*(e.abre??64)*Ze,h,c,Ie(l,we(.2+t()*.6)),t(),Q.aguja,t()*.15)}}else for(let u=0;u<s;u++){let d=(t()-.5)*2*(e.abre??70)*Ze,f=e.largo*(.8+.3*t());Tr(n,[0,0,0],d,f*k(1,.85,kt(d)),c,Ie(l,we(t())),t(),Q.aguja,(t()-.3)*.5)}return}default:return ht(n,e,t,i)}})}function ja(n,e,t,{desnuda:i=!1,extra:a}={}){let o=e.ramita,r=o.hojas??12,s=o.madera||"#6a5a41",l=o.zig??.03,c=o.eje??.86,u=[],d=(t()-.5)*(o.arco??.12);for(let g=0;g<=6;g++){let m=g/6;u.push([d*A(m*fe*.5)+l*(g%2?1:-1)*m,m*c,0,k(o.grueso??.011,.003,m)])}let f=g=>{let m=we(g)*6,x=at(5,mt(m)),y=m-x;return[0,1,2].map(M=>k(u[x][M],u[x+1][M],y))};o.sinEje||n.tubo(u,5,{col:(g,m)=>Qt(s,e.hoja.nervio||"#7d9050",m*.6),dat:[Q.tallo,0,.25,.5]});let h=o.laterales??4,p=[[f,c,0]];for(let g=0;g<h;g++){let m=k(.12,.72,(g+t()*.5)/h),x=g%2?1:-1,y=x*k(58,38,m)*Ze,M=k(.42,.2,m)*(o.lateral??1)*(.85+.3*t()),S=f(m),w=[0,.33,.66,1].map(T=>[S[0]+A(y*(1-T*.3))*M*T,S[1]+O(y*(1-T*.3))*M*T,(t()-.5)*.05*T,k(.006,.0022,T)]);n.tubo(w,4,{col:s,dat:[Q.tallo,0,.25,.5]});let b=T=>{let D=we(T)*3,N=at(2,mt(D));return[0,1,2].map(E=>k(w[N][E],w[N+1][E],D-N))};p.push([b,M,y]);for(let T=0;T<(o.sub??2);T++){let D=k(.3,.8,(T+t()*.6)/(o.sub??2)),N=y+(T%2?1:-1)*k(30,48,t())*Ze,E=M*k(.5,.34,D)*(.8+.4*t()),P=b(D),_=(t()-.4)*.12,C=[P[0]+A(N)*E,P[1]+O(N)*E,P[2]+_];n.tubo([[...P,.0032],[...C,.0014]],3,{col:s,dat:[Q.tallo,0,.25,.5]}),p.push([R=>[0,1,2].map(I=>k(P[I],C[I],R)),E,N])}}if(a&&a(n,p,t),i)return n;let v=p.reduce((g,m)=>g+m[1],0);for(let[g,m,x]of p){let y=Le(2,ze(r*m/v));for(let M=0;M<y;M++){let S=o.punta?k(o.punta,1,(M+.5)/y):(M+.6)/(y+.1),w=g(S),b=o.filo==="opuesta"?[-1,1]:[M%2?1:-1];for(let T of b){let D=M===y-1&&o.filo!=="opuesta",N=x+(D?0:T*k(o.angulo??62,30,S*S)*Ze)+(t()-.5)*.45,E=(o.talla??.3)*k(1,.72,S)*(.85+.3*t());n.con(de([w[0],w[1],w[2]+(t()-.3)*.03],[A(N),O(N),(t()-.25)*(o.fondo??.7)],(t()-.5)*(o.tuerce??.9),E/e.hoja.largo),()=>Ki(n,e.hoja,t,{fino:o.fino??(r>60?.5:.7)}))}}}return n}var xa={abedul:[.57,.6,.72,.07],aguacate:[.64,.62,.82,.07],ahuehuete:[.74,.78,.97,.6],amaranto:[.75,.75,.86,.6],araucaria:[.61,.67,.81,.17],araucarioxilon:[.63,.69,.85,.13],arborescente:[.47,.47,.4,.36],arbustoseco:[.62,.63,.72,.07],arce:[.72,.7,.94,.26],baiera:[.68,.75,.88,.07],bambu:[.62,.62,.77,.16],baobab:[.69,.78,.78,.15],braquifilum:[.59,.65,.78,.07],bugambilia:[.6,.6,.75,.07],cacao:[.47,.49,.63,.07],cafe:[.69,.62,.8,.6],calabaza:[.99,.97,1.07,.6],camelia:[.74,.65,.83,.26],cazahuate:[.64,.66,.75,.16],ceiba:[.59,.61,.77,.28],cerezo:[.65,.64,.82,.07],cicada:[.34,.35,.4,.51],cicadeoidea:[.43,.42,.4,.56],colorin:[.64,.62,.82,.07],conifera:[.71,.72,.9,.11],czekanowskia:[.68,.7,.84,.07],dicroidium:[.82,.82,1.03,.07],driofilum:[.72,.71,.92,.07],efedra:[.89,.85,.97,.6],encino:[.62,.63,.78,.14],framboyan:[.71,.73,.88,.07],ginkgo:[.68,.69,.92,.17],girasol:[.66,.67,.82,.6],helecho:[.48,.47,.4,.36],hibisco:[.59,.53,.71,.23],jacaranda:[.8,.81,.96,.14],lavanda:[.99,.99,1.01,.6],lepidopteris:[.52,.51,.4,.6],liquidambar:[.67,.7,.89,.29],lobelia:[.93,.94,1.03,.6],madrono:[.61,.7,.85,.28],magnolia:[.72,.69,.94,.07],maguey:[1.64,1.49,1.75,.6],maiz:[.49,.49,.4,.6],mangle:[.64,.62,.8,.07],mango:[.67,.67,.85,.41],manzano:[.65,.65,.81,.07],metasequoia:[.58,.6,.78,.28],mirasol:[.84,.83,.93,.46],naranjo:[.61,.59,.75,.07],neocalamites:[.52,.55,.65,.15],nochebuena:[.65,.61,.76,.37],nopal:[.7,.78,.81,.6],ocotillo:[.54,.61,.58,.25],oyamel:[.73,.73,.92,.54],palma:[.53,.52,.4,.56],pasiflora:[.56,.56,.69,.5],pino:[.53,.61,.75,.07],platano:[.56,.57,.4,.6],platanoide:[.63,.64,.85,.11],plumeria:[.65,.68,.74,.41],pterophyllum:[.39,.39,.4,.6],rosa:[.65,.61,.75,.13],sabalites:[.46,.45,.4,.6],sabila:[1.48,1.36,1.69,.6],sagenopteris:[.63,.63,.82,.07],saguaro:[1.49,1.37,1.55,.55],sauce:[.61,.61,.72,.11],secuoya:[.66,.67,.89,.5],tejocote:[.68,.7,.84,.13],tempskya:[.58,.65,.7,.07],tigridia:[1.08,1.09,1.15,.6],tule:[.82,.82,.95,.6],tulipan:[.87,.9,.93,.6],vainilla:[.76,.75,.9,.26],velvichia:[.86,.84,.92,.45],weichselia:[.54,.51,.4,.6],wielandiella:[.95,1.15,.79,.52],williamsonia:[.41,.41,.4,.6]};var qa={encino:{alto:14,semilla:3,tronco:{radio:.42,punta:.012,curva:.05,raiz:{sube:1,fuera:.5,lobulos:5}},corteza:{tipo:"fisurada",col:["#3b342c","#8d8273","#a59c8b"],celdas:11,talla:1.2,liquen:.6},copa:{perfil:"domo",radio:7.2,base:.24,lobulos:20,lobulo:.9,puntos:1700,finura:44,horqueta:{n:4,desde:.75,abre:48}},hoja:{tipo:"simple",largo:.11,ancho:.62,beta:[.92,.46],dientes:[11,.13,.42],pasos:22,cae:.3,pliegue:-.12,onda:.035,col:["#33481f","#61763a"],brillo:.5,trans:.7,nervio:"#7f8f4a"},ramita:{hojas:105,talla:.135,laterales:8,madera:"#5d5143"},follaje:{carta:1.3,cada:.4,madera:.1,max:2300},caduca:!0,otono:["#b0702a","#8a4a20"]},ceiba:{alto:32,semilla:5,tronco:{radio:1.15,punta:.02,curva:.02,raiz:{sube:1.9,fuera:1.5,lobulos:6,filo:3}},corteza:{tipo:"lisa",col:["#5e5a4e","#8f8c7e","#a7a595"],talla:2.2,liquen:.35},copa:{perfil:"parasol",radio:15,base:.56,lobulos:16,chato:.5,puntos:1500,finura:34,horqueta:{n:5,desde:.86,abre:62}},hoja:{tipo:"digitada",largo:.2,ancho:.27,foliolos:7,beta:[1,1.15],peciolo:.9,col:["#33611f","#6b9a37"],brillo:.45,trans:.85},ramita:{hojas:60,talla:.143,laterales:7,madera:"#7a7666",punta:.3},follaje:{carta:2,cada:.6,madera:.24,max:2300},caduca:!0,otono:["#b99a35","#8f7a2a"]},pino:{alto:26,semilla:7,tronco:{radio:.42,conicidad:.8,curva:.03,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"placas",col:["#2c2019","#8a5c3e","#a77c58"],celdas:6,razon:.55,talla:1.3},eje:{ramas:88,verticilo:5,base:.3,junta:.95,angulo:[88,34],largo:n=>.2*Math.pow(1-n,.62)*Math.min(1,.55+n*3),cae:.18,alza:.55,ramillas:9,ancho:.34,abre:48,falta:.25,desnuda:.38,fofo:.5},hoja:{tipo:"agujas",largo:.24,n:26,abre:74,grueso:.011,col:["#2c5228","#6d9446"],peciolo:0},ramita:{hojas:22,talla:.3,laterales:6,sub:1,madera:"#6d4c33",punta:.45,angulo:46},follaje:{carta:1.35,cada:.62,max:1900,sombra:.36,pasa:[1.1,1.15,.5]}},ahuehuete:{alto:24,semilla:9,tronco:{radio:1.5,punta:.012,curva:.03,acanala:.5,raiz:{sube:1.3,fuera:.62,lobulos:9,filo:1.4}},corteza:{tipo:"fibrosa",col:["#33241b","#7a5b45","#978472"],celdas:9,talla:1.5,liquen:.4},copa:{perfil:"domo",radio:11,base:.2,lobulos:18,chato:.8,puntos:1900,finura:46,horqueta:{n:6,desde:.72,abre:42},sube:.2},hoja:{tipo:"agujas",filas:!0,largo:.12,ancho:.34,n:26,abre:62,grueso:.028,col:["#3a6326","#7ba043"],peciolo:0},ramita:{hojas:120,talla:.2,laterales:9,sub:3,madera:"#6b4c36",angulo:46},follaje:{carta:1.7,cada:.5,madera:.2,max:2700,cuelga:.5,sube:-.35},caduca:!0,otono:["#a8652b","#7f4420"]},jacaranda:{alto:12,semilla:12,tronco:{radio:.27,punta:.012,curva:.12,raiz:{sube:.8,fuera:.4,lobulos:5}},corteza:{tipo:"fisurada",col:["#4a4137","#9a8d7b","#b0a794"],celdas:13,talla:.9,liquen:.3},copa:{perfil:"domo",radio:6,base:.34,lobulos:12,chato:.6,puntos:1100,finura:40,horqueta:{n:3,desde:.72,abre:46}},hoja:{tipo:"bipinnada",largo:.38,foliolos:9,folio:{n:11,largo:.3,talla:.15},col:["#3d6b25","#79a843"],peciolo:.06},ramita:{hojas:13,talla:.46,laterales:4,sub:0,madera:"#6f6555",angulo:58,fondo:.5},follaje:{carta:1.25,cada:.45,madera:.07,max:1900},caduca:!0,otono:["#c7a53a","#a8862c"]},palma:{alto:13,semilla:14,tronco:{alto:9.5,radio:.19,punta:.72,curva:.16,raiz:{sube:1.1,fuera:.55,lobulos:1}},corteza:{tipo:"anillos",col:["#4f4639","#8b7f6c","#a0957f"],celdas:6,talla:.75},roseta:{hojas:30,angulo:[4,122],largo:4.8,ancho:.34,arco:1.1,pliegue:.5,corona:.05,vence:.9,angosta:.5,secas:.1},hoja:{tipo:"pinnada",largo:1,foliolos:44,folio:{largo:.2,ancho:.075,beta:[.5,.75],cara:2,pasos:4,pliegue:.3},abre:58,silueta:n=>Math.pow(Math.sin(Math.PI*Math.pow(n*.94+.05,.75)),.55),clase:Q.paralela,col:["#46702a","#93b04a"],nervio:"#a8a45c",trans:.8,brillo:.6}},helecho:{alto:6,semilla:16,tronco:{alto:4,radio:.13,punta:.9,curva:.08,raiz:{sube:1.4,fuera:.9,lobulos:1}},corteza:{tipo:"bases",col:["#2a2018","#6d5641","#7d6a50"],celdas:5,razon:.8,talla:.5},roseta:{hojas:24,angulo:[14,100],largo:2.9,ancho:.42,arco:1,pliegue:.12,corona:.1,vence:.3,angosta:.62,secas:.12},hoja:{tipo:"fronda",largo:1,ancho:.42,pinnas:26,folio:{n:15},col:["#35642a","#7fae42"],nervio:"#5d5a2c"}},secuoya:{alto:62,semilla:18,tronco:{radio:2.6,conicidad:.72,curva:.01,acanala:.25,raiz:{sube:1.2,fuera:.45,lobulos:8,filo:1.3}},corteza:{tipo:"fibrosa",col:["#33170f","#9c5533","#b67a52"],celdas:7,talla:3},eje:{ramas:130,base:.36,junta:1,angulo:[98,40],largo:n=>.125*Math.pow(1-n,.42)*Math.min(1,.5+n*3),cae:.3,alza:.7,ramillas:12,ancho:.45,abre:50,falta:.15,desnuda:.35,fofo:.8,robusta:.028},hoja:{tipo:"agujas",filas:!0,largo:.1,ancho:.24,n:30,abre:40,grueso:.05,col:["#2f5a34","#6a8f4c"],peciolo:0},ramita:{hojas:130,talla:.17,laterales:9,sub:3,madera:"#7b4a32",angulo:40},follaje:{carta:2.7,cada:1.25,max:1900,sombra:.34}},sauce:{alto:13,semilla:20,tronco:{radio:.45,punta:.012,curva:.12,raiz:{sube:.9,fuera:.45,lobulos:5}},corteza:{tipo:"fisurada",col:["#3f3629","#8c7d64","#a2957c"],celdas:9,talla:1.1,liquen:.4},copa:{perfil:"domo",radio:6.4,base:.34,lobulos:12,puntos:1e3,finura:38,horqueta:{n:4,desde:.75,abre:42}},hoja:{tipo:"simple",largo:.13,ancho:.13,beta:[.9,1.2],cae:.7,col:["#5a7d34","#9dba5b"],brillo:.35,trans:.85},ramita:{hojas:90,talla:.12,laterales:7,lateral:1.25,sub:1,madera:"#a3924e",angulo:34,eje:.95},follaje:{carta:2.6,proporcion:.55,cada:.36,madera:.08,max:1900,sube:-2.6,afuera:.5,revuelto:.35,cuelga:.2,mete:.02},caduca:!0,otono:["#d6bd3f","#b89a34"]},araucaria:{alto:30,semilla:22,tronco:{radio:.6,conicidad:.42,curva:.01,raiz:{sube:.9,fuera:.4,lobulos:6}},corteza:{tipo:"placas",col:["#2b2622","#7b6f62","#90877a"],celdas:7,razon:.8,talla:1.4,liquen:.5},eje:{ramas:66,verticilo:6,base:.5,junta:.9,angulo:[100,30],largo:n=>.25*Math.pow(1-n,.38),cae:.35,alza:1.1,ramillas:9,ancho:.26,abre:42,desnuda:.42,fofo:.7},hoja:{tipo:"agujas",filas:!0,largo:.1,ancho:.42,n:18,abre:48,grueso:.12,col:["#24482a","#517a3a"],peciolo:0},ramita:{hojas:60,talla:.26,laterales:7,madera:"#4c5a34",angulo:40,grueso:.02},follaje:{carta:1.7,cada:.6,max:1700,sombra:.36,pasa:[1.05,1.1,.5]}},helechito:{alto:.7,semilla:31,rigidez:.05,roseta:{hojas:15,angulo:[16,84],largo:.85,ancho:.4,arco:.75,pliegue:.12,vence:.3,angosta:.6,pasos:[5,3,2]},hoja:{tipo:"fronda",largo:1,ancho:.4,pinnas:22,folio:{n:11},col:["#37622a","#86ad48"],nervio:"#6d6a34"}},cola:{alto:1.3,semilla:33,rigidez:.05,mata:{n:11,radio:.55,alto:1.3,ancho:.26,abre:8,dibujos:2,cruce:2,dibuja(n,e,t){let a=["#3f6a35","#7fa351"];n.tubo([0,.25,.5,.75,1].map(o=>[.012*A(o*4+t),o*.98,0,k(.013,.003,o)]),6,{col:(o,r)=>Ie(["#6f8a45","#8fae5b"],r),dat:[Q.tallo,.2,.4,.5]});for(let o=1;o<13;o++){let r=te(o/13,.9)*.95,s=.125*te(A(fe*at(1,o/13+.12)),.6)*(t?.8:1);n.torno(6,3,l=>[.0135*(1-r*.7)*(1+.35*A(l*fe)),r-.006+l*.016],{col:"#4d4a2c",dat:[Q.tallo,0,.3,.5]});for(let l=0;l<13;l++){let c=l/13*me+o,u=s*(.8+.4*e());n.tubo([[0,r,0,.0028],[O(c)*u*.6,r+u*.3,A(c)*u*.6,.0022],[O(c)*u,r+u*.75,A(c)*u,8e-4]],3,{col:Ie(a,e()),dat:[Q.aguja,.5,.35,e()]})}}}},hoja:{}},hierba:{alto:.42,semilla:35,rigidez:.12,mata:{n:9,radio:.3,alto:.42,ancho:.7,abre:26,dibujos:2,cruce:1,sombra:.35,dibuja(n,e){for(let t=0;t<34;t++){let i=(e()-.5)*.36,a=(e()-.5)*1.1;n.con(de([i,0,(e()-.5)*.1],[A(a)*.6,1,(e()-.5)*.4],(e()-.5)*2),()=>ht(n,{largo:k(.45,.95,e()),ancho:.03,beta:[.25,.8],cae:.55,col:["#3f5a22","#8ba04a"],clase:Q.paralela,trans:.8,pasos:5,cara:1,varia:0},e))}}},hoja:{}}};for(let n in xa)qa[n]&&(qa[n].lejos=xa[n]);var Cf={};$f(Cf,{FLORES:()=>Hp,carta:()=>Cr,dibujaFlor:()=>v0});var Vp=new X,Af=new X,Tf=new X;function Ef(n,e,t=0,i=0,a=1,o=0){let r=O(n),s=A(n),l=O(e),c=A(e);Af.set(r*c,l,s*c),Tf.set(-r*l,c,-s*l),Vp.crossVectors(Af,Tf);let u=new rt().makeBasis(Vp,Af,Tf);return o&&u.multiply(new rt().makeRotationY(o)),u.scale(new X(a,a,a)).setPosition(r*t,i,s*t)}var Ke=({base:n,punta:e,garganta:t,veta:i,pecas:a,orilla:o})=>{let[r,s]=[n,e||n].map(wn),l=t&&wn(t),c=o&&wn(o),u=a&&wn(a);return(d,f,h)=>{let p=g0(r,s,Nt(.05,.95,f));return l&&(p=g0(l,p,Nt(.06,.38,f+.1*Math.abs(d)))),c&&(p=g0(p,c,Nt(.72,1,Le(Math.abs(d),f*.98)))),i&&(p=p.map(v=>v*(1-i*te(.5+.5*O(d*22),3)*(1-f)))),u&&Math.sin(d*31+h*9)*Math.sin(f*37+h*5)>.72&&f<.7&&(p=g0(p,u,.8)),p.map(v=>v*(.93+.14*h))}},g0=(n,e,t)=>[0,1,2].map(i=>k(n[i],e[i],t));function Gp(n,e,t,{abre:i=1,fino:a=1,sinPie:o=!1}={}){let r=(u,d)=>{let f=n.verticilo;n.verticilo=u,d(),n.verticilo=f},s=a<=.32,l=e.pie;if(l&&!o&&r(0,()=>n.tubo([[0,-l.largo,0,l.grueso??.02],[0,-l.largo*.3,0,(l.grueso??.02)*.9],[0,0,0,(l.grueso??.02)*1.5]],7,{col:l.col||"#6f8a45",dat:[Q.tallo,.2,.35,.5]})),e.receptaculo){let u=e.receptaculo;r(u.v??0,()=>n.torno(14,6,d=>[u.r*A(fe*k(.08,.94,d))*(1+(u.panza||0)*(1-d)),(u.y??-.02)+u.alto*d],{col:u.col||"#7d9a4e",dat:[Q.tallo,.2,.35,.5]}))}let c=(u,d,f)=>{a<=.6&&u.espiral&&u.n>24&&(u={...u,n:Math.round(u.n*.5),ancho:u.ancho*1.28});let h=u.n*(u.vueltas??1);r(d,()=>{for(let p=0;p<h;p++){let v=h>1?p/(h-1):1,g=Math.floor(p/u.n),m=u.espiral?p*We:p/u.n*me+g*fe/u.n+(u.giro||0)*Ze+(t()-.5)*(u.suelto??.06),x=Array.isArray(u.abre)?k(u.abre[0],u.abre[1],u.espiral?v:(u.vueltas??1)>1?g/(u.vueltas-1):1):u.abre,y=k(u.cierra??4,x,i)*Ze+(t()-.5)*.08,M=Array.isArray(u.talla)?k(u.talla[0],u.talla[1],u.espiral?v:(u.vueltas??1)>1?g/(u.vueltas-1):1):u.talla??1,S=Array.isArray(u.radio)?k(u.radio[0],u.radio[1],v):u.radio??.02,w=(u.sube??0)+(u.escalon??0)*(1-v),b=u.colores?u.colores[p%u.colores.length]:null;n.con(Ef(m,y,S,w,M,(u.tuerce??0)*Ze+(t()-.5)*(u.baila??.12)),()=>(u.forma||ht)(n,{clase:u.clase??Q.petalo,trans:u.trans??.75,brillo:u.brillo??.25,varia:u.varia??.06,pliegue:.05,...u,...s?{cara:at(2,u.cara??2),pasos:at(8,u.pasos??8)}:0,cae:k(u.caeCerrada??-.35,u.cae??.3,i),pinta:b?Ke(b):u.pinta,abre:void 0,radio:void 0,talla:void 0},t,{fino:a}))}})};if(e.sepalos&&c({clase:Q.hoja,trans:.4,brillo:.3,cara:3,pasos:5,...e.sepalos},1),e.tubo){let u=e.tubo;r(2,()=>n.torno(u.lados??20,u.pasos??9,d=>[k(u.radio,u.boca,te(d,u.curva??2))*k(.75,1,i)*(u.panza?te(A(fe*k(.05,u.panza,d)),.6):1),u.largo*d],{col:u.pinta?(d,f)=>u.pinta(d*2-1,f,.5):u.col,dat:[Q.petalo,.75,.25,.5]}))}for(let u of[].concat(e.petalos||[]))c(u,2);if(e.disco){let u=e.disco,d=Math.round(u.n*(s?.24:a<.6?.45:1));r(u.v??3,()=>{n.torno(24,5,f=>[u.radio*A(f*fe*.5)*1,(u.sube??0)+u.alto*O(f*fe*.5)-.012],{col:u.fondo||u.col[0],dat:[Q.tallo,0,.2,.5],voltea:!0});for(let f=0;f<d;f++){let h=Tt((f+.5)/d),p=f*We,v=(u.sube??0)+u.alto*Tt(Le(0,1-h*h)),g=Ie(u.col,we(h+(t()-.5)*.12)),m=(u.talla??.03)*k(.75,1.1,h),x=[O(p)*h*u.radio,v,A(p)*h*u.radio],y=[x[0]*.4,m*1.6,x[2]*.4];n.tubo([[...x,m*.42],[x[0]+y[0]*.5,x[1]+y[1]*.6,x[2]+y[2]*.5,m*.5],[x[0]+y[0]*.8,x[1]+y[1],x[2]+y[2]*.8,m*.12]],s?3:a<.6?4:5,{col:g,dat:[Q.polen,.2,.2,t()]})}})}if(e.columna&&r(3,()=>n.torno(16,8,u=>[k(e.columna.r,e.columna.boca,u*u),e.columna.alto*u],{col:e.columna.col,dat:[Q.petalo,.5,.3,.5]})),e.estambres){let u={...e.estambres,n:Math.ceil(e.estambres.n*(s?.16:a<=.6?.34:a<.85?.62:1))},d=u.antera||{};r(3,()=>{for(let f=0;f<u.n;f++){let h=u.n>1?f/(u.n-1):.5,p=u.espiral?f*We:f/u.n*me+(u.giro||0)*Ze,v=k(3,Array.isArray(u.abre)?k(u.abre[0],u.abre[1],t()):u.abre??25,k(.35,1,i))*Ze,g=u.largo*k(.85,1.1,t()),m=u.espiral?(u.radio??.03)*Tt(h):u.radio??.02,x=(u.sube??0)+(u.escalon??0)*(1-h),y=u.curva??.15,M=D=>[O(p)*(m+A(v)*g*D+y*g*D*D),x+O(v)*g*D-y*g*.4*D*D,A(p)*(m+A(v)*g*D+y*g*D*D)];n.tubo((s?[0,1]:[0,.5,1]).map(D=>[...M(D),(u.grueso??.007)*(s?1.5:1)*k(1,.7,D)]),s?3:4,{col:u.col||"#f3ecc9",dat:[Q.petalo,.5,.2,.5]});let S=M(1),w=d.largo??.05,b=d.grueso??.013,T=d.cruza?[-A(p),.15,O(p)]:nt([O(p)*A(v),O(v),A(p)*A(v)]);n.tubo((s?[-.6,0,.6]:[-.5,-.3,.3,.5]).map((D,N)=>[S[0]+T[0]*w*D,S[1]+T[1]*w*D,S[2]+T[2]*w*D,b*(s?N%2?1.9:.3:N%3?1:.35)]),s?3:5,{col:d.col||"#e3b23a",dat:[Q.polen,.1,.2,t()]})}})}if(e.pistilo){let u=e.pistilo;r(4,()=>{if(u.cono){let v=Math.ceil(u.cono.n*(a<=.6?.4:1));for(let g=0;g<v;g++){let m=g/v,x=g*We,y=(u.sube??0)+u.cono.alto*m,M=u.cono.r*A(fe*k(.5,.97,m)),S=[O(x)*M,y,A(x)*M],w=[O(x)*.8,.8,A(x)*.8],b=u.cono.talla*(a<=.6?1.5:1);n.tubo([[...S,b*.5],[S[0]+w[0]*b*.8,S[1]+w[1]*b*.6,S[2]+w[2]*b*.8,b*.42],[S[0]+w[0]*b*1.5,S[1]+w[1]*b*1.8,S[2]+w[2]*b*1.5,b*.1]],5,{col:u.col||"#a8b05a",dat:[Q.piel,.3,.4,t()]})}return}let d=u.sube??0,f=u.ovario;f&&n.torno(12,7,v=>[f.r*A(fe*k(.04,.93,v)),d+f.alto*v],{col:f.col||"#8fae55",dat:[Q.piel,.25,.45,.5]});let h=d+(f?f.alto*.9:0);u.largo&&n.tubo([[0,h,0,u.grueso??.012],[0,h+u.largo*.6,0,(u.grueso??.012)*.9],[0,h+u.largo,0,u.grueso??.012]],7,{col:u.col||"#c9d58a",dat:[Q.piel,.3,.4,.5]});let p=u.estigma;if(p){let v=p.n??1,g=h+(u.largo||0);if(v===1)n.con(new rt().makeTranslation(0,g,0),()=>n.esfera(p.talla,9,{col:p.col||"#d9c65a",dat:[Q.polen,.1,.5,.5]}));else for(let m=0;m<v;m++){let x=m/v*me,y=p.largo??.04;n.tubo([[0,g-.004,0,p.talla*.8],[O(x)*y*.6,g+y*.4,A(x)*y*.6,p.talla*.8],[O(x)*y,g+y*.35,A(x)*y,p.talla*1.3],[O(x)*y*1.15,g+y*.3,A(x)*y*1.15,p.talla*.4]],5,{col:p.col||"#b6364f",dat:[Q.polen,.2,.4,.5]})}}})}return n}var $n=["#5b7d33","#8bab52"],Ao=(n,e,t={})=>({pie:{largo:.9,grueso:.022,col:"#6b8a3f"},receptaculo:{r:.15,alto:.1,y:-.09,panza:.2,v:1},sepalos:{n:10,vueltas:2,largo:.17,ancho:.38,beta:[.7,1],col:$n,abre:[70,84],radio:.1,sube:-.05,cae:.1},petalos:n,disco:e,...t}),Hp={magnolia:{pie:{largo:.3,grueso:.03,col:"#7d7449"},petalos:[{n:3,vueltas:2,largo:.56,ancho:.62,beta:[1.15,.75],abre:[62,38],cae:-.25,copa:.5,pinta:Ke({base:"#f3e6cf",punta:"#fffaf0",veta:.05}),radio:.04},{n:3,largo:.5,ancho:.58,beta:[1.1,.8],abre:76,cae:.12,copa:.45,giro:60,pinta:Ke({base:"#e9dcc0",punta:"#fffbf4",veta:.05}),radio:.05,sube:-.02}],estambres:{n:70,espiral:!0,radio:.075,largo:.06,abre:[35,75],sube:0,escalon:.06,col:"#d9b7a5",grueso:.008,antera:{largo:.05,grueso:.009,col:"#e8cfae"}},pistilo:{sube:.05,col:"#a9b45c",cono:{n:46,alto:.17,r:.05,talla:.022}}},nenufar:{petalos:[{n:26,espiral:!0,largo:.46,ancho:.3,beta:[1,1.05],abre:[30,82],talla:[.72,1.02],radio:[.05,.075],escalon:.03,cae:-.18,copa:.55,pinta:Ke({base:"#f7dfe6",punta:"#fffdfb"})}],sepalos:{n:4,largo:.47,ancho:.36,beta:[.9,.95],col:["#5d7434","#a4a769"],abre:88,radio:.07,sube:-.02,cae:-.1,copa:.3},estambres:{n:60,espiral:!0,radio:.1,largo:.12,abre:[8,48],col:"#f0b52c",grueso:.011,curva:-.25,antera:{largo:.075,grueso:.01,col:"#f5c33a"},sube:.02},pistilo:{sube:0,ovario:{r:.075,alto:.07,col:"#e6b33a"}}},williamsonia:{petalos:[{n:14,espiral:!0,largo:.5,ancho:.27,beta:[.8,1.1],abre:[36,82],talla:[.72,1],radio:.06,clase:Q.petalo,trans:.4,brillo:.2,cae:.05,copa:.4,pinta:Ke({base:"#8f4d38",punta:"#e3b88c",veta:.12,orilla:"#f0d2a6"})}],pistilo:{sube:-.01,col:"#c98f4e",cono:{n:110,alto:.17,r:.12,talla:.02}}},jacaranda:{pie:{largo:.25,grueso:.02,col:"#7d6a5c"},sepalos:{n:5,largo:.09,ancho:.6,beta:[.6,1],col:["#5d3f6b","#7a568c"],abre:14,radio:.05,sube:-.03},tubo:{largo:.62,radio:.05,boca:.21,curva:1.5,pinta:(n,e)=>Ie(["#6b47b4","#7a5cc6","#6f57c4"],e)},petalos:{n:5,largo:.27,ancho:.95,beta:[.7,.6],abre:66,radio:.2,sube:.6,cae:.55,onda:.09,pinta:Ke({base:"#6a50c0",punta:"#8b73da",veta:.1})},estambres:{n:4,largo:.5,abre:7,sube:.12,col:"#efe9ff",antera:{largo:.07,col:"#f3e6b8"}},pistilo:{sube:.05,largo:.55,col:"#e9dcf5",estigma:{talla:.018}}},cempasuchil:Ao({n:170,espiral:!0,largo:.3,ancho:.62,beta:[1.5,.35],abre:[8,104],talla:[.5,1.08],radio:[0,.17],escalon:.2,cae:.45,onda:.13,pliegue:.35,muesca:.1,pasos:5,cara:4,pinta:Ke({base:"#cf5c02",punta:"#f08205",garganta:"#a94402"})},null,{receptaculo:{r:.17,alto:.24,y:-.25,panza:.1,v:1,col:"#6f8f3f"},sepalos:null,pie:{largo:1.1,grueso:.03,col:"#718c41"}}),dalia:Ao({n:120,espiral:!0,largo:.4,ancho:.42,beta:[1.1,.8],abre:[6,100],talla:[.32,1.08],radio:[0,.1],escalon:.16,cae:-.15,copa:.9,pliegue:.1,pasos:6,cara:4,pinta:Ke({base:"#7d0f3c",punta:"#d3245f",orilla:"#ea5c86"})},null),daliaSilvestre:Ao({n:8,largo:.42,ancho:.6,beta:[1.1,.6],abre:84,radio:.09,cae:.12,onda:.05,copa:.2,pinta:Ke({base:"#9d1530",punta:"#d3283d",veta:.1})},{n:90,radio:.105,alto:.05,col:["#8d5a10","#e2a41c","#f4c13a"],talla:.018}),girasol:Ao({n:17,vueltas:2,largo:.27,ancho:.36,beta:[.8,1],abre:[76,90],radio:.24,cae:.18,onda:.05,pinta:Ke({base:"#e08a07",punta:"#ffc31f",veta:.12})},{n:620,radio:.26,alto:.035,col:["#4b2d12","#5a3413","#8a5316","#d39a22"],talla:.013,fondo:"#3a2411"},{sepalos:{n:14,vueltas:2,largo:.17,ancho:.5,beta:[.6,1.1],col:$n,abre:[88,100],radio:.22,sube:-.03,cae:.2},receptaculo:{r:.26,alto:.09,y:-.075,v:1},pie:{largo:1.4,grueso:.035,col:"#7d9448"}}),margarita:Ao({n:21,largo:.33,ancho:.24,beta:[.7,.5],abre:86,radio:.13,cae:.15,pinta:Ke({base:"#f0ecd8",punta:"#ffffff"})},{n:190,radio:.14,alto:.06,col:["#c8860e","#f2b61d","#f8cf4c"],talla:.014}),rosa:{pie:{largo:1,grueso:.03,col:"#6b8240"},receptaculo:{r:.07,alto:.12,y:-.12,col:"#7a9447",v:1},sepalos:{n:5,largo:.34,ancho:.26,beta:[.6,1.4],col:$n,abre:112,radio:.05,sube:-.02,cae:.5},petalos:[{n:34,espiral:!0,largo:.4,ancho:.98,beta:[.95,.42],abre:[2,74],talla:[.6,1.06],radio:[0,.05],escalon:.02,cae:.3,copa:1.15,onda:.05,pasos:9,cara:7,pinta:Ke({base:"#b31438",punta:"#e23a5c",veta:.05})}],estambres:{n:26,espiral:!0,radio:.03,largo:.12,abre:[5,40],col:"#e8cf7a",antera:{largo:.02,col:"#d99e22"}}},tulipan:{pie:{largo:1.5,grueso:.045,col:"#8aa65b"},petalos:[{n:3,vueltas:2,largo:.78,ancho:.62,beta:[.75,.62],abre:[13,17],radio:.07,cae:-.62,caeCerrada:-.8,copa:.85,pasos:10,cara:6,pinta:Ke({base:"#f3c338",punta:"#e23a2e",veta:.08,orilla:"#f2703f"})}],estambres:{n:6,largo:.24,abre:12,radio:.04,col:"#3a2540",grueso:.016,antera:{largo:.13,grueso:.018,col:"#2a1a33"}},pistilo:{ovario:{r:.05,alto:.24,col:"#a9bd63"},estigma:{n:3,talla:.018,largo:.05,col:"#e3d38a"}}},hibisco:{pie:{largo:.4,grueso:.025},sepalos:{n:5,largo:.24,ancho:.42,beta:[.6,1.1],col:$n,abre:78,radio:.03,copa:.4,sube:-.05},petalos:{n:5,largo:.52,ancho:.95,beta:[1.25,.5],abre:64,radio:.03,cae:.42,onda:.07,tuerce:14,pasos:10,cara:7,pinta:Ke({base:"#8a0d24",garganta:"#4d0616",punta:"#ea2f3d",veta:.16})},columna:{r:.034,boca:.021,alto:.47,col:"#e58d97"},estambres:{n:54,espiral:!0,radio:.026,largo:.062,abre:[58,96],sube:.45,escalon:-.22,curva:0,col:"#f7d9d0",grueso:.0038,antera:{largo:.02,grueso:.0095,col:"#f2c531"}},pistilo:{largo:.56,grueso:.011,col:"#f0b7b0",estigma:{n:5,talla:.012,largo:.05,col:"#c01e35"}}},pasiflora:{pie:{largo:.4,grueso:.018},sepalos:{n:5,largo:.45,ancho:.36,beta:[.8,.8],abre:88,radio:.04,giro:36,sube:-.012,pinta:Ke({base:"#dfe8c8",punta:"#eef0e0"}),clase:Q.petalo,copa:.3},petalos:{n:5,largo:.44,ancho:.34,beta:[.8,.75],abre:86,radio:.04,copa:.3,pinta:Ke({base:"#f1e9f3",punta:"#ffffff"})},corona:{n:84,vueltas:2,largo:.36,col:["#3d1550","#5b2a86","#f4eefc","#6f55c9","#5144b8"]},estambres:{n:5,largo:.13,abre:72,sube:.12,curva:.05,grueso:.013,col:"#a9b86a",antera:{largo:.11,grueso:.017,col:"#d9cf6c",cruza:!0}},pistilo:{sube:.02,largo:.1,grueso:.02,col:"#a4b765",ovario:{r:.034,alto:.09,col:"#8fa858"},estigma:{n:3,talla:.014,largo:.13,col:"#7d2a4d"}}},amapola:{pie:{largo:1.2,grueso:.018,col:"#7f9350"},petalos:[{n:2,vueltas:2,largo:.48,ancho:1.35,beta:[.75,.38],abre:[56,70],radio:.02,cae:.1,copa:.5,onda:.1,pasos:9,cara:8,trans:.95,pinta:Ke({base:"#c51d12",garganta:"#2a0a14",punta:"#f0381c",veta:.12})}],estambres:{n:60,espiral:!0,radio:.05,largo:.12,abre:[18,62],col:"#3b2440",antera:{largo:.03,grueso:.009,col:"#2d1c3a"}},pistilo:{ovario:{r:.055,alto:.1,col:"#9bab62"},estigma:{talla:.05,col:"#6f5a52"}}},lirio:{pie:{largo:.6,grueso:.022,col:"#7d9a4a"},petalos:[{n:3,vueltas:2,largo:.6,ancho:.32,beta:[.95,.95],abre:[58,50],radio:.025,cae:.85,copa:.25,onda:.04,pasos:11,cara:5,pinta:Ke({base:"#f5b9c9",garganta:"#d8e0a0",punta:"#fbeff1",pecas:"#9b1f48",veta:.05})}],estambres:{n:6,largo:.46,abre:27,radio:.02,curva:.3,col:"#cfe0a3",grueso:.009,antera:{largo:.1,grueso:.014,col:"#a8481b",cruza:!0}},pistilo:{largo:.54,grueso:.013,col:"#bcd08a",estigma:{talla:.024,col:"#7a3b52"}}},cerezo:{pie:{largo:.7,grueso:.015,col:"#7f8f4a"},sepalos:{n:5,largo:.2,ancho:.45,beta:[.6,1],col:["#8a4a4a","#a8685c"],abre:82,radio:.03,giro:36,sube:-.025},petalos:{n:5,largo:.45,ancho:.86,beta:[1,.45],abre:72,radio:.03,cae:-.12,copa:.45,muesca:.16,onda:.04,pinta:Ke({base:"#ea7ba3",punta:"#fbd5e2",garganta:"#c93f6e"})},estambres:{n:26,largo:.25,abre:[12,52],col:"#f9dbe3",grueso:.006,antera:{largo:.028,grueso:.011,col:"#e8b440"}},pistilo:{largo:.22,grueso:.009,col:"#d5dc98",estigma:{talla:.014}}},manzano:{pie:{largo:.5,grueso:.016},sepalos:{n:5,largo:.2,ancho:.4,beta:[.6,1.1],col:$n,abre:74,radio:.03,giro:36},petalos:{n:5,largo:.45,ancho:.78,beta:[1.05,.5],abre:72,radio:.035,cae:-.1,copa:.5,onda:.05,pinta:Ke({base:"#fff9f7",punta:"#fbe2e8",orilla:"#f3b9c9"})},estambres:{n:20,largo:.2,abre:[14,44],col:"#fbf7e2",grueso:.007,antera:{largo:.035,grueso:.013,col:"#efc64a"}},pistilo:{largo:.17,col:"#d5dc98",estigma:{n:5,talla:.008,largo:.03,col:"#cbd488"}}},azahar:{pie:{largo:.35,grueso:.02},sepalos:{n:5,largo:.1,ancho:.8,beta:[.6,.8],col:$n,abre:92,radio:.04,sube:-.03,cae:-.5},petalos:{n:5,largo:.5,ancho:.36,beta:[.75,.85],abre:76,radio:.045,cae:.4,copa:.4,brillo:.5,pinta:Ke({base:"#fbf8ea",punta:"#ffffff"})},estambres:{n:20,largo:.22,abre:14,radio:.05,col:"#ffffff",grueso:.013,curva:0,antera:{largo:.055,grueso:.016,col:"#f0b92c"}},pistilo:{ovario:{r:.045,alto:.08,col:"#9cb95a"},largo:.16,grueso:.02,col:"#e6e9b5",estigma:{talla:.036,col:"#e8c63c"}}},framboyan:{pie:{largo:.5,grueso:.02,col:"#a4453a"},sepalos:{n:5,largo:.3,ancho:.34,beta:[.7,1],abre:96,radio:.03,giro:36,cae:.4,col:["#b3372c","#8f2a26"]},petalos:{n:5,largo:.5,ancho:.72,beta:[2.4,.45],abre:76,radio:.03,cae:.2,onda:.11,colores:[{base:"#f0a56a",punta:"#f7cfa2",veta:.4,pecas:"#c8230f"},{base:"#cc1d08",punta:"#ea3b17"},{base:"#cc1d08",punta:"#ea3b17"},{base:"#c01605",punta:"#e23110"},{base:"#cc1d08",punta:"#ea3b17"}]},estambres:{n:10,largo:.42,abre:[24,42],curva:.35,col:"#d6402e",grueso:.009,antera:{largo:.04,col:"#5a2a20"}},pistilo:{largo:.4,grueso:.012,col:"#b8c26a",estigma:{talla:.012}}},bugambilia:{petalos:{n:3,largo:.52,ancho:.78,beta:[.62,.85],abre:38,radio:.02,cae:.2,copa:.35,clase:Q.hoja,trans:.95,brillo:.15,pinta:Ke({base:"#c21a78",punta:"#ea4bb0",veta:.04})},florecitas:{n:3,largo:.34,radio:.014,boca:.052,col:["#d98aa8","#fdf6e3"]}},nochebuena:{petalos:[{n:7,vueltas:2,largo:.52,ancho:.44,beta:[.95,1.15],abre:[70,88],talla:[.66,1],radio:.05,cae:.24,clase:Q.hoja,trans:.6,brillo:.3,onda:.05,pinta:Ke({base:"#b30c1c",punta:"#e01f2b"})}],disco:{n:14,radio:.09,alto:.03,col:["#f0c030","#a4b33a","#c9a62c"],talla:.036,fondo:"#6f8f3a"}},alcatraz:{especial:"alcatraz"},paraiso:{especial:"paraiso"},orquidea:{especial:"orquidea"},frijol:{especial:"papilionada",caliz:"#7f9a4e",bandera:{largo:.5,ancho:1.1,base:"#c9a6dc",punta:"#f1e6f6",veta:.18,abre:62},alas:{largo:.42,ancho:.62,base:"#b58ad0",punta:"#dcc3ea"},quilla:"#e8dcef"},colorin:{especial:"papilionada",caliz:"#7a3b2c",bandera:{largo:1.05,ancho:.24,base:"#b8140f",punta:"#e8341f",veta:.1,abre:12,copa:1.5},alas:{largo:.16,ancho:.5,base:"#c9584a",punta:"#e08a78"},quilla:"#d98a7c",corta:.42},cactus:{receptaculo:{r:.11,alto:.2,y:-.18,col:"#6f8a4a",v:1},petalos:[{n:30,espiral:!0,largo:.44,ancho:.32,beta:[1.2,.6],abre:[26,74],talla:[.75,1.05],radio:.05,escalon:.03,cae:.12,copa:.4,brillo:.5,pinta:Ke({base:"#f0a01e",punta:"#ffd53a",garganta:"#d9661a"})}],estambres:{n:80,espiral:!0,radio:.07,largo:.16,abre:[4,40],col:"#f8e7a0",grueso:.005,antera:{largo:.022,grueso:.009,col:"#f3cf45"}},pistilo:{largo:.24,grueso:.016,col:"#d8dc8a",estigma:{n:7,talla:.013,largo:.05,col:"#8fb24a"}}},saguaro:{receptaculo:{r:.12,alto:.34,y:-.3,col:"#7f9455",v:1},petalos:[{n:34,espiral:!0,largo:.36,ancho:.42,beta:[1.1,.5],abre:[50,98],talla:[.85,1.05],radio:.12,escalon:.02,cae:.3,copa:.25,brillo:.4,pinta:Ke({base:"#f1edd0",punta:"#ffffff"})}],estambres:{n:120,espiral:!0,radio:.13,largo:.11,abre:[2,30],col:"#fbf3c6",grueso:.005,antera:{largo:.02,grueso:.009,col:"#f0cf52"}},pistilo:{largo:.2,grueso:.018,col:"#dfe0a0",estigma:{n:9,talla:.012,largo:.05,col:"#c8d489"}}},calabaza:{pie:{largo:.4,grueso:.035},sepalos:{n:5,largo:.28,ancho:.16,beta:[.6,1.4],col:$n,abre:38,radio:.05},petalos:{n:5,largo:.62,ancho:.8,beta:[.55,.85],abre:34,radio:.05,cae:.7,copa:.55,onda:.07,pasos:10,cara:6,pinta:Ke({base:"#e9a21a",punta:"#ffc52c",veta:.15,garganta:"#b9b53a"})},estambres:{n:3,largo:.2,abre:3,col:"#f2d27a",grueso:.026,antera:{largo:.13,grueso:.036,col:"#f0a71c"}}},jitomate:{pie:{largo:.5,grueso:.022},sepalos:{n:5,largo:.4,ancho:.18,beta:[.6,1.3],col:$n,abre:97,radio:.03,giro:36,cae:.2,sube:-.025},petalos:{n:5,largo:.48,ancho:.34,beta:[.6,1.2],abre:92,radio:.03,cae:.5,pinta:Ke({base:"#f0c01c",punta:"#ffdd3c"})},estambres:{n:6,largo:.05,abre:2,radio:.028,col:"#f5cf30",grueso:.02,antera:{largo:.28,grueso:.026,col:"#f3b71c"},sube:.08,curva:0},pistilo:{largo:.3,grueso:.008,col:"#a7bf58",estigma:{talla:.014,col:"#7f9d3a"}}},papa:{pie:{largo:.5,grueso:.022},sepalos:{n:5,largo:.26,ancho:.2,beta:[.6,1.3],col:$n,abre:92,radio:.03,giro:36,sube:-.03},petalos:{n:5,largo:.44,ancho:1,beta:[.6,.7],abre:84,radio:.02,cae:.12,pliegue:.2,pinta:Ke({base:"#cfc6ea",punta:"#a892d6",garganta:"#e9e6c2"})},estambres:{n:5,largo:.05,abre:3,radio:.03,col:"#e9b41c",grueso:.02,antera:{largo:.2,grueso:.034,col:"#f0a91a"},sube:.06,curva:0},pistilo:{largo:.27,grueso:.01,col:"#a7bf58",estigma:{talla:.016,col:"#6f9133"}}},fresa:{pie:{largo:.6,grueso:.018},sepalos:{n:10,largo:.3,ancho:.34,beta:[.6,1.1],col:$n,abre:86,radio:.05},petalos:{n:5,largo:.36,ancho:.98,beta:[.95,.4],abre:82,radio:.12,copa:.35,pinta:Ke({base:"#f6f3dc",punta:"#ffffff"})},estambres:{n:22,largo:.09,abre:[30,60],radio:.11,col:"#f3e39a",antera:{largo:.035,grueso:.014,col:"#e9b22c"}},pistilo:{col:"#d9d35a",cono:{n:90,alto:.1,r:.09,talla:.012}}},ceiba:{pie:{largo:.35,grueso:.03,col:"#7d7a45"},sepalos:{n:5,largo:.2,ancho:.72,beta:[.5,.6],col:["#6f7a3c","#9aa35c"],abre:20,radio:.055,copa:.5},petalos:{n:5,largo:.54,ancho:.36,beta:[1.1,.7],abre:68,radio:.04,cae:.4,copa:.35,brillo:.15,pinta:Ke({base:"#f3e2bd",punta:"#eab0b4",veta:.08})},estambres:{n:5,largo:.46,abre:[22,28],col:"#f3e9cf",grueso:.014,curva:.08,antera:{largo:.08,grueso:.022,col:"#d99f3a",cruza:!0}},pistilo:{ovario:{r:.04,alto:.07},largo:.44,grueso:.012,col:"#ead9a8",estigma:{talla:.022,col:"#e08a9a"}}},cacao:{pie:{largo:.55,grueso:.018,col:"#c98f7d"},sepalos:{n:5,giro:36,largo:.5,ancho:.3,beta:[.7,1.2],col:["#f3d9d2","#e9b7b4"],clase:Q.petalo,trans:.8,abre:88,radio:.04,cae:.12},petalos:{n:5,largo:.3,ancho:.42,beta:[.9,.5],abre:44,radio:.06,cae:1,copa:1.1,pinta:Ke({base:"#8d2f45",punta:"#f2d98a",garganta:"#b5405a"})},estambres:{n:5,giro:36,largo:.32,abre:7,radio:.05,col:"#8d1d3a",grueso:.014,antera:{largo:.03,grueso:.006,col:"#7d1c34"}},pistilo:{ovario:{r:.035,alto:.07,col:"#e9e0b8"},largo:.1,grueso:.01,estigma:{n:5,talla:.007,largo:.03,col:"#f4efd8"}}},palma:{petalos:[{n:3,largo:.15,ancho:.85,beta:[.6,.6],abre:46,radio:.06,brillo:.5,copa:.4,pinta:Ke({base:"#cfc489",punta:"#e8dfae"})},{n:3,giro:60,largo:.5,ancho:.46,beta:[.7,.8],abre:58,radio:.05,brillo:.6,cae:-.1,copa:.35,pinta:Ke({base:"#dccf8b",punta:"#f6efc9"})}],estambres:{n:6,largo:.2,abre:26,col:"#f3ecc9",grueso:.014,antera:{largo:.16,grueso:.022,col:"#e7c257"}},pistilo:{ovario:{r:.03,alto:.05},largo:.04,estigma:{n:3,talla:.008,largo:.03,col:"#cfd08a"}}},mangle:{pie:{largo:.5,grueso:.03,col:"#8a9a55"},sepalos:{n:4,largo:.46,ancho:.36,beta:[.6,1.2],col:["#d2c97e","#efe6a9"],abre:72,radio:.06,cae:.1,brillo:.6},petalos:{n:4,giro:45,largo:.34,ancho:.2,beta:[.7,1],abre:62,radio:.05,cae:.5,copa:.6,onda:.08,pinta:Ke({base:"#f4efdb",punta:"#e9ddc0"})},estambres:{n:8,largo:.1,abre:26,radio:.05,col:"#f2ebc8",antera:{largo:.13,grueso:.02,col:"#e6c25a"}},pistilo:{ovario:{r:.055,alto:.08,col:"#b9bf6a"},largo:.12,estigma:{n:2,talla:.01,largo:.03,col:"#8f9a4a"}}},platano:{receptaculo:{r:.06,alto:.44,y:-.42,col:"#a9bf66",v:4},petalos:[{n:5,largo:.46,ancho:.32,beta:[.35,.5],abre:9,radio:.055,cae:.5,copa:.5,pinta:Ke({base:"#f3ecc6",punta:"#f0a83a"})},{n:1,giro:180,largo:.32,ancho:.72,beta:[.6,.6],abre:24,radio:.09,copa:.5,trans:1,brillo:.6,pinta:Ke({base:"#fbf7ea",punta:"#ffffff"})}],estambres:{n:5,largo:.4,abre:6,radio:.035,col:"#f5eed2",antera:{largo:.14,grueso:.014,col:"#c99a6a"}},pistilo:{largo:.46,grueso:.022,col:"#f6efcf",estigma:{talla:.045,col:"#e9c95a"}}},pina:{receptaculo:{r:.13,alto:.24,y:-.2,col:"#b5693f",v:4},sepalos:{n:3,largo:.24,ancho:.8,beta:[.6,.9],col:["#b84a3c","#e08a6a"],abre:24,radio:.09,copa:.5},petalos:{n:3,giro:60,largo:.64,ancho:.34,beta:[.6,.7],abre:20,radio:.045,cae:.6,copa:.7,pinta:Ke({base:"#f3eef6",punta:"#6a3fa8"})},estambres:{n:6,largo:.4,abre:7,col:"#f0e9f2",antera:{largo:.07,grueso:.013,col:"#e9d08a"}},pistilo:{largo:.46,grueso:.012,col:"#efe8f3",estigma:{n:3,talla:.008,largo:.04,col:"#b9a2da"}}},maguey:{receptaculo:{r:.075,alto:.48,y:-.46,col:"#8fa35a",v:4},petalos:{n:6,largo:.34,ancho:.3,beta:[.5,.7],abre:16,radio:.055,copa:.6,cae:.1,pinta:Ke({base:"#b9bf5a",punta:"#efcf4a"})},estambres:{n:6,largo:.78,abre:15,radio:.04,col:"#e9d77a",grueso:.013,curva:.06,antera:{largo:.2,grueso:.018,col:"#e6b02c",cruza:!0}},pistilo:{largo:.7,grueso:.016,col:"#cfd07a",estigma:{talla:.022,col:"#e3d99a"}}},arce:{pie:{largo:.9,grueso:.011,col:"#b9b56a"},sepalos:{n:5,largo:.3,ancho:.62,beta:[.6,.7],col:["#c9c45e","#e6df8a"],clase:Q.petalo,trans:.8,abre:26,radio:.06,copa:.4},estambres:{n:8,largo:.42,abre:[10,26],col:"#e9e4a9",grueso:.009,antera:{largo:.07,grueso:.018,col:"#d9a92c"}},pistilo:{ovario:{r:.05,alto:.07,col:"#a3ae55"},largo:.16,grueso:.01,estigma:{n:2,talla:.008,largo:.1,col:"#d8d08a"}}},baobab:{pie:{largo:.6,grueso:.035,col:"#7f8a55"},sepalos:{n:5,largo:.46,ancho:.44,beta:[.6,.8],col:["#6f7f4a","#cdbf95"],abre:122,radio:.06,cae:.5,copa:.2},petalos:{n:5,giro:36,largo:.52,ancho:.88,beta:[.9,.5],abre:98,radio:.05,cae:.35,copa:.3,onda:.07,pinta:Ke({base:"#efe8d0",punta:"#fffdf4"})},columna:{r:.05,boca:.075,alto:.26,col:"#f4eed6"},estambres:{n:170,espiral:!0,radio:.075,sube:.24,largo:.2,abre:[4,98],col:"#fbf6e2",grueso:.005,antera:{largo:.022,grueso:.009,col:"#e3b95a"}},pistilo:{largo:.66,grueso:.012,col:"#f0ead0",estigma:{n:7,talla:.009,largo:.05,col:"#e9dfb6"}}},chile:{pie:{largo:.5,grueso:.026},sepalos:{n:5,largo:.14,ancho:.7,beta:[.5,.8],col:$n,abre:98,radio:.045,giro:36,sube:-.035,cae:.7},petalos:{n:5,largo:.48,ancho:.46,beta:[.55,1],abre:84,radio:.03,cae:.25,pliegue:.12,pinta:Ke({base:"#f6f5e2",punta:"#ffffff",garganta:"#dfe6b0"})},estambres:{n:5,largo:.1,abre:22,radio:.04,col:"#eee9dc",grueso:.012,antera:{largo:.13,grueso:.028,col:"#6f7fb0"}},pistilo:{ovario:{r:.05,alto:.09},largo:.16,grueso:.012,col:"#dfe3ae",estigma:{talla:.02,col:"#9cab4a"}}},aguacate:{pie:{largo:.35,grueso:.026,col:"#a3b06a"},petalos:{n:3,vueltas:2,largo:.46,ancho:.42,beta:[.7,.85],abre:72,radio:.05,cae:.12,copa:.3,pinta:Ke({base:"#b9c46a",punta:"#e6e8a9"})},estambres:{n:9,largo:.24,abre:[14,44],radio:.05,col:"#e3e3a4",grueso:.012,antera:{largo:.075,grueso:.02,col:"#e0b03a"}},pistilo:{ovario:{r:.055,alto:.1,col:"#a9bd5e"},largo:.15,grueso:.012,estigma:{talla:.02,col:"#f1ecc2"}}},mango:{pie:{largo:.4,grueso:.022,col:"#c08a6a"},sepalos:{n:5,giro:36,largo:.24,ancho:.6,beta:[.6,.9],col:["#a9b05a","#d8d08a"],abre:78,radio:.05},petalos:{n:5,largo:.46,ancho:.42,beta:[.9,.8],abre:74,radio:.05,cae:.45,copa:.25,pinta:Ke({base:"#e9b04a",punta:"#fbf0d8",veta:.3,garganta:"#d9793a"})},estambres:{n:1,giro:20,largo:.26,abre:22,col:"#f0d9d0",grueso:.014,antera:{largo:.07,grueso:.03,col:"#b03a5a"}},pistilo:{ovario:{r:.085,alto:.12,col:"#c9cf5e"},largo:.17,grueso:.012,estigma:{talla:.012,col:"#efe9b0"}}},lobelia:{pie:{largo:.3,grueso:.018,col:"#7a4a3a"},receptaculo:{r:.075,alto:.14,y:-.12,col:"#7f8f4a",v:1},sepalos:{n:5,largo:.3,ancho:.14,beta:[.5,1.3],col:["#6d7f3c","#a8604a"],abre:34,radio:.06},tubo:{largo:.44,radio:.05,boca:.085,curva:1.6,pinta:(n,e)=>Ie(["#9d0f18","#cf1620","#e0202a"],e)},petalos:[[0,.44,.44,72],[46,.42,.42,74],[-46,.42,.42,74],[138,.4,.17,84],[222,.4,.17,84]].map(([n,e,t,i])=>({n:1,suelto:0,giro:n,largo:e,ancho:t,beta:[.8,.9],abre:i,radio:.07,sube:.4,cae:.35,copa:.2,pinta:Ke({base:"#b80f1c",punta:"#ee2430",veta:.08})})),columna:{r:.022,boca:.024,alto:.84,col:"#c81420"},estambres:{n:5,largo:.05,abre:12,radio:.02,sube:.82,curva:-.2,col:"#8d939c",grueso:.014,antera:{largo:.09,grueso:.02,col:"#7d858f"}},pistilo:{largo:.93,grueso:.01,col:"#e0626a",estigma:{n:2,talla:.014,largo:.03,col:"#f0a9a4"}}},madrono:{pie:{largo:.4,grueso:.035,col:"#b5654a"},sepalos:{n:5,largo:.18,ancho:.7,beta:[.6,.8],col:["#b98a6a","#d9c2a0"],abre:60,radio:.08,sube:-.02},tubo:{largo:.72,radio:.31,boca:.13,curva:3,panza:.62,pasos:14,pinta:(n,e)=>Ie(["#e3c3b0","#efe0d0","#f1e4d6","#e6b8ac"],e)},petalos:{n:5,largo:.17,ancho:.85,beta:[.8,.5],abre:84,radio:.12,sube:.71,cae:.7,pinta:Ke({base:"#e6b8ac",punta:"#f1ddd2"})},estambres:{n:10,largo:.3,abre:14,radio:.09,col:"#f4ecd8",grueso:.018,antera:{largo:.09,grueso:.028,col:"#a8452c"}},pistilo:{ovario:{r:.09,alto:.16,col:"#9db35a"},largo:.42,grueso:.018,estigma:{talla:.03,col:"#c9c06a"}}},cafe:{pie:{largo:.2,grueso:.024},receptaculo:{r:.05,alto:.1,y:-.08,col:"#7d9a4a",v:4},sepalos:{n:5,largo:.06,ancho:.8,beta:[.6,.8],col:$n,abre:60,radio:.04},tubo:{largo:.36,radio:.032,boca:.055,curva:2,col:"#fbf9f0"},petalos:{n:5,largo:.46,ancho:.32,beta:[.8,.9],abre:80,radio:.045,sube:.35,cae:.35,copa:.25,tuerce:12,brillo:.4,pinta:Ke({base:"#ece9da",punta:"#f6f4ec"})},estambres:{n:5,giro:36,largo:.1,abre:40,radio:.05,sube:.36,col:"#ffffff",grueso:.01,antera:{largo:.17,grueso:.013,col:"#e3cf9a"}},pistilo:{largo:.62,grueso:.012,col:"#f6f2dc",estigma:{n:2,talla:.01,largo:.07,col:"#f4efd2"}}},vainilla:{especial:"orquidea",angosta:.62,tinte:{base:"#b9cc78",punta:"#e3eab0",veta:.08},labelo:{base:"#e6cf4e",garganta:"#f0b92c",punta:"#f0eec0",veta:.12,orilla:"#f7f4d0"}},ocotillo:{pie:{largo:.2,grueso:.022,col:"#a84a32"},sepalos:{n:5,largo:.24,ancho:.8,beta:[.7,.6],col:["#a8382a","#d9705a"],abre:10,radio:.08,copa:.6},tubo:{largo:.72,radio:.09,boca:.13,curva:1.4,pinta:(n,e)=>Ie(["#d9381a","#e8421c","#f05a24"],e)},petalos:{n:5,largo:.2,ancho:.8,beta:[.8,.6],abre:112,radio:.12,sube:.7,cae:.7,pinta:Ke({base:"#e8421c",punta:"#f5713a"})},estambres:{n:14,largo:.9,abre:[4,12],radio:.06,sube:.2,curva:.03,col:"#e8563a",grueso:.009,antera:{largo:.08,grueso:.02,col:"#efc23c"}},pistilo:{largo:1,grueso:.009,col:"#e9a08a",estigma:{n:3,talla:.01,largo:.06,col:"#e9c9a0"}}},sabila:{pie:{largo:.2,grueso:.026,col:"#a9a95a"},petalos:{n:3,vueltas:2,largo:.82,ancho:.2,beta:[.5,.7],abre:[5,8],radio:.09,copa:.7,cae:.12,pinta:Ke({base:"#f0b52c",punta:"#f6dc5c",veta:.14,orilla:"#dfe08a"})},estambres:{n:6,largo:.92,abre:4,radio:.035,curva:.02,col:"#f3e9a8",grueso:.012,antera:{largo:.08,grueso:.024,col:"#d9791f"}},pistilo:{ovario:{r:.05,alto:.2,col:"#a9b85a"},largo:.78,grueso:.012,col:"#f0e6a0",estigma:{talla:.018,col:"#f4e9a0"}}},cazahuate:{pie:{largo:.3,grueso:.024,col:"#9aa06a"},sepalos:{n:5,largo:.2,ancho:.7,beta:[.7,.6],col:["#7d8a4e","#b5b98a"],abre:16,radio:.05,copa:.5},tubo:{largo:.42,radio:.05,boca:.2,curva:2.4,pinta:(n,e)=>Ie(["#c9c694","#dcd9bc","#e6e3d2"],e)},petalos:{n:5,largo:.36,ancho:1.28,beta:[.55,.42],abre:72,radio:.18,sube:.4,cae:.3,onda:.05,muesca:.06,pinta:Ke({base:"#dfdcc8",punta:"#f1efe6",veta:.08})},estambres:{n:5,largo:.36,abre:12,radio:.03,col:"#f6f2e2",grueso:.011,antera:{largo:.08,grueso:.018,col:"#efe3b0"}},pistilo:{largo:.46,grueso:.011,col:"#f3efd8",estigma:{n:2,talla:.024,largo:.02,col:"#f0ead0"}}},plumeria:{pie:{largo:.35,grueso:.024,col:"#b5705a"},sepalos:{n:5,largo:.06,ancho:.8,beta:[.6,.8],col:["#a8604a","#c98a6a"],abre:40,radio:.04},tubo:{largo:.24,radio:.032,boca:.055,curva:1.4,pinta:(n,e)=>Ie(["#e9a08a","#f3c9a0"],e)},petalos:{n:5,suelto:0,largo:.5,ancho:.62,beta:[.9,.62],abre:70,radio:.04,sube:.22,cae:.3,copa:.18,tuerce:24,brillo:.35,pasos:10,cara:6,pinta:Ke({base:"#f7b91e",garganta:"#f0940f",punta:"#fdf6f2",orilla:"#f08fae"})}},camelia:{sepalos:{n:6,largo:.17,ancho:.95,beta:[.9,.5],col:["#6f8a3c","#a5ab6a"],abre:60,radio:.05,sube:-.04,copa:.5},petalos:{n:6,largo:.52,ancho:.98,beta:[.85,.42],abre:58,radio:.05,cae:.12,copa:.55,muesca:.1,onda:.04,pasos:10,cara:7,brillo:.4,pinta:Ke({base:"#a80f24",punta:"#dc2440",veta:.08})},columna:{r:.09,boca:.105,alto:.2,col:"#f6ead0"},estambres:{n:90,espiral:!0,radio:.1,sube:.19,largo:.1,abre:[0,26],curva:0,col:"#f9f0d6",grueso:.007,antera:{largo:.035,grueso:.014,col:"#f0b41c"}},pistilo:{ovario:{r:.05,alto:.1},largo:.22,grueso:.014,estigma:{n:3,talla:.01,largo:.05,col:"#e3e0a0"}}},mirasol:Ao({n:8,largo:.42,ancho:.72,beta:[.8,.32],abre:84,radio:.08,cae:.12,muesca:.1,pliegue:.16,onda:.04,pasos:9,cara:6,pinta:Ke({base:"#c2328a",punta:"#ee86c4",veta:.2,garganta:"#96206a"})},{n:90,radio:.1,alto:.05,col:["#b5760e","#eab020","#f8cf3c"],talla:.018},{pie:{largo:1.3,grueso:.014,col:"#7d9a4a"},receptaculo:{r:.09,alto:.07,y:-.06,panza:.2,v:1}}),mirasolBlanco:Ao({n:8,largo:.42,ancho:.72,beta:[.8,.32],abre:84,radio:.08,cae:.12,muesca:.1,pliegue:.16,onda:.04,pasos:9,cara:6,pinta:Ke({base:"#f3e3ee",punta:"#ffffff",veta:.08})},{n:90,radio:.1,alto:.05,col:["#b5760e","#eab020","#f8cf3c"],talla:.018}),tigridia:{pie:{largo:.5,grueso:.026,col:"#7f9a4a"},petalos:[{n:3,suelto:0,largo:.54,ancho:.86,beta:[.5,.55],abre:74,radio:.03,cae:.55,copa:.45,pasos:12,cara:8,pinta:Ke({base:"#f0a83e",garganta:"#f3e6a8",punta:"#de1c16",pecas:"#9c0f1a"})},{n:3,suelto:0,giro:60,largo:.27,ancho:.8,beta:[.6,.7],abre:60,radio:.03,cae:.7,copa:.5,pasos:8,cara:6,pinta:Ke({base:"#f6e6a4",punta:"#f0b93a",pecas:"#9d1220"})}],columna:{r:.02,boca:.022,alto:.4,col:"#e8705a"},estambres:{n:3,largo:.05,abre:24,radio:.02,sube:.38,col:"#e8705a",grueso:.014,antera:{largo:.16,grueso:.018,col:"#f0c22c"}},pistilo:{largo:.44,grueso:.01,col:"#e9a08a",estigma:{n:6,talla:.008,largo:.07,col:"#e8563a"}}},tejocote:{pie:{largo:.45,grueso:.02},sepalos:{n:5,giro:36,largo:.2,ancho:.42,beta:[.6,1.1],col:$n,abre:80,radio:.06},petalos:{n:5,largo:.42,ancho:1,beta:[.95,.42],abre:76,radio:.06,cae:-.08,copa:.5,onda:.05,pinta:Ke({base:"#f6f2e2",punta:"#ffffff"})},estambres:{n:18,largo:.26,abre:[22,52],radio:.06,col:"#fbf7e6",grueso:.009,antera:{largo:.045,grueso:.018,col:"#d97a8a"}},pistilo:{ovario:{r:.08,alto:.07},largo:.14,grueso:.014,estigma:{n:4,talla:.012,largo:.04,col:"#cbd488"}}},sauce:{especial:"amento",largo:.86,n:120,radio:.05,bractea:["#6d6a4a","#d9dcc0"],pelo:!0,filamento:.13,anteras:2,antera:"#f0c52e",hembra:2,sube:!0},encino:{especial:"amento",largo:1.05,n:34,radio:.02,bractea:["#8f8a4a","#c9c06a"],filamento:.05,anteras:6,antera:"#e3c04a",hembra:3},abedul:{especial:"amento",largo:.95,n:130,radio:.05,bractea:["#8a6a3a","#c9a85a"],filamento:.05,anteras:3,antera:"#edc93e",hembra:2},liquidambar:{especial:"amento",sube:!0,largo:.62,n:90,radio:.075,bractea:["#8a9a4a","#c9c86a"],filamento:.035,anteras:2,antera:"#d9b23a",hembra:14},amaranto:{especial:"amento",sube:!0,largo:.95,n:170,radio:.1,bractea:["#8d1248","#d62f74"],filamento:.03,anteras:1,antera:"#ecc84a",hembra:3},tule:{especial:"tule"},lavanda:{especial:"labiada"},maiz:{especial:"espiguilla"},zanahoria:{especial:"umbela",rayos:24,flores:19}},jb={amento(n,e,t,i){let a=i.sube?1:-1,o=i.sube?-.4:.5,r=-.2,s=u=>[r+.05*A(u*3),o+a*i.largo*u,.04*A(u*2.2)];n.verticilo=0,n.tubo([-.14,0,.3,.65,1].map(u=>[...s(u),k(.016,.006,Le(0,u))]),6,{col:"#8a8a4e",dat:[Q.tallo,.2,.3,.5]});for(let u=0;u<i.n;u++){let d=(u+.5)/i.n,f=u*We,h=s(d),p=A(fe*k(.12,.94,d)),v=i.radio*(.7+.3*p),g=[O(f),a*.35,A(f)],m=[h[0]+g[0]*v*.4,h[1],h[2]+g[2]*v*.4];n.verticilo=1;for(let x=0;x<(i.n<60?5:1);x++){let y=f+(i.n<60?x/5*me:0),M=i.n<60?[g[0]+O(y)*.7,g[1]+.4,g[2]+A(y)*.7]:g;n.con(de(m,M,0,1),()=>ht(n,{largo:i.n<60?.045:.062+i.radio*.3,ancho:.8,beta:[.6,.7],cae:.2,copa:.5,pasos:4,cara:2,clase:Q.seco,trans:.3,col:i.bractea},e))}if(i.pelo)for(let x=0;x<3;x++){let y=[(e()-.5)*.5,(e()-.5)*.5,(e()-.5)*.5];n.tubo([[...m,.0016],[m[0]+(g[0]+y[0])*.1,m[1]+(g[1]+y[1])*.1,m[2]+(g[2]+y[2])*.1,7e-4]],3,{col:"#f4f3e6",dat:[Q.petalo,.9,.2,e()]})}n.verticilo=3;for(let x=0;x<i.anteras;x++){let y=((x+.5)/i.anteras-.5)*(i.anteras>3?me:.9),M=[g[0]*O(y*.6)-g[2]*A(y),g[1]+A(y*1.7)*.4,g[2]*O(y*.6)+g[0]*A(y)],S=i.filamento*k(.25,1,t)*k(.8,1.1,e()),w=[m[0]+M[0]*(S+v*.6),m[1]+M[1]*S,m[2]+M[2]*(S+v*.6)];n.tubo([[...m,.0028],[...w,.002]],3,{col:"#f1ecc0",dat:[Q.petalo,.5,.2,.5]}),n.con(de(w,M,0,[.011,.015,.011]),()=>n.esfera(1,5,{col:i.antera,dat:[Q.polen,.1,.2,e()]}))}}let l=.32,c=-.12;n.verticilo=0,n.tubo([[l,c-.34,0,.018],[l,c-.08,0,.022]],7,{col:"#8a9a55",dat:[Q.tallo,.2,.4,.5]}),n.verticilo=1;for(let u=0;u<9;u++){let d=u*We;n.con(de([l+O(d)*.03,c-.1+u*.006,A(d)*.03],[O(d)*.6,1,A(d)*.6],0,1),()=>ht(n,{largo:.15,ancho:.7,beta:[.6,.8],cae:-.2,copa:.5,pasos:6,cara:3,col:["#7d8a44","#b9b872"]},e))}n.verticilo=4,n.con(de([l,c-.08,0]),()=>n.torno(14,8,u=>[.062*te(A(fe*k(.06,.96,u)),.8),u*.2],{col:"#9db35a",dat:[Q.piel,.3,.45,.5]}));for(let u=0;u<i.hembra;u++){let d=u/i.hembra*me+.4;n.tubo([[l,c+.1,0,.012],[l+O(d)*.04,c+.17,A(d)*.04,.012],[l+O(d)*.1,c+.2,A(d)*.1,.007]],6,{col:"#b8455a",dat:[Q.polen,.2,.4,.5]})}},tule(n,e,t){let i=a=>[.02*A(a*3),a,0];n.verticilo=0,n.tubo([-.9,-.5,0,.5,.98].map(a=>[...i(a),k(.026,.01,(a+.9)/1.9)]),8,{col:"#8a9a52",dat:[Q.tallo,.2,.4,.5]});for(let[a,o,r,s,l,c]of[[4,-.55,.12,.085,420,["#6f4a22","#9a6a34","#b98a4c"]],[3,.26,.92,.05,260,["#c98f1c","#ecbc34","#f6d862"]]]){n.verticilo=a,n.torno(14,8,u=>[s*.8*te(A(fe*k(.03,.97,u)),.25),k(o,r,u)],{col:c[0],dat:[Q.polen,.1,.2,.5]});for(let u=0;u<l;u++){let d=(u+.5)/l,f=u*We,h=i(k(o,r,d)),p=s*te(A(fe*k(.03,.97,d)),.25),v=a===3?.05*t:.016;n.tubo([[h[0]+O(f)*p*.7,h[1],A(f)*p*.7,.004],[h[0]+O(f)*(p+v*.7),h[1]+.006,A(f)*(p+v*.7),a===3?.007:.005],[h[0]+O(f)*(p+v),h[1]+.01,A(f)*(p+v),.002]],3,{col:Ie(c,e()),dat:[Q.polen,.15,.2,e()]})}}},labiada(n,e,t){n.verticilo=0,n.tubo([[0,-.62,0,.02],[0,-.42,0,.026]],7,{col:"#8d9a72",dat:[Q.tallo,.2,.3,.5]}),n.verticilo=1,n.torno(26,9,(a,o)=>[k(.045,.115,te(A(fe*k(.1,.8,a)),.8))*(1+.07*O(o*13)),-.44+a*.46+.02*te(a,6)*O(o*5)],{col:(a,o)=>Ie(["#8d9a86","#7d6f9c","#6a4f96"],o),dat:[Q.hoja,.3,.2,.5]}),n.verticilo=2,n.torno(18,8,a=>[k(.05,.11,te(a,2))*k(.8,1,t),-.1+a*.36],{col:["#8a74c4","#a592dc"][0],dat:[Q.petalo,.8,.25,.5]});let i=Ke({base:"#8468c2",punta:"#b7a4ea",garganta:"#6a4aa8"});for(let[a,o,r]of[[62,.27,.8],[118,.27,.8],[206,.2,.8],[270,.22,.86],[334,.2,.8]])n.con(Ef(a*Ze,k(6,a<180?52:76,t)*Ze,.09,.25,1),()=>ht(n,{largo:o,ancho:r,beta:[.7,.45],cae:.3,copa:.2,onda:.05,pasos:9,cara:6,clase:Q.petalo,trans:.8,varia:.02,pinta:i},e));n.verticilo=3;for(let[a,o]of[[230,.17],[310,.17],[215,.12],[325,.12]]){let r=a*Ze;n.tubo([[O(r)*.05,.02,A(r)*.05,.006],[O(r)*.05,o,A(r)*.05,.005],[O(r)*.02,o+.09,A(r)*.03,.005]],5,{col:"#e9e2f4",dat:[Q.petalo,.5,.2,.5]}),n.con(de([O(r)*.02,o+.1,A(r)*.03]),()=>n.esfera(.018,7,{col:"#e6b84a",dat:[Q.polen,.1,.2,e()]}))}n.verticilo=4;for(let a=0;a<4;a++){let o=a/4*me+.78;n.con(de([O(o)*.026,-.36,A(o)*.026],[0,1,0],0,[.022,.036,.022]),()=>n.esfera(1,8,{col:"#7f9a4a",dat:[Q.piel,.2,.4,.5]}))}n.tubo([[0,-.36,0,.007],[0,.05,0,.006],[0,.2,-.01,.008]],6,{col:"#d9cfe9",dat:[Q.piel,.3,.4,.5]})},espiguilla(n,e,t){n.verticilo=0,n.tubo([[-.26-.02,-.62,0,.018],[-.26,-.18,0,.02]],6,{col:"#9aa860",dat:[Q.tallo,.2,.3,.5]}),n.verticilo=1;for(let o of[-1,1])for(let[r,s,l,c]of[[.62,.36,24,0],[.5,.34,12,.04]])n.con(de([-.26+o*(.02+c),-.18,0],[o*A(k(4,l,t)*Ze),O(l*Ze),0],o*fe*.5,1),()=>ht(n,{largo:r,ancho:s,beta:[.6,.9],cae:.06,copa:.8,pasos:14,cara:6,clase:Q.paralela,trans:.6,varia:.02,col:c?["#d6d59a","#efe9c0"]:["#8a9a52","#a8705a"]},e));n.verticilo=3;for(let o=0;o<6;o++){let r=o/6*me+.3,s=k(.1,.44,t)*k(.85,1.1,e()),l=[-.26+O(r)*.26*t,.24-s*.55,A(r)*.2*t+.05];n.tubo([[-.26,.05,0,.004],[-.26+O(r)*.09,.27+.04*t,A(r)*.08,.004],[...l,.003]],4,{col:"#f3efd8",dat:[Q.petalo,.5,.2,.5]}),n.tubo([[l[0],l[1],l[2],.008],[l[0],l[1]-.05,l[2],.024],[l[0],l[1]-.2,l[2],.024],[l[0],l[1]-.24,l[2],.007]],7,{col:["#e6c04a","#c98a5a"][o%2],dat:[Q.polen,.1,.25,e()]})}let a=.34;n.verticilo=1;for(let o=0;o<5;o++){let r=o/5*me;n.con(de([a+O(r)*.05,-.42,A(r)*.05],[O(r)*.7,1,A(r)*.7],0,1),()=>ht(n,{largo:.2,ancho:.8,beta:[.6,.6],cae:-.1,copa:.6,pasos:6,cara:3,clase:Q.paralela,trans:.8,col:["#e6e3b4","#f6f2d4"]},e))}n.verticilo=4,n.con(de([a,-.3,0],[0,1,0],0,[.13,.16,.12]),()=>n.esfera(1,18,{col:(o,r)=>Ie(["#d7dc8a","#f3eeb4","#f7f2cc"],r),dat:[Q.piel,.4,.6,.5]})),n.tubo([0,.12,.3,.5,.7,.88,1].map(o=>[a+.1*A(o*4.4),-.18+.86*o-.16*o*o*o,.1*A(o*3),k(.012,.005,o)]),6,{col:(o,r)=>Ie(["#e3e6a0","#e9c9a0","#b3543a"],r),dat:[Q.petalo,.7,.4,.5]});for(let o=0;o<46;o++){let r=k(.35,1,o/46),s=o*We,l=[a+.1*A(r*4.4),-.18+.86*r-.16*r*r*r,.1*A(r*3)];n.tubo([[...l,.0018],[l[0]+O(s)*.035,l[1]+.012,l[2]+A(s)*.035,7e-4]],3,{col:"#d99a72",dat:[Q.petalo,.8,.3,e()]})}},umbela(n,e,t,i){n.verticilo=0,n.tubo([[0,-.72,0,.026],[0,-.3,0,.022],[0,-.05,0,.026]],8,{col:"#7f9a4e",dat:[Q.tallo,.2,.3,.5]}),n.verticilo=1;for(let a=0;a<9;a++){let o=a/9*me;for(let r of[-.5,0,.5])n.con(de([0,-.05,0],[O(o+r*.5)*1.2,.1,A(o+r*.5)*1.2],0,1),()=>ht(n,{largo:r?.2:.3,ancho:.06,beta:[.5,1],cae:.5,pasos:6,cara:2,col:$n},e))}for(let a=0;a<i.rayos;a++){let o=(a+.5)/i.rayos,r=a*We,s=k(.16,.62,t)*te(o,.55),l=k(.4,.5,o),c=[O(r)*s,.9-s*.45,A(r)*s],u=c.map((d,f)=>d*l/Math.hypot(...c)*1.12+(f===1?-.05:0));n.verticilo=0,n.tubo([[0,-.05,0,.007],[u[0]*.55,u[1]*.45,u[2]*.55,.0055],[...u,.006]],4,{col:"#8fa85a",dat:[Q.tallo,.3,.3,.5]});for(let d=0;d<i.flores;d++){let f=Math.sqrt((d+.5)/i.flores),h=d*We,p=[u[0]+O(h)*f*.085*k(.6,1,t),u[1]+.055-f*f*.02,u[2]+A(h)*f*.085*k(.6,1,t)];n.verticilo=0,n.tubo([[...u,.0022],[p[0],p[1]-.004,p[2],.0022]],3,{col:"#a9bb72",dat:[Q.tallo,.3,.2,.5]}),n.verticilo=2;let v=a===0&&d===0;for(let g=0;g<5;g++){let m=g/5*me+h;n.con(de(p,[O(m)+c[0]*.5,.35,A(m)+c[2]*.5],0,1),()=>ht(n,{largo:.024*k(.5,1,t),ancho:.95,beta:[.9,.4],cae:.2,pasos:3,cara:2,clase:Q.petalo,trans:.8,varia:.2,col:v?["#5a1030","#7d1c48"]:["#f3f1df","#ffffff"]},e))}n.verticilo=3,n.con(de([p[0],p[1]+.01,p[2]]),()=>n.esfera(.006,4,{col:"#e3dc9a",dat:[Q.polen,.1,.2,e()]}))}}},alcatraz(n,e,t){n.verticilo=0,n.tubo([[0,-1.2,0,.045],[0,-.5,0,.044],[0,-.05,0,.05]],9,{col:"#7f9f52",dat:[Q.tallo,.3,.5,.5]}),n.verticilo=2,n.parche(40,16,(i,a)=>{let o=(i-.5)*me*1.12,r=te(O((i-.5)*fe),2),s=k(.045,k(.16,.44,t)*(.72+.35*r),te(a,1.35))*(1-.1*Math.abs(i-.5)),l=-.05+a*(.62+.34*r)-te(a,5)*(.3-.06*r)*t,c=te(a,7)*te(r,12)*.2;return[A(o)*s,l+c*.35,-O(o)*(s+c)].map((u,d)=>d===2?-u:u)},{dat:[Q.petalo,.7,.45,.4],col:(i,a)=>Ie(["#a9c07a","#eef0dc","#fffdf6","#fffefa"],te(a,.7))}),n.verticilo=3,n.torno(12,16,i=>[.042*te(A(fe*k(.1,.97,i)),.4),.02+i*.58],{col:"#f0b51c",dat:[Q.polen,.1,.25,.5]})},paraiso(n,e,t){n.verticilo=0,n.tubo([[0,-1.3,0,.04],[0,-.3,0,.036],[.02,-.02,0,.034]],8,{col:"#76954c",dat:[Q.tallo,.2,.4,.5]}),n.verticilo=1,n.parche(10,16,(i,a)=>{let o=(i-.5)*fe*1.35,r=.07*te(A(fe*k(.12,1,a)),.55);return[a*.95-.06,-.01+A(a*1.9)*.1-r*O(o)*.9,A(o)*r]},{dat:[Q.paralela,.3,.55,.4],col:(i,a)=>Ie(["#6f8f4b","#7f9150","#a5524b","#8d3f55"],we(a*.8+Math.abs(i-.5)*.7))});for(let i=0;i<4;i++){let a=.08+i*.09,o=k(8,58,i/3)*t;for(let r of[-1,0,1])n.verticilo=2,n.con(de([a,.07,0],[A((o+(r?0:16))*Ze)*-.7+.25,O(o*Ze),r*.26],0,1),()=>ht(n,{largo:.62,ancho:.17,beta:[.7,1.1],cae:.12,copa:.5,clase:Q.petalo,trans:.8,varia:.1,pinta:Ke({base:"#f06a10",punta:"#ffab1c"})},e));n.verticilo=3,n.con(de([a+.02,.08,0],[A((o+34)*Ze)+.15,O((o+34)*Ze),0],fe/2,1),()=>ht(n,{largo:.44,ancho:.24,beta:[.45,1.6],cae:.05,clase:Q.petalo,brillo:.5,trans:.3,pinta:Ke({base:"#2b2f9c",punta:"#4a63e0"})},e))}},papilionada(n,e,t,i){let a=i.bandera,o=i.corta??1,r=c=>k(14,c,t)*Ze;n.verticilo=0,n.tubo([[0,-.62,-.2,.016],[0,-.3,-.1,.017],[0,-.05,-.04,.026]],7,{col:"#7d9350",dat:[Q.tallo,.2,.4,.5]}),n.verticilo=1,n.con(de([0,-.04,-.06],[0,.35,1]),()=>n.torno(20,7,(c,u)=>[.025+.085*te(c,.55),c*(.17+.05*te(.5+.5*O(u*5),2))],{col:i.caliz,dat:[Q.hoja,.3,.35,.5]}));let s=(c,u,d,f,h={})=>n.con(de([0,0,.05],c,h.g||0),()=>ht(n,{largo:u,ancho:d,beta:[.8,.6],cae:.18,copa:.3,clase:Q.petalo,trans:.8,varia:.03,pasos:12,cara:8,pinta:Ke(f),...h},e));n.verticilo=2,s([0,O(r(30))*.6+A(r(a.abre))*.7,O(r(a.abre))],a.largo,a.ancho,a,{muesca:.1,copa:a.copa??.25,cae:-.3});for(let c of[-1,1])s([c*k(.1,.5,t),.02,1],i.alas.largo,i.alas.ancho,i.alas,{g:c*1.1,beta:[1.1,.5],cae:.1});n.tubo([[0,-.03,.07,.02],[0,-.075,.17*o+.03,.05*o+.012],[0,-.05,.29*o+.03,.055*o+.01],[0,.03,.37*o+.03,.032*o+.006],[0,.1*o,.39*o+.03,.006]],12,{col:i.quilla,dat:[Q.petalo,.8,.3,.5]}),n.verticilo=3;for(let c=0;c<10;c++){let u=c/10*me,d=c?.014:.03,f=O(u)*d,h=c?A(u)*d:.032,p=i.corta?.62:.33;n.tubo([[f,h-.03,.06,.006],[f,h-.04,p*.55,.005],[f*1.4,h+.02+e()*.03,p,.004]],5,{col:"#f4eed2",dat:[Q.petalo,.5,.2,.5]}),n.tubo([[f*1.4,h+.02,p-.01,.004],[f*1.4,h+.04,p+.02,.011],[f*1.4,h+.05,p+.045,.003]],5,{col:"#e0a92e",dat:[Q.polen,.1,.2,e()]})}n.verticilo=4;let l=i.corta?.7:.36;n.tubo([[0,-.03,.06,.008],[0,-.035,l*.3,.017],[0,-.03,l*.62,.013],[0,0,l*.85,.006],[0,.07,l,.005]],7,{col:"#8fae55",dat:[Q.piel,.3,.4,.5]}),n.con(de([0,.075,l]),()=>n.esfera(.012,8,{col:"#e8dd9a",dat:[Q.polen,.1,.5,.5]}))},orquidea(n,e,t,i){let a=c=>k(10,c,t)*Ze,o=i.angosta??1,r=Ke(i.tinte||{base:"#e9c2ea",punta:"#c986d6",veta:.16});n.verticilo=0,n.tubo([[0,-.1,-.5,.014],[0,-.04,-.2,.016],[0,0,0,.026]],7,{col:"#8a9a5a",dat:[Q.tallo,.2,.4,.5]});let s=(c,u,d,f={})=>n.con(de([0,0,0],[A(c*Ze)*A(a(86)),O(c*Ze)*A(a(86)),O(a(86))],0,1).multiply(de([0,0,0],[0,1,0],f.g||0)),()=>ht(n,{largo:u,ancho:d*o,beta:[.95,.85],cae:.12,copa:.2,clase:Q.petalo,trans:.8,varia:.03,pinta:r,pasos:9,cara:6,...f},e));n.verticilo=1,s(0,.5,.36),s(126,.48,.38),s(-126,.48,.38),n.verticilo=2,s(68,.5,.78,{beta:[.9,.55],onda:.06}),s(-68,.5,.78,{beta:[.9,.55],onda:.06});let l=Ke(i.labelo||{base:"#f2b434",garganta:"#f6d25c",punta:"#8d1c78",veta:.25,orilla:"#b13a96"});n.con(de([0,-.02,.05],[0,-.75,.62],0,1),()=>ht(n,{largo:.4,ancho:.95,beta:[.9,.5],cae:.6,copa:.9,onda:.12,muesca:.12,clase:Q.petalo,trans:.7,varia:.02,pinta:l,pasos:10,cara:8},e)),n.verticilo=4,n.tubo([[0,0,.01,.03],[0,.03,.09,.036],[0,.02,.15,.03],[0,0,.17,.01]],9,{col:"#f7eef4",dat:[Q.petalo,.5,.4,.5]})}};function v0(n,e,t,i={}){let a=typeof e=="string"?Hp[e]:e;if(a.especial)return jb[a.especial](n,t,i.abre??1,a),n.verticilo=0,n;if(Gp(n,a,t,i),a.corona){let o=a.corona;n.verticilo=2;for(let r=0;r<o.vueltas;r++)for(let s=0;s<o.n/(i.fino<.6?2:1);s++){let l=s/(o.n/(i.fino<.6?2:1))*me+r*.03,c=o.largo*(r?.62:1)*k(.92,1.05,t())*k(.4,1,i.abre??1),u=t()*.05,d=[0,.3,.55,.8,1].map(f=>[O(l+u*f)*(.06+c*f),.015+r*.02+A(f*fe*.8)*.045,A(l+u*f)*(.06+c*f),k(.0062,.003,f)]);n.tubo(d,4,{col:(f,h)=>Ie(o.col,h),dat:[Q.petalo,.4,.2,.5]})}n.verticilo=0}if(a.florecitas){let o=a.florecitas;n.verticilo=3;for(let r=0;r<o.n;r++){let s=r/o.n*me+.3;n.con(de([O(s)*.05,.02,A(s)*.05],[O(s)*.2,1,A(s)*.2]),()=>{n.torno(8,6,l=>[l<.9?k(o.radio,o.radio*1.5,l):o.boca,l*o.largo],{col:(l,c)=>Ie(o.col,te(c,2)),dat:[Q.petalo,.5,.2,.5]})})}n.verticilo=0}return n}var Cr=(n,e=.94,t={})=>(i,a)=>i.con(de([0,0,0],[0,1,0],0,e),()=>v0(i,n,a,{sinPie:!0,fino:.8,...t}));var{araucaria:Rf,helecho:qb,helechito:Pf,cola:Wp}=qa,Xb=(n,e,t)=>{let i=e.largo,a=.3*i;Ji(n,a,i*.016,e.nervio||"#7d8a4c");let o=(s,l,c,u,d)=>{let f=h=>[s[0]+A(l+d*h)*c*h,s[1]+O(l+d*h)*c*h,.04*i*A(h*2.4)];n.tubo([0,.5,1].map(h=>[...f(h),i*k(.012,.004,h)]),4,{col:e.nervio||"#7d8a4c",dat:[Q.tallo,.2,.3,.5]});for(let h=0;h<u;h++)for(let p of[-1,1]){let v=(h+.6+(p>0?.3:0))/(u+.5),g=l+d*v+p*58*Ze,m=i*.17*te(A(fe*we(.18+v*.78)),.6);n.con(de(f(v),[A(g),O(g),.08],0,1),()=>ht(n,{...e,tipo:"simple",largo:m,ancho:.62,beta:[.55,.62],pasos:3,cara:2,varia:.12,cae:.2},t))}},r=(e.abre??24)*Ze;o([0,a,0],r,i*.72,9,-.18),o([0,a,0],-r,i*.7,9,.18);for(let s of[-1,1])n.con(de([0,a*.72,0],[s,.7,.1]),()=>ht(n,{...e,tipo:"simple",largo:i*.12,ancho:.6,beta:[.6,.6],pasos:3,cara:2},t))},Yb=(n,e,t)=>{let i=e.largo,a=i*.4,o=34;Ji(n,a,i*.016,"#a3a65a");for(let r=0;r<o;r++){let s=r/(o-1)*2-1,l=s*118*Ze,c=i*.58*(1-.22*s*s);n.con(de([0,a+(1-s*s)*i*.08,0],[A(l),O(l),r%2?.1:-.02],r%2?.5:-.5,1),()=>ht(n,{...e,tipo:"simple",largo:c,ancho:.085,beta:[.45,.7],clase:Q.paralela,pasos:5,cara:2,pliegue:.35,cae:.24+.5*t(),varia:.05},t))}},Zb=(n,e,t)=>{let a=o=>.22*te(A(fe*te(we(o*.97+.015),.78)),.8);for(let o=0;o<9;o++){let r=o/9*2-1,s=(o+1)/9*2-1,l=Ie(e.col,.3+.5*t());for(let c of[0,1]){let u=k(r,s,c/2),d=k(r,s,(c+1)/2);n.parche(1,12,(f,h)=>[k(u,d,f)*a(h),h,(c?1-f:f)*.03*A(fe*h)],{dat:[Q.paralela,.6,.45,t()],col:c?Ie(e.col,.75):l,uv:(f,h)=>[h,f]})}}},Jb=(n=15,e=9)=>({tipo:"fronda",largo:1,pinnas:n,folio:{n:e},abre:70,silueta:t=>te(we(1-t),.8)*Nt(-.05,.12,t)}),$b=(n,e)=>{for(let t=0;t<11;t++){let i=t/11*me,a=[O(i),.06,A(i)];n.con(de([0,0,0],a,0,1),()=>{n.con(de([0,0,0],[0,1,0],(a[0]<0,0)),()=>ht(n,{largo:.47,ancho:.34,beta:[1,.75],dientes:[11,.32],pasos:14,cara:3,cae:0,varia:.1,col:["#3f6a2c","#7fa848"],trans:.7,brillo:.35},e))})}},Kb=(n,e,t)=>{let i=e.largo,a=e.veces??3,o=(r,s,l,c)=>{let u=[r[0]+A(s)*l,r[1]+O(s)*l,r[2]-.08*l*kt(A(s))];if(n.con(de(r,[A(s),O(s),.03]),()=>ht(n,{largo:l*1.12,ancho:(e.liston??.055)*i/l,beta:c?[.12,.12]:[.12,.42],pasos:3,cara:2,cae:.08,varia:0,clase:Q.paralela,col:e.col,trans:e.trans,brillo:e.brillo},t)),c)for(let d of[-1,1])o(u,s+d*(e.abre??17)*(.55+.25*c)*Ze*k(.85,1.15,t()),l*.86,c-1)};for(let r of[-1,1])o([0,0,0],r*20*Ze,i*.3,a-1)},Qb=(n,e)=>{for(let i=0;i<11;i++){let a=i/10,o=k(-150,150,a)*Ze,r=.5*k(1,.62,te(kt(a*2-1),1.6));n.con(de([0,0,0],[A(o),.16,O(o)],0,1),()=>{n.tubo([0,.4,.75,1].map(s=>[0,s*r,-.16*r*s*s,k(.0065,.002,s)]),4,{col:"#7d7a40",dat:[Q.tallo,.2,.3,.5]});for(let s=0;s<17;s++)for(let l of[-1,1]){let c=(s+.8+(l>0?.3:0))/17.6,u=.105*te(A(fe*we(.12+c*.84)),.7);n.con(de([0,c*r,-.16*r*c*c],[l,.42,-.12]),()=>ht(n,{largo:u,ancho:.22,beta:[.25,.4],pasos:3,cara:2,cae:.25,varia:.1,col:["#37652a","#86ad48"],trans:.75,brillo:.35},e))}})}},jp=(n,e,t,i=1,a=[0,0,0])=>{n.con(de(a,[O(e),0,A(e)],0,i),()=>t())},ba={araucarioxilon:{...Rf,alto:36,semilla:41,tronco:{radio:.75,conicidad:.42,curva:.012,raiz:{sube:.9,fuera:.45,lobulos:6}},corteza:{tipo:"fisurada",col:["#2d2620","#7a6a58","#95866f"],celdas:9,talla:1.5,liquen:.35},eje:{...Rf.eje,ramas:72,base:.46,largo:n=>.2*te(1-n,.5)*at(1,.45+n*3),angulo:[96,34]},hoja:{tipo:"agujas",filas:!0,largo:.11,ancho:.3,n:22,abre:40,grueso:.07,col:["#274b2a","#5d8640"],peciolo:0}},dicroidium:{alto:10,semilla:43,tronco:{radio:.24,punta:.016,curva:.09,raiz:{sube:.9,fuera:.4,lobulos:5}},corteza:{tipo:"fisurada",col:["#352c22","#857360","#a08f78"],celdas:10,talla:.9,liquen:.4},copa:{perfil:"domo",radio:4.2,base:.36,lobulos:9,puntos:620,finura:34,horqueta:{n:3,desde:.75,abre:44}},hoja:{tipo:"propia",dibuja:Xb,largo:.42,col:["#2f5320","#6a8f3d"],nervio:"#8c8a4c",trans:.75,brillo:.4,peciolo:0},ramita:{hojas:13,talla:.44,laterales:4,sub:0,madera:"#6f5f48",angulo:56,fondo:.5},follaje:{carta:1.3,cada:.5,madera:.07,max:1500}},neocalamites:{alto:5,semilla:45,rigidez:.03,tronco:{radio:.062,conicidad:.5,curva:.05,raiz:{sube:.5,fuera:.1,lobulos:1}},corteza:{tipo:"anillos",col:["#46592c","#86a052","#9fb066"],celdas:3,talla:.42},eje:{ramas:72,verticilo:6,base:.14,junta:1,angulo:[66,24],largo:n=>.045*te(1-n*.8,.6),cae:.1,alza:.5,sinRamillas:!0,ramillas:2,ancho:.4,abre:30,desnuda:.1,robusta:.012},hoja:{tipo:"agujas",largo:.8,n:7,abre:30,grueso:.02,col:["#4d7a35","#93b659"],peciolo:0},ramita:{hojas:2,talla:.9,laterales:0,sinEje:!0,eje:.1,madera:"#6f8a45"},follaje:{carta:.44,cada:.6,max:260,cuelga:.25,afuera:.6,sube:.45,revuelto:.25,proporcion:.8}},conifera:{alto:13,semilla:47,tronco:{radio:.2,conicidad:.8,curva:.05,raiz:{sube:.8,fuera:.3,lobulos:5}},corteza:{tipo:"fisurada",col:["#33261d","#7d5f48","#94775c"],celdas:10,talla:.8},eje:{ramas:64,base:.1,junta:.95,angulo:[84,30],largo:n=>.24*te(1-n,.7)*at(1,.5+n*4),cae:.2,alza:.8,ramillas:8,ancho:.4,abre:46,desnuda:.2,fofo:.6},hoja:{tipo:"agujas",filas:!0,largo:.14,ancho:.34,n:20,abre:46,grueso:.045,col:["#2d4f2e","#678848"],peciolo:0},ramita:{hojas:62,talla:.22,laterales:7,sub:2,madera:"#6b523a",angulo:42},follaje:{carta:1,cada:.42,max:1500,sombra:.36}},pterophyllum:{alto:1.9,semilla:51,rigidez:.02,tronco:{alto:.75,radio:.12,punta:.95,curva:.05,panza:.15,raiz:{sube:.8,fuera:.3,lobulos:1}},corteza:{tipo:"bases",col:["#30271c","#75634a","#8b795d"],celdas:4,razon:.8,talla:.4},roseta:{hojas:22,angulo:[12,86],largo:1.25,ancho:.3,arco:.75,pliegue:.18,corona:.1,vence:.3,angosta:.45,secas:.1,pasos:[6,4,2]},hoja:{tipo:"pinnada",largo:1,foliolos:30,folio:{largo:.15,ancho:.2,beta:[.35,.3],cara:2,pasos:3,cae:.1,pliegue:.05},abre:82,silueta:n=>te(A(fe*te(n*.94+.05,.8)),.5),clase:Q.paralela,col:["#41682f","#86a84c"],nervio:"#8d8a4e",trans:.6,brillo:.5}},clathropteris:{alto:.9,semilla:53,rigidez:.05,mata:{n:7,radio:.75,alto:.72,ancho:.16,abre:14,dibujos:1,cruce:2,sombra:.4,dibuja(n){n.tubo([0,.3,.65,1].map(e=>[.012*A(e*3),e*.98,0,k(.012,.006,e)]),6,{col:(e,t)=>Ie(["#5d4a2c","#7f8a48"],t),dat:[Q.tallo,.2,.35,.5]})}},flores:{siempre:1,talla:.95,copa:-.18,lado:.12,arriba:1.6,alto:.97,dibuja:$b},hoja:{}},sanmiguelia:{alto:.6,semilla:52,rigidez:.04,roseta:{hojas:10,angulo:[10,66],largo:.72,ancho:.44,arco:.45,pliegue:.3,vence:.3,angosta:.6,pasos:[7,4,3]},hoja:{tipo:"propia",largo:1,col:["#3a6a2a","#8fb94e"],nervio:"#a5b065",trans:.75,brillo:.5,dibuja:Zb}},lepidopteris:{alto:1.5,semilla:54,rigidez:.03,tronco:{alto:.3,radio:.05,punta:.9,curva:.05,raiz:{sube:.6,fuera:.3,lobulos:1}},corteza:{tipo:"bases",col:["#30271d","#6f5d46","#87745a"],celdas:4,razon:.8,talla:.3},roseta:{hojas:13,angulo:[14,78],largo:1.35,ancho:.46,arco:.5,pliegue:.14,vence:.3,angosta:.62,secas:.08,pasos:[6,4,2]},hoja:{tipo:"fronda",largo:1,ancho:.46,pinnas:13,folio:{n:8},abre:60,col:["#3c5b36","#8ba062"],nervio:"#6f6a3e"}},wielandiella:{alto:1.7,semilla:56,rigidez:.03,tronco:{alto:.3,radio:.05,punta:.9,curva:.06,raiz:{sube:.8,fuera:.4,lobulos:1}},corteza:{tipo:"fisurada",col:["#362c20","#7e6b52","#95815f"],celdas:8,talla:.4},roseta:{hojas:9,angulo:[18,88],largo:.5,ancho:.3,arco:.6,pliegue:.16,vence:.3,angosta:.45,pasos:[4,3,2],brazos:{n:2,veces:3,largo:.5,abre:40,acorta:.8,talla:1}},hoja:{tipo:"pinnada",largo:1,foliolos:16,folio:{largo:.15,ancho:.34,beta:[.4,.4],cara:2,pasos:3,cae:.1,pliegue:.05},abre:78,silueta:n=>te(A(fe*te(n*.92+.06,.8)),.5),clase:Q.paralela,col:["#456b30","#8fae54"],nervio:"#8d8a4e",trans:.6,brillo:.5}},baiera:{alto:11,semilla:42,tronco:{radio:.24,punta:.013,curva:.05,raiz:{sube:.8,fuera:.4,lobulos:5}},corteza:{tipo:"fisurada",col:["#3b3229","#8c7d68","#a69780"],celdas:9,talla:.95,liquen:.35},copa:{perfil:"huevo",radio:3.4,base:.2,lobulos:13,puntos:820,finura:36,sube:.26},hoja:{tipo:"propia",dibuja:Kb,largo:.12,peciolo:.45,col:["#4a7430","#a3bd55"],trans:.85,brillo:.35,nervio:"#8f9a50"},ramita:{hojas:46,talla:.19,laterales:7,sub:1,madera:"#7f705a"},follaje:{carta:.95,cada:.36,madera:.07,max:2e3,revuelto:1.05},caduca:!0,otono:["#e2b93a","#c98f24"]},flebopteris:{alto:1.15,semilla:44,rigidez:.05,mata:{n:5,radio:.72,alto:1,ancho:.14,abre:16,dibujos:1,cruce:2,sombra:.4,dibuja(n){n.tubo([0,.3,.65,1].map(e=>[.014*A(e*3),e*.98,0,k(.011,.006,e)]),6,{col:(e,t)=>Ie(["#4b3722","#8a8048"],t),dat:[Q.tallo,.2,.35,.5]})}},flores:{siempre:1,talla:1.35,copa:-.12,lado:.2,arriba:1.4,alto:.98,dibuja:Qb},hoja:{col:["#37652a","#86ad48"]}},araucaria:{...Rf},braquifilum:{alto:17,semilla:57,tronco:{radio:.34,conicidad:.7,curva:.04,raiz:{sube:.8,fuera:.4,lobulos:6}},corteza:{tipo:"fibrosa",col:["#37271d","#85644c","#9c8068"],celdas:7,talla:1.1},eje:{ramas:92,base:.14,junta:.95,angulo:[66,22],largo:n=>.2*te(A(fe*k(.24,.98,n)),.8),cae:.05,alza:.9,ramillas:9,ancho:.5,abre:40,desnuda:.18,fofo:1},hoja:{tipo:"agujas",filas:!0,largo:.12,ancho:.13,n:16,abre:22,grueso:.085,col:["#2f5538","#6f9150"],peciolo:0},ramita:{hojas:90,talla:.17,laterales:9,sub:3,madera:"#59693a",angulo:32,grueso:.016},follaje:{carta:1.15,cada:.46,max:2e3,sombra:.34}},ginkgo:{alto:17,semilla:59,tronco:{radio:.36,punta:.014,curva:.04,raiz:{sube:.8,fuera:.42,lobulos:6}},corteza:{tipo:"fisurada",col:["#40382e","#928672","#aca18d"],celdas:9,talla:1.1,liquen:.4},copa:{perfil:"huevo",radio:5,base:.2,lobulos:16,puntos:1150,finura:40,sube:.28},hoja:{tipo:"palmeada",largo:.085,col:["#3a6726","#769c40"],trans:.85,brillo:.35,peciolo:.75,cae:.3,polar:$i.ginkgo},ramita:{hojas:130,talla:.113,laterales:8,sub:2,madera:"#857863"},follaje:{carta:.95,cada:.34,madera:.08,max:2900,revuelto:1.1},caduca:!0,otono:["#f0c630","#e3ab1e"]},williamsonia:{alto:2.6,semilla:61,rigidez:.02,tronco:{alto:1,radio:.13,punta:.8,curva:.08,raiz:{sube:.8,fuera:.35,lobulos:1}},corteza:{tipo:"bases",col:["#2e261c","#7a684e","#93805f"],celdas:4,razon:.8,talla:.42},roseta:{hojas:13,angulo:[16,92],largo:1.05,ancho:.24,arco:.7,pliegue:.2,corona:.12,vence:.3,angosta:.42,secas:.08,pasos:[6,4,2],brazos:{n:3,veces:1,largo:.55,abre:46,acorta:.8,talla:.95}},hoja:{tipo:"pinnada",largo:1,foliolos:34,folio:{largo:.12,ancho:.24,beta:[.45,.5],cara:2,pasos:3,cae:.1,pliegue:.05},abre:72,silueta:n=>te(A(fe*te(n*.94+.05,.75)),.5),clase:Q.paralela,col:["#355c2e","#7a9c48"],nervio:"#8d8450",trans:.55,brillo:.55},flores:{siempre:.9,n:4,talla:.34,copa:.5,sube:.12,radio:.2,dibuja:Cr("williamsonia")}},cicadeoidea:{alto:1.7,semilla:62,rigidez:.015,tronco:{alto:.66,radio:.36,punta:.82,curva:.02,panza:.24,raiz:{sube:.4,fuera:.12,lobulos:1}},corteza:{tipo:"bases",col:["#2b241b","#6f5d47","#8a765c"],celdas:7,razon:.8,talla:.8},roseta:{hojas:30,angulo:[8,98],largo:1.2,ancho:.24,arco:.7,pliegue:.3,corona:.2,vence:.3,angosta:.42,secas:.1,pasos:[6,4,2]},hoja:{tipo:"pinnada",largo:1,foliolos:40,folio:{largo:.125,ancho:.13,beta:[.4,.55],cara:2,pasos:3,pliegue:.1},abre:68,silueta:n=>te(A(fe*te(n*.94+.05,.72)),.5),clase:Q.paralela,col:["#38592f","#7f9b4d"],nervio:"#968d54",trans:.5,brillo:.6}},pelourdea:{alto:.6,semilla:64,rigidez:.05,roseta:{hojas:20,angulo:[6,82],largo:.68,ancho:.14,arco:.7,pliegue:.4,vence:.3,angosta:.25,pasos:[6,4,2]},hoja:{tipo:"simple",largo:1,ancho:.13,beta:[.5,.85],clase:Q.paralela,col:["#3f6d2f","#93b553"],nervio:"#a3ab62",trans:.7,brillo:.45}},arborescente:{...qb,alto:6.4,semilla:63},nilsonia:{alto:1.1,semilla:65,rigidez:.03,roseta:{hojas:13,angulo:[14,78],largo:1.05,ancho:.22,arco:.6,pliegue:.22,vence:.3,angosta:.4,pasos:[6,3,2]},hoja:{tipo:"propia",largo:1,col:["#3b6a2b","#8db24c"],nervio:"#97964f",trans:.7,brillo:.5,dibuja(n,e,t){Ji(n,.98,.012,e.nervio);let i=.08;for(;i<.96;){let a=k(.03,.1,t());for(let o of[-1,1]){let r=.105*te(A(fe*we(.1+i*.86)),.55),s=Ie(e.col,t());n.parche(3,2,(l,c)=>[o*l*r*(1-.1*c),i+c*a*.94+l*.03,.012*l],{dat:[Q.paralela,.7,.5,t()],col:s,uv:(l,c)=>[c,l],voltea:o<0})}i+=a}}}},sagenopteris:{alto:3.6,semilla:46,tronco:{radio:.075,punta:.011,curva:.1,raiz:{sube:.7,fuera:.35,lobulos:4}},corteza:{tipo:"fisurada",col:["#3a2f25","#857158","#a08c70"],celdas:8,talla:.55,liquen:.3},copa:{perfil:"domo",radio:1.75,base:.16,lobulos:9,puntos:420,finura:26,horqueta:{n:3,desde:.5,abre:36}},hoja:{tipo:"digitada",foliolos:4,abre:62,largo:.12,ancho:.4,beta:[.95,.85],peciolo:.5,cae:.45,col:["#2f5f26","#84ab45"],nervio:"#a9b064",trans:.8,brillo:.5},ramita:{hojas:13,talla:.34,laterales:4,sub:0,madera:"#75634b",angulo:58,fondo:1},follaje:{carta:.62,cada:.2,madera:.035,max:1350,revuelto:1.1},flores:{siempre:.75,n:34,talla:.3,copa:.2,lejos:.66,dibuja(n,e){for(let t=0;t<3;t++){let i=(t-1)*.55,a=o=>[A(i)*o*.62,.42-o*.85,.06*t+.1*o];n.tubo([0,.5,1].map(o=>[...a(o),.011]),4,{col:"#7f8a48",dat:[Q.tallo,.2,.3,.5]});for(let o=0;o<9;o++){let r=a(.18+o*.1),s=o%2?1:-1;n.con(de([r[0]+s*.06,r[1],r[2]+.03],[0,1,0]),()=>n.esfera(.05*k(1.1,.75,o/8),8,{col:Ie(["#6d5a7c","#a78a8f","#8ba055"],e()),dat:[Q.piel,.2,.55,e()]}))}}}}},czekanowskia:{alto:6,semilla:48,tronco:{radio:.12,punta:.012,curva:.08,raiz:{sube:.7,fuera:.35,lobulos:5}},corteza:{tipo:"fisurada",col:["#362c22","#7f6e56","#998770"],celdas:9,talla:.7,liquen:.4},copa:{perfil:"huevo",radio:2.1,base:.16,lobulos:11,puntos:460,finura:30,sube:.24},hoja:{tipo:"agujas",largo:.17,n:13,abre:34,grueso:.013,peciolo:.04,col:["#4c7436","#a5bd62"],nervio:"#6c5a40"},ramita:{hojas:30,talla:.26,laterales:6,sub:1,madera:"#7a6850",angulo:58},follaje:{carta:.85,cada:.33,madera:.045,max:1200,cuelga:.12},caduca:!0,otono:["#d9a941","#b27a2c"]},equisetites:{...Wp,alto:1.7,semilla:67,mata:{...Wp.mata,alto:1.7,ancho:.22,n:12,radio:.7}},coniopteris:{...Pf,alto:.95,semilla:69,roseta:{hojas:12,angulo:[20,80],largo:1.05,ancho:.62,arco:.8,pliegue:.1,vence:.3,angosta:.72,pasos:[5,3,2]},hoja:{...Jb(13,9),ancho:.62,col:["#3d6b2b","#94b84f"],nervio:"#77703a"}},cladophlebis:{...Pf,semilla:71,hoja:{...Pf.hoja,col:["#365f2a","#7ea245"]}},weichselia:{alto:3.4,semilla:73,rigidez:.015,tronco:{alto:1.9,radio:.17,punta:.85,curva:.06,raiz:{sube:1.6,fuera:.9,lobulos:5,filo:2}},corteza:{tipo:"fibrosa",col:["#2f241a","#6f5a43","#87725a"],celdas:5,talla:.5},roseta:{hojas:13,angulo:[38,92],largo:2.3,ancho:.5,arco:.55,pliegue:.1,corona:.08,vence:.3,angosta:.6,secas:.08},hoja:{tipo:"fronda",largo:1,ancho:.5,pinnas:22,folio:{n:13},abre:66,col:["#34502a","#72863f"],nervio:"#6b5530"}},metasequoia:{alto:29,semilla:75,tronco:{radio:.62,conicidad:.8,curva:.012,acanala:.35,raiz:{sube:1.3,fuera:.7,lobulos:7,filo:1.6}},corteza:{tipo:"fibrosa",col:["#38221a","#8d6047","#a67d61"],celdas:7,talla:1.4},eje:{ramas:104,base:.12,junta:.95,angulo:[82,34],largo:n=>.215*te(1-n,.75)*at(1,.6+n*3),cae:.12,alza:.75,ramillas:10,ancho:.38,abre:50,falta:.12,desnuda:.18,fofo:.4},hoja:{tipo:"agujas",filas:!0,largo:.12,ancho:.4,n:20,abre:66,grueso:.036,col:["#305a26","#6d9443"],peciolo:0},ramita:{hojas:66,talla:.24,laterales:8,sub:2,madera:"#8a5f42",angulo:48},follaje:{carta:1.5,cada:.6,max:2100,sombra:.36,plana:.8},caduca:!0,otono:["#b9692f","#94482a"]},platanoide:{alto:19,semilla:77,tronco:{radio:.46,punta:.014,curva:.06,raiz:{sube:.8,fuera:.4,lobulos:6}},corteza:{tipo:"lisa",col:["#6f6a55","#a9a288","#c6c2aa"],talla:1.3,liquen:.35},copa:{perfil:"domo",radio:7,base:.28,lobulos:18,puntos:1500,finura:42,horqueta:{n:3,desde:.7,abre:38}},hoja:{tipo:"palmeada",largo:.2,col:["#2c5620","#648a36"],trans:.85,brillo:.4,peciolo:.35,cae:.45,onda:.05,polar:{abre:128,pasos:44,fondo:.42,lobulos:[[0,1,34],[58,.86,32],[-58,.86,32],[112,.55,26],[-112,.55,26]],agudo:.5,filo:.95,dientes:[3,.1]}},ramita:{hojas:42,talla:.195,laterales:6,sub:1,madera:"#857a5f",angulo:58},follaje:{carta:1.5,cada:.46,madera:.1,max:2200},caduca:!0,otono:["#c08a35","#93622a"]},driofilum:{alto:14,semilla:78,tronco:{radio:.34,punta:.014,curva:.07,raiz:{sube:.8,fuera:.4,lobulos:6}},corteza:{tipo:"fisurada",col:["#372e25","#85765f","#9d8e75"],celdas:9,talla:1,liquen:.45},copa:{perfil:"domo",radio:5.4,base:.26,lobulos:15,puntos:1300,finura:40,horqueta:{n:3,desde:.7,abre:36}},hoja:{tipo:"simple",largo:.17,ancho:.32,beta:[.9,1.05],dientes:[13,.1],col:["#2d5322","#6a8f3a"],trans:.75,brillo:.6,nervio:"#94a05a",cae:.35},ramita:{hojas:40,talla:.22,laterales:6,sub:1,madera:"#74684f",angulo:52},follaje:{carta:1.25,cada:.44,madera:.08,max:2100}},magnolia:{alto:9,semilla:79,tronco:{radio:.22,punta:.014,curva:.08,raiz:{sube:.8,fuera:.4,lobulos:5}},corteza:{tipo:"lisa",col:["#5d574a","#8f8977","#a9a491"],talla:1,liquen:.5},copa:{perfil:"huevo",radio:3.7,base:.2,lobulos:14,puntos:980,finura:36,horqueta:{n:3,desde:.6,abre:34}},hoja:{tipo:"simple",largo:.2,ancho:.42,beta:[.95,.85],col:["#25481d","#567d2f"],brillo:.95,trans:.5,nervio:"#93a055",cae:.3},ramita:{hojas:34,talla:.25,laterales:5,sub:1,madera:"#6f6654",punta:.3},follaje:{carta:1.05,cada:.4,madera:.06,max:1900},flores:{siempre:.85,n:110,talla:.44,copa:.5,lejos:.72,dibuja:Cr("magnolia")}},sabalites:{alto:8,semilla:81,tronco:{alto:5.6,radio:.2,punta:.85,curva:.08,raiz:{sube:.8,fuera:.4,lobulos:1}},corteza:{tipo:"anillos",col:["#4b4236","#8a7d69","#a09580"],celdas:7,talla:.7},roseta:{hojas:26,angulo:[6,126],largo:2.5,ancho:.86,arco:.7,pliegue:.3,corona:.05,vence:.7,angosta:.86,secas:.14,pasos:[6,4,2]},hoja:{tipo:"propia",dibuja:Yb,largo:1,col:["#345823","#749342"],nervio:"#a3a65a",trans:.7,brillo:.5}},cicada:{alto:2.2,semilla:83,rigidez:.015,tronco:{alto:.95,radio:.19,punta:.95,curva:.05,panza:.1,raiz:{sube:.7,fuera:.25,lobulos:1}},corteza:{tipo:"bases",col:["#2b241b","#6d5b44","#84715a"],celdas:5,razon:.8,talla:.5},roseta:{hojas:34,angulo:[8,104],largo:1.45,ancho:.3,arco:.8,pliegue:.4,corona:.08,vence:.3,angosta:.45,secas:.1,pasos:[7,4,2]},hoja:{tipo:"pinnada",largo:1,foliolos:48,folio:{largo:.17,ancho:.06,beta:[.45,.8],cara:2,pasos:3,pliegue:.2},abre:62,silueta:n=>te(A(fe*te(n*.94+.05,.7)),.5),clase:Q.paralela,col:["#31552a","#6f9443"],nervio:"#a09a58",trans:.5,brillo:.7}},tempskya:{alto:4.4,semilla:49,rigidez:.014,tronco:{radio:.21,conicidad:.34,curva:.05,raiz:{sube:1.6,fuera:.75,lobulos:6,filo:2}},corteza:{tipo:"fibrosa",col:["#2a2018","#6d5842","#877159"],celdas:6,talla:.42},eje:{ramas:120,base:.2,junta:.62,angulo:[84,30],largo:n=>.05+.045*n,cae:.3,alza:.2,sinRamillas:!0,ramillas:1,ancho:.1,desnuda:.6,robusta:.01},hoja:{tipo:"fronda",largo:1,ancho:.42,pinnas:11,folio:{n:6},abre:72,col:["#3a6a2a","#8fb650"],nervio:"#6f6236"},ramita:{hojas:2,talla:.92,laterales:0,sinEje:!0,eje:.04,madera:"#5d4a34",angulo:26,fondo:.2},follaje:{carta:.58,cada:2,max:300,cuelga:.45,afuera:.75,sube:.2}},efedra:{alto:.95,semilla:50,rigidez:.03,mata:{n:5,radio:.3,alto:.98,ancho:1.15,abre:26,dibujos:2,cruce:2,sombra:.4,dibuja(n,e){let t=(i,a,o,r,s)=>{let c=[i[0]+A(a)*o,i[1]+O(a)*o,i[2]+(e()-.5)*.1*o];if(n.tubo([[...i,r],[(i[0]+c[0])/2+.02*o,(i[1]+c[1])/2,(i[2]+c[2])/2,r*.9],[...c,r*.8]],4,{col:Ie(s>2?["#7c6a4a","#8a8a52"]:["#4f7a3c","#93b25c"],e()),dat:[Q.tallo,.35,.35,e()]}),s<3&&n.con(de(c,[0,1,0]),()=>n.esfera(r*1.7,5,{col:s?"#8c7a48":"#c06a3c",dat:[Q.seco,.1,.3,e()]})),s)for(let u=0;u<3;u++)t(c,a*.72+k(-.5,.5,u/2)*k(.8,1.15,e()),o*k(.72,.95,e()),r*.72,s-1)};for(let i of[-.62,-.3,.02,.34,.66])t([i*.06,0,0],i,.25*k(.85,1.05,e()),.013,3)}},hoja:{col:["#4f7a3c","#93b25c"]}},arbustoseco:{alto:1.3,semilla:55,rigidez:.02,tronco:{radio:.05,punta:.008,curva:.16,raiz:{sube:.6,fuera:.5,lobulos:4}},corteza:{tipo:"fibrosa",col:["#3b2f24","#8b765c","#a8947a"],celdas:6,talla:.3},copa:{perfil:"domo",radio:1.05,base:.06,lobulos:8,puntos:190,finura:20,sube:.2,horqueta:{n:4,desde:.3,abre:58}},hoja:{tipo:"agujas",filas:!0,largo:.09,ancho:.16,n:12,abre:26,grueso:.075,col:["#5a7048","#a7b07c"],nervio:"#8b7c58",peciolo:0},ramita:{hojas:44,talla:.2,laterales:6,sub:2,madera:"#8a765a",angulo:36},follaje:{carta:.44,cada:.2,madera:.02,max:420,sombra:.4}},velvichia:{alto:.6,ancha:3.6,semilla:58,rigidez:.006,cuerpo(n,e,t){let i=[1,.6,.4][t]??.4,a=11;n.torno(ze(22*i),7,(o,r)=>[[.16,.25,.29,.27,.2,.1,.05,.01][ze(o*7)]*(1+.1*O(r*2)+.03*A(r*7)),[-.06,.03,.12,.2,.21,.15,.12,.11][ze(o*7)]],{col:(o,r)=>Ie(["#4a3b2c","#836c52","#a48d70","#6d5843"],we(r+.12*A(o*40))),dat:[Q.seco,0,.15,.5]});for(let o of[0,1])for(let r=0;r<a;r++){let s=o*fe+k(-1.25,1.25,(r+.5)/a)+(e()-.5)*.12,l=k(.95,1.7,e())*(1-.18*kt(r/a-.5)),c=k(.055,.1,e()),u=e()*me,d=k(.16,.4,e()),f=(e()-.5)*.9,h=e();n.parche(t?1:2,ze(18*i),(p,v)=>{let g=s+f*v*v,m=.2+v*l,x=.19+d*A(fe*at(1,v*1.35))*(1-.5*v)-.19*Nt(.3,.8,v)+.045*A(v*11+u)*v+(v>.86?(v-.86)*.5:0),y=(p-.5)*2*c*(1-.55*te(v,5));return[O(g)*m-A(g)*y,Le(.012,x)+.018*(1-kt(p*2-1)),A(g)*m+O(g)*y]},{dat:[Q.paralela,.25,.4,h],uv:(p,v)=>[v,p],col:(p,v)=>Ie(["#6f8a4e","#5d7c48","#7f9a5c","#a59c62","#94704a","#6b5034"],we(te(v,1.5)*.95+(h-.5)*.16))})}},hoja:{col:["#5b7a48","#97ab6c"]}},cobbania:{alto:.12,semilla:85,rigidez:0,flores:{siempre:1,flota:2.4,n:17,talla:.62,copa:.3,sube:.02,dibuja(n,e){for(let t=0;t<2;t++)for(let i=0;i<7-t*2;i++){let a=i/(7-t*2)*me+t*.5;jp(n,a,()=>ht(n,{largo:.45-t*.12,ancho:.92,beta:[1.1,.42],cae:-.25,copa:.3,pasos:8,cara:6,varia:.12,col:["#4f7f33","#9cc05c"],trans:.75,brillo:.6},e),1,[0,t*.05,0])}}},hoja:{}},arqueofruto:{alto:.34,semilla:60,rigidez:.08,mata:{n:20,radio:1,alto:.34,ancho:.44,abre:24,dibujos:2,cruce:2,sombra:.75,dibuja(n,e){let t=i=>[.05*A(i*3),i*.98,0];n.tubo([0,.35,.7,1].map(i=>[...t(i),k(.016,.007,i)]),5,{col:(i,a)=>Ie(["#7a5a3a","#8fae58"],a),dat:[Q.tallo,.3,.4,.5]});for(let i=0;i<16;i++){let a=.55+i*.028,o=(i%2?1:-1)*k(62,22,i/15)*Ze;n.con(de(t(a),[A(o),O(o),(e()-.4)*.8]),()=>ht(n,{largo:k(.13,.08,i/15),ancho:.34,beta:[.7,.9],pasos:4,cara:3,cae:.1,copa:.5,varia:.1,clase:Q.piel,col:["#6d9a3c","#b9c86a"],trans:.6,brillo:.5},e))}for(let i=0;i<9;i++){let a=.3+i*.027,o=(i%2?1:-1)*66*Ze;for(let r of[-.16,.16])n.con(de(t(a),[A(o+r),O(o+r),(e()-.4)*.7]),()=>ht(n,{largo:.07,ancho:.2,beta:[.9,.5],pasos:3,cara:2,cae:0,varia:.1,clase:Q.polen,col:["#c9b04a","#ecd873"],trans:.6,brillo:.2},e))}}},flores:{siempre:1,flota:1.15,n:15,talla:.72,copa:.1,sube:.004,dibuja(n,e){let t=(i,a,o,r)=>{let s=[i[0]+O(a)*o,.004*r,i[2]+A(a)*o];if(n.tubo([[...i,.006+.0028*r],[...s,.005+.0022*r]],3,{col:Ie(["#456f36","#8fae52"],e()),dat:[Q.aguja,.6,.5,e()]}),r)for(let l of[-1,0,1])t(s,a+l*.42*k(.8,1.2,e()),o*.68,r-1)};for(let i=0;i<7;i++)t([0,.01,0],i/7*me+e()*.4,.17,3)}},hoja:{col:["#456f36","#8fae52"]}},quereuxia:{alto:.1,semilla:66,rigidez:0,flores:{siempre:1,flota:1.9,n:24,talla:.78,copa:.24,sube:.012,dibuja(n,e){for(let t=0;t<13;t++){let i=t*We,a=.05+.022*t,o=k(.19,.24,e());n.tubo([[0,.02,0,.007],[O(i)*a,.012,A(i)*a,.005]],3,{col:"#9a5f44",dat:[Q.tallo,.2,.3,.5]});for(let r of t>7?[-.75,0,.75]:[0])jp(n,i+r,()=>ht(n,{largo:o*(r?.8:1),ancho:.95,beta:[.75,.42],dientes:[5,.16,.4],pasos:9,cara:4,cae:-.12,copa:.18,varia:.1,col:t<4?["#6f9a3c","#b7cc62"]:["#456f30","#94b052"],trans:.65,brillo:.75},e),1,[O(i)*a,.012+.02*(1-t/13),A(i)*a])}}},hoja:{col:["#456f30","#94b052"]}},nenufar:{alto:.25,semilla:87,rigidez:0,flores:{siempre:1,flota:2.2,n:16,talla:.7,copa:.06,sube:.015,dibuja(n,e){let t=(i,a,o,r)=>n.con(de([i,0,a],[O(r),0,A(r)],0,o),()=>Er(n,{largo:1,polar:{abre:168,pasos:40,nervios:["abanico",.35],radio:s=>1-.02*O(s*8)},cae:0,col:["#3b6a2c","#7da548"],brillo:.8,trans:.4,onda:.02},e));t(-.13,-.1,.32,1),t(.22,.2,.22,3.4),t(.26,-.24,.17,5),n.con(de([-.2,.03,.27],[0,1,0],0,.34),()=>Cr("nenufar",1)(n,e))}},hoja:{}},floridas:{alto:.8,semilla:89,rigidez:.06,mata:{n:11,radio:.5,alto:.72,ancho:.62,abre:32,dibujos:2,cruce:2,sombra:.4,dibuja(n,e){n.tubo([0,.35,.7,1].map(i=>[.02*A(i*4),i*.92,0,k(.012,.005,i)]),5,{col:"#6f7f42",dat:[Q.tallo,.2,.3,.5]});for(let i=0;i<15;i++){let a=k(.08,.98,i/14),o=(i%2?1:-1)*k(74,26,a)*Ze;n.con(de([.02*A(a*4),a*.92,0],[A(o),O(o),(e()-.3)*.7],(e()-.5)*.8),()=>ht(n,{largo:k(.32,.17,a),ancho:.52,beta:[.95,.95],dientes:[7,.08],pasos:9,cae:.7,col:["#3a6828","#86ac47"],trans:.8,brillo:.45},e))}}},flores:{siempre:.7,n:.75,talla:.15,copa:.4,lado:.5,arriba:.6,alto:.98,dibuja:Cr("manzano")},hoja:{}},roca:{alto:1.2,semilla:91,rigidez:0,roca:{talla:1,chata:.66},corteza:{tipo:"lisa",col:["#4d473d","#8a8273","#a69e8d"],celdas:5,talla:1,liquen:.7}},arenisca:{alto:1.2,semilla:93,rigidez:0,roca:{talla:1,chata:.55},corteza:{tipo:"lisa",col:["#6b4c38","#a67c5d","#c09a78"],celdas:3,talla:1,liquen:.2}},leno:{alto:1.4,semilla:95,rigidez:0,tronco:{radio:.45},leno:{largo:9,radio:.44,ramas:5},corteza:{tipo:"fibrosa",col:["#3a2f25","#857461","#9c8d77"],celdas:6,talla:1,liquen:.45}}};for(let n in xa)ba[n]&&(ba[n].lejos=xa[n]);function e_(n=128){let e=Gt(77),t=Array.from({length:26},()=>[ze((e()-.5)*14),ze((e()-.5)*14),e()*me,.3+e()]).filter(o=>o[0]||o[1]),i=new Uint8Array(n*n*4);for(let o=0;o<n;o++)for(let r=0;r<n;r++){let s=0,l=0;for(let[c,u,d,f]of t){let h=O((c*r+u*o)/n*me+d)*f/Math.hypot(c,u);s+=h*c,l+=h*u}i.set([128+s*13,128+l*13,0,255],(o*n+r)*4)}let a=new Bn(i,n,n,Mn,mn);return a.wrapS=a.wrapT=On,a.minFilter=Kt,a.magFilter=Zt,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var qp;function x0(n,e,{fondo:t="#2c3a24",nivel:i=0,corre:a=[.05,.02],claro:o=[.085,.125,.068]}={}){qp??=e_();let r=Array.from({length:6},()=>new st(0,0,-99,0)),s=0,l={gotas:{value:r},ola:{value:qp},alturas:{value:n.alturas},ladoT:{value:n.lado},solD:{value:e.astro||e.dir},solC:{value:e.sol.color},solI:{value:1},corre:{value:new qe(...a)},claroA:{value:new X(...o)}},c=gi(new rr({transparent:!0}),"agua",l,[["#include <common>",`#include <common>
varying vec3 vMu;`],["#include <begin_vertex>","vec3 transformed=position;vMu=(modelMatrix*vec4(position,1.)).xyz;"]],[["#include <common>",`#include <common>
uniform sampler2D ola,alturas;uniform vec4 gotas[6];uniform float ladoT,tiempo,solI;uniform vec3 solD,solC,cieloA,sueloA,ojo,claroA;uniform vec2 corre;varying vec3 vMu;`+ri],["#include <map_fragment>",`vec2 pA=vMu.xz;float hA=texture2D(alturas,pA/ladoT+.5).r,pr=vMu.y-hA;if(pr<-.05)discard;vec3 ve=normalize(ojo-vMu);float dA=distance(ojo,vMu);
 // Tres capas de rizos a escalas que no coinciden y rachas de viento: hay zonas lisas como espejo.
 float ra=smoothstep(.34,.66,fb(pA*.021+vec2(tiempo*.018,-tiempo*.011))),lj=smoothstep(12.,120.,dA);
 vec2 n1=texture2D(ola,mat2(.93,.37,-.37,.93)*pA*.043+corre*tiempo*.5).xy-.5,n2=texture2D(ola,mat2(.55,.83,-.83,.55)*pA*.137-corre.yx*tiempo*.9).xy-.5,n3=texture2D(ola,mat2(.2,.98,-.98,.2)*pA*.41+corre*tiempo*1.7).xy-.5;
 vec2 nq=(n1*.10+n2*mix(.05,.13,ra)+n3*mix(.02,.12,ra)*(1.-lj))*mix(1.,.5,lj);
 // Anillos donde alguien bebe o pisa el agua.
 for(int i=0;i<6;i++){vec4 g=gotas[i];float ed=tiempo-g.z;if(ed<3.5&&g.w>0.){vec2 dg=pA-g.xy;float lg=length(dg)+.001;nq+=dg/lg*sin(lg*8.-ed*11.)*exp(-lg*.55-ed*1.1)*smoothstep(ed*2.4+.3,ed*2.4-.5,lg)*g.w*.34;}}
 vec3 nA=normalize(vec3(nq.x,1.,nq.y));
 float fr=.02+.98*pow(1.-max(dot(nA,ve),0.),5.);vec3 rA=reflect(-ve,nA);rA.y=abs(rA.y);
 vec3 cie=mix(fogColor*1.05,cieloA*.36,smoothstep(.0,.55,rA.y));
 // Silueta de los \xE1rboles de la otra orilla, reflejada con altura irregular.
 float az=atan(rA.z,rA.x)*7.+pA.x*.013,li=.10+.16*ru(vec2(az,3.))+.09*ru(vec2(az*4.3,7.))+.03*ru(vec2(az*19.,1.));
 vec3 mon=cieloA*vec3(.050,.082,.040)*(.7+.6*ru(vec2(az*6.,rA.y*22.)));cie=mix(mon,cie,smoothstep(li-.035,li+.045,rA.y));
 float mA=fb(pA*.028+vec2(tiempo*.006,0.));vec3 ag=claroA*mix(vec3(1.25,1.08,.72),vec3(.80,1.05,1.0),smoothstep(.3,.7,mA))*(cieloA*.62+solC*solI*.24);ag=mix(ag,ag*vec3(.40,.58,.52),smoothstep(.2,1.8,pr))*mix(.86,1.16,ra)*(1.+(n1.x+n2.y)*1.1);
 vec3 co=mix(ag,cie,clamp(fr*1.35+.03,0.,1.));float br=pow(max(dot(rA,solD),0.),520.)*9.+pow(max(dot(rA,solD),0.),60.)*.10;co+=solC*solI*br*.35;
 float es=smoothstep(.10,.02,abs(pr-.05-.03*sin(tiempo*.7+pA.x*.6+pA.y*.4)))*.16;co+=es*cieloA*.5;
 diffuseColor=vec4(co,mix(.18,.96,smoothstep(.0,1.15,pr)));diffuseColor.a=max(diffuseColor.a*step(0.,pr),es*step(0.,pr));`]]),u=new ut(new Dn(n.lado,n.lado).rotateX(-fe/2),c);return u.position.y=i,u.renderOrder=5,u.frustumCulled=!1,u.userData.uniforms=l,u.userData.gota=(d,f,h=1)=>r[s=(s+1)%6].set(d,f,rn.tiempo.value,h),u.userData.libera=()=>(u.geometry.dispose(),c.dispose()),u}var t_={esfera:n=>Tt(Le(0,1-te(2*n-1,2))),domo:n=>te(Le(0,1-te(n,2.4)),.5)*Nt(-.02,.1,n+.04),huevo:n=>te(A(fe*te(we(n),.72)),.7),parasol:n=>te(we(n),.55)*Tt(Le(0,1-te(n,5))),abanico:n=>(.25+.75*te(n,.8))*Tt(Le(0,1-te(n,7))),columna:n=>te(A(fe*we(n*.94+.05)),.35)};function n_(n,e){let t=n.copa,i=n.alto,a=t.radio,o=t.base*i,r=i-o,s=i/(t.finura||40),l=t_[t.perfil||"esfera"],c=U=>a*l(we((U-o)/r)),u=[],d=[];for(let U=0,H=0;U<(t.lobulos??9)&&H<400;H++){let L=k(.12,.9,te(e(),.8)),F=U*We+e()*.8,G=k(.42,.72,e())*(L>.8?.4:1),j=o+L*r,J=[O(F)*c(j)*G,j,A(F)*c(j)*G],W=a*k(.36,.54,e())*(t.lobulo??1);d.some(ee=>Li(nn(ee.p,J))<(ee.k+W)*.46)||(d.push({p:J,k:W}),U++)}let f=t.puntos||900;for(let U=0,H=0;U<f&&H<f*40;H++){let L;if(d.length){let F=d[mt(e()*d.length)],G=e()*2-1,j=e()*me,J=Tt(1-G*G),W=F.k*te(k(t.hueco??.28,1,e()),1/3);if(L=[F.p[0]+O(j)*J*W,F.p[1]+G*W*(t.chato??.72),F.p[2]+A(j)*J*W],L[1]<o*.96||L[1]>i||Wt(L[0],L[2])>c(L[1])*1.06)continue}else{let F=o+e()*r,G=e()*me,j=c(F)*Tt(k(t.hueco??.15,1,e()));if(e()>te(c(F)/a,2)+.05)continue;L=[O(G)*j,F,A(G)*j]}u.push(L),U++}let h=[],p=[],v=(U,H)=>(h.push(U),p.push(H),h.length-1),g=(e()-.5)*(n.tronco.curva??.08)*i,m=(e()-.5)*(n.tronco.curva??.08)*i,x=e()*me,y=t.horqueta?o*t.horqueta.desde:o,M=v([0,0,0],-1),S=U=>{let H=U/i;return[g*H*(1+.6*A(H*5+x)),U,m*H*(1+.6*O(H*4+x))]},w=Le(3,ze(y/s));for(let U=1;U<=w;U++)M=v(S(y*U/w),M);let b=[];if(t.horqueta){let{n:U,abre:H}=t.horqueta,L=e()*me;for(let F=0;F<U;F++){let G=L+F*me/U+(e()-.5)*.6,j=H*Ze*k(.7,1.15,e()),J=(o-y)*k(.95,1.35,e())+s*2,W=Le(3,ze(J/s)),ee=t.horqueta.pie?v(xe(h[M],[O(G),0,A(G)],t.horqueta.pie*k(.6,1.2,e())),M):M;for(let ie=1;ie<=W;ie++){let _e=ie/W,le=j*(1-.45*_e);ee=v(xe(h[ee],[O(G)*A(le),O(le),A(G)*A(le)],J/W),ee)}b.push(ee)}}else b.push(M);let T=u.length,D=new Int32Array(T).fill(-1),N=new Float64Array(T).fill(1e18),E=new Uint8Array(T).fill(1),P=te((t.alcance??9)*s,2),_=te((t.llega??1.9)*s,2),C=0,R=()=>{for(let U=0;U<T;U++){if(!E[U])continue;let[H,L,F]=u[U];for(let G=C;G<h.length;G++){if(G<w*.6)continue;let j=h[G],J=(j[0]-H)**2+(j[1]-L)**2+(j[2]-F)**2;J<N[U]&&(N[U]=J,D[U]=G)}N[U]<_&&(E[U]=0)}C=h.length};R();let I=new Map;for(let U=0;U<220&&h.length<(t.tope||4200);U++){let H=new Map,L=U<30?1e18:P;for(let G=0;G<T;G++){if(!E[G]||N[G]>L)continue;let j=D[G],J=nt(nn(u[G],h[j])),W=H.get(j);W?(W[0]+=J[0],W[1]+=J[1],W[2]+=J[2]):H.set(j,J)}if(!H.size)break;let F=0;for(let[G,j]of H){let J=p[G]<0?[0,1,0]:nt(nn(h[G],h[p[G]])),W=nt(j);W=nt([W[0]+J[0]*(t.inercia??.35)+(e()-.5)*.3,W[1]+J[1]*(t.inercia??.35)+(t.sube??.12)+(e()-.5)*.3,W[2]+J[2]*(t.inercia??.35)+(e()-.5)*.3]);let ee=xe(h[G],W,s),ie=I.get(G)||[];ie.some(_e=>Li(nn(h[_e],ee))<s*.45)||(ie.push(v(ee,G)),I.set(G,ie),F++)}if(!F)break;R()}return i_(h,p,n,e)}function i_(n,e,t,i){let a=n.length,o=n.map(()=>[]);for(let h=1;h<a;h++)o[e[h]].push(h);for(let h=0;h<2;h++)for(let p=a-1;p>0;p--){if(!o[p].length||e[p]<0)continue;let v=n[e[p]],g=n[o[p][0]];for(let m of[0,1,2])n[p][m]=k(n[p][m],(v[m]+g[m])/2,.4)}let r=new Float64Array(a);for(let h=a-1;h>=0;h--)r[h]=o[h].length?o[h].reduce((p,v)=>p+r[v],0):1;let s=t.tronco.radio,l=t.tronco.punta??.012,c=t.copa.reparto??2.15,u=h=>s*te(r[h]/r[0],1/c),d=[],f=[[0,-1,0,0]];for(;f.length;){let[h,p,v,g]=f.pop(),m={p:[],s:[],nivel:g},x=v,y=h;for(p>=0&&(m.p.push([...n[p],at(u(h)*1.25,u(p))]),m.s.push(x),x+=Li(nn(n[h],n[p])));m.p.push([...n[y],u(y)]),m.s.push(x),!!o[y].length;){let S=[...o[y]].sort((w,b)=>r[b]-r[w]);for(let w of S.slice(1))f.push([w,y,x,g+1]);x+=Li(nn(n[S[0]],n[y])),y=S[0]}let M=m.s[m.s.length-1]-v||1;for(let S=0;S<m.p.length;S++){let w=(m.s[S]-v)/M;m.p[S][3]=k(m.p[S][3],at(l,m.p[S][3]),te(w,g?1.6:3)),S&&(m.p[S][3]=Le(m.p[S][3],m.p[S-1][3]-(g?.1:.16)*(m.s[S]-m.s[S-1])))}if(!g&&t.tronco.panza)for(let S of m.p)S[3]*=1+t.tronco.panza*A(fe*we(S[1]/(t.copa.base*t.alto)));d.push(m)}return{tallos:d,brotes:Xp(d,t,i)}}function Xp(n,e,t){let i=[],a=e.follaje?.madera??.05,o=e.follaje?.cada??.5;for(let{p:r,s}of n){let l=t()*o;for(let c=1;c<r.length;c++){let u=c===r.length-1;if(r[c][3]>a&&!u)continue;let d=nt(nn(r[c],r[c-1])),f=Li(nn(r[c],r[c-1]));for(l-=f;l<0;){let h=we(1+l/f);i.push({p:[0,1,2].map(p=>k(r[c-1][p],r[c][p],h)),d,s:k(s[c-1],s[c],h),fin:!1}),l+=o*(.7+.6*t())}u&&i.push({p:r[c].slice(0,3),d,s:s[c],fin:!0})}}return i}function a_(n,e){let t=n.eje,i=n.alto,a=n.tronco.radio,o=[],r=[],s=26,l=(e()-.5)*(n.tronco.curva??.03)*i,c=(e()-.5)*(n.tronco.curva??.03)*i,u=e()*me,d=m=>[l*m*m+.004*i*A(m*9+u),m*i,c*m*m+.004*i*O(m*8+u)],f=m=>Le(a*te(1-m,n.tronco.conicidad??.85),.012),h={p:[],s:[],nivel:0};for(let m=0;m<=s;m++){let x=te(m/s,.92);h.p.push([...d(x),f(x)]),h.s.push(x*i)}o.push(h);let p=t.ramas,v=t.verticilo||0,g=t.base??.12;for(let m=0;m<p;m++){let x=v?mt(m/v)/mo(p/v):m/p,y=k(g,.985,te(x,t.junta??.9))+(e()-.5)*(v?.006:.012),M=v?m%v/v*me+mt(m/v)*1.1+(e()-.5)*.35:m*We+(e()-.5)*.4,S=(y-g)/(1-g),w=i*t.largo(S)*k(.82,1.12,e());if(w<.08||t.falta&&e()<t.falta*(1-S))continue;let b=k(t.angulo[0],t.angulo[1],S)*Ze+(e()-.5)*.14,T=d(y),D=[O(M),0,A(M)],N=[],E=[],P=7,_=at(f(y)*.62,w*(t.robusta??.014)+.008),C=T,R=y*i;for(let j=0;j<=P;j++){let J=j/P,W=b+(t.cae??.25)*A(J*fe*.62)-(t.alza??.35)*J*J;if(j){let ee=[D[0]*A(W),O(W),D[2]*A(W)];C=xe(C,ee,w/P),R+=w/P}N.push([...C,Le(_*(1-J*.86),.005)]),E.push(R)}o.push({p:N,s:E,nivel:1});let I=j=>{let J=we(j)*P,W=at(P-1,mt(J)),ee=N[W],ie=N[W+1];return[[0,1,2].map(_e=>k(ee[_e],ie[_e],J-W)),nt(nn(ie,ee)),k(E[W],E[W+1],J-W)]},U=Le(2,ze((t.ramillas??10)*te(w/(i*.2),.7))),H=t.ancho??.42;for(let j=0;j<U;j++){let J=k(t.desnuda??.2,.97,(j+.5)/U),[W,ee,ie]=I(J),_e=j%2?1:-1,le=w*H*te(1-J*.8,.8)*k(.75,1.15,e()),re=nt(gn([0,1,0],ee)),pe=(t.abre??55)*Ze,Se=nt(xe(xe(ee.map(Ee=>Ee*O(pe)),re,_e*A(pe)),[0,1,0],(e()-.5)*(t.fofo??.25)-(t.pende??.05)));if(le>.5&&!t.sinRamillas){let Ee=[0,.5,1].map(be=>[...xe(xe(W,Se,le*be),[0,1,0],-(t.pende??.05)*le*be*be),k(at(.018,_*.5),.004,be)]);o.push({p:Ee,s:[ie,ie+le*.5,ie+le],nivel:2})}let Me=Le(1,ze(le/(n.follaje.cada??.6)));for(let Ee=0;Ee<Me;Ee++)r.push({p:xe(xe(W,Se,le*Ee/Me),[0,1,0],-(t.pende??.05)*le*te(Ee/Me,2)),d:Se,s:ie+le*Ee/Me,fin:Ee===Me-1,plano:t.plano})}let[L,F,G]=I(.94);r.push({p:L,d:F,s:G,fin:!0,plano:t.plano})}return r.push({p:d(.97),d:[0,1,0],s:i*.97,fin:!0},{p:d(.9),d:[.1,1,.1],s:i*.9,fin:!0}),{tallos:o,brotes:r}}function o_(n,e){let t=n.roseta,i=n.tronco?.alto??0,a=[],o=[],r=(e()-.5)*2*(n.tronco?.curva??.1)*i,s=(e()-.5)*2*(n.tronco?.curva??.1)*i,l=u=>[r*te(u,1.7),u*i,s*te(u,1.7)],c=[[l(1),nt([r*.8,i||1,s*.8]),1,i]];if(i>.05){let u=[],d=[];for(let f=0;f<=14;f++){let h=f/14;u.push([...l(h),n.tronco.radio*k(1,n.tronco.punta??.72,h)*(1+(n.tronco.panza??0)*A(h*fe))]),d.push(h*i)}a.push({p:u,s:d,nivel:0})}if(t.brazos){c.length=0;let u=(d,f,h,p,v,g)=>{let m=g?t.brazos.n:0,x=xe(d,f,h);a.push({p:[0,.35,.7,1].map(S=>[...xe(xe(d,f,h*S),[0,1,0],.12*h*S*S),p*k(1,.8,S)]),s:[0,.35,.7,1].map(S=>v+h*S),nivel:t.brazos.veces-g+1});let y=xe(x,[0,1,0],.12*h);if(!m)return c.push([y,nt(xe(f,[0,1,0],.5)),t.brazos.talla??1,v+h]);let M=e()*me;for(let S=0;S<m;S++){let w=M+S*me/m+(e()-.5)*.5,b=(t.brazos.abre??38)*Ze*k(.75,1.2,e()),T=Fa(f),D=gn(f,T);u(y,nt(xe(xe(f.map(N=>N*O(b)),T,A(b)*O(w)),D,A(b)*A(w))),h*(t.brazos.acorta??.72),p*.78,v+h,g-1)}};u(l(1),[0,1,0],t.brazos.largo,n.tronco.radio*(n.tronco.punta??.72),i,t.brazos.veces)}for(let[u,d,f,h]of c){let p=t.hojas,v=Fa(d),g=gn(d,v);for(let m=0;m<p;m++){let x=m/Le(1,p-1),y=m*(t.giro?t.giro*Ze:We)+(e()-.5)*.2,M=k(t.angulo[0],t.angulo[1],te(x,t.reparto??.9))*Ze+(e()-.5)*.12,S=xe(v.map(T=>T*O(y)),g,A(y)),w=t.largo*f*(t.crece?t.crece(x):k(.8,1,A(fe*at(1,x+.25))))*k(.9,1.08,e()),b=xe(xe(u,d,-(t.corona??.12)*x*(n.tronco?.radio??.1)*6),S,(n.tronco?.radio??.03)*.6);o.push({b,fuera:nt(S),dir:d,inc:M,L:w,W:w*t.ancho,arco:(t.arco??1)*k(.8,1.2,e()),t:x,s:h,seca:t.secas&&x>1-t.secas})}}return{tallos:a,brotes:[],frondas:o}}function r_(n,e){let t=n.varas,i=n.tronco.radio,a=[];for(let o=0;o<t.n;o++){let r=Tt((o+.5)/t.n),s=o*We+(e()-.5)*.5,l=(t.abre??20)*Ze*k(.35,1.1,r)+(e()-.5)*.08,c=n.alto*k(t.corta??.75,1,e()),u=t.tramos??9,d=[],f=[],h=[O(s)*(t.radio??.1)*r,0,A(s)*(t.radio??.1)*r],p=s;for(let v=0;v<=u;v++){let g=v/u;if(v){let m=l+(t.arco??0)*g*g;p+=(e()-.5)*(t.tuerce??.25),h=xe(h,[O(p)*A(m),O(m),A(p)*A(m)],c/u)}d.push([...h,i*k(1,t.punta??.4,g)*k(.85,1.1,o*.37%1)]),f.push(c*g)}a.push({p:d,s:f,nivel:0});for(let v=0;v<(t.ramas??0);v++){let g=k(t.desde??.3,.97,(v+e()*.7)/t.ramas),m=at(u-.001,g*u),x=d[mt(m)],y=d[mt(m)+1],M=[0,1,2].map(D=>k(x[D],y[D],m%1)),S=v*We+s,w=(t.lado??50)*Ze,b=n.alto*(t.largo??.16)*k(1,.45,(g-(t.desde??.3))/.7)*k(.8,1.2,e()),T=D=>[...xe(xe(M,[O(S)*A(w),O(w),A(S)*A(w)],b*D),[0,1,0],-(t.pende??0)*b*D*D),k(x[3]*.4,.003,D)];a.push({p:[0,.33,.66,1].map(T),s:[0,.33,.66,1].map(D=>c*g+b*D),nivel:1})}}return{tallos:a,brotes:Xp(a,n,e)}}function s_(n,e){let t=n.mata,i=[];for(let a=0;a<t.n;a++){let o=a*We+e()*.7,r=(t.radio??.3)*Tt((a+.3*e())/t.n),s=(t.abre??12)*Ze*(r/(t.radio||1))+(e()-.5)*.12,l=t.alto*k(.72,1.1,e()),c=mt(e()*(t.dibujos??2));i.push({p:[O(o)*r,0,A(o)*r],d:nt([O(o)*A(s),O(s),A(o)*A(s)]),giro:e()*fe,h:l,w:l*t.ancho,cual:c,az:e()})}return{tallos:[],brotes:[],pies:i}}function l_(n,e){let{largo:t,radio:i,ramas:a=4}=n.leno,o=[],r=[],s=e()*me,l=[];for(let c=0;c<=12;c++){let u=c/12,d=at(1,at(u,1-u)*16+.12);o.push([(u-.5)*t,i*.62+A(u*4+s)*i*.12,A(u*3+s)*t*.02,i*k(1,.66,u)*d]),r.push(u*t)}l.push({p:o,s:r,nivel:1});for(let c=0;c<a;c++){let u=k(.3,.9,e()),d=k(.2,fe-.2,e()),f=i*k(.8,3,e()),h=o[ze(u*12)],p=nt([.7,A(d),O(d)]);l.push({p:[0,.5,1].map(v=>[...xe(h.slice(0,3),p,f*v),i*.24*k(1,.5,v)]),s:[0,f/2,f],nivel:2})}return{tallos:l,brotes:[]}}function c_(n,e,t){let i=e.flores,a=[],o=(r,s,l,c=1,u=t())=>a.push({p:r,n:nt(s),t:i.talla*c*k(.8,1.15,t()),s:l,az:u});if(i.flota)for(let r=0;r<i.n;r++){let s=r*We,l=i.flota*Tt((r+.4*t())/i.n);o([O(s)*l,(i.sube??.03)+.012*t(),A(s)*l],[(t()-.5)*.12,1,(t()-.5)*.12],0)}else if(n.pies)for(let r of n.pies)t()<(i.n??1)&&o(xe(r.p,r.d,r.h*(i.alto??.97)),xe(xe(r.d,[O(r.giro),0,A(r.giro)],i.lado??.3),[0,1,0],i.arriba??.2),0,1,r.az);else if(n.frondas){let r=n.frondas[0];for(let s=0;s<i.n;s++){let l=s*We,c=[O(l),0,A(l)];o(xe(xe(r.b,r.dir,i.sube??.1),c,s?i.radio??.12:0),xe([0,1,0],c,s?.7:0),0)}}else{let r=n.brotes.filter(l=>l.fin),s=[0,1,2].map(l=>r.reduce((c,u)=>c+u.p[l],0)/Le(1,r.length));for(let l=0;l<i.n&&r.length;l++){let c=r[mt(t()*r.length)],u=nt(nn(c.p,s));o(xe(c.p,nt(xe(c.d,u,.6)),(e.follaje?.carta??1)*(i.lejos??.62)),xe(xe(u,[0,1,0],i.arriba??.75),c.d,.4),c.s)}}n.flores=a}var Yp=(n,e=1)=>{let t=Gt(e*7919+(n.semilla||1)),i=n.mata?s_(n,t):n.copa?n_(n,t):n.eje?a_(n,t):n.roseta?o_(n,t):n.varas?r_(n,t):n.leno?l_(n,t):{tallos:[],brotes:[]};return n.flores&&c_(i,n,t),i},Zp=[{lados:1,minimo:0,cartas:1,crece:1,cruce:2,frondas:1},{lados:.62,minimo:.022,cartas:.42,crece:1.5,cruce:1,frondas:.72},{lados:.4,minimo:.05,cartas:.13,crece:2.5,cruce:1,frondas:.45}];function Jp(n,e,t=0){let i=Zp[t],a=[],o=[],r=[],s=[],l=[],c=[],u=Le(...n.tallos.map(h=>h.s[h.s.length-1]),.01),d=e.tronco?.raiz??{sube:1.1,fuera:.55,lobulos:5};for(let[h,{p,s:v,nivel:g}]of n.tallos.entries()){if(p[0][3]<i.minimo&&g)continue;let m=[0];for(let D=1;D<p.length-1;D++){let N=p[m[m.length-1]],E=nt(nn(p[D],N)),P=nt(nn(p[D+1],p[D])),_=Li(nn(p[D],N));(go(E,P)<1-.006*(1+t*3)||kt(p[D][3]-N[3])>N[3]*(.16+t*.12)||_>(g?14+t*12:5)*p[D][3]*2||!g&&p[D][1]<p[0][3]*6)&&m.push(D)}m.push(p.length-1);let x=p[0][3],y=Le(3,ze((g?we(4+x*34,4,10):we(12+x*10+(d.lobulos||0)*1.6,10,x>1.4?46:30))*i.lados)),M=a.length/3,S=Le(1,ze(me*x/(e.corteza?.talla??.9))),w=g?0:.25+x*.3,b=Fa(nt(nn(p[m[1]],p[0]))),T=0;for(let D=0;D<m.length;D++){let N=m[D],E=p[N],P=nt(nn(p[m[at(m.length-1,D+1)]],p[m[Le(0,D-1)]]));b=nt(nn(b,P.map(C=>C*go(b,P))));let _=gn(P,b);D&&(T+=Wt(Li(nn(E,p[m[D-1]])),E[3]-p[m[D-1]][3]));for(let C=0;C<=y;C++){let R=C/y*me,I=E[3],U=0;if(!g&&t<3){let F=E[1]/(x*d.sube*2.2),G=te(.5+.5*O(R*(d.lobulos||5)+1.7*A(R*2+h)),d.filo??1.3);U=po(-F)*d.fuera*(.35+.95*G),I*=1+U+(e.tronco.acanala||0)*(G-.5)*po(-F*.12)}let H=xe(b.map(F=>F*O(R)),_,A(R));a.push(E[0]+H[0]*I,E[1]+H[1]*I-(D?0:w),E[2]+H[2]*I);let L=nt([H[0],H[1]+U*.35,H[2]]);o.push(ze(L[0]*127),ze(L[1]*127),ze(L[2]*127),0),r.push(C/y*S,(T-(D?0:w))/(e.corteza?.talla??.9)),s.push(ze(255*v[N]/u),ze(255*we(E[3]/(e.tronco?.radio||.1))),ze(255*(h*.37%1)),g?ze(255*Nt(0,.35,D/(m.length-1))*.5+127):255),l.push(E[0],E[1],E[2])}}for(let D=0;D<m.length-1;D++)for(let N=0;N<y;N++){let E=M+D*(y+1)+N,P=E+y+1;c.push(E,E+1,P,E+1,P+1,P)}}if(!a.length)return null;let f=new It;return f.setAttribute("position",new Xe(Float32Array.from(a),3)),f.setAttribute("normal",new Xe(Int8Array.from(o),4,!0)),f.setAttribute("uv",new Xe(Float32Array.from(r),2)),f.setAttribute("vida",new Xe(Uint8Array.from(s),4,!0)),t||f.setAttribute("eje",new Xe(Float32Array.from(l),3)),f.setIndex(new Xe(a.length/3>65535?Uint32Array.from(c):Uint16Array.from(c),1)),f}function $p(n,e,t=0,i=1,a=0,o=0){let r=Zp[t],s=Gt(i*31+5+t),l=e.follaje||{},c=Le(...n.tallos.map(E=>E.s[E.s.length-1]),.01),u=[],d=[],f=[],h=[],p=[],v=[],g=n.brotes,m=[],x=g.length?g.map(E=>E.p):(n.frondas||n.pies||n.flores||[]).map(E=>E.L?xe(E.b,E.fuera,E.L*.5):E.p),y=[0,1,2].map(E=>x.reduce((P,_)=>P+_[E],0)/Le(1,x.length)),M=[0,1,2].map(E=>Le(.1,Tt(x.reduce((P,_)=>P+(_[E]-y[E])**2,0)/Le(1,x.length))*1.9));y[1]-=M[1]*.35;let S=Le(.05,g.length?(l.carta??1)*r.crece*1.6:0,...(n.frondas||[]).map(E=>Le(E.L,E.W*1.6)*1.15),...(n.pies||[]).map(E=>Le(E.h,E.w*2)*1.2),...(n.flores||[]).map(E=>E.t*1.3)),w=(E,P,_,C,R,I,U,H,L)=>(u.push(...E),d.push(ze(P[0]/S*32767),ze(P[1]/S*32767),ze(P[2]/S*32767),0),f.push(ze(_[0]*127),ze(_[1]*127),ze(_[2]*127),0),h.push(ze(C*255),ze(R*255),ze(I*255),ze(U*255)),p.push(ze(255*we(H/c)),L,ze(s()*255),0),u.length/3-1),b=(E,P)=>E.map(_=>_.az).sort((_,C)=>_-C)[Le(Math.min(2,E.length),Math.ceil(P*E.length))-1]??0;if(n.pies&&t>=(e.mata.desde||0)){let E=n.pies.length<6,P=t&&b(n.pies,E?[1,1,.62][t]:[1,.62,.36][t]);for(let _ of n.pies){if(t&&_.az>P)continue;let C=t?n.pies.length<4||E&&t<2?2:1:e.mata.cruce??1,R=t>1?1:2;for(let I=0;I<C;I++){let U=_.giro+I*fe/C,H=_.w/2*(E?[1,1.1,1.35]:[1,1.25,1.6])[t],L=[O(U),0,A(U)];L=nt(nn(L,_.d.map(j=>j*go(L,_.d))));let F=gn(L,_.d),G;for(let j=0;j<=R;j++){let J=j/R,W=xe(_.d.map(ie=>ie*J*_.h),F,(e.mata.dobla??.12)*_.h*J*J),ee=[-1,1].map(ie=>w(_.p,xe(W,L,ie*H),nt(xe(xe([0,1,0],F,.35),L,ie*.3)),.5+ie*.5,J,k(e.mata.sombra??.5,1,J),_.az,0,_.cual));G&&v.push(G[0],G[1],ee[0],G[1],ee[1],ee[0]),G=ee}}}}if(n.frondas)for(let E of n.frondas){if(t&&n.frondas.length>9&&E.t*7.77%1>r.frondas)continue;let P=(e.roseta.pasos||[9,5,3])[t],_=n.frondas.length>9?[1,1.16,1.42][t]:1,C=s(),R=nt(gn(E.dir,E.fuera)),I=e.roseta.pliegue??.3,U=E.seca?1:0,H=[0,0,0],L=[];for(let F=0;F<=P;F++){let G=F/P,j=E.inc+E.arco*te(G,e.roseta.dobla??1.5)*(E.inc>1.9?.25:1),J=xe(E.dir.map(le=>le*O(j)),E.fuera,A(j)),W=nt(xe(E.dir.map(le=>le*A(j)),E.fuera,-O(j)));F&&(H=xe(H,J,E.L/P));let ee=E.W/2*_,ie=t<2?[-1,0,1]:[-1,1],_e=ie.map(le=>{let re=xe(xe(H,R,le*ee*(1-I*.35)),W,kt(le)*ee*I*(e.roseta.pliega??1)*(1-1.6*G*(e.roseta.vence??.4)));return w(E.b,re,nt(xe(W,R,-le*I*.9)),.5+le*.5,G,k(.55,1,G)*(E.seca?.6:1),C,E.s,U)});if(F)for(let le=0;le<ie.length-1;le++)v.push(L[le],L[le+1],_e[le],L[le+1],_e[le+1],_e[le]);L=_e}}if(g.length){let E=(l.max??1700)*r.cartas,P=g.length*(l.dobles??1),_=at(1,E/P),C=(l.carta??1)*(l.justo?at(r.crece,1.12*Tt(at(1,(l.max??1700)/P)/_)):r.crece);for(let R of g)for(let I=0;I<(l.dobles??1);I++)s()>_*(R.fin?1.25:.9)||m.push([R,C*k(.78,1.16,s())*(R.fin?1:.88)]);for(let[R,I]of m){let U=[0,1,2].map(W=>(R.p[W]-y[W])/M[W]),H=nt(U.map((W,ee)=>W/M[ee])),L=Li(U),F=nt(xe(xe(R.d,H,l.afuera??.35),[0,1,0],l.sube??.1).map(W=>W+(s()-.5)*(l.revuelto??.7))),G=k(l.sombra??.42,1,Nt(.3,1.25,L))*k(.78,1,Nt(-1,.7,U[1])),j=s(),J=R.plano?1:r.cruce;for(let W=0;W<J;W++){let ee=nt(gn(F,R.plano?[0,1,0]:[s()-.5,s()-.5,s()-.5]));R.plano&&(ee=rp(ee,F,(s()-.5)*.7)),W&&(ee=nt(gn(F,ee)));let ie=gn(ee,F),_e=go(ie,xe(H,[0,1,0],.4))<0?ie.map(be=>-be):ie,le=I*(l.proporcion??1)/2,re=(l.cuelga??.16)*I,pe=t?1:2,Se=(be,Fe)=>nt(xe(xe(xe(H,_e,l.plana??.55),ee,be*.35),F,(Fe-.5)*.35)),Me=-(l.mete??.12)*I,Ee;for(let be=0;be<=pe;be++){let Fe=be/pe,Je=xe(xe(F.map(gt=>gt*(Fe*I+Me)),[0,1,0],-re*Fe*Fe),_e,-.1*I*Fe*(1-Fe)),ft=[-1,1].map(gt=>w(R.p,xe(Je,ee,gt*le),Se(gt,Fe),.5+gt*.5,Fe,G,j,R.s,t>1?o:0));Ee&&v.push(Ee[0],Ee[1],ft[0],Ee[1],ft[1],ft[0]),Ee=ft}}}}let T=n.pies||e.flores?.flota,D=t&&n.flores?b(n.flores,(e.flores.flota?[1,.8,.5]:n.pies?n.pies.length<6?[1,1,.62]:[1,.62,.36]:[1,.5,.22])[t]):1;for(let E of n.flores||[]){if(t<(e.flores.desde||0)||t&&E.az>D)continue;let P=[4,2,1][t],_=E.t/2*(T?[1,1.12,1.35]:[1,1.35,1.9])[t],C=Fa(E.n),R=gn(E.n,C),I=E.az*me,U=xe(C.map(F=>F*O(I)),R,A(I)),H=gn(E.n,U),L=u.length/3;for(let F=0;F<=P;F++)for(let G=0;G<=P;G++){let j=G/P*2-1,J=F/P*2-1,W=j*j+J*J,ee=w(E.p,xe(xe(xe([0,0,0],U,j*_),H,J*_),E.n,(e.flores.copa??.25)*_*(W-.5)),nt(xe(xe(E.n,U,j*.35),H,J*.35)),G/P,F/P,1,E.az,E.s,a);p[ee*4+3]=255}for(let F=0;F<P;F++)for(let G=0;G<P;G++){let j=L+F*(P+1)+G;v.push(j,j+1,j+P+1,j+1,j+P+2,j+P+1)}}if(!v.length)return null;let N=new It;return N.setAttribute("position",new Xe(Float32Array.from(u),3)),N.setAttribute("fuera",new Xe(Int16Array.from(d),4,!0)),N.setAttribute("normal",new Xe(Int8Array.from(f),4,!0)),N.setAttribute("uvH",new Xe(Uint8Array.from(h),4,!0)),N.setAttribute("vida",new Xe(Uint8Array.from(p),4,!0)),N.setIndex(new Xe(u.length/3>65535?Uint32Array.from(v):Uint16Array.from(v),1)),N.userData.tam=S,N}function Kp(n,e,t){let{talla:i,chata:a=.62,filo:o=.5}=n.roca,r=Gt((n.semilla||1)*31+t*977),s=[22,12,7][e],l=[14,8,5][e],c=Array.from({length:11},()=>{let y=r()*me,M=r()*1.6-.6,S=Math.sqrt(Le(0,1-M*M));return[O(y)*S,M,A(y)*S,k(.62,.95,r())]}),u=[r()*9,r()*9,r()*9],d=[],f=[],h=[],p=[],v=[];for(let y=0;y<=l;y++)for(let M=0;M<=s;M++){let S=M%s/s*me,w=y/l*fe,b=[O(S)*A(w),O(w),A(S)*A(w)],T=1;for(let[N,E,P,_]of c){let C=b[0]*N+b[1]*E+b[2]*P;C>0&&(T=Math.min(T,k(1,_/C,C>_?.94:0)))}T*=1+.05*A(b[0]*5+u[0])*O(b[2]*6+u[1])+.025*A(b[1]*13+b[0]*11+u[2]);let D=[b[0]*T*i,(b[1]*T*a+a*.42)*i,b[2]*T*i*.84];d.push(...D),f.push(M/s*Le(1,ze(i*2.2)),y/l*Le(1,ze(i*1.4))),h.push(0,255,ze(255*r()),ze(255*k(.45,1,Le(0,Math.min(1,D[1]/(i*.4)))))),p.push(0,0,0)}for(let y=0;y<l;y++)for(let M=0;M<s;M++){let S=y*(s+1)+M,w=S+s+1;v.push(S,S+1,w,S+1,w+1,w)}let g=new It;g.setAttribute("position",new Xe(Float32Array.from(d),3)),g.setIndex(new Xe(Uint16Array.from(v),1)),g.computeVertexNormals();let m=g.attributes.normal.array,x=new Int8Array(m.length/3*4);for(let y=0;y<=l;y++){let M=y*(s+1)*3,S=M+s*3;for(let w=0;w<3;w++)m[M+w]=m[S+w]=m[M+w]+m[S+w]}for(let y=0;y<m.length/3;y++){let M=Wt(m[y*3],m[y*3+1],m[y*3+2])||1;for(let S=0;S<3;S++)x[y*4+S]=ze(m[y*3+S]/M*127)}return g.setAttribute("normal",new Xe(x,4,!0)),g.setAttribute("uv",new Xe(Float32Array.from(f),2)),g.setAttribute("vida",new Xe(Uint8Array.from(h),4,!0)),e||g.setAttribute("eje",new Xe(Float32Array.from(p),3)),g}var em=["madera","follaje","solido"];function u_(n,e,t,i){let a=new _n;return n.cuerpo(a,Gt((n.semilla||1)*53+i*7),t,e),a.idx.length?a.geometria({verticilos:!0,ejes:!t}):null}var Qp={lejos:1},f_=(n,e=1)=>{let t=Le(2,n)*e,i=Math.min(t*6*(n<5?1.7:1)*Qp.lejos,112+(Qp.lejos-1)*56),a=Math.min(t*3.2,i*.86);return[[0,0,t*1.15,t*1.25],[t*1.15,t*1.25,a*.94,a],[a*.94,a,i*.93,i]]};function b0(n,e,{px:t=512,corte:i=512,variantes:a=2,niveles:o=[0,1,2],detalle:r=1,crece:s}={}){let l=Gt((e.semilla||1)*101+7),c=e.follaje||{},u=!!e.roseta,d=!!e.mata,f=[],h=[0,-1,-1,-1],p=(P,_)=>P.con(new rt().makeScale(1/e.roseta.ancho,1,1/e.roseta.ancho),()=>Ki(P,{..._,largo:.96,sinPeciolo:!0,cae:0,varia:0},l));if(d){let P=e.mata,_=C=>R=>R.con(new rt().makeScale(1/P.ancho,1,1/P.ancho),()=>C(R,l));for(let C=0;C<(P.dibujos??2);C++)f.push(_((R,I)=>P.dibuja(R,I,C,!1)));e.florece&&(h[1]=f.length,f.push(_((C,R)=>P.dibuja(C,R,0,!0)))),e.fructifica&&(h[3]=f.length,f.push(_((C,R)=>P.dibuja(C,R,0,!1,!0))))}else u?(f.push(P=>p(P,e.hoja)),f.push(P=>p(P,{...e.hoja,col:["#5d4526","#8a6b3c"],nervio:"#6d5330",trans:.2,clase:7}))):e.ramita&&(f.push(P=>ja(P,e,l)),f.push(P=>ja(P,e,l)),e.florece&&(h[1]=f.length,f.push(P=>ja(P,e,l,{desnuda:!e.florece.conHoja,extra:e.florece.dibuja}))),e.caduca&&(h[2]=f.length,f.push(P=>ja(P,e,l,{desnuda:!0}))),e.fructifica&&(h[3]=f.length,f.push(P=>ja(P,e,l,{extra:e.fructifica.dibuja}))));let v=0;e.ramita&&o.includes(2)&&(v=f.length,f.push(P=>{let _=[0,1].map(()=>{let R=new _n;return ja(R,e,l),R}),C=9;P.tubo([0,.4,.8].map(R=>[.015*Math.sin(R*5),R,0,.009-R*.007]),4,{col:e.ramita.madera||"#6a5a41",dat:[0,0,.25,.5]});for(let R=0;R<C;R++){let I=R/(C-1),U=R%2?1:-1,H=R===C-1?.05:U*(78-50*I+14*(l()-.5))*.01745,L=R%3/2,F=.4*(.72+.42*l()),G=R===C-1?0:.1+.05*l(),j=[Math.sin(H)*G,.02+I*.6+Math.cos(H)*G,.05-L*.14];P.tubo([[0,.02+I*.6,0,.004],[...j,.003]],3,{col:e.ramita.madera||"#6a5a41",dat:[0,0,.25,.5]}),P.pega(_[R%2],de(j,[Math.sin(H),Math.cos(H),(l()-.5)*.4],(l()-.5)*1.1,F),1.08-L*.26)}}));let g=0;e.flores&&(g=f.length,f.push(P=>P.con(de([0,.5,0],[0,0,1],0,1),()=>e.flores.dibuja(P,l))));let m=2,x=Math.ceil(f.length/2),y=Math.round(t*(e.angosta??e.roseta?.angosta??(u?.5:d?we(e.mata.ancho,.25,1):1))),M=f.length?up(n,f,{columnas:m,ancho:y,alto:t}):null,S=e.corteza?pp(n,e.corteza,i):null,w=[e.alto,e.rigidez??.012],b=f_(e.alto,r*(e.detalle??1)),T={value:new st(1,e.flores?.siempre??0,0,0)},D={tinteA:{value:new X(...wn(e.otono?.[0]||"#c8892c"))},tinteB:{value:new X(...wn(e.otono?.[1]||"#a3411f"))}},N=[],E=[];for(let P=0;P<a;P++){let _=Yp(e,P+1);for(let C of o){let R=e.roca?Kp(e,C,P):S&&_.tallos.length?Jp(_,e,C):null,I=M?$p(_,e,C,P+1,g,v):null,U=e.cuerpo?u_(e,_,C,P):null,H=[...b[C]];C===o[0]&&(H[0]=H[1]=0),C===o[o.length-1]&&(H[2]=1e8,H[3]=1e9);let L={v:P,l:C,tramo:H};R&&(L.madera={g:R,...yp({corteza:S,porte:w,tramo:H,crece:s,conEje:C===0,liquen:e.corteza.liquen??0})}),U&&(L.solido={g:U,...Sp({porte:w,tramo:H,crece:s,temporada:T,conEje:C===0})}),I&&(L.follaje={g:I,..._p({cartas:M,tam:I.userData.tam,porte:w,columnas:m,filas:x,tramo:H,cuales:h,plana:u,clave:d?"m":"",relieve:e.relieve??.7,pasa:c.pasa,temporada:T,tinte:D,crece:s})}),E[C]=((R?.index.count||0)+(I?.index.count||0)+(U?.index.count||0))/3,N.push(L)}}return{sp:e,partes:N,temporada:T,tinte:D,tri:E,cartas:M,piel:S,tramos:b,libera(){M?.libera(),S?.libera();for(let P of N)for(let _ of em)P[_]&&(P[_].g.dispose(),P[_].m.dispose(),P[_].d.dispose())}}}function tm(n,e,t=!0){let i=[];for(let a of n.partes)for(let o of em){let r=a[o];if(!r)continue;let s=new fa(new Float32Array(e*4),4),l=r.g.clone();l.setAttribute("ind",s);let c=new ao(l,r.m,e);c.customDepthMaterial=r.d,c.castShadow=t,c.receiveShadow=!0,c.frustumCulled=!1,c.count=0,c.userData={v:a.v,l:a.l,tramo:a.tramo,ind:s,parte:o},i.push(c)}return i}var Xn=6,d_=(n,e)=>{let t=n*2-1,i=e*2-1,a=(t+i)/2,o=(t-i)/2;return new X(a,1-Math.abs(a)-Math.abs(o),o).normalize()},nm="uniform mat4 projectionMatrix,modelViewMatrix;out vec2 vU;out vec3 vN;out vec4 vD;",h_=`in vec3 position;in vec4 fuera,normal,uvH,vida;uniform float tam;uniform vec2 rejilla;uniform vec4 temporada,cuales;${nm}
void main(){float cual=floor(vida.y*255.+.5),r=fract(uvH.w*11.01),t=1.;
 if(vida.w>.5)t=step(r,temporada.y);else if(cuales.y>=0.&&r<temporada.y)cual=cuales.y;else if(cuales.w>=0.&&fract(r*9.7+.3)<temporada.w)cual=cuales.w;else if(fract(r*5.3+.17)>temporada.x){if(cuales.z>=0.)cual=cuales.z;else t=0.;}
 vec3 p=position+fuera.xyz*tam*t;vU=(vec2(mod(cual,rejilla.x),floor(cual/rejilla.x))+(uvH.xy+.02)/1.04)/rejilla;vN=normal.xyz;vD=vec4(uvH.z,uvH.w,vida.z,max(vida.w,cual==cuales.y?1.:0.));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,p_=`precision highp float;in vec2 vU;in vec3 vN;in vec4 vD;uniform sampler2D atlas,atlasN;uniform vec4 temporada;uniform vec3 tinteA,tinteB;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
// El follaje fino se retrata por trama: conserva la densidad real de la copa aunque cada hoja mida menos de un pixel.
void main(){vec4 c=texture(atlas,vU);float uT=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy)+floor(vD.y*197.)*vec2(5.,3.),vec2(.06711056,.00583715))));if(c.a<.08+.62*uT)discard;vec3 a=c.rgb/c.a;a*=a;float l=dot(a,vec3(.3,.6,.1));
 vec3 oto=mix(tinteA,tinteB,fract(vD.y*3.1))*(.45+l*4.2);a=mix(a,oto,clamp(temporada.z*1.5-fract(vD.y*5.7)*.5,0.,1.)*(1.-vD.w));a*=mix(.86,1.14,fract(vD.y*8.3));float g=dot(a,vec3(.3,.6,.1));a=mix(mix(vec3(g),a,.80)*vec3(1.05,.95,.92),a,vD.w);
 vec4 n=texture(atlasN,vU)/c.a;float h=vD.x*vD.x;o0=vec4(sqrt(a*mix(.5,1.,h)),1.);o1=vec4(normalize(vN)*.5+.5,n.z);}`,m_=`in vec3 position;in vec4 normal,vida;in vec2 uv;${nm}
void main(){vU=uv;vN=normal.xyz;vD=vida;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,g_=`precision highp float;in vec2 vU;in vec3 vN;in vec4 vD;uniform sampler2D pielC;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
void main(){vec4 c=texture(pielC,vU);o0=vec4(c.rgb*sqrt(mix(.5,1.,vD.w)*.9),1.);o1=vec4(normalize(vN)*.5+.5,0.);}`,v_=`in vec3 position;in vec4 normal,color,dato;in vec2 uv;in float verticilo;uniform vec4 temporada;out vec2 vU;out vec3 vN,vC;flat out vec4 vD;uniform mat4 projectionMatrix,modelViewMatrix;
void main(){float t=verticilo>179.5?step((verticilo-180.)/70.+.06,temporada.w):verticilo>99.5?step((verticilo-100.)/70.+.06,temporada.y):1.;vU=uv;vN=normal.xyz;vC=color.rgb*color.rgb;vD=vec4(dato.x,dato.yzw/255.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position*t,1.);}`,x_=`precision highp float;in vec2 vU;in vec3 vN,vC;flat in vec4 vD;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;${ri}${Ls}
void main(){vec3 c=vC,n=normalize(vN);vec2 r=vec2(0.);float t,b,s;tejido(vU,vD,c,r,t,b,s);o0=vec4(sqrt(clamp(c*s,0.,1.)),1.);o1=vec4(n*.5+.5,t*.4);}`,To=new qn;function im(n,e,{px:t=128,variante:i=0}={}){let a=e.partes.filter(m=>m.v===i),o=a[Math.min(1,a.length-1)],r=new pn,s=[],l=1,c=1;if(o.follaje){let m=o.follaje,x=new Wi({glslVersion:ma,vertexShader:h_,fragmentShader:p_,side:cn,blending:ai,uniforms:m.uniforms}),y=new ut(m.g,x);y.frustumCulled=!1,r.add(y),s.push(x),m.g.computeBoundingBox()}if(o.madera){let m=new Wi({glslVersion:ma,vertexShader:m_,fragmentShader:g_,side:Jn,blending:ai,uniforms:o.madera.uniforms}),x=new ut(o.madera.g,m);x.frustumCulled=!1,r.add(x),s.push(m),o.madera.g.computeBoundingBox()}if(o.solido){let m=new Wi({glslVersion:ma,vertexShader:v_,fragmentShader:x_,side:cn,blending:ai,uniforms:o.solido.uniforms}),x=new ut(o.solido.g,m);x.frustumCulled=!1,r.add(x),s.push(m),o.solido.g.computeBoundingBox()}let u=[o.follaje,o.madera,o.solido].filter(Boolean).map(m=>m.g.boundingBox),d=o.follaje?o.follaje.uniforms.tam.value*.55:0,f=Math.max(...u.map(m=>Math.max(-m.min.x,m.max.x,-m.min.z,m.max.z)))+d,h=Math.max(...u.map(m=>m.max.y))+d,p=Math.min(0,...u.map(m=>m.min.y));c=(p+h)/2,l=Math.hypot(f,(h-p)/2)*.96;let v=Ds(Xn*t,Xn*t),g=()=>{let m=n.autoClear,x=Qc(Xn*t,Xn*t);n.setRenderTarget(x),n.setClearColor(0,0),n.clear(),n.autoClear=!1;for(let y=0;y<Xn;y++)for(let M=0;M<Xn;M++){let S=d_((M+.5)/Xn,(y+.5)/Xn);Object.assign(To,{left:-l,right:l,top:l,bottom:-l,near:.1,far:l*4}),To.updateProjectionMatrix(),To.up.set(0,1,0),To.position.set(0,c,0).addScaledVector(S,l*2),To.lookAt(0,c,0),To.updateMatrixWorld(),x.viewport.set(M*t,y*t,t,t),x.scissor.set(M*t+1,y*t+1,t-2,t-2),x.scissorTest=!0,n.setRenderTarget(x),n.render(r,To)}x.scissorTest=!1,x.viewport.set(0,0,x.width,x.height),n.autoClear=m,e0(n,x,v)};return g(),{t:v,radio:l,cy:c,dibuja:g,libera:()=>(v.dispose(),s.forEach(m=>m.dispose()))}}var b_=new Dn(2,2);function am(n,e,t,i){let a={foto:{value:e.t.textures[0]},fotoN:{value:e.t.textures[1]},medida:{value:new qe(e.radio,e.cy)},tramo:{value:new st(...i)},cal:{value:new st(...n.sp.lejos||[1,1,1,.37])},temporada:n.temporada},o=new Ri({alphaToCoverage:!0,side:cn});gi(o,"lejano",a,[["#include <common>",`#include <common>
attribute vec4 ind;uniform vec2 medida;uniform vec4 tramo;uniform vec3 ojo;uniform float lupa;varying vec3 vPl,vEj;varying vec2 vOct;varying float vFun;varying vec4 vInd;varying mat3 vGiro;`],["#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);"],["#include <begin_vertex>",`mat4 mI=modelMatrix*instanceMatrix;float eI=length(mI[1].xyz);vec3 oI=mI[3].xyz;vec3 cI=oI+vec3(0.,medida.y*eI,0.);vec3 ve=normalize(ojo-cI);ve.y=max(ve.y,.03);ve=normalize(ve);
 vec3 rI=normalize(cross(vec3(0.,1.,0.),ve)),uI=cross(ve,rI);vec3 pI=(rI*position.x+uI*position.y)*medida.x;
 mat3 gI=mat3(mI[0].xyz/eI,mI[1].xyz/eI,mI[2].xyz/eI);vGiro=gI;vPl=transpose(gI)*pI/medida.x;vec3 dO=transpose(gI)*ve;vEj=dO;dO/=abs(dO.x)+dO.y+abs(dO.z);vOct=vec2(dO.x+dO.z,dO.x-dO.z)*.5+.5;
 float dI=distance(oI,ojo)*lupa/eI;vFun=smoothstep(tramo.x,mix(tramo.x,tramo.y,.5),dI);vInd=ind;vec3 transformed=transpose(gI)*(pI+vec3(0.,medida.y,0.))+transpose(gI)*ve*medida.x*.35;`]],[["#include <common>",`#include <common>
${xo}uniform sampler2D foto,fotoN;uniform vec4 cal,temporada;uniform float muestras;varying vec3 vPl,vEj;varying vec2 vOct;varying float vFun;varying vec4 vInd;varying mat3 vGiro;
float trama(vec2 p){p=floor(p);return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 desdeOct(vec2 q){q=q*2.-1.;float a=(q.x+q.y)*.5,b=(q.x-q.y)*.5;return normalize(vec3(a,1.-abs(a)-abs(b),b));}`],["#include <map_fragment>",`float veL=vFun*vInd.w;if(veL<.999)veL=floor(veL*muestras+trama(gl_FragCoord.xy))/muestras;if(veL<=0.)discard;vec2 gL=clamp(vOct*${Xn}.-.5,vec2(0.),vec2(${Xn-1}.)),iL=min(floor(gL),vec2(${Xn-2}.)),fL=smoothstep(.35,.65,gL-iL);
 vec2 gx=dFdx(vPl.xy+vPl.zz)/${Xn*2}.,gy=dFdy(vPl.xy+vPl.zz)/${Xn*2}.;vec4 cA=vec4(0.);vec2 qL=vec2(0.);float mejor=-1.;
 // Mezcla de las cuatro vistas vecinas: la copa gira sin saltos ni punteado.
 for(int k=0;k<4;k++){vec2 e=vec2(float(k&1),float(k>>1)),i=iL+e;float w=mix(1.-fL.x,fL.x,e.x)*mix(1.-fL.y,fL.y,e.y);if(w<.02)continue;
  vec3 dL=desdeOct((i+.5)/${Xn}.),rL=normalize(cross(vec3(0.,1.,0.),dL)),uL=cross(dL,rL);vec2 pL=vec2(dot(vPl,rL),dot(vPl,uL))*.5+.5;if(any(lessThan(pL,vec2(.01)))||any(greaterThan(pL,vec2(.99))))continue;
  vec2 q=(i+pL)/${Xn}.;cA+=textureGrad(foto,q,gx,gy)*w;if(w>mejor){mejor=w;qL=q;}}
 if(mejor<0.)discard;float aA=(cA.a-cal.w)/min(max(fwidth(vPl.y)*2.2,.18),cal.w*1.9)+.5;// Sin hojas, las varas finas se ven como una bruma de ramas y no como puntos.
 float dS=clamp(1.-temporada.x-temporada.y,0.,1.);aA=mix(aA,cA.a*cA.a*1.05,dS*.95);if(aA<.04)discard;diffuseColor.a=clamp(aA,0.,1.)*veL;
 vec3 alb=cA.rgb/max(cA.a,.02);alb*=alb*mix(vec3(.93,.98,.90),vec3(1.09,1.03,1.02),vInd.x);diffuseColor.rgb=alb*cal.rgb;// Donde la mejor vista no tiene copa, la normal sale de una copa redonda.
 float aN=textureGrad(foto,qL,gx,gy).a;vec3 pS=normalize(vPl+vEj*sqrt(max(0.,1.-dot(vPl,vPl)))+vec3(0.,.55,0.));vec4 nA=mix(vec4(pS*.5+.5,.4),textureGrad(fotoN,qL,gx,gy)/max(aN,.02),smoothstep(.04,.30,aN));nA=mix(nA,vec4(pS*.5+.5,0.),dS*.88);diffuseColor.rgb*=1.-.16*dS;`],["#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(mat3(viewMatrix)*(vGiro*(nA.xyz*2.-1.)));"],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 {float nl=dot(normal,directLight.direction);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(1.2,1.3,.5)*nA.w*clamp(-nl*.75+.35,0.,1.)*.19;
  // La copa se da sombra a s\xED misma: el lado contrario al sol queda m\xE1s oscuro.
  float lS=smoothstep(-.35,.75,dot(normalize(mat3(viewMatrix)*(vGiro*pS)),directLight.direction));
  reflectedLight.directDiffuse*=mix(.22,1.28,lS);}irradiance+=ambiente(normal)*.86;`]]);let r=b_.clone(),s=new fa(new Float32Array(t*4),4);r.setAttribute("ind",s);let l=new ao(r,o,t);return l.frustumCulled=!1,l.receiveShadow=!1,l.count=0,l.userData={ind:s,uniforms:a},l}var __=new rt,If=new Hi,Rr=new ni;function _0(n,e,{px:t=128}={}){let i=[];function a(h,p,{lejos:v=!0,alcance:g=1e9,sombra:m=!0,celda:x=36,foto:y=1,ligera:M=!1}={}){let S=E=>mt(E.x/x)*4096+mt(E.z/x);p=[...p].sort((E,P)=>S(E)-S(P));let w=1+Le(...h.partes.map(E=>E.v)),b=p.length,T={E:h,n:b,V:w,alcance:g,x:new Float32Array(b),y:new Float32Array(b),z:new Float32Array(b),c:new Float32Array(b),s:new Float32Array(b),t:new Float32Array(b),a:new Float32Array(b),v:new Uint8Array(b),nivel:new Uint8Array(b),crece:new Float32Array(b).fill(1),ve:new Float32Array(b).fill(1),radio:1,alto:h.sp.alto,sale:[],lista:p};p.forEach((E,P)=>{T.x[P]=E.x,T.y[P]=E.y,T.z[P]=E.z,T.t[P]=E.talla,T.c[P]=O(E.giro)*E.talla,T.s[P]=A(E.giro)*E.talla,T.a[P]=E.azar,T.v[P]=E.v%w});let D=Array.from({length:w},(E,P)=>T.v.reduce((_,C)=>_+(C===P),0));for(let E of tm(h,Le(1,...D),m)){let{v:P,l:_}=E.userData,C=T.sale.find(R=>R.v===P&&R.l===_);C?(E.instanceMatrix=C.mat,E.geometry.setAttribute("ind",C.ind)):T.sale.push(C={v:P,l:_,tramo:E.userData.tramo,mallas:[],ind:E.userData.ind,mat:E.instanceMatrix,n:0}),E.renderOrder=_,C.mallas.push(E),n.add(E)}if(v){let E=h.tramos[2];T.retratos=[];for(let P=0;P<w;P++){let _=im(e,h,{px:Math.max(32,Math.round(t*y/16)*16),variante:P}),C=am(h,_,Le(1,D[P]),[E[2],E[3],0,0]);T.retratos.push(_),C.renderOrder=3,T.sale.push({v:P,l:3,tramo:[E[2],E[3],1e8,1e9],mallas:[C],ind:C.userData.ind,mat:C.instanceMatrix,n:0}),n.add(C)}for(let P of T.sale)if(P.l===2)for(let _ of P.mallas)for(let C of[_.material,_.customDepthMaterial])C.uniforms.tramo.value.set(P.tramo[0],P.tramo[1],E[2],E[3]);for(let P of T.sale)P.l===2&&(P.tramo=[P.tramo[0],P.tramo[1],E[2],E[3]])}if(g<1e8){let E=Le(...T.sale.map(P=>P.l));for(let P of T.sale)if(P.l===E){P.tramo=[P.tramo[0],P.tramo[1],g*.78,g];for(let _ of P.mallas)for(let C of[_.material,_.customDepthMaterial])C.uniforms.tramo.value.set(...P.tramo)}}if(M)for(let E of T.sale){let P=h.tramos[0][3];if(E.l===0){E.tramo=[0,0,P*.985,P];for(let _ of E.mallas)_.castShadow=!1,_.material.uniforms.tramo.value.set(...E.tramo)}if(E.l===1){for(let _ of E.mallas)_.material.uniforms.tramo.value.set(P*.97,P*.985,E.tramo[2],E.tramo[3]);E.tramo=[0,0,E.tramo[2],E.tramo[3]];for(let _ of E.mallas)_.customDepthMaterial.uniforms.tramo.value.set(...E.tramo)}}let N=h.partes[0];for(let E of[N.madera,N.follaje,N.solido])E&&(E.g.computeBoundingSphere(),T.radio=Le(T.radio,E.g.boundingSphere.radius+Wt(E.g.boundingSphere.center.x,E.g.boundingSphere.center.z)+(E===N.follaje?E.uniforms.tam.value*.5:0)));T.celdas=[];for(let E=0;E<b;){let P=S(p[E]),_=E,C=1e9,R=-1e9,I=1e9,U=-1e9,H=1e9,L=-1e9;for(;E<b&&S(p[E])===P;E++){let F=p[E];C=at(C,F.x),R=Le(R,F.x),I=at(I,F.z),U=Le(U,F.z),H=at(H,F.y),L=Le(L,F.y)}T.celdas.push({ini:_,fin:E,x:(C+R)/2,y:(H+L)/2+T.alto/2,z:(I+U)/2,r:Wt(R-C,L-H,U-I)/2+T.radio*1.3})}return i.push(T),T}let o=0;function r(h,p,v){let g=p.n++,m=p.mat.array,x=g*16;m[x]=m[x+10]=h.c[v],m[x+1]=m[x+3]=m[x+4]=m[x+6]=m[x+7]=m[x+9]=m[x+11]=0,m[x+2]=-h.s[v],m[x+5]=h.t[v],m[x+8]=h.s[v],m[x+12]=h.x[v],m[x+13]=h.y[v],m[x+14]=h.z[v],m[x+15]=1;let y=p.ind.array;y[g*4]=h.a[v],y[g*4+1]=h.crece[v],y[g*4+2]=v,y[g*4+3]=h.ve[v]}function s(h){for(let p of h.sale){for(let v of p.mallas)v.count=p.n,v.visible=p.n>0;p.n&&(p.mat.clearUpdateRanges(),p.mat.addUpdateRange(0,p.n*16),p.mat.needsUpdate=!0,p.ind.clearUpdateRanges(),p.ind.addUpdateRange(0,p.n*4),p.ind.needsUpdate=!0)}}function l(h,p,v){h.updateMatrixWorld(),If.setFromProjectionMatrix(__.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));let{x:g,y:m,z:x}=rn.ojo.value;o=0;let y=v?v.x-g:0,M=v?v.y-m:0,S=v?v.z-x:0,w=y*y+M*M+S*S||1,b=v?at(1,v.dt*1.7):1,T=rn.lupa.value;for(let D of i){for(let C of D.sale)C.n=0;let N=D.alto*.5,E=p?p.x*D.alto:0,P=p?p.z*D.alto:0,_=Wt(E,P);for(let C of D.celdas)C.d=Wt(C.x-g,C.y-m,C.z-x)-C.r;D.celdas.sort((C,R)=>C.d-R.d);for(let C of D.celdas){if(C.d*T>D.alcance)break;if(Rr.center.set(C.x+E*.5,C.y,C.z+P*.5),Rr.radius=C.r+_*.5,!!If.intersectsSphere(Rr))for(let R=C.ini;R<C.fin;R++){let I=D.t[R],U=D.x[R],H=D.y[R],L=D.z[R],F=Wt(U-g,H-m,L-x);if(F*T>D.alcance||(Rr.center.set(U+E*I*.5,H+N*I,L+P*I*.5),Rr.radius=D.radio*I+_*I*.5,!If.intersectsSphere(Rr)))continue;if(o++,D.alto*I>(v?.alto??1.8)){let j=1;if(v&&v.r>0&&!(v.g===D&&v.i===R)){let W=H+D.alto*I*.62,ee=Le(0,at(.97,((U-g)*y+(W-m)*M+(L-x)*S)/w));j=Wt(U-g-y*ee,(W-m-M*ee)*.8,L-x-S*ee)<v.r+D.radio*I*(D.ve[R]<.5?.72:.62)?0:1}let J=D.ve[R];J!==j&&(D.ve[R]=j>J?at(j,J+b):Le(j,J-b))}let G=F*T/I;for(let j of D.sale)j.v!==D.v[R]||G<j.tramo[0]||G>j.tramo[3]||r(D,j,R)}}s(D)}return o}function c(){for(let h of i){for(let v of h.sale)v.n=0;if(h.alcance<1e8){for(let v of h.sale)for(let g of v.mallas)g.visible=!1;continue}let p=Le(...h.sale.filter(v=>v.l<3).map(v=>v.l));for(let v=0;v<h.n;v++)for(let g of h.sale)g.v===h.v[v]&&g.l===p&&r(h,g,v);for(let v of h.sale){let g=v.mallas.flatMap(m=>m.customDepthMaterial?[m.customDepthMaterial.uniforms.tramo.value]:[]);v.guarda=g.map(m=>m.toArray()),g.forEach(m=>m.set(0,0,1e8,1e9))}s(h)}}let u=()=>{for(let h of i)for(let p of h.sale)p.guarda&&(p.mallas.filter(v=>v.customDepthMaterial).forEach((v,g)=>v.customDepthMaterial.uniforms.tramo.value.set(...p.guarda[g])),p.guarda=null)};function d(h,p,{chicas:v=!0,vale:g}={}){let m=h.origin,x=h.direction,y=p?Wt(p.x-m.x,p.y-m.y,p.z-m.z):1e9,M=null,S=null;for(let D of i){if(g&&!g(D))continue;let N=D.alto>1.7,E=D.radio*.66,P=D.alto*.44;if(!(!N&&(!v||!p)))for(let _ of D.celdas){let C=_.x-m.x,R=_.y-m.y,I=_.z-m.z;if(N){let U=C*x.x+R*x.y+I*x.z;if(C*C+R*R+I*I-U*U>_.r*_.r)continue}else if(Wt(_.x-p.x,_.z-p.z)>_.r+1)continue;for(let U=_.ini;U<_.fin;U++){let H=D.t[U];if(D.crece[U]<.15)continue;if(!N){let be=Wt(D.x[U]-p.x,D.z[U]-p.z)/(D.radio*H*.8+.12);be<1&&(!S||be<S.e)&&(S={g:D,i:U,e:be,t:y});continue}if(D.ve[U]<.5)continue;let L=(m.x-D.x[U])/(E*H),F=(m.y-D.y[U]-D.alto*H*.6)/(P*H),G=(m.z-D.z[U])/(E*H),j=x.x/(E*H),J=x.y/(P*H),W=x.z/(E*H),ee=j*j+J*J+W*W,ie=L*j+F*J+G*W,_e=ie*ie-ee*(L*L+F*F+G*G-1),le=1e9;_e>0&&(le=(-ie-Math.sqrt(_e))/ee,le<0&&(le=1e9));let re=D.x[U]-m.x,pe=D.z[U]-m.z,Se=x.x*x.x+x.z*x.z||1e-9,Me=(re*x.x+pe*x.z)/Se,Ee=m.y+x.y*Me-D.y[U];Me>0&&Ee>0&&Ee<D.alto*H*.6&&Wt(m.x+x.x*Me-D.x[U],m.z+x.z*Me-D.z[U])<Le(.5,D.alto*H*.03)&&(le=at(le,Me)),le<y+1&&(!M||le<M.t)&&(M={g:D,i:U,t:le})}}}let w=S&&(!M||M.t>y-.5)?S:M;if(!w)return null;let{g:b,i:T}=w;return{g:b,i:T,t:w.t,x:b.x[T],y:b.y[T],z:b.z[T],talla:b.t[T],alto:b.alto*b.t[T],radio:b.radio*b.t[T]}}function f(){for(let h of i){for(let p of h.sale)for(let v of p.mallas)n.remove(v),v.geometry.dispose(),v.dispose(),p.l===3&&(v.material.dispose(),v.customDepthMaterial?.dispose());h.retratos?.forEach(p=>p.libera()),h.E.libera()}i.length=0}return{grupos:i,limpia:cp,toca:d,libera:f,siembra:a,reparte:l,todas:c,vuelve:u,get visibles(){return o},retrata:h=>h.retratos?.forEach(p=>p.dibuja())}}xp(mi);var Lf=new Ve,Df=new Ve,Eo=new X,y0=new X,Pr=new X,Nf=new X,om=[-.45,.62,.5];function S0(n,e,{era:t=1,sombra:i=2048,neblina:a=[90,420],reflejos:o=!0}={}){let r=$c(),s=new Ua("#fff",6);r.u.era.value=t,n.add(r.malla,s,s.target);let l=n.fog=new es("#fff",...a);s.castShadow=!0,s.shadow.mapSize.set(i,i),s.shadow.radius=1.6,s.shadow.autoUpdate=!1;let c=null;rn.tiempo=Hn.tiempo;let u={hora:10.5,agua:0,calor:.6,azimut:-38,era:t,relleno:1},d=new X(.4,.7,.3),f=new X(.4,.7,.3),h=0,p=-9,v=!1;function g(){let S=u.hora,w=Math.sin((S-6)/12*Math.PI),b=1-Nt(-.16,.14,w),T=Le(1-Nt(.05,.55,w),u.dorado||0),D=u.azimut*Ze+(S-12)/12*.9,N=Le(.16,w)*1.05;Hn.noche.value=b,Eo.set(A(D)*O(N),A(N),O(D)*O(N)).normalize(),r.u.sol.value.set(A(D)*O(N),w<0?-.15:A(N),O(D)*O(N)).normalize(),r.u.luna.value.set(...u.luna||om).normalize(),d.copy(b>.5?y0.set(...om).normalize():Eo),f.copy(b>.5?r.u.luna.value:Eo),r.u.lluvia.value=u.agua,r.u.era.value=u.era,s.color.set("#fff1dc").lerp(Lf.set("#ffb067"),T*.75).lerp(Df.set("#8fb0ea"),b),s.intensity=k(7.2,3.7,b)*(1-.8*u.agua)*(1-.35*T*(1-b));let E=k(u.relleno,.4,b)*(1-.25*u.agua);rn.cieloA.value.set("#9fc4f2").lerp(Lf.set("#cfd6da"),u.agua*.8).lerp(Df.set("#f3b98d"),T*.35*(1-b)).lerp(Df.set("#4f6fae"),b).multiplyScalar(2.5*E),rn.sueloA.value.set("#8f8656").lerp(Lf.set("#3a4a5e"),b).multiplyScalar(1.05*E),tp(u.era,b,u.agua,l.color),o&&Math.abs(p-S-u.agua*3)>.35&&(p=S+u.agua*3,n.environment=r.entorno(e),n.environmentIntensity=.75),v=!0}function m(S,w){let T=Math.pow(1.22,Math.ceil(Math.log(Le(6,w))/Math.log(1.22)));if(T!==h){h=T;let _=s.shadow.camera;Object.assign(_,{left:-T,right:T,top:T,bottom:-T,near:1,far:420}),_.updateProjectionMatrix(),s.shadow.bias=-4e-4,s.shadow.normalBias=T/i*3.2}let D=2*T/i;Pr.copy(d),Eo.set(0,1,0).cross(Pr).normalize(),y0.crossVectors(Pr,Eo);let N=ze(S.dot(Eo)/D)*D,E=ze(S.dot(y0)/D)*D,P=S.dot(Pr);Nf.set(0,0,0).addScaledVector(Eo,N).addScaledVector(y0,E).addScaledVector(Pr,P),s.target.position.copy(Nf),s.position.copy(Nf).addScaledVector(Pr,200),s.updateMatrixWorld(),s.target.updateMatrixWorld(),s.shadow.needsUpdate=!0}let x=new qn(-1,1,1,-1,0,1),y=new Jt(1,1);x.layers.set(5);function M(S,w,b=2048){c||(c=new Ua("#000",0),c.castShadow=!0,c.shadow.mapSize.set(b,b),c.shadow.autoUpdate=!1,c.shadow.radius=1.4,c.shadow.camera.layers.enableAll(),s.layers.enable(5),c.layers.enable(5),n.add(c,c.target));let T=S*1.12;Object.assign(c.shadow.camera,{left:-T,right:T,top:T,bottom:-T,near:1,far:1400}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-.001,c.shadow.normalBias=T/b*2.5,c.target.position.set(0,0,0),c.position.copy(d).multiplyScalar(700),c.updateMatrixWorld(),c.target.updateMatrixWorld(),w(),c.shadow.needsUpdate=!0;let D=s.shadow.needsUpdate;s.shadow.needsUpdate=!1;let N=n.environment;e.setRenderTarget(y),e.render(n,x),e.setRenderTarget(null),n.environment=N,s.shadow.needsUpdate=D}return{sol:s,bov:r,sombraLejana:M,dir:d,astro:f,e:u,pon(S){Object.assign(u,S),g()},sigue:m,set lejana(S){c&&(c.shadow.intensity=S)},get lista(){return v},get radio(){return h}}}var Kn=1/4;function Fi(n,e,t,i){for(let a=0;a<t;a++)i(e(),e(),e()*me,a/t)}var Uf=(n,e,t,i,a,o)=>n.con(de([t,i,0],[(e()-.5)*.6,(e()-.5)*.6,1],e()*me,[a,a*k(.3,.6,e()),a*k(.6,1,e())]),()=>{let r=e()*9;n.torno(9,5,(s,l)=>[A(s*fe)*(1+.16*A(l*2+r)+.1*A(l*3+r*2)),-O(s*fe)],{col:Qt(o[0],o[1],e()),dat:[Q.tallo,0,.3,e()]})}),zf=(n,e,t,i,a,o,r,s=.35)=>{let l=e()*me,c=[O(l),A(l)],u=[-c[1],c[0]],d=Ie(r,e()),f=a*k(.4,1,e()),h=(e()-.5)*a*.7,p=n.n,v=e();for(let[g,m]of[[0,1],[0,-1],[.5,.8],[.5,-.8],[1,0]]){let x=o*m/2,y=g*a*s+g*g*a*(1-s);n.pos.push(t+c[0]*y+u[0]*(x+h*g*g),i+c[1]*y+u[1]*(x+h*g*g),.002+f*A(g*fe*.62)*.55),n.nor.push(c[0]*.35+u[0]*m*.4,c[1]*.35+u[1]*m*.4,.85),n.uv.push(m*.5+.5,g),n.col.push(...d.map(M=>M*k(.42,1.12,g))),n.dat.push(Q.paralela,.7,.35,v),n.ver.push(0)}n.idx.push(p,p+1,p+2,p+1,p+3,p+2,p+2,p+3,p+4)},y_={hojarasca:(n={})=>({base:{col:n.tierra||["#2a231a","#51432f","#645640"]},hondo:[-.003,.026],dibuja(e){let t=Gt(n.semilla||11),i=n.hojas||[{tipo:"simple",largo:.09,ancho:.5,beta:[.85,1]}],a=n.col||["#5b4a31","#8b744d","#6b5535","#a08d62","#574a34","#5f6238"],o=n.n||1500;Fi(e,t,90,(r,s,l)=>{let c=k(.06,.32,t())*Kn*2.4;e.tubo([0,.5,1].map(u=>[r+O(l+u*.3)*c*u,s+A(l+u*.3)*c*u,.006+.004*t(),k(.0022,.001,u)]),5,{col:Qt("#4b3a2a","#83705a",t()),dat:[Q.tallo,0,.3,t()]})}),Fi(e,t,o,(r,s,l,c)=>{let u=i[mt(t()*i.length)],d=Ie(a,t()),f=k(.75,1.25,t());e.con(de([r,s,.004+c*.018],[O(l),A(l),(t()-.35)*.5],(t()-.5)*1.2,Kn*f*(n.talla||1)),()=>Ki(e,{...u,col:[d.map(h=>h*.7),d],nervio:"#6b5234",trans:.15,brillo:.25,clase:Q.seco,sinPeciolo:!0,cae:t()*.9-.2,onda:.07},t,{fino:.4}))}),Fi(e,t,n.verde??260,(r,s)=>zf(e,t,r,s,.05*Kn*k(1,2.4,t()),.007*Kn*2,["#3c4d1f","#6f7d38"]))}}),pasto:(n={})=>({base:{col:["#1f2412","#39401f","#4c4a2a"]},hondo:[-.004,.03],dibuja(e){let t=Gt(n.semilla||21);Fi(e,t,n.n||9500,(i,a)=>zf(e,t,i,a,k(.09,.2,t())*Kn,.0085*Kn*1.5,t()<(n.seco??.12)?["#8d8148","#a99a5c"]:n.col||["#34481a","#56702a","#7b8f3f"])),Fi(e,t,n.trebol??260,(i,a,o)=>{for(let r=0;r<3;r++)e.con(de([i,a,.016],[O(o+r*me/3),A(o+r*me/3),.15],0,.028*Kn),()=>Ki(e,{tipo:"simple",largo:1,ancho:.95,beta:[1.1,.35],col:["#3f5a24","#5f7f36"],sinPeciolo:!0,cae:.2},t,{fino:.4}))})}}),musgo:(n={})=>({base:{col:["#1c2110","#38401e","#4d4a2b"],tipo:"tierra",cubre:.7,musgo:"#4c5a26"},hondo:[-.004,.022],dibuja(e){let t=Gt(n.semilla||31),i=n.col||["#33451c","#52672a","#77863c"];Fi(e,t,5200,(a,o)=>zf(e,t,a,o,k(.02,.055,t())*Kn,.011*Kn,i,.8)),Fi(e,t,210,(a,o,r)=>e.con(de([a,o,.008+t()*.01],[O(r),A(r),.12],(t()-.5)*.5,Kn*k(.16,.34,t())),()=>Ki(e,{tipo:"fronda",largo:1,ancho:.4,pinnas:11,folio:{n:0,ancho:.4},col:i,sinPeciolo:!0},t))),Fi(e,t,160,(a,o)=>Uf(e,t,a,o,k(.006,.02,t())*Kn*2,["#4d483c","#7a7362"]))}}),barro:(n={})=>({base:{col:n.col||["#3a2c1e","#6d5840","#84705a"],celdas:4},hondo:[-.006,.012],dibuja(e){let t=Gt(n.semilla||41);Fi(e,t,n.piedras??420,(i,a)=>Uf(e,t,i,a,k(.004,.018,te(t(),3))*Kn*2.4,n.piedra||["#5d5142","#93856f"])),Fi(e,t,n.varas??70,(i,a,o)=>{let r=k(.03,.14,t())*Kn*2;e.tubo([[i,a,.002,.0012],[i+O(o)*r,a+A(o)*r,.003,7e-4]],4,{col:"#5b4a36",dat:[Q.tallo,0,.3,t()]})})}}),grava:(n={})=>({base:{col:n.base||["#3b352b","#6e6453","#857b69"],celdas:5},hondo:[-.006,.02],dibuja(e){let t=Gt(n.semilla||51);Fi(e,t,n.n||1500,(i,a)=>Uf(e,t,i,a,k(.007,.036,te(t(),2.2))*Kn*2,n.col||["#5f574a","#a39a88"]))}})},M0=(n,e,t,i)=>dp(n,{...y_[e](t),px:i});function S_(n){let e=Gt(n),t=Float32Array.from({length:4096},e),i=(o,r)=>t[(o&63)<<6|r&63],a=(o,r)=>{let s=mt(o),l=mt(r),c=o-s,u=r-l,d=c*c*(3-2*c),f=u*u*(3-2*u);return k(k(i(s,l),i(s+1,l),d),k(i(s,l+1),i(s+1,l+1),d),f)};return(o,r,s=4)=>{let l=0,c=.5;for(let u=0;u<s;u++){l+=c*a(o,r);let d=o*1.62+r*1.18+7.3;r=r*1.62-o*1.18+3.1,o=d,c*=.5}return l}}function rm(n,e=10,t=!1){let i=[],a=n.length,o=r=>t?n[(r%a+a)%a]:n[we(r,0,a-1)];for(let r=0;r<(t?a:a-1);r++){let[s,l,c,u]=[o(r-1),o(r),o(r+1),o(r+2)];for(let d=0;d<e;d++){let f=d/e,h=l.map((p,v)=>.5*(2*l[v]+((c[v]??0)-(s[v]??0))*f+(2*(s[v]??0)-5*l[v]+4*(c[v]??0)-(u[v]??0))*f*f+(3*l[v]-(s[v]??0)-3*(c[v]??0)+(u[v]??0))*f*f*f));i.push(h)}}return t||i.push([...n[a-1]]),i}var M_=(n,e)=>e?[...n,n[0]]:n;function w0(n,e,{malla:t=256,mapa:i=512,suelos:a}){let o=e.lado,r=t+1,s=new Float32Array(r*r),l=S_(e.semilla||1),c=i,u=new Float32Array(c*c).fill(99),d=new Float32Array(c*c).fill(99),f=new Float32Array(c*c).fill(0),h=(re,pe,Se,Me)=>{for(let Ee=0;Ee<pe.length-1;Ee++){let[be,Fe,Je=Se]=pe[Ee],[ft,gt,Xt=Se]=pe[Ee+1],Pt=((at(be,ft)-Me)/o+.5)*c,on=((Le(be,ft)+Me)/o+.5)*c,Ye=((at(Fe,gt)-Me)/o+.5)*c,Cn=((Le(Fe,gt)+Me)/o+.5)*c,$=ft-be,jt=gt-Fe,Ft=$*$+jt*jt||1;for(let Ut=Le(0,mt(Ye));Ut<=at(c-1,mo(Cn));Ut++)for(let Z=Le(0,mt(Pt));Z<=at(c-1,mo(on));Z++){let Ge=((Z+.5)/c-.5)*o,De=((Ut+.5)/c-.5)*o,Ae=we(((Ge-be)*$+(De-Fe)*jt)/Ft),V=Wt(Ge-be-$*Ae,De-Fe-jt*Ae)-k(Je,Xt,Ae);V<re[Ut*c+Z]&&(re[Ut*c+Z]=V)}}},p=(e.rios||[]).map(re=>rm(re.puntos,12));p.forEach((re,pe)=>h(u,re,e.rios[pe].ancho||5,46));for(let re of e.lagos||[]){let pe=Gt(ze(re.x*7+re.z*13+re.r)),Se=re.n??7;for(let Me=0;Me<Se;Me++){let Ee=Me*2.4+pe(),be=Me?re.r*k(.35,.72,pe()):0,Fe=re.r*(Me?k(.24,.46,pe()):.62),Je=[re.x+O(Ee)*be*(re.e||1),re.z+A(Ee)*be,Fe];h(u,[Je,[Je[0]+.1,Je[1],Fe]],Fe,46)}}let v=e.bulto??1,g=(re,pe,Se)=>{let Me=pe+(l(pe*.042+3,Se*.042+8,3)-.44)*17*v,Ee=Se+(l(pe*.042+40,Se*.042+21,3)-.44)*17*v;pe=Me,Se=Ee;let be=we((pe/o+.5)*c-.5,0,c-1.001),Fe=we((Se/o+.5)*c-.5,0,c-1.001),Je=mt(be),ft=mt(Fe),gt=be-Je,Xt=Fe-ft;return k(k(re[ft*c+Je],re[ft*c+Je+1],gt),k(re[(ft+1)*c+Je],re[(ft+1)*c+Je+1],gt),Xt)},m=typeof e.veredas=="function"?e.veredas({rio:(re,pe)=>g(u,re,pe),ruido:l}):e.veredas||[],x=m.map(re=>rm(re.puntos,10,re.cierra));x.forEach((re,pe)=>h(d,M_(re,m[pe].cierra),m[pe].ancho||1.6,12));for(let re of e.claros||[])for(let pe=0;pe<c;pe++)for(let Se=0;Se<c;Se++){let Me=((Se+.5)/c-.5)*o,Ee=((pe+.5)/c-.5)*o,be=Wt(Me-re.x,Ee-re.z)/(re.r*(.42+1.25*l(Me*.035+3,Ee*.035+re.r,4)));f[pe*c+Se]=Le(f[pe*c+Se],1-Nt(.7,1.1,be))}let y=e.plano||[];function M(re,pe){let Se=Wt(re,pe)/(o*.5),Me=g(u,re,pe),Ee=l(re*.011+5,pe*.011+9,4)-.47,be=l(re*.034+1,pe*.034+2,3)-.44,Fe=1.5+(e.ondula??9)*Ee+(e.menudo??2)*be+(e.borde??34)*te(Nt(.5,1.02,Se),1.6)*(.55+1.1*l(re*.016+11,pe*.016+4,4));for(let Je of y)Fe=k(Fe,Je.y??1.2,1-Nt(Je.r*.7,Je.r*1.25,Wt(re-Je.x,pe-Je.z)));return Fe=Le(Fe,.55+.5*be),Fe=k(.42+.35*be,Fe,Nt(.5,e.vega??34,Me)),Me<3&&(Fe=k(-(e.hondo??1.9),Fe,Nt(-6,2.2,Me))),Fe}for(let re=0;re<r;re++)for(let pe=0;pe<r;pe++)s[re*r+pe]=M((pe/t-.5)*o,(re/t-.5)*o);let S=(re,pe)=>{let Se=we((re/o+.5)*t,0,t-.001),Me=we((pe/o+.5)*t,0,t-.001),Ee=mt(Se),be=mt(Me),Fe=Se-Ee,Je=Me-be,ft=s[be*r+Ee],gt=s[be*r+Ee+1],Xt=s[(be+1)*r+Ee],Pt=s[(be+1)*r+Ee+1];return Fe+Je<1?ft+(gt-ft)*Fe+(Xt-ft)*Je:Pt+(Xt-Pt)*(1-Fe)+(gt-Pt)*(1-Je)},w=(re,pe)=>Wt(S(re+1.5,pe)-S(re-1.5,pe),S(re,pe+1.5)-S(re,pe-1.5))/3,b=new Float32Array(r*r*3),T=new Int8Array(r*r*4),D=new Uint32Array(t*t*6),N=o/t;for(let re=0;re<r;re++)for(let pe=0;pe<r;pe++){let Se=re*r+pe,Me=s[re*r+at(t,pe+1)]-s[re*r+Le(0,pe-1)],Ee=s[at(t,re+1)*r+pe]-s[Le(0,re-1)*r+pe],be=1/Wt(Me,2*N,Ee);b.set([(pe/t-.5)*o,s[Se],(re/t-.5)*o],Se*3),T.set([ze(-Me*be*127),ze(2*N*be*127),ze(-Ee*be*127)],Se*4)}let E=0;for(let re=0;re<t;re++)for(let pe=0;pe<t;pe++){let Se=re*r+pe;D[E++]=Se,D[E++]=Se+r,D[E++]=Se+1,D[E++]=Se+1,D[E++]=Se+r,D[E++]=Se+r+1}let P=new It;P.setAttribute("position",new Xe(b,3)),P.setAttribute("normal",new Xe(T,4,!0)),P.setIndex(new Xe(D,1));let _=new Uint8Array(c*c*4),C=new Uint16Array(c*c);for(let re=0;re<c;re++)for(let pe=0;pe<c;pe++){let Se=re*c+pe,Me=((pe+.5)/c-.5)*o,Ee=((re+.5)/c-.5)*o,be=l(Me*.12,Ee*.12,3)-.45;_[Se*4]=255*(1-Nt(-1,9,g(u,Me,Ee)+be*9)),_[Se*4+1]=255*we(1-Nt(-.7,1.5,g(d,Me,Ee)+be*2.4)),_[Se*4+2]=255*we(g(f,Me,Ee)+be*.3),_[Se*4+3]=255*Nt(.45,.85,w(Me,Ee)+be*.25),C[Se]=ts.toHalfFloat(S(Me,Ee))}let R=64,I=new Uint8Array(R*R*4);for(let re=0;re<R;re++)for(let pe=0;pe<R;pe++){let Se=((pe+.5)/R-.5)*o,Me=((re+.5)/R-.5)*o,Ee=[1,1,1],be=1;for(let Fe of e.tintes||[]){let Je=1.6*(1-Nt(Fe.r*.6,Fe.r*1.5,Wt(Se-Fe.x,Me-Fe.z)+(l(Se*.03,Me*.03,3)-.45)*Fe.r*.9));be+=Je;for(let ft=0;ft<3;ft++)Ee[ft]+=Je*Fe.c[ft]}I.set([...Ee.map(Fe=>we(Fe/be*127.5,0,255)),255],(re*R+pe)*4)}let U=new Bn(I,R,R,Mn,mn);U.minFilter=U.magFilter=Zt,U.needsUpdate=!0;let H=new Bn(_,c,c,Mn,mn),L=new Bn(C,c,c,vr,Vn);for(let re of[H,L])re.minFilter=re.magFilter=Zt,re.needsUpdate=!0;let F=512,G=new Bn(new Uint8Array(F*F*4),F,F,Mn,mn);G.minFilter=G.magFilter=Zt,G.needsUpdate=!0;function j(re,pe,Se){let Me=new Float32Array(F*F*4);for(let be of re)for(let Fe of be.lista){let Je=Le(.75,be.radio*Fe.talla*F/o),ft=(Fe.x/o+.5)*F-.5,gt=(Fe.z/o+.5)*F-.5;for(let Xt=Le(0,mo(gt-Je));Xt<=at(F-1,mt(gt+Je));Xt++)for(let Pt=Le(0,mo(ft-Je));Pt<=at(F-1,mt(ft+Je));Pt++){let on=(Xt*F+Pt)*4,Ye=(1-Wt(Pt-ft,Xt-gt)/(Je*1.25))*(be.fuerza??.8),Cn=.8+.4*Fe.azar;if(!(Ye<=0)){for(let $=0;$<3;$++)Me[on+$]+=Ye*be.col[$]*Cn;Me[on+3]+=Ye}}}let Ee=G.image.data;for(let be=0;be<Me.length;be+=4){let Fe=Me[be+3];if(Fe>0)for(let Je=0;Je<3;Je++)Ee[be+Je]=255*Tt(we(Me[be+Je]/Fe));Ee[be+3]=255*(1-po(-Fe*1.15))}G.needsUpdate=!0,W.rangoM.value.set(pe,Se)}let J=null;e.dibujo&&(J=new Ci(e.dibujo),J.flipY=!1,J.minFilter=Kt,J.anisotropy=4);let W={dibT:{value:J},mataT:{value:G},rangoM:{value:new qe(80,120)},mapaT:{value:H},ladoT:{value:o},escala:{value:new st(...e.escala||[4,4,4,5])},tinteT:{value:new Ve(...e.tinte||[1,1,1])},sombraT:{value:e.sotobosque??1},regionT:{value:U},verdorT:{value:new st(...e.verdor||[.05,.075,.025,0])},marca:{value:new st(0,0,1,0)},marcaC:{value:new Ve("#ffd185")}};["bosqueT","claroT","pisadoT","rocaT"].forEach((re,pe)=>{W[re]={value:a[pe].color},W[re+"N"]={value:a[pe].normal}});let ee=gi(new Ri,J?"terreno-plano":"terreno",W,[["#include <common>",`#include <common>
varying vec3 vMu;varying vec3 vNo;`],["#include <begin_vertex>","vec3 transformed=position;vMu=position;vNo=normal.xyz;"]],[["#include <common>",`#include <common>
${xo}${ri}uniform vec3 ojo;uniform float lupa;uniform sampler2D mapaT,bosqueT,claroT,pisadoT,rocaT,bosqueTN,claroTN,pisadoTN,rocaTN;uniform sampler2D regionT,mataT${J?",dibT":""};uniform vec2 rangoM;uniform float ladoT,sombraT;uniform vec4 escala,marca;uniform vec3 tinteT,marcaC;uniform vec4 verdorT;varying vec3 vMu,vNo;
// Dos lecturas a distinta escala y giro: el tapete no se nota repetido desde el aire.
void lee(sampler2D c,sampler2D n,vec2 p,float e,float k,float lejos,out vec3 a,out vec3 r){vec2 u=p/e,w=mat2(.8,.6,-.6,.8)*p/(e*2.7)+.37;vec4 x=texture2D(c,u),y=texture2D(c,w);float q=mix(k,.62,lejos);a=mix(x.rgb*x.rgb,y.rgb*y.rgb,q);r=vec3(mix(texture2D(n,u).xy,texture2D(n,w).xy,q)*2.-1.,mix(dot(x.rgb,vec3(.33)),dot(y.rgb,vec3(.33)),q));}`],["#include <map_fragment>",`vec2 pT=vMu.xz;vec4 mT=texture2D(mapaT,pT/ladoT+.5);float dT=length(vViewPosition),lj=smoothstep(14.,70.,dT),nT=ru(pT*.21),nG=fb(pT*.035+3.),k1=smoothstep(.3,.7,ru(pT*.13+9.));
 vec3 a0,a1,a2,a3,r0,r1,r2,r3;lee(bosqueT,bosqueTN,pT,escala.x,k1,lj,a0,r0);lee(claroT,claroTN,pT,escala.y,k1,lj,a1,r1);lee(pisadoT,pisadoTN,pT,escala.z,k1,lj,a2,r2);lee(rocaT,rocaTN,pT,escala.w,k1,lj,a3,r3);
 // La mezcla respeta el relieve de cada tapete: las piedras asoman antes que la tierra.
 float cl=smoothstep(.28,.62,mT.b+(nG-.47)*1.1+(r1.z-r0.z)*.35),pi=smoothstep(.34,.80,mT.g*(.30+1.05*smoothstep(.30,.66,fb(pT*.16+31.)))+(r2.z-.4)*.45)*mix(.5,.26,lj),ro=smoothstep(.35,.65,mT.a+(r3.z-.4)*.6),hu=mT.r;
 ${J?"vec3 dj=texture2D(dibT,pT/ladoT+.5).rgb;float bo=(ru(pT*2.3)-.5)*mix(.34,.12,lj);cl=smoothstep(.36,.64,dj.g+bo+(r1.z-r0.z)*.2);pi=smoothstep(.40,.60,dj.r+bo*.5);ro=smoothstep(.36,.64,dj.b+bo*.7);":""}
 float gv=smoothstep(.55,.95,hu+(r3.z-.4)*.5+(nT-.5)*.35);
 vec3 aT=mix(a0,a1,cl),rT=mix(r0,r1,cl);aT=mix(aT,a2,pi);rT=mix(rT,r2,pi);aT=mix(aT,a3*mix(.85,.42,gv),max(ro,gv*.85));rT=mix(rT,r3,max(ro,gv*.85));
 ${J?"aT*=mix(.90,1.12,smoothstep(.22,.74,nG))*mix(.95,1.05,nT)*(1.+.055*(1.-cl)*(1.-pi)*(1.-ro)*smoothstep(-.25,.25,sin(pT.x*.78+pT.y*.46)));":"aT*=mix(.74,1.30,smoothstep(.22,.74,nG))*mix(.88,1.12,nT);"}float gT=dot(aT,vec3(.3,.6,.1));aT=mix(vec3(gT),aT,.78);aT=mix(aT,aT*vec3(1.10,.98,.80),smoothstep(.4,.8,fb(pT*.013+20.))*.6);aT*=tinteT*texture2D(regionT,pT/ladoT+.5).rgb*2.;
 float mj=smoothstep(.30,.95,hu);aT*=mix(1.,.46,mj);
 vec4 ma=texture2D(mataT,pT/ladoT+.5);float lM=smoothstep(rangoM.x,rangoM.y,distance(vMu,ojo)*lupa),nM=ru(pT*1.9+ru(pT*.7)*1.4),nM2=ru(pT*4.7+5.);
 // Musgos y brotes que tapizan la tierra h\xFAmeda.
 {float vd=smoothstep(.40,.66,fb(pT*.075+11.)+(nM-.5)*.22)*verdorT.w*(1.-pi)*(1.-gv)*(1.-cl);aT=mix(aT,aT*.30+verdorT.rgb*mix(.55,1.25,nM*.5+nM2*.5),vd);}
 // Bajo cada mata hay penumbra; de lejos la mata misma es color y volumen del suelo.
 aT*=1.-.42*ma.a*(1.-lM);float cM=lM*smoothstep(.18,.72,ma.a*1.15+(nM*.6+nM2*.4-.5)*.75);{vec3 vM=ma.rgb*ma.rgb;vM=mix(vec3(dot(vM,vec3(.3,.6,.1))),vM,.70);aT=mix(aT,vM*mix(.20,.66,nM*.55+nM2*.45),cM*.9);}
 diffuseColor.rgb=aT;`],["#include <normal_fragment_begin>","float faceDirection=1.;vec3 nW=normalize(vNo);nW=normalize(nW+vec3(rT.x,0.,-rT.y)*mix(.95,.4,lj)+vec3(nM-.5,0.,nM2-.5)*cM*1.1);vec3 normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 irradiance+=ambiente(normal)*mix(1.,.72,(1.-cl)*(1.-pi)*sombraT);{vec3 HT=normalize(directLight.direction+geometryViewDir);reflectedLight.directDiffuse+=directLight.color*pow(max(dot(normal,HT),0.),60.)*mj*.05;}
 if(marca.w>.001){float dM=distance(vMu.xz,marca.xy)/marca.z;totalEmissiveRadiance+=marcaC*marca.w*(exp(-pow((dM-1.)*marca.z/max(.10,distance(vMu,ojo)*.010),2.)));}`]]),ie=new ut(P,ee);ie.renderOrder=800,ie.receiveShadow=!0,ie.frustumCulled=!1,ie.matrixAutoUpdate=!1;let _e=re=>(pe,Se)=>g(re,pe,Se);return{malla:ie,libera:()=>{P.dispose(),ee.dispose();for(let re of[H,L,U,G,J])re?.dispose()},mata:j,altura:S,pendiente:w,rio:_e(u),vereda:_e(d),claro:_e(f),rios:p,veredas:x,alturas:L,lado:o,ruido:l,uniforms:W}}var{PI:Dr,sin:_a,cos:Hs,hypot:Ff,sqrt:w_,max:A0,min:sm,abs:A_}=Math,Lr=Dr*2,si=26,Xa=8.4,Ir=17.2,T_={araucaria:[[-5.5,-4.5,.8],[2.5,-9.5,.64],[-11.5,1.5,.56],[21,-7,.4]],ginkgo:[[-1.5,-.5,.78],[10,-8,.6],[-20.5,-8.5,.52]],braquifilum:[[-8.5,-10,.62],[6.5,-3,.55],[-3,-21.3,.6],[12.5,-18,.5]],arborescente:[[-6.5,5,.95],[-10.5,7,.7],[1.5,3.4,.62],[12.2,.5,.8],[-12,-5.5,.85],[6.5,21.8,.4]]};function E_(){let n=document.createElement("canvas");n.width=1024,n.height=512;let e=n.getContext("2d"),t=Gt(5),i=(o,r,s,l,c)=>{let u=Ff(s-o,l-r),d=Math.atan2(l-r,s-o);e.save(),e.translate(o,r),e.rotate(d),e.beginPath(),e.moveTo(0,-c),e.bezierCurveTo(u*.2,-c*.35,u*.8,-c*.35,u,-c),e.bezierCurveTo(u+c,-c,u+c,c,u,c),e.bezierCurveTo(u*.8,c*.35,u*.2,c*.35,0,c),e.bezierCurveTo(-c,c,-c,-c,0,-c),e.fill(),e.stroke(),e.restore()};e.shadowColor="rgba(24,12,8,.9)",e.shadowBlur=12,e.fillStyle="#d2c199",e.strokeStyle="rgba(48,28,18,.7)",e.lineWidth=2.4,e.lineCap="round";let a=[];for(let o=0;o<=46;o++){let r=o/46;a.push([250+545*r,300-120*_a(Dr*sm(1,A0(0,(.3-r)/.3))*.5)-34*_a(Dr*r)+66*A0(0,r-.62)**1.3])}for(let o=5;o<25;o++){let[r,s]=a[o],l=(o-5)/20,c=74*_a(Dr*(.16+.74*l));e.lineWidth=7,e.strokeStyle="rgba(48,28,18,.8)";for(let u of[0,1])e.beginPath(),e.moveTo(r,s),e.quadraticCurveTo(r+13,s+c*.55,r-8+t()*5,s+c),u&&(e.lineWidth=4.4,e.strokeStyle="#cdbb92"),e.stroke()}e.strokeStyle="rgba(48,28,18,.85)",e.lineWidth=2,a.forEach(([o,r],s)=>{let l=s/46,c=10.5*_a(Dr*(.1+.62*(1-l)+.1))+1.5,u=a[sm(46,s+1)],d=Math.atan2(u[1]-r,u[0]-o);e.save(),e.translate(o,r),e.rotate(d),e.beginPath(),e.roundRect(-5,-c*.6,9.5,c*1.2,3),e.fill(),e.stroke(),s>3&&s<36&&(e.beginPath(),e.moveTo(-2,-c*.6),e.lineTo(5,-c*1.75),e.lineTo(8,-c*1.6),e.lineTo(4,-c*.5),e.fill(),e.stroke()),e.restore()}),i(a[24][0],a[24][1]+10,556,372,9),i(556,372,520,432,7),i(520,432,566,446,5),i(a[26][0]-14,a[26][1]+4,590,356,8),i(a[7][0],a[7][1]+26,318,372,6),i(318,372,352,414,5),e.save(),e.translate(a[0][0]-6,a[0][1]-4),e.rotate(-.35),e.beginPath(),e.moveTo(6,-17),e.bezierCurveTo(-22,-30,-58,-20,-84,-2),e.bezierCurveTo(-88,6,-78,9,-70,8),e.lineTo(-20,10),e.bezierCurveTo(-4,14,10,6,6,-17),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-6,17),e.bezierCurveTo(-34,22,-60,20,-78,14),e.lineTo(-76,21),e.bezierCurveTo(-50,30,-18,30,2,24),e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(48,28,18,.9)";for(let[o,r,s,l]of[[-18,-9,7,8],[-40,-6,8,6],[-64,-3,4,3]])e.beginPath(),e.ellipse(o,r,s,l,0,0,Lr),e.fill();e.fillStyle="#e9ddc0";for(let o=0;o<9;o++)e.beginPath(),e.moveTo(-72+o*6,8),e.lineTo(-69+o*6,15),e.lineTo(-67+o*6,8),e.fill();return e.restore(),n}var C_=`float o=(rp(vec2(w*9.,3.),9.)-.5)*2.4+(rp(vec2(w*43.,9.),43.)-.5)*.7,y=vH+o,ma=fp(vec2(w*72.,y*1.25),72.),mi=fp(vec2(w*230.,h*3.1),230.),gr=rp(vec2(w*620.,h*9.),620.),li=rp(vec2(w*26.,y*7.),26.);
 // Suelo vivo, arcilla roja, limo verdoso, arenisca, grava de un r\xEDo antiguo y lodo oscuro.
 vec3 q=vec3(.052,.036,.024);q=mix(q,vec3(.150,.074,.046),smoothstep(.9,1.9,y));q=mix(q,vec3(.124,.122,.092),smoothstep(3.9,4.25,y));q=mix(q,vec3(.160,.070,.052),smoothstep(5.6,5.95,y));q=mix(q,vec3(.300,.220,.135),smoothstep(8.4,8.75,y));q=mix(q,vec3(.108,.068,.060),smoothstep(11.2,11.6,y));q=mix(q,vec3(.060,.046,.044),smoothstep(13.4,16.,y));
 float ar=smoothstep(8.4,8.8,y)*smoothstep(11.4,11.,y);
 alb=q*mix(.58,1.44,ma)*mix(.70,1.30,mi)*mix(.84,1.16,gr)*mix(1.,mix(.80,1.16,li),.35+.65*ar);
 // Grietas del lodo que se sec\xF3 al sol hace millones de a\xF1os.
 float gi=abs(fp(vec2(w*96.,h*.85),96.)-.47);alb*=1.-.45*smoothstep(.012,.0,gi)*(1.-ar)*smoothstep(1.6,2.6,y);
 vec4 pi=piedras(vec2(w*150.,h*.92),150.);float en=smoothstep(11.1,11.7,y)*smoothstep(13.4,12.8,y);alb=mix(alb,vec3(.25,.19,.145)*mix(.55,1.35,pi.y)*(1.+.35*pi.w)*mix(.75,1.2,mi),smoothstep(1.,.86,pi.x)*step(mix(.90,.25,en),pi.z)*smoothstep(1.2,2.2,y));`;async function lm(n,{q:e,pausa:t,ligeros:i}){globalThis.MESO_LIGEROS=i;let a=new pn,o=S0(a,n,{sombra:e.sombra,reflejos:!1,neblina:[1e6,2e6]}),r=[];o.bov.malla.visible=!1,o.pon({hora:10,azimut:-52,era:1,agua:0,dorado:.18});for(let[L,F]of[["hojarasca",{tierra:["#2b2219","#55422f","#6a543c"],n:900,verde:0}],["musgo",{}],["barro",{}],["grava",{}]])r.push(M0(n,L,F,e.suelo)),await t();let s=Array.from({length:28},(L,F)=>{let G=F/28*Lr;return[Ir*_a(G),Ir*Hs(G)]}),l=w0(n,{lado:58,semilla:23,ondula:0,menudo:5,borde:0,bulto:.22,vega:7,hondo:1.4,lagos:[{x:6.4,z:5.6,r:5.4,n:6}],plano:[{x:-4,z:-5,r:9,y:2.3}],veredas:[{puntos:s,cierra:!0,ancho:1.5}],claros:[{x:-14,z:12,r:15},{x:16,z:-8,r:15},{x:3,z:15,r:9},{x:-12,z:-12,r:12}],verdor:[.045,.075,.022,.85],sotobosque:.6,escala:[3.6,3.4,3.2,3.6]},{suelos:r,malla:160,mapa:256});await t();let c=o0(l,{R:si,cy:Xa,capas:C_,dibujo:E_()}),u=x0(l,o,{fondo:"#2c3a24"});a.add(c.suelo,c.cuerpo,u);let d=_0(a,n,{px:64}),f=Gt(41),h=[],p=(L,F,G=1)=>{let j=b0(n,L,{px:e.px,corte:e.px,variantes:G}),J=d.siembra(j,F,{lejos:!1,alcance:4e3,celda:60});return J.crece.fill(1),s0(J)},v=(L,F,G,j={})=>({x:L,z:F,y:l.altura(L,F)-.05,giro:f()*Lr,talla:G,azar:f(),v:Math.floor(f()*4),...j});for(let[L,F]of Object.entries(T_)){p(ba[L],F.map(([G,j,J])=>v(G,j,J)),e.variantes).id=L;for(let[G,j]of F)h.push([G,j,1.1]);await t()}let g=(L,F,G,j)=>{let J=[];for(let W=0;W<L*14&&J.length<L;W++){let ee=f()*Lr,ie=23.2*w_(f()),_e=ie*_a(ee),le=ie*Hs(ee),re=A_(ie-Ir);l.altura(_e,le)<.12||!j(_e,le,ie,re)||h.some(([pe,Se,Me])=>Ff(pe-_e,Se-le)<Me*F)||J.some(pe=>Ff(pe.x-_e,pe.z-le)<F*.8)||J.push(v(_e,le,G[0]+(G[1]-G[0])*f()))}return J},m=e.hierba;for(let[L,F,G,j,J]of[["williamsonia",9,2.6,[.7,1.05],(W,ee,ie,_e)=>_e>2.5],["cicadeoidea",10,1.9,[.7,1.15],(W,ee,ie,_e)=>_e>2.2],["nilsonia",44*m,1.05,[.8,1.3],(W,ee,ie,_e)=>_e>1.7],["coniopteris",190*m,.7,[.8,1.5],(W,ee,ie,_e)=>_e>1.5],["cladophlebis",330*m,.5,[.8,1.4],(W,ee,ie,_e)=>_e>1.1],["equisetites",34,.8,[.7,1.1],(W,ee)=>l.altura(W,ee)<.62]]){let W=g(Math.round(F),G,j,J);W.length&&(p(ba[L],W).id=L),await t()}p(ba.leno,[v(9.5,11.6,1.1,{giro:.5}),v(-15,13.5,.9,{giro:2.2})]).id="leno",p(ba.roca,[[12.5,7,.9],[2.4,11.8,.6],[13.2,9.2,.55],[-1.5,8.2,.7],[-14,-13.5,1.1],[.6,12.6,.35]].map(([L,F,G])=>v(L,F,G))).id="roca",d.limpia(),await t();let x=Mr(si,{tono:.4}),y=Sr(si,"#e3a552",{hor:"#f2d3a0",cen:"#6f9fb4",aire:.78,piso:-Xa/si}),M=wr({R:si,cy:Xa,n:280,colores:["#8fae4a","#c9a24a","#a8572e","#d9c06a"],piso:l.altura}),S=r0({R:si,n:70,piso:(L,F)=>A0(0,l.altura(L,F))});x.position.y=y.position.y=Xa,a.add(x,y,M.o,S.o);let w={},b=Ir*Lr,T=async()=>{let L=W=>Array.from({length:W},(ee,ie)=>{let _e=-ie/W*Lr;return[Ir*_a(_e),Ir*Hs(_e)]}),F=(W,ee)=>{W.s=ee;for(let ie of W.ind)ie.s=ee-ie.gap,ie.rumbo=null},G=await Sf(a,l,{n:1,tallas:[1.04]},{id:"brachiosaurus",length:22,legs:4},L(40),{aniso:4});F(G,b*.885),w.brachiosaurus=G,await t();let j=await Sf(a,l,{n:2,tallas:[1,.52]},{id:"stegosaurus",length:9,legs:4},L(40),{aniso:4}),J=j.ind[1];J.gap=6.4,J.lado=J.ladoA=1.7,F(j,b*1.125),w.stegosaurus=j};function D(){let L=w.brachiosaurus,F=w.stegosaurus;if(!(!L||!F))for(let[G,j,J]of[[L,F,17],[F,L,13]])((j.s-G.s)%b+b)%b<J+3&&(G.estado="quieta",G.t=0,G.dura=4)}let N=new X,E=new X(0,Xa*.4,0),P=new X,_=new X,C=new Ei,R=9,I=0,U=0,H=9;return{S:a,R:si,cy:Xa,nev:M,M:w,B:d,G:l,animales:T,antes({dt:L,t:F,C:G,cambia:j,ojo:J,giro:W,noche:ee,r:ie,dpr:_e,quieto:le}){let re=10+10.4*ee;o.pon({hora:re,azimut:-52+W*180/Dr-48*ee,dorado:.18}),l0(o,ee,1.7),N.set(-o.dir.x/o.dir.y,0,-o.dir.z/o.dir.y),c.sol(o),a.environmentIntensity=3.2+ee*3.6,j&&(R=W,d.reparte(G,N,null)),U=A0(0,U-L),P.copy(G.position).sub(E).setLength(si*.98).add(E),D();for(let pe of Object.values(w))pe.actualiza?.(le&&I++>9?0:L,J,()=>!0,{atento:U>0?P:null});(H+=L)>(ie>200?0:.09)&&(H=0,o.sigue(E,si*.95)),y.userData.u.noche.value=ee,y.userData.u.rp.value=ie*_e,y.userData.u.t.value=le?0:F,x.rotation.y=W,M.u.px.value=ie*.05*_e,M.u.luz.value.setScalar(1.5-1.15*ee),M.mueve(L,F),S.u.t.value=F,S.u.noche.value=ee,S.u.px.value=ie*.05*_e},paso(){let L=w.brachiosaurus?.ind[0];return L?Math.atan2(L.x,L.z):null},mira:(L=3)=>U=L,llama(L){let F=w[L];F?.ind&&F.ruge(F.ind[0])},agita:L=>M.agita(L),ancla(L,F=_){let G=w[L];if(G?.ind){let J=G.ind[0];return L==="stegosaurus"?F.set(J.x,J.y+J.alto*.86,J.z):(J.an.cabeza(F),F)}let j=d.grupos.find(J=>J.id===L);return j?F.set(j.x[0],j.y[0]+j.alto*j.t[0]*.8,j.z[0]):L==="fosil"?F.set(si*.75*_a(R+.1),Xa-si*.62,si*.75*Hs(R+.1)):null},tapa(L,F,G){let j=4.4*si;C.origin.set(j*.98*_a(G),Xa+j*.2,j*.98*Hs(G)),C.direction.copy(F).sub(C.origin);let J=C.direction.length();C.direction.divideScalar(J);let W=d.toca(C,null,{chicas:!1,vale:ee=>ee.id!==L});return!!W&&W.t<J-1},toca(L,F){let G=null;for(let[J,W]of Object.entries(w)){let ee=W.toca?.(L,()=>F);ee&&(!G||ee.t<G.t)&&(G={t:ee.t,id:J,q:ee.q,m:W})}let j=d.toca(L,null,{chicas:!1});return j&&(!G||j.t<G.t-6)?{id:j.g.id,planta:!0}:(G&&G.m.ruge(G.q),G&&{id:G.id,animal:!0})}}}var{PI:E0,sin:Co,cos:Ws,sqrt:R_,max:Bf,min:Of,acos:P_,exp:vw,abs:xw}=Math,ya=E0/180,T0=(n,e,t=1)=>new X(t*Ws(n*ya)*Co(e*ya),t*Co(n*ya),t*Ws(n*ya)*Ws(e*ya)),cm=[19.4,-99.1,10,20.7,-103.3,5,25.7,-100.3,5,40.7,-74,10,34,-118.2,9,41.9,-87.6,7,29.8,-95.4,6,32.8,-96.8,6,33.7,-84.4,5,25.8,-80.2,5,43.7,-79.4,6,45.5,-73.6,4,37.8,-122.4,6,47.6,-122.3,4,49.3,-123.1,3,39.7,-105,4,33.4,-112.1,4,42.4,-71.1,5,38.9,-77,5,14.6,-90.5,3,9.9,-84.1,2,9,-79.5,2,23.1,-82.4,3,18.5,-69.9,3,4.7,-74.1,6,6.2,-75.6,3,10.5,-66.9,4,-.2,-78.5,3,-2.2,-79.9,3,-12,-77,6,-16.5,-68.1,2,-23.6,-46.6,10,-22.9,-43.2,8,-19.9,-43.9,4,-15.8,-47.9,4,-12.9,-38.5,3,-8,-34.9,3,-3.7,-38.5,3,-30,-51.2,3,-34.6,-58.4,8,-34.9,-56.2,2,-33.4,-70.7,5,-31.4,-64.2,2,51.5,-.1,8,53.5,-2.2,4,48.9,2.4,8,45.8,4.8,3,43.3,5.4,3,40.4,-3.7,6,41.4,2.2,5,38.7,-9.1,3,52.4,4.9,5,50.9,4.4,4,51.2,6.8,6,52.5,13.4,5,48.1,11.6,4,53.6,10,3,45.5,9.2,5,41.9,12.5,5,40.9,14.3,4,48.2,16.4,4,47.5,19,3,50.1,14.4,3,52.2,21,4,59.3,18.1,3,59.9,10.8,2,55.7,12.6,3,60.2,24.9,2,59.9,30.3,5,55.8,37.6,9,56.3,44,2,56.8,60.6,3,55,82.9,3,50.5,30.5,4,44.4,26.1,3,38,23.7,4,41,29,8,39.9,32.9,4,30,31.2,9,31.2,29.9,4,36.8,3.1,3,33.6,-7.6,4,36.8,10.2,2,14.7,-17.4,3,5.6,-.2,3,6.5,3.4,8,9.1,7.4,3,12,8.5,3,-4.3,15.3,5,-8.8,13.2,4,9,38.7,4,-1.3,36.8,4,-6.8,39.3,3,-26.2,28,6,-33.9,18.4,4,-29.9,31,3,15.6,32.5,3,24.7,46.7,5,21.5,39.2,4,25.2,55.3,5,33.3,44.4,5,35.7,51.4,7,32.1,34.8,3,33.9,35.5,2,41.3,69.3,3,43.2,76.9,2,34.5,69.2,3,31.5,74.3,6,24.9,67,8,28.6,77.2,10,19.1,72.9,10,22.6,88.4,8,13.1,80.3,6,13,77.6,6,17.4,78.5,6,23,72.6,5,23.8,90.4,8,6.9,79.9,2,16.8,96.2,3,13.8,100.5,7,10.8,106.7,6,21,105.9,5,3.1,101.7,5,1.3,103.8,6,-6.2,106.8,10,-7.3,112.7,4,14.6,121,9,25,121.5,5,22.3,114.2,8,23.1,113.3,9,31.2,121.5,10,30.3,120.2,5,32.1,118.8,5,39.9,116.4,10,39.1,117.2,6,30.6,114.3,6,29.6,106.6,6,30.7,104.1,6,34.3,108.9,5,41.8,123.4,5,45.8,126.5,4,36.1,120.4,5,43.8,87.6,2,37.6,127,9,35.2,129.1,4,39,125.8,2,35.7,139.7,11,34.7,135.5,8,35.2,136.9,6,33.6,130.4,4,43.1,141.3,3,43.1,131.9,2,-33.9,151.2,5,-37.8,145,5,-27.5,153,3,-32,115.9,3,-34.9,138.6,2,-36.8,174.8,2,21.3,-157.9,1],I_=[[19.2,-96.1,51.9,4.5],[19.1,-104.3,34,-118.2],[-24,-46.3,31.2,121.5],[26.5,50.2,1.3,103.8],[31.2,121.5,34,-118.2],[1.3,103.8,51.9,4.5],[-23.6,-70.4,31.2,121.5],[40.7,-74,51.5,-.1],[-33.9,151.2,35.7,139.7],[6.5,3.4,41.4,2.2],[-34.6,-58.4,19.2,-96.1],[19.4,-99.1,40.4,-3.7]];function L_(){let t=document.createElement("canvas");t.width=1024,t.height=512;let i=t.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,1024,512),i.globalCompositeOperation="lighter";let a=7,o=()=>(a=a*16807%2147483647)/2147483647,r=(l,c,u,d)=>{let f=(c+180)/360*1024,h=(90-l)/180*512,p=1/Bf(.3,Ws(l*ya));i.save(),i.translate(f,h),i.scale(p,1);let v=i.createRadialGradient(0,0,0,0,0,u);v.addColorStop(0,`rgba(255,236,205,${d})`),v.addColorStop(.35,`rgba(255,196,120,${d*.42})`),v.addColorStop(1,"rgba(255,170,90,0)"),i.fillStyle=v,i.fillRect(-u,-u,u*2,u*2),i.restore()};for(let l=0;l<cm.length;l+=3){let[c,u,d]=cm.slice(l,l+3);r(c,u,1.5+d*.42,.95);for(let f=0;f<d*5;f++){let h=o()*E0*2,p=(.5+d*.42)*o()**.7*1.5;r(c+Co(h)*p,u+Ws(h)*p,.7+o()*.7,.16+.4*o())}}let s=new Ci(t);return s.colorSpace=hn,s.wrapS=On,s.minFilter=Kt,s.anisotropy=4,s}var um=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n});function fm(n,e){let t=new vn(n);return e&&(t.colorSpace=hn),t.wrapS=On,t.minFilter=Kt,t.anisotropy=8,t.needsUpdate=!0,t}var D_=`varying vec2 v;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float f3(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.07+1.7;a*=.5;}return s;}
vec3 pt(float la,float lo){la*=.0174533;lo*=.0174533;return vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo));}
// Ciclones: el aire gira alrededor de un centro, al rev\xE9s en cada hemisferio.
vec3 gira(vec3 p,vec3 c,float a){float s=sin(a),k=cos(a);return p*k+cross(c,p)*s+c*dot(c,p)*(1.-k);}
void main(){vec3 p=pt((v.y-.5)*180.,(v.x-.5)*360.);float l=abs(v.y-.5)*180.,ex=0.;
 vec3 q=p;for(int i=0;i<8;i++){vec4 c=i==0?vec4(21.,-54.,.11,-1.):i==1?vec4(55.,-29.,.17,-1.):i==2?vec4(-47.,-18.,.22,1.):i==3?vec4(17.,133.,.12,-1.):i==4?vec4(49.,-168.,.24,-1.):i==5?vec4(-50.,78.,.24,1.):i==6?vec4(-44.,-122.,.22,1.):vec4(-16.,72.,.10,1.);
  vec3 o=pt(c.x,c.y);float d=distance(p,o)/c.z;q=gira(q,o,c.w*3.4*exp(-d*d*.8));ex+=(.16*exp(-d*d*.9)-.30*exp(-d*d*90.))*step(d,4.);}
 float cov=.43+.10*exp(-pow((l-5.)/6.,2.))-.13*exp(-pow((l-24.)/10.,2.))+.11*exp(-pow((l-56.)/13.,2.));
 vec3 w=vec3(f3(q*2.2+1.7),f3(q*2.2+9.2),f3(q*2.2+17.3))-.5;vec3 r=q*vec3(3.4,5.2,3.4)+w*2.1;
 float g=f3(r),d=f3(r*3.1+w*4.),e=f3(q*34.+w*9.+d*2.),h=f3(q*96.+e*2.);
 float c=g*.52+d*.27+e*.17+h*.09+ex,a=smoothstep(1.-cov-.02,1.-cov+.23,c);a*=mix(.62,1.,smoothstep(.36,.62,e*.6+h*.4+a*.2));
 gl_FragColor=vec4(vec3(a),1.);}`;function N_(n,e){let t=new Jt(e,e/2,{depthBuffer:!1,generateMipmaps:!0,minFilter:Kt,wrapS:On,anisotropy:8}),i=new pn,a=new ut(new Dn(2,2),new $t({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:D_}));return a.frustumCulled=!1,i.add(a),n.setRenderTarget(t),n.render(i,new qn(-1,1,1,-1,0,1)),n.setRenderTarget(null),a.geometry.dispose(),a.material.dispose(),t.texture}async function dm(n,e,{nubesPx:t=2048}={}){let[i,a]=await Promise.all([um(e.tierra),um(e.relieve)]),o=new pn,r=1,s=.745,l=new Pn,c=new Pn;o.add(new hs("#8fb0d8",.5));let u=new Ua("#fff1dc",4.2);u.position.set(-2.2,2.6,2.6),o.add(u);let d={dia:{value:fm(i,!0)},rel:{value:fm(a)},luz:{value:L_()},nub:{value:N_(n,t)},sol:{value:new X},noche:{value:0},t:{value:0},sale:{value:0},giroN:{value:0}},f=new $t({uniforms:d,vertexShader:"varying vec3 vL,vW,vV;varying vec2 vU;void main(){vL=normalize(position);vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=normalize(mat3(modelMatrix)*vL);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vL,vW,vV;varying vec2 vU;uniform sampler2D dia,rel,luz,nub;uniform vec3 sol;uniform float noche,t,sale;
void main(){vec3 n=normalize(vW),v=normalize(vV);vec3 c=texture2D(dia,vU).rgb;float mar=smoothstep(1.12,1.45,c.b/(max(c.r,c.g)+.0015));
 // Relieve: la luz raspa las monta\xF1as.
 vec2 px=vec2(1./1024.,1./512.);float h=texture2D(rel,vU).r,hx=texture2D(rel,vU+vec2(px.x,0.)).r-h,hy=texture2D(rel,vU+vec2(0.,px.y)).r-h;
 vec3 e=normalize(cross(vec3(0.,1.,0.),n)+1e-4),o=cross(n,e);vec3 nr=normalize(n-(e*hx+o*hy)*4.2*(1.-mar));
 vec2 un=vU+vec2(t*.00045,0.);float nu=texture2D(nub,un).r;vec3 ts=normalize(sol-n*dot(sol,n)+1e-4);vec2 os=vec2(dot(ts,e)/max(.25,length(vL.xz)),dot(ts,o)*2.)*.0042;float so=texture2D(nub,un+os).r;
 float l=dot(n,sol),lr=dot(nr,sol),d=smoothstep(-.10,.22,l);c=mix(c*1.26,vec3(dot(c,vec3(.3,.6,.1))),-.02);c=mix(c,vec3(.008,.034,.084)+texture2D(dia,vU,2.5).rgb*.40,mar);
 vec3 alb=c;c=alb*(vec3(1.,.95,.87)*max(lr,0.)*3.3+vec3(.30,.44,.66)*.62);c*=1.-.42*so*d;
 vec3 hh=normalize(sol+v);c+=vec3(1.,.90,.74)*(pow(max(dot(n,hh),0.),420.)*.30+pow(max(dot(n,hh),0.),70.)*.045)*mar*(1.-nu)*d+vec3(.9,.8,.6)*pow(max(dot(n,hh),0.),7.)*mar*.030*d;
 float rn=clamp(1.+(nu-so)*1.5,.55,1.35);c=mix(c,vec3(.97,.98,1.)*(max(l,0.)*2.9*rn+.34),nu*.94);c*=mix(vec3(.13,.16,.23),vec3(1.),d)*mix(1.,.62,noche*(1.-d));
 vec3 lu=texture2D(luz,vU).rgb;c+=lu*lu*vec3(1.,.80,.52)*(1.-d)*10.*(1.-nu*.7);
 float f=pow(1.-max(dot(n,v),0.),2.6);c+=vec3(.16,.42,1.)*f*mix(.12,1.25,d);gl_FragColor=vec4(c*sale,1.);}`}),h=new ut(new Zn(s,128,96).rotateY(-E0/2),f),p=new ut(new Zn(s*1.075,96,64),new $t({side:tn,transparent:!0,depthWrite:!1,...Os,uniforms:d,vertexShader:"varying vec3 vW,vV;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 vW,vV;uniform vec3 sol;uniform float sale;void main(){float k=max(0.,-dot(normalize(vW),normalize(vV)));float a=pow(smoothstep(0.,.37,k),2.4);float d=smoothstep(-.35,.45,dot(normalize(vW),sol));gl_FragColor=vec4(mix(vec3(.10,.22,.62),vec3(.24,.56,1.),d)*a*mix(.16,1.1,d)*sale,1.);}"})),v=[],g=[],m=[],x=[],y=0;I_.forEach(([L,F,G,j],J)=>{let W=T0(L,F),ee=T0(G,j),ie=P_(Bf(-1,Of(1,W.dot(ee)))),_e=56,le=new X,re=new X,pe=new X,Se=(Me,Ee)=>{let be=Co(ie),Fe=Co((1-Me)*ie)/be,Je=Co(Me*ie)/be;return Ee.copy(W).multiplyScalar(Fe).addScaledVector(ee,Je).normalize().multiplyScalar(s*(1.004+.075*Co(E0*Me)*Of(1,ie*.9)))};for(let Me=0;Me<=_e;Me++){let Ee=Me/_e;Se(Ee,le),Se(Of(1,Ee+.01),re),pe.copy(re).sub(Se(Bf(0,Ee-.01),new X)).normalize();for(let be of[-1,1])v.push(le.x,le.y,le.z),g.push(pe.x,pe.y,pe.z),m.push(Ee,be,J*.377,ie);if(Me<_e){let be=y+Me*2;x.push(be,be+1,be+2,be+2,be+1,be+3)}}y+=(_e+1)*2});let M=new It;M.setAttribute("position",new Xe(new Float32Array(v),3)),M.setAttribute("lado",new Xe(new Float32Array(g),3)),M.setAttribute("dato",new Xe(new Float32Array(m),4)),M.setIndex(x);let S=new ut(M,new $t({side:2,transparent:!0,depthWrite:!1,...Os,uniforms:d,vertexShader:"attribute vec3 lado;attribute vec4 dato;varying vec4 vD;varying float vF;void main(){vD=dato;vec4 w=modelMatrix*vec4(position,1.);vec3 z=normalize(cross(normalize(mat3(modelMatrix)*lado),normalize(w.xyz-cameraPosition)));w.xyz+=z*dato.y*.0040;vF=smoothstep(-.02,.22,dot(normalize(mat3(modelMatrix)*position),normalize(cameraPosition)));gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec4 vD;varying float vF;uniform float t,sale,noche;void main(){float v=.075/max(.5,vD.w),k=fract(vD.x-t*v-vD.z),c=pow(k,9.),o=1.-vD.y*vD.y;float b=(.055+c*1.25)*o*o;b*=smoothstep(0.,.03,vD.x)*smoothstep(1.,.97,vD.x);gl_FragColor=vec4(mix(vec3(1.,.66,.26),vec3(1.,.84,.50),c)*b*vF*sale*mix(.55,1.25,noche),1.);}"}));S.frustumCulled=!1,l.add(h,S),c.add(l),c.rotation.z=-23.4*ya;let w=new kn({color:"#d7ac60",roughness:.24,metalness:1}),b=new ut(new ha(s*1.115,.0125,14,200),w),T=new ut(new ha(s*1.115,.0195,6,200),w);T.scale.z=.35;let D=L=>{let F=new ut(new oo(.011,.011,s*.13,12),w);F.position.y=L*s*1.055;let G=new ut(new Zn(.021,20,14),w);G.position.y=L*s*1.142,c.add(F,G)};D(1),D(-1),c.add(b,T);let N=new ut(new oo(.02,.034,.05,24),w);N.position.y=-s*1.115+.01;let E=new ut(new oo(.115,.15,.03,64),w);E.position.y=-.785;let P=Mr(r,{tapa:"#0d1a33"}),_=Sr(r,"#4f9dff",{estrellas:1}),C=wr({R:r,cy:0,n:300,colores:["#ffd98a","#fff3cf","#ffc55c","#bfe0ff"],forma:1});o.add(c,N,E,P,_,C.o),l.add(p);let R=new X(-.62,.46,.64).normalize(),I=new X(.8,.3,-.62).normalize(),U=new X,H=new X;return{S:o,R:r,cy:0,fija:!0,nev:C,antes({dt:L,t:F,giro:G,noche:j,crece:J,r:W,dpr:ee,quieto:ie}){l.rotation.y=-G,d.t.value=ie?0:F,d.noche.value=j,d.sale.value=J*J*(3-2*J),d.sol.value.copy(R).lerp(I,j).normalize(),u.position.copy(d.sol.value).multiplyScalar(4),u.intensity=4.2-2.4*j,o.environmentIntensity=1.15-.75*j,_.userData.u.noche.value=j,_.userData.u.rp.value=W*ee,_.userData.u.t.value=d.t.value,C.u.px.value=W*.05*ee,C.mueve(L,F)},agita:L=>C.agita(L),lugar(L,F,G){return c.updateMatrixWorld(!0),l.localToWorld(G.copy(T0(L,F,s*1.01)))},frente(L,F,G){return U.copy(T0(L,F)).transformDirection(l.matrixWorld).dot(H.copy(G.position).normalize())},toca(L){let F=L.origin,G=L.direction,j=F.dot(G),J=j*j-F.dot(F)+s*s;if(J<0)return null;let W=l.worldToLocal(U.copy(G).multiplyScalar(-j-R_(J)).add(F)).normalize();return{la:Math.asin(W.y)/ya,lo:Math.atan2(W.x,W.z)/ya}}}}var Tn=[Q.piel,.1,.75,.5],Et=[Q.piel,.05,.35,.5],Nr=[Q.piel,.5,.65,.4],Lt=[Q.tallo,0,.25,.5],U_=({w:n=.9,e=1,hunde:t=0,punta:i=0,hombro:a=0,n:o=0,hondo:r=.1,cintura:s=0})=>(l,c)=>{let u=A(fe*we(l)),d=n*.5*te(Le(0,u),e)*(1+a*(l-.5)*2)*(1-s*te(A(fe*we(l*1.5-.55)),2))*(o?1-r*(1-te(kt(A(c*o/2)),.7)):1);return[d,-.5*O(fe*l)-(l>.5?t:-i)*Math.exp(-te(d/(n*.17),2))]},z_=(n,e,t=.5)=>(i,a)=>Qt(n,e,we(t+.42*A(i*me+.6)+(a-.5)*.7));function Qn(n,e,t,i,a){return{tipo:"C\xE1psula",talla:e,n,hondo:.26,piel:(o,r)=>Qt(Ie(t,we(r*.8+.1)),"#3d3320",.55*te(1-kt(A(o*fe*n)),6)),dat:Et,corte:"ancho",gajos:n,capas:[["Pericarpio",1,t[1]],[n+" c\xE1maras con semillas",.86,["#e3dcb0","#f0e9c6"]]],pared:t[2],centro:.1,ancha:.12,semillas:{n:a.pocas?3:a.fino?220:42,r:a.pocas?[.45,.45]:[.22,.74],a:a.pocas?.12:a.fino?.008:.034,b:a.pocas?.12:a.fino?.011:.028,col:i},...a}}var F_={mango:{tipo:"Drupa",talla:.12,w:.72,e:.86,hombro:.12,chata:.8,piel:z_("#e0a526","#c4452c",.42),dat:Tn,corte:"largo",capas:[["Exocarpo",1,"#c9632b"],["Mesocarpo",.95,["#f6a21d","#ffb93b"]],["Endocarpo (hueso)",{x:0,y:-.01,a:.15,b:.36},"#d9bd86"],["Semilla",{x:0,y:0,a:.085,b:.26},"#efe3c6"]]},aguacate:{tipo:"Baya de una semilla",talla:.12,w:.66,e:.8,hombro:-.34,piel:["#1d2a15","#33401f"],dat:Et,corte:"largo",capas:[["Exocarpo",1,"#243017"],["Mesocarpo",.95,["#ecdf7c","#b9c653"]],["Semilla",{x:0,y:-.16,a:.185,b:.205,sale:.17},"#7a4a2b"]]},manzana:{tipo:"Pomo",talla:.08,w:1.08,e:.72,hunde:.17,punta:.09,hombro:.1,piel:(n,e)=>Qt("#a8121a","#dfae48",we(.62*te(.5+.5*A(n*me+.6),3)+.16*te(.5+.5*A(n*90),2))),dat:Tn,corte:"largo",capas:[["Exocarpo",1,"#b8222a"],["Hipantio (lo que se come)",.965,["#fbf3d9","#f3e6b8"]],["Mesocarpo",.4,"#efe0ae"],["Endocarpo (coraz\xF3n)",.3,"#dfcb90"]],semillas:{en:[[-.075,0],[.075,0]],a:.036,b:.07,col:"#4c2817"}},naranja:{tipo:"Hesperidio",talla:.08,w:1,e:1,hunde:.03,piel:["#ec7a12","#f79a24"],dat:[Q.piel,.1,.55,.9],corte:"ancho",gajos:10,capas:[["Exocarpo (flavedo)",1,"#ef8a1c"],["Mesocarpo (albedo)",.94,"#fbf3df"],["Endocarpo: gajos con jugo",.84,["#f58a17","#ffb443"]]],pared:"#fdeecb",centro:.11},jitomate:{tipo:"Baya",talla:.07,w:1.12,e:.8,hunde:.1,punta:.03,n:5,hondo:.05,piel:["#c4160f","#e8391f"],dat:Tn,corte:"ancho",gajos:5,capas:[["Exocarpo",1,"#c4190f"],["Mesocarpo",.965,["#e2442a","#ec6a45"]],["L\xF3culos con semillas",.76,["#d9531f","#e88a35"]]],pared:"#ee7853",ancha:.17,centro:.3,semillas:{gajo:3,r:[.44,.62],a:.028,b:.042,col:"#f0d9a0"},caliz:5},chile:{tipo:"Baya hueca",talla:.1,w:.36,e:.62,hombro:.5,punta:-.02,piel:["#2f6a22","#3f8a2c","#b3231a"],dat:Tn,corte:"largo",capas:[["Exocarpo",1,"#3c7d2a"],["Mesocarpo",.93,"#8fbf58"],["Cavidad",.7,"#dfe8b4"]],placenta:!0,caliz:5},calabaza:{tipo:"Pep\xF3nide",talla:.28,w:1.36,e:.72,hunde:.12,punta:.06,n:12,hondo:.15,piel:["#c26a1c","#e08a2a","#d6812a"],dat:Et,corte:"ancho",capas:[["Exocarpo (c\xE1scara)",1,"#d17a22"],["Mesocarpo",.95,["#f2a02c","#f8b94c"]],["Endocarpo fibroso",.6,["#e98f22","#f3ad45"]]],semillas:{n:26,r:[.3,.5],a:.032,b:.06,col:"#f7ecc9"},rabo:.05},cereza:{tipo:"Drupa",talla:.022,w:1.06,e:.9,hunde:.12,piel:["#8d0f1f","#c21d30"],dat:Tn,corte:"largo",capas:[["Exocarpo",1,"#8f1020"],["Mesocarpo",.95,["#c8243a","#d94a54"]],["Endocarpo (hueso)",{x:0,y:0,a:.23,b:.25},"#c9a475"],["Semilla",{x:0,y:0,a:.15,b:.17},"#efe0c0"]],rabo:.03,colgante:1.6},cacao:{tipo:"Baya le\xF1osa (mazorca)",talla:.2,w:.5,e:.82,hombro:.1,n:10,hondo:.13,piel:["#a53a1c","#d2752a","#e09a34"],dat:Et,corte:"largo",capas:[["Pericarpio",1,"#a9572a"],["Mesocarpo",.9,"#e7c98d"],["Pulpa blanca",.68,"#f6efe0"]],semillas:{en:[-3,-2,-1,0,1,2,3].flatMap(n=>[[-.062,n*.095],[.062,n*.095+.04]]),a:.056,b:.043,sale:.04,col:"#efe3d3"},rabo:.03},coco:{tipo:"Drupa fibrosa",talla:.28,w:.86,e:.92,n:3,hondo:.06,piel:["#6f8a35","#8ea245","#a08a45"],dat:Et,corte:"largo",capas:[["Exocarpo",1,"#84893c"],["Mesocarpo (fibra)",.96,["#b98d58","#a37443"]],["Endocarpo (c\xE1scara dura)",{x:0,y:-.04,a:.275,b:.3},"#4a2f1c"],["Endospermo (pulpa)",{x:0,y:-.04,a:.25,b:.275},"#fdfbf4"],["Agua de coco",{x:0,y:-.04,a:.185,b:.21},"#cfd9cf"]]},tuna:{tipo:"Baya",talla:.075,w:.72,e:.62,hunde:.13,piel:["#a3123f","#c8375a"],dat:[Q.piel,.1,.4,.5],corte:"largo",capas:[["C\xE1scara",1,"#b5314f"],["Mesocarpo",.93,"#d9728a"],["Pulpa con semillas",.76,["#b3123f","#cf2a54"]]],semillas:{n:34,r:[0,.62],a:.02,b:.02,col:"#3a231c"},ahuates:!0},maracuya:{tipo:"Baya",talla:.07,w:.96,e:.92,piel:["#4b1f3f","#6d2f52"],dat:Tn,corte:"ancho",capas:[["Pericarpio",1,"#5a2646"],["Mesocarpo",.95,"#f3e3e3"],["Arilos con jugo",.78,["#e79a16","#f7b92c"]]],semillas:{n:30,r:[0,.62],a:.032,b:.05,col:"#2a211c"}},amapola:{tipo:"C\xE1psula",talla:.03,w:.8,e:.72,n:9,hondo:.05,piel:["#8f9a63","#b5ab78"],dat:Et,corte:"ancho",gajos:9,capas:[["Pericarpio",1,"#a49b6c"],["L\xF3culos",.9,["#d8cd9c","#cbbd86"]]],pared:"#8f8555",semillas:{n:44,r:[.25,.8],a:.017,b:.017,col:"#4a4650"},corona:!0},bellota:{especial:"bellota",tipo:"Nuez",talla:.03},frijol:{especial:"vaina",tipo:"Legumbre",talla:.13,w:.1,n:7,col:["#5c7f35","#8aa650"],grano:["#1f1a22","#3a3038"],curva:.05},framboyan:{especial:"vaina",tipo:"Legumbre",talla:.5,w:.11,n:18,col:["#33211a","#5a3a28"],grano:["#7a5a3a","#b59a70"],curva:.04,lena:!0},colorin:{especial:"vaina",tipo:"Legumbre",talla:.16,w:.1,n:7,col:["#3b2a22","#6a4a35"],grano:["#b3120f","#e0291c"],curva:.09,ce\u00F1ida:.55,lena:!0},arce:{especial:"samara",tipo:"S\xE1mara doble",talla:.035},maiz:{especial:"mazorca",tipo:"Mazorca de cari\xF3psides",talla:.2},fresa:{especial:"fresa",tipo:"Eterio: cada \xABsemillita\xBB es un fruto",talla:.035},pina:{especial:"pina",tipo:"Sorosis: muchas flores en un solo fruto",talla:.2},platano:{especial:"platano",tipo:"Baya sin semillas",talla:.17},cono:{especial:"cono",tipo:"Cono (no es fruto)",talla:.09},tulipan:Qn(3,.035,["#8f9a5a","#b8b878","#c9bd8a"],"#a5703a",{w:.52,e:.6}),lirio:Qn(3,.05,["#7f8f4a","#a9b06a","#b5a873"],"#b98a4c",{w:.46,e:.55}),orquidea:Qn(3,.045,["#6f8a45","#93a85c","#a5a765"],"#efe3b8",{w:.42,e:.7,fino:1}),paraiso:Qn(3,.04,["#5f7a40","#86984f","#8a7a48"],"#1d1a18",{w:.6,e:.6,mechon:"#f0831c"}),maguey:Qn(3,.05,["#6b5a3c","#8d7a52","#a48f62"],"#17140f",{w:.5,e:.6}),nochebuena:Qn(3,.015,["#6f8f45","#93a955","#a8a35a"],"#7d5a3a",{w:.95,e:.75,pocas:3}),hibisco:Qn(5,.025,["#8a7a4a","#ab9a66","#b9a878"],"#4a382a",{w:.7,e:.62}),baobab:{tipo:"C\xE1psula le\xF1osa",talla:.2,w:.56,e:.72,piel:["#6f7248","#8e8c5c","#a39c6e"],dat:Et,corte:"largo",capas:[["C\xE1scara de madera",1,"#7c7a4c"],["Fibras rojas",.88,"#b5583a"],["Pulpa seca y \xE1cida",.8,["#f3e9cf","#fbf5e3"]]],semillas:{en:[-3,-2,-1,0,1,2].flatMap(n=>[-1,0,1].map(e=>[e*.1+n%2*.04,n*.105+.05+e*.02])),a:.032,b:.042,col:"#4a2c1c"},colgante:.4},nenufar:{tipo:"Baya acu\xE1tica",talla:.03,w:.96,e:.8,piel:["#5f7a3a","#7f9450","#9a8a4a"],dat:Et,corte:"ancho",gajos:11,capas:[["Pared esponjosa",1,"#8a9a5c"],["C\xE1maras con semillas",.84,["#dfe0b4","#f0ecc9"]]],pared:"#b9bd84",centro:.12,semillas:{n:60,r:[.25,.92],a:.018,b:.024,col:"#6d7a3c"}},saguaro:{tipo:"Baya",talla:.06,w:.62,e:.66,piel:["#7d8a45","#a8604a","#b8443f"],dat:Et,corte:"largo",capas:[["C\xE1scara",1,"#a34a42"],["Mesocarpo",.92,"#e58a86"],["Pulpa roja y dulce",.8,["#c3172c","#dc3040"]]],semillas:{n:90,r:[0,.68],a:.011,b:.013,col:"#17120f"}},biznaga:{tipo:"Baya seca",talla:.03,w:.56,e:.55,piel:["#efe6c9","#d9c893","#b8a35e"],dat:Et,corte:"largo",capas:[["Pared con lana",1,"#e6dab2"],["Cavidad seca",.84,["#f3ecd2","#e3d5a6"]]],semillas:{n:60,r:[0,.72],a:.02,b:.024,col:"#1f1712"}},alcatraz:{tipo:"Baya",talla:.01,w:.94,e:.86,piel:["#7a9a3c","#d9a52f","#ee8a1e"],dat:Tn,corte:"largo",capas:[["Exocarpo",1,"#e59222"],["Mesocarpo",.93,["#f3b84c","#f7cd78"]]],semillas:{en:[[-.14,-.05],[.13,-.08],[0,.12]],a:.07,b:.09,col:"#a8905a"}},papa:{tipo:"Baya (venenosa)",talla:.02,w:1,e:.95,piel:["#3f6a28","#6d8f3c","#8aa64a"],dat:Tn,corte:"ancho",gajos:2,capas:[["Exocarpo",1,"#5c8234"],["Mesocarpo",.95,["#a9c06a","#c4d487"]],["L\xF3culos con semillas",.72,["#c3cf7a","#dbe2a4"]]],pared:"#b7ca78",centro:.1,semillas:{n:34,r:[.2,.62],a:.03,b:.034,col:"#efe6b8"}},rosa:{tipo:"Escaramujo",talla:.018,w:.82,e:.66,piel:["#b3230f","#d9401a","#e55a22"],dat:Tn,corte:"largo",capas:[["Recept\xE1culo carnoso",1,"#d2401c"],["Pulpa con vitamina C",.94,["#ec7a34","#f29a4e"]],["Cavidad",.66,"#f4d9a8"]],semillas:{en:[[-.1,-.12],[.02,-.16],[.12,-.08],[-.08,.02],[.05,.02],[.13,.08],[-.02,.14],[-.12,.12]],a:.038,b:.06,col:"#c9a468"},caliz:5,corona:!1},ginkgo:{tipo:"Semilla desnuda (no es fruto)",talla:.026,w:.88,e:.94,piel:["#c98f2c","#e3b352","#ecc878"],dat:Et,corte:"largo",capas:[["Sarcotesta: la capa que huele",1,"#dda63f"],["Pulpa de la cubierta",.96,["#ebbf62","#f3d48a"]],["Esclerotesta: c\xE1scara dura",{x:0,y:-.02,a:.235,b:.31},"#f3ecd6"],["Reserva de alimento",{x:0,y:-.02,a:.195,b:.265},["#b9c95e","#d8dc8a"]]],colgante:.5},girasol:{tipo:"Aquenio",talla:.012,w:.56,e:.62,hombro:.42,chata:.55,piel:(n,e)=>Qt("#1f1c1c","#efe8d8",te(kt(A(n*me*4.5)),9)),dat:Et,corte:"largo",capas:[["Pericarpio: la c\xE1scara",1,"#4a4038"],["Semilla: la pepita",.8,["#e9dcc0","#f6eeda"]]],rabo:0},lobelia:Qn(2,.009,["#7d8a4a","#a3a566","#b09a66"],"#8a5a34",{w:.8,e:.7,fino:1}),ocotillo:Qn(3,.018,["#8a7a4a","#a8905a","#b8a070"],"#e9dcc0",{w:.46,e:.7,semillas:{n:9,r:[.3,.55],a:.055,b:.075,col:"#e6d6b2"}}),sabila:Qn(3,.022,["#7f8f4a","#a5a566","#b09a62"],"#3a3028",{w:.44,e:.6}),cazahuate:Qn(4,.02,["#8a7048","#a88a5a","#b89a6a"],"#3a2a1e",{w:.72,e:.7,semillas:{n:4,r:[.45,.45],a:.11,b:.13,col:"#3a2a1e"}}),camelia:Qn(3,.035,["#7d7a3a","#a08a48","#a8704a"],"#4a2f20",{w:.96,e:.86,pocas:3}),tigridia:Qn(3,.045,["#6f8a45","#98a65a","#b0a068"],"#8a4a2c",{w:.34,e:.55}),vainilla:{...Qn(3,.18,["#5f7a34","#86a04a","#a5a85a"],"#17110d",{w:.13,e:.24,hondo:.1,fino:1}),colgante:.12},madrono:{tipo:"Baya",talla:.01,w:1,e:.96,n:26,hondo:.05,piel:["#a8121a","#d3271c","#e2502a"],dat:Et,corte:"ancho",gajos:5,capas:[["Piel rugosa",1,"#c9241c"],["Pulpa con semillas",.92,["#ecb04a","#f3cf7a"]]],pared:"#e9a03c",centro:.14,semillas:{n:26,r:[.26,.62],a:.036,b:.05,col:"#7a5230"}},cafe:{tipo:"Drupa con dos semillas",talla:.015,w:.84,e:.86,hunde:.05,punta:.05,piel:["#8d0f14","#c41c1c","#d8382a"],dat:Tn,corte:"largo",capas:[["C\xE1scara",1,"#b3181a"],["Pulpa dulce",.93,["#d9584a","#eb9a78"]],["Pergamino",{x:0,y:0,a:.32,b:.37},["#e3cf98","#efe2b8"]]],semillas:{en:[[-.145,0],[.145,0]],gira:0,a:.135,b:.31,col:"#aeb088"}},tejocote:{tipo:"Pomo",talla:.025,w:1.02,e:.84,hunde:.08,punta:.07,piel:(n,e)=>Qt("#d98a1c","#f2b63a",we(.5+.5*A(n*me*2+e*4))),dat:[Q.piel,.05,.45,.9],corte:"largo",capas:[["Piel",1,"#e09a28"],["Pulpa harinosa",.95,["#f6d98a","#f9e8b4"]],["Coraz\xF3n",.42,"#efcf84"]],semillas:{en:[[-.13,-.03],[.13,-.05],[0,.07]],a:.075,b:.12,col:"#7a4a28"},caliz:5},bambu:{tipo:"Cari\xF3pside",talla:.022,w:.17,e:.62,piel:["#7a5a34","#a8824e","#c4a068"],dat:Et,corte:"largo",capas:[["Pared pegada a la semilla",1,"#8a6438"],["Reserva de almid\xF3n",.84,["#efe4c6","#f8f1dc"]]],rabo:0},amaranto:{tipo:"Pixidio: se abre como una tapa",talla:.002,w:.86,e:.72,punta:-.1,piel:["#a03a62","#c9708a","#dba48a"],dat:Et,corte:"largo",capas:[["Pared delgada",1,"#b85a78"],["Hueco",.93,"#a8707a"],["Una sola semilla",{x:0,y:-.08,a:.3,b:.27},["#efe3c0","#faf4e0"]]]},ceiba:{especial:"algodon",tipo:"C\xE1psula con kapok",talla:.14,valvas:5,piel:["#5c4430","#8a6a48","#a5845a"],dentro:"#d9c49a",grano:"#2a1f18"},sauce:{especial:"algodon",tipo:"C\xE1psula con pelusa",talla:.007,valvas:2,piel:["#6f7f42","#93a05a","#a89a60"],dentro:"#d5cf9a",grano:"#5a5a34"},jacaranda:{especial:"castanuela",tipo:"C\xE1psula plana",talla:.06},magnolia:{especial:"foliculos",tipo:"Polifol\xEDculo",talla:.09},mangle:{especial:"propagulo",tipo:"Prop\xE1gulo: una planta lista para sembrarse",talla:.28},bugambilia:{especial:"bractea",tipo:"Aquenio con br\xE1ctea",talla:.035},abedul:{especial:"alitas",tipo:"S\xE1mara",talla:.003},mirasol:{especial:"aguja",tipo:"Aquenio",talla:.012,col:["#2a211c","#5a4638"],pincel:0,w:.07},tule:{especial:"aguja",tipo:"Fruto con pelos",talla:.008,col:["#7a5a34","#a8824e"],pincel:"#efe9d6",w:.04,n1:"Fruto diminuto, con una semilla",n2:"Pelos: se lo lleva el viento"},plumeria:{especial:"vaina",tipo:"Dos fol\xEDculos con semillas aladas",talla:.25,w:.09,n:14,ce\u00F1ida:0,col:["#4a3524","#7a5a3c"],grano:["#b08a5a","#cda87a"],curva:.06,lena:!0},liquidambar:{especial:"globo",tipo:"Bola de c\xE1psulas",talla:.03,w:.94,alto:.94,n:46,forma:[.1,.085,.07],col:["#3f2c1c","#6f5234","#8d6d46"],punta:.16,n1:"Cada c\xE1psula acaba en dos picos",n2:"Por estos huecos salen las semillas"},cempasuchil:{especial:"aguja",tipo:"Aquenio",talla:.012,col:["#141212","#2c2624"],pincel:"#e9d9a4",w:.055},dalia:{especial:"aguja",tipo:"Aquenio",talla:.009,col:["#3a3028","#6b5a46"],pincel:0,w:.13},lavanda:{especial:"nuculas",tipo:"Cuatro n\xFAculas",talla:.003},zanahoria:{especial:"ganchos",tipo:"Esquizocarpo",talla:.003},soros:{especial:"soros",tipo:"Esporas (no es fruto)",talla:.03},osmunda:{especial:"racimo",tipo:"Esporas (no es fruto)",talla:.12},cola:{especial:"globo",tipo:"Estr\xF3bilo con esporas",talla:.02,w:.42,alto:1,n:96,forma:[.058,.052,.02],col:["#4a3a2c","#8d7a52","#b5a06a"],pie:"#7f9a5a",n1:"Escamas en forma de hex\xE1gono",n2:"Debajo guardan las esporas"},ahuehuete:{especial:"globo",tipo:"Cono (no es fruto)",talla:.022,w:.94,alto:.96,n:28,forma:[.19,.16,.05],col:["#5f7a5c","#8a9a78","#a8ab86"],punta:.04,n1:"Escama",n2:"Al madurar se deshace"},secuoya:{especial:"globo",tipo:"Cono (no es fruto)",talla:.06,w:.76,alto:1,n:40,forma:[.17,.1,.055],col:["#4a3a24","#7d6238","#94804a"],arruga:!0,n1:"Escama cerrada",n2:"Adentro: unas 200 semillas"},oyamel:{especial:"globo",tipo:"Cono (no es fruto)",talla:.13,w:.36,alto:1,n:210,forma:[.045,.02,.022],col:["#352a4c","#5a4a72","#7a6a86"],punta:.03,de:"#c9b27a",n1:"Escama con dos semillas",n2:"Br\xE1ctea que asoma"},araucaria:{especial:"globo",tipo:"Cono (no es fruto)",talla:.17,w:.98,alto:.98,n:230,forma:[.068,.056,.03],col:["#4f5a2c","#7f8440","#a39a55"],punta:.08,n1:"Escama: un pi\xF1\xF3n en cada una",n2:"P\xFAa"},cicada:{especial:"globo",tipo:"Cono de semillas (no es fruto)",talla:.28,w:.72,alto:1,n:96,forma:[.096,.076,.04],col:["#a89468","#d3c194","#e8dcb8"],punta:.02,lana:!0,n1:"Escama lanuda",n2:"Debajo hay dos semillas grandes"}},O_=(n,e)=>[n.x+n.a*A(e*me),n.y+n.b*O(e*me)],hm=(n,e)=>Array.isArray(n)?Ie(n,e):Qt(n,n,0);function kf(n,e,t,i,a,o,r,s=0,l=1){n.con(de(e,[A(s),O(s),0],0,[t,i,a]),()=>n.esfera(1,l<.6?5:8,{col:Qt(o,"#ffffff",r()*.12),dat:[Q.piel,.1,.7,r()]}))}function pm(n,e,t,{corte:i=!1,fino:a=1,rabo:o=!0}={}){let r=typeof e=="string"?F_[e]:e,s=[];if(r.especial)return B_[r.especial](n,r,t,i,a,s),s;let l=U_(r),c=ze((r.n?Le(18,r.n*5):22)*a),u=ze(16*a),d=r.chata||1,f=r.corte==="ancho",h=typeof r.piel=="function"?r.piel:(p,v)=>Ie(r.piel,we(v*.75+.14*A(p*me*3)+.1));if(n.parche(i&&!f?c>>1:c,i&&f?u>>1:u,(p,v)=>{let g=i&&!f?fe+p*fe:p*me,[m,x]=l(i&&f?v*.5:v,g);return[O(g)*m,x,A(g)*m*d]},{cierra:!(i&&!f),voltea:!0,col:h,dat:r.dat||Tn,uv:(p,v)=>[p,v]}),i){let p=r.capas.length,v=f?r.gajos?r.gajos*14:64:56,g=(y,M)=>{let S=r.capas[y][1];if(typeof S=="object")return O_(S,M);if(f){let D=M*me,N=l(.5,D)[0]*S;return[O(D)*N,A(D)*N]}let w=M<.5,[b,T]=l(w?1-M*2:M*2-1,w?0:fe);return[(w?b:-b)*S,T*(1-(1-S)*.75)]},m=([y,M],S=0)=>f?[y,S,-M]:[y,M,S+5e-4];for(let y=0;y<p;y++){let[M,S,w]=r.capas[y],b=r.gajos&&y===p-1,T=typeof S=="object"&&S.sale,D=_=>y<p-1?g(y+1,_):typeof S=="object"?[S.x,S.y]:[0,0];T?n.con(de(m([S.x,S.y]),[0,1,0],0,[S.a,S.b,T]),()=>n.esfera(1,18,{col:(_,C)=>Qt(w,"#b98a5c",.25+.2*A(_*25+C*9)),dat:Tn})):n.parche(v,b?14:4,(_,C)=>{let R=g(y,_),I=D(_);return m([k(R[0],I[0],C),k(R[1],I[1],C)],b?-.012*A(fe*we(C*1.3)):0)},{cierra:!0,voltea:!0,dat:Nr,uv:(_,C)=>[_*6,C],col:b?(_,C)=>{let R=kt(_*r.gajos%1-.5)*2,I=Nt(1-(r.ancha??.09)/Le(.25,1-C),1,R)+Nt(1-r.centro,1-r.centro*.6,C);return Qt(hm(w,we(.5+.5*A(_*r.gajos*44+C*3))),r.pared,we(I))}:(_,C)=>hm(w,we(C*.8+.2*A(_*60)*A(C*5)))});let N=[.12,.2,.3,.38,.46][y]??.4,[E,P]=[g(y,N),y<p-1||typeof S=="object"?D(N):g(y,N).map(_=>_*.6)];s.push({n:M,p:m([(E[0]+P[0])/2,(E[1]+P[1])/2],T||0)})}let x=r.semillas;if(x){let y=(M,S,w)=>kf(n,m([M,S],.006),x.a,f?x.sale||x.a*.6:x.b,f?x.b:x.sale||x.a*.6,x.col,t,f?0:w,a);if(x.en)x.en.forEach(([M,S])=>y(M,S,M*(x.gira??3)));else if(x.gajo)for(let M=0;M<r.gajos;M++)for(let S=0;S<x.gajo*2;S++){let w=(M+.5+(S%2?.16:-.16))/r.gajos*me,b=l(.5,0)[0]*k(x.r[0],x.r[1],mt(S/2)/Le(1,x.gajo-1));y(O(w)*b,A(w)*b,w)}else for(let M=0;M<x.n;M++){let S=M*We,w=k(x.r[0],x.r[1],Tt((M+.5)/x.n)),b=l(.5,0)[0]*w;y(O(S)*b,A(S)*b*(f?1:1.35),S)}s.push({n:"Semillas",p:m(x.en?x.en[1]:[l(.5,0)[0]*k(x.r?.[0]??.4,x.r?.[1]??.4,.75)*O(3.7),l(.5,0)[0]*k(x.r?.[0]??.4,x.r?.[1]??.4,.75)*A(3.7)],.02)})}if(r.placenta){n.con(de([0,.2,.004],[0,1,0],0,[.075,.2,.03]),()=>n.esfera(1,10,{col:"#eef0cf",dat:Nr}));for(let y=0;y<26;y++)kf(n,[(t()-.5)*.17,.2+(t()-.62)*.46,.026],.013,.013,.007,"#f4dd9a",t,0,.5);s.push({n:"Placenta (lo que m\xE1s pica)",p:[.02,.27,.03]},{n:"Semillas",p:[-.05,.02,.03]})}}else{let[,p]=l(.999,0);if(r.caliz)for(let v=0;v<r.caliz;v++){let g=v/r.caliz*me;n.con(de([0,p+.02,0],[O(g),.12,A(g)],0,1),()=>ht(n,{largo:r.w*.36,ancho:.32,beta:[.6,1.3],cae:-.5,col:["#4c6b2c","#7a9a48"],pasos:4,cara:2},t))}if(r.ahuates&&a>.65)for(let v=0;v<60*a;v++){let g=.1+.8*t(),m=t()*me,[x,y]=l(g,m);n.con(de([O(m)*x,y,A(m)*x],[O(m),.1,A(m)],0,.014),()=>n.esfera(1,5,{col:"#d9c48c",dat:Et}))}if(r.corona&&n.con(de([0,.47,0],[0,1,0]),()=>n.torno(18,3,(v,g)=>[.36*A(v*fe*.5)*(.86+.14*O(g*9)),.07-.04*v],{col:"#9b8f62",dat:Et})),o&&r.rabo!==0){let v=r.rabo||.022,g=r.colgante||.18;n.tubo([[0,p-.02,0,v*1.25],[.01,p+g*.5,0,v],[.02,p+g,0,v*1.1]],6,{col:"#6f7a40",dat:Lt})}}return s}var Ro=(n,e,t,i,a=Et,o=[0,1,0],r=8)=>n.con(de(e,o,0,t),()=>n.esfera(1,r,{col:i,dat:a})),B_={globo(n,e,t,i,a,o){let r=ze(e.n*(a<.6?.6:1)),s=e.alto/2,[l,c,u]=e.forma.map(d=>d*Tt(e.n/r));Ro(n,[0,0,0],[e.w*.44,s*.92,e.w*.44],e.col[0],Et,[0,1,0],16);for(let d=0;d<r;d++){let f=(d+.5)/r,h=1-2*f,p=te(1-h*h,.42),v=d*We,g=k(.62,1.05,p),m=[O(v)*p*e.w*.47,h*s,A(v)*p*e.w*.47],x=[O(v)*p,h*.8,A(v)*p],y=Qt(Ie(e.col,we(.25+.5*t()+.3*f)),"#000000",.04);n.con(de(m,x,0,1),()=>{if(n.con(de([0,0,0],[0,1,0],0,[l*g,u*g*1.3,c*g*1.25]),()=>n.esfera(1,a<.6?6:9,{col:(M,S)=>Qt(y,e.col[2],we(S*.8-.1+(e.arruga?.25*A(M*60):0))),dat:Lt})),e.punta&&n.tubo([[0,u*g,0,.012*g],[.01,u*g+e.punta*g,-e.punta*.4*g,.002]],4,{col:e.de||e.col[1],dat:Lt}),e.lana&&a>.6)for(let M=0;M<5;M++)n.tubo([[0,u,0,.002],[(t()-.5)*.09,u+.045,(t()-.5)*.09,8e-4]],3,{col:"#f4ecd2",dat:Et})})}if(n.tubo([[0,e.pie?-.9:-.48,0,e.pie?.05:.035],[0,e.pie?-.5:-.66,0,e.pie?.045:.04]],8,{col:e.pie||"#6b5538",dat:Lt}),e.pie)for(let d=0;d<12;d++){let f=d/12*me;n.con(de([O(f)*.05,-.82,A(f)*.05],[O(f)*.25,1,A(f)*.25],0,1),()=>ht(n,{largo:.19,ancho:.2,beta:[.4,1],cae:-.1,pasos:4,cara:2,clase:Q.seco,col:["#8a9a5a","#3a3024"]},t))}o.push({n:e.n1,p:[e.w*.36,.12,e.w*.36]},{n:e.n2,p:[-e.w*.44,-.14,e.w*.24]})},algodon(n,e,t,i,a,o){for(let u=0;u<e.valvas;u++){let d=u/e.valvas*me+.4,f=1.9/e.valvas;n.parche(8,14,(h,p)=>{let v=(h-.5)*f*fe*.94,g=.2*te(A(fe*k(.1,.97,p)),.6),m=.16*p*p+.02,x=g*O(v*.5)+m;return[O(d)*x-A(d)*A(v*.5)*g,-.46+p*.92,A(d)*x+O(d)*A(v*.5)*g]},{voltea:!0,col:(h,p)=>Ie(e.piel,we(.2+p*.6+.2*A(h*30))),dat:Lt}),n.parche(8,14,(h,p)=>{let v=(h-.5)*f*fe*.9,g=.185*te(A(fe*k(.1,.97,p)),.6),m=.16*p*p+.012,x=g*O(v*.5)+m;return[O(d)*x-A(d)*A(v*.5)*g,-.455+p*.905,A(d)*x+O(d)*A(v*.5)*g]},{col:e.dentro,dat:Lt})}let r=80,s=[],l=e.valvas===2?4:e.valvas,c=(u,d,f,h=1)=>{let p=u/l*me+.4,v=d*me,g=k(.03,.985,f),m=.15*te(A(fe*te(g,.8)),.55)*h*(1+.1*A(v*3+u*2+f*5)+.05*A(v*7-f*6+u)+.03*A(v*23+f*4)),x=.075+.1*f*f;return[O(p)*x+O(v)*m,-.4+g*.9+.04*A(u*3),A(p)*x+A(v)*m]};for(let u=0;u<l;u++)n.parche(a<.6?10:64,a<.6?7:20,(d,f)=>c(u,d,f),{cierra:!0,voltea:!0,col:(d,f)=>Ie(["#d8cdb2","#efe8d6","#fffcf2"],we(.42+.16*A(d*97+f*6+u)+.14*A(d*41-f*4)+.3*f)),dat:[Q.piel,.2,0,.5]});for(let u=0;u<r;u++)s.push(c(u%l,t(),.14+.8*(u/r),.96));if(a>.6)for(let u=0;u<2600;u++){let d=mt(t()*l),f=t(),h=te(t(),.7),p=c(d,f,h,.98),v=c(d,f,h,1.5),g=k(.3,1.2,t()),m=[(v[0]-p[0])*g,.05+.09*t(),(v[2]-p[2])*g],x=(t()-.5)*.07;n.tubo([[...p,.0026],[p[0]+m[0]*.6+x,p[1]+m[1]*.4,p[2]+m[2]*.6-x,.0021],[p[0]+m[0],p[1]+m[1]*1.3,p[2]+m[2],7e-4]],3,{col:Ie(["#e9dfc8","#fffdf4"],t()),dat:[Q.seco,.6,.05,t()]})}for(let u=2;u<r;u+=5){let d=s[u];Ro(n,[d[0]*1.1,d[1],d[2]*1.1],[.022,.026,.02],e.grano,Tn)}n.tubo([[0,-.44,0,.03],[0,-.64,0,.024]],6,{col:e.piel[1],dat:Lt}),o.push({n:"Valva: la c\xE1psula se abre",p:[.24,-.2,.1]},{n:"Pelusa para volar",p:[-.05,.36,.2]},{n:"Semilla",p:(s.filter((u,d)=>d%5===2).sort((u,d)=>d[2]-u[2])[0]||s[0]).map((u,d)=>d===1?u:u*1.1)})},castanuela(n,e,t,i,a,o){let r=(s,l,c,u)=>n.con(de([s,0,l],[0,1,0],c,1),()=>{for(let d of[-1,1])n.parche(44,6,(f,h)=>{let p=f*me,v=.42*h*(1+.035*A(p*2+1)+.05*h*A(p*7)*.3),g=.075*Tt(Le(0,1-h*h));return[O(p)*v,A(p)*v,d*(d>0&&u?g*.35:g)+.03*h*h*A(p*3)]},{cierra:!0,voltea:d<0,col:(f,h)=>Ie(d>0&&u?["#e6d3a4","#d5bb84","#8a6238"]:["#6d4526","#8f6238","#5a3a22"],we(h+.1*A(f*40))),dat:Lt})});r(-.47,0,.35,!1),r(.47,-.02,-.25,!0),n.tubo([[-.47,.4,0,.02],[-.47,.62,0,.018]],6,{col:"#6b4a2c",dat:Lt});for(let s=0;s<7;s++){let l=s*We,c=.24*Tt((s+.4)/7),u=[.46+O(l)*c,A(l)*c,.05+s*.006];n.con(de(u,[O(l*3),A(l*3),.1],0,1),()=>{n.parche(18,3,(d,f)=>{let h=d*me;return[O(h)*.09*f,A(h)*.062*f,.004*A(h*5)*f]},{cierra:!0,voltea:!0,col:"#f2ead2",dat:[Q.petalo,.95,.5,t()]}),Ro(n,[0,0,.003],[.026,.022,.006],"#6a4a2a")})}o.push({n:"Dos tapas de madera",p:[-.59,.1,.06]},{n:"Semilla con ala transparente",p:[.46,.02,.09]})},foliculos(n,e,t,i,a,o){let r=ze(a<.6?34:58);Ro(n,[0,-.04,0],[.19,.4,.19],"#8a6a48",Lt,[0,1,0],14);for(let s=0;s<r;s++){let l=(s+.5)/r,c=1-2*l,u=te(1-c*c,.45),d=s*We,f=[O(d)*u*.2,c*.4-.04,A(d)*u*.2],h=[O(d),.35,A(d)];if(n.con(de(f,h,0,1),()=>{n.con(de([0,0,0],[0,1,0],0,[.052,.085,.05]),()=>n.esfera(1,8,{col:Ie(["#7a5a3c","#a88560","#b9a07a"],t()),dat:Et})),n.tubo([[0,.07,0,.012],[.005,.12,-.02,.002]],4,{col:"#5a4028",dat:Lt})}),s%3===1){let p=[f[0]+h[0]*.13,f[1]-0-.07*t(),f[2]+h[2]*.13];Ro(n,p,[.034,.042,.03],Ie(["#a80f12","#d8261c","#e8442a"],t()),Tn,[h[0],-.6,h[2]]),n.tubo([[f[0]+h[0]*.05,f[1]+.02,f[2]+h[2]*.05,.002],[p[0],p[1]+.03,p[2],.002]],3,{col:"#f3efe0",dat:Et})}}n.tubo([[0,-.42,0,.045],[.02,-.64,0,.04]],8,{col:"#7d6a48",dat:Lt}),o.push({n:"Fol\xEDculo: se abre como bolsita",p:[.2,.12,.14]},{n:"Semilla roja que cuelga de un hilo",p:[-.27,-.03,.16]})},propagulo(n,e,t,i,a,o){n.torno(18,9,r=>[.075*te(A(fe*k(.08,.96,r)),.7)*k(1.15,.7,r),.24+r*.22],{col:(r,s)=>Ie(["#8a6238","#7a5230","#6b7a3a"],s),dat:Et});for(let r=0;r<4;r++){let s=r/4*me;n.con(de([0,.44,0],[O(s)*1.1,.5,A(s)*1.1],0,1),()=>ht(n,{largo:.13,ancho:.4,beta:[.6,1],cae:-.3,pasos:5,cara:3,col:["#b9b56a","#d9cf8a"]},t))}n.tubo([[0,.26,0,.02],[.004,.1,0,.03],[.012,-.15,0,.037],[.012,-.38,0,.033],[0,-.5,0,.012],[-.004,-.53,0,.002]],14,{col:(r,s)=>Ie(["#7f9a45","#6b8a3a","#5f7a34","#7a5a34"],te(s,1.4)),dat:[Q.piel,.1,.5,.9]}),n.tubo([[0,.45,0,.012],[0,.6,0,.012]],6,{col:"#7a8a4a",dat:Lt}),o.push({n:"Fruto",p:[.06,.34,.03]},{n:"Ra\xEDz que ya naci\xF3 en el \xE1rbol",p:[-.02,-.12,.03]},{n:"Punta: se clava en el lodo",p:[0,-.5,.01]})},bractea(n,e,t,i,a,o){n.con(de([0,-.46,0],[0,1,.12],0,1),()=>ht(n,{largo:.98,ancho:.78,beta:[.62,.95],cae:.18,copa:.18,onda:.05,clase:Q.petalo,trans:.95,brillo:.15,varia:0,pasos:18,cara:8,pinta:(r,s)=>Qt("#a8487a","#e39ab8",we(s*.8+.25*kt(r)))},t)),n.tubo([[0,-.46,.02,.008],[0,-.2,.05,.01],[0,-.06,.06,.018]],6,{col:"#a8607a",dat:Et}),n.tubo([[0,-.1,.06,.012],[0,-.02,.07,.034],[0,.1,.075,.03],[0,.17,.08,.014]],10,{col:(r,s)=>Ie(["#8a6a44","#a98a58","#7a5a3a"],we(.5+.5*A(r*me*5))),dat:Lt}),n.tubo([[0,-.62,-.02,.012],[0,-.44,.01,.012]],6,{col:"#7a8a4a",dat:Lt}),o.push({n:"Br\xE1ctea: hoja de color que hace de ala",p:[.24,.12,.04]},{n:"Aquenio: el fruto",p:[0,.06,.11]})},alitas(n,e,t,i,a,o){for(let r of[-1,1])n.parche(12,10,(s,l)=>{let c=k(.03,.97,l),u=.13*te(A(fe*c),.7),d=.37*te(A(fe*te(c,.86)),.5);return[r*(u+s*d),.4-c*.78+s*.1*(.62-c)*2,.012*A(s*9+l*6)*s]},{voltea:r>0,col:(s,l)=>Ie(["#cdb27c","#ecdcae","#e2cd97"],we(s+.1*A(l*46+s*3))),dat:[Q.petalo,.95,.35,.5]});n.parche(24,14,(r,s)=>{let l=r*me,c=te(A(fe*we(s)),.7);return[O(l)*c*.16,.4-s*.78,A(l)*c*.05]},{cierra:!0,col:(r,s)=>Ie(["#8a6a3c","#a8854c","#7a5a30"],s),dat:Et});for(let r of[-1,1])n.tubo([[r*.01,.38,0,.012],[r*.05,.5,.01,.008],[r*.1,.56,.02,.003]],5,{col:"#6a3f34",dat:Et});o.push({n:"Dos alas delgadas",p:[.36,.1,.02]},{n:"Semilla",p:[-.02,-.05,.06]},{n:"Restos del pistilo",p:[-.07,.52,.02]})},aguja(n,e,t,i,a,o){for(let[r,s]of[[-.12,.06],[.14,-.1]])n.con(de([r,0,0],[s,1,0],r*5,1),()=>{if(!e.pincel){n.parche(40,30,(l,c)=>{let u=l*me,d=e.w*te(A(fe*te(k(.02,.985,c),1.55)),.62)*(1+.035*O(u*14));return[O(u)*d,-.5+c*.86,A(u)*d*.42]},{cierra:!0,col:(l,c)=>Ie(["#2c231c","#54443a","#8a755e"],we(.32+.3*O(l*me*14)+.22*A(c*21+l*9))),dat:Et});for(let l of[-1,1])n.tubo([[l*e.w*.22,.34,0,.012],[l*e.w*.4,.44,0,.003]],5,{col:"#54443a",dat:Et});return}if(n.tubo([[0,-.5,0,.006],[0,-.3,0,e.w*.62],[0,0,0,e.w],[0,.22,0,e.w*.8],[0,.26,0,e.w*.5]],8,{col:(l,c)=>Ie(e.col,we(.5+.5*A(l*me*4))),dat:Lt}),e.pincel)for(let l=0;l<11;l++){let c=l*We;n.tubo([[O(c)*.02,.24,A(c)*.02,.009],[O(c)*.05,.4,A(c)*.05,.008],[O(c)*.075,.5+.06*t(),A(c)*.075,.002]],4,{col:e.pincel,dat:[Q.seco,.5,.2,t()]})}});o.push({n:e.n1||"Aquenio: fruto de una sola semilla",p:[-.12,-.05,.05]}),e.pincel&&o.push({n:e.n2||"Vilano: el pincel",p:[.1,.42,.05]})},nuculas(n,e,t,i,a,o){for(let r=0;r<4;r++){let s=r/4*me+.5;n.con(de([O(s)*.17,-.06,A(s)*.17],[O(s)*.12,1,A(s)*.12],0,[.16,.27,.15]),()=>n.esfera(1,18,{col:(l,c)=>Ie(["#4a3626","#6d5238","#8a6a48"],we(c+.15*A(l*50)*A(c*40))),dat:Tn}))}for(let r of[0,1])n.parche(110,16,(s,l)=>{let c=fe*.93+s*fe*1.14,u=k(.13,.4,te(A(fe*.5*te(l,.72)),.9))*(1+.035*O(c*13))-r*.014,d=.86+.05*O(c*5);return[O(c)*u,-.42+l*d,A(c)*u]},{voltea:!r,col:(s,l)=>Qt(Ie(["#93a088","#8d84a6","#6f5a9a"],l),"#54447a",.35*te(.5-.5*O((fe*.93+s*fe*1.14)*13),2)),dat:[Q.piel,.15,.2,.5]});n.tubo([[0,-.42,0,.05],[0,-.58,0,.045]],10,{col:"#8a9a7a",dat:Et}),o.push({n:"Cada n\xFAcula guarda una semilla",p:[.15,.05,.28]},{n:"C\xE1liz que las protege",p:[-.37,.26,-.05]})},ganchos(n,e,t,i,a,o){for(let r of[-1,1])n.con(de([r*.2,0,0],[r*.16,1,0],0,1),()=>{n.parche(28,16,(s,l)=>{let c=s*me,u=te(A(fe*we(l)),.66)*(1+.07*O(c*9));return[O(c)*u*.15,.42-l*.84,A(c)*u*.13]},{cierra:!0,col:(s,l)=>Ie(["#8a7a4a","#b5a46a","#c9bb84"],we(.5+.5*O(s*me*9))),dat:Lt});for(let s=0;s<5;s++)for(let l=0;l<9;l++){let c=s/5*me+r,u=k(.12,.88,l/8),d=te(A(fe*u),.66),f=[O(c)*d*.15,.42-u*.84,A(c)*d*.13];n.tubo([[...f,.009],[f[0]+O(c)*.09,f[1]+.012,f[2]+A(c)*.09,.005],[f[0]+O(c)*.105,f[1]+.034,f[2]+A(c)*.105,.0015]],4,{col:"#d9cb94",dat:Lt})}});o.push({n:"Dos mitades, una semilla en cada una",p:[.2,-.02,.14]},{n:"Ganchos: viajan en el pelo de los animales",p:[-.42,.12,.05]})},racimo(n,e,t,i,a,o){n.tubo([[0,-.62,0,.016],[.01,0,0,.012],[0,.5,0,.004]],6,{col:"#a8854a",dat:Lt});for(let r of[-1,1])for(let s=0;s<2;s++)n.con(de([0,-.5+s*.13,0],[r,.4,.1],0,1),()=>{for(let l=0;l<5;l++)for(let c of[-1,1])n.con(de([0,.05+l*.075,0],[c,.55,0],0,1),()=>ht(n,{largo:.15-l*.014,ancho:.42,beta:[.4,.5],cae:.1,pasos:8,cara:3,col:["#4f8a3a","#8fb95c"],trans:.85},t));n.tubo([[0,0,0,.007],[0,.42,0,.003]],5,{col:"#8a8a4a",dat:Lt})});for(let r=0;r<11;r++)for(let s of[-1,1]){let l=(r+.4)/11,c=-.2+l*.7,u=.26*te(1-l,.6)+.03,d=[s*.8,.62,(t()-.5)*.4],f=ze((a<.6?9:26)*(u/.29))+3;n.tubo([[0,c,0,.005],[d[0]*u,c+d[1]*u,d[2]*u,.002]],4,{col:"#9a7440",dat:Lt});for(let h=0;h<f;h++){let p=(h+.5)/f,v=h*We,g=.016*(1.1-p*.5);Ro(n,[d[0]*u*p+O(v)*g,c+d[1]*u*p+A(v)*g*.6,d[2]*u*p+A(v)*g],.0125,Ie(["#7a4a1e","#b0713a","#c9924e","#8a8a3a"],t()),Lt,[0,1,0],a<.6?4:6)}}o.push({n:"C\xE1psulas llenas de esporas",p:[.14,.12,.03]},{n:"Hojitas que no llevan esporas",p:[-.26,-.38,.02]})},soros(n,e,t,i,a,o){n.tubo([[0,-.62,0,.018],[0,0,.01,.014],[0,.56,0,.004]],6,{col:"#8a7a45",dat:Lt});for(let s=0;s<9;s++)for(let l of[-1,1]){let c=(s+.5)/9,u=-.5+c,d=.44*te(A(fe*k(.24,.97,c)),.7);n.con(de([0,u,0],[l,.42,0],0,1),()=>{ht(n,{largo:d,ancho:.115/d*1,beta:[.28,.6],dientes:[7,.1],cae:.05,varia:0,pasos:16,cara:4,col:["#6d8f45","#8fae5c"],trans:.8,brillo:.15},t);for(let f=0;f<7;f++)for(let h of[-1,1]){let p=(f+.7)/7.6,v=.03*te(1-p,.4);for(let g=0;g<(a<.6?2:6);g++){let m=g*We,x=g?.0085:0;Ro(n,[h*v+O(m)*x,p*d*.92+A(m)*x,.008+.004*t()],.0075,Ie(["#6a3f1c","#a5662c","#c98a44"],t()),Lt,[0,0,1],5)}}})}o.push({n:"Soro: mont\xF3n de c\xE1psulas con esporas",p:[.17,.05,.02]},{n:"P\xEDnula vista por debajo",p:[-.3,-.12,.01]},{n:"Raquis",p:[0,-.52,.02]})},bellota(n,e,t,i,a,o){let r=ze(20*a),s=c=>[.31*te(A(fe*we(c)),.62),k(-.5,.36,c)-(c<.08?(.08-c)*.9:0)];n.parche(i?r>>1:r,12,(c,u)=>{let d=i?fe+c*fe:c*me,[f,h]=s(u);return[O(d)*f,h,A(d)*f]},{cierra:!i,voltea:!0,col:(c,u)=>Ie(["#7b4c22","#b67f3d","#c99c5a"],u),dat:Tn});for(let c=0;c<7;c++)for(let u=0;u<18;u++){let d=(u+c%2*.5)/18*me,f=c/7,h=.35*O(f*fe*.46);i&&A(d)>.02||n.con(de([O(d)*h,.17+f*.27,A(d)*h],[O(d)*.6,1,A(d)*.6],0,[.075,.075,.03]),()=>n.esfera(1,5,{col:Ie(["#7d6a4c","#a8926c"],t()),dat:Lt}))}if(n.tubo([[0,.42,0,.035],[.02,.6,0,.03]],6,{col:"#6d5b3f",dat:Lt}),!i)return;let l=(c,u,d,f,h,p)=>n.parche(30,3,(v,g)=>{let m=v*me;return[A(m)*c*(1-g),k(d,f,.5)+O(m)*((f-d)/2)*(1-g),p]},{cierra:!0,voltea:!0,col:h,dat:Nr});l(.31,0,-.5,.36,"#a8743a",.001),l(.285,0,-.45,.32,"#efdcae",.003),l(.05,0,-.44,-.26,"#d9b767",.006),o.push({n:"C\xFApula",p:[.3,.3,0]},{n:"Pericarpio",p:[.296,0,0]},{n:"Cotiledones (reserva)",p:[.1,.05,.01]},{n:"Embri\xF3n",p:[0,-.35,.01]})},vaina(n,e,t,i,a,o){let r=e.n,s=e.w,l=e.curva||0,c=e.ce\u00F1ida??.16,u=ze(r*5*a)+6,d=v=>{let g=te(A(fe*we(v*.96+.02)),.32),m=.5+.5*O(me*(we((v-.06)/.88)*r-.5));return[l*A(fe*v)*2,.5-v,s*g*(1-c*(1-m)),s*.38*g*(c?.45+.55*m:1)]};n.parche(i?6:12,u,(v,g)=>{let[m,x,y,M]=d(g),S=i?fe+v*fe:v*me;return[m+O(S)*y,x,A(S)*M]},{cierra:!i,voltea:!1,col:(v,g)=>Ie(e.col,we(.5+.4*A(g*40+v*9))),dat:e.lena?Lt:Et});let f=d(0);if(n.tubo([[f[0],.49,0,.012],[f[0]+.01,.6,0,.012]],5,{col:e.col[0],dat:Lt}),!i)return;for(let v=0;v<r;v++){let[g,m]=d(.06+.88*(v+.5)/r);kf(n,[g,m,-s*.05],s*.42,.33/r*1.1,s*.3,e.grano[v%2],t)}let[h,p]=d(.06+.88*1.5/r);o.push({n:"Vaina (pericarpio)",p:[d(.3)[0]+s*.9,.2,0]},{n:"Semillas",p:[h,p,.02]},{n:"Sutura: por aqu\xED se abre",p:[d(.8)[0]-s*.85,-.3,0]})},samara(n,e,t,i,a,o){for(let r of[-1,1])n.con(de([r*.1,.3,0],[r*.72,-.7,0],0,1),()=>ht(n,{largo:.86,ancho:.32,beta:[.55,.42],cae:.12,clase:Q.paralela,trans:.9,col:["#a4894f","#d6b877"],varia:.02,pasos:9},t)),n.con(de([r*.13,.27,.005],[r*.72,-.7,0],0,[.075,.1,.05]),()=>n.esfera(1,9,{col:"#8a6a3a",dat:Et}));n.tubo([[0,.31,0,.012],[0,.55,0,.01]],5,{col:"#8d7a4d",dat:Lt}),o.push({n:"Ala: la hace girar al caer",p:[.42,-.02,.01]},{n:"Semilla",p:[-.14,.25,.05]})},mazorca(n,e,t,i,a,o){let s=ze(34*(a<.6?.6:1)),l=c=>.135*te(A(fe*we(.13+c*.8)),.5);n.torno(12,6,c=>[l(c)*.82,-.44+c*.9],{col:"#d9c58c",dat:Et});for(let c=0;c<s;c++)for(let u=0;u<14;u++){let d=(c+.5)/s,f=(u+c%2*0)/14*me+(t()-.5)*.05,h=l(1-d);n.con(de([O(f)*h,.46-d*.9,A(f)*h],[0,1,0],-f,[.034,.45/s*1.12,fe*h/14]),()=>n.esfera(1,6,{col:Ie(["#d98f12","#f2bd33","#f9d768"],t()),dat:[Q.piel,.25,.8,t()]}))}for(let c=0;c<7;c++){let u=c/7*me;n.con(de([O(u)*.06,-.47,A(u)*.06],[O(u)*.9,.8,A(u)*.9],0,1),()=>ht(n,{largo:.92,ancho:.24,beta:[.45,.9],cae:.6,clase:Q.paralela,col:["#9fae5e","#c6cc88"],trans:.7,pasos:8},t))}for(let c=0;c<26*a;c++){let u=t()*me,d=.12+.12*t();n.tubo([[0,.44,0,.0025],[O(u)*d*.4,.5+d*.6,A(u)*d*.4,.0022],[O(u)*d,.5+d*.3,A(u)*d,.0015]],3,{col:Ie(["#8a4a22","#d8a94c"],t()),dat:Lt})}o.push({n:"Cada grano es un fruto (cari\xF3pside)",p:[.14,.1,.05]},{n:"Totomoxtle (br\xE1cteas)",p:[.45,.05,.1]},{n:"Cabellos (estilos)",p:[.06,.58,.05]})},fresa(n,e,t,i,a,o){let r=u=>[.42*te(A(fe*we(u*.94+.02)),.72)*k(.5,1.12,te(u,.8)),-.5+u*.86],s=ze(20*a);n.parche(i?s>>1:s,14,(u,d)=>{let f=i?fe+u*fe:u*me,[h,p]=r(d);return[O(f)*h,p,A(f)*h]},{cierra:!i,voltea:!0,col:(u,d)=>Ie(["#a50d12","#d3201c","#e2452e"],d),dat:Tn});let l=130*a*(a<.5?.7:1),c=a<.5?3:5;for(let u=0;u<l;u++){let d=k(.06,.9,(u+.5)/l),f=u*We,[h,p]=r(d);i&&A(f)>-.05||n.con(de([O(f)*h,p,A(f)*h],[O(f)*.3,1,A(f)*.3],0,[.012,.021,.01]),()=>n.esfera(1,c,{col:"#e8c65a",dat:Et}))}for(let u=0;u<9;u++){let d=u/9*me;i&&A(d)>.3||n.con(de([0,.35,0],[O(d),.25,A(d)],0,1),()=>ht(n,{largo:.36,ancho:.36,beta:[.6,1.2],cae:-.4,col:["#4b7a2b","#7fa84a"],pasos:4,cara:2},t))}if(n.tubo([[0,.33,0,.022],[.02,.62,0,.018]],6,{col:"#7d9a4a",dat:Lt}),i){let u=(d,f,h)=>n.parche(2,16,(p,v)=>{let[g,m]=r(v);return[(p*2-1)*g*d,m*d+(d-1)*.05,h]},{voltea:!0,col:f,dat:Nr});u(1,"#cf231c",.001),u(.86,"#ee6a52",.003),u(.55,"#f9c4ae",.005),u(.25,"#fdf0e6",.007),o.push({n:"Recept\xE1culo de la flor: la parte roja",p:[.1,-.05,.02]})}o.push({n:"Aquenio: el verdadero fruto",p:[-.3,.05,i?.02:.24]},{n:"C\xE1liz",p:[.24,.42,.05]})},pina(n,e,t,i,a,o){let r=l=>.3*te(A(fe*we(l*.9+.05)),.42),s=ze(120*(a<.6?.55:1));n.parche(i?9:16,8,(l,c)=>{let u=i?fe+l*fe:l*me;return[O(u)*r(c)*.96,-.5+c*.66,A(u)*r(c)*.96]},{cierra:!i,voltea:!0,col:"#8a5a1c",dat:Et});for(let l=0;l<s;l++){let c=(l+.5)/s,u=l*We,d=r(c),f=.62/Tt(s);i&&A(u)>.02||n.con(de([O(u)*d,-.5+c*.66,A(u)*d],[O(u),.15,A(u)],0,[f,.03,f]),()=>{n.esfera(1,6,{col:Ie(["#a86a1a","#d99a2b","#8c8a35"],we(c*.8+t()*.3)),dat:Et}),n.tubo([[0,.5,0,.2],[.1,1.9,0,.03]],3,{col:"#b58a4a",dat:Lt})})}for(let l=0;l<34*a;l++){let c=l/(34*a),u=l*We;n.con(de([O(u)*.05,.14+.05*(1-c),A(u)*.05],[O(u)*k(.9,.08,c),1,A(u)*k(.9,.08,c)],0,1),()=>ht(n,{largo:k(.2,.36,c),ancho:.14,beta:[.3,1],cae:.5*(1-c),clase:Q.paralela,col:["#4c7040","#86a565"],pasos:5,cara:2,pliegue:.4},t))}i&&(n.parche(24,24,(l,c)=>[(l*2-1)*r(c)*.99,-.5+c*.66,.004],{voltea:!0,dat:Nr,col:(l,c)=>{let u=kt(l*2-1);return u<.2?Qt("#f6dc7a","#f0d064",u*5):Qt("#f7c52f","#eaa91c",.5+.5*A(c*60)*A(u*20))}}),o.push({n:"Eje: el tallo de la inflorescencia",p:[0,-.2,.01]},{n:"Pulpa: ovarios unidos",p:[.17,-.1,.01]})),o.push({n:"Cada \xABojo\xBB fue una flor",p:[-.28,-.05,i?0:.1]},{n:"Corona: hojas que pueden dar otra planta",p:[.1,.36,.05]})},platano(n,e,t,i,a,o){let r=c=>{let u=(c-.5)*1.5;return[O(u)*.72-.62,.5-c*1,0,.098*te(A(fe*we(c*.9+.05)),.4)*(c<.1?.45+c*5.5:1)]},s=i?.5:1,l=ze(16*a);if(n.parche(15,l,(c,u)=>{let[d,f,,h]=r(u*s),p=c*me,v=h*(1+.07*O(p*5));return[d+O(p)*v,f,A(p)*v]},{cierra:!0,col:(c,u)=>Qt(Ie(["#8a9a35","#f0c52e","#f6d13c","#5a4420"],i?u*.55:u),"#6b4a1c",.12*te(kt(O(c*fe*5)),9)),dat:Tn}),i){let[c,u,,d]=r(.5);for(let[f,h,p]of[[1,.86,"#f3dc7a"],[.86,.36,"#fdf3cf"],[.36,0,"#f1dfa4"]])n.parche(30,3,(v,g)=>{let m=v*me,x=d*k(f,h,g)*(1+.07*f*O(m*5));return[c+O(m)*x,u-.001,A(m)*x]},{cierra:!0,voltea:!0,col:p,dat:Nr});for(let f=0;f<12;f++){let h=mt(f/4)*(me/3)+.3+f%2*.25,p=d*(.14+.05*(f%4));n.con(de([c+O(h)*p,u-.004,A(h)*p],[0,1,0],0,.0045),()=>n.esfera(1,5,{col:"#5a3a20",dat:Et}))}o.push({n:"Exocarpo (c\xE1scara)",p:[c+d*.93,u,.02]},{n:"Pulpa",p:[c+d*.6,u,d*.3]},{n:"Semillas que no se desarrollan",p:[c,u,.02]})}},cono(n,e,t,i,a,o){let r=ze(90*a);n.torno(10,6,s=>[.2*te(A(fe*we(s*.9+.06)),.6),-.5+s*.95],{col:"#4a3222",dat:Lt});for(let s=0;s<r;s++){let l=(s+.5)/r,c=s*We,u=.22*te(A(fe*we(l*.86+.08)),.7),d=.45-l*.95;n.con(de([O(c)*u*.7,d,A(c)*u*.7],[O(c),-.35,A(c)],0,1),()=>ht(n,{largo:.2*k(.7,1,A(fe*l)),ancho:.85,beta:[.8,.35],cae:-.5,copa:.3,clase:Q.seco,trans:0,col:["#5c3d26","#a87b4e"],pasos:4,cara:3,varia:.05},t))}n.tubo([[0,.4,0,.05],[.02,.6,0,.045]],6,{col:"#5a432d",dat:Lt}),o.push({n:"Escamas con dos semillas cada una",p:[.3,0,.1]})}};var C0={fino:1},{foliolo:Rw,nervio:V_}=wf,{carta:js}=Cf,Zs=n=>(e,t,i,a)=>n(e,t,i,{...a,fino:(a?.fino??1)*C0.fino}),Gf=Zs(Ki),vi=Zs(ht),mm=Zs(Er),li=Zs(v0),ci=Zs(pm),Vt=(n=.5)=>[Q.tallo,.15,.35,n],xm={sepalos:{n:5,largo:.16,ancho:.5,beta:[.6,1.1],col:["#5b7d33","#8bab52"],abre:70,radio:.04},petalos:{n:5,largo:.44,ancho:.52,beta:[.7,.95],abre:80,radio:.05,cae:.2,pinta:Ke({base:"#f1efdc",punta:"#ffffff"})},estambres:{n:5,largo:.1,abre:14,col:"#e9ead0",antera:{largo:.09,grueso:.02,col:"#5f6d9a"}},pistilo:{largo:.16,grueso:.014,col:"#a7bf58",estigma:{talla:.018}}},Vf=new Map,Io=(n,e,t)=>{let i=n+e+JSON.stringify(t||0)+C0.fino;return Vf.has(i)||Vf.set(i,li(new _n,n==="chile"?xm:n,Gt(e*17+5),{sinPie:!0,fino:.4,...t})),Vf.get(i)},Ya=({id:n,n:e=40,talla:t=.12,desde:i=.2,junta:a=1,fondo:o=.7,cuelga:r=0,abre:s=78})=>(l,c,u)=>{let d=c.reduce((f,h)=>f+h[1],0);for(let[f,h,p]of c){let v=Le(1,ze(e*h/d));for(let g=0;g<v;g++){let m=k(i,1,te((g+u())/v,1/a)),x=f(we(m)),y=p+(u()-.5)*2*s*Ze,M=t*k(.8,1.15,u()),S=[A(y),O(y)-r,(u()-.2)*o*2];l.pega(Io(n,g%3),de([x[0]+S[0]*M*.35,x[1]+S[1]*M*.35,x[2]+(u()-.3)*.08],S,u()*me,M),k(.8,1.1,u()))}}},bm=({id:n,n:e=5,flores:t=16,largo:i=.4,talla:a=.1,forma:o=l=>A(fe*(.2+.75*l)),ancho:r=.12,col:s="#8d7a5c"})=>(l,c,u)=>{for(let d=0;d<e;d++){let[f,,h]=c[d%c.length],p=f(.98-.3*mt(d/c.length)),v=h+(u()-.5)*.5,g=i*k(.8,1.15,u());l.tubo([[...p,.005],[p[0]+A(v)*g,p[1]+O(v)*g,p[2]+.04,.002]],4,{col:s,dat:Vt()});for(let m=0;m<t;m++){let x=(m+.5)/t,y=m*We,M=r*o(x),S=[p[0]+A(v)*g*x+O(y)*M,p[1]+O(v)*g*x+(u()-.5)*.02,p[2]+A(y)*M*.8+.03];l.pega(Io(n,m%3),de(S,[O(y),.1+(u()-.5)*.7,A(y)*.8+.25],u()*me,a*k(.8,1.1,u())),k(.82,1.08,u()))}}},_m=(n,e)=>{let t=n.tallos[0].p,i=Le(1,t.findIndex(s=>s[1]>=e)),a=t[i-1],o=t[i],r=we((e-a[1])/(o[1]-a[1]||1));return[0,1,2,3].map(s=>k(a[s],o[s],r))},xi=({id:n,n:e=60,talla:t,racimo:i=1,baja:a=1.4,fuera:o=.55})=>(r,s,l,c)=>{let u=c.brotes.filter(p=>p.p[1]>.6&&p.fin),d=[0,1,2].map(p=>u.reduce((v,g)=>v+g.p[p],0)/Le(1,u.length)),f=new _n;ci(f,n,s,{fino:[.55,.36,.28][l],rabo:!l});let h=[e,e,e*.6][l];for(let p=0;p<h&&u.length;p++){let v=u[mt(s()*u.length)];for(let g=0;g<i;g++){let m=xe(v.p,nt([v.p[0]-d[0],(v.p[1]-d[1])*.4,v.p[2]-d[2]]),o*(.6+.6*s())),x=[m[0]+(s()-.5)*2.4*t*(i-1),m[1]-t*a-s()*.1,m[2]+(s()-.5)*2.4*t*(i-1)];r.brota("fruto",s(),xe(x,[0,1,0],t*.6),()=>r.pega(f,de(x,[(s()-.5)*.3,1,(s()-.5)*.3],s()*me,t*k(.85,1.1,s())),k(.9,1.06,s())))}}},qs=(n,e={})=>(t,i,a,o)=>{if(a)return;let r=[0,1].map(s=>li(new _n,n,Gt(s*31+3),{fino:e.fino??.7,sinPie:e.sinPie??!0}));o.flores.forEach((s,l)=>t.brota("flor",s.az,s.p,()=>t.pega(r[l%2],de(s.p,s.n,s.az*me,s.t*(e.talla??.94)))))},G_=(n,e,t)=>{let o=(r,s)=>n.tubo([[...r,.018],[...s,.018]],t?3:5,{col:(l,c)=>Ie(["#7d6748","#a58c66","#8a7352"],we(.5+.5*A(c*23+l*9))),dat:[Q.tallo,0,.15,.5]});for(let r of[-.5,.5])o([r,0,0],[r,2.35,0]);for(let r=1;r<5;r++)o([-.5*1.12,r*.55,.02],[.5*1.12,r*.55,.02])},ym=(...n)=>(e,t,i,a)=>n.forEach(o=>o(e,t,i,a)),En=(n,e,t,i,a,o)=>t.vivo?n.brota(i,e()*.94,a,o):t[i]&&o(),an=(n,e,t,i,a={})=>({alto:n,semilla:e,rigidez:.05,detalle:2,hoja:{},florece:!0,mata:{n:5,radio:.4,alto:n,ancho:.8,abre:10,dibujos:2,cruce:1,sombra:.55,dobla:.04,desde:1,...t,dibuja:(o,r,s,l,c)=>i(o,r,{flor:l,fruto:c,i:s})},cuerpo:(o,r,s,l)=>{if(!s)for(let c of l.pies)o.con(de(c.p,c.d,c.giro,c.h),()=>i(o,r,{vivo:!0}))},...a});function sn(n,e,{alto:t=1,grueso:i=.012,col:a="#6b8a3f",o=[0,0,0],d:r=[0,1,0],comba:s=.12,lados:l=6,punta:c=.55}){let u=e()*me,d=f=>xe(xe(o,nt(r),t*f),[O(u),0,A(u)],s*t*f*f);return n.tubo([0,.25,.5,.75,1].map(f=>[...d(f),i*k(1,c,f)]),l,{col:a,dat:Vt()}),d}function Oi(n,e,t,i,{n:a=10,desde:o=.08,hasta:r=.9,talla:s=.2,forma:l=()=>1,abre:c=[78,40],giro:u=We,fino:d=.7,opuestas:f=!1}){for(let h=0;h<a;h++){let p=k(o,r,a>1?h/(a-1):.5),v=t(p),g=f?mt(h/2)*(fe/2)+h%2*fe:h*u+e()*.4,m=k(c[0],c[1],p)*Ze+(e()-.5)*.25,x=s*l(p)*k(.85,1.12,e()),y=[O(g)*A(m),O(m),A(g)*A(m)];n.con(Yn(v,y,x/(i.largo||1)),()=>Gf(n,i,e,{fino:d}))}}function Yn(n,e,t){let i=nt(e),a=nt(gn(i,[0,1,1e-4])),o=gn(a,i),r=de([0,0,0]);return r.set(a[0]*t,i[0]*t,o[0]*t,n[0],a[1]*t,i[1]*t,o[1]*t,n[1],a[2]*t,i[2]*t,o[2]*t,n[2],0,0,0,1),r}var Sa=(n,e,t,i,a,o,r,s={})=>En(n,e,t,"flor",a,()=>n.con(de(a,o,e()*me,r),()=>li(n,i,e,{sinPie:!0,fino:t.vivo?.75:.5,...s}))),Xs=(n,e,t,i,a,o,r,s={})=>En(n,e,t,"fruto",xe(a,o,r*.5),()=>n.con(de(a,o,e()*me,r),()=>ci(n,i,e,{fino:t.vivo?.7:.4,...s})));function Hf(n,e,t,i,{col:a=["#46663a","#7c9a5b"],hondo:o=.2,areola:r=.09}={}){let s=t*[5,3,2][i],l=Fa(nt([0,1,0])),c=0,u=e.map((h,p)=>(p&&(c+=Tt([0,1,2].reduce((v,g)=>v+(h[g]-e[p-1][g])**2,0))),c)),d=[],f=l;e.forEach((h,p)=>{let v=e[Le(0,p-1)],g=e[at(e.length-1,p+1)],m=nt([g[0]-v[0],g[1]-v[1],g[2]-v[2]]);f=nt(xe(f,m,-(f[0]*m[0]+f[1]*m[1]+f[2]*m[2]))),d.push([f,gn(m,f)])}),n.parche(s,e.length-1,(h,p)=>{let v=ze(p*(e.length-1)),g=e[v],[m,x]=d[v],y=h*me,M=g[3]*(1-o*te(kt(O(y*t/2)),1.4));return[0,1,2].map(S=>g[S]+(m[S]*O(y)+x[S]*A(y))*M)},{cierra:!0,voltea:!0,col:(h,p)=>Ie(a,we(.25+.6*kt(A(h*me*t/2))+.15*p)),dat:[Q.espina,0,.35,.5],uv:(h,p)=>[h*t+1e-4,u[ze(p*(e.length-1))]/r]})}var gm=n=>{let[e,t,i,a]=n[n.length-1],o=n[n.length-2],r=nt([e-o[0],t-o[1],i-o[2]]);for(let s of[.35,.65,.88,1])n.push([e+r[0]*a*s,t+r[1]*a*s,i+r[2]*a*s,a*Tt(Le(4e-4,1-s*s))]);return n},H_={alto:9,semilla:201,rigidez:.001,hoja:{},raiz:"extendida",cuerpo(n,e,t){let a=[22,12,7][t],o=[];for(let l=0;l<=a;l++){let c=l/a;o.push([.1*A(c*2),c*8.6,.08*A(c*3),.27*k(.82,1,A(fe*we(c*.85+.12)))])}Hf(n,gm(o),16,t);let r=4,s=[o[o.length-1]];for(let l=0;l<r;l++){let c=l*We+e(),u=k(2.9,4.9,e()),d=k(1.6,3.6,e()),f=k(.62,.9,e()),h=[],p=[16,9,6][t],v=k(.15,.2,e());for(let g=0;g<=p;g++){let m=g/p,x=at(1,m*2.6),y=A(x*fe*.5)*f,M=(1-O(x*fe*.5))*f*.8+Le(0,m-.385)*d*1.6;h.push([O(c)*y,u+M,A(c)*y,v*k(.7,1,at(1,m*3))])}n.brota(.34+l*.12,0,[0,u,0],()=>Hf(n,gm(h),12,t)),s.push(h[h.length-1])}for(let[l,c,u]of s)for(let d=0;d<(t>1?4:9);d++){let f=d*We,h=.06+.1*Tt(d/9),p=[l+O(f)*h,c-h*.5,u+A(f)*h];n.brota("flor",e()*.9,p,()=>t?n.con(de(p,[O(f)*.6,1,A(f)*.6],0,.06),()=>n.esfera(1,5,{col:"#f4f1dc",dat:[Q.petalo,.6,.2,.5]})):n.pega(Io("saguaro",d%3),de(p,[O(f)*.6,1,A(f)*.6],f,.13))),d%2&&n.brota("fruto",e()*.9,p,()=>n.con(de(p,[O(f)*.7,1,A(f)*.7],0,.05),()=>n.esfera(1,6,{col:"#b3302f",dat:[Q.piel,.1,.5,.5]},1.5)))}}},W_={alto:2.8,semilla:203,rigidez:.003,detalle:1.6,hoja:{},cuerpo(n,e,t){let i=[14,9,6][t],a=[9,6,4][t],o=[],r=(s,l,c,u,d,f)=>{let h=nt(l),p=nt(xe(c,h,-(c[0]*h[0]+c[1]*h[1]+c[2]*h[2]))),v=gn(p,h),g=u*.36;if(n.brota(f,0,s,()=>n.parche(i,a,(x,y)=>{let M=x*me,S=te(A(fe*we(y*.985+.008)),.62)*k(.62,1.08,te(y,.7)),w=O(M)*g*S,b=A(M)*u*.062*te(Le(S,.02),.6);return[0,1,2].map(T=>s[T]+p[T]*w+h[T]*y*u+v[T]*b)},{cierra:!0,voltea:!0,col:(x,y)=>Ie(d<1?["#6d6a44","#7f8450"]:["#4f7440","#86a75c","#9abf6a"],we(d*.22+y*.35)),dat:[Q.espina,1,.4,.5],uv:(x,y)=>[.5+(O(x*me)*.5+.5)*5,y*7]})),o.push({o:s,x:p,y:h,z:v,L:u,W:g,nivel:d,nace:f}),d>3)return;let m=d===0?3:e()<.6?2:1;for(let x=0;x<m;x++){let y=m===1?(e()-.5)*.9:(x/(m-1)-.5)*1.5,M=[0,1,2].map(w=>s[w]+p[w]*A(y)*g*.92+h[w]*u*(.55+.42*O(y))),S=(e()-.5)*1.5;r(M,xe(xe(h,p,A(y)*.95),v,(e()-.5)*.7),xe(p.map(w=>w*O(S)),v,A(S)),u*k(.76,.92,e()),d+1,at(.9,f+.16))}};for(let s=0;s<3;s++){let l=s*We+e();r([O(l)*.22,-.05,A(l)*.22],[O(l)*.35,1,A(l)*.35],[A(l),0,-O(l)],.78,0,.01)}for(let s of o)if(s.nivel>1)for(let l=0;l<4;l++){let c=(l/3-.5)*1.7,u=[0,1,2].map(f=>s.o[f]+s.x[f]*A(c)*s.W*.94+s.y[f]*s.L*(.52+.47*O(c))),d=xe(s.y,s.x,A(c));e()<.3?n.brota("flor",e()*.9,u,()=>t?n.con(de(xe(u,d,.05),d,0,.045),()=>n.esfera(1,5,{col:"#f2c12c",dat:[Q.petalo,.6,.2,.5]})):n.pega(Io("cactus",l%3),de(xe(u,d,.05),d,e()*6,.1))):e()<.8&&n.brota("fruto",e()*.9,u,()=>n.con(de(xe(u,d,.035),d,0,.085),()=>ci(n,"tuna",e,{fino:t?.35:.6,rabo:!1})))}}},j_={alto:1.1,semilla:205,rigidez:0,detalle:2,hoja:{},cuerpo(n,e,t){let a=[16,9,6][t],o=[];for(let r=0;r<=a;r++){let s=r/a;o.push([0,1.02*(.5-.5*O(fe*k(.1,.985,s)))-.03,0,.44*te(A(fe*k(.1,.985,s)),.62)])}if(Hf(n,o,26,t,{col:["#3f6136","#6f9455"],hondo:.2,areola:.075}),!t)for(let r=0;r<26;r++)for(let s=1;s<15;s++){let l=(r+.5)/26*me+(s%2,0),c=k(.12,.96,s/15),u=o[ze(c*a)],d=u[3],f=[-O(l)*d,u[1],A(l)*d],h=[-O(l),.35+(c-.5),A(l)];for(let p=0;p<3;p++){let v=xe(h,[(e()-.5)*1.3,(e()-.5)*1.3,(e()-.5)*1.3]);n.tubo([[...f,.0035],[...xe(f,nt(v),.055+.03*e()),6e-4]],3,{col:Ie(["#d9b45a","#f1dfa4"],e()),dat:Vt(e())})}}n.torno(12,3,r=>[.13*A(r*fe*.5),1-.03*r],{col:"#d9cc9b",dat:[Q.polen,0,.1,.5]});for(let r=0;r<12;r++){let s=r*We,l=.05+.1*Tt(r/12),c=[O(s)*l,1-l*.2,A(s)*l];n.brota("flor",e()*.9,c,()=>t?n.con(de(c,[O(s)*.4,1,A(s)*.4],0,.035),()=>n.esfera(1,5,{col:"#f4cf35",dat:[Q.petalo,.6,.2,.5]})):n.pega(Io("cactus",r%3),de(xe(c,[0,1,0],.03),[O(s)*.4,1,A(s)*.4],s,.085)))}}},q_={alto:1.9,semilla:207,rigidez:.002,detalle:1.8,hoja:{},cuerpo(n,e,t){let a=[11,6,4][t],o=[8,6,4][t];for(let r=0;r<32;r++){let s=r/31,l=r*We,c=k(4,84,te(s,.8))*Ze,u=k(1.3,1.65,A(fe*at(1,s+.2)))*k(.92,1.06,e()),d=.25*k(.7,1.1,s),f=[O(l),A(l)],h=[-A(l),0,O(l)],p=v=>{let g=c+.2*A(fe*v)-.2*v*v,m=u*v;return[f[0]*(.09+A(g)*m),.04+.22*(1-s)+O(g)*m,f[1]*(.09+A(g)*m),g]};if(n.brota(.02+.5*(1-s)*.9,0,[0,.05,0],()=>n.parche(o,a,(v,g)=>{let[m,x,y,M]=p(g),S=v*me,w=te(we(1-g),.62)*k(.72,1.08,A(fe*at(1,g*1.5)))+.004,b=O(S)*d*w,T=(A(S)>0?.16:.5)*A(S)*d*w*.8+te(O(S),2)*d*w*.42,D=[-O(M)*f[0],A(M),-O(M)*f[1]];return[m+h[0]*b+D[0]*T,x+D[1]*T,y+h[2]*b+D[2]*T]},{cierra:!0,col:(v,g)=>g>.96?[.03,.02,.015]:Ie(["#4c6d62","#7f9f8f","#a3bba8"],we(.2+.5*g+.25*A(v*me))),dat:[Q.paralela,.1,.35,e()]})),!t)for(let v=1;v<13;v++)for(let g of[-1,1]){let m=v/14,[x,y,M,S]=p(m),w=te(1-m,.62)*k(.72,1.08,A(fe*at(1,m*1.5)))*d,b=[-O(S)*f[0],A(S),-O(S)*f[1]],T=[x+h[0]*g*w+b[0]*w*.42,y+b[1]*w*.42,M+h[2]*g*w+b[2]*w*.42];n.tubo([[...T,.006],[T[0]+h[0]*g*.02,T[1]+.006,T[2]+h[2]*g*.02,8e-4]],3,{col:"#4a2f22",dat:Vt()})}}for(let r of["flor","fruto"])n.brota(r,.05,[0,.4,0],()=>{let l=r==="fruto";n.tubo([0,.3,.6,1].map(c=>[.04*A(c*4),.3+5.4*c,0,k(.075,.02,c)*(l?1.03:1)]),t?5:9,{col:l?"#9c9565":["#7f9a5c","#a5ab6c"][t?1:0],dat:Vt()});for(let c=0;c<18;c++){let u=k(.5,.98,c/17),d=c*We,f=k(.85,.2,(u-.5)*2),h=.3+5.4*u,p=[O(d)*f,h+f*.35,A(d)*f];n.tubo([[0,h,0,.018],[p[0]*.6,h+f*.12,p[2]*.6,.014],[...p,.01]],4,{col:"#8f9c5a",dat:Vt()});for(let v=0;v<(t?3:l?7:14);v++){let g=xe(p,[(e()-.5)*.3,e()*.16,(e()-.5)*.3]);n.con(de(g,[e()-.5,1,e()-.5],0,t?[.13,.09,.13].map(m=>m*(l?.75:1)):l?[.026,.048,.026]:[.018,.055,.018]),()=>n.esfera(1,5,{col:Ie(l?["#7a7a48","#5f5238"]:["#b9b44a","#e6cf56"],e()),dat:[l?Q.piel:Q.petalo,.5,.2,e()]}))}}})}},Ys=(n,e=9)=>({tipo:"lisa",col:n,celdas:e,talla:1,liquen:.4}),un=(n,e,t,i)=>({n,desde:e,abre:t,pie:i}),{jacaranda:vm,encino:X_,pino:Y_,ahuehuete:Z_,ceiba:J_,palma:$_,secuoya:K_,araucaria:Q_,helecho:e3,helechito:t3,cola:n3,sauce:i3}=qa,{ginkgo:a3,magnolia:o3,cicada:r3,nenufar:s3}=ba,l3=(n,e,t,i)=>{let a=new _n;ci(a,"cacao",e,{fino:[.7,.42,.3][t]});for(let[o,r]of i.tallos.slice(0,7).entries())for(let s=0;s<(o?3:9);s++){let l=o?r.p[mt(k(.1,.6,e())*(r.p.length-1))]:_m(i,k(.6,2.5,(s+e())/9));if(l[1]<.5||l[3]<.02)continue;let c=(o*7+s)*We,u=[l[0]+O(c)*(l[3]+.07),l[1]-.16,l[2]+A(c)*(l[3]+.07)];if(n.brota("fruto",e()*.8,[l[0],l[1],l[2]],()=>n.pega(a,de(u,[O(c)*-.25,1,A(c)*-.25],e()*6,.24*k(.8,1.1,e())))),!t)for(let d=0;d<5;d++){let f=c+.7+d*.35,h=[l[0]+O(f)*(l[3]+.012),l[1]+.05*d-.1,l[2]+A(f)*(l[3]+.012)];n.brota("flor",e()*.8,h,()=>n.pega(Io("chile",d%3),de(h,[O(f),.1,A(f)],f,.026)))}}},c3=(n,e,t,i)=>{let a=[17,12,8][t];for(let r=0;r<a;r++){let s=r*We+e()*.4,l=k(.7,2.9,e()),c=_m(i,l),u=k(.5,1,e())*(.5+l*.72),d=[];for(let f=0;f<=8;f++){let h=f/8,p=u*A(h*fe*.5);d.push([c[0]+O(s)*p,l*(1-te(h,2.1))-.5*te(h,5),c[2]+A(s)*p,k(.05,.034,h)])}n.brota(.12+.5*e(),0,[c[0],l,c[2]],()=>n.tubo(d,[7,5,3][t],{col:(f,h)=>Ie(["#8a7460","#6d5846","#3f3a30"],h),dat:Vt(e())}))}let o=i.brotes;if(t<2)for(let r=0;r<46;r++){let s=o[mt(e()*o.length)].p,l=.24+.1*e();n.brota("fruto",e()*.9,s,()=>n.tubo([[...s,.006],[s[0],s[1]-l*.2,s[2],.011],[s[0]+.01,s[1]-l*.8,s[2],.013],[s[0]+.012,s[1]-l,s[2],.003]],5,{col:["#6f8a3c","#7d5a34"][r%2],dat:Vt()}))}},Po=n=>({tronco:{radio:.045,punta:.006,curva:.05,raiz:{sube:.6,fuera:.2,lobulos:3}},corteza:Ys(["#5a4d3c","#8d7c64","#a2937a"]),detalle:1.5,rigidez:.03,...n}),bi={ahuehuete:Z_,encino:X_,ceiba:J_,helecho:e3,araucaria:Q_,helechito:t3,cola:n3,magnolia:o3,nenufar:s3,sauce:i3,ginkgo:{...a3},cicada:{...r3},pino:{...Y_,cuerpo:(n,e,t,i)=>{if(t>1)return;let a=new _n;ci(a,"cono",e,{fino:t?.2:.4});for(let o=0;o<40;o++){let r=i.brotes[mt(e()*i.brotes.length)];n.brota(.6,0,r.p,()=>n.pega(a,de(xe(r.p,[0,-.07,0]),[(e()-.5)*.8,1,(e()-.5)*.8],e()*6,.13)))}}},secuoya:K_,palma:{...$_,cuerpo:(n,e,t,i)=>{let a=new _n,o=i.tallos[0].p.at(-1);ci(a,"coco",e,{fino:[.6,.4,.3][t],rabo:!1});for(let r=0;r<13;r++){let s=r*We,l=[o[0]+O(s)*.3,o[1]-.12-.3*e(),o[2]+A(s)*.3];n.brota("fruto",e()*.6,o,()=>n.pega(a,de(l,[O(s)*-.3,1,A(s)*-.3],s,.27)))}}},jacaranda:{...vm,florece:{dibuja:bm({id:"jacaranda",n:8,flores:19,largo:.34,talla:.1,ancho:.12})}},oyamel:{alto:32,semilla:101,tronco:{radio:.5,conicidad:.85,curva:.01,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"placas",col:["#3a332c","#7d7264","#958a7a"],celdas:8,razon:.7,talla:1.2,liquen:.4},eje:{ramas:95,verticilo:5,base:.1,junta:.94,angulo:[102,48],largo:n=>.2*te(1-n,.9)+.004,cae:.2,alza:.42,ramillas:12,ancho:.42,abre:48,desnuda:.16,fofo:.75},hoja:{tipo:"agujas",filas:!0,largo:.1,ancho:.5,n:20,abre:66,grueso:.03,col:["#1d4a34","#6d9a5e"],peciolo:0},ramita:{hojas:70,talla:.24,laterales:8,sub:1,madera:"#6b5a44",angulo:44},follaje:{carta:1.7,cada:.6,max:2300,sombra:.3,cuelga:.26,pasa:[1.05,1.1,.5]},cuerpo:(n,e,t,i)=>{for(let a of i.brotes)a.p[1]>27&&e()<.3&&n.brota("fruto",e()*.9,a.p,()=>n.con(de(xe(a.p,[0,.09,0]),[0,1,0],0,[.042,.085,.042]),()=>n.esfera(1,t?5:8,{col:"#4b3f63",dat:Vt(e())})))}},colorin:{alto:8,semilla:103,tronco:{radio:.24,punta:.02,curva:.12,raiz:{sube:.8,fuera:.4,lobulos:5}},corteza:{tipo:"fisurada",col:["#5a5040","#a59a80","#bdb498"],celdas:8,talla:1,liquen:.4},copa:{perfil:"domo",radio:4,base:.34,lobulos:10,puntos:800,finura:34,horqueta:un(3,.7,42)},hoja:{tipo:"digitada",foliolos:3,tallito:.3,abre:95,largo:.12,ancho:.85,beta:[.7,.95],peciolo:.8,col:["#2f6126","#6f9d40"],brillo:.4,trans:.85},ramita:{hojas:50,talla:.165,laterales:5,sub:1,madera:"#8a7f67",punta:.3,grueso:.018},follaje:{carta:1.25,cada:.44,madera:.06,max:1500},caduca:!0,otono:["#c9a93a","#9b7f2f"],florece:{dibuja(n,e,t){for(let[i,a,o]of e){let r=i(1),s=.3;n.tubo([[...r,.01],[r[0]+A(o*.4)*s,r[1]+s,r[2],.004]],5,{col:"#8a3a2a",dat:Vt()});for(let l=0;l<30;l++){let c=te((l+.5)/30,.8),u=l*We,d=k(.13,.05,c),f=[r[0]+A(o*.4)*s*c,r[1]+s*c,r[2]],h=[O(u)*.9,k(.25,1.2,c),A(u)*.9],p=xe(f,h,d*.5),v=xe(xe(f,h,d),[0,1,0],d*.18);n.tubo([[...f,.006],[...p,.013],[...v,.0035]],5,{col:(g,m)=>Ie(["#7d1518","#d4201c","#f0432c"],m),dat:[Q.petalo,.4,.5,t()]})}}}},cuerpo:(n,e,t,i)=>{let a=new _n;ci(a,"colorin",e,{fino:t?.3:.5});for(let o=0;o<50;o++){let r=i.brotes[mt(e()*i.brotes.length)].p;n.brota("fruto",e()*.95,r,()=>n.pega(a,de(xe(r,[0,-.1,0]),[(e()-.5)*.7,1,(e()-.5)*.7],e()*6,.17)))}}},framboyan:{alto:10,semilla:105,tronco:{radio:.34,punta:.014,curva:.08,raiz:{sube:.9,fuera:.7,lobulos:6,filo:1.8}},corteza:Ys(["#6d6353","#a59b88","#b8af9c"]),copa:{perfil:"parasol",radio:8,base:.42,lobulos:14,chato:.42,puntos:1300,finura:38,horqueta:un(4,.72,60)},hoja:{...vm.hoja,largo:.42,foliolos:11,col:["#2f6a22","#79b03e"]},ramita:{hojas:12,talla:.48,laterales:4,sub:0,madera:"#8a7f6c",angulo:58,fondo:.5},follaje:{carta:1.35,cada:.45,madera:.08,max:2100,plana:.8},caduca:!0,otono:["#c7b13a","#a88f2c"],florece:{conHoja:!0,dibuja:Ya({id:"framboyan",n:105,talla:.15,desde:.3,junta:1.5})},cuerpo:(n,e,t,i)=>{let a=new _n;ci(a,"framboyan",e,{fino:t?.22:.4});for(let o=0;o<46;o++){let r=i.brotes[mt(e()*i.brotes.length)].p;n.brota("fruto",e()*.95,r,()=>n.pega(a,de(xe(r,[0,-.28,0]),[(e()-.5)*.3,1,(e()-.5)*.3],e()*6,.5)))}}},baobab:{alto:18,semilla:107,tronco:{radio:2.3,punta:.03,curva:.012,panza:.34,raiz:{sube:.24,fuera:.2,lobulos:6,filo:.8},acanala:.075},corteza:{tipo:"lisa",col:["#6f6156","#a3948a","#bbada2"],talla:2.6,liquen:.1},copa:{perfil:"abanico",radio:8.6,base:.58,lobulos:13,chato:.55,puntos:620,finura:30,reparto:1.75,horqueta:un(6,.92,66)},hoja:{tipo:"digitada",largo:.16,ancho:.36,foliolos:5,beta:[1,1.1],peciolo:.9,col:["#3a6a26","#7da343"],brillo:.4,trans:.85},ramita:{hojas:62,talla:.15,laterales:6,madera:"#8a7c70",punta:.35,grueso:.016},follaje:{carta:1.6,cada:.6,madera:.16,max:1100},caduca:!0,otono:["#c2a03a","#99802f"]},cerezo:{alto:8,semilla:109,tronco:{radio:.21,punta:.01,curva:.08,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"lenticelas",col:["#3b2a24","#7a5c4c","#8f7262"],celdas:6,talla:.7,liquen:.2},copa:{perfil:"abanico",radio:4.8,base:.26,lobulos:15,puntos:1150,finura:38,horqueta:un(4,.62,42)},hoja:{tipo:"simple",largo:.1,ancho:.52,beta:[.95,1.15],dientes:[14,.12],col:["#38642a","#77a047"],brillo:.45,trans:.8},ramita:{hojas:80,talla:.135,laterales:7,sub:1,madera:"#5d463a"},follaje:{carta:1.1,cada:.38,madera:.06,max:2e3},caduca:!0,otono:["#d0602a","#a83a24"],florece:{dibuja:Ya({id:"cerezo",n:150,talla:.085,desde:.08,abre:90})},cuerpo:xi({id:"cereza",n:100,talla:.032,racimo:2,baja:2,fuera:.5})},arce:{alto:19,semilla:111,tronco:{radio:.38,punta:.012,curva:.04,raiz:{sube:.8,fuera:.45,lobulos:6}},corteza:{tipo:"fisurada",col:["#443c33","#8b8071","#a39887"],celdas:9,talla:1.1,liquen:.5},copa:{perfil:"huevo",radio:6,base:.22,lobulos:18,puntos:1500,finura:42,horqueta:un(3,.7,30)},hoja:{tipo:"palmeada",largo:.12,col:["#2f6327","#729c40"],trans:.9,brillo:.35,peciolo:.6,cae:.4,onda:.03,polar:$i.arce},ramita:{hojas:36,talla:.125,laterales:6,lateral:1.2,sub:1,madera:"#7d715f",filo:"opuesta",angulo:60,fino:.8},follaje:{carta:1.15,cada:.3,madera:.08,max:3600,revuelto:1.5,sombra:.36},caduca:!0,otono:["#e0521e","#b3221c"]},abedul:{alto:17,semilla:113,tronco:{radio:.2,punta:.008,curva:.05,raiz:{sube:.7,fuera:.35,lobulos:5}},corteza:{tipo:"lenticelas",col:["#2c2823","#ece8de","#fbfaf5"],celdas:6,talla:.9},copa:{perfil:"huevo",radio:3.7,base:.2,lobulos:18,puntos:1500,finura:44,sube:.24},hoja:{tipo:"simple",largo:.055,ancho:.82,beta:[.5,1.2],dientes:[9,.14],peciolo:.4,col:["#4a7a2c","#93b852"],brillo:.4,trans:.95},ramita:{hojas:130,talla:.1,laterales:7,sub:2,madera:"#5b4a3e"},follaje:{carta:1.2,cada:.28,madera:.05,max:2600,cuelga:.5,sube:-.35},caduca:!0,otono:["#edc43a","#d2a028"]},mangle:{alto:8.5,semilla:115,tronco:{radio:.16,punta:.012,curva:.1,raiz:{sube:.3,fuera:.05,lobulos:1}},corteza:{tipo:"lisa",col:["#5a4a3a","#8f7a64","#a28e76"],talla:.9,liquen:.2},copa:{perfil:"domo",radio:4,base:.42,lobulos:13,puntos:850,finura:34,horqueta:un(3,.62,44)},hoja:{tipo:"simple",largo:.12,ancho:.46,beta:[.95,.85],col:["#2a5a25","#6b9a3c"],brillo:.9,trans:.5,nervio:"#a8b25c"},ramita:{hojas:72,talla:.16,laterales:6,sub:1,madera:"#7a6650",punta:.45,filo:"opuesta"},follaje:{carta:1.1,cada:.42,madera:.06,max:1700},cuerpo:c3},cacao:{alto:6,semilla:117,tronco:{radio:.13,punta:.016,curva:.08,raiz:{sube:.8,fuera:.3,lobulos:4}},corteza:{tipo:"lisa",col:["#4a3c30","#7d6a56","#93806a"],talla:.8,liquen:.7},copa:{perfil:"domo",radio:2.9,base:.38,lobulos:9,puntos:520,finura:30,horqueta:un(4,.66,50)},hoja:{tipo:"simple",largo:.28,ancho:.34,beta:[.9,1],cae:.75,col:["#2f5a22","#6d9638","#a8703c"],brillo:.6,trans:.7},ramita:{hojas:20,talla:.36,laterales:4,sub:1,madera:"#6d5a48"},follaje:{carta:1.15,cada:.4,madera:.05,max:1200,cuelga:.35},cuerpo:l3},aguacate:{alto:10,semilla:119,tronco:{radio:.26,punta:.012,curva:.06,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"fisurada",col:["#433a30","#877a69","#9c8f7d"],celdas:12,talla:.9,liquen:.4},copa:{perfil:"domo",radio:4.6,base:.22,lobulos:14,puntos:1150,finura:36,horqueta:un(3,.6,40)},hoja:{tipo:"simple",largo:.19,ancho:.42,beta:[.9,1.05],col:["#27521f","#648f34"],brillo:.7,trans:.6,cae:.4},ramita:{hojas:48,talla:.22,laterales:6,sub:1,madera:"#6b5d48"},follaje:{carta:1.2,cada:.4,madera:.07,max:1900},cuerpo:xi({id:"aguacate",n:170,talla:.18,fuera:.5})},naranjo:{alto:5,semilla:121,tronco:{radio:.13,punta:.01,curva:.05,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:Ys(["#4a4133","#83765f","#978a72"]),copa:{perfil:"esfera",radio:2.2,base:.22,lobulos:12,puntos:850,finura:34,horqueta:un(3,.7,40)},hoja:{tipo:"simple",largo:.1,ancho:.48,beta:[.9,1],col:["#214e1d","#5a8a30"],brillo:.9,trans:.5},ramita:{hojas:52,talla:.19,laterales:6,sub:1,madera:"#5f6b3a"},follaje:{carta:.8,cada:.27,madera:.045,max:1900},florece:{conHoja:!0,dibuja:Ya({id:"azahar",n:46,talla:.08,desde:.2})},cuerpo:xi({id:"naranja",n:110,talla:.1,fuera:.42})},mango:{alto:14,semilla:123,tronco:{radio:.42,punta:.014,curva:.04,raiz:{sube:.8,fuera:.4,lobulos:6}},corteza:{tipo:"fisurada",col:["#3b342b","#7d7161","#93866f"],celdas:13,talla:1,liquen:.5},copa:{perfil:"domo",radio:6.6,base:.2,lobulos:18,puntos:1500,finura:38,horqueta:un(4,.66,44)},hoja:{tipo:"simple",largo:.24,ancho:.2,beta:[.9,1.05],cae:.6,col:["#24501f","#5d8a34"],brillo:.7,trans:.5},ramita:{hojas:66,talla:.245,laterales:6,sub:1,madera:"#6a6048",punta:.4},follaje:{carta:1.35,cada:.44,madera:.08,max:2200},florece:{conHoja:!0,dibuja(n,e,t){for(let[i,,a]of e.slice(0,6)){let o=i(1),r=.3;for(let s=0;s<150;s++){let l=t(),c=t()*me,u=.11*(1-l)+.01,d=[o[0]+A(a)*r*l+O(c)*u*t(),o[1]+O(a)*r*l-.06,o[2]+A(c)*u];n.con(de(d,[0,1,0],0,.008),()=>n.esfera(1,5,{col:Ie(["#e6d08a","#e2a07c","#f3e6b4"],t()),dat:[Q.petalo,.4,.2,t()]}))}n.tubo([[...o,.005],[o[0]+A(a)*r,o[1]+O(a)*r-.06,o[2],.002]],4,{col:"#b5573f",dat:Vt()})}}},cuerpo:xi({id:"mango",n:150,talla:.16,baja:2,fuera:.75})},manzano:{alto:6,semilla:125,tronco:{radio:.18,punta:.01,curva:.08,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"fisurada",col:["#453a30","#8a7a66","#9f907b"],celdas:11,talla:.8,liquen:.6},copa:{perfil:"esfera",radio:3.1,base:.26,lobulos:12,puntos:850,finura:34,horqueta:un(4,.68,50)},hoja:{tipo:"simple",largo:.08,ancho:.62,beta:[.8,.95],dientes:[13,.1],col:["#345f27","#7ba04a"],brillo:.35,trans:.75},ramita:{hojas:54,talla:.15,laterales:6,sub:1,madera:"#6a5744"},follaje:{carta:.95,cada:.32,madera:.05,max:1700},caduca:!0,otono:["#d2b13c","#a8772c"],florece:{dibuja:Ya({id:"manzano",n:105,talla:.085,desde:.1})},cuerpo:xi({id:"manzana",n:110,talla:.1,fuera:.5})},bugambilia:Po({alto:3.6,semilla:127,copa:{perfil:"esfera",radio:2.3,base:.04,lobulos:9,puntos:520,finura:26,chato:.8},hoja:{tipo:"simple",largo:.06,ancho:.66,beta:[.7,1.05],col:["#33642a","#76a044"],trans:.85,brillo:.4},ramita:{hojas:62,talla:.14,laterales:6,sub:1,madera:"#7a6248"},follaje:{carta:.85,cada:.27,madera:.03,max:1500,cuelga:.35},florece:{conHoja:!0,dibuja:Ya({id:"bugambilia",n:130,talla:.105,desde:.25,junta:1.7})}}),hibisco:Po({alto:2.6,semilla:129,copa:{perfil:"huevo",radio:1.25,base:.05,lobulos:12,puntos:520,finura:28,horqueta:un(4,.1,32,.12)},hoja:{tipo:"simple",largo:.09,ancho:.66,beta:[.62,1.1],dientes:[7,.16],col:["#24531f","#5f8f34"],brillo:.85,trans:.6},ramita:{hojas:34,talla:.21,laterales:5,sub:1,madera:"#7a6a50"},follaje:{justo:!0,carta:.6,cada:.2,madera:.03,max:1100},flores:{n:72,talla:.22,copa:.3,lejos:.5,arriba:.4,desde:1,dibuja:js("hibisco")},cuerpo:qs("hibisco",{fino:.45})}),nochebuena:Po({alto:2.6,semilla:131,tronco:{radio:.04,punta:.006,curva:.05,raiz:{sube:.5,fuera:.2,lobulos:3}},copa:{perfil:"abanico",radio:1.25,base:.08,lobulos:10,puntos:500,finura:28,horqueta:un(5,.1,38,.15)},hoja:{tipo:"simple",largo:.14,ancho:.52,beta:[.95,1.1],lobulos:[2,.3],col:["#24522a","#5b8c3e"],brillo:.35,trans:.7,peciolo:.4},ramita:{hojas:26,talla:.28,laterales:4,sub:1,madera:"#7d7a58"},follaje:{justo:!0,carta:.6,cada:.2,madera:.03,max:1e3},flores:{n:88,talla:.38,copa:-.12,lejos:.55,arriba:1.1,desde:1,dibuja:js("nochebuena")},cuerpo:qs("nochebuena",{fino:.5})}),rosa:Po({alto:1.5,semilla:133,detalle:2,tronco:{radio:.024,punta:.004,curva:.05,raiz:{sube:.4,fuera:.2,lobulos:3}},corteza:Ys(["#4c5a30","#6f7d44","#8a8f58"]),copa:{perfil:"abanico",radio:.74,base:.07,lobulos:10,puntos:460,finura:26,horqueta:un(5,.1,40,.09)},hoja:{tipo:"pinnada",largo:.11,foliolos:2,folio:{largo:.46,ancho:.64,beta:[.8,1],dientes:[9,.14],pasos:6,cara:2},abre:66,col:["#1f4622","#557f38"],brillo:.6,trans:.6},ramita:{hojas:18,talla:.27,laterales:4,sub:1,madera:"#6b7a44"},follaje:{justo:!0,carta:.4,cada:.15,madera:.02,max:700},flores:{n:64,talla:.17,copa:.3,lejos:.55,arriba:.9,desde:1,dibuja:js("rosa")},cuerpo:qs("rosa",{fino:.42})}),pasiflora:Po({alto:2.6,semilla:135,tronco:{radio:.02,punta:.006,curva:.03,raiz:{sube:.4,fuera:.2,lobulos:3}},copa:{perfil:"columna",radio:.72,base:.04,lobulos:16,puntos:520,finura:30,chato:.8,horqueta:un(3,.3,12)},hoja:{tipo:"palmeada",largo:.1,col:["#2c5c26","#6f9d40"],trans:.8,brillo:.6,peciolo:.4,polar:$i.maracuya},ramita:{hojas:34,talla:.22,laterales:5,sub:1,madera:"#7d8a4c"},follaje:{justo:!0,carta:.5,cada:.19,madera:.03,max:1100,cuelga:.3},flores:{n:70,talla:.19,copa:.2,lejos:.55,arriba:.1,desde:1,dibuja:js("pasiflora")},cuerpo:ym(qs("pasiflora",{fino:.4}),xi({id:"maracuya",n:44,talla:.1,fuera:.1,baja:.9}),G_)}),saguaro:H_,nopal:W_,biznaga:j_,maguey:q_,platano:{alto:5,semilla:141,rigidez:.02,tronco:{alto:2.5,radio:.16,punta:.72,curva:.06,raiz:{sube:.8,fuera:.3,lobulos:1}},corteza:{tipo:"fibrosa",col:["#77763f","#a9b566","#c0ad78"],celdas:6,talla:.9},roseta:{hojas:11,angulo:[4,74],largo:2.6,ancho:.3,arco:1.25,pliegue:.26,corona:.04,vence:.7,angosta:.42,secas:.12,pasos:[10,6,3]},hoja:{tipo:"propia",largo:1,col:["#4f8a2e","#9cc552"],dibuja(n,e,t){V_(n,.98,.02,"#c3cf83"),n.con(de([0,.13,0]),()=>vi(n,{largo:.86,ancho:.3,beta:[.34,.3],pasos:26,cara:6,cae:0,varia:0,onda:.02,trans:.95,brillo:.5,dientes:[15,.05],pinta:(i,a,o)=>Qt(e.col[0],e.col[1],we(.4+.35*kt(i)+.25*A(a*150+kt(i)*6)))},t))}},cuerpo(n,e,t,i){let a=i.tallos[0].p.at(-1),o=new _n,r=.8,s=O(r),l=A(r),c=u=>[a[0]+s*(.12+.5*A(u*2.2)),a[1]+.32*A(u*2.4)-1.05*u*u,a[2]+l*(.12+.5*A(u*2.2))];ci(o,"platano",e,{fino:[.6,.35,.25][t]}),n.brota("fruto",.05,a,()=>{n.tubo([0,.2,.4,.6,.8,1].map(u=>[...c(u),.03]),6,{col:"#7f9348",dat:Vt()});for(let u=0;u<6;u++)for(let d=0;d<(t?7:12);d++){let f=c(.4+u*.085),h=d/(t?7:12)*me,p=[O(h),0,A(h)];n.con(de(xe(f,p,.1),[-p[0]*.75,-1,-p[2]*.75],-h,.19),()=>n.pega(o,de([0,0,0])))}}),n.brota("flor",.05,a,()=>{let u=c(1);n.tubo([0,.3,.6,1].map(d=>[...c(d),.028]),6,{col:"#7f9348",dat:Vt()}),n.con(de(xe(u,[0,-.12,0]),[0,-1,0],0,1),()=>n.torno(12,8,d=>[.09*te(A(fe*we(d*.96+.02)),.7)*(1.2-d*.6),(d-.5)*.36],{col:(d,f)=>Ie(["#5a1f3c","#8a3352","#a34a5e"],f),dat:[Q.paralela,.2,.5,.5]}))})}},maiz:{alto:2.6,semilla:143,rigidez:.06,detalle:1.6,tronco:{alto:2.1,radio:.017,punta:.5,curva:.03,raiz:{sube:.6,fuera:.6,lobulos:1}},corteza:{tipo:"anillos",col:["#5d7a34","#8fab55","#a3b866"],celdas:2,talla:.3},roseta:{hojas:15,giro:174,angulo:[20,56],largo:1.02,ancho:.18,arco:1.6,pliegue:.5,corona:19,vence:.6,angosta:.3,pasos:[10,6,3]},hoja:{tipo:"simple",largo:1,ancho:.165,peciolo:0,vaina:.62,beta:[.32,.75],clase:Q.paralela,col:["#2f6526","#7fae45"],nervio:"#c9d391",trans:.85,brillo:.4,pasos:14,onda:.012},cuerpo(n,e,t,i){let a=i.tallos[0].p.at(-1);n.brota("flor",.1,a,()=>{for(let o=0;o<(t?5:11);o++){let r=o*We,s=o?.55:0,l=o?.26:.4,c=nt([O(r)*s,1,A(r)*s]),u=xe(a,c,l);n.tubo([[...a,.005],[...xe(a,c,l*.5),.009],[...xe(u,[O(r)*.05,-.03,A(r)*.05]),.004]],t?3:5,{col:Ie(["#b8a45a","#d9c57a"],e()),dat:[Q.polen,.2,.2,e()]})}});for(let[o,r]of[.42,.55].entries()){let s=i.tallos[0].p[ze(r*14)],l=o*2.9+.5,c=nt([O(l)*.42,1,A(l)*.42]),u=xe(s.slice(0,3),c,.13);n.brota("fruto",.1+.3*o,s.slice(0,3),()=>{n.con(de(u,c,0,1),()=>{if(n.torno(t?6:12,t?4:8,d=>[.046*te(A(fe*we(d*.92+.06)),.6),(d-.5)*.32],{col:(d,f)=>Ie(["#6d9440","#a9c26a","#c3cf85"],f),dat:[Q.paralela,.4,.4,.5]}),!t)for(let d=0;d<22;d++){let f=e()*me,h=.05+.05*e();n.tubo([[0,.12,0,.0016],[O(f)*h*.5,.15+h*.5,A(f)*h*.5,.0014],[O(f)*h,.14,A(f)*h,.001]],3,{col:Ie(["#8a3f22","#dcae52"],e()),dat:Vt(e())})}})})}}},pina:{alto:1,semilla:145,rigidez:.01,detalle:1.8,tronco:{alto:.12,radio:.05,punta:1,raiz:{sube:.5,fuera:.1,lobulos:1}},corteza:{tipo:"bases",col:["#4c4a2c","#7d7a48","#8a8450"],celdas:4,talla:.4},roseta:{hojas:44,angulo:[14,84],largo:.95,ancho:.075,arco:.95,pliegue:.7,corona:.2,vence:.4,angosta:.25,pasos:[7,4,2]},hoja:{tipo:"simple",largo:1,ancho:.075,peciolo:0,vaina:.95,beta:[.24,1],clase:Q.paralela,col:["#4a6f4c","#8fab72","#a88a62"],dientes:[40,.12],trans:.3,brillo:.4,pasos:12},cuerpo(n,e,t){n.brota("fruto",.05,[0,.2,0],()=>{n.tubo([[0,.1,0,.024],[0,.42,0,.022]],6,{col:"#7f8f52",dat:Vt()}),n.con(de([0,.56,0],[.04,1,0],0,.36),()=>ci(n,"pina",e,{fino:[.9,.5,.35][t]}))})}}},Za={tipo:"simple",largo:1,ancho:.1,beta:[.4,.9],clase:Q.paralela,trans:.7,brillo:.5,pasos:9,cara:3};Object.assign(bi,{tulipan:an(.48,151,{n:9,radio:.32,ancho:.7,abre:7},(n,e,t)=>{for(let i=0;i<3;i++){let a=i*We+e();n.con(Yn([0,0,0],[O(a)*k(.25,.6,e()),1,A(a)*k(.25,.6,e())],k(.6,.85,e())),()=>vi(n,{...Za,ancho:.24,beta:[.42,.85],cae:.5,pliegue:.5,col:["#4f7d58","#8cb07c"]},e))}En(n,e,t,"flor",[0,.1,0],()=>{let i=sn(n,e,{alto:.82,grueso:.014,col:"#8aa968",comba:.03});n.con(de(i(.99),[0,1,0],e()*6,.24),()=>li(n,"tulipan",e,{sinPie:!0,fino:t.vivo?.8:.6}))})}),amapola:an(.62,153,{n:8,radio:.45,ancho:.8},(n,e,t)=>{let i={tipo:"simple",largo:1,ancho:.46,beta:[.9,1],lobulos:[6,.72],dientes:[16,.2],col:["#3f6f3a","#7ba25a"],trans:.7,brillo:.2};for(let a=0;a<9;a++){let o=a*We;n.con(Yn([0,.02,0],[O(o),k(.4,1.2,e()),A(o)],k(.3,.46,e())),()=>vi(n,i,e,{fino:.7}))}for(let a=0;a<3;a++)En(n,e,t,a<2?"flor":"fruto",[0,.1,0],()=>{let o=a*2.2+e(),r=sn(n,e,{alto:k(.8,1,e())*.94,grueso:.007,d:[O(o)*.2,1,A(o)*.2],comba:.08,col:"#6f8f4c"}),s=r(1);a<2?n.con(de(s,[O(o)*.3,1,A(o)*.3],e()*6,.15),()=>li(n,"amapola",e,{sinPie:!0,fino:t.vivo?.75:.55})):n.con(de(s,[0,1,0],0,.06),()=>ci(n,"amapola",e,{fino:.7,rabo:!1}))})}),lirio:an(1.05,155,{n:5,radio:.4,ancho:.62},(n,e,t)=>{let i=sn(n,e,{alto:.86,grueso:.011,col:"#6d8f44",comba:.05});Oi(n,e,i,{...Za,ancho:.17,beta:[.5,1],col:["#3c6d2e","#7fa848"],cae:.55},{n:26,desde:.08,hasta:.88,talla:.29,forma:a=>k(1,.45,a),abre:[84,52]});for(let a=0;a<4;a++){let o=a*1.7+e(),r=i(.9+a*.03),s=xe(r,[O(o)*.09,.06,A(o)*.09]);En(n,e,t,"flor",r,()=>{n.tubo([[...r,.006],[...s,.005]],5,{col:"#7f9a4c",dat:Vt()}),n.con(de(s,[O(o),.45,A(o)],e()*6,.17),()=>li(n,"lirio",e,{sinPie:!0,fino:t.vivo?.75:.55}))})}}),girasol:an(2.3,157,{n:3,radio:.42,ancho:.62,abre:4},(n,e,t)=>{let i=sn(n,e,{alto:.93,grueso:.0095,col:"#6f8c42",comba:.03,punta:.8,lados:8});Oi(n,e,i,{tipo:"palmeada",largo:1,polar:$i.girasol,col:["#2f5f24","#6d9a3c"],trans:.7,brillo:.2,peciolo:.42,cae:.7,onda:.05,nervio:"#8fa85a"},{n:14,desde:.1,hasta:.92,talla:.18,forma:a=>k(1.1,.5,a*a),abre:[70,56]}),En(n,e,t,"flor",i(.96),()=>n.con(de(xe(i(1),[.02,.012,.02]),t.vivo?[.45*O(e()*me),.55,.8]:[.1,.4,1],0,.2),()=>li(n,"girasol",e,{sinPie:!0,fino:t.vivo?.8:.55})))}),cempasuchil:an(.82,159,{n:6,radio:.4,ancho:.8,abre:12},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*We+e(),o=sn(n,e,{alto:k(.76,.95,e()),grueso:.011,d:[O(a)*.34,1,A(a)*.34],comba:-.1,col:"#66843c"});Oi(n,e,o,{tipo:"pinnada",largo:1,foliolos:5,folio:{largo:.34,ancho:.32,beta:[.8,1],pasos:4,cara:2},abre:58,col:["#2c5a26","#6a9640"],trans:.8,brillo:.3,peciolo:.05},{n:9,desde:.12,hasta:.93,talla:.3,forma:r=>k(1,.62,r),giro:We,abre:[68,48]}),Sa(n,e,t,"cempasuchil",xe(o(1),[0,.03,0]),[O(a)*.35,1,A(a)*.35],.15,{fino:.45})}}),dalia:an(1.15,161,{n:5,radio:.45,ancho:.8},(n,e,t)=>{for(let i=0;i<5;i++){let a=i*We+e(),o=sn(n,e,{alto:k(.72,.95,e()),grueso:.011,d:[O(a)*.36,1,A(a)*.36],comba:-.08,col:"#5f6f3c"});Oi(n,e,o,{tipo:"pinnada",largo:1,foliolos:2,folio:{largo:.46,ancho:.56,beta:[.85,1],dientes:[8,.14],pasos:6,cara:3},abre:62,col:["#2b5426","#64903c"],trans:.75,brillo:.35,peciolo:.2},{n:8,desde:.12,hasta:.82,talla:.24,forma:r=>k(1.05,.65,r),opuestas:!0}),Sa(n,e,t,i%3===2?"daliaSilvestre":"dalia",xe(o(1),[0,.02,0]),[O(a)*.5,.9,A(a)*.5+(t.vivo?0:.4)],.17,{fino:t.vivo?.7:.5})}}),lavanda:an(.62,163,{n:7,radio:.34,ancho:.95,abre:14},(n,e,t)=>{for(let i=0;i<30;i++){let a=i*We,o=Tt(i/30)*.12,r=[O(a)*k(.1,.62,o*8),1,A(a)*k(.1,.62,o*8)];n.con(Yn([O(a)*o,0,A(a)*o],r,k(.3,.52,e())),()=>vi(n,{...Za,ancho:.05,col:["#5d7a62","#a0b397"],pasos:4,cara:2,cae:.2},e))}En(n,e,t,"flor",[0,.2,0],()=>{for(let i=0;i<22;i++){let a=i*We,o=Tt(i/22),r=sn(n,e,{alto:k(.76,.98,e()),grueso:.0042,d:[O(a)*o*.42,1,A(a)*o*.42],comba:.04,col:"#7f9a78",lados:3});for(let s=0;s<8;s++)for(let l=0;l<4;l++){let c=r(k(.76,1,s/7)),u=l/4*me+s,d=.02*A(fe*k(.25,.95,s/7))+.004,f=[c[0]+O(u)*d,c[1]+.012,c[2]+A(u)*d];n.tubo([[c[0],c[1],c[2],.003],[...f,.0105],[f[0]+O(u)*.005,f[1]+.016,f[2]+A(u)*.005,.002]],4,{col:Ie(["#4b3a8f","#7a62c4","#a591e0"],e()),dat:[Q.petalo,.5,.2,e()]})}}})},{otono:["#9aa58f","#8d9a80"]}),alcatraz:an(.95,165,{n:4,radio:.4,ancho:.95},(n,e,t)=>{for(let i=0;i<7;i++){let a=i*We+e()*.4,o=k(.16,.62,i/6),r=sn(n,e,{alto:k(.5,.72,e()),grueso:.014,d:[O(a)*o,1,A(a)*o],comba:.1,col:"#6f9a48"});n.con(Yn(r(1),[O(a)*.8,.7,A(a)*.8],.3),()=>mm(n,{largo:1,polar:$i.alcatraz,cae:.7,onda:.05,col:["#24571f","#5f9636"],brillo:.9,trans:.7},e))}for(let i=0;i<3;i++){let a=i*2.3+1;En(n,e,t,"flor",[0,.1,0],()=>{let o=sn(n,e,{alto:k(.66,.84,e()),grueso:.015,d:[O(a)*.24,1,A(a)*.24],comba:.06,col:"#7fa351"});n.con(de(o(.98),[O(a)*.3,1,A(a)*.3],t.vivo?e()*6:e()-.5,.2),()=>li(n,"alcatraz",e))})}}),paraiso:an(1.3,167,{n:5,radio:.5,ancho:.8},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*We+e()*.4,o=k(.08,.42,i/5),r=sn(n,e,{alto:k(.42,.56,e()),grueso:.012,d:[O(a)*o,1,A(a)*o],comba:.05,col:"#7f9a5c"});n.con(Yn(r(1),[O(a)*o,.95,A(a)*o],.42),()=>vi(n,{largo:1,ancho:.38,beta:[.62,.75],cae:.18,pliegue:.5,col:["#3c6a4a","#7fa27a"],clase:Q.hoja,brillo:.5,trans:.45,pasos:10,cara:4},e))}for(let i=0;i<2;i++){let a=i*2.6+.4;En(n,e,t,"flor",[0,.1,0],()=>{let o=sn(n,e,{alto:k(.8,.94,e()),grueso:.011,d:[O(a)*.12,1,A(a)*.12],comba:.04,col:"#6f9250"});n.con(de(o(1),[0,1,0],t.vivo?e()*6:i*fe,.22),()=>li(n,"paraiso",e))})}}),orquidea:an(.42,169,{n:4,radio:.22,ancho:.95},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*We,o=.05+.13*Tt(i/6),r=O(a)*o,s=A(a)*o;n.con(de([r,.09,s],[O(a)*.2,1,A(a)*.2],0,[.062,.12,.062]),()=>n.esfera(1,10,{col:"#8aa35c",dat:[Q.paralela,.1,.5,e()]})),n.con(Yn([r,.2,s],[O(a)*.7,1,A(a)*.7],.42),()=>vi(n,{...Za,ancho:.17,beta:[.5,.7],col:["#43702f","#84a94e"],cae:.35,pliegue:.35},e))}for(let i=0;i<3;i++){let a=i*2.1+e();En(n,e,t,"flor",[0,.2,0],()=>{let o=sn(n,e,{alto:.72,grueso:.007,d:[O(a)*.35,1,A(a)*.35],comba:.1,col:"#7f8f4c"});n.con(de(o(1),t.vivo?[0,1,0]:[0,1,0],t.vivo?-a+fe/2:e()-.5,.34),()=>li(n,"orquidea",e))})}}),jitomate:an(1.35,171,{n:3,radio:.35,ancho:.66},(n,e,t)=>{let i={tipo:"pinnada",largo:1,foliolos:3,folio:{largo:.4,ancho:.52,beta:[.8,1.1],lobulos:[3,.4],pasos:7,cara:3},abre:66,col:["#2f5c26","#6f9a42"],trans:.75,brillo:.2,peciolo:.15,cae:.5};for(let a=0;a<3;a++){let o=a*We+e(),r=sn(n,e,{alto:k(.78,.96,e()),grueso:.01,d:[O(o)*.2,1,A(o)*.2],col:"#6f9048"});Oi(n,e,r,i,{n:9,desde:.14,hasta:.97,talla:.27,abre:[80,44]});for(let s=0;s<3;s++){let l=r(.3+s*.22),c=o+s*2.2,u=xe(l,[O(c)*.06,-.03,A(c)*.06]);for(let d=0;d<3;d++)Xs(n,e,t,"jitomate",xe(u,[O(d*2.1)*.035,-.02*d,A(d*2.1)*.035]),[0,1,0],.062);Sa(n,e,t,"jitomate",xe(l,[O(c+1)*.07,.02,A(c+1)*.07]),[O(c),-.3,A(c)],.035)}}},{fructifica:!0}),chile:an(.8,173,{n:4,radio:.3,ancho:.85},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*We+e(),o=sn(n,e,{alto:k(.76,.95,e()),grueso:.011,d:[O(a)*.5,1,A(a)*.5],comba:-.12,col:"#5f8a3c"});Oi(n,e,o,{tipo:"simple",largo:1,ancho:.46,beta:[.8,1.2],col:["#2a5d22","#64973a"],brillo:.6,trans:.75,peciolo:.3,pasos:6},{n:11,desde:.2,hasta:.98,talla:.145});for(let r=0;r<3;r++){let s=o(.45+r*.2),l=e()*me;Xs(n,e,t,"chile",xe(s,[O(l)*.03,-.07,A(l)*.03]),[(e()-.5)*.4,1,(e()-.5)*.4],.12),Sa(n,e,t,xm,xe(s,[O(l)*.04,-.01,A(l)*.04]),[O(l),-.4,A(l)],.035,{fino:.4})}}},{fructifica:!0}),calabaza:an(.62,175,{n:9,radio:1.25,ancho:1.5,abre:4},(n,e,t)=>{{let o=e()*me;n.tubo([0,.35,.7,1].map(r=>[O(o+r*.9)*1.25*r,.05+.05*A(r*7),A(o+r*.9)*1.25*r,.02-.012*r]),5,{col:"#86a04e",dat:Vt()})}for(let o=0;o<7;o++){let r=o*We+e(),s=k(.5,1.1,e()),l=sn(n,e,{alto:k(.55,.9,e()),grueso:.016,d:[O(r)*s,.8,A(r)*s],comba:0,col:"#7f9a4c"});n.con(Yn(l(1),[O(r),.35,A(r)],.36),()=>mm(n,{largo:1,polar:$i.calabaza,cae:.35,onda:.05,col:["#2f5f27","#6c9a42"],trans:.75,brillo:.15},e))}let i=e()*me,a=[O(i)*.3,0,A(i)*.3];Sa(n,e,t,"calabaza",xe(a,[0,.42,0]),[O(i)*.4,1,A(i)*.4],.32),e()<.75&&Xs(n,e,t,"calabaza",[-a[0]*1.1,.2,-a[2]*1.1],[.1,1,.1],.42)},{fructifica:!0}),frijol:an(.6,177,{n:6,radio:.34,ancho:.9},(n,e,t)=>{for(let i=0;i<4;i++){let a=i*We+e(),o=sn(n,e,{alto:k(.7,.95,e()),grueso:.008,d:[O(a)*.4,1,A(a)*.4],col:"#6d9143"});Oi(n,e,o,{tipo:"digitada",foliolos:3,tallito:.3,abre:100,largo:1,ancho:.8,beta:[.62,1.05],peciolo:.55,col:["#33682a","#77a848"],trans:.85,brillo:.2},{n:7,desde:.2,hasta:.98,talla:.2});for(let r=0;r<3;r++){let s=o(.4+r*.2),l=e()*me;Xs(n,e,t,"frijol",xe(s,[O(l)*.05,-.11,A(l)*.05]),[O(l)*-.2,1,A(l)*-.2],.2),En(n,e,t,"flor",s,()=>{for(let c=0;c<4;c++){let u=xe(s,[O(l)*.05,.03+c*.02,A(l)*.05]);for(let d of[-1,0,1])n.con(de(u,[d*.7,.8,.4],0,1),()=>vi(n,{largo:.034,ancho:1,beta:[.8,.5],clase:Q.petalo,col:["#e9d3f0","#fbf4fb"],pasos:3,cara:2},e))}})}}},{fructifica:!0}),zanahoria:an(.42,179,{n:8,radio:.3,ancho:.95,abre:14},(n,e)=>{for(let t=0;t<9;t++){let i=t*We+e()*.3,a=k(.1,.75,t/8);n.con(Yn([0,0,0],[O(i)*a,1,A(i)*a],k(.75,1.02,e())),()=>Gf(n,{tipo:"fronda",largo:1,ancho:.5,pinnas:9,folio:{n:7,ancho:.3},abre:58,silueta:o=>o<.32?0:te(A(fe*we((o-.3)/.72)),.7),col:["#3b7530","#86b850"],nervio:"#8fae5c",sinPeciolo:!0},e))}},{florece:!1}),papa:an(.6,181,{n:6,radio:.34,ancho:.95},(n,e,t)=>{for(let i=0;i<5;i++){let a=i*We+e(),o=sn(n,e,{alto:k(.7,.92,e()),grueso:.013,d:[O(a)*.4,1,A(a)*.4],col:"#6b8a48"});Oi(n,e,o,{tipo:"pinnada",largo:1,foliolos:3,folio:{largo:.42,ancho:.66,beta:[.75,.95],pasos:5,cara:3},abre:66,col:["#2f5f28","#6f9b45"],trans:.75,brillo:.25,peciolo:.12},{n:8,desde:.16,hasta:.95,talla:.3});for(let r=0;r<3;r++){let s=r*2.1;Sa(n,e,t,"papa",xe(o(1),[O(s)*.05,.05,A(s)*.05]),[O(s)*.7,1,A(s)*.7],.07)}}}),fresa:an(.24,183,{n:7,radio:.3,ancho:1.5,abre:6},(n,e,t)=>{for(let i=0;i<8;i++){let a=i*We+e()*.3,o=k(.2,1.1,i/7),r=sn(n,e,{alto:k(.6,.85,e()),grueso:.014,d:[O(a)*o,.9,A(a)*o],comba:.05,col:"#8fa35c"});n.con(Yn(r(1),[O(a),.3,A(a)],.42),()=>Gf(n,{tipo:"digitada",foliolos:3,abre:88,largo:1,ancho:.82,beta:[.85,.6],dientes:[7,.16],sinPeciolo:!0,col:["#2c6326","#69a043"],trans:.7,brillo:.5},e))}for(let i=0;i<5;i++){let a=i*1.9+e(),o=[O(a)*.5,.26,A(a)*.5];En(n,e,t,"fruto",[0,.2,0],()=>{n.tubo([[0,.1,0,.012],[o[0]*.6,.52,o[2]*.6,.01],[o[0],.42,o[2],.008]],5,{col:"#8fa35c",dat:Vt()}),n.con(de(o,[0,1,0],0,.2),()=>ci(n,"fresa",e,{fino:.45}))}),Sa(n,e,t,"fresa",[O(a+.8)*.42,.72,A(a+.8)*.42],[O(a+.8)*.3,1,A(a+.8)*.3],.2)}},{fructifica:!0})});Object.assign(bi,{tule:an(2.5,211,{n:9,radio:.5,ancho:.46,abre:9,cruce:2},(n,e,t)=>{for(let i=0;i<13;i++){let a=i*We+e(),o=k(.02,.17,i/12);n.con(Yn([O(a)*.012,0,A(a)*.012],[O(a)*o,1,A(a)*o],k(.62,1,e())),()=>vi(n,{...Za,ancho:.019,beta:[.25,.5],cae:.26*e(),pliegue:.3,col:["#55773c","#9ab560"],pasos:7,cara:2},e))}for(let i=0;i<2;i++){let a=i*2.6+e(),o=k(.84,.98,e()),r=l=>[O(a)*(.02+.05*l),o*l,A(a)*(.02+.05*l)],s=(l,c,u,d,f=Q.polen)=>n.tubo([0,.06,.5,.94,1].map(h=>[...r(k(l,c,h)),u*[.35,1,1,.95,.3][ze(h*4)]]),t.vivo?8:6,{col:(h,p)=>Ie(d,we(.3+.5*p+.25*A(h*me*2))),dat:[f,.1,.15,e()]});n.tubo([0,.4,.8].map(l=>[...r(l),.0042]),5,{col:"#8aa352",dat:Vt()}),En(n,e,t,"flor",r(.6),()=>{s(.66,.8,.0086,["#7d8a3c","#a89a4a"]),s(.83,1,.007,["#d9a826","#f3d25a"])}),En(n,e,t,"fruto",r(.6),()=>{s(.64,.81,.0125,["#4f2f18","#7a4c28","#8f6238"]),n.tubo([[...r(.81),.0022],[...r(.97),8e-4]],4,{col:"#a08a5a",dat:Vt()})})}},{fructifica:!0,rigidez:.09}),lobelia:an(1.1,213,{n:5,radio:.28,ancho:.5,abre:7},(n,e,t)=>{let i=sn(n,e,{alto:.93,grueso:.0085,col:"#7a5a3c",comba:.04});Oi(n,e,i,{tipo:"simple",largo:1,ancho:.27,beta:[.7,1.1],dientes:[14,.08],col:["#2f5f2a","#74a046"],brillo:.4,trans:.75,pasos:7,cae:.35},{n:15,desde:.05,hasta:.6,talla:.2,forma:a=>k(1.1,.6,a),abre:[80,50]});for(let a=0;a<24;a++){let o=k(.58,.99,a/23),r=a*We,s=[O(r),.5,A(r)];Sa(n,e,t,"lobelia",xe(i(o),s,.012),s,k(.105,.045,te(a/23,3)),{fino:.3})}}),liquidambar:{alto:23,semilla:215,tronco:{radio:.42,punta:.012,curva:.03,raiz:{sube:.8,fuera:.45,lobulos:6}},corteza:{tipo:"fisurada",col:["#3f382e","#857a68","#9f9482"],celdas:13,talla:1,liquen:.5},copa:{perfil:"huevo",radio:6.4,base:.16,lobulos:22,puntos:1700,finura:44,sube:.2},hoja:{tipo:"palmeada",largo:.13,col:["#2f6a2a","#7fae48"],trans:.9,brillo:.6,peciolo:.6,cae:.35,onda:.02,polar:$i.liquidambar},ramita:{hojas:34,talla:.15,laterales:6,sub:1,madera:"#7a6a54",angulo:54,fino:.8},follaje:{justo:!0,carta:1.2,cada:.32,madera:.07,max:3400,revuelto:1.4,sombra:.36},caduca:!0,otono:["#d8481c","#7a1f3a"],cuerpo:xi({id:"liquidambar",n:120,talla:.07,baja:2.6,fuera:.5})},madrono:{alto:9,semilla:217,tronco:{radio:.24,punta:.018,curva:.16,raiz:{sube:.7,fuera:.3,lobulos:4}},corteza:{tipo:"lisa",col:["#7d2f1c","#c4603a","#e3a87a"],celdas:5,talla:1.1,liquen:.05},copa:{perfil:"domo",radio:3.9,base:.4,lobulos:9,puntos:620,finura:32,chato:.6,horqueta:un(4,.35,40)},hoja:{tipo:"simple",largo:.11,ancho:.42,beta:[.75,.95],col:["#2a5526","#6f9a48"],brillo:.75,trans:.5,peciolo:.35,nervio:"#b9a86a"},ramita:{hojas:44,talla:.185,laterales:5,sub:1,madera:"#b0532f",punta:.35,grueso:.016},follaje:{justo:!0,carta:1.05,cada:.42,madera:.05,max:1300},florece:{conHoja:!0,dibuja:bm({id:"madrono",n:7,flores:20,largo:.24,talla:.052,ancho:.07,col:"#c98a6a"})},cuerpo:xi({id:"madrono",n:60,talla:.045,racimo:5,baja:1.2,fuera:.4})},cafe:Po({alto:3,semilla:219,tronco:{radio:.05,punta:.007,curva:.03,raiz:{sube:.6,fuera:.2,lobulos:3}},copa:{perfil:"columna",radio:1.05,base:.09,lobulos:14,lobulo:.8,puntos:560,finura:28,chato:.6,sube:-.04,horqueta:un(3,.4,16)},hoja:{tipo:"simple",largo:.17,ancho:.4,beta:[.85,1.2],onda:.06,col:["#1f4a1c","#56893a"],brillo:1,trans:.5,cae:.4,nervio:"#7fa05a"},ramita:{hojas:24,talla:.27,laterales:4,sub:1,madera:"#7a6a4c",filo:"opuesta",angulo:56},follaje:{justo:!0,carta:.74,cada:.2,madera:.03,max:1100,cuelga:.35,sube:0},florece:{conHoja:!0,dibuja:Ya({id:"cafe",n:90,talla:.075,desde:.1,junta:.8,abre:60})},cuerpo:xi({id:"cafe",n:130,talla:.036,racimo:6,baja:.7,fuera:.12})}),vainilla:an(2.4,221,{n:1,radio:0,ancho:.5,abre:0,cruce:2},(n,e,t)=>{n.tubo([0,.3,.65,.97].map(i=>[.012*A(i*5),i,.01*O(i*4),k(.024,.017,i)]),t.vivo?9:7,{col:(i,a)=>Ie(["#4a4032","#73674f","#66683f"],we(.5+.4*A(i*19+a*30))),dat:[Q.tallo,0,.15,.5]});for(let i=0;i<3;i++)n.con(Yn([0,.95,0],[O(i*2.1),.9,A(i*2.1)],.13),()=>vi(n,{...Za,ancho:.4,col:["#4f7a34","#8fb052"]},e));for(let i of[0,2.1,4.2]){let a=o=>{let r=i+o*9.5,s=.032+.016*A(o*17+i);return[O(r)*s,.02+o*.9,A(r)*s]};n.tubo(Array.from({length:19},(o,r)=>[...a(r/18),.0064]),6,{col:"#6f9a42",dat:Vt()});for(let o=0;o<17;o++){let r=(o+.6)/17.5,s=a(r),l=i+r*9.5+(o%2?.9:-.9),c=[O(l),k(-.1,.5,e()),A(l)];if(n.con(Yn(s,c,k(.115,.15,e())),()=>vi(n,{tipo:"simple",largo:1,ancho:.4,beta:[.8,.95],clase:Q.paralela,col:["#3f7a2c","#86b54c"],brillo:.9,trans:.45,cae:.4,pasos:7,cara:3},e)),t.vivo&&o%2&&n.tubo([[...s,.0018],[s[0]*.55,s[1]-.02,s[2]*.55,8e-4]],3,{col:"#cfcfa0",dat:Vt()}),o%3!==1||o<3)continue;let u=xe(s,c,.02);for(let d=0;d<3;d++){let f=l+(d-1)*.75,h=[O(f),.25+.2*d,A(f)];En(n,e,t,"flor",u,()=>n.con(de(xe(u,h,.022),[0,1,0],fe/2-f,.062),()=>li(n,"vainilla",e)))}for(let d=0;d<4;d++){let f=l+(d-1.5)*.5;Xs(n,e,t,"vainilla",xe(u,[O(f)*.02,-.045,A(f)*.02]),[O(f)*-.22,1,A(f)*-.22],.082)}}}},{fructifica:!0,rigidez:.004}),ocotillo:{alto:4.4,semilla:223,rigidez:.02,detalle:1.4,varas:{n:21,abre:24,radio:.2,arco:.42,corta:.62,punta:.34,tuerce:.9,tramos:9},tronco:{radio:.027,raiz:{sube:1,fuera:0,lobulos:1}},corteza:{tipo:"fisurada",col:["#4a4a38","#8f8f72","#b5ab8a"],celdas:6,talla:.22,liquen:.3},hoja:{tipo:"simple",largo:.035,ancho:.46,beta:[1.15,.7],col:["#4a7a2c","#94ba50"],brillo:.35,trans:.85,peciolo:0},ramita:{hojas:92,talla:.085,laterales:0,sub:0,madera:"#8a8a68",punta:.1,grueso:.004},follaje:{justo:!0,carta:.52,proporcion:.62,cada:.17,madera:.03,max:1500,afuera:0,sube:0,revuelto:.12,cuelga:0,mete:.05,sombra:.8},caduca:!0,otono:["#c9a93a","#b07a2c"],cuerpo(n,e,t,i){let a=[34,14,6][t];for(let{p:o}of i.tallos){let r=o.at(-1),s=o.at(-2),l=nt([0,1,2].map(u=>r[u]-s[u])),c=r.slice(0,3);if(!t)for(let u=0;u<26;u++){let d=o[1+mt(e()*(o.length-1))],f=e(),h=o[Le(0,o.indexOf(d)-1)],p=[0,1,2].map(g=>k(h[g],d[g],f)),v=e()*me;n.tubo([[...xe(p,[O(v),0,A(v)],d[3]*.8),.0022],[...xe(p,[O(v),.35,A(v)],d[3]+.028),4e-4]],3,{col:"#8a7a5c",dat:Vt(e())})}n.brota("flor",e()*.8,c,()=>{for(let u=0;u<a;u++){let d=(u+.5)/a,f=u*We,h=xe(c,l,.36*d-.04),p=k(.085,.03,d)*[1,1.35,1.9][t],v=nt([O(f)+l[0],.55+d,A(f)+l[2]]);n.tubo([[...h,.003],[...xe(h,v,p*.6),p*.16],[...xe(h,v,p),p*.07]],[5,4,3][t],{col:(g,m)=>Ie(["#a8261a","#e23a1c","#f5642c"],m),dat:[Q.petalo,.55,.3,e()]})}}),t<2&&n.brota("fruto",e()*.8,c,()=>{for(let u=0;u<9;u++){let d=u/9,f=u*We;n.con(de(xe(xe(c,l,.2*d),[O(f),.6,A(f)],.016),[O(f),.8,A(f)],0,[.006,.012,.006]),()=>n.esfera(1,5,{col:"#a8905a",dat:Vt(e())}))}})}}},sabila:{alto:.7,semilla:225,rigidez:.004,detalle:2,hoja:{},ancha:.9,cuerpo(n,e,t){let i=[8,5,3][t],a=[8,6,4][t];for(let[o,[r,s,l]]of[[0,0,1],[.34,.16,.66],[-.2,.34,.56],[-.26,-.24,.6]].entries()){let c=o?9:15;for(let f=0;f<c;f++){let h=f/(c-1),p=f*We+o,v=k(6,58,te(h,.75))*Ze,g=k(.5,.62,A(fe*at(1,h+.25)))*l*k(.88,1.08,e()),m=.052*l,x=[O(p),A(p)],y=[-A(p),0,O(p)],M=S=>{let w=v+.16*S-.42*S*S,b=g*S;return[r+x[0]*(.018+A(w)*b),.02+O(w)*b,s+x[1]*(.018+A(w)*b),w]};if(n.brota(.04+.5*(1-h),0,[r,.02,s],()=>n.parche(a,i,(S,w)=>{let[b,T,D,N]=M(w),E=S*me,P=te(we(1-w),.72)+.012,_=O(E)*m*P,C=(A(E)>0?.12:.62)*A(E)*m*P+te(O(E),2)*m*P*.3,R=[-O(N)*x[0],A(N),-O(N)*x[1]];return[b+y[0]*_+R[0]*C,T+R[1]*C,D+y[2]*_+R[2]*C]},{cierra:!0,col:(S,w)=>Ie(["#6f8f5a","#93b277","#a8bd84","#b58a62"],we(.12+.5*w+.16*A(S*me)+.3*te(w,6))),dat:[Q.paralela,.25,.55,e()]})),!t)for(let S=1;S<10;S++)for(let w of[-1,1]){let b=S/10.5,[T,D,N,E]=M(b),P=(te(1-b,.72)+.012)*m,_=[-O(E)*x[0],A(E),-O(E)*x[1]],C=[T+y[0]*w*P+_[0]*P*.3,D+_[1]*P*.3,N+y[2]*w*P+_[2]*P*.3];n.tubo([[...C,.0028],[C[0]+y[0]*w*.009,C[1]+.003,C[2]+y[2]*w*.009,5e-4]],3,{col:"#e3dcc0",dat:Vt()})}}if(o>1)continue;let u=.98*k(.85,1,l),d=f=>[r+.05*f,.05+u*f,s+.03*A(f*3)];for(let f of["flor","fruto"])n.brota(f,.06+.1*o,[r,.06,s],()=>{n.tubo([0,.35,.7,1].map(p=>[...d(p),k(.0085,.003,p)]),[6,5,4][t],{col:f==="flor"?"#8f9a5c":"#a08a5c",dat:Vt()});let h=[64,30,13][t];for(let p=0;p<h;p++){let v=(p+.5)/h,g=p*We,m=d(k(.62,1,v)),x=k(-.95,.9,te(v,1.3)),y=.042*k(1,.4,v)*[1,1.2,1.6][t],M=nt([O(g),x,A(g)]);f==="flor"?n.tubo([[...m,.002],[...xe(m,M,y*.6),y*.17],[...xe(m,M,y*1.15),y*.12]],t?3:5,{col:(S,w)=>Ie(["#e0961c","#f3c63a","#f0e07a"],w*(1-v*.5)),dat:[Q.petalo,.5,.35,e()]}):p%2&&n.con(de(xe(m,[O(g),.7,A(g)],.013),[O(g),.9,A(g)],0,[.005,.011,.005]),()=>n.esfera(1,5,{col:"#8f8a52",dat:Vt(e())}))}})}}},cazahuate:{alto:7,semilla:227,tronco:{radio:.22,punta:.016,curva:.14,raiz:{sube:.8,fuera:.4,lobulos:5}},corteza:{tipo:"lisa",col:["#8d8674","#bdb5a2","#d3ccba"],celdas:7,talla:1.2,liquen:.2},copa:{perfil:"abanico",radio:3.9,base:.32,lobulos:11,puntos:700,finura:32,horqueta:un(4,.5,46)},hoja:{tipo:"simple",largo:.15,ancho:.32,beta:[.62,1.15],cae:.45,col:["#4a7a34","#93b562"],brillo:.25,trans:.85,peciolo:.4},ramita:{hojas:36,talla:.21,laterales:5,sub:1,madera:"#a59c86",punta:.35,grueso:.014},follaje:{justo:!0,carta:1.1,cada:.42,madera:.055,max:1300},caduca:!0,otono:["#c9b04a","#a08a3c"],florece:{dibuja:Ya({id:"cazahuate",n:46,talla:.125,desde:.35,junta:1.5})},cuerpo:xi({id:"cazahuate",n:50,talla:.035,racimo:2,baja:.4,fuera:.3})},plumeria:{alto:6,semilla:229,tronco:{radio:.19,punta:.034,curva:.12,raiz:{sube:.7,fuera:.3,lobulos:4}},corteza:{tipo:"lisa",col:["#7f796c","#aaa496","#c2bcae"],celdas:6,talla:.8,liquen:.35},copa:{perfil:"abanico",radio:3,base:.3,lobulos:0,puntos:90,finura:15,llega:1.3,hueco:.35,reparto:2.6,horqueta:un(3,.62,44)},hoja:{tipo:"simple",largo:.32,ancho:.3,beta:[.9,1],cae:.45,col:["#2f6a2c","#79ab4c"],brillo:.5,trans:.75,nervio:"#c3cf8a",peciolo:.25},ramita:{hojas:15,talla:.52,laterales:0,sub:0,madera:"#8f8878",punta:.4,grueso:.02},follaje:{justo:!0,carta:1.1,cada:2.5,madera:.02,max:700,dobles:2,afuera:.2,sube:.35},caduca:!0,otono:["#d0b03a","#a8842c"],florece:{conHoja:!0,dibuja(n,e,t){let i=e[0][0](1);for(let a=0;a<17;a++){let o=a*We,r=Tt((a+.4)/17),s=nt([O(o)*r,1.1-r*.6,A(o)*r+.35]),l=xe([i[0],i[1]-.12,i[2]+.05],s,.24);n.tubo([[i[0],i[1]-.12,i[2]+.03,.005],[...l,.004]],3,{col:"#b5705a",dat:Vt()}),n.pega(Io("plumeria",a%3),de(l,s,t()*me,.17*k(.85,1.1,t())))}}},cuerpo(n,e,t,i){let a=new _n;ci(a,"plumeria",e,{fino:t?.25:.45});let o=i.brotes.filter(r=>r.fin);for(let r=0;r<12&&o.length;r++){let s=o[mt(e()*o.length)].p,l=e()*me;n.brota("fruto",e()*.9,s,()=>{for(let c of[0,fe])n.pega(a,de(xe(s,[O(l+c)*.1,-.06,A(l+c)*.1]),[-O(l+c),.45,-A(l+c)],l,.24))})}}},camelia:Po({alto:4,semilla:231,detalle:1.3,copa:{perfil:"columna",radio:1.45,base:.08,lobulos:15,puntos:900,finura:30,horqueta:un(4,.2,24)},tronco:{radio:.07,punta:.007,curva:.05,raiz:{sube:.6,fuera:.2,lobulos:3}},corteza:Ys(["#4f4538","#7f7360","#968a74"]),hoja:{tipo:"simple",largo:.085,ancho:.52,beta:[.8,1.05],dientes:[16,.05],col:["#16401a","#4a7f34"],brillo:1,trans:.4},ramita:{hojas:42,talla:.17,laterales:6,sub:1,madera:"#7d7058"},follaje:{justo:!0,carta:.68,cada:.22,madera:.03,max:1700,sombra:.32},flores:{n:120,talla:.19,copa:.55,lejos:.66,arriba:.25,desde:1,dibuja:js("camelia")},cuerpo:ym(qs("camelia",{fino:.32}),xi({id:"camelia",n:26,talla:.045,fuera:.24}))}),bambu:{alto:14,semilla:233,rigidez:.02,varas:{n:13,abre:5,radio:1.7,arco:.62,corta:.62,punta:.22,tuerce:.06,tramos:12,ramas:26,desde:.44,largo:.082,lado:66,pende:.4},tronco:{radio:.07,raiz:{sube:1,fuera:.02,lobulos:1}},corteza:{tipo:"anillos",col:["#4d7a34","#8fb052","#c9cf8a"],celdas:4,talla:.42,liquen:0},hoja:{tipo:"simple",largo:.11,ancho:.13,beta:[.5,1.1],clase:Q.paralela,cae:.5,col:["#33661f","#84ac42"],brillo:.4,trans:.85},ramita:{hojas:96,talla:.15,laterales:7,sub:1,madera:"#9aa850",angulo:42},follaje:{justo:!0,carta:1.25,cada:.5,madera:.03,max:1500,cuelga:.5,sube:-.25,afuera:.2,sombra:.34}},mirasol:an(1.25,235,{n:6,radio:.42,ancho:.72,abre:11},(n,e,t)=>{for(let i=0;i<5;i++){let a=i*We+e(),o=sn(n,e,{alto:k(.74,.97,e()),grueso:.0058,d:[O(a)*.3,1,A(a)*.3],comba:-.06,col:"#6f9244"});if(Oi(n,e,o,{tipo:"propia",largo:1,dibuja(r){for(let s=0;s<6;s++)for(let l of[-1,1]){let c=.16+s*.13,u=.36*A(fe*(.25+s*.12));r.tubo([[0,c,0,.009],[l*u*.6,c+u*.55,.02,.008],[l*u,c+u*1.05,0,.003]],3,{col:s%2?"#7fae4c":"#5f9238",dat:[Q.hoja,.6,.2,.5]})}r.tubo([[0,0,0,.016],[0,.5,.02,.013],[0,1,0,.004]],3,{col:"#6f9a40",dat:Vt()})}},{n:10,desde:.06,hasta:.74,talla:.17,forma:r=>k(1.15,.6,r),opuestas:!0,abre:[60,36]}),Sa(n,e,t,i%5===3?"mirasolBlanco":"mirasol",xe(o(1),[0,.012,0]),[O(a)*.55,.95,A(a)*.55+(t.vivo?0:.5)],.165,{fino:t.vivo?.6:.5}),i%2){let r=o(.72),s=[O(a+2)*.7,1,A(a+2)*.7],l=xe(r,s,.12);En(n,e,t,"flor",r,()=>{n.tubo([[...r,.004],[...l,.0035]],4,{col:"#6f9244",dat:Vt()}),n.con(de(l,s,e()*6,.15),()=>li(n,"mirasol",e,{sinPie:!0,fino:.45}))})}}}),tigridia:an(.62,237,{n:7,radio:.3,ancho:.72,abre:6},(n,e,t)=>{for(let a=0;a<4;a++){let o=a*fe+(e()-.5)*.7,r=k(.1,.42,a/3);n.con(Yn([0,0,0],[O(o)*r,1,A(o)*r],k(.62,.92,e())),()=>vi(n,{...Za,ancho:.085,beta:[.6,.9],pliegue:.6,cae:.14,col:["#4a7a34","#93b85a"],pasos:8,cara:4},e))}let i=sn(n,e,{alto:.9,grueso:.011,col:"#7a9a48",comba:.04});n.con(Yn(i(.62),[.3,1,.1],.3),()=>vi(n,{...Za,ancho:.13,pliegue:.6,col:["#5a8a3c","#9cc060"]},e)),En(n,e,t,"flor",i(.95),()=>n.con(de(i(1),t.vivo?[.55*O(e()*me),.8,.45]:[0,.6,.8],e()*6,.27),()=>li(n,"tigridia",e,{sinPie:!0,fino:t.vivo?.7:.6})))}),amaranto:an(1.9,239,{n:4,radio:.34,ancho:.5,abre:5},(n,e,t)=>{let i=sn(n,e,{alto:.7,grueso:.0085,col:"#a8476a",comba:.03,punta:.7,lados:8});Oi(n,e,i,{tipo:"simple",largo:1,ancho:.44,beta:[.72,1.1],col:["#3f6f2c","#8aa84a"],nervio:"#c77a92",brillo:.3,trans:.8,peciolo:.4,pasos:7,cara:3,cae:.45},{n:30,desde:.08,hasta:1.02,talla:.2,forma:a=>k(1.1,.5,a),abre:[72,52]});for(let[a,o]of[["flor",["#8d1048","#cf2468","#ea5a92"]],["fruto",["#8a2a4a","#b8546a","#d99a80"]]])En(n,e,t,a,i(.95),()=>{let r=i(.97),s=a==="fruto"?.1:.03,l=c=>[r[0]+s*c*c,r[1]+.3*c-s*.4*c*c,r[2]];for(let c=0;c<(t.vivo?34:26);c++){let u=c/34,d=c*We,f=l(u*.8),h=k(.12,.05,u),p=c?nt([O(d),k(.75,2.2,u)-s*5,A(d)]):[0,1,0],v=xe(f,p,h),g=k(.0135,.009,u);n.tubo([[...f,g*.5],[...xe(f,p,h*.35),g],[...xe(v,p,-h*.25),g*.85],[v[0],v[1]-s*.1,v[2],g*.2]],t.vivo?6:5,{col:(m,x)=>Ie(o,we(.45+.35*x+.35*A(m*25+x*31))),dat:[Q.polen,.45,.12,e()]})}n.tubo([0,.4,.8,1].map(c=>[...l(c),k(.017,.004,c*c)]),7,{col:(c,u)=>Ie(o,we(.5+.4*A(c*25+u*40))),dat:[Q.polen,.45,.12,.5]})})},{fructifica:!0}),tejocote:{alto:6.5,semilla:241,tronco:{radio:.17,punta:.01,curva:.1,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"fisurada",col:["#4a4034","#8f806a","#a5957d"],celdas:12,talla:.7,liquen:.7},copa:{perfil:"domo",radio:2.9,base:.28,lobulos:11,puntos:820,finura:34,horqueta:un(4,.5,44)},hoja:{tipo:"simple",largo:.08,ancho:.4,beta:[1.25,.9],dientes:[9,.16],col:["#3a6428","#86a54a"],brillo:.4,trans:.7},ramita:{hojas:62,talla:.14,laterales:7,sub:1,madera:"#7a6a54",angulo:58},follaje:{justo:!0,carta:.92,cada:.32,madera:.045,max:1600},caduca:!0,otono:["#d8a53a","#b5602a"],florece:{dibuja:Ya({id:"tejocote",n:110,talla:.07,desde:.15})},cuerpo:xi({id:"tejocote",n:170,talla:.062,racimo:3,baja:1.3,fuera:.56})}});for(let n in xa)bi[n]&&(bi[n].lejos=xa[n]);var{PI:P0,sin:Do,cos:No,hypot:Ur,sqrt:u3,max:Sm}=Math,I0=P0*2,Qi=9,Lo=3,zr=20,f3=new Ve(1.12,.97,.76),Wf=[["tulipan",-3.7,4.2,1.9,.75,.55,.23,.9,1.2],["lavanda",.2,6.6,1.7,.55,-.05,.42,.85,1.15],["amapola",6,-.8,.95,1.5,.25,.3,.85,1.2],["alcatraz",.95,2.1,.75,.45,.8,.42,.7,.95],["tulipan",2.6,-6.4,1.7,.6,.35,.25,.9,1.15],["amapola",-4.6,-5.6,1.5,.7,-.6,.32,.85,1.2]],R0=[3,3.1],Js=[[-7.6,5.2],[-5.6,2.4],[-3.4,1.2],[-1,.9],[.6,-.6],[2.2,-1.7],[4.6,-1.9],[7.6,-3.4],[9,-4]],d3=([,n,e,t,i,a],o,r,s=1)=>{let l=No(a),c=Do(a),u=(o-n)*l+(r-e)*c,d=-(o-n)*c+(r-e)*l;return Ur(u/t,d/i)<s};function h3(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=a=>(a/zr+.5)*512;t.fillStyle="#000",t.fillRect(0,0,512,512),t.filter="blur(2px)",t.fillStyle="rgb(0,0,255)";for(let[,a,o,r,s,l]of Wf)t.save(),t.translate(i(a),i(o)),t.rotate(l),t.beginPath(),t.ellipse(0,0,r*1.12*512/zr,s*1.2*512/zr,0,0,I0),t.fill(),t.restore();return t.fillStyle="rgb(0,150,0)",t.beginPath(),t.arc(i(-1.7),i(-1.9),1*512/zr,0,I0),t.fill(),t.strokeStyle="rgb(255,0,0)",t.lineWidth=.95*512/zr,t.lineCap=t.lineJoin="round",t.beginPath(),Js.forEach(([a,o],r)=>{let s=Js[r+1];r?s?t.quadraticCurveTo(i(a),i(o),i((a+s[0])/2),i((o+s[1])/2)):t.lineTo(i(a),i(o)):t.moveTo(i(a),i(o))}),t.stroke(),e}function p3(){let n=document.createElement("canvas");n.width=1024,n.height=512;let e=n.getContext("2d"),t=Gt(19);e.lineCap="round";let i=(a,o,r,s,l)=>{if(s<.7||l>9)return;let c=a,u=o,d=r,f=5+(t()*9|0);for(let p=0;p<f;p++){d+=(t()-.5)*.42+(P0/2-d)*.035;let v=c+No(d)*11,g=u+Do(d)*11,m=s*(1-p/f*.32);e.strokeStyle="rgba(28,17,10,.55)",e.lineWidth=m+2.4,e.beginPath(),e.moveTo(c,u+1.5),e.lineTo(v,g+1.5),e.stroke(),e.strokeStyle=`rgb(${150-l*5},${112-l*5},${74-l*4})`,e.lineWidth=m,e.beginPath(),e.moveTo(c,u),e.lineTo(v,g),e.stroke(),c=v,u=g}let h=s*.68;i(c,u,d-.32-t()*.4,h,l+1),i(c,u,d+.32+t()*.4,h,l+1),t()<.4&&i(c,u,d+(t()-.5)*.3,h*.7,l+1)};for(let[a,o]of[[300,15],[345,10],[262,9],[520,5],[640,6],[700,4.4],[430,4],[160,4.4],[800,5],[90,3],[900,3.4]])i(a,-6,P0/2+(t()-.5)*.9,o,o>8?0:4);return e.strokeStyle="rgba(30,14,12,.6)",e.lineWidth=15,e.beginPath(),e.moveTo(560,190),e.bezierCurveTo(600,160,622,226,664,196),e.stroke(),e.strokeStyle="#b06a62",e.lineWidth=9,e.beginPath(),e.moveTo(562,188),e.bezierCurveTo(600,162,622,224,662,195),e.stroke(),e.strokeStyle="rgba(226,160,146,.75)",e.lineWidth=2.6,e.beginPath(),e.moveTo(564,185),e.bezierCurveTo(600,159,622,221,660,192),e.stroke(),n}var m3=`float y=vH/.35+(rp(vec2(w*11.,3.),11.)-.5)*3.,f=fp(vec2(w*46.,h*2.6),46.),mi=fp(vec2(w*190.,h*11.),190.),gr=rp(vec2(w*900.,h*42.),900.);
 // Tierra negra con migaj\xF3n, tierra caf\xE9 y, al fondo, la roca que se va deshaciendo.
 vec3 q=vec3(.036,.024,.016);q=mix(q,vec3(.072,.044,.028),smoothstep(1.,3.4,y));q=mix(q,vec3(.135,.084,.050),smoothstep(5.,7.8,y));q=mix(q,vec3(.165,.132,.094),smoothstep(10.,13.,y));
 alb=q*mix(.55,1.5,f)*mix(.62,1.36,mi)*mix(.80,1.18,gr);
 vec4 pi=piedras(vec2(w*210.,h*3.7),210.),pj=piedras(vec2(w*76.,h*1.35),76.);
 alb=mix(alb,vec3(.17,.145,.115)*mix(.55,1.4,pi.y)*(1.+.4*pi.w),smoothstep(1.,.84,pi.x)*step(.80,pi.z)*smoothstep(1.4,3.,y));
 alb=mix(alb,vec3(.20,.175,.145)*mix(.6,1.3,pj.y)*(1.+.4*pj.w)*mix(.7,1.2,mi),smoothstep(1.,.90,pj.x)*step(mix(.95,.42,smoothstep(7.,12.,y)),pj.z)*smoothstep(5.,8.,y));`;async function Mm(n,{q:e,pausa:t}){C0.fino=e.fino;let i=new pn,a=S0(i,n,{sombra:e.sombra,reflejos:!1,neblina:[1e6,2e6]}),o=[];a.bov.malla.visible=!1,a.pon({hora:10,azimut:-52,era:1,agua:0,dorado:.12});for(let[N,E]of[["pasto",{seco:.03,col:["#43602a","#6a8b3c","#93ad54"]}],["hojarasca",{}],["grava",{col:["#8f8064","#cdbd9c"],base:["#6e604a","#a08e70","#bcab8a"]}],["barro",{col:["#2b1f16","#4c382a","#634d3a"],piedras:160}]])o.push(M0(n,N,E,e.suelo)),await t();let r=w0(n,{lado:zr,semilla:9,ondula:0,menudo:1.6,borde:0,bulto:.03,vega:2.6,hondo:1.5,lagos:[{x:R0[0],z:R0[1],r:2.9,n:5}],plano:[{x:0,z:0,r:20,y:.75}],dibujo:h3(),sotobosque:.12,verdor:[.05,.075,.025,0],escala:[2.6,3,2.2,2.8]},{suelos:o,malla:128,mapa:256});await t();let s=o0(r,{R:Qi,cy:Lo,capas:m3,dibujo:p3()}),l=x0(r,a);i.add(s.suelo,s.cuerpo,l);let c=_0(i,n,{px:64}),u=Gt(77),d=[],f=(N,E,{n:P=1,detalle:_=e.detalle,t:C=[1,1,0,0],sombra:R=!0}={})=>{let I=b0(n,N,{px:e.px,corte:e.px,variantes:P,detalle:_});I.temporada?.value.set(...C);let U=c.siembra(I,E,{lejos:!1,alcance:4e3,celda:60,sombra:R});return U.crece.fill(1),s0(U)},h=(N,E,P,_={})=>({x:N,z:E,y:r.altura(N,E)-.02,giro:u()*I0,talla:P,azar:u(),v:Math.floor(u()*4),..._});f(bi.jacaranda,[h(-1.7,-1.9,.76,{giro:.6})],{t:[.1,1,0,0]}).id="jacaranda",d.push([-1.7,-1.9,.6]),await t(),f(bi.cerezo,[h(4.5,-4.4,.52),h(-6.3,-1.6,.36)],{t:[.05,1,0,0]}).id="cerezo",d.push([4.5,-4.4,.4],[-6.3,-1.6,.3]),await t(),f(bi.bugambilia,[h(-1.2,-7,.62),h(7.1,2.2,.42)],{t:[1,1,0,0]}).id="bugambilia",d.push([-1.2,-7,.9],[7.1,2.2,.6]),await t(),f(bi.rosa,[[-5.5,3.5,.8],[-2.2,2.35,.72],[2,-3.1,.75],[-.6,4.6,.7],[6.3,-4.6,.7]].map(([N,E,P])=>(d.push([N,E,.5]),h(N,E,P)))).id="rosa",await t(),f(bi.girasol,[[-6.6,1.7],[-7,1],[-6.4,.9],[-7.2,.2],[-6.7,2.4],[-7,2.7],[-6.2,.2]].map(([N,E],P)=>(d.push([N,E,.25]),h(N,E,.62+P%3*.08,{giro:.7+u()*.8})))).id="girasol",await t();let p=new Map;for(let N of Wf){let[E,P,_,C,R,I,U,H,L]=N,F=p.get(E)||p.set(E,[]).get(E);for(let G=-C;G<=C;G+=U)for(let j=-R;j<=R;j+=U){let J=G+(u()-.5)*U*.7,W=j+(u()-.5)*U*.7;Ur(J/C,W/R)>1||u()>e.cama||F.push(h(P+J*No(I)-W*Do(I),_+J*Do(I)+W*No(I),H+(L-H)*u()))}}for(let[N,E]of p){let P=bi[N],_=E.filter(C=>r.altura(C.x,C.z)>.05);f({...P,mata:{...P.mata,n:Sm(1,Math.round((P.mata.n||2)*.55))}},_,{detalle:e.detalle*.7}).id=N,await t()}{let N=[];for(let E=0;E<300&&N.length<11;E++){let P=R0[0]+(u()-.5)*4.6,_=R0[1]+(u()-.5)*4.6;r.altura(P,_)>-.28||N.some(C=>Ur(C.x-P,C.z-_)<.62)||N.push(h(P,_,.62+u()*.3,{y:.02}))}N.length&&(f(bi.nenufar,N).id="nenufar"),await t()}let v=(N,E)=>{let P=9;for(let _=0;_<Js.length-1;_++){let[C,R]=Js[_],[I,U]=Js[_+1],H=Math.max(0,Math.min(1,((N-C)*(I-C)+(E-R)*(U-R))/((I-C)**2+(U-R)**2)));P=Math.min(P,Ur(N-C-(I-C)*H,E-R-(U-R)*H))}return P};{let N=[],E=Math.round(1500*e.hierba);for(let P=0;P<E*3&&N.length<E;P++){let _=u()*I0,C=8.25*u3(u()),R=C*Do(_),I=C*No(_);r.altura(R,I)<.1||v(R,I)<.62||Wf.some(U=>d3(U,R,I,1.1))||Ur(R+1.7,I+1.9)<.8||N.push(h(R,I,.42+.34*u()))}f(qa.hierba,N,{sombra:!1}).id="hierba",await t()}c.limpia(),await t();let g=Mr(Qi,{tono:.52}),m=Sr(Qi,"#8fdc9a",{hor:"#f3e3cb",cen:"#69a6d0",aire:.78,piso:-Lo/Qi}),x=wr({R:Qi,cy:Lo,n:320,colores:["#8d6be0","#a98bf0","#7a55cf","#f3b9cc","#ffd9e4"],piso:r.altura}),y=r0({R:Qi,n:64,piso:(N,E)=>Sm(0,r.altura(N,E))});g.position.y=m.position.y=Lo,i.add(g,m,x.o,y.o);let M=new X,S=new X(0,Lo*.5,0),w=new X,b=new Ei,T=9,D=9;return{S:i,R:Qi,cy:Lo,nev:x,B:c,G:r,antes({dt:N,t:E,C:P,cambia:_,giro:C,noche:R,r:I,dpr:U}){a.pon({hora:10+10.4*R,azimut:-52+C*180/P0-48*R,dorado:.12}),M.set(-a.dir.x/a.dir.y,0,-a.dir.z/a.dir.y),rn.cieloA.value.multiply(f3),l0(a,R,1.35),s.sol(a),i.environmentIntensity=1.9+R*2,_&&(T=C,c.reparte(P,M,null)),(D+=N)>(I>200?.03:.12)&&(D=0,a.sigue(S,Qi*.95)),m.userData.u.noche.value=R,m.userData.u.rp.value=I*U,m.userData.u.t.value=E,g.rotation.y=C,x.u.px.value=I*.042*U,x.u.luz.value.setScalar(1.7-1.3*R),x.mueve(N,E),y.u.t.value=E,y.u.noche.value=R,y.u.px.value=I*.05*U},mira(){},agita:N=>x.agita(N),ancla(N,E=w){let P=c.grupos.find(R=>R.id===N);if(!P)return null;let _=0,C=1e9;for(let R=0;R<P.n;R++){let I=-P.z[R]*No(T)-P.x[R]*Do(T);I<C&&(C=I,_=R)}return E.set(P.x[_],P.y[_]+P.alto*P.t[_]*.78,P.z[_])},tapa(N,E,P){let _=4.4*Qi;b.origin.set(_*.98*Do(P),Lo+_*.2,_*.98*No(P)),b.direction.copy(E).sub(b.origin);let C=b.direction.length();b.direction.divideScalar(C);let R=c.toca(b,null,{chicas:!1,vale:I=>I.id!==N&&I.id!=="hierba"});return!!R&&R.t<C-.4},toca(N){let E=null;for(let _=0;_<Qi*8;_+=.12)if(w.copy(N.direction).multiplyScalar(_).add(N.origin),Ur(w.x,w.z)<8.3&&w.y<Math.max(0,r.altura(w.x,w.z))){E=w.clone();break}let P=c.toca(N,E,{vale:_=>_.id!=="hierba"});return P&&{id:P.g.id,planta:!0}}}}var{max:wm,min:g3,sqrt:v3}=Math;function Am(n,e,{minimo:t=.6,lento:i=.0245}={}){let a=0,o=0,r=0,s=i,l=null,c=!0,u=globalThis.requestAnimationFrame?[]:null,d=0,f={pr:n,ligero:!1,cuadro:m},h=x=>{u&&(d&&u.push((x-d)/1e3),d=x,u.length<90&&requestAnimationFrame(h))};u&&requestAnimationFrame(h);let p=()=>{c=!0,r=0,e(f)},v=()=>f.ligero?t*.7:t,g=x=>{f.pr=wm(v(),f.pr*(x<.036?.86:wm(.6,v3(.019/x)))),p()};function m(x){if(u){let M=u.sort((S,w)=>S-w)[1];u.length>5&&M>.029&&M<.037&&(s=.045),u=null}if(!(x>0)||(a+=g3(x,.3),++o<5||o<45&&a<.9))return;let y=a/o;if(a=o=0,c){c=!1;return}if(y<=s){r=0,l=null;return}if(!(!l&&++r<2&&y<.09)){if(l&&y>l.m*.93){if(l.pr&&++l.pasos<3&&f.pr>v()+.01)return g(y);if(l.pr){if(f.pr=l.pr,!f.ligero)return f.ligero=!0,l={m:y},p()}else if(y>.045){l=null;return}else f.ligero=!1;return l=null,s=y*1.3,p()}f.pr>v()+.01?(l={m:y,pr:f.pr,pasos:0},g(y)):f.ligero?(l=null,s=y*1.3):(l={m:y},f.ligero=!0,p())}}return f}var{PI:L0,abs:Fr,atan2:x3,exp:$s,hypot:b3,max:ea,min:Ks,sin:_3}=Math,Tm=L0*2,y3=L0/180,Em=n=>(n=(n+L0)%Tm,(n<0?n+Tm:n)-L0),S3=[{sombra:1024,suelo:256,px:224,hierba:.35,variantes:1,fino:.45,detalle:.62,cama:.55,nubes:1024},{sombra:1024,suelo:256,px:288,hierba:.6,variantes:1,fino:.7,detalle:.8,cama:.8,nubes:1024},{sombra:2048,suelo:512,px:384,hierba:1,variantes:2,fino:1,detalle:1,cama:1,nubes:2048}],M3={meridiano:(n,e,t,i)=>dm(n,i.tierra,{nubesPx:e.nubes}),mesozoico:(n,e,t,i)=>lm(n,{q:e,pausa:t,ligeros:i.ligeros}),botanica:(n,e,t)=>Mm(n,{q:e,pausa:t})};async function w3({lienzo:n,mundos:e,nivel:t=2,calma:i=!1,rutas:a,al:o}){let r=S3[t],s=Rp(n,{nivel:t,calma:i}),l={},c=s.Q,u=new X,d={},f=!1,h=null,p=0,v=!1,g=0,m=0,x=0,y=0,M=(R=2.5)=>p=ea(p,s.t+R),S=Am(1,R=>{s.calidad(R.pr),s.turnos=R.ligero||!t});for(let[R,I]of e.entries()){let U=s.agrega(I.el,I.tinte);Object.assign(U,{id:I.id,mano:I.giro||0,meta:null,incM:0,ve:0,veM:0,fase:R*1.9,vaiven:1,quieta:0,espera:0}),l[I.id]=U,w(U)}function w(R){let I=null,U=!1,H=R.el;H.addEventListener("pointerdown",F=>{F.button||I||(U=!1,I={id:F.pointerId,x:F.clientX,y:F.clientY,x0:F.clientX,y0:F.clientY,t:F.timeStamp,v:0,anda:!1})}),H.addEventListener("pointermove",F=>{if(!I||F.pointerId!==I.id)return;let G=F.clientX-I.x,j=F.clientY-I.y,J=ea(4,F.timeStamp-I.t)/1e3;if(!I.anda){if(b3(F.clientX-I.x0,F.clientY-I.y0)<7)return;I.anda=!0,H.setPointerCapture(I.id),H.classList.add("girando"),R.meta=null,R.vel=0}let W=1.15/R.r;R.mano-=G*W,(F.pointerType==="mouse"||h)&&(R.incM=ea(-.06,Ks(.42,R.incM+j*W*.5))),R.inc=R.incM,I.v+=(-G*W/J-I.v)*.4,I.x=F.clientX,I.y=F.clientY,I.t=F.timeStamp,R.vaiven=0,R.espera=14,M()});let L=F=>{!I||F.pointerId!==I.id||(I.anda&&(U=F.type==="pointerup",R.vel=i||F.timeStamp-I.t>90?0:ea(-3.6,Ks(3.6,I.v*.8)),H.classList.remove("girando"),M(4)),I=null)};H.addEventListener("pointerup",L),H.addEventListener("pointercancel",L),H.addEventListener("click",F=>{U&&(F.stopImmediatePropagation(),F.preventDefault(),U=!1)},!0),H.addEventListener("keydown",F=>{let G={ArrowLeft:-1,ArrowRight:1}[F.key];G&&(F.preventDefault(),R.meta=null,R.vaiven=0,R.espera=14,i?R.mano+=G*.3:R.vel+=G*1.3,M(4))})}function b(){let R=n.getBoundingClientRect();for(let I of c){let U=I.el.getBoundingClientRect(),H=(U.left+U.right)/2-R.left,L=(U.top+U.bottom)/2-R.top,F=U.width/2;Fr(H-I.x)+Fr(L-I.y)+Fr(F-I.r)>.05&&M(.3),I.x=H,I.y=L,I.r=ea(2,F)}}function T(R){for(let I of c){if(I.vel*=$s(-R*1.7),Fr(I.vel)<.004&&(I.vel=0),I.mano+=I.vel*R,I.meta!==null){let H=Em(I.meta()-I.mano);I.mano+=i?H:H*(1-$s(-R*2.6)),I.quieta=1}else I.quieta=ea(0,I.quieta-R*.6);!i&&I.id==="meridiano"&&(I.mano+=R*-.045*(1-I.quieta)),I.espera=ea(0,I.espera-R);let U=i||I.meta!==null||I.espera?null:I.m?.paso?.()??null;if(U!==null){let H=Em(U+.72-I.mano)*(1-$s(-R*.6));I.mano+=ea(-.24*R,Ks(.24*R,H))}I.vaiven=I.meta===null?Ks(1,I.vaiven+R*.12):ea(0,I.vaiven-R),I.inc+=(I.incM-I.inc)*(1-$s(-R*3)),I.giro=I.mano+(i||I.id==="meridiano"?0:_3(s.t*.21+I.fase)*.17*I.vaiven)}x+=(y-x)*(1-$s(-R*7)),s.L.u.velo.value=x}function D(R){m=requestAnimationFrame(D);let I=(R-g)/1e3,U=s.t<p;if(I<(U?.007:.022))return;g=R,b();let H=Ks(.05,ea(.001,I));T(H),s.cuadro(H),o.cambia?.(),U&&f&&S.cuadro(I)}let N=R=>{R!==v&&(v=R,cancelAnimationFrame(m),R&&(g=performance.now(),m=requestAnimationFrame(D)))};new ResizeObserver(()=>{s.mide(),M()}).observe(n),s.mide(),b();let E=()=>new Promise(R=>setTimeout(R));n.addEventListener("webglcontextlost",R=>{R.preventDefault(),N(!1),o.falla?.()});async function P(){for(let R of c){R.haciendo=!0;try{let I=await M3[R.id](s.R,r,E,a);await E(),s.toma(Object.assign(R,{m:I})),R.m=null,I.S.environment=s.entornos[0],await s.R.compileAsync(I.S,s.C),R.m=I,R.listo=!0,R.veM=1,M(1.5),o.listo(R.id)}catch(I){console.warn("No se pudo armar la esfera "+R.id,I),R.m=null}finally{R.haciendo=!1}await new Promise(I=>setTimeout(I,60))}try{await l.mesozoico?.m?.animales()}catch(R){console.warn("El bosque se queda sin dinosaurios por ahora",R.message)}f=!0,t||(s.turnos=!0),o.completo?.()}function _(R,I,U,H,L){let F=0,G=1e9;for(let j of[0,.22,-.22,.45,-.45,.7,-.7,.95,-.95,1.2,-1.2]){let J=(R.m.tapa(I,U,H+j)?3:0)+Fr(j)*.7+Fr(j-L)*.5;J<G&&(G=J,F=j)}return F}return{G:s,Q:l,anda:N,construye:P,foco(R){h=R;for(let I of c)I.incM=I.id===R?.055:0,I.id!==R&&(I.meta=null);M(2)},lampara(R,I){s.lampara(R?1:0,I),M(4)},agita(R,I=1){l[R]?.m?.agita(I),M(9)},mira(R,I){let U=l[R];if(!U?.m)return;if(M(4),U.vel=0,Array.isArray(I)){let F=I[1]*y3;U.meta=()=>F;return}let H=0,L=0;U.meta=()=>{let F=U.m.ancla(I,u);if(!F)return U.mano;let G=x3(F.x,F.z);return s.t>=L&&(L=s.t+1.2,H=_(U,I,F,G,H)),G+H},U.m.mira?.(6),U.m.llama?.(I)},suelta(R){let I=l[R];I&&(I.meta=null)},punto(R,I){let U=l[R];if(!U?.m)return null;if(Array.isArray(I)){let G=U.m.lugar(...I,u),j=s.proyecta(U,G),J=U.m.frente(...I,s.C);return{x:j.x,y:j.y,fuera:J<.22}}let H=U.m.ancla(I,u);if(!H)return null;let L=d[I]||={t:-1,si:!1};s.t>L.t&&(L.t=s.t+.35,L.si=U.m.tapa(I,H,U.giro));let F=s.proyecta(U,H);return{x:F.x,y:F.y,fuera:L.si}},toca(R,I,U){let H=l[R];return H?.m?(M(3),b(),H.m.toca(s.rayo(H,I,U),24/H.r*H.m.R*.6)):null},entra(R,I){s.L.u.veloC.value.set(I),M(3),setTimeout(()=>y=1,i?0:420)},vuelve(){y=x=0,M()}}}globalThis.VITRINA=w3;})();
