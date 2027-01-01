(()=>{var E1=Object.defineProperty;var Ud=(n,e)=>{for(var t in e)E1(n,t,{get:e[t],enumerable:!0})};var Sh=0,qu=1,Mh=2;var Ro=1,wh=2,Fr=3,ni=0,tn=1,_n=2,pi=0,zr=1,ju=2,Xu=3,Yu=4,Aa=5;var Po=100,Ah=101,Th=102,Eh=103,Ch=104,Cc=200,Bi=201,Rh=202,Ph=203,Zu=204,Ta=205,Ih=206,Lh=207,Dh=208,Nh=209,Uh=210,Fh=211,zh=212,Oh=213,Bh=214,$l=0,Kl=1,Ql=2,Sr=3,ec=4,tc=5,nc=6,ic=7,Rc=0,kh=1,Vh=2,Ai=0,Ju=1,$u=2,Ku=3,Qu=4,ef=5,tf=6,nf=7,Uu="attached",Gh="detached",af=300,Io=301,Or=302,Pc=303,Ic=304,on=1e3,$i=1001,ac=1002,gn=1003,Hh=1004;var Os=1005;var qt=1006,Lc=1007;var kt=1008;var mn=1009,of=1010,rf=1011,Br=1012,Dc=1013,ki=1014,mi=1015,qn=1016,Nc=1017,Uc=1018,Lo=1020,sf=35902,lf=35899,cf=1021,uf=1022,Dn=1023,ba=1026,Ea=1027,Ja=1028,Fc=1029,$a=1030,zc=1031;var Oc=1033,Bs=33776,ks=33777,Vs=33778,Gs=33779,Bc=35840,kc=35841,Vc=35842,Gc=35843,Hc=36196,Wc=37492,qc=37496,jc=37488,Xc=37489,Hs=37490,Yc=37491,Zc=37808,Jc=37809,$c=37810,Kc=37811,Qc=37812,e0=37813,t0=37814,n0=37815,i0=37816,a0=37817,o0=37818,r0=37819,s0=37820,l0=37821,c0=36492,u0=36494,f0=36495,d0=36283,h0=36284,Ws=36285,p0=36286;var bs=2300,oc=2301,Zl=2302,Fu=2303,zu=2400,Ou=2401,Bu=2402;var Wh=3200,qs=3201;var js=0,qh=1,Vi="",an="srgb",_a="srgb-linear",_s="linear",jt="srgb";var Jl=7680;var jh=519,Xh=512,Yh=513,Zh=514,ff=515,Jh=516,$h=517,df=518,hf=519,Kh=35044,m0=35048;var Ca="300 es",Si=2e3,Mr=2001;function C1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function R1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qh(){let n=ys("canvas");return n.style.display="block",n}var Fd={},wr=null;function pf(...n){let e="THREE."+n.shift();wr?wr("log",e,...n):console.log(e,...n)}function ep(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function pt(...n){n=ep(n);let e="THREE."+n.shift();if(wr)wr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=ep(n);let e="THREE."+n.shift();if(wr)wr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wo(...n){let e=n.join(" ");e in Fd||(Fd[e]=!0,pt(...n))}function tp(n,e,t){return new Promise(function(i,a){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var np={[$l]:$l,[Ql]:nc,[ec]:ec,[Sr]:tc,[Kl]:Kl,[nc]:Ql,[ic]:ic,[tc]:Sr},Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let o=a.indexOf(t);o!==-1&&a.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let o=0,r=a.length;o<r;o++)a[o].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zd=1234567,vs=Math.PI/180,Ar=180/Math.PI;function Do(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function bt(n,e,t){return Math.max(e,Math.min(t,n))}function mf(n,e){return(n%e+e)%e}function P1(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function I1(n,e,t){return n!==e?(t-n)/(e-n):0}function xs(n,e,t){return(1-t)*n+t*e}function L1(n,e,t,i){return xs(n,e,1-Math.exp(-t*i))}function D1(n,e=1){return e-Math.abs(mf(n,e*2)-e)}function N1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function U1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function F1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function z1(n,e){return n+Math.random()*(e-n)}function O1(n){return n*(.5-Math.random())}function B1(n){n!==void 0&&(zd=n);let e=zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function k1(n){return n*vs}function V1(n){return n*Ar}function G1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function H1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function W1(n,e,t,i,a){let o=Math.cos,r=Math.sin,s=o(t/2),l=r(t/2),c=o((e+i)/2),u=r((e+i)/2),d=o((e-i)/2),f=r((e-i)/2),p=o((i-e)/2),h=r((i-e)/2);switch(a){case"XYX":n.set(s*u,l*d,l*f,s*c);break;case"YZY":n.set(l*f,s*u,l*d,s*c);break;case"ZXZ":n.set(l*d,l*f,s*u,s*c);break;case"XZX":n.set(s*u,l*h,l*p,s*c);break;case"YXY":n.set(l*p,s*u,l*h,s*c);break;case"ZYZ":n.set(l*h,l*p,s*u,s*c);break;default:pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function vf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ip(n,e){if(e.constructor===Float32Array)return n;let t=vf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ap(n,e){if(e.constructor===Float32Array)return n;let t=vf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var na={DEG2RAD:vs,RAD2DEG:Ar,generateUUID:Do,clamp:bt,euclideanModulo:mf,mapLinear:P1,inverseLerp:I1,lerp:xs,damp:L1,pingpong:D1,smoothstep:N1,smootherstep:U1,randInt:F1,randFloat:z1,randFloatSpread:O1,seededRandom:B1,degToRad:k1,radToDeg:V1,isPowerOfTwo:G1,ceilPowerOfTwo:H1,floorPowerOfTwo:gf,setQuaternionFromProperEuler:W1,normalize:ap,denormalize:ip},Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*a+e.x,this.y=o*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,o,r,s){let l=i[a+0],c=i[a+1],u=i[a+2],d=i[a+3],f=o[r+0],p=o[r+1],h=o[r+2],v=o[r+3];if(d!==v||l!==f||c!==p||u!==h){let g=l*f+c*p+u*h+d*v;g<0&&(f=-f,p=-p,h=-h,v=-v,g=-g);let m=1-s;if(g<.9995){let b=Math.acos(g),M=Math.sin(b);m=Math.sin(m*b)/M,s=Math.sin(s*b)/M,l=l*m+f*s,c=c*m+p*s,u=u*m+h*s,d=d*m+v*s}else{l=l*m+f*s,c=c*m+p*s,u=u*m+h*s,d=d*m+v*s;let b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,a,o,r){let s=i[a],l=i[a+1],c=i[a+2],u=i[a+3],d=o[r],f=o[r+1],p=o[r+2],h=o[r+3];return e[t]=s*h+u*d+l*p-c*f,e[t+1]=l*h+u*f+c*d-s*p,e[t+2]=c*h+u*p+s*f-l*d,e[t+3]=u*h-s*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,o=e._z,r=e._order,s=Math.cos,l=Math.sin,c=s(i/2),u=s(a/2),d=s(o/2),f=l(i/2),p=l(a/2),h=l(o/2);switch(r){case"XYZ":this._x=f*u*d+c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d-f*p*h;break;case"YXZ":this._x=f*u*d+c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d+f*p*h;break;case"ZXY":this._x=f*u*d-c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d-f*p*h;break;case"ZYX":this._x=f*u*d-c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d+f*p*h;break;case"YZX":this._x=f*u*d+c*p*h,this._y=c*p*d+f*u*h,this._z=c*u*h-f*p*d,this._w=c*u*d-f*p*h;break;case"XZY":this._x=f*u*d-c*p*h,this._y=c*p*d-f*u*h,this._z=c*u*h+f*p*d,this._w=c*u*d+f*p*h;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],o=t[8],r=t[1],s=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+s+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(o-c)*p,this._z=(r-a)*p}else if(i>s&&i>d){let p=2*Math.sqrt(1+i-s-d);this._w=(u-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(o+c)/p}else if(s>d){let p=2*Math.sqrt(1+s-i-d);this._w=(o-c)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-s);this._w=(r-a)/p,this._x=(o+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,o=e._z,r=e._w,s=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*s+a*c-o*l,this._y=a*u+r*l+o*s-i*c,this._z=o*u+r*c+i*l-a*s,this._w=r*u-i*s-a*l-o*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,o=e._z,r=e._w,s=this.dot(e);s<0&&(i=-i,a=-a,o=-o,r=-r,s=-s);let l=1-t;if(s<.9995){let c=Math.acos(s),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*a,this.y=o[1]*t+o[4]*i+o[7]*a,this.z=o[2]*t+o[5]*i+o[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*a+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*a+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*a+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*a+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,o=e.x,r=e.y,s=e.z,l=e.w,c=2*(r*a-s*i),u=2*(s*t-o*a),d=2*(o*i-r*t);return this.x=t+l*c+r*d-s*u,this.y=i+l*u+s*c-o*d,this.z=a+l*d+o*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*a,this.y=o[1]*t+o[5]*i+o[9]*a,this.z=o[2]*t+o[6]*i+o[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,o=e.z,r=t.x,s=t.y,l=t.z;return this.x=a*l-o*s,this.y=o*r-i*l,this.z=i*s-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fu.copy(this).projectOnVector(e),this.sub(fu)}reflect(e){return this.sub(fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fu=new j,Od=new rn,xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,a,o,r,s,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,o,r,s,l,c)}set(e,t,i,a,o,r,s,l,c){let u=this.elements;return u[0]=e,u[1]=a,u[2]=s,u[3]=t,u[4]=o,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,o=this.elements,r=i[0],s=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],h=i[8],v=a[0],g=a[3],m=a[6],b=a[1],M=a[4],w=a[7],_=a[2],y=a[5],x=a[8];return o[0]=r*v+s*b+l*_,o[3]=r*g+s*M+l*y,o[6]=r*m+s*w+l*x,o[1]=c*v+u*b+d*_,o[4]=c*g+u*M+d*y,o[7]=c*m+u*w+d*x,o[2]=f*v+p*b+h*_,o[5]=f*g+p*M+h*y,o[8]=f*m+p*w+h*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*s*c-i*o*u+i*s*l+a*o*c-a*r*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=u*r-s*c,f=s*l-u*o,p=c*o-r*l,h=t*d+i*f+a*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/h;return e[0]=d*v,e[1]=(a*c-u*i)*v,e[2]=(s*i-a*r)*v,e[3]=f*v,e[4]=(u*t-a*l)*v,e[5]=(a*o-s*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(r*t-i*o)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,o,r,s){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*s)+r+e,-a*c,a*l,-a*(-c*r+l*s)+s+t,0,0,1),this}scale(e,t){return wo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(du.makeScale(e,t)),this}rotate(e){return wo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(du.makeRotation(-e)),this}translate(e,t){return wo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},du=new xt,Bd=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q1(){let n={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(a,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===jt&&(a.r=xa(a.r),a.g=xa(a.g),a.b=xa(a.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[o].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===jt&&(a.r=yr(a.r),a.g=yr(a.g),a.b=yr(a.b))),a},workingToColorSpace:function(a,o){return this.convert(a,this.workingColorSpace,o)},colorSpaceToWorking:function(a,o){return this.convert(a,o,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Vi?_s:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,o=this.workingColorSpace){return a.fromArray(this.spaces[o].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,o,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_a]:{primaries:e,whitePoint:i,transfer:_s,toXYZ:Bd,fromXYZ:kd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:jt,toXYZ:Bd,fromXYZ:kd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var Nt=q1();function xa(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var or,rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{or===void 0&&(or=ys("canvas")),or.width=e.width,or.height=e.height;let a=or.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=or}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),o=a.data;for(let r=0;r<o.length;r++)o[r]=xa(o[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xa(t[i]/255)*255):t[i]=xa(t[i]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},j1=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Do(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let o;if(Array.isArray(a)){o=[];for(let r=0,s=a.length;r<s;r++)a[r].isDataTexture?o.push(hu(a[r].image)):o.push(hu(a[r]))}else o=hu(a);i.url=o}return t||(e.images[this.uuid]=i),i}};function hu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}var X1=0,pu=new j,vn=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=$i,a=$i,o=qt,r=kt,s=Dn,l=mn,c=n.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Do(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pu).x}get height(){return this.source.getSize(pu).y}get depth(){return this.source.getSize(pu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case on:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case on:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=af;vn.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,o,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],h=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(h-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(h+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,w=(p+1)/2,_=(m+1)/2,y=(u+f)/4,x=(d+v)/4,A=(h+g)/4;return M>w&&M>_?M<.01?(i=0,a=.707106781,o=.707106781):(i=Math.sqrt(M),a=y/i,o=x/i):w>_?w<.01?(i=.707106781,a=0,o=.707106781):(a=Math.sqrt(w),i=y/a,o=A/a):_<.01?(i=.707106781,a=.707106781,o=0):(o=Math.sqrt(_),i=x/o,a=A/o),this.set(i,a,o,t),this}let b=Math.sqrt((g-h)*(g-h)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(g-h)/b,this.y=(d-v)/b,this.z=(f-u)/b,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=new vn({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,o=this.textures.length;a<o;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends sc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Er=class extends vn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=gn,this.minFilter=gn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ss=class extends Yt{constructor(e=1,t=1,i=1,a={}){super(e,t,a),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Er(null,e,t,i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}},lc=class extends vn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=gn,this.minFilter=gn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ct=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,a,o,r,s,l,c,u,d,f,p,h,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,o,r,s,l,c,u,d,f,p,h,v,g)}set(e,t,i,a,o,r,s,l,c,u,d,f,p,h,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=a,m[1]=o,m[5]=r,m[9]=s,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=h,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/rr.setFromMatrixColumn(e,0).length(),o=1/rr.setFromMatrixColumn(e,1).length(),r=1/rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,o=e.z,r=Math.cos(i),s=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let f=r*u,p=r*d,h=s*u,v=s*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+h*c,t[5]=f-v*c,t[9]=-s*l,t[2]=v-f*c,t[6]=h+p*c,t[10]=r*l}else if(e.order==="YXZ"){let f=l*u,p=l*d,h=c*u,v=c*d;t[0]=f+v*s,t[4]=h*s-p,t[8]=r*c,t[1]=r*d,t[5]=r*u,t[9]=-s,t[2]=p*s-h,t[6]=v+f*s,t[10]=r*l}else if(e.order==="ZXY"){let f=l*u,p=l*d,h=c*u,v=c*d;t[0]=f-v*s,t[4]=-r*d,t[8]=h+p*s,t[1]=p+h*s,t[5]=r*u,t[9]=v-f*s,t[2]=-r*c,t[6]=s,t[10]=r*l}else if(e.order==="ZYX"){let f=r*u,p=r*d,h=s*u,v=s*d;t[0]=l*u,t[4]=h*c-p,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=p*c-h,t[2]=-c,t[6]=s*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,p=r*c,h=s*l,v=s*c;t[0]=l*u,t[4]=v-f*d,t[8]=h*d+p,t[1]=d,t[5]=r*u,t[9]=-s*u,t[2]=-c*u,t[6]=p*d+h,t[10]=f-v*d}else if(e.order==="XZY"){let f=r*l,p=r*c,h=s*l,v=s*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=r*u,t[9]=p*d-h,t[2]=h*d-p,t[6]=s*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y1,e,Z1)}lookAt(e,t,i){let a=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Ba.crossVectors(i,ci),Ba.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Ba.crossVectors(i,ci)),Ba.normalize(),Sl.crossVectors(ci,Ba),a[0]=Ba.x,a[4]=Sl.x,a[8]=ci.x,a[1]=Ba.y,a[5]=Sl.y,a[9]=ci.y,a[2]=Ba.z,a[6]=Sl.z,a[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,o=this.elements,r=i[0],s=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],h=i[2],v=i[6],g=i[10],m=i[14],b=i[3],M=i[7],w=i[11],_=i[15],y=a[0],x=a[4],A=a[8],F=a[12],L=a[1],E=a[5],D=a[9],S=a[13],C=a[2],R=a[6],P=a[10],N=a[14],V=a[3],T=a[7],U=a[11],O=a[15];return o[0]=r*y+s*L+l*C+c*V,o[4]=r*x+s*E+l*R+c*T,o[8]=r*A+s*D+l*P+c*U,o[12]=r*F+s*S+l*N+c*O,o[1]=u*y+d*L+f*C+p*V,o[5]=u*x+d*E+f*R+p*T,o[9]=u*A+d*D+f*P+p*U,o[13]=u*F+d*S+f*N+p*O,o[2]=h*y+v*L+g*C+m*V,o[6]=h*x+v*E+g*R+m*T,o[10]=h*A+v*D+g*P+m*U,o[14]=h*F+v*S+g*N+m*O,o[3]=b*y+M*L+w*C+_*V,o[7]=b*x+M*E+w*R+_*T,o[11]=b*A+M*D+w*P+_*U,o[15]=b*F+M*S+w*N+_*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],o=e[12],r=e[1],s=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],h=e[3],v=e[7],g=e[11],m=e[15],b=l*p-c*f,M=s*p-c*d,w=s*f-l*d,_=r*p-c*u,y=r*f-l*u,x=r*d-s*u;return t*(v*b-g*M+m*w)-i*(h*b-g*_+m*y)+a*(h*M-v*_+m*x)-o*(h*w-v*y+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],o=e[1],r=e[5],s=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-s*c)-i*(o*u-s*l)+a*(o*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],h=e[12],v=e[13],g=e[14],m=e[15],b=t*s-i*r,M=t*l-a*r,w=t*c-o*r,_=i*l-a*s,y=i*c-o*s,x=a*c-o*l,A=u*v-d*h,F=u*g-f*h,L=u*m-p*h,E=d*g-f*v,D=d*m-p*v,S=f*m-p*g,C=b*S-M*D+w*E+_*L-y*F+x*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=(s*S-l*D+c*E)*R,e[1]=(a*D-i*S-o*E)*R,e[2]=(v*x-g*y+m*_)*R,e[3]=(f*y-d*x-p*_)*R,e[4]=(l*L-r*S-c*F)*R,e[5]=(t*S-a*L+o*F)*R,e[6]=(g*w-h*x-m*M)*R,e[7]=(u*x-f*w+p*M)*R,e[8]=(r*D-s*L+c*A)*R,e[9]=(i*L-t*D-o*A)*R,e[10]=(h*y-v*w+m*b)*R,e[11]=(d*w-u*y-p*b)*R,e[12]=(s*F-r*E-l*A)*R,e[13]=(t*E-i*F+a*A)*R,e[14]=(v*M-h*_-g*b)*R,e[15]=(u*_-d*M+f*b)*R,this}scale(e){let t=this.elements,i=e.x,a=e.y,o=e.z;return t[0]*=i,t[4]*=a,t[8]*=o,t[1]*=i,t[5]*=a,t[9]*=o,t[2]*=i,t[6]*=a,t[10]*=o,t[3]*=i,t[7]*=a,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),o=1-i,r=e.x,s=e.y,l=e.z,c=o*r,u=o*s;return this.set(c*r+i,c*s-a*l,c*l+a*s,0,c*s+a*l,u*s+i,u*l-a*r,0,c*l-a*s,u*l+a*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,o,r){return this.set(1,i,o,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,o=t._x,r=t._y,s=t._z,l=t._w,c=o+o,u=r+r,d=s+s,f=o*c,p=o*u,h=o*d,v=r*u,g=r*d,m=s*d,b=l*c,M=l*u,w=l*d,_=i.x,y=i.y,x=i.z;return a[0]=(1-(v+m))*_,a[1]=(p+w)*_,a[2]=(h-M)*_,a[3]=0,a[4]=(p-w)*y,a[5]=(1-(f+m))*y,a[6]=(g+b)*y,a[7]=0,a[8]=(h+M)*x,a[9]=(g-b)*x,a[10]=(1-(f+v))*x,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let r=rr.set(a[0],a[1],a[2]).length(),s=rr.set(a[4],a[5],a[6]).length(),l=rr.set(a[8],a[9],a[10]).length();o<0&&(r=-r),Di.copy(this);let c=1/r,u=1/s,d=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=d,Di.elements[9]*=d,Di.elements[10]*=d,t.setFromRotationMatrix(Di),i.x=r,i.y=s,i.z=l,this}makePerspective(e,t,i,a,o,r,s=Si,l=!1){let c=this.elements,u=2*o/(t-e),d=2*o/(i-a),f=(t+e)/(t-e),p=(i+a)/(i-a),h,v;if(l)h=o/(r-o),v=r*o/(r-o);else if(s===Si)h=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(s===Mr)h=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,o,r,s=Si,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-a),f=-(t+e)/(t-e),p=-(i+a)/(i-a),h,v;if(l)h=1/(r-o),v=r/(r-o);else if(s===Si)h=-2/(r-o),v=-(r+o)/(r-o);else if(s===Mr)h=-1/(r-o),v=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=h,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},rr=new j,Di=new ct,Y1=new j(0,0,0),Z1=new j(1,1,1),Ba=new j,Sl=new j,ci=new j,Vd=new ct,Gd=new rn,Mi=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,o=a[0],r=a[4],s=a[8],l=a[1],c=a[5],u=a[9],d=a[2],f=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(bt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-u,p),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},J1=0,Hd=new j,sr=new rn,da=new ct,Ml=new j,cs=new j,$1=new j,K1=new rn,Wd=new j(1,0,0),qd=new j(0,1,0),jd=new j(0,0,1),Xd={type:"added"},Q1={type:"removed"},lr={type:"childadded",child:null},mu={type:"childremoved",child:null},Ln=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=Do(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new j,t=new Mi,i=new rn,a=new j(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ct},normalMatrix:{value:new xt}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Wd,e)}rotateY(e){return this.rotateOnAxis(qd,e)}rotateZ(e){return this.rotateOnAxis(jd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wd,e)}translateY(e){return this.translateOnAxis(qd,e)}translateZ(e){return this.translateOnAxis(jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(da.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ml.copy(e):Ml.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?da.lookAt(cs,Ml,this.up):da.lookAt(Ml,cs,this.up),this.quaternion.setFromRotationMatrix(da),a&&(da.extractRotation(a.matrixWorld),sr.setFromRotationMatrix(da),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xd),lr.child=e,this.dispatchEvent(lr),lr.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q1),mu.child=e,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),da.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),da.multiply(e.parent.matrixWorld)),e.applyMatrix4(da),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xd),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let o=0,r=a.length;o<r;o++)a[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e,$1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,K1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,a=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*a,o[13]+=i-o[1]*t-o[5]*i-o[9]*a,o[14]+=a-o[2]*t-o[6]*i-o[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(s=>({...s})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function o(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=o(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(o(e.materials,this.material[l]));a.material=s}else a.material=o(e.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];a.animations.push(o(e.animations,l))}}if(t){let s=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),d=r(e.shapes),f=r(e.skeletons),p=r(e.animations),h=r(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),h.length>0&&(i.nodes=h)}return i.object=a,i;function r(s){let l=[];for(let c in s){let u=s[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new j(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,o=null,r=null,s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,h=.005;c.inputState.pinching&&f>p+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&o!==null&&(a=o),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return s!==null&&(s.visible=a!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ka={h:0,s:0,l:0},wl={h:0,s:0,l:0};function gu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=Nt.workingColorSpace){if(e=mf(e,1),t=bt(t,0,1),i=bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=gu(r,o,e+1/3),this.g=gu(r,o,e),this.b=gu(r,o,e-1/3)}return Nt.colorSpaceToWorking(this,a),this}setStyle(e,t=an){function i(o){o!==void 0&&parseFloat(o)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=a[1],s=a[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=a[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let i=op[e.toLowerCase()];return i!==void 0?this.setHex(i,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return Nt.workingToColorSpace(Wn.copy(this),e),Math.round(bt(Wn.r*255,0,255))*65536+Math.round(bt(Wn.g*255,0,255))*256+Math.round(bt(Wn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Wn.copy(this),t);let i=Wn.r,a=Wn.g,o=Wn.b,r=Math.max(i,a,o),s=Math.min(i,a,o),l,c,u=(s+r)/2;if(s===r)l=0,c=0;else{let d=r-s;switch(c=u<=.5?d/(r+s):d/(2-r-s),r){case i:l=(a-o)/d+(a<o?6:0);break;case a:l=(o-i)/d+2;break;case o:l=(i-a)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=an){Nt.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,i=Wn.g,a=Wn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(ka),this.setHSL(ka.h+e,ka.s+t,ka.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ka),e.getHSL(wl);let i=xs(ka.h,wl.h,t),a=xs(ka.s,wl.s,t),o=xs(ka.l,wl.l,t);return this.setHSL(i,a,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*a,this.g=o[1]*t+o[4]*i+o[7]*a,this.b=o[2]*t+o[5]*i+o[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new ke;ke.NAMES=op;var Ms=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},un=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new j,ha=new j,vu=new j,pa=new j,cr=new j,ur=new j,Yd=new j,xu=new j,bu=new j,_u=new j,yu=new ut,Su=new ut,Mu=new ut,Wa=class n{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Ni.subVectors(e,t),a.cross(Ni);let o=a.lengthSq();return o>0?a.multiplyScalar(1/Math.sqrt(o)):a.set(0,0,0)}static getBarycoord(e,t,i,a,o){Ni.subVectors(a,t),ha.subVectors(i,t),vu.subVectors(e,t);let r=Ni.dot(Ni),s=Ni.dot(ha),l=Ni.dot(vu),c=ha.dot(ha),u=ha.dot(vu),d=r*c-s*s;if(d===0)return o.set(0,0,0),null;let f=1/d,p=(c*l-s*u)*f,h=(r*u-s*l)*f;return o.set(1-p-h,h,p)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,pa)===null?!1:pa.x>=0&&pa.y>=0&&pa.x+pa.y<=1}static getInterpolation(e,t,i,a,o,r,s,l){return this.getBarycoord(e,t,i,a,pa)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,pa.x),l.addScaledVector(r,pa.y),l.addScaledVector(s,pa.z),l)}static getInterpolatedAttribute(e,t,i,a,o,r){return yu.setScalar(0),Su.setScalar(0),Mu.setScalar(0),yu.fromBufferAttribute(e,t),Su.fromBufferAttribute(e,i),Mu.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(yu,o.x),r.addScaledVector(Su,o.y),r.addScaledVector(Mu,o.z),r}static isFrontFacing(e,t,i,a){return Ni.subVectors(i,t),ha.subVectors(e,t),Ni.cross(ha).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),ha.subVectors(this.a,this.b),Ni.cross(ha).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,o=this.c,r,s;cr.subVectors(a,i),ur.subVectors(o,i),xu.subVectors(e,i);let l=cr.dot(xu),c=ur.dot(xu);if(l<=0&&c<=0)return t.copy(i);bu.subVectors(e,a);let u=cr.dot(bu),d=ur.dot(bu);if(u>=0&&d<=u)return t.copy(a);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(i).addScaledVector(cr,r);_u.subVectors(e,o);let p=cr.dot(_u),h=ur.dot(_u);if(h>=0&&p<=h)return t.copy(o);let v=p*c-l*h;if(v<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(ur,s);let g=u*h-p*d;if(g<=0&&d-u>=0&&p-h>=0)return Yd.subVectors(o,a),s=(d-u)/(d-u+(p-h)),t.copy(a).addScaledVector(Yd,s);let m=1/(g+v+f);return r=v*m,s=f*m,t.copy(i).addScaledVector(cr,r).addScaledVector(ur,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,s=o.count;r<s;r++)e.isMesh===!0?e.getVertexPosition(r,Ui):Ui.fromBufferAttribute(o,r),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Al.copy(i.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}let a=e.children;for(let o=0,r=a.length;o<r;o++)this.expandByObject(a[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),Tl.subVectors(this.max,us),fr.subVectors(e.a,us),dr.subVectors(e.b,us),hr.subVectors(e.c,us),Va.subVectors(dr,fr),Ga.subVectors(hr,dr),_o.subVectors(fr,hr);let t=[0,-Va.z,Va.y,0,-Ga.z,Ga.y,0,-_o.z,_o.y,Va.z,0,-Va.x,Ga.z,0,-Ga.x,_o.z,0,-_o.x,-Va.y,Va.x,0,-Ga.y,Ga.x,0,-_o.y,_o.x,0];return!wu(t,fr,dr,hr,Tl)||(t=[1,0,0,0,1,0,0,0,1],!wu(t,fr,dr,hr,Tl))?!1:(El.crossVectors(Va,Ga),t=[El.x,El.y,El.z],wu(t,fr,dr,hr,Tl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new j,new j,new j,new j,new j,new j,new j,new j],Ui=new j,Al=new zi,fr=new j,dr=new j,hr=new j,Va=new j,Ga=new j,_o=new j,us=new j,Tl=new j,El=new j,yo=new j;function wu(n,e,t,i,a){for(let o=0,r=n.length-3;o<=r;o+=3){yo.fromArray(n,o);let s=a.x*Math.abs(yo.x)+a.y*Math.abs(yo.y)+a.z*Math.abs(yo.z),l=e.dot(yo),c=t.dot(yo),u=i.dot(yo);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>s)return!1}return!0}var va=tg();function tg(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,a[l]=24,a[l|256]=24):(i[l]=31744,i[l|256]=64512,a[l]=13,a[l|256]=13)}let o=new Uint32Array(2048),r=new Uint32Array(64),s=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,o[l]=c|u}for(let l=1024;l<2048;++l)o[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(s[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:a,mantissaTable:o,exponentTable:r,offsetTable:s}}function ng(n){Math.abs(n)>65504&&pt("DataUtils.toHalfFloat(): Value out of range."),n=bt(n,-65504,65504),va.floatView[0]=n;let e=va.uint32View[0],t=e>>23&511;return va.baseTable[t]+((e&8388607)>>va.shiftTable[t])}function ig(n){let e=n>>10;return va.uint32View[0]=va.mantissaTable[va.offsetTable[e]+(n&1023)]+va.exponentTable[e],va.floatView[0]}var ws=class{static toHalfFloat(e){return ng(e)}static fromHalfFloat(e){return ig(e)}},wn=new j,Cl=new Ye,ag=0,je=class extends Ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kh,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?vf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,o=this.itemSize;a<o;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cl.fromBufferAttribute(this,t),Cl.applyMatrix3(e),this.setXY(t,Cl.x,Cl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ip(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ap(e,this.array)}};var As=class extends je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ts=class extends je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ut=class extends je{constructor(e,t,i){super(new Float32Array(e),t,i)}},og=new zi,fs=new j,Au=new j,ei=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):og.setFromPoints(e).getCenter(i);let a=0;for(let o=0,r=e.length;o<r;o++)a=Math.max(a,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(fs,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Au)),this.expandByPoint(fs.copy(e.center).sub(Au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rg=0,yi=new ct,Tu=new Ln,pr=new j,ui=new zi,ds=new zi,In=new j,St=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Do(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(C1(e)?Ts:As)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new xt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return Tu.lookAt(e),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,o=e.length;a<o;a++){let r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let o=e[a];t.setXYZ(a,o.x,o.y,o.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let o=t[i];ui.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let s=t[o];ds.setFromBufferAttribute(s),this.morphTargetsRelative?(In.addVectors(ui.min,ds.min),ui.expandByPoint(In),In.addVectors(ui.max,ds.max),ui.expandByPoint(In)):(ui.expandByPoint(ds.min),ui.expandByPoint(ds.max))}ui.getCenter(i);let a=0;for(let o=0,r=e.count;o<r;o++)In.fromBufferAttribute(e,o),a=Math.max(a,i.distanceToSquared(In));if(t)for(let o=0,r=t.length;o<r;o++){let s=t[o],l=this.morphTargetsRelative;for(let c=0,u=s.count;c<u;c++)In.fromBufferAttribute(s,c),l&&(pr.fromBufferAttribute(e,c),In.add(pr)),a=Math.max(a,i.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,o=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new je(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let s=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)s[F]=new j,l[F]=new j;let u=new j,d=new j,f=new j,p=new Ye,h=new Ye,v=new Ye,g=new j,m=new j;function b(F,L,E){c[F]=c[L]=c[E]=1,u.fromBufferAttribute(i,F),d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,E),p.fromBufferAttribute(o,F),h.fromBufferAttribute(o,L),v.fromBufferAttribute(o,E),d.sub(u),f.sub(u),h.sub(p),v.sub(p);let D=1/(h.x*v.y-v.x*h.y);isFinite(D)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(f,-h.y).multiplyScalar(D),m.copy(f).multiplyScalar(h.x).addScaledVector(d,-v.x).multiplyScalar(D),s[F].add(g),s[L].add(g),s[E].add(g),l[F].add(m),l[L].add(m),l[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let F=0,L=M.length;F<L;++F){let E=M[F],D=E.start,S=E.count;for(let C=D,R=D+S;C<R;C+=3)b(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let w=new j,_=new j,y=new j,x=new j;function A(F){y.fromBufferAttribute(a,F),x.copy(y);let L=s[F];w.copy(L),w.sub(y.multiplyScalar(y.dot(L))).normalize(),_.crossVectors(x,L);let D=_.dot(l[F])<0?-1:1;r.setXYZW(F,w.x,w.y,w.z,D)}for(let F=0,L=i.count;F<L;++F)c[F]&&A(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new je(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let a=new j,o=new j,r=new j,s=new j,l=new j,c=new j,u=new j,d=new j;if(e)for(let f=0,p=e.count;f<p;f+=3){let h=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);a.fromBufferAttribute(t,h),o.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),u.subVectors(r,o),d.subVectors(a,o),u.cross(d),s.fromBufferAttribute(i,h),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),s.add(u),l.add(u),c.add(u),i.setXYZ(h,s.x,s.y,s.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)a.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,o),d.subVectors(a,o),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(s,l){let c=s.array,u=s.itemSize,d=s.normalized,f=new c.constructor(l.length*u),p=0,h=0;for(let v=0,g=l.length;v<g;v++){s.isInterleavedBufferAttribute?p=l[v]*s.data.stride+s.offset:p=l[v]*u;for(let m=0;m<u;m++)f[h++]=c[p++]}return new je(f,u,d)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let s in a){let l=a[s],c=e(l,i);t.setAttribute(s,c)}let o=this.morphAttributes;for(let s in o){let l=[],c=o[s];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let s=0,l=r.length;s<l;s++){let c=r[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(a[l]=u,o=!0)}o&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(t))}let o=e.morphAttributes;for(let c in o){let u=[],d=o[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Eu=new j,sg=new j,lg=new xt,Fi=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=Eu.subVectors(i,t).cross(sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(Eu),o=this.normal.dot(a);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||lg.getNormalMatrix(e),a=this.coplanarPoint(Eu).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cg=0,fi=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Do(),this.name="",this.type="Material",this.blending=zr,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zu,this.blendDst=Ta,this.blendEquation=Po,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jl,this.stencilZFail=Jl,this.stencilZPass=Jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(o){let r=[];for(let s in o){let l=o[s];delete l.metadata,r.push(l)}return r}if(t){let o=a(e.textures),r=a(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let o=0;o!==a;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ga=new j,Cu=new j,Rl=new j,Pl=new j,wi=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ga.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,t),ga.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){Cu.copy(e).add(t).multiplyScalar(.5),Rl.copy(t).sub(e).normalize(),Pl.copy(this.origin).sub(Cu);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Rl),s=Pl.dot(this.direction),l=-Pl.dot(Rl),c=Pl.lengthSq(),u=Math.abs(1-r*r),d,f,p,h;if(u>0)if(d=r*l-s,f=r*s-l,h=o*u,d>=0)if(f>=-h)if(f<=h){let v=1/u;d*=v,f*=v,p=d*(d+r*f+2*s)+f*(r*d+f+2*l)+c}else f=o,d=Math.max(0,-(r*f+s)),p=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(r*f+s)),p=-d*d+f*(f+2*l)+c;else f<=-h?(d=Math.max(0,-(-r*o+s)),f=d>0?-o:Math.min(Math.max(-o,-l),o),p=-d*d+f*(f+2*l)+c):f<=h?(d=0,f=Math.min(Math.max(-o,-l),o),p=f*(f+2*l)+c):(d=Math.max(0,-(r*o+s)),f=d>0?o:Math.min(Math.max(-o,-l),o),p=-d*d+f*(f+2*l)+c);else f=r>0?-o:o,d=Math.max(0,-(r*f+s)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(Cu).addScaledVector(Rl,f),p}intersectSphere(e,t){if(e.radius<0)return null;ga.subVectors(e.center,this.origin);let i=ga.dot(this.direction),a=ga.dot(ga)-i*i,o=e.radius*e.radius;if(a>o)return null;let r=Math.sqrt(o-a),s=i-r,l=i+r;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,o,r,s,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,a=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,a=(e.min.x-f.x)*c),u>=0?(o=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),i>r||o>a||((o>i||isNaN(i))&&(i=o),(r<a||isNaN(a))&&(a=r),d>=0?(s=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(s=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||s>a)||((s>i||i!==i)&&(i=s),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,t,i,a,o){let r=this.origin,s=this.direction,l=s.x,c=s.y,u=s.z,d=e.x-r.x,f=e.y-r.y,p=e.z-r.z,h=t.x-r.x,v=t.y-r.y,g=t.z-r.z,m=i.x-r.x,b=i.y-r.y,M=i.z-r.z,w=Math.abs(l),_=Math.abs(c),y=Math.abs(u),x,A,F,L,E,D,S,C,R,P,N,V;if(w>=_&&w>=y?(F=l,D=d,R=h,V=m,l>=0?(x=c,A=u,L=f,E=p,S=v,C=g,P=b,N=M):(x=u,A=c,L=p,E=f,S=g,C=v,P=M,N=b)):_>=y?(F=c,D=f,R=v,V=b,c>=0?(x=u,A=l,L=p,E=d,S=g,C=h,P=M,N=m):(x=l,A=u,L=d,E=p,S=h,C=g,P=m,N=M)):(F=u,D=p,R=g,V=M,u>=0?(x=l,A=c,L=d,E=f,S=h,C=v,P=m,N=b):(x=c,A=l,L=f,E=d,S=v,C=h,P=b,N=m)),F===0)return null;let T=x/F,U=A/F,O=1/F,H=L-T*D,X=E-U*D,q=S-T*R,Z=C-U*R,Q=P-T*V,se=N-U*V,ne=Q*Z-se*q,Ae=H*se-X*Q,Be=q*X-Z*H;if(a){if(ne<0||Ae<0||Be<0)return null}else if((ne<0||Ae<0||Be<0)&&(ne>0||Ae>0||Be>0))return null;let te=ne+Ae+Be;if(te===0)return null;let ue=O*(ne*D+Ae*R+Be*V);return(te>0?ue<0:ue>0)?null:this.at(ue/te,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pr=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zd=new ct,So=new wi,Il=new ei,Jd=new j,Ll=new j,Dl=new j,Nl=new j,Ru=new j,Ul=new j,$d=new j,Fl=new j,nt=class extends Ln{constructor(e=new St,t=new Pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=a.length;o<r;o++){let s=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let s=this.morphTargetInfluences;if(o&&s){Ul.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let u=s[l],d=o[l];u!==0&&(Ru.fromBufferAttribute(d,e),r?Ul.addScaledVector(Ru,u):Ul.addScaledVector(Ru.sub(t),u))}t.add(Ul)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,o=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(o),So.copy(e.ray).recast(e.near),!(Il.containsPoint(So.origin)===!1&&(So.intersectSphere(Il,Jd)===null||So.origin.distanceToSquared(Jd)>(e.far-e.near)**2))&&(Zd.copy(o).invert(),So.copy(e.ray).applyMatrix4(Zd),!(i.boundingBox!==null&&So.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,So)))}_computeIntersections(e,t,i){let a,o=this.geometry,r=this.material,s=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,p=o.drawRange;if(s!==null)if(Array.isArray(r))for(let h=0,v=f.length;h<v;h++){let g=f[h],m=r[g.materialIndex],b=Math.max(g.start,p.start),M=Math.min(s.count,Math.min(g.start+g.count,p.start+p.count));for(let w=b,_=M;w<_;w+=3){let y=s.getX(w),x=s.getX(w+1),A=s.getX(w+2);a=zl(this,m,e,i,c,u,d,y,x,A),a&&(a.faceIndex=Math.floor(w/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let h=Math.max(0,p.start),v=Math.min(s.count,p.start+p.count);for(let g=h,m=v;g<m;g+=3){let b=s.getX(g),M=s.getX(g+1),w=s.getX(g+2);a=zl(this,r,e,i,c,u,d,b,M,w),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let h=0,v=f.length;h<v;h++){let g=f[h],m=r[g.materialIndex],b=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let w=b,_=M;w<_;w+=3){let y=w,x=w+1,A=w+2;a=zl(this,m,e,i,c,u,d,y,x,A),a&&(a.faceIndex=Math.floor(w/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let h=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=h,m=v;g<m;g+=3){let b=g,M=g+1,w=g+2;a=zl(this,r,e,i,c,u,d,b,M,w),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function ug(n,e,t,i,a,o,r,s){let l;if(e.side===tn?l=i.intersectTriangle(r,o,a,!0,s):l=i.intersectTriangle(a,o,r,e.side===ni,s),l===null)return null;Fl.copy(s),Fl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Fl);return c<t.near||c>t.far?null:{distance:c,point:Fl.clone(),object:n}}function zl(n,e,t,i,a,o,r,s,l,c){n.getVertexPosition(s,Ll),n.getVertexPosition(l,Dl),n.getVertexPosition(c,Nl);let u=ug(n,e,t,i,Ll,Dl,Nl,$d);if(u){let d=new j;Wa.getBarycoord($d,Ll,Dl,Nl,d),a&&(u.uv=Wa.getInterpolatedAttribute(a,s,l,c,d,new Ye)),o&&(u.uv1=Wa.getInterpolatedAttribute(o,s,l,c,d,new Ye)),r&&(u.normal=Wa.getInterpolatedAttribute(r,s,l,c,d,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:s,b:l,c,normal:new j,materialIndex:0};Wa.getNormal(Ll,Dl,Nl,f.normal),u.face=f,u.barycoord=d}return u}var hs=new ut,Kd=new ut,Qd=new ut,fg=new ut,eh=new ct,Ol=new j,Pu=new ei,th=new ct,Iu=new wi,Ao=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uu,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ol),this.boundingBox.expandByPoint(Ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ol),this.boundingSphere.expandByPoint(Ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,a=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pu.copy(this.boundingSphere),Pu.applyMatrix4(a),e.ray.intersectsSphere(Pu)!==!1&&(th.copy(a).invert(),Iu.copy(e.ray).applyMatrix4(th),!(this.boundingBox!==null&&Iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Iu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,a=t.count;i<a;i++){e.fromBufferAttribute(t,i);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gh?this.bindMatrixInverse.copy(this.bindMatrix).invert():pt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,a=this.geometry;Kd.fromBufferAttribute(a.attributes.skinIndex,e),Qd.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(hs.copy(t),t.set(0,0,0,0)):(hs.set(t.x,t.y,t.z,1),t.set(0,0,0)),hs.applyMatrix4(this.bindMatrix);for(let o=0;o<4;o++){let r=Qd.getComponent(o);if(r!==0){let s=Kd.getComponent(o);eh.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(fg.copy(hs).applyMatrix4(eh),r)}}return t.isVector4&&(t.w=hs.w),t.applyMatrix4(this.bindMatrixInverse)}},Ir=class extends Ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},An=class extends vn{constructor(e=null,t=1,i=1,a,o,r,s,l,c=gn,u=gn,d,f){super(null,r,s,l,c,u,a,o,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nh=new ct,dg=new ct,Es=class n{constructor(e=[],t=[]){this.uuid=Do(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){pt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,a=this.bones.length;i<a;i++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ct;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,a=this.boneTexture;for(let o=0,r=e.length;o<r;o++){let s=e[o]?e[o].matrixWorld:dg;nh.multiplyMatrices(s,t[o]),nh.toArray(i,o*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new An(t,e,e,Dn,mi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,a=e.bones.length;i<a;i++){let o=e.bones[i],r=t[o];r===void 0&&(pt("Skeleton: No bone found with UUID:",o),r=new Ir),this.bones.push(r),this.boneInverses.push(new ct().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let a=0,o=t.length;a<o;a++){let r=t[a];e.bones.push(r.uuid);let s=i[a];e.boneInverses.push(s.toArray())}return e}},ya=class extends je{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new ct,ih=new ct,Bl=[],ah=new zi,hg=new ct,ps=new nt,ms=new ei,To=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,hg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),ah.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(ah)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),ms.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,o=i.length+1,r=e*o+1;for(let s=0;s<i.length;s++)i[s]=a[r+s]}raycast(e,t){let i=this.matrixWorld,a=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(i),e.ray.intersectsSphere(ms)!==!1))for(let o=0;o<a;o++){this.getMatrixAt(o,mr),ih.multiplyMatrices(i,mr),ps.matrixWorld=ih,ps.raycast(e,Bl);for(let r=0,s=Bl.length;r<s;r++){let l=Bl[r];l.instanceId=o,l.object=this,t.push(l)}Bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new An(new Float32Array(a*this.count),a,this.count,Ja,mi));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let s=this.geometry.morphTargetsRelative?1:1-r,l=a*e;return o[l]=s,o.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mo=new ei,pg=new Ye(.5,.5),kl=new j,Qi=class{constructor(e=new Fi,t=new Fi,i=new Fi,a=new Fi,o=new Fi,r=new Fi){this.planes=[e,t,i,a,o,r]}set(e,t,i,a,o,r){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(a),s[4].copy(o),s[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Si,i=!1){let a=this.planes,o=e.elements,r=o[0],s=o[1],l=o[2],c=o[3],u=o[4],d=o[5],f=o[6],p=o[7],h=o[8],v=o[9],g=o[10],m=o[11],b=o[12],M=o[13],w=o[14],_=o[15];if(a[0].setComponents(c-r,p-u,m-h,_-b).normalize(),a[1].setComponents(c+r,p+u,m+h,_+b).normalize(),a[2].setComponents(c+s,p+d,m+v,_+M).normalize(),a[3].setComponents(c-s,p-d,m-v,_-M).normalize(),i)a[4].setComponents(l,f,g,w).normalize(),a[5].setComponents(c-l,p-f,m-g,_-w).normalize();else if(a[4].setComponents(c-l,p-f,m-g,_-w).normalize(),t===Si)a[5].setComponents(c+l,p+f,m+g,_+w).normalize();else if(t===Mr)a[5].setComponents(l,f,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mo)}intersectsSprite(e){Mo.center.set(0,0,0);let t=pg.distanceTo(e.center);return Mo.radius=.7071067811865476+t,Mo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mo)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(kl.x=a.normal.x>0?e.max.x:e.min.x,kl.y=a.normal.y>0?e.max.y:e.min.y,kl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oh=new ct,cc=class n{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let o=t[a];oh.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[a]===void 0&&(i[a]=new Qi),i[a].setFromProjectionMatrix(oh,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new Qi),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new n().copy(this)}};var uc=class extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new j,dc=new j,rh=new ct,gs=new wi,Vl=new ei,Lu=new j,sh=new j,hc=class extends Ln{constructor(e=new St,t=new uc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let a=1,o=t.count;a<o;a++)fc.fromBufferAttribute(t,a-1),dc.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=fc.distanceTo(dc);e.setAttribute("lineDistance",new Ut(i,1))}else pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,o=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(a),Vl.radius+=o,e.ray.intersectsSphere(Vl)===!1)return;rh.copy(a).invert(),gs.copy(e.ray).applyMatrix4(rh);let s=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let v=p,g=h-1;v<g;v+=c){let m=u.getX(v),b=u.getX(v+1),M=Gl(this,e,gs,l,m,b,v);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(h-1),g=u.getX(p),m=Gl(this,e,gs,l,v,g,h-1);m&&t.push(m)}}else{let p=Math.max(0,r.start),h=Math.min(f.count,r.start+r.count);for(let v=p,g=h-1;v<g;v+=c){let m=Gl(this,e,gs,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Gl(this,e,gs,l,h-1,p,h-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=a.length;o<r;o++){let s=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}};function Gl(n,e,t,i,a,o,r){let s=n.geometry.attributes.position;if(fc.fromBufferAttribute(s,a),dc.fromBufferAttribute(s,o),t.distanceSqToSegment(fc,dc,Lu,sh)>i)return;Lu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lu);if(!(c<e.near||c>e.far))return{distance:c,point:sh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var lh=new j,ch=new j,Cs=class extends hc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let a=0,o=t.count;a<o;a+=2)lh.fromBufferAttribute(t,a),ch.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+lh.distanceTo(ch);e.setAttribute("lineDistance",new Ut(i,1))}else pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pc=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uh=new ct,ku=new wi,Hl=new ei,Wl=new j,Sa=class extends Ln{constructor(e=new St,t=new pc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(a),Hl.radius+=o,e.ray.intersectsSphere(Hl)===!1)return;uh.copy(a).invert(),ku.copy(e.ray).applyMatrix4(uh);let s=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let h=f,v=p;h<v;h++){let g=c.getX(h);Wl.fromBufferAttribute(d,g),fh(Wl,g,l,a,e,t,this)}}else{let f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let h=f,v=p;h<v;h++)Wl.fromBufferAttribute(d,h),fh(Wl,h,l,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=a.length;o<r;o++){let s=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}};function fh(n,e,t,i,a,o,r){let s=ku.distanceSqToPoint(n);if(s<t){let l=new j;ku.closestPointToPoint(n,l),l.applyMatrix4(i);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;o.push({distance:c,distanceToRay:Math.sqrt(s),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Rs=class extends vn{constructor(e=[],t=Io,i,a,o,r,s,l,c,u){super(e,t,i,a,o,r,s,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},di=class extends vn{constructor(e,t,i,a,o,r,s,l,c){super(e,t,i,a,o,r,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ma=class extends vn{constructor(e,t,i=ki,a,o,r,s=gn,l=gn,c,u=ba,d=1){if(u!==ba&&u!==Ea)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,a,o,r,s,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ps=class extends Ma{constructor(e,t=ki,i=Io,a,o,r=gn,s=gn,l,c=ba){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,a,o,r,s,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Is=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Lr=class n extends St{constructor(e=1,t=1,i=1,a=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:o,depthSegments:r};let s=this;a=Math.floor(a),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=0,p=0;h("z","y","x",-1,-1,i,t,e,r,o,0),h("z","y","x",1,-1,i,t,-e,r,o,1),h("x","z","y",1,1,e,i,t,a,r,2),h("x","z","y",1,-1,e,i,-t,a,r,3),h("x","y","z",1,-1,e,t,i,a,o,4),h("x","y","z",-1,-1,e,t,-i,a,o,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(d,2));function h(v,g,m,b,M,w,_,y,x,A,F){let L=w/x,E=_/A,D=w/2,S=_/2,C=y/2,R=x+1,P=A+1,N=0,V=0,T=new j;for(let U=0;U<P;U++){let O=U*E-S;for(let H=0;H<R;H++){let X=H*L-D;T[v]=X*b,T[g]=O*M,T[m]=C,c.push(T.x,T.y,T.z),T[v]=0,T[g]=0,T[m]=y>0?1:-1,u.push(T.x,T.y,T.z),d.push(H/x),d.push(1-U/A),N+=1}}for(let U=0;U<A;U++)for(let O=0;O<x;O++){let H=f+O+R*U,X=f+O+R*(U+1),q=f+(O+1)+R*(U+1),Z=f+(O+1)+R*U;l.push(H,X,Z),l.push(X,q,Z),V+=6}s.addGroup(p,V,F),p+=V,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qa=class n extends St{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);let o=[],r=[],s=[],l=[],c=new j,u=new Ye;r.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=i+d/t*a;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),s.push(0,0,1),u.x=(r[f]/e+1)/2,u.y=(r[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(s,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ti=class n extends St{constructor(e=1,t=1,i=1,a=32,o=1,r=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:o,openEnded:r,thetaStart:s,thetaLength:l};let c=this;a=Math.floor(a),o=Math.floor(o);let u=[],d=[],f=[],p=[],h=0,v=[],g=i/2,m=0;b(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(p,2));function b(){let w=new j,_=new j,y=0,x=(t-e)/i;for(let A=0;A<=o;A++){let F=[],L=A/o,E=L*(t-e)+e;for(let D=0;D<=a;D++){let S=D/a,C=S*l+s,R=Math.sin(C),P=Math.cos(C);_.x=E*R,_.y=-L*i+g,_.z=E*P,d.push(_.x,_.y,_.z),w.set(R,x,P).normalize(),f.push(w.x,w.y,w.z),p.push(S,1-L),F.push(h++)}v.push(F)}for(let A=0;A<a;A++)for(let F=0;F<o;F++){let L=v[F][A],E=v[F+1][A],D=v[F+1][A+1],S=v[F][A+1];(e>0||F!==0)&&(u.push(L,E,S),y+=3),(t>0||F!==o-1)&&(u.push(E,D,S),y+=3)}c.addGroup(m,y,0),m+=y}function M(w){let _=h,y=new Ye,x=new j,A=0,F=w===!0?e:t,L=w===!0?1:-1;for(let D=1;D<=a;D++)d.push(0,g*L,0),f.push(0,L,0),p.push(.5,.5),h++;let E=h;for(let D=0;D<=a;D++){let C=D/a*l+s,R=Math.cos(C),P=Math.sin(C);x.x=F*P,x.y=g*L,x.z=F*R,d.push(x.x,x.y,x.z),f.push(0,L,0),y.x=R*.5+.5,y.y=P*.5*L+.5,p.push(y.x,y.y),h++}for(let D=0;D<a;D++){let S=_+D,C=E+D;w===!0?u.push(C,C+1,S):u.push(C+1,C,S),A+=3}c.addGroup(m,A,w===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Eo=class n extends St{constructor(e=[new Ye(0,-.5),new Ye(.5,0),new Ye(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=bt(a,0,Math.PI*2);let o=[],r=[],s=[],l=[],c=[],u=1/t,d=new j,f=new Ye,p=new j,h=new j,v=new j,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,p.x=m*1,p.y=-g,p.z=m*0,h.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(h)}for(let b=0;b<=t;b++){let M=i+b*u*a,w=Math.sin(M),_=Math.cos(M);for(let y=0;y<=e.length-1;y++){d.x=e[y].x*w,d.y=e[y].y,d.z=e[y].x*_,r.push(d.x,d.y,d.z),f.x=b/t,f.y=y/(e.length-1),s.push(f.x,f.y);let x=l[3*y+0]*w,A=l[3*y+1],F=l[3*y+0]*_;c.push(x,A,F)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){let w=M+b*e.length,_=w,y=w+e.length,x=w+e.length+1,A=w+1;o.push(_,y,A),o.push(x,A,y)}this.setIndex(o),this.setAttribute("position",new Ut(r,3)),this.setAttribute("uv",new Ut(s,2)),this.setAttribute("normal",new Ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var xn=class n extends St{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let o=e/2,r=t/2,s=Math.floor(i),l=Math.floor(a),c=s+1,u=l+1,d=e/s,f=t/l,p=[],h=[],v=[],g=[];for(let m=0;m<u;m++){let b=m*f-r;for(let M=0;M<c;M++){let w=M*d-o;h.push(w,-b,0),v.push(0,0,1),g.push(M/s),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<s;b++){let M=b+c*m,w=b+c*(m+1),_=b+1+c*(m+1),y=b+1+c*m;p.push(M,w,y),p.push(w,_,y)}this.setIndex(p),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ls=class n extends St{constructor(e=.5,t=1,i=32,a=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:a,thetaStart:o,thetaLength:r},i=Math.max(3,i),a=Math.max(1,a);let s=[],l=[],c=[],u=[],d=e,f=(t-e)/a,p=new j,h=new Ye;for(let v=0;v<=a;v++){for(let g=0;g<=i;g++){let m=o+g/i*r;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),h.x=(p.x/t+1)/2,h.y=(p.y/t+1)/2,u.push(h.x,h.y)}d+=f}for(let v=0;v<a;v++){let g=v*(i+1);for(let m=0;m<i;m++){let b=m+g,M=b,w=b+i+1,_=b+i+2,y=b+1;s.push(M,w,y),s.push(w,_,y)}}this.setIndex(s),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var On=class n extends St{constructor(e=1,t=32,i=16,a=0,o=Math.PI*2,r=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:o,thetaStart:r,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+s,Math.PI),c=0,u=[],d=new j,f=new j,p=[],h=[],v=[],g=[];for(let m=0;m<=i;m++){let b=[],M=m/i,w=r+M*s,_=e*Math.cos(w),y=Math.sqrt(e*e-_*_),x=0;m===0&&r===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let F=A/t,L=a+F*o;d.x=-y*Math.cos(L),d.y=_,d.z=y*Math.sin(L),h.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(F+x,1-M),b.push(c++)}u.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let M=u[m][b+1],w=u[m][b],_=u[m+1][b],y=u[m+1][b+1];(m!==0||r>0)&&p.push(M,w,y),(m!==i-1||l<Math.PI)&&p.push(w,_,y)}this.setIndex(p),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wa=class n extends St{constructor(e=1,t=.4,i=12,a=48,o=Math.PI*2,r=0,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:o,thetaStart:r,thetaLength:s},i=Math.floor(i),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=new j,p=new j,h=new j;for(let v=0;v<=i;v++){let g=r+v/i*s;for(let m=0;m<=a;m++){let b=m/a*o;p.x=(e+t*Math.cos(g))*Math.cos(b),p.y=(e+t*Math.cos(g))*Math.sin(b),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),h.subVectors(p,f).normalize(),u.push(h.x,h.y,h.z),d.push(m/a),d.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=a;g++){let m=(a+1)*v+g-1,b=(a+1)*(v-1)+g-1,M=(a+1)*(v-1)+g,w=(a+1)*v+g;l.push(m,b,w),l.push(b,M,w)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function No(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];if(dh(a))a.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(dh(a[0])){let o=[];for(let r=0,s=a.length;r<s;r++)o[r]=a[r].clone();e[t][i]=o}else e[t][i]=a.slice();else e[t][i]=a}}return e}function jn(n){let e={};for(let t=0;t<n.length;t++){let i=No(n[t]);for(let a in i)e[a]=i[a]}return e}function dh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var rp={clone:No,merge:jn},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=No(e.uniforms),this.uniformsGroups=mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(a.value);break;case"v2":this.uniforms[i].value=new Ye().fromArray(a.value);break;case"v3":this.uniforms[i].value=new j().fromArray(a.value);break;case"v4":this.uniforms[i].value=new ut().fromArray(a.value);break;case"m3":this.uniforms[i].value=new xt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ea=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bn=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dr=class extends bn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Oi=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ja=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ql(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Xa=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<a)){for(let s=i+2;;){if(a===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(o=a,a=t[++i],e<a)break e}r=t.length;break t}if(!(e>=o)){let s=t[1];e<s&&(i=2,o=s);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let s=i+r>>>1;e<t[s]?r=s:i=s+1}if(a=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,a)}return this.interpolate_(i,o,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,o=e*a;for(let r=0;r!==a;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gc=class extends Xa{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(e,t,i){let a=this.parameterPositions,o=e-2,r=e+1,s=a[o],l=a[r];if(s===void 0)switch(this.getSettings_().endingStart){case Ou:o=e,s=2*t-i;break;case Bu:o=a.length-2,s=t+a[o]-a[o+1];break;default:o=e,s=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ou:r=e,l=2*i-t;break;case Bu:r=1,l=i+a[1]-a[0];break;default:r=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(l-i),this._offsetPrev=o*u,this._offsetNext=r*u}interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,h=(i-t)/(a-t),v=h*h,g=v*h,m=-f*g+2*f*v-f*h,b=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*h+1,M=(-1-p)*g+(1.5+p)*v+.5*h,w=p*g-p*v;for(let _=0;_!==s;++_)o[_]=m*r[u+_]+b*r[c+_]+M*r[l+_]+w*r[d+_];return o}},vc=class extends Xa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=(i-t)/(a-t),d=1-u;for(let f=0;f!==s;++f)o[f]=r[c+f]*d+r[l+f]*u;return o}},xc=class extends Xa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},bc=class extends Xa{interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this.inTangents,d=this.outTangents;if(!u||!d){let h=(i-t)/(a-t),v=1-h;for(let g=0;g!==s;++g)o[g]=r[c+g]*v+r[l+g]*h;return o}let f=s*2,p=e-1;for(let h=0;h!==s;++h){let v=r[c+h],g=r[l+h],m=p*f+h*2,b=d[m],M=d[m+1],w=e*f+h*2,_=u[w],y=u[w+1],x=bg(i,t,b,_,a);o[h]=sp(x,v,M,y,g)}return o}};function sp(n,e,t,i,a){let o=1-n;return o*o*o*e+3*o*o*n*t+3*o*n*n*i+n*n*n*a}function xg(n,e,t,i,a){let o=1-n;return 3*o*o*(t-e)+6*o*n*(i-t)+3*n*n*(a-i)}function bg(n,e,t,i,a){let o=(n-e)/(a-e);for(let r=0;r<8;r++){let s=sp(o,e,t,i,a)-n;if(Math.abs(s)<1e-10)break;let l=xg(o,e,t,i,a);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-s/l))}return o}var hi=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gr(t,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gr(e.times,Array),values:gr(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),ql(e.settings)&&(i.settings={inTangents:gr(e.settings.inTangents,Array),outTangents:gr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bs:t=this.InterpolantFactoryMethodDiscrete;break;case oc:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break;case Fu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return pt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return Zl;case this.InterpolantFactoryMethodBezier:return Fu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;ql(this.settings)&&(hh(this.settings.inTangents,e),hh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;ql(this.settings)&&(ph(this.settings.inTangents,e),ph(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,o=0,r=a-1;for(;o!==a&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==a){o>=r&&(r=Math.max(r,1),o=r-1);let s=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*s,r*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,o=i.length;o===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let s=0;s!==o;s++){let l=i[s];if(typeof l=="number"&&isNaN(l)){gt("KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(r!==null&&r>l){gt("KeyframeTrack: Out of order keys.",this,s,l,r),e=!1;break}r=l}if(a!==void 0&&R1(a))for(let s=0,l=a.length;s!==l;++s){let c=a[s];if(isNaN(c)){gt("KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===Zl,o=e.length-1,r=1;for(let s=1;s<o;++s){let l=!1,c=e[s],u=e[s+1];if(c!==u&&(s!==1||c!==e[0]))if(a)l=!0;else{let d=s*i,f=d-i,p=d+i;for(let h=0;h!==i;++h){let v=t[d+h];if(v!==t[f+h]||v!==t[p+h]){l=!0;break}}}if(l){if(s!==r){e[r]=e[s];let d=s*i,f=r*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++r}}if(o>0){e[r]=e[o];for(let s=o*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[s+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,ql(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function hh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ph(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=oc;var Ya=class extends hi{constructor(e,t,i){super(e,t,i)}};Ya.prototype.ValueTypeName="bool";Ya.prototype.ValueBufferType=Array;Ya.prototype.DefaultInterpolation=bs;Ya.prototype.InterpolantFactoryMethodLinear=void 0;Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends hi{constructor(e,t,i,a){super(e,t,i,a)}};_c.prototype.ValueTypeName="color";var yc=class extends hi{constructor(e,t,i,a){super(e,t,i,a)}};yc.prototype.ValueTypeName="number";var Sc=class extends Xa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=(i-t)/(a-t),c=e*s;for(let u=c+s;c!==u;c+=4)rn.slerpFlat(o,0,r,c-s,r,c,l);return o}},Ds=class extends hi{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends hi{constructor(e,t,i){super(e,t,i)}};Za.prototype.ValueTypeName="string";Za.prototype.ValueBufferType=Array;Za.prototype.DefaultInterpolation=bs;Za.prototype.InterpolantFactoryMethodLinear=void 0;Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends hi{constructor(e,t,i,a){super(e,t,i,a)}};Mc.prototype.ValueTypeName="vector";var wc=class{constructor(e,t,i){let a=this,o=!1,r=0,s=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){s++,o===!1&&a.onStart!==void 0&&a.onStart(u,r,s),o=!0},this.itemEnd=function(u){r++,a.onProgress!==void 0&&a.onProgress(u,r,s),r===s&&(o=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],h=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new wc,Ac=class{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,o){i.load(e,a,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=class extends Ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Du=new ct,mh=new j,gh=new j,Tc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(mh),gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){Du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Du,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,r=a?a.z/o.x:1,s=a?a.w/o.y:1,l=a?a.x/o.x:0,c=a?a.y/o.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*s,0,.5*s+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*s,0,.5*s+c,0,0,.5,.5,0,0,0,1),t.multiply(Du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jl=new j,Xl=new rn,Ji=new j,Us=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jl,Xl,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Xl,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(jl,Xl,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Xl,Ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ha=new j,vh=new Ye,xh=new Ye,$n=class extends Us{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z)}getViewSize(e,t){return this.getViewBounds(e,vh,xh),t.subVectors(xh,vh)}setViewOffset(e,t,i,a,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vs*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,o=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*a/l,t-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}let s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bn=class extends Us{constructor(e=-1,t=1,i=1,a=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,o=i-e,r=i+e,s=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vu=class extends Tc{constructor(){super(new Bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Vu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Co=class extends Ns{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Nr=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vr=-90,xr=1,Ur=class extends Ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new $n(vr,xr,e,t);a.layers=this.layers,this.add(a);let o=new $n(vr,xr,e,t);o.layers=this.layers,this.add(o);let r=new $n(vr,xr,e,t);r.layers=this.layers,this.add(r);let s=new $n(vr,xr,e,t);s.layers=this.layers,this.add(s);let l=new $n(vr,xr,e,t);l.layers=this.layers,this.add(l);let c=new $n(vr,xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,o,r,s,l]=t;for(let c of t)this.remove(c);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,s,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=h,i.texture.needsPMREMUpdate=!0}},Ec=class extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bf="\\[\\]\\.:\\/",_g=new RegExp("["+bf+"]","g"),_f="[^"+bf+"]",yg="[^"+bf.replace("\\.","")+"]",Sg=/((?:WC+[\/:])*)/.source.replace("WC",_f),Mg=/(WCOD+)?/.source.replace("WCOD",yg),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_f),Ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_f),Tg=new RegExp("^"+Sg+Mg+wg+Ag+"$"),Eg=["material","materials","bones","map"],Gu=class{constructor(e,t,i){let a=i||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,o=i.length;a!==o;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},en=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(e){let t=Tg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let o=i.nodeName.substring(a+1);Eg.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let s=o[r];if(s.name===t||s.uuid===t)return s;let l=i(s.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[a];if(r===void 0){let c=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Gu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C3=new Float32Array(1);var bh=new ct,Fs=class{constructor(e,t,i=0,a=1/0){this.ray=new wi(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(e,t=!0,i=[]){return Hu(e,this,i,t),i.sort(_h),i}intersectObjects(e,t=!0,i=[]){for(let a=0,o=e.length;a<o;a++)Hu(e[a],this,i,t);return i.sort(_h),i}};function _h(n,e){return n.distance-e.distance}function Hu(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){let o=n.children;for(let r=0,s=o.length;r<s;r++)Hu(o[r],e,t,!0)}}var Wu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=a,this}};var yh=new j,Yl=new j,br=new j,_r=new j,Nu=new j,Cg=new j,Rg=new j,zs=class{constructor(e=new j,t=new j){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){yh.subVectors(e,this.start),Yl.subVectors(this.end,this.start);let i=Yl.dot(Yl);if(i===0)return 0;let o=Yl.dot(yh)/i;return t&&(o=bt(o,0,1)),o}closestPointToPoint(e,t,i){let a=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(a).add(this.start)}distanceSqToLine3(e,t=Cg,i=Rg){let a=10000000000000001e-32,o,r,s=this.start,l=e.start,c=this.end,u=e.end;br.subVectors(c,s),_r.subVectors(u,l),Nu.subVectors(s,l);let d=br.dot(br),f=_r.dot(_r),p=_r.dot(Nu);if(d<=a&&f<=a)return t.copy(s),i.copy(l),t.distanceToSquared(i);if(d<=a)o=0,r=p/f,r=bt(r,0,1);else{let h=br.dot(Nu);if(f<=a)r=0,o=bt(-h/d,0,1);else{let v=br.dot(_r),g=d*f-v*v;g!==0?o=bt((v*p-h*f)/g,0,1):o=0,r=(v*o+p)/f,r<0?(r=0,o=bt(-h/d,0,1)):r>1&&(r=1,o=bt((v-h)/d,0,1))}}return t.copy(s).addScaledVector(br,o),i.copy(l).addScaledVector(_r,r),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function yf(n,e,t,i){let a=Pg(i);switch(t){case cf:return n*e;case Ja:return n*e/a.components*a.byteLength;case Fc:return n*e/a.components*a.byteLength;case $a:return n*e*2/a.components*a.byteLength;case zc:return n*e*2/a.components*a.byteLength;case uf:return n*e*3/a.components*a.byteLength;case Dn:return n*e*4/a.components*a.byteLength;case Oc:return n*e*4/a.components*a.byteLength;case Bs:case ks:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vs:case Gs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:case Gc:return Math.max(n,16)*Math.max(e,8)/4;case Bc:case Vc:return Math.max(n,8)*Math.max(e,8)/2;case Hc:case Wc:case jc:case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qc:case Hs:case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case e0:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case t0:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case n0:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case i0:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case a0:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case o0:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case r0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case s0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case l0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case c0:case u0:case f0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case d0:case h0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ws:case p0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pg(n){switch(n){case mn:case of:return{byteLength:1,components:1};case Br:case rf:case qn:return{byteLength:2,components:1};case Nc:case Uc:return{byteLength:2,components:4};case ki:case Dc:case mi:return{byteLength:4,components:1};case sf:case lf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pp(){let n=null,e=!1,t=null,i=null;function a(o,r){i=n.requestAnimationFrame(a),t(o,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Lg(n){let e=new WeakMap;function t(s,l){let c=s.array,u=s.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),s.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:d}}function i(s,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,s),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,h)=>p.start-h.start);let f=0;for(let p=1;p<d.length;p++){let h=d[f],v=d[p];v.start<=h.start+h.count+1?h.count=Math.max(h.count,v.start+v.count-h.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,h=d.length;p<h;p++){let v=d[p];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=e.get(s);l&&(n.deleteBuffer(l.buffer),e.delete(s))}function r(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:a,remove:o,update:r}}var Dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ng=`#ifdef USE_ALPHAHASH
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
#endif`,Ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bg=`#ifdef USE_AOMAP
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
#endif`,kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
#endif`,Gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Xg=`#ifdef USE_BUMPMAP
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nv=`#define PI 3.141592653589793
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
} // validated`,iv=`vec3 transformedNormal = objectNormal;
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
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lv="gl_FragColor = linearToOutputTexel( gl_FragColor );",cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bv=`#ifdef USE_GRADIENTMAP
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
}`,_v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wv=`#ifdef USE_ENVMAP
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
#endif`,Av=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rv=`PhysicalMaterial material;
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
#endif`,Pv=`uniform sampler2D dfgLUT;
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
}`,Iv=`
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
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gv=`#if defined( USE_POINTS_UV )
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
#endif`,Hv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`#ifdef USE_MORPHTARGETS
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
#endif`,Zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$v=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t2=`#ifdef USE_NORMALMAP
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
#endif`,n2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v2=`float getShadowMask() {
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
}`,x2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b2=`#ifdef USE_SKINNING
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
#endif`,_2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y2=`#ifdef USE_SKINNING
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
#endif`,S2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T2=`#ifdef USE_TRANSMISSION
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
#endif`,E2=`#ifdef USE_TRANSMISSION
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D2=`uniform sampler2D t2D;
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
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U2=`uniform float backgroundBlurriness;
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
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O2=`#include <common>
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
}`,B2=`#if DEPTH_PACKING == 3200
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
}`,k2=`#define DISTANCE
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
}`,V2=`#define DISTANCE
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
}`,G2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W2=`uniform float scale;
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
}`,q2=`uniform vec3 diffuse;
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
}`,j2=`#include <common>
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
}`,X2=`uniform vec3 diffuse;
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
}`,Y2=`#define LAMBERT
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
}`,Z2=`#define LAMBERT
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
}`,J2=`#define MATCAP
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
}`,$2=`#define MATCAP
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
}`,K2=`#define NORMAL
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
}`,Q2=`#define NORMAL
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
}`,ex=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
}`,ax=`#define TOON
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
}`,ox=`#define TOON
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
}`,rx=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,ux=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:Dg,alphahash_pars_fragment:Ng,alphamap_fragment:Ug,alphamap_pars_fragment:Fg,alphatest_fragment:zg,alphatest_pars_fragment:Og,aomap_fragment:Bg,aomap_pars_fragment:kg,batching_pars_vertex:Vg,batching_vertex:Gg,begin_vertex:Hg,beginnormal_vertex:Wg,bsdfs:qg,iridescence_fragment:jg,bumpmap_pars_fragment:Xg,clipping_planes_fragment:Yg,clipping_planes_pars_fragment:Zg,clipping_planes_pars_vertex:Jg,clipping_planes_vertex:$g,color_fragment:Kg,color_pars_fragment:Qg,color_pars_vertex:ev,color_vertex:tv,common:nv,defaultnormal_vertex:iv,displacementmap_pars_vertex:av,displacementmap_vertex:ov,emissivemap_fragment:rv,emissivemap_pars_fragment:sv,colorspace_fragment:lv,colorspace_pars_fragment:cv,envmap_fragment:uv,envmap_common_pars_fragment:fv,envmap_pars_fragment:dv,envmap_pars_vertex:hv,envmap_physical_pars_fragment:wv,envmap_vertex:pv,fog_vertex:mv,fog_pars_vertex:gv,fog_fragment:vv,fog_pars_fragment:xv,gradientmap_pars_fragment:bv,lightmap_pars_fragment:_v,lights_lambert_fragment:yv,lights_lambert_pars_fragment:Sv,lights_pars_begin:Mv,lights_toon_fragment:Av,lights_toon_pars_fragment:Tv,lights_phong_fragment:Ev,lights_phong_pars_fragment:Cv,lights_physical_fragment:Rv,lights_physical_pars_fragment:Pv,lights_fragment_begin:Iv,lights_fragment_maps:Lv,lights_fragment_end:Dv,lightprobes_pars_fragment:Nv,logdepthbuf_fragment:Uv,logdepthbuf_pars_fragment:Fv,logdepthbuf_pars_vertex:zv,logdepthbuf_vertex:Ov,map_fragment:Bv,map_pars_fragment:kv,map_particle_fragment:Vv,map_particle_pars_fragment:Gv,metalnessmap_fragment:Hv,metalnessmap_pars_fragment:Wv,morphinstance_vertex:qv,morphcolor_vertex:jv,morphnormal_vertex:Xv,morphtarget_pars_vertex:Yv,morphtarget_vertex:Zv,normal_fragment_begin:Jv,normal_fragment_maps:$v,normal_pars_fragment:Kv,normal_pars_vertex:Qv,normal_vertex:e2,normalmap_pars_fragment:t2,clearcoat_normal_fragment_begin:n2,clearcoat_normal_fragment_maps:i2,clearcoat_pars_fragment:a2,iridescence_pars_fragment:o2,opaque_fragment:r2,packing:s2,premultiplied_alpha_fragment:l2,project_vertex:c2,dithering_fragment:u2,dithering_pars_fragment:f2,roughnessmap_fragment:d2,roughnessmap_pars_fragment:h2,shadowmap_pars_fragment:p2,shadowmap_pars_vertex:m2,shadowmap_vertex:g2,shadowmask_pars_fragment:v2,skinbase_vertex:x2,skinning_pars_vertex:b2,skinning_vertex:_2,skinnormal_vertex:y2,specularmap_fragment:S2,specularmap_pars_fragment:M2,tonemapping_fragment:w2,tonemapping_pars_fragment:A2,transmission_fragment:T2,transmission_pars_fragment:E2,uv_pars_fragment:C2,uv_pars_vertex:R2,uv_vertex:P2,worldpos_vertex:I2,background_vert:L2,background_frag:D2,backgroundCube_vert:N2,backgroundCube_frag:U2,cube_vert:F2,cube_frag:z2,depth_vert:O2,depth_frag:B2,distance_vert:k2,distance_frag:V2,equirect_vert:G2,equirect_frag:H2,linedashed_vert:W2,linedashed_frag:q2,meshbasic_vert:j2,meshbasic_frag:X2,meshlambert_vert:Y2,meshlambert_frag:Z2,meshmatcap_vert:J2,meshmatcap_frag:$2,meshnormal_vert:K2,meshnormal_frag:Q2,meshphong_vert:ex,meshphong_frag:tx,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:ax,meshtoon_frag:ox,points_vert:rx,points_frag:sx,shadow_vert:lx,shadow_frag:cx,sprite_vert:ux,sprite_frag:fx},$e={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},aa={basic:{uniforms:jn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:jn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:jn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:jn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:jn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new ke(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:jn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:jn([$e.points,$e.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:jn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:jn([$e.common,$e.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:jn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:jn([$e.sprite,$e.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:jn([$e.common,$e.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:jn([$e.lights,$e.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};aa.physical={uniforms:jn([aa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var g0={r:0,b:0,g:0},dx=new ct,Ip=new xt;Ip.set(-1,0,0,0,1,0,0,0,1);function hx(n,e,t,i,a,o){let r=new ke(0),s=a===!0?0:1,l,c,u=null,d=0,f=null;function p(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let w=b.backgroundBlurriness>0;M=e.get(M,w)}return M}function h(b){let M=!1,w=p(b);w===null?g(r,s):w&&w.isColor&&(g(w,1),M=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,M){let w=p(M);w&&w.isCubeTexture?(c===void 0&&(c=new nt(new Lr(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:No(aa.backgroundCube.uniforms),vertexShader:aa.backgroundCube.vertexShader,fragmentShader:aa.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(M.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ip),c.material.toneMapped=Nt.getTransfer(w.colorSpace)!==jt,(u!==w||d!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new nt(new xn(2,2),new Pt({name:"BackgroundMaterial",uniforms:No(aa.background.uniforms),vertexShader:aa.background.vertexShader,fragmentShader:aa.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(w.colorSpace)!==jt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,M){b.getRGB(g0,xf(n)),t.buffers.color.setClear(g0.r,g0.g,g0.b,M,o)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,M=1){r.set(b),s=M,g(r,s)},getClearAlpha:function(){return s},setClearAlpha:function(b){s=b,g(r,s)},render:h,addToRenderList:v,dispose:m}}function px(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=f(null),o=a,r=!1;function s(E,D,S,C,R){let P=!1,N=d(E,C,S,D);o!==N&&(o=N,c(o.object)),P=p(E,C,S,R),P&&h(E,C,S,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(P||r)&&(r=!1,w(E,D,S,C),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function d(E,D,S,C){let R=C.wireframe===!0,P=i[D.id];P===void 0&&(P={},i[D.id]=P);let N=E.isInstancedMesh===!0?E.id:0,V=P[N];V===void 0&&(V={},P[N]=V);let T=V[S.id];T===void 0&&(T={},V[S.id]=T);let U=T[R];return U===void 0&&(U=f(l()),T[R]=U),U}function f(E){let D=[],S=[],C=[];for(let R=0;R<t;R++)D[R]=0,S[R]=0,C[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:S,attributeDivisors:C,object:E,attributes:{},index:null}}function p(E,D,S,C){let R=o.attributes,P=D.attributes,N=0,V=S.getAttributes();for(let T in V)if(V[T].location>=0){let O=R[T],H=P[T];if(H===void 0&&(T==="instanceMatrix"&&E.instanceMatrix&&(H=E.instanceMatrix),T==="instanceColor"&&E.instanceColor&&(H=E.instanceColor)),O===void 0||O.attribute!==H||H&&O.data!==H.data)return!0;N++}return o.attributesNum!==N||o.index!==C}function h(E,D,S,C){let R={},P=D.attributes,N=0,V=S.getAttributes();for(let T in V)if(V[T].location>=0){let O=P[T];O===void 0&&(T==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),T==="instanceColor"&&E.instanceColor&&(O=E.instanceColor));let H={};H.attribute=O,O&&O.data&&(H.data=O.data),R[T]=H,N++}o.attributes=R,o.attributesNum=N,o.index=C}function v(){let E=o.newAttributes;for(let D=0,S=E.length;D<S;D++)E[D]=0}function g(E){m(E,0)}function m(E,D){let S=o.newAttributes,C=o.enabledAttributes,R=o.attributeDivisors;S[E]=1,C[E]===0&&(n.enableVertexAttribArray(E),C[E]=1),R[E]!==D&&(n.vertexAttribDivisor(E,D),R[E]=D)}function b(){let E=o.newAttributes,D=o.enabledAttributes;for(let S=0,C=D.length;S<C;S++)D[S]!==E[S]&&(n.disableVertexAttribArray(S),D[S]=0)}function M(E,D,S,C,R,P,N){N===!0?n.vertexAttribIPointer(E,D,S,R,P):n.vertexAttribPointer(E,D,S,C,R,P)}function w(E,D,S,C){v();let R=C.attributes,P=S.getAttributes(),N=D.defaultAttributeValues;for(let V in P){let T=P[V];if(T.location>=0){let U=R[V];if(U===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(U=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(U=E.instanceColor)),U!==void 0){let O=U.normalized,H=U.itemSize,X=e.get(U);if(X===void 0)continue;let q=X.buffer,Z=X.type,Q=X.bytesPerElement,se=Z===n.INT||Z===n.UNSIGNED_INT||U.gpuType===Dc;if(U.isInterleavedBufferAttribute){let ne=U.data,Ae=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,Be=U.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let te=0;te<T.locationSize;te++)m(T.location+te,ne.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let te=0;te<T.locationSize;te++)g(T.location+te);n.bindBuffer(n.ARRAY_BUFFER,q);for(let te=0;te<T.locationSize;te++)M(T.location+te,H/T.locationSize,Z,O,Ae*Q,(Be+H/T.locationSize*te)*Q,se)}else{if(U.isInstancedBufferAttribute){for(let ne=0;ne<T.locationSize;ne++)m(T.location+ne,U.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ne=0;ne<T.locationSize;ne++)g(T.location+ne);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ne=0;ne<T.locationSize;ne++)M(T.location+ne,H/T.locationSize,Z,O,H*Q,H/T.locationSize*ne*Q,se)}}else if(N!==void 0){let O=N[V];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(T.location,O);break;case 3:n.vertexAttrib3fv(T.location,O);break;case 4:n.vertexAttrib4fv(T.location,O);break;default:n.vertexAttrib1fv(T.location,O)}}}}b()}function _(){F();for(let E in i){let D=i[E];for(let S in D){let C=D[S];for(let R in C){let P=C[R];for(let N in P)u(P[N].object),delete P[N];delete C[R]}}delete i[E]}}function y(E){if(i[E.id]===void 0)return;let D=i[E.id];for(let S in D){let C=D[S];for(let R in C){let P=C[R];for(let N in P)u(P[N].object),delete P[N];delete C[R]}}delete i[E.id]}function x(E){for(let D in i){let S=i[D];for(let C in S){let R=S[C];if(R[E.id]===void 0)continue;let P=R[E.id];for(let N in P)u(P[N].object),delete P[N];delete R[E.id]}}}function A(E){for(let D in i){let S=i[D],C=E.isInstancedMesh===!0?E.id:0,R=S[C];if(R!==void 0){for(let P in R){let N=R[P];for(let V in N)u(N[V].object),delete N[V];delete R[P]}delete S[C],Object.keys(S).length===0&&delete i[D]}}}function F(){L(),r=!0,o!==a&&(o=a,c(o.object))}function L(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:F,resetDefaultState:L,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function mx(n,e,t){let i;function a(l){i=l}function o(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function s(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=a,this.render=o,this.renderInstances=r,this.renderMultiDraw=s}function gx(n,e,t,i){let a;function o(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(x){return!(x!==Dn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(x){let A=x===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==mn&&x!==mi&&!A&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(pt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:h,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:w,maxSamples:_,samples:y}}function vx(n){let e=this,t=null,i=0,a=!1,o=!1,r=new Fi,s=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||a;return a=f,i=d.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let h=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!a||h===null||h.length===0||o&&!g)o?u(null):c();else{let b=o?0:i,M=b*4,w=m.clippingState||null;l.value=w,w=u(h,f,M,p);for(let _=0;_!==M;++_)w[_]=t[_];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,h){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,h!==!0||g===null){let m=p+v*4,b=f.matrixWorldInverse;s.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,w=p;M!==v;++M,w+=4)r.copy(d[M]).applyMatrix4(b,s),r.normal.toArray(g,w),g[w+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Zs=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Rs(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Lr(5,5,5),o=new Pt({name:"CubemapFromEquirect",uniforms:No(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:pi});o.uniforms.tEquirect.value=t;let r=new nt(a,o),s=t.minFilter;return t.minFilter===kt&&(t.minFilter=qt),new Ur(1,10,this).update(e,r),t.minFilter=s,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(o)}},cp=256,xx=3,bx=20,Lp=256,Dp=16,_x=3,yx=new j,Sx=new ke,Vr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new nt(new Lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,o={}){let{size:r=256,position:s=yx}=o,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,h=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Sx));let g=new Ur(i,a,u);return g.position.copy(s),g.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=h,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cp,gf(e))}_fromTexture(e,t){e.mapping===Io||e.mapping===Or?this._setSize(e.image.length===0?cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=up(e,!1,!1),i=Math.log2(e)-xx;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=up(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let a=this._boxMesh,o=this._cubeCamera;a.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),o.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Io||e.mapping===Or?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mx(),this._integrationMaterial=wx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Dp);for(let r=0;r<=i;r++){let s=n.lodToRoughness(r,i);if(r>i-_x)o.roughness.value=s,this._renderCube(e,r,this._integrationMaterial);else{let l=s>0?Math.log2(t)+.5*Math.log2(6/(Lp*Math.pow(s,4)))+.5:0;a.roughness.value=s,a.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ax());let i=this._blurMaterial,a=i.uniforms,o=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=o.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(o,0,i)}};function up(n,e,t){return new Zs(n,{minFilter:kt,generateMipmaps:e,type:qn,colorSpace:_a,depthBuffer:t})}function Js(n,e,t){return new Pt({name:n,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:tn,blending:pi,depthTest:!1,depthWrite:!1})}function Mx(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lp}u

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
	`)}function wx(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dp}},`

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
	`)}function Ax(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bx}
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
	`)}function fp(){return Js("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dp(){return Js("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tx(n){let e=new WeakMap,t=new WeakMap,i=null;function a(f,p=!1){return f==null?null:p?r(f):o(f)}function o(f){if(f&&f.isTexture){let p=f.mapping;if(p===Pc||p===Ic)if(e.has(f)){let h=e.get(f).texture;return s(h,f.mapping)}else{let h=f.image;if(h&&h.height>0){let v=new Zs(h.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),s(v.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,h=p===Pc||p===Ic,v=p===Io||p===Or;if(h||v){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Vr(n)),g=h?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let b=f.image;return h&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new Vr(n)),g=h?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function s(f,p){return p===Pc?f.mapping=Io:p===Ic&&(f.mapping=Or),f}function l(f){let p=0,h=6;for(let v=0;v<h;v++)f[v]!==void 0&&p++;return p===h}function c(f){let p=f.target;p.removeEventListener("dispose",c);let h=e.get(p);h!==void 0&&(e.delete(p),h.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let h=t.get(p);h!==void 0&&(t.delete(p),h.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function Ex(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&wo("WebGLRenderer: "+i+" extension not supported."),a}}}function Cx(n,e,t,i){let a={},o=new WeakMap,r=new FinalizationRegistry(h=>delete a[h]);function s(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",s),delete a[h.id],r.unregister(h);let v=o.get(h);v&&(e.remove(v),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h,v){return a[v.id]!==void 0||(v.addEventListener("dispose",s),a[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function u(h){let v=h.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function d(h){let v=h.index,g=h.attributes.position,m=0;if(g===void 0)return;let b=v!==null?v.array.length:g.array.length/3-1,M=g.count>=65535?Ts:As,w=new M(Math.ceil(b/3)*6,1),_=w.array;if(v!==null){let x=v.array;m=v.version;for(let A=0,F=0;A<b;A+=3){let L=x[A+0],E=x[A+1],D=x[A+2];_[F++]=L,_[F++]=E,_[F++]=E,_[F++]=D,_[F++]=D,_[F++]=L}}else{m=g.version;for(let x=0,A=0;x<b;x+=3){let F=x+0,L=x+1,E=x+2;_[A++]=F,_[A++]=L,_[A++]=L,_[A++]=E,_[A++]=E,_[A++]=F}}w.version=m;let y=o.get(h);y&&e.remove(y),o.set(h,w)}function f(h){let v=o.get(h);if(v){let g=h.index;g!==null&&v.version<g.version&&d(h)}else d(h);return o.get(h)}function p(){for(let h in a){let v=a[h].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function Rx(n,e,t){let i;function a(d){i=d}let o,r;function s(d){o=d.type,r=d.bytesPerElement}function l(d,f){n.drawElements(i,f,o,d*r),t.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,o,d*r,p),t.update(f,i,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,d,0,p);let v=0;for(let g=0;g<p;g++)v+=f[g];t.update(v,i,1)}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Px(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,s){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=s*(o/3);break;case n.LINES:t.lines+=s*(o/2);break;case n.LINE_STRIP:t.lines+=s*(o-1);break;case n.LINE_LOOP:t.lines+=s*o;break;case n.POINTS:t.points+=s*o;break;default:gt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Ix(n,e,t){let i=new WeakMap,a=new ut;function o(r,s,l){let c=r.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(s);if(f===void 0||f.count!==d){let F=function(){x.dispose(),i.delete(s),s.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let p=s.morphAttributes.position!==void 0,h=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],b=s.morphAttributes.color||[],M=0;p===!0&&(M=1),h===!0&&(M=2),v===!0&&(M=3);let w=s.attributes.position.count*M,_=1;w>e.maxTextureSize&&(_=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let y=new Float32Array(w*_*4*d),x=new Er(y,w,_,d);x.type=mi,x.needsUpdate=!0;let A=M*4;for(let L=0;L<d;L++){let E=g[L],D=m[L],S=b[L],C=w*_*4*L;for(let R=0;R<E.count;R++){let P=R*A;p===!0&&(a.fromBufferAttribute(E,R),y[C+P+0]=a.x,y[C+P+1]=a.y,y[C+P+2]=a.z,y[C+P+3]=0),h===!0&&(a.fromBufferAttribute(D,R),y[C+P+4]=a.x,y[C+P+5]=a.y,y[C+P+6]=a.z,y[C+P+7]=0),v===!0&&(a.fromBufferAttribute(S,R),y[C+P+8]=a.x,y[C+P+9]=a.y,y[C+P+10]=a.z,y[C+P+11]=S.itemSize===4?a.w:1)}}f={count:d,texture:x,size:new Ye(w,_)},i.set(s,f),s.addEventListener("dispose",F)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let h=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",h),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function Lx(n,e,t,i,a){let o=new WeakMap;function r(c){let u=a.render.frame,d=c.geometry,f=e.get(c,d);if(o.get(f)!==u&&(e.update(f),o.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;o.get(p)!==u&&(p.update(),o.set(p,u))}return f}function s(){o=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:s}}var Dx={[Ju]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Ku]:"CINEON_TONE_MAPPING",[Qu]:"ACES_FILMIC_TONE_MAPPING",[tf]:"AGX_TONE_MAPPING",[nf]:"NEUTRAL_TONE_MAPPING",[ef]:"CUSTOM_TONE_MAPPING"};function Nx(n,e,t,i,a,o){let r=new Yt(e,t,{type:n,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,c=null,u=new St;u.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let d=new ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nt(u,d),p=new Bn(-1,1,1,-1,0,1),h=null,v=null,g=!1,m,b=null,M=[],w=!1;this.setSize=function(_,y){r.setSize(_,y),s!==null&&s.setSize(_,y),l!==null&&l.setSize(_,y);for(let x=0;x<M.length;x++){let A=M[x];A.setSize&&A.setSize(_,y)}},this.setEffects=function(_){M=_,w=M.length>0&&M[0].isRenderPass===!0;let y=r.width,x=r.height;M.length>0&&s===null&&(s=new Yt(y,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Yt(y,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let A=a===!0&&M.some(F=>F.needsDepthTexture===!0);A!==(r.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ma(y,x),o===!0&&(c.format=Ea,c.type=Lo)),r.dispose(),r.depthTexture=A?c:null,r.resolveDepthBuffer=A,r.storeMultisampledDepthBuffer=A);for(let F=0;F<M.length;F++){let L=M[F];L.setSize&&L.setSize(y,x),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(_,y){if(g||_.toneMapping===Ai&&M.length===0)return!1;if(b=y,y!==null){let x=y.width,A=y.height;(r.width!==x||r.height!==A)&&this.setSize(x,A)}return w===!1&&_.setRenderTarget(r),m=_.toneMapping,_.toneMapping=Ai,!0},this.hasRenderPass=function(){return w},this.end=function(_,y){_.toneMapping=m,g=!0;let x=r,A=s;for(let F=0;F<M.length;F++){let L=M[F];L.enabled!==!1&&(L.render(_,A,x,y),L.needsSwap!==!1&&(x=A,A=A===s?l:s))}if(h!==_.outputColorSpace||v!==_.toneMapping){h=_.outputColorSpace,v=_.toneMapping,d.defines={},Nt.getTransfer(h)===jt&&(d.defines.SRGB_TRANSFER="");let F=Dx[v];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,_.setRenderTarget(b),_.render(f,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Np=new vn,Up=new Ma(1,1),Fp=new Ps(1),zp=new Er,Op=new lc,Bp=new Rs,hp=[],pp=[],mp=new Float32Array(16),gp=new Float32Array(9),vp=new Float32Array(4);function Gr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,o=hp[a];if(o===void 0&&(o=new Float32Array(a),hp[a]=o),e!==0){i.toArray(o,0);for(let r=1,s=0;r!==e;++r)s+=t,n[r].toArray(o,s)}return o}function En(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function b0(n,e){let t=pp[e];t===void 0&&(t=new Int32Array(e),pp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ux(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2fv(this.addr,e),Cn(t,e)}}function zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;n.uniform3fv(this.addr,e),Cn(t,e)}}function Ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4fv(this.addr,e),Cn(t,e)}}function Bx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,i))return;vp.set(i),n.uniformMatrix2fv(this.addr,!1,vp),Cn(t,i)}}function kx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,i))return;gp.set(i),n.uniformMatrix3fv(this.addr,!1,gp),Cn(t,i)}}function Vx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,i))return;mp.set(i),n.uniformMatrix4fv(this.addr,!1,mp),Cn(t,i)}}function Gx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2iv(this.addr,e),Cn(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3iv(this.addr,e),Cn(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4iv(this.addr,e),Cn(t,e)}}function jx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2uiv(this.addr,e),Cn(t,e)}}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3uiv(this.addr,e),Cn(t,e)}}function Zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4uiv(this.addr,e),Cn(t,e)}}function _0(n){return n.version===0&&(n.compareFunction=hf,n.needsUpdate=!0),n}function Jx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let o;this.type===n.SAMPLER_2D_SHADOW?o=_0(Up):o=Np,t.setTexture2D(e||o,a)}function $x(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Op,a)}function Kx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=_0(Fp):o=Bp,t.setTextureCube(e||o,a)}function Qx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||zp,a)}function eb(n){switch(n){case 5126:return Ux;case 35664:return Fx;case 35665:return zx;case 35666:return Ox;case 35674:return Bx;case 35675:return kx;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return Hx;case 35668:case 35672:return Wx;case 35669:case 35673:return qx;case 5125:return jx;case 36294:return Xx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Qx}}function tb(n,e){n.uniform1fv(this.addr,e)}function nb(n,e){let t=Gr(e,this.size,2);n.uniform2fv(this.addr,t)}function ib(n,e){let t=Gr(e,this.size,3);n.uniform3fv(this.addr,t)}function ab(n,e){let t=Gr(e,this.size,4);n.uniform4fv(this.addr,t)}function ob(n,e){let t=Gr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rb(n,e){let t=Gr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sb(n,e){let t=Gr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lb(n,e){n.uniform1iv(this.addr,e)}function cb(n,e){n.uniform2iv(this.addr,e)}function ub(n,e){n.uniform3iv(this.addr,e)}function fb(n,e){n.uniform4iv(this.addr,e)}function db(n,e){n.uniform1uiv(this.addr,e)}function hb(n,e){n.uniform2uiv(this.addr,e)}function pb(n,e){n.uniform3uiv(this.addr,e)}function mb(n,e){n.uniform4uiv(this.addr,e)}function gb(n,e,t){let i=this.cache,a=e.length,o=b0(t,a);En(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=_0(Up):r=Np;for(let s=0;s!==a;++s)t.setTexture2D(e[s]||r,o[s])}function vb(n,e,t){let i=this.cache,a=e.length,o=b0(t,a);En(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Op,o[r])}function xb(n,e,t){let i=this.cache,a=e.length,o=b0(t,a);En(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=_0(Fp):r=Bp;for(let s=0;s!==a;++s)t.setTextureCube(e[s]||r,o[s])}function bb(n,e,t){let i=this.cache,a=e.length,o=b0(t,a);En(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||zp,o[r])}function _b(n){switch(n){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return ab;case 35674:return ob;case 35675:return rb;case 35676:return sb;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return ub;case 35669:case 35673:return fb;case 5125:return db;case 36294:return hb;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return xb;case 36289:case 36303:case 36311:case 36292:return bb}}var wf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=eb(t.type)}},Af=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_b(t.type)}},Tf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let o=0,r=a.length;o!==r;++o){let s=a[o];s.setValue(e,t[s.id],i)}}},Sf=/(\w+)(\])?(\[|\.)?/g;function xp(n,e){n.seq.push(e),n.map[e.id]=e}function yb(n,e,t){let i=n.name,a=i.length;for(Sf.lastIndex=0;;){let o=Sf.exec(i),r=Sf.lastIndex,s=o[1],l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&r+2===a){xp(t,c===void 0?new wf(s,n,e):new Af(s,n,e));break}else{let d=t.map[s];d===void 0&&(d=new Tf(s),xp(t,d)),t=d}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),l=e.getUniformLocation(t,s.name);yb(s,l,this)}let a=[],o=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):o.push(r);a.length>0&&(this.seq=a.concat(o))}setValue(e,t,i,a){let o=this.map[t];o!==void 0&&o.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let o=0,r=t.length;o!==r;++o){let s=t[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,o=e.length;a!==o;++a){let r=e[a];r.id in t&&i.push(r)}return i}};function bp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Sb=37297,Mb=0;function wb(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=a;r<o;r++){let s=r+1;i.push(`${s===e?">":" "} ${s}: ${t[r]}`)}return i.join(`
`)}var _p=new xt;function Ab(n){Nt._getMatrix(_p,Nt.workingColorSpace,n);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case _s:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+wb(n.getShaderSource(e),s)}else return o}function Tb(n,e){let t=Ab(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Eb={[Ju]:"Linear",[$u]:"Reinhard",[Ku]:"Cineon",[Qu]:"ACESFilmic",[tf]:"AgX",[nf]:"Neutral",[ef]:"Custom"};function Cb(n,e){let t=Eb[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var v0=new j;function Rb(){Nt.getLuminanceCoefficients(v0);let n=v0.x.toFixed(4),e=v0.y.toFixed(4),t=v0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function Ib(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Lb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let o=n.getActiveAttrib(e,a),r=o.name,s=1;o.type===n.FLOAT_MAT2&&(s=2),o.type===n.FLOAT_MAT3&&(s=3),o.type===n.FLOAT_MAT4&&(s=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:s}}return t}function Ys(n){return n!==""}function Sp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(n){return n.replace(Db,Nb)}function Nb(n,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ef(t)}var Ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(n){return n.replace(Ub,Fb)}function Fb(n,e,t,i){let a="";for(let o=parseInt(e);o<parseInt(t);o++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function Ap(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var zb={[Ro]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function Ob(n){return zb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bb={[Or]:"ENVMAP_MODE_REFRACTION"};function kb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Bb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vb={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[kh]:"ENVMAP_BLENDING_MIX",[Vh]:"ENVMAP_BLENDING_ADD"};function Gb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Vb[n.combine]||"ENVMAP_BLENDING_NONE"}function Hb(n,e,t,i){let a=n.getContext(),o=t.defines,r=t.vertexShader,s=t.fragmentShader,l=Ob(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kb(t),d=Gb(t),f=Pb(t),p=Ib(o),h=a.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ys).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ys).join(`
`),g.length>0&&(g+=`
`)):(v=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),g=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?wt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Tb("linearToOutputTexel",t.outputColorSpace),Rb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),r=Ef(r),r=Sp(r,t),r=Mp(r,t),s=Ef(s),s=Sp(s,t),s=Mp(s,t),r=wp(r),s=wp(s),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Ca?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ca?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+v+r,M=m+g+s,w=bp(a,a.VERTEX_SHADER,b),_=bp(a,a.FRAGMENT_SHADER,M);a.attachShader(h,w),a.attachShader(h,_),t.index0AttributeName!==void 0?a.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(h,0,"position"),a.linkProgram(h);function y(L){if(n.debug.checkShaderErrors){let E=a.getProgramInfoLog(h)||"",D=a.getShaderInfoLog(w)||"",S=a.getShaderInfoLog(_)||"",C=E.trim(),R=D.trim(),P=S.trim(),N=!0,V=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,h,w,_);else{let T=yp(a,w,"vertex"),U=yp(a,_,"fragment");gt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+T+`
`+U)}else C!==""?pt("WebGLProgram: Program Info Log:",C):(R===""||P==="")&&(V=!1);V&&(L.diagnostics={runnable:N,programLog:C,vertexShader:{log:R,prefix:v},fragmentShader:{log:P,prefix:g}})}a.deleteShader(w),a.deleteShader(_),x=new kr(a,h),A=Lb(a,h)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let A;this.getAttributes=function(){return A===void 0&&y(this),A};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=a.getProgramParameter(h,Sb)),F},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mb++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=w,this.fragmentShader=_,this}var Wb=0,Cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rf(e),t.set(e,i)),i}},Rf=class{constructor(e){this.id=Wb++,this.code=e,this.usedTimes=0}};function qb(n){return n===$a||n===Hs||n===Ws}function jb(n,e,t,i,a,o){let r=new Cr,s=new Cf,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function h(x,A,F,L,E,D){let S=L.fog,C=E.geometry,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=e.get(x.envMap||R,P),V=f[x.type],T=i.precision;x.precision!==null&&(T=i.getMaxPrecision(x.precision),T!==x.precision&&pt("WebGLProgram.getParameters:",x.precision,"not supported, using",T,"instead."));let U=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,O=U!==void 0?U.length:0,H=0;C.morphAttributes.position!==void 0&&(H=1),C.morphAttributes.normal!==void 0&&(H=2),C.morphAttributes.color!==void 0&&(H=3);let X,q,Z,Q;if(V){let Ne=aa[V];X=Ne.vertexShader,q=Ne.fragmentShader}else{X=x.vertexShader,q=x.fragmentShader;let Ne=s.getVertexShaderStage(x),Tt=s.getFragmentShaderStage(x);s.update(x,Ne,Tt),Z=Ne.id,Q=Tt.id}let se=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),Ae=E.isInstancedMesh===!0,Be=E.isBatchedMesh===!0,te=!!x.map,ue=!!x.matcap,Se=!!N,xe=Se&&N.isPMREMTexture===!0,Ve=!!x.aoMap,Ue=!!x.lightMap,We=!!x.bumpMap&&x.wireframe===!1,Fe=!!x.normalMap,_t=!!x.displacementMap,mt=!!x.emissiveMap,Ct=!!x.metalnessMap,Ge=!!x.roughnessMap,$t=x.anisotropy>0,K=x.clearcoat>0,Zt=x.diffuseRoughness>0,At=x.dispersion>0,zt=x.retroreflectivity>0,$=x.iridescence>0,Oe=x.sheen>0,De=x.transmission>0,Te=$t&&!!x.anisotropyMap,G=K&&!!x.clearcoatMap,z=K&&!!x.clearcoatNormalMap,ee=K&&!!x.clearcoatRoughnessMap,oe=Zt&&!!x.diffuseRoughnessMap,pe=$&&!!x.iridescenceMap,fe=$&&!!x.iridescenceThicknessMap,Ee=Oe&&!!x.sheenColorMap,le=Oe&&!!x.sheenRoughnessMap,ae=!!x.specularMap,Ce=!!x.specularColorMap,Y=!!x.specularIntensityMap,ve=De&&!!x.transmissionMap,me=De&&!!x.thicknessMap,de=!!x.gradientMap,be=!!x.alphaMap,we=x.alphaTest>0,ze=!!x.alphaHash,Qe=!!x.extensions,Me=Ai;x.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Me=n.toneMapping);let Je=xe?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ht={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:X,fragmentShader:q,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:T,batching:Be,batchingColor:Be&&E._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&E.instanceColor!==null,instancingMorph:Ae&&E.morphTexture!==null,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:te,matcap:ue,envMap:Se,envMapMode:Se&&N.mapping,envMapPMREM:xe,envMapMaxLod:xe?Je.length-1:null,envMapSize:xe?Je[0].width:null,aoMap:Ve,lightMap:Ue,bumpMap:We,normalMap:Fe,displacementMap:_t,emissiveMap:mt,normalMapObjectSpace:Fe&&x.normalMapType===qh,normalMapTangentSpace:Fe&&x.normalMapType===js,packedNormalMap:Fe&&x.normalMapType===js&&qb(x.normalMap.format),metalnessMap:Ct,roughnessMap:Ge,anisotropy:$t,anisotropyMap:Te,clearcoat:K,clearcoatMap:G,clearcoatNormalMap:z,clearcoatRoughnessMap:ee,diffuseRoughness:Zt,diffuseRoughnessMap:oe,dispersion:At,retroreflection:zt,iridescence:$,iridescenceMap:pe,iridescenceThicknessMap:fe,sheen:Oe,sheenColorMap:Ee,sheenRoughnessMap:le,specularMap:ae,specularColorMap:Ce,specularIntensityMap:Y,transmission:De,transmissionMap:ve,thicknessMap:me,gradientMap:de,opaque:x.transparent===!1&&x.blending===zr&&x.alphaToCoverage===!1,alphaMap:be,alphaTest:we,alphaHash:ze,combine:x.combine,mapUv:te&&p(x.map.channel),aoMapUv:Ve&&p(x.aoMap.channel),lightMapUv:Ue&&p(x.lightMap.channel),bumpMapUv:We&&p(x.bumpMap.channel),normalMapUv:Fe&&p(x.normalMap.channel),displacementMapUv:_t&&p(x.displacementMap.channel),emissiveMapUv:mt&&p(x.emissiveMap.channel),metalnessMapUv:Ct&&p(x.metalnessMap.channel),roughnessMapUv:Ge&&p(x.roughnessMap.channel),anisotropyMapUv:Te&&p(x.anisotropyMap.channel),clearcoatMapUv:G&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:z&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:le&&p(x.sheenRoughnessMap.channel),specularMapUv:ae&&p(x.specularMap.channel),specularColorMapUv:Ce&&p(x.specularColorMap.channel),specularIntensityMapUv:Y&&p(x.specularIntensityMap.channel),transmissionMapUv:ve&&p(x.transmissionMap.channel),thicknessMapUv:me&&p(x.thicknessMap.channel),alphaMapUv:be&&p(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Fe||$t),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!C.attributes.uv&&(te||be),fog:!!S,useFog:x.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:H,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:te&&x.map.isVideoTexture===!0&&Nt.getTransfer(x.map.colorSpace)===jt,decodeVideoTextureEmissive:mt&&x.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(x.emissiveMap.colorSpace)===jt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&x.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function v(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)A.push(F),A.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(g(A,x),m(A,x),A.push(n.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function g(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function m(x,A){r.disableAll(),A.instancing&&r.enable(0),A.instancingColor&&r.enable(1),A.instancingMorph&&r.enable(2),A.matcap&&r.enable(3),A.envMap&&r.enable(4),A.normalMapObjectSpace&&r.enable(5),A.normalMapTangentSpace&&r.enable(6),A.clearcoat&&r.enable(7),A.iridescence&&r.enable(8),A.alphaTest&&r.enable(9),A.vertexColors&&r.enable(10),A.vertexAlphas&&r.enable(11),A.vertexUv1s&&r.enable(12),A.vertexUv2s&&r.enable(13),A.vertexUv3s&&r.enable(14),A.vertexTangents&&r.enable(15),A.anisotropy&&r.enable(16),A.alphaHash&&r.enable(17),A.batching&&r.enable(18),A.dispersion&&r.enable(19),A.retroreflection&&r.enable(24),A.diffuseRoughness&&r.enable(25),A.batchingColor&&r.enable(20),A.gradientMap&&r.enable(21),A.packedNormalMap&&r.enable(22),A.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),A.fog&&r.enable(0),A.useFog&&r.enable(1),A.flatShading&&r.enable(2),A.logarithmicDepthBuffer&&r.enable(3),A.reversedDepthBuffer&&r.enable(4),A.skinning&&r.enable(5),A.morphTargets&&r.enable(6),A.morphNormals&&r.enable(7),A.morphColors&&r.enable(8),A.premultipliedAlpha&&r.enable(9),A.shadowMapEnabled&&r.enable(10),A.doubleSided&&r.enable(11),A.flipSided&&r.enable(12),A.useDepthPacking&&r.enable(13),A.dithering&&r.enable(14),A.transmission&&r.enable(15),A.sheen&&r.enable(16),A.opaque&&r.enable(17),A.pointsUvs&&r.enable(18),A.decodeVideoTexture&&r.enable(19),A.decodeVideoTextureEmissive&&r.enable(20),A.alphaToCoverage&&r.enable(21),A.numLightProbeGrids>0&&r.enable(22),A.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function b(x){let A=f[x.type],F;if(A){let L=aa[A];F=rp.clone(L.uniforms)}else F=x.uniforms;return F}function M(x,A){let F=u.get(A);return F!==void 0?++F.usedTimes:(F=new Hb(n,A,x,a),c.push(F),u.set(A,F)),F}function w(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function _(x){s.remove(x)}function y(){s.dispose()}return{getParameters:h,getProgramCacheKey:v,getUniforms:b,acquireProgram:M,releaseProgram:w,releaseShaderCache:_,programs:c,dispose:y}}function Xb(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let s=n.get(r);return s===void 0&&(s={},n.set(r,s)),s}function i(r){n.delete(r)}function a(r,s,l){n.get(r)[s]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:o}}function Yb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ep(){let n=[],e=0,t=[],i=[],a=[];function o(){e=0,t.length=0,i.length=0,a.length=0}function r(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function s(f,p,h,v,g,m){let b=n[e];return b===void 0?(b={id:f.id,object:f,geometry:p,material:h,materialVariant:r(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},n[e]=b):(b.id=f.id,b.object=f,b.geometry=p,b.material=h,b.materialVariant=r(f),b.groupOrder=v,b.renderOrder=f.renderOrder,b.z=g,b.group=m),e++,b}function l(f,p,h,v,g,m,b){b.reversedDepth===!0&&(g=-g);let M=s(f,p,h,v,g,m);h.transmission>0?i.push(M):h.transparent===!0?a.push(M):t.push(M)}function c(f,p,h,v,g,m){let b=s(f,p,h,v,g,m);h.transmission>0?i.unshift(b):h.transparent===!0?a.unshift(b):t.unshift(b)}function u(f,p){t.length>1&&t.sort(f||Yb),i.length>1&&i.sort(p||Tp),a.length>1&&a.sort(p||Tp)}function d(){for(let f=e,p=n.length;f<p;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:a,init:o,push:l,unshift:c,finish:d,sort:u}}function Zb(){let n=new WeakMap;function e(i,a){let o=n.get(i),r;return o===void 0?(r=new Ep,n.set(i,[r])):a>=o.length?(r=new Ep,o.push(r)):r=o[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Jb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new ke};break;case"SpotLight":t={position:new j,direction:new j,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function $b(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Kb=0;function Qb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function e_(n){let e=new Jb,t=$b(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);let a=new j,o=new ct,r=new ct;function s(c){let u=0,d=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,h=0,v=0,g=0,m=0,b=0,M=0,w=0,_=0,y=0,x=0,A=0,F=0,L=0;c.sort(Qb);for(let D=0,S=c.length;D<S;D++){let C=c[D],R=C.color,P=C.intensity,N=C.distance,V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===$a?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=R.r*P,d+=R.g*P,f+=R.b*P;else if(C.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(C.sh.coefficients[T],P);L++}else if(C.isSunLight){let T=e.get(C);if(T.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,O=t.get(C);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[h]=O,i.sunShadowMap[h]=V;let H=U.getViewportCount();for(let X=0;X<H;X++)i.sunShadowMatrix[v+X]=U.getMatrix(X),i.sunShadowCascade[v+X]=U._cascadeData[X];v+=H,h++}i.sun[p]=T,p++}else if(C.isDirectionalLight){let T=e.get(C);if(T.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,O=t.get(C);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,i.directionalShadow[g]=O,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=C.shadow.matrix,_++}i.directional[g]=T,g++}else if(C.isSpotLight){let T=e.get(C);T.position.setFromMatrixPosition(C.matrixWorld),T.color.copy(R).multiplyScalar(P),T.distance=N,T.coneCos=Math.cos(C.angle),T.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),T.decay=C.decay,i.spot[b]=T;let U=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,U.updateMatrices(C),C.castShadow&&F++),i.spotLightMatrix[b]=U.matrix,C.castShadow){let O=t.get(C);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,i.spotShadow[b]=O,i.spotShadowMap[b]=V,x++}b++}else if(C.isRectAreaLight){let T=e.get(C);T.color.copy(R).multiplyScalar(P),T.halfWidth.set(C.width*.5,0,0),T.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=T,M++}else if(C.isPointLight){let T=e.get(C);if(T.color.copy(C.color).multiplyScalar(C.intensity),T.distance=C.distance,T.decay=C.decay,C.castShadow){let U=C.shadow,O=t.get(C);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,O.shadowCameraNear=U.camera.near,O.shadowCameraFar=U.camera.far,i.pointShadow[m]=O,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=C.shadow.matrix,y++}i.point[m]=T,m++}else if(C.isHemisphereLight){let T=e.get(C);T.skyColor.copy(C.color).multiplyScalar(P),T.groundColor.copy(C.groundColor).multiplyScalar(P),i.hemi[w]=T,w++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let E=i.hash;(E.sunLength!==p||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==b||E.rectAreaLength!==M||E.hemiLength!==w||E.numSunShadows!==h||E.numDirectionalShadows!==_||E.numPointShadows!==y||E.numSpotShadows!==x||E.numSpotMaps!==A||E.numLightProbes!==L)&&(i.sun.length=p,i.directional.length=g,i.spot.length=b,i.rectArea.length=M,i.point.length=m,i.hemi.length=w,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+A-F,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=L,E.sunLength=p,E.directionalLength=g,E.pointLength=m,E.spotLength=b,E.rectAreaLength=M,E.hemiLength=w,E.numSunShadows=h,E.numDirectionalShadows=_,E.numPointShadows=y,E.numSpotShadows=x,E.numSpotMaps=A,E.numLightProbes=L,i.version=Kb++)}function l(c,u){let d=0,f=0,p=0,h=0,v=0,g=0,m=u.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let w=c[b];if(w.isSunLight){let _=i.sun[d];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(m),d++}else if(w.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),f++}else if(w.isSpotLight){let _=i.spot[h];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),h++}else if(w.isRectAreaLight){let _=i.rectArea[v];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(w.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),v++}else if(w.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:s,setupView:l,state:i}}function Cp(n){let e=new e_(n),t=[],i=[],a=[];function o(d){u.camera=d,t.length=0,i.length=0,a.length=0}function r(d){d.isLightProbeGrid?a.push(d):t.push(d)}function s(d){i.push(d)}function l(){e.setup(t),a.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:s}}function t_(n){let e=new WeakMap;function t(a,o=0){let r=e.get(a),s;return r===void 0?(s=new Cp(n),e.set(a,[s])):o>=r.length?(s=new Cp(n),r.push(s)):s=r[o],s}function i(){e=new WeakMap}return{get:t,dispose:i}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`,a_=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],o_=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Rp=new ct,Xs=new j,Mf=new j;function r_(n,e,t){let i=new Qi,a=new Ye,o=new Ye,r=new ut,s=new ja,l=new mc,c={},u=t.maxTextureSize,d={[ni]:tn,[tn]:ni,[_n]:_n},f=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new St;h.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(h,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let m=this.type;this.render=function(y,x,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===wh&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ro);let F=n.getRenderTarget(),L=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),D=n.state;D.setBlending(pi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let S=m!==this.type;S&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(R=>R.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,R=y.length;C<R;C++){let P=y[C],N=P.shadow;if(N===void 0){pt("WebGLShadowMap:",P,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;a.copy(N.mapSize);let V=N.getFrameExtents();a.multiply(V),o.copy(N.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(o.x=Math.floor(u/V.x),a.x=o.x*V.x,N.mapSize.x=o.x),a.y>u&&(o.y=Math.floor(u/V.y),a.y=o.y*V.y,N.mapSize.y=o.y));let T=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=T,N.map===null||S===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Fr){if(P.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Yt(a.x,a.y,{format:$a,type:qn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),N.map.texture.name=P.name+".shadowMap",N.map.depthTexture=new Ma(a.x,a.y,mi),N.map.depthTexture.name=P.name+".shadowMapDepth",N.map.depthTexture.format=ba,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=gn,N.map.depthTexture.magFilter=gn}else P.isPointLight?(N.map=new Zs(a.x),N.map.depthTexture=new Ps(a.x,ki)):(N.map=new Yt(a.x,a.y),N.map.depthTexture=new Ma(a.x,a.y,ki)),N.map.depthTexture.name=P.name+".shadowMap",N.map.depthTexture.format=ba,this.type===Ro?(N.map.depthTexture.compareFunction=T?df:ff,N.map.depthTexture.minFilter=qt,N.map.depthTexture.magFilter=qt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=gn,N.map.depthTexture.magFilter=gn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==a.x||N.map.height!==a.y)&&N.map.setSize(a.x,a.y);let U=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();P.isPointLight!==!0&&N.updateMatrices(P,A);let O=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:A.layers;for(let H=0;H<U;H++){let X=N.getCamera(H);if(P.isPointLight){let q=N.camera,Z=N.matrix,Q=P.distance||q.far;Q!==q.far&&(q.far=Q,q.updateProjectionMatrix()),Xs.setFromMatrixPosition(P.matrixWorld),q.position.copy(Xs),Mf.copy(q.position),Mf.add(a_[H]),q.up.copy(o_[H]),q.lookAt(Mf),q.updateMatrixWorld(),Z.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Rp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Rp,q.coordinateSystem,q.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,H),n.clear();else{H===0&&(n.setRenderTarget(N.map),n.clear());let q=N.getViewport(H);r.set(o.x*q.x,o.y*q.y,o.x*q.z,o.y*q.w),D.viewport(r)}i=N.getFrustum(H),w(x,A,X,P,O,this.type)}N.isPointLightShadow!==!0&&this.type===Fr&&b(N,A),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(F,L,E)};function b(y,x){let A=e.update(v);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Yt(a.x,a.y,{format:$a,type:qn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(x,null,A,f,v,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(x,null,A,p,v,null)}function M(y,x,A,F){let L=null,E=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(E!==void 0)L=E;else if(L=A.isPointLight===!0?l:s,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=L.uuid,S=x.uuid,C=c[D];C===void 0&&(C={},c[D]=C);let R=C[S];R===void 0&&(R=L.clone(),C[S]=R,x.addEventListener("dispose",_)),L=R}if(L.visible=x.visible,L.wireframe=x.wireframe,F===Fr?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,A.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let D=n.properties.get(L);D.light=A}return L}function w(y,x,A,F,L,E){if(y.visible===!1)return;if(y.layers.test(L)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&E===Fr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);let C=e.update(y),R=y.material;if(Array.isArray(R)){let P=C.groups;for(let N=0,V=P.length;N<V;N++){let T=P[N],U=R[T.materialIndex];if(U&&U.visible){let O=M(y,U,F,E);y.onBeforeShadow(n,y,x,A,C,O,T),n.renderBufferDirect(A,null,C,O,y,T),y.onAfterShadow(n,y,x,A,C,O,T)}}}else if(R.visible){let P=M(y,R,F,E);y.onBeforeShadow(n,y,x,A,C,P,null),n.renderBufferDirect(A,null,C,P,y,null),y.onAfterShadow(n,y,x,A,C,P,null)}}let S=y.children;for(let C=0,R=S.length;C<R;C++)w(S[C],x,A,F,L,E)}function _(y){y.target.removeEventListener("dispose",_);for(let A in c){let F=c[A],L=y.target.uuid;L in F&&(F[L].dispose(),delete F[L])}}}function s_(n,e){function t(){let Y=!1,ve=new ut,me=null,de=new ut(0,0,0,0);return{setMask:function(be){me!==be&&!Y&&(n.colorMask(be,be,be,be),me=be)},setLocked:function(be){Y=be},setClear:function(be,we,ze,Qe,Me){Me===!0&&(be*=Qe,we*=Qe,ze*=Qe),ve.set(be,we,ze,Qe),de.equals(ve)===!1&&(n.clearColor(be,we,ze,Qe),de.copy(ve))},reset:function(){Y=!1,me=null,de.set(-1,0,0,0)}}}function i(){let Y=!1,ve=!1,me=null,de=null,be=null;return{setReversed:function(we){if(ve!==we){let ze=e.get("EXT_clip_control");we?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ve=we;let Qe=be;be=null,this.setClear(Qe)}},getReversed:function(){return ve},setTest:function(we){we?ne(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(we){me!==we&&!Y&&(n.depthMask(we),me=we)},setFunc:function(we){if(ve&&(we=np[we]),de!==we){switch(we){case $l:n.depthFunc(n.NEVER);break;case Kl:n.depthFunc(n.ALWAYS);break;case Ql:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case ec:n.depthFunc(n.EQUAL);break;case tc:n.depthFunc(n.GEQUAL);break;case nc:n.depthFunc(n.GREATER);break;case ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=we}},setLocked:function(we){Y=we},setClear:function(we){be!==we&&(be=we,ve&&(we=1-we),n.clearDepth(we))},reset:function(){Y=!1,me=null,de=null,be=null,ve=!1}}}function a(){let Y=!1,ve=null,me=null,de=null,be=null,we=null,ze=null,Qe=null,Me=null;return{setTest:function(Je){Y||(Je?ne(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Je){ve!==Je&&!Y&&(n.stencilMask(Je),ve=Je)},setFunc:function(Je,ht,Ne){(me!==Je||de!==ht||be!==Ne)&&(n.stencilFunc(Je,ht,Ne),me=Je,de=ht,be=Ne)},setOp:function(Je,ht,Ne){(we!==Je||ze!==ht||Qe!==Ne)&&(n.stencilOp(Je,ht,Ne),we=Je,ze=ht,Qe=Ne)},setLocked:function(Je){Y=Je},setClear:function(Je){Me!==Je&&(n.clearStencil(Je),Me=Je)},reset:function(){Y=!1,ve=null,me=null,de=null,be=null,we=null,ze=null,Qe=null,Me=null}}}let o=new t,r=new i,s=new a,l={},c=new WeakMap,u={},d={},f={},p=new WeakMap,h=[],v=null,g=!1,m=null,b=null,M=null,w=null,_=null,y=null,x=null,A=new ke(0,0,0),F=0,L=!1,E=null,D=null,S=null,C=null,R=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,T=n.getParameter(n.VERSION);T.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(T)[1]),N=V>=1):T.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),N=V>=2);let U=null,O={},H=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),q=new ut().fromArray(H),Z=new ut().fromArray(X);function Q(Y,ve,me,de){let be=new Uint8Array(4),we=n.createTexture();n.bindTexture(Y,we),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<me;ze++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(ve+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return we}let se={};se[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),s.setClear(0),ne(n.DEPTH_TEST),r.setFunc(Sr),We(!1),Fe(qu),ne(n.CULL_FACE),Ve(pi);function ne(Y){u[Y]!==!0&&(n.enable(Y),u[Y]=!0)}function Ae(Y){u[Y]!==!1&&(n.disable(Y),u[Y]=!1)}function Be(Y,ve){return f[Y]!==ve?(n.bindFramebuffer(Y,ve),f[Y]=ve,Y===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ve),Y===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function te(Y,ve){let me=h,de=!1;if(Y){me=p.get(ve),me===void 0&&(me=[],p.set(ve,me));let be=Y.textures;if(me.length!==be.length||me[0]!==n.COLOR_ATTACHMENT0){for(let we=0,ze=be.length;we<ze;we++)me[we]=n.COLOR_ATTACHMENT0+we;me.length=be.length,de=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,de=!0);de&&n.drawBuffers(me)}function ue(Y){return v!==Y?(n.useProgram(Y),v=Y,!0):!1}let Se={[Po]:n.FUNC_ADD,[Ah]:n.FUNC_SUBTRACT,[Th]:n.FUNC_REVERSE_SUBTRACT};Se[Eh]=n.MIN,Se[Ch]=n.MAX;let xe={[Cc]:n.ZERO,[Bi]:n.ONE,[Rh]:n.SRC_COLOR,[Zu]:n.SRC_ALPHA,[Uh]:n.SRC_ALPHA_SATURATE,[Dh]:n.DST_COLOR,[Ih]:n.DST_ALPHA,[Ph]:n.ONE_MINUS_SRC_COLOR,[Ta]:n.ONE_MINUS_SRC_ALPHA,[Nh]:n.ONE_MINUS_DST_COLOR,[Lh]:n.ONE_MINUS_DST_ALPHA,[Fh]:n.CONSTANT_COLOR,[zh]:n.ONE_MINUS_CONSTANT_COLOR,[Oh]:n.CONSTANT_ALPHA,[Bh]:n.ONE_MINUS_CONSTANT_ALPHA};function Ve(Y,ve,me,de,be,we,ze,Qe,Me,Je){if(Y===pi){g===!0&&(Ae(n.BLEND),g=!1);return}if(g===!1&&(ne(n.BLEND),g=!0),Y!==Aa){if(Y!==m||Je!==L){if((b!==Po||_!==Po)&&(n.blendEquation(n.FUNC_ADD),b=Po,_=Po),Je)switch(Y){case zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ju:n.blendFunc(n.ONE,n.ONE);break;case Xu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",Y);break}else switch(Y){case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ju:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xu:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",Y);break}M=null,w=null,y=null,x=null,A.set(0,0,0),F=0,m=Y,L=Je}return}be=be||ve,we=we||me,ze=ze||de,(ve!==b||be!==_)&&(n.blendEquationSeparate(Se[ve],Se[be]),b=ve,_=be),(me!==M||de!==w||we!==y||ze!==x)&&(n.blendFuncSeparate(xe[me],xe[de],xe[we],xe[ze]),M=me,w=de,y=we,x=ze),(Qe.equals(A)===!1||Me!==F)&&(n.blendColor(Qe.r,Qe.g,Qe.b,Me),A.copy(Qe),F=Me),m=Y,L=!1}function Ue(Y,ve){Y.side===_n?Ae(n.CULL_FACE):ne(n.CULL_FACE);let me=Y.side===tn;ve&&(me=!me),We(me),Y.blending===zr&&Y.transparent===!1?Ve(pi):Ve(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),r.setFunc(Y.depthFunc),r.setTest(Y.depthTest),r.setMask(Y.depthWrite),o.setMask(Y.colorWrite);let de=Y.stencilWrite;s.setTest(de),de&&(s.setMask(Y.stencilWriteMask),s.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),s.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),mt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function We(Y){E!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),E=Y)}function Fe(Y){Y!==Sh?(ne(n.CULL_FACE),Y!==D&&(Y===qu?n.cullFace(n.BACK):Y===Mh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),D=Y}function _t(Y){Y!==S&&(N&&n.lineWidth(Y),S=Y)}function mt(Y,ve,me){Y?(ne(n.POLYGON_OFFSET_FILL),(C!==ve||R!==me)&&(C=ve,R=me,r.getReversed()&&(ve=-ve,me=-me),n.polygonOffset(ve,me))):Ae(n.POLYGON_OFFSET_FILL)}function Ct(Y){Y?ne(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function Ge(Y){Y===void 0&&(Y=n.TEXTURE0+P-1),U!==Y&&(n.activeTexture(Y),U=Y)}function $t(Y,ve,me){me===void 0&&(U===null?me=n.TEXTURE0+P-1:me=U);let de=O[me];de===void 0&&(de={type:void 0,texture:void 0},O[me]=de),(de.type!==Y||de.texture!==ve)&&(U!==me&&(n.activeTexture(me),U=me),n.bindTexture(Y,ve||se[Y]),de.type=Y,de.texture=ve)}function K(){let Y=O[U];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Zt(){try{n.compressedTexImage2D(...arguments)}catch(Y){gt("WebGLState:",Y)}}function At(){try{n.compressedTexImage3D(...arguments)}catch(Y){gt("WebGLState:",Y)}}function zt(){try{n.texSubImage2D(...arguments)}catch(Y){gt("WebGLState:",Y)}}function $(){try{n.texSubImage3D(...arguments)}catch(Y){gt("WebGLState:",Y)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){gt("WebGLState:",Y)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){gt("WebGLState:",Y)}}function Te(){try{n.texStorage2D(...arguments)}catch(Y){gt("WebGLState:",Y)}}function G(){try{n.texStorage3D(...arguments)}catch(Y){gt("WebGLState:",Y)}}function z(){try{n.texImage2D(...arguments)}catch(Y){gt("WebGLState:",Y)}}function ee(){try{n.texImage3D(...arguments)}catch(Y){gt("WebGLState:",Y)}}function oe(Y){return d[Y]!==void 0?d[Y]:n.getParameter(Y)}function pe(Y,ve){d[Y]!==ve&&(n.pixelStorei(Y,ve),d[Y]=ve)}function fe(Y){q.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),q.copy(Y))}function Ee(Y){Z.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),Z.copy(Y))}function le(Y,ve){let me=c.get(ve);me===void 0&&(me=new WeakMap,c.set(ve,me));let de=me.get(Y);de===void 0&&(de=n.getUniformBlockIndex(ve,Y.name),n.uniformBlockBinding(ve,de,de),me.set(Y,de))}function ae(Y,ve,me){let be=c.get(ve).get(Y);l[be]!==me&&(n.bindBufferBase(n.UNIFORM_BUFFER,be,me),l[be]=me)}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},U=null,O={},f={},l={},p=new WeakMap,h=[],v=null,g=!1,m=null,b=null,M=null,w=null,_=null,y=null,x=null,A=new ke(0,0,0),F=0,L=!1,E=null,D=null,S=null,C=null,R=null,q.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),s.reset()}return{buffers:{color:o,depth:r,stencil:s},enable:ne,disable:Ae,bindFramebuffer:Be,drawBuffers:te,useProgram:ue,setBlending:Ve,setMaterial:Ue,setFlipSided:We,setCullFace:Fe,setLineWidth:_t,setPolygonOffset:mt,setScissorTest:Ct,activeTexture:Ge,bindTexture:$t,unbindTexture:K,compressedTexImage2D:Zt,compressedTexImage3D:At,texImage2D:z,texImage3D:ee,pixelStorei:pe,getParameter:oe,updateUBOMapping:le,uniformBlockBinding:ae,texStorage2D:Te,texStorage3D:G,texSubImage2D:zt,texSubImage3D:$,compressedTexSubImage2D:Oe,compressedTexSubImage3D:De,scissor:fe,viewport:Ee,reset:Ce}}function l_(n,e,t,i,a,o,r){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap,d=new Set,f,p=new WeakMap,h=new Set,v=new FinalizationRegistry(G=>h.delete(G)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,z){return g?new OffscreenCanvas(G,z):ys("canvas")}function b(G,z,ee){let oe=1,pe=Te(G);if((pe.width>ee||pe.height>ee)&&(oe=ee/Math.max(pe.width,pe.height)),oe<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let fe=Math.floor(oe*pe.width),Ee=Math.floor(oe*pe.height);f===void 0&&(f=m(fe,Ee));let le=z?m(fe,Ee):f;return le.width=fe,le.height=Ee,le.getContext("2d").drawImage(G,0,0,fe,Ee),pt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+fe+"x"+Ee+")."),le}else return"data"in G&&pt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),G;return G}function M(G){return G.generateMipmaps}function w(G){n.generateMipmap(G)}function _(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(G,z,ee,oe,pe,fe=!1){if(G!==null){if(n[G]!==void 0)return n[G];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Ee;oe&&(Ee=e.get("EXT_texture_norm16"),Ee||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=z;if(z===n.RED&&(ee===n.FLOAT&&(le=n.R32F),ee===n.HALF_FLOAT&&(le=n.R16F),ee===n.UNSIGNED_BYTE&&(le=n.R8),ee===n.UNSIGNED_SHORT&&Ee&&(le=Ee.R16_EXT),ee===n.SHORT&&Ee&&(le=Ee.R16_SNORM_EXT)),z===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(le=n.R8UI),ee===n.UNSIGNED_SHORT&&(le=n.R16UI),ee===n.UNSIGNED_INT&&(le=n.R32UI),ee===n.BYTE&&(le=n.R8I),ee===n.SHORT&&(le=n.R16I),ee===n.INT&&(le=n.R32I)),z===n.RG&&(ee===n.FLOAT&&(le=n.RG32F),ee===n.HALF_FLOAT&&(le=n.RG16F),ee===n.UNSIGNED_BYTE&&(le=n.RG8),ee===n.UNSIGNED_SHORT&&Ee&&(le=Ee.RG16_EXT),ee===n.SHORT&&Ee&&(le=Ee.RG16_SNORM_EXT)),z===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(le=n.RG8UI),ee===n.UNSIGNED_SHORT&&(le=n.RG16UI),ee===n.UNSIGNED_INT&&(le=n.RG32UI),ee===n.BYTE&&(le=n.RG8I),ee===n.SHORT&&(le=n.RG16I),ee===n.INT&&(le=n.RG32I)),z===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(le=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(le=n.RGB16UI),ee===n.UNSIGNED_INT&&(le=n.RGB32UI),ee===n.BYTE&&(le=n.RGB8I),ee===n.SHORT&&(le=n.RGB16I),ee===n.INT&&(le=n.RGB32I)),z===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),ee===n.UNSIGNED_INT&&(le=n.RGBA32UI),ee===n.BYTE&&(le=n.RGBA8I),ee===n.SHORT&&(le=n.RGBA16I),ee===n.INT&&(le=n.RGBA32I)),z===n.RGB&&(ee===n.UNSIGNED_SHORT&&Ee&&(le=Ee.RGB16_EXT),ee===n.SHORT&&Ee&&(le=Ee.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),z===n.RGBA){let ae=fe?_s:Nt.getTransfer(pe);ee===n.FLOAT&&(le=n.RGBA32F),ee===n.HALF_FLOAT&&(le=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(le=ae===jt?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Ee&&(le=Ee.RGBA16_EXT),ee===n.SHORT&&Ee&&(le=Ee.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function x(G,z){let ee;return G?z===null||z===ki||z===Lo?ee=n.DEPTH24_STENCIL8:z===mi?ee=n.DEPTH32F_STENCIL8:z===Br&&(ee=n.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===ki||z===Lo?ee=n.DEPTH_COMPONENT24:z===mi?ee=n.DEPTH_COMPONENT32F:z===Br&&(ee=n.DEPTH_COMPONENT16),ee}function A(G,z){return M(G)===!0||G.isFramebufferTexture&&G.minFilter!==gn&&G.minFilter!==qt?Math.log2(Math.max(z.width,z.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?z.mipmaps.length:1}function F(G){let z=new WeakRef(G);i.get(G).__ref=z,h.add(z),v.register(G,z,z)}function L(G){let z=i.get(G).__ref;z!==void 0&&(h.delete(z),v.unregister(z))}function E(G){S(G.target)}function D(G){C(G.target)}function S(G){G.removeEventListener("dispose",E),L(G),P(G),G.isVideoTexture&&u.delete(G),G.isHTMLTexture&&d.delete(G)}function C(G){G.removeEventListener("dispose",D),L(G),V(G)}function R(){for(let G of h){let z=G.deref();z!==void 0&&(z.isRenderTarget===!0?C(z):S(z))}h.clear(),d.clear()}function P(G){let z=i.get(G);if(z.__webglInit===void 0)return;let ee=G.source,oe=p.get(ee);if(oe){let pe=oe[z.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&N(G),Object.keys(oe).length===0&&p.delete(ee)}i.remove(G)}function N(G){let z=i.get(G);n.deleteTexture(z.__webglTexture);let ee=G.source,oe=p.get(ee);delete oe[z.__cacheKey],r.memory.textures--}function V(G){let z=i.get(G);z.__depthDisposeCallback&&z.__depthDisposeCallback();let ee=G.depthTexture;if(ee&&ee.renderTarget===G&&S(ee),G.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(z.__webglFramebuffer[pe]))for(let fe=0;fe<z.__webglFramebuffer[pe].length;fe++)n.deleteFramebuffer(z.__webglFramebuffer[pe][fe]);else n.deleteFramebuffer(z.__webglFramebuffer[pe]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[pe])}else{if(Array.isArray(z.__webglFramebuffer))for(let pe=0;pe<z.__webglFramebuffer.length;pe++)n.deleteFramebuffer(z.__webglFramebuffer[pe]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let pe=0;pe<z.__webglColorRenderbuffer.length;pe++)z.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[pe]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let oe=G.textures;for(let pe=0,fe=oe.length;pe<fe;pe++){let Ee=i.get(oe[pe]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),r.memory.textures--),i.remove(oe[pe])}i.remove(G)}let T=0;function U(){T=0}function O(){return T}function H(G){T=G}function X(){let G=T;return G>=a.maxTextures&&pt("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+a.maxTextures),T+=1,G}function q(G){let z=[];return z.push(G.wrapS),z.push(G.wrapT),z.push(G.wrapR||0),z.push(G.magFilter),z.push(G.minFilter),z.push(G.anisotropy),z.push(G.internalFormat),z.push(G.format),z.push(G.type),z.push(G.generateMipmaps),z.push(G.mipmapsAutoUpdate),z.push(G.premultiplyAlpha),z.push(G.flipY),z.push(G.unpackAlignment),z.push(G.colorSpace),z.join()}function Z(G,z){let ee=i.get(G);if(G.isVideoTexture&&Oe(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ee.__version!==G.version){let oe=G.image;if(oe===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(ee,G,z);return}}else G.isExternalTexture&&(ee.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+z)}function Q(G,z){let ee=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ee.__version!==G.version){Ue(ee,G,z);return}else G.isExternalTexture&&(ee.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+z)}function se(G,z){let ee=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ee.__version!==G.version){Ue(ee,G,z);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+z)}function ne(G,z){let ee=i.get(G);if(G.version>0&&ee.__version!==G.version){We(ee,G,z);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+z)}let Ae={[on]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[ac]:n.MIRRORED_REPEAT},Be={[gn]:n.NEAREST,[Hh]:n.NEAREST_MIPMAP_NEAREST,[Os]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[Lc]:n.LINEAR_MIPMAP_NEAREST,[kt]:n.LINEAR_MIPMAP_LINEAR},te={[Xh]:n.NEVER,[hf]:n.ALWAYS,[Yh]:n.LESS,[ff]:n.LEQUAL,[Zh]:n.EQUAL,[df]:n.GEQUAL,[Jh]:n.GREATER,[$h]:n.NOTEQUAL};function ue(G,z){if(z.type===mi&&e.has("OES_texture_float_linear")===!1&&(z.magFilter===qt||z.magFilter===Lc||z.magFilter===Os||z.magFilter===kt||z.minFilter===qt||z.minFilter===Lc||z.minFilter===Os||z.minFilter===kt)&&pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,Ae[z.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,Ae[z.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,Ae[z.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,Be[z.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,Be[z.minFilter]),z.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,te[z.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===gn||z.minFilter!==Os&&z.minFilter!==kt||z.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||i.get(z).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(G,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,a.getMaxAnisotropy())),i.get(z).__currentAnisotropy=z.anisotropy}}}function Se(G,z){let ee=!1;G.__webglInit===void 0&&(G.__webglInit=!0,z.addEventListener("dispose",E),F(z));let oe=z.source,pe=p.get(oe);pe===void 0&&(pe={},p.set(oe,pe));let fe=q(z);if(fe!==G.__cacheKey){pe[fe]===void 0&&(pe[fe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ee=!0),pe[fe].usedTimes++;let Ee=pe[G.__cacheKey];Ee!==void 0&&(pe[G.__cacheKey].usedTimes--,Ee.usedTimes===0&&N(z)),G.__cacheKey=fe,G.__webglTexture=pe[fe].texture}return ee}function xe(G,z,ee){return Math.floor(Math.floor(G/ee)/z)}function Ve(G,z,ee,oe){let fe=G.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,z.width,z.height,ee,oe,z.data);else{fe.sort((Y,ve)=>Y.start-ve.start);let Ee=0;for(let Y=1;Y<fe.length;Y++){let ve=fe[Ee],me=fe[Y],de=ve.start+ve.count,be=xe(me.start,z.width,4),we=xe(ve.start,z.width,4);me.start<=de+1&&be===we&&xe(me.start+me.count-1,z.width,4)===be?ve.count=Math.max(ve.count,me.start+me.count-ve.start):(++Ee,fe[Ee]=me)}fe.length=Ee+1;let le=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,z.width);for(let Y=0,ve=fe.length;Y<ve;Y++){let me=fe[Y],de=Math.floor(me.start/4),be=Math.ceil(me.count/4),we=de%z.width,ze=Math.floor(de/z.width),Qe=be,Me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,we),t.pixelStorei(n.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(n.TEXTURE_2D,0,we,ze,Qe,Me,ee,oe,z.data)}G.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,le),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function Ue(G,z,ee){let oe=n.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),z.isData3DTexture&&(oe=n.TEXTURE_3D);let pe=Se(G,z),fe=z.source;t.bindTexture(oe,G.__webglTexture,n.TEXTURE0+ee);let Ee=i.get(fe);if(fe.version!==Ee.__version||pe===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let Me=Nt.getPrimaries(Nt.workingColorSpace),Je=z.colorSpace===Vi?null:Nt.getPrimaries(z.colorSpace),ht=z.colorSpace===Vi||Me===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}t.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment);let ae=b(z.image,!1,a.maxTextureSize);ae=De(z,ae);let Ce=o.convert(z.format,z.colorSpace),Y=o.convert(z.type),ve=y(z.internalFormat,Ce,Y,z.normalized,z.colorSpace,z.isVideoTexture);ue(oe,z);let me,de=z.mipmaps,be=z.isVideoTexture!==!0,we=Ee.__version===void 0||pe===!0,ze=fe.dataReady,Qe=A(z,ae);if(z.isDepthTexture)ve=x(z.format===Ea,z.type),we&&(be?t.texStorage2D(n.TEXTURE_2D,1,ve,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,ve,ae.width,ae.height,0,Ce,Y,null));else if(z.isDataTexture)if(de.length>0){be&&we&&t.texStorage2D(n.TEXTURE_2D,Qe,ve,de[0].width,de[0].height);for(let Me=0,Je=de.length;Me<Je;Me++)me=de[Me],be?ze&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,me.width,me.height,Ce,Y,me.data):t.texImage2D(n.TEXTURE_2D,Me,ve,me.width,me.height,0,Ce,Y,me.data);z.generateMipmaps=!1}else be?(we&&t.texStorage2D(n.TEXTURE_2D,Qe,ve,ae.width,ae.height),ze&&Ve(z,ae,Ce,Y)):t.texImage2D(n.TEXTURE_2D,0,ve,ae.width,ae.height,0,Ce,Y,ae.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){be&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,ve,de[0].width,de[0].height,ae.depth);for(let Me=0,Je=de.length;Me<Je;Me++)if(me=de[Me],z.format!==Dn)if(Ce!==null)if(be){if(ze)if(z.layerUpdates.size>0){let ht=yf(me.width,me.height,z.format,z.type);for(let Ne of z.layerUpdates){let Tt=me.data.subarray(Ne*ht/me.data.BYTES_PER_ELEMENT,(Ne+1)*ht/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,Ne,me.width,me.height,1,Ce,Tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,me.width,me.height,ae.depth,Ce,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,ve,me.width,me.height,ae.depth,0,me.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,me.width,me.height,ae.depth,Ce,Y,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,ve,me.width,me.height,ae.depth,0,Ce,Y,me.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{be&&we&&t.texStorage2D(n.TEXTURE_2D,Qe,ve,de[0].width,de[0].height);for(let Me=0,Je=de.length;Me<Je;Me++)me=de[Me],z.format!==Dn?Ce!==null?be?ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,me.width,me.height,Ce,me.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,ve,me.width,me.height,0,me.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?ze&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,me.width,me.height,Ce,Y,me.data):t.texImage2D(n.TEXTURE_2D,Me,ve,me.width,me.height,0,Ce,Y,me.data)}else if(z.isDataArrayTexture)if(be){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,ve,ae.width,ae.height,ae.depth),ze)if(z.layerUpdates.size>0){let Me=yf(ae.width,ae.height,z.format,z.type);for(let Je of z.layerUpdates){let ht=ae.data.subarray(Je*Me/ae.data.BYTES_PER_ELEMENT,(Je+1)*Me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,ae.width,ae.height,1,Ce,Y,ht)}z.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ce,Y,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ve,ae.width,ae.height,ae.depth,0,Ce,Y,ae.data);else if(z.isData3DTexture)be?(we&&t.texStorage3D(n.TEXTURE_3D,Qe,ve,ae.width,ae.height,ae.depth),ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ce,Y,ae.data)):t.texImage3D(n.TEXTURE_3D,0,ve,ae.width,ae.height,ae.depth,0,Ce,Y,ae.data);else if(z.isFramebufferTexture){if(we)if(be)t.texStorage2D(n.TEXTURE_2D,Qe,ve,ae.width,ae.height);else{let Me=ae.width,Je=ae.height;for(let ht=0;ht<Qe;ht++)t.texImage2D(n.TEXTURE_2D,ht,ve,Me,Je,0,Ce,Y,null),Me>>=1,Je>>=1}}else if(z.isHTMLTexture){if("texElementImage2D"in n){let Me=n.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),ae.parentNode!==Me){Me.appendChild(ae),d.add(z),Me.onpaint=Je=>{let ht=Je.changedElements;for(let Ne of d)ht.includes(Ne.image)&&(Ne.needsUpdate=!0)},Me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ae);else{let ht=n.RGBA,Ne=n.RGBA,Tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ht,Ne,Tt,ae)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(be&&we){let Me=Te(de[0]);t.texStorage2D(n.TEXTURE_2D,Qe,ve,Me.width,Me.height)}for(let Me=0,Je=de.length;Me<Je;Me++)me=de[Me],be?ze&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ce,Y,me):t.texImage2D(n.TEXTURE_2D,Me,ve,Ce,Y,me);z.generateMipmaps=!1}else if(be){if(we){let Me=Te(ae);t.texStorage2D(n.TEXTURE_2D,Qe,ve,Me.width,Me.height)}ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Y,ae)}else t.texImage2D(n.TEXTURE_2D,0,ve,Ce,Y,ae);M(z)&&z.mipmapsAutoUpdate===!0&&w(oe),Ee.__version=fe.version,z.onUpdate&&z.onUpdate(z)}G.__version=z.version}function We(G,z,ee){if(z.image.length!==6)return;let oe=Se(G,z),pe=z.source;t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+ee);let fe=i.get(pe);if(pe.version!==fe.__version||oe===!0){t.activeTexture(n.TEXTURE0+ee);let Ee=Nt.getPrimaries(Nt.workingColorSpace),le=z.colorSpace===Vi?null:Nt.getPrimaries(z.colorSpace),ae=z.colorSpace===Vi||Ee===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Ce=z.isCompressedTexture||z.image[0].isCompressedTexture,Y=z.image[0]&&z.image[0].isDataTexture,ve=[];for(let Ne=0;Ne<6;Ne++)!Ce&&!Y?ve[Ne]=b(z.image[Ne],!0,a.maxCubemapSize):ve[Ne]=Y?z.image[Ne].image:z.image[Ne],ve[Ne]=De(z,ve[Ne]);let me=ve[0],de=o.convert(z.format,z.colorSpace),be=o.convert(z.type),we=y(z.internalFormat,de,be,z.normalized,z.colorSpace),ze=z.isVideoTexture!==!0,Qe=fe.__version===void 0||oe===!0,Me=pe.dataReady,Je=A(z,me);ue(n.TEXTURE_CUBE_MAP,z);let ht;if(z.isDepthTexture){if(we=x(z.format===Ea,z.type),Qe)if(ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,we,me.width,me.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,me.width,me.height,0,de,be,null)}else if(Ce){ze&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,we,me.width,me.height);for(let Ne=0;Ne<6;Ne++){ht=ve[Ne].mipmaps;for(let Tt=0;Tt<ht.length;Tt++){let st=ht[Tt];z.format!==Dn?de!==null?ze?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,0,0,st.width,st.height,de,st.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,we,st.width,st.height,0,st.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,0,0,st.width,st.height,de,be,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt,we,st.width,st.height,0,de,be,st.data)}}}else{if(ht=z.mipmaps,ze&&Qe){ht.length>0&&Je++;let Ne=Te(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,we,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Y){ze?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ve[Ne].width,ve[Ne].height,de,be,ve[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,ve[Ne].width,ve[Ne].height,0,de,be,ve[Ne].data);for(let Tt=0;Tt<ht.length;Tt++){let vt=ht[Tt].image[Ne].image;ze?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,0,0,vt.width,vt.height,de,be,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,we,vt.width,vt.height,0,de,be,vt.data)}}else{ze?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,de,be,ve[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,de,be,ve[Ne]);for(let Tt=0;Tt<ht.length;Tt++){let st=ht[Tt];ze?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,0,0,de,be,st.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Tt+1,we,de,be,st.image[Ne])}}}M(z)&&z.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),fe.__version=pe.version,z.onUpdate&&z.onUpdate(z)}G.__version=z.version}function Fe(G,z,ee,oe,pe,fe){let Ee=o.convert(ee.format,ee.colorSpace),le=o.convert(ee.type),ae=y(ee.internalFormat,Ee,le,ee.normalized,ee.colorSpace),Ce=i.get(z),Y=i.get(ee);if(Y.__renderTarget=z,!Ce.__hasExternalTextures){let ve=Math.max(1,z.width>>fe),me=Math.max(1,z.height>>fe);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,fe,ae,ve,me,z.depth,0,Ee,le,null):t.texImage2D(pe,fe,ae,ve,me,0,Ee,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,G),$(z)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,pe,Y.__webglTexture,0,zt(z)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,pe,Y.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(G,z,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,G),z.depthBuffer){let oe=z.depthTexture,pe=oe&&oe.isDepthTexture?oe.type:null,fe=x(z.stencilBuffer,pe),Ee=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$(z)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(z),fe,z.width,z.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(z),fe,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,fe,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,G)}else{let oe=z.textures;for(let pe=0;pe<oe.length;pe++){let fe=oe[pe],Ee=o.convert(fe.format,fe.colorSpace),le=o.convert(fe.type),ae=y(fe.internalFormat,Ee,le,fe.normalized,fe.colorSpace);$(z)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(z),ae,z.width,z.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(z),ae,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,ae,z.width,z.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(G,z,ee){let oe=z.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,G),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=i.get(z.depthTexture);pe.__renderTarget=z;let fe=oe?z.depthTexture.image[0]:z.depthTexture.image;(!pe.__webglTexture||fe.width!==z.width||fe.height!==z.height)&&(fe.width=z.width,fe.height=z.height,z.depthTexture.needsUpdate=!0),oe?ne(z.depthTexture,0):Z(z.depthTexture,0);let Ee=pe.__webglTexture,le=zt(z),ae=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,Ce=z.depthTexture.format===Ea?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(z.depthTexture.format===ba)$(z)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,ae,Ee,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,ae,Ee,0);else if(z.depthTexture.format===Ea)$(z)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,ae,Ee,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,ae,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(G){let z=i.get(G),ee=G.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==G.depthTexture){let oe=G.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),oe){let pe=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,oe.removeEventListener("dispose",pe)};oe.addEventListener("dispose",pe),z.__depthDisposeCallback=pe}z.__boundDepthTexture=oe}if(G.depthTexture&&!z.__autoAllocateDepthBuffer)if(ee)for(let oe=0;oe<6;oe++)mt(z.__webglFramebuffer[oe],G,oe);else G.texture.mipmaps.length>0?mt(z.__webglFramebuffer[0],G,0):mt(z.__webglFramebuffer,G,0);else if(ee){z.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer[oe]),z.__webglDepthbuffer[oe]===void 0)z.__webglDepthbuffer[oe]=n.createRenderbuffer(),_t(z.__webglDepthbuffer[oe],G,!1);else{let pe=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=z.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,fe)}}else if(G.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=n.createRenderbuffer(),_t(z.__webglDepthbuffer,G,!1);else{let pe=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=z.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(G,z,ee){let oe=i.get(G);z!==void 0&&Fe(oe.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&Ct(G)}function $t(G){let z=G.texture,ee=i.get(G),oe=i.get(z);G.addEventListener("dispose",D),F(G);let pe=G.textures,fe=G.isWebGLCubeRenderTarget===!0,Ee=pe.length>1;if(Ee||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=z.version,r.memory.textures++),fe){ee.__webglFramebuffer=[];for(let le=0;le<6;le++)if(z.mipmaps.length>0){ee.__webglFramebuffer[le]=[];for(let ae=0;ae<z.mipmaps.length;ae++)ee.__webglFramebuffer[le][ae]=n.createFramebuffer()}else ee.__webglFramebuffer[le]=n.createFramebuffer()}else{if(z.mipmaps.length>0){ee.__webglFramebuffer=[];for(let le=0;le<z.mipmaps.length;le++)ee.__webglFramebuffer[le]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let le=0,ae=pe.length;le<ae;le++){let Ce=i.get(pe[le]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),r.memory.textures++)}if(G.samples>0&&$(G)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let le=0;le<pe.length;le++){let ae=pe[le];ee.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[le]);let Ce=o.convert(ae.format,ae.colorSpace),Y=o.convert(ae.type),ve=y(ae.internalFormat,Ce,Y,ae.normalized,ae.colorSpace,G.isXRRenderTarget===!0),me=zt(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,me,ve,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,ee.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(ee.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),ue(n.TEXTURE_CUBE_MAP,z);for(let le=0;le<6;le++)if(z.mipmaps.length>0)for(let ae=0;ae<z.mipmaps.length;ae++)Fe(ee.__webglFramebuffer[le][ae],G,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ae);else Fe(ee.__webglFramebuffer[le],G,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);M(z)?w(n.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let le=0,ae=pe.length;le<ae;le++){let Ce=pe[le],Y=i.get(Ce),ve=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(ve=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,Y.__webglTexture),ue(ve,Ce),Fe(ee.__webglFramebuffer,G,Ce,n.COLOR_ATTACHMENT0+le,ve,0),M(Ce)&&w(ve)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(le=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,oe.__webglTexture),ue(le,z),z.mipmaps.length>0)for(let ae=0;ae<z.mipmaps.length;ae++)Fe(ee.__webglFramebuffer[ae],G,z,n.COLOR_ATTACHMENT0,le,ae);else Fe(ee.__webglFramebuffer,G,z,n.COLOR_ATTACHMENT0,le,0);M(z)?w(le):z.mipmaps.length>0&&n.texParameteri(le,n.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),t.unbindTexture()}G.depthBuffer&&Ct(G)}function K(G){let z=G.textures;for(let ee=0,oe=z.length;ee<oe;ee++){let pe=z[ee];if(M(pe)&&pe.mipmapsAutoUpdate===!0){let fe=_(G),Ee=i.get(pe).__webglTexture;t.bindTexture(fe,Ee),w(fe),t.unbindTexture()}}}let Zt=[];function At(G){if(G.samples>0){if($(G)===!1){let z=G.textures,ee=G.width,oe=G.height,pe=n.COLOR_BUFFER_BIT,fe=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(G),le=z.length>1;if(le)for(let Ce=0;Ce<z.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ce=0;Ce<z.length;Ce++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let Y=i.get(z[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Y,0)}n.blitFramebuffer(0,0,ee,oe,0,0,ee,oe,pe,n.NEAREST),l===!0&&(Zt.length=0,Zt.push(n.COLOR_ATTACHMENT0+Ce),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&Zt.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Ce=0;Ce<z.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let Y=i.get(z[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,Y,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let z=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[z])}}}function zt(G){return Math.min(a.maxSamples,G.samples)}function $(G){let z=i.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function Oe(G){let z=r.render.frame;u.get(G)!==z&&(u.set(G,z),G.update())}function De(G,z){let ee=G.colorSpace,oe=G.format,pe=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ee!==_a&&ee!==Vi&&(Nt.getTransfer(ee)===jt?(oe!==Dn||pe!==mn)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",ee)),z}function Te(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=U,this.getTextureUnits=O,this.setTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=Q,this.setTexture3D=se,this.setTextureCube=ne,this.rebindTextures=Ge,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=$,this.dispose=R}function c_(n,e){function t(i,a=Vi){let o,r=Nt.getTransfer(a);if(i===mn)return n.UNSIGNED_BYTE;if(i===Nc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===of)return n.BYTE;if(i===rf)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===Dc)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===cf)return n.ALPHA;if(i===uf)return n.RGB;if(i===Dn)return n.RGBA;if(i===ba)return n.DEPTH_COMPONENT;if(i===Ea)return n.DEPTH_STENCIL;if(i===Ja)return n.RED;if(i===Fc)return n.RED_INTEGER;if(i===$a)return n.RG;if(i===zc)return n.RG_INTEGER;if(i===Oc)return n.RGBA_INTEGER;if(i===Bs||i===ks||i===Vs||i===Gs)if(r===jt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Bs)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ks)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Bs)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ks)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vs)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gs)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bc||i===kc||i===Vc||i===Gc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Bc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hc||i===Wc||i===qc||i===jc||i===Xc||i===Hs||i===Yc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Hc||i===Wc)return r===jt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===qc)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===jc)return o.COMPRESSED_R11_EAC;if(i===Xc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Hs)return o.COMPRESSED_RG11_EAC;if(i===Yc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zc||i===Jc||i===$c||i===Kc||i===Qc||i===e0||i===t0||i===n0||i===i0||i===a0||i===o0||i===r0||i===s0||i===l0)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Zc)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jc)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qc)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===e0)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===t0)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===n0)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===i0)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===a0)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===o0)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===r0)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===s0)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===l0)return r===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===c0||i===u0||i===f0)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===c0)return r===jt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===u0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===f0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===d0||i===h0||i===Ws||i===p0)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===d0)return o.COMPRESSED_RED_RGTC1_EXT;if(i===h0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ws)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===p0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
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

}`,Pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Is(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pt({vertexShader:u_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},If=class extends Ki{constructor(e,t){super();let i=this,a=null,o=1,r=null,s="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,h=null,v=typeof XRWebGLBinding<"u",g=new Pf,m={},b=t.getContextAttributes(),M=null,w=null,_=[],y=[],x=new Ye,A=null,F=null,L=new $n;L.viewport=new ut;let E=new $n;E.viewport=new ut;let D=[L,E],S=new Ec,C=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=_[q];return Z===void 0&&(Z=new Rr,_[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=_[q];return Z===void 0&&(Z=new Rr,_[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=_[q];return Z===void 0&&(Z=new Rr,_[q]=Z),Z.getHandSpace()};function P(q){let Z=y.indexOf(q.inputSource);if(Z===-1)return;let Q=_[Z];Q!==void 0&&(Q.update(q.inputSource,q.frame,c||r),Q.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){a.removeEventListener("select",P),a.removeEventListener("selectstart",P),a.removeEventListener("selectend",P),a.removeEventListener("squeeze",P),a.removeEventListener("squeezestart",P),a.removeEventListener("squeezeend",P),a.removeEventListener("end",N),a.removeEventListener("inputsourceschange",V);for(let q=0;q<_.length;q++){let Z=y[q];Z!==null&&(y[q]=null,_[q].disconnect(Z))}C=null,R=null,g.reset();for(let q in m)delete m[q];if(e.setRenderTarget(M),p=null,f=null,d=null,a=null,w=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),F!==null){let q=F.camera;q.fov=F.fov,q.zoom=F.zoom,q.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,i.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,i.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return h},this.getSession=function(){return a},this.setSession=async function(q){if(a=q,a!==null){if(M=e.getRenderTarget(),a.addEventListener("select",P),a.addEventListener("selectstart",P),a.addEventListener("selectend",P),a.addEventListener("squeeze",P),a.addEventListener("squeezestart",P),a.addEventListener("squeezeend",P),a.addEventListener("end",N),a.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,se=null,ne=null;b.depth&&(ne=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=b.stencil?Ea:ba,se=b.stencil?Lo:ki);let Ae={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:o};d=this.getBinding(),f=d.createProjectionLayer(Ae),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Yt(f.textureWidth,f.textureHeight,{format:Dn,type:mn,depthTexture:new Ma(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(a,t,Q),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Yt(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(s),X.setContext(a),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(q){for(let Z=0;Z<q.removed.length;Z++){let Q=q.removed[Z],se=y.indexOf(Q);se>=0&&(y[se]=null,_[se].disconnect(Q))}for(let Z=0;Z<q.added.length;Z++){let Q=q.added[Z],se=y.indexOf(Q);if(se===-1){for(let Ae=0;Ae<_.length;Ae++)if(Ae>=y.length){y.push(Q),se=Ae;break}else if(y[Ae]===null){y[Ae]=Q,se=Ae;break}if(se===-1)break}let ne=_[se];ne&&ne.connect(Q)}}function T(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(a===null)return;let Z=q.near,Q=q.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),S.near=E.near=L.near=Z,S.far=E.far=L.far=Q,(C!==S.near||R!==S.far)&&(a.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,R=S.far),S.layers.mask=q.layers.mask|6,L.layers.mask=S.layers.mask&-5,E.layers.mask=S.layers.mask&-3;let se=q.parent,ne=S.cameras;T(S,se);for(let Ae=0;Ae<ne.length;Ae++)T(ne[Ae],se);S.projectionMatrix.copy(L.projectionMatrix),S.projectionMatrixInverse.copy(L.projectionMatrixInverse),F===null&&q.isPerspectiveCamera&&(F={camera:q,fov:q.fov,zoom:q.zoom}),U(q,S,se)};function U(q,Z,Q){Q===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(Q.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ar*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)},this.getCameraTexture=function(q){return m[q]};let O=null;function H(q,Z){if(u=Z.getViewerPose(c||r),h=Z,u!==null){let Q=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let se=!1;Q.length!==S.cameras.length&&(S.cameras.length=0,se=!0);for(let te=0;te<Q.length;te++){let ue=Q[te],Se=null;if(p!==null)Se=p.getViewport(ue);else{let Ve=d.getViewSubImage(f,ue);Se=Ve.viewport,te===0&&(e.setRenderTargetTextures(w,Ve.colorTexture,Ve.depthStencilTexture),e.setRenderTarget(w))}let xe=D[te];xe===void 0&&(xe=new $n,xe.layers.enable(te),xe.viewport=new ut,D[te]=xe),xe.matrix.fromArray(ue.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ue.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Se.x,Se.y,Se.width,Se.height),te===0&&(S.matrix.copy(xe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),se===!0&&S.cameras.push(xe)}let ne=a.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let te=d.getDepthInformation(Q[0]);te&&te.isValid&&te.texture&&g.init(te,a.renderState)}if(ne&&ne.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let te=0;te<Q.length;te++){let ue=Q[te].camera;if(ue){let Se=m[ue];Se||(Se=new Is,m[ue]=Se);let xe=d.getCameraImage(ue);Se.sourceTexture=xe}}}}for(let Q=0;Q<_.length;Q++){let se=y[Q],ne=_[Q];se!==null&&ne!==void 0&&ne.update(se,Z,c||r)}O&&O(q,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),h=null}let X=new Pp;X.setAnimationLoop(H),this.setAnimationLoop=function(q){O=q},this.dispose=function(){}}},d_=new ct,kp=new xt;kp.set(-1,0,0,0,1,0,0,0,1);function h_(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,xf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,b,M,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(g,m):m.isMeshLambertMaterial?(o(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(g,m),d(g,m)):m.isMeshPhongMaterial?(o(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,w)):m.isMeshMatcapMaterial?(o(g,m),h(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),v(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&s(g,m)):m.isPointsMaterial?l(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),M=b.envMap,w=b.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(kp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function s(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function h(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function p_(n,e,t,i){let a={},o={};function r(b,M){let w=M.program;i.uniformBlockBinding(b,w,a[b.id])}function s(b,M){let w=a[b.id];w===void 0&&(h(b),w=l(b),a[b.id]=w,b.addEventListener("dispose",g));let _=M.program;i.updateUBOMapping(b,_);let y=e.render.frame;o[b.id]!==y&&(c(b),o[b.id]=y)}function l(b){let M=n.createBuffer(),w=b.__size,_=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,_),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(b){let M=a[b.id],w=b.uniforms,_=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,x=w.length;y<x;y++){let A=w[y];if(Array.isArray(A))for(let F=0,L=A.length;F<L;F++)u(A[F],y,F,_);else u(A,y,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,M,w,_){if(f(b,M,w,_)===!0){let y=b.__offset,x=b.value;if(Array.isArray(x)){let A=0;for(let F=0;F<x.length;F++){let L=x[F],E=v(L,!0);d(L,b.__data,A),A+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function d(b,M,w){typeof b=="number"||typeof b=="boolean"?M[w]=b:b.isMatrix3?(M[w]=b.elements[0],M[w+1]=b.elements[1],M[w+2]=b.elements[2],M[w+3]=0,M[w+4]=b.elements[3],M[w+5]=b.elements[4],M[w+6]=b.elements[5],M[w+7]=0,M[w+8]=b.elements[6],M[w+9]=b.elements[7],M[w+10]=b.elements[8],M[w+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-w),w):b.toArray(M,w)}function f(b,M,w,_){let y=b.value,x=M+"_"+w;if(Array.isArray(y)){_[x]===void 0&&(_[x]=[]);let A=_[x],F=!1;for(let L=0;L<y.length;L++)p(y[L],A,L)===!0&&(F=!0);return F}return p(y,_,x)}function p(b,M,w){if(M[w]===void 0)return typeof b=="number"||typeof b=="boolean"?M[w]=b:ArrayBuffer.isView(b)?M[w]=b.slice():M[w]=b.clone(),!0;{let _=M[w];if(typeof b=="number"||typeof b=="boolean"){if(_!==b)return M[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(_.equals(b)===!1)return _.copy(b),!0}}return!1}function h(b){let M=b.uniforms,w=0,_=16;for(let x=0,A=M.length;x<A;x++){let F=Array.isArray(M[x])?M[x]:[M[x]];for(let L=0,E=F.length;L<E;L++){let D=F[L],S=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(M[x])||Array.isArray(D.value),R=w;for(let N=0,V=S.length;N<V;N++){let T=S[N],U=v(T,C),O=w%_,H=O%U.boundary,X=O+H;w+=H,X!==0&&_-X<U.storage&&(w+=_-X),N===0&&(R=w),w+=U.storage}let P=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new P((w-R)/Float32Array.BYTES_PER_ELEMENT),D.__offset=R}}let y=w%_;return y>0&&(w+=_-y),b.__size=w,b.__cache={},this}function v(b,M){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(b){let M=b.target;M.removeEventListener("dispose",g),n.deleteBuffer(a[M.id]),delete a[M.id],delete o[M.id]}function m(){for(let b in a)n.deleteBuffer(a[b]);a={},o={}}return{bind:r,update:s,dispose:m}}var m_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ia=null;function g_(){return ia===null&&(ia=new An(m_,16,16,$a,qn),ia.name="DFG_LUT",ia.minFilter=qt,ia.magFilter=qt,ia.wrapS=$i,ia.wrapT=$i,ia.generateMipmaps=!1,ia.needsUpdate=!0),ia}var x0=class{constructor(e={}){let{canvas:t=Qh(),context:i=null,depth:a=!0,stencil:o=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=mn}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=r;let v=p,g=new Set([Oc,zc,Fc]),m=new Set([mn,ki,Br,Lo,Nc,Uc]),b=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},_=null,y=null,x=[],A=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,E=!1,D=null,S=null,C=null,R=null;this._outputColorSpace=an;let P=0,N=0,V=null,T=-1,U=null,O=new ut,H=new ut,X=null,q=new ke(0),Z=0,Q=t.width,se=t.height,ne=1,Ae=null,Be=null,te=new ut(0,0,Q,se),ue=new ut(0,0,Q,se),Se=!1,xe=new Qi,Ve=new cc,Ue=!1,We=!1,Fe=new ct,_t=new j,mt=new ut,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function $t(){return V===null?ne:1}let K=i;function Zt(B,J){return t.getContext(B,J)}let At,zt,$,Oe,De,Te,G,z,ee,oe,pe,fe,Ee,le,ae,Ce,Y,ve,me,de,be,we,ze;try{let B={alpha:!0,depth:a,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),K===null){let J="webgl2";if(K=Zt(J,B),K===null)throw Zt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(B){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),gt("WebGLRenderer: "+B.message),B}function Qe(){At=new Ex(K),At.init(),be=new c_(K,At),zt=new gx(K,At,e,be),$=new s_(K,At),zt.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),S=K.createFramebuffer(),C=K.createFramebuffer(),R=K.createFramebuffer(),Oe=new Px(K),De=new Xb,Te=new l_(K,At,$,De,zt,be,Oe),G=new Tx(L),z=new Lg(K),we=new px(K,z),ee=new Cx(K,z,Oe,we),oe=new Lx(K,ee,z,we,Oe),ve=new Ix(K,zt,Te),ae=new vx(De),pe=new jb(L,G,At,zt,we,ae),fe=new h_(L,De),Ee=new Zb,le=new t_(At),Y=new hx(L,G,$,oe,h,l),Ce=new r_(L,oe,zt),ze=new p_(K,Oe,zt,$),me=new mx(K,At,Oe),de=new Rx(K,At,Oe),Oe.programs=pe.programs,L.capabilities=zt,L.extensions=At,L.properties=De,L.renderLists=Ee,L.shadowMap=Ce,L.state=$,L.info=Oe}v!==mn&&(F=new Nx(v,t.width,t.height,s,a,o));let Me=new If(L,K);this.xr=Me,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let B=At.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=At.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(B){B!==void 0&&(ne=B,this.setSize(Q,se,!1))},this.getSize=function(B){return B.set(Q,se)},this.setSize=function(B,J,he=!0){if(Me.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=B,se=J,t.width=Math.floor(B*ne),t.height=Math.floor(J*ne),he===!0&&(t.style.width=B+"px",t.style.height=J+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,B,J)},this.getDrawingBufferSize=function(B){return B.set(Q*ne,se*ne).floor()},this.setDrawingBufferSize=function(B,J,he){Q=B,se=J,ne=he,t.width=Math.floor(B*he),t.height=Math.floor(J*he),this.setViewport(0,0,B,J)},this.setEffects=function(B){if(v===mn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let J=0;J<B.length;J++)if(B[J].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(O)},this.getViewport=function(B){return B.copy(te)},this.setViewport=function(B,J,he,ie){B.isVector4?te.set(B.x,B.y,B.z,B.w):te.set(B,J,he,ie),$.viewport(O.copy(te).multiplyScalar($t()).round())},this.getScissor=function(B){return B.copy(ue)},this.setScissor=function(B,J,he,ie){B.isVector4?ue.set(B.x,B.y,B.z,B.w):ue.set(B,J,he,ie),$.scissor(H.copy(ue).multiplyScalar($t()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(B){$.setScissorTest(Se=B)},this.setOpaqueSort=function(B){Ae=B},this.setTransparentSort=function(B){Be=B},this.getClearColor=function(B){return B.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(B=!0,J=!0,he=!0){let ie=0;if(B){let re=!1;if(V!==null){let qe=V.texture.format;re=g.has(qe)}if(re){let qe=V.texture.type,tt=m.has(qe),He=Y.getClearColor(),Ke=Y.getClearAlpha(),lt=He.r,yt=He.g,Lt=He.b;tt?(b[0]=lt,b[1]=yt,b[2]=Lt,b[3]=Ke,K.clearBufferuiv(K.COLOR,0,b)):(M[0]=lt,M[1]=yt,M[2]=Lt,M[3]=Ke,K.clearBufferiv(K.COLOR,0,M))}else ie|=K.COLOR_BUFFER_BIT}J&&(ie|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(ie|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&K.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),D=B},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Y.dispose(),Ee.dispose(),le.dispose(),Te.dispose(),De.dispose(),G.dispose(),oe.dispose(),ee.dispose(),we.dispose(),ze.dispose(),pe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",za),Me.removeEventListener("sessionend",bl),Zi.stop()};function Je(B){B.preventDefault(),pf("WebGLRenderer: Context Lost."),E=!0}function ht(){pf("WebGLRenderer: Context Restored."),E=!1;let B=Oe.autoReset,J=Ce.enabled,he=Ce.autoUpdate,ie=Ce.needsUpdate,re=Ce.type;Qe(),Oe.autoReset=B,Ce.enabled=J,Ce.autoUpdate=he,Ce.needsUpdate=ie,Ce.type=re}function Ne(B){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Tt(B){let J=B.target;J.removeEventListener("dispose",Tt),st(J)}function st(B){vt(B),De.remove(B)}function vt(B){let J=De.get(B).programs;J!==void 0&&(J.forEach(function(he){pe.releaseProgram(he)}),B.isShaderMaterial&&pe.releaseShaderCache(B))}this.renderBufferDirect=function(B,J,he,ie,re,qe){J===null&&(J=Ct);let tt=re.isMesh&&re.matrixWorld.determinantAffine()<0,He=w1(B,J,he,ie,re);$.setMaterial(ie,tt);let Ke=he.index,lt=1;if(ie.wireframe===!0){if(Ke=ee.getWireframeAttribute(he),Ke===void 0)return;lt=2}let yt=he.drawRange,Lt=he.attributes.position,at=yt.start*lt,Dt=(yt.start+yt.count)*lt;qe!==null&&(at=Math.max(at,qe.start*lt),Dt=Math.min(Dt,(qe.start+qe.count)*lt)),Ke!==null?(at=Math.max(at,0),Dt=Math.min(Dt,Ke.count)):Lt!=null&&(at=Math.max(at,0),Dt=Math.min(Dt,Lt.count));let Mn=Dt-at;if(Mn<0||Mn===1/0)return;we.setup(re,ie,He,he,Ke);let Qt,Jt=me;if(Ke!==null&&(Qt=z.get(Ke),Jt=de,Jt.setIndex(Qt)),re.isMesh)ie.wireframe===!0?($.setLineWidth(ie.wireframeLinewidth*$t()),Jt.setMode(K.LINES)):Jt.setMode(K.TRIANGLES);else if(re.isLine){let Vn=ie.linewidth;Vn===void 0&&(Vn=1),$.setLineWidth(Vn*$t()),re.isLineSegments?Jt.setMode(K.LINES):re.isLineLoop?Jt.setMode(K.LINE_LOOP):Jt.setMode(K.LINE_STRIP)}else re.isPoints?Jt.setMode(K.POINTS):re.isSprite&&Jt.setMode(K.TRIANGLES);if(re.isBatchedMesh)if(At.get("WEBGL_multi_draw"))Jt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Vn=re._multiDrawStarts,ot=re._multiDrawCounts,Jn=re._multiDrawCount,Wt=Ke?z.get(Ke).bytesPerElement:1,xo=De.get(ie).currentProgram.getUniforms();for(let Gn=0;Gn<Jn;Gn++)xo.setValue(K,"_gl_DrawID",Gn),Jt.render(Vn[Gn]/Wt,ot[Gn])}else if(re.isInstancedMesh)Jt.renderInstances(at,Mn,re.count);else if(he.isInstancedBufferGeometry){let Vn=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,ot=Math.min(he.instanceCount,Vn);Jt.renderInstances(at,Mn,ot)}else Jt.render(at,Mn)};function _i(B,J,he,ie){D!==null&&B.isNodeMaterial&&D.setObject(ie,B),Ue===!0&&ae.setState(B,he,!1),B.transparent===!0&&B.side===_n&&B.forceSinglePass===!1?(B.side=tn,B.needsUpdate=!0,ls(B,J,ie),B.side=ni,B.needsUpdate=!0,ls(B,J,ie),B.side=_n):ls(B,J,ie)}this.compile=function(B,J,he=null){he===null&&(he=B),D!==null&&D.renderStart(B,J,he),y=le.get(he),y.init(J),A.push(y),he.traverseVisible(function(re){re.isLight&&re.layers.test(J.layers)&&(y.pushLight(re),re.castShadow&&y.pushShadow(re))}),B!==he&&B.traverseVisible(function(re){re.isLight&&re.layers.test(J.layers)&&(y.pushLight(re),re.castShadow&&y.pushShadow(re))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),We=this.localClippingEnabled,Ue=ae.init(this.clippingPlanes,We),Ue===!0&&ae.setGlobalState(this.clippingPlanes,J),D!==null&&Ce.render(y.state.shadowsArray,he,J);let ie=new Set;return B.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let qe=re.material;if(qe)if(Array.isArray(qe))for(let tt=0;tt<qe.length;tt++){let He=qe[tt];_i(He,he,J,re),ie.add(He)}else _i(qe,he,J,re),ie.add(qe)}),y=A.pop(),D!==null&&D.renderEnd(),ie},this.compileAsync=function(B,J,he=null){let ie=this.compile(B,J,he);return new Promise(re=>{function qe(){if(ie.forEach(function(tt){let Ke=De.get(tt).currentProgram;(Ke===void 0||Ke.isReady())&&ie.delete(tt)}),ie.size===0){re(B);return}setTimeout(qe,10)}At.get("KHR_parallel_shader_compile")!==null?qe():setTimeout(qe,10)})};let Kt=null;function kn(B){Kt&&Kt(B)}function za(){Zi.stop()}function bl(){Zi.start()}let Zi=new Pp;Zi.setAnimationLoop(kn),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(B){Kt=B,Me.setAnimationLoop(B),B===null?Zi.stop():Zi.start()},Me.addEventListener("sessionstart",za),Me.addEventListener("sessionend",bl),this.render=function(B,J){if(J!==void 0&&J.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;D!==null&&D.renderStart(B,J);let he=Me.enabled===!0&&Me.isPresenting===!0,ie=F!==null&&(V===null||he)&&F.begin(L,V);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(J),J=Me.getCamera()),B.isScene===!0&&B.onBeforeRender(L,B,J,V),y=le.get(B,A.length),y.init(J),y.state.textureUnits=Te.getTextureUnits(),A.push(y),Fe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Ve.setFromArrayCamera(J):xe.setFromProjectionMatrix(Fe,Si,J.reversedDepth),We=this.localClippingEnabled,Ue=ae.init(this.clippingPlanes,We),_=Ee.get(B,x.length),_.init(),x.push(_),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let tt=L.xr.getDepthSensingMesh();tt!==null&&ar(tt,J,-1/0,L.sortObjects)}ar(B,J,0,L.sortObjects),_.finish(),D!==null&&D.updateLights(y.state.lightsArray),L.sortObjects===!0&&_.sort(Ae,Be),Ge=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Ge&&Y.addToRenderList(_,B),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&ae.beginShadows();let re=y.state.shadowsArray;if(Ce.render(re,B,J),Ue===!0&&ae.endShadows(),(ie&&F.hasRenderPass())===!1){let tt=_.opaque,He=_.transmissive;if(y.setupLights(),J.isArrayCamera){let Ke=J.cameras;if(He.length>0)for(let lt=0,yt=Ke.length;lt<yt;lt++){let Lt=Ke[lt];_l(tt,He,B,Lt)}Ge&&Y.render(B);for(let lt=0,yt=Ke.length;lt<yt;lt++){let Lt=Ke[lt];ss(_,B,Lt,Lt.viewport)}}else He.length>0&&_l(tt,He,B,J),Ge&&Y.render(B),ss(_,B,J)}V!==null&&N===0&&(Te.updateMultisampleRenderTarget(V),Te.updateRenderTargetMipmap(V)),ie&&F.end(L),B.isScene===!0&&B.onAfterRender(L,B,J),we.resetDefaultState(),T=-1,U=null,A.pop(),A.length>0?(y=A[A.length-1],Te.setTextureUnits(y.state.textureUnits),Ue===!0&&ae.setGlobalState(L.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?_=x[x.length-1]:_=null,D!==null&&D.renderEnd()};function ar(B,J,he,ie){if(B.visible===!1)return;if(B.layers.test(J.layers)){if(B.isGroup)he=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(J);else if(B.isLight)y.pushLight(B),B.castShadow&&y.pushShadow(B);else if(B.isSprite){let tt=J.isArrayCamera?Ve:xe;if(!B.frustumCulled||B.intersectsFrustum(tt)){ie&&mt.setFromMatrixPosition(B.matrixWorld).applyMatrix4(Fe);let He=oe.update(B),Ke=B.material;Ke.visible&&_.push(B,He,Ke,he,mt.z,null,J)}}else if(B.isMesh||B.isLine||B.isPoints){let tt=J.isArrayCamera?Ve:xe;if(!B.frustumCulled||B.intersectsFrustum(tt)){let He=oe.update(B),Ke=B.material;if(ie&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),mt.copy(B.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),mt.copy(He.boundingSphere.center)),mt.applyMatrix4(B.matrixWorld).applyMatrix4(Fe)),Array.isArray(Ke)){let lt=He.groups;for(let yt=0,Lt=lt.length;yt<Lt;yt++){let at=lt[yt],Dt=Ke[at.materialIndex];Dt&&Dt.visible&&_.push(B,He,Dt,he,mt.z,at,J)}}else Ke.visible&&_.push(B,He,Ke,he,mt.z,null,J)}}}let qe=B.children;for(let tt=0,He=qe.length;tt<He;tt++)ar(qe[tt],J,he,ie)}function ss(B,J,he,ie){let{opaque:re,transmissive:qe,transparent:tt}=B;y.setupLightsView(he),Ue===!0&&ae.setGlobalState(L.clippingPlanes,he),ie&&$.viewport(O.copy(ie)),re.length>0&&Ii(re,J,he),qe.length>0&&Ii(qe,J,he),tt.length>0&&Ii(tt,J,he),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function _l(B,J,he,ie){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ie.id]===void 0){let at=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ie.id]=new Yt(1,1,{generateMipmaps:!0,type:at?qn:mn,minFilter:kt,samples:Math.max(4,zt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let qe=y.state.transmissionRenderTarget[ie.id],tt=ie.viewport||O;qe.setSize(tt.z*L.transmissionResolutionScale,tt.w*L.transmissionResolutionScale);let He=L.getRenderTarget(),Ke=L.getActiveCubeFace(),lt=L.getActiveMipmapLevel();L.setRenderTarget(qe),L.getClearColor(q),Z=L.getClearAlpha(),Z<1&&L.setClearColor(16777215,.5),L.clear(),Ge&&Y.render(he);let yt=L.toneMapping;L.toneMapping=Ai;let Lt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),y.setupLightsView(ie),Ue===!0&&ae.setGlobalState(L.clippingPlanes,ie),Ii(B,he,ie),Te.updateMultisampleRenderTarget(qe),Te.updateRenderTargetMipmap(qe),At.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Dt=0,Mn=J.length;Dt<Mn;Dt++){let Qt=J[Dt],{object:Jt,geometry:Vn,material:ot,group:Jn}=Qt;if(ot.side===_n&&Jt.layers.test(ie.layers)){let Wt=ot.side;ot.side=tn,ot.needsUpdate=!0,Rd(Jt,he,ie,Vn,ot,Jn),ot.side=Wt,ot.needsUpdate=!0,at=!0}}at===!0&&(Te.updateMultisampleRenderTarget(qe),Te.updateRenderTargetMipmap(qe))}L.setRenderTarget(He,Ke,lt),L.setClearColor(q,Z),Lt!==void 0&&(ie.viewport=Lt),L.toneMapping=yt}function Ii(B,J,he){let ie=J.isScene===!0?J.overrideMaterial:null;for(let re=0,qe=B.length;re<qe;re++){let tt=B[re],{object:He,geometry:Ke,group:lt}=tt,yt=tt.material;yt.allowOverride===!0&&ie!==null&&(yt=ie),He.layers.test(he.layers)&&Rd(He,J,he,Ke,yt,lt)}}function Rd(B,J,he,ie,re,qe){D!==null&&re.isNodeMaterial&&D.setObject(B,re),B.onBeforeRender(L,J,he,ie,re,qe),B.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),re.onBeforeRender(L,J,he,ie,B,qe),re.transparent===!0&&re.side===_n&&re.forceSinglePass===!1?(re.side=tn,re.needsUpdate=!0,L.renderBufferDirect(he,J,ie,re,B,qe),re.side=ni,re.needsUpdate=!0,L.renderBufferDirect(he,J,ie,re,B,qe),re.side=_n):L.renderBufferDirect(he,J,ie,re,B,qe),B.onAfterRender(L,J,he,ie,re,qe)}function Pd(B){let J=0;for(let he of B)he.texture!==null&&J++;return J}function ls(B,J,he){J.isScene!==!0&&(J=Ct);let ie=De.get(B),re=y.state.lights,qe=y.state.shadowsArray,tt=re.state.version,He=pe.getParameters(B,re.state,qe,J,he,y.state.lightProbeGridArray),Ke=pe.getProgramCacheKey(He),lt=ie.programs;ie.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?J.environment:null,ie.fog=J.fog;let yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;ie.envMap=G.get(B.envMap||ie.environment,yt),ie.envMapRotation=ie.environment!==null&&B.envMap===null?J.environmentRotation:B.envMapRotation,lt===void 0&&(B.addEventListener("dispose",Tt),lt=new Map,ie.programs=lt,ie.programVariants=new Map);let Lt=lt.get(Ke);if(Lt!==void 0){if(ie.currentProgram===Lt&&ie.lightsStateVersion===tt)return Ld(B,He),Lt}else He.uniforms=pe.getUniforms(B),D!==null&&B.isNodeMaterial&&D.build(B,he,He),B.onBeforeCompile(He,L),Lt=pe.acquireProgram(He,Ke),lt.set(Ke,Lt),ie.uniforms=He.uniforms;let at=ie.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(at.clippingPlanes=ae.uniform),Ld(B,He),ie.needsLights=T1(B),ie.lightsStateVersion=tt,ie.needsLights&&(at.ambientLightColor.value=re.state.ambient,at.lightProbe.value=re.state.probe,at.sunLights.value=re.state.sun,at.sunLightShadows.value=re.state.sunShadow,at.directionalLights.value=re.state.directional,at.directionalLightShadows.value=re.state.directionalShadow,at.spotLights.value=re.state.spot,at.spotLightShadows.value=re.state.spotShadow,at.rectAreaLights.value=re.state.rectArea,at.ltc_1.value=re.state.rectAreaLTC1,at.ltc_2.value=re.state.rectAreaLTC2,at.pointLights.value=re.state.point,at.pointLightShadows.value=re.state.pointShadow,at.hemisphereLights.value=re.state.hemi,at.sunShadowMatrix.value=re.state.sunShadowMatrix,at.sunShadowCascade.value=re.state.sunShadowCascade,at.directionalShadowMatrix.value=re.state.directionalShadowMatrix,at.spotLightMatrix.value=re.state.spotLightMatrix,at.spotLightMap.value=re.state.spotLightMap,at.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=Pd(y.state.lightProbeGridArray),ie.currentProgram=Lt,ie.uniformsList=null,Lt}function M1(B,J,he,ie,re){let qe=De.get(B),tt=qe.currentProgram.id+","+ie+","+re,He=qe.programVariants.get(tt);return He===void 0?(He=ls(B,J,he),qe.programVariants.set(tt,He)):(qe.currentProgram=He,qe.uniformsList=null,qe.outputColorSpace=ie,qe.toneMapping=re),He}function Id(B){if(B.uniformsList===null){let J=B.currentProgram.getUniforms();B.uniformsList=kr.seqWithValue(J.seq,B.uniforms)}return B.uniformsList}function Ld(B,J){let he=De.get(B);he.outputColorSpace=J.outputColorSpace,he.batching=J.batching,he.batchingColor=J.batchingColor,he.instancing=J.instancing,he.instancingColor=J.instancingColor,he.instancingMorph=J.instancingMorph,he.skinning=J.skinning,he.morphTargets=J.morphTargets,he.morphNormals=J.morphNormals,he.morphColors=J.morphColors,he.morphTargetsCount=J.morphTargetsCount,he.numClippingPlanes=J.numClippingPlanes,he.numIntersection=J.numClipIntersection,he.vertexAlphas=J.vertexAlphas,he.vertexTangents=J.vertexTangents,he.toneMapping=J.toneMapping}function w1(B,J,he,ie,re){J.isScene!==!0&&(J=Ct),Te.resetTextureUnits();let qe=J.fog,tt=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?J.environment:null,He=V===null?L.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Nt.workingColorSpace,Ke=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,lt=G.get(ie.envMap||tt,Ke),yt=ie.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,Lt=!!he.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),at=!!he.morphAttributes.position,Dt=!!he.morphAttributes.normal,Mn=!!he.morphAttributes.color,Qt=Ai;ie.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Qt=L.toneMapping);let Jt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Vn=Jt!==void 0?Jt.length:0,ot=De.get(ie),Jn=y.state.lights;if(Ue===!0&&(We===!0||B!==U)){let cn=B===U&&ie.id===T;ae.setState(ie,B,cn)}let Wt=!1,xo=!1;ie.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==Jn.state.version||re.isBatchedMesh&&ot.batching===!1||!re.isBatchedMesh&&ot.batching===!0||re.isBatchedMesh&&ot.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&ot.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&ot.instancing===!1||!re.isInstancedMesh&&ot.instancing===!0||re.isSkinnedMesh&&ot.skinning===!1||!re.isSkinnedMesh&&ot.skinning===!0||re.isInstancedMesh&&ot.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&ot.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&ot.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&ot.instancingMorph===!1&&re.morphTexture!==null||ot.envMap!==lt||ie.fog===!0&&ot.fog!==qe||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==ae.numPlanes||ot.numIntersection!==ae.numIntersection)||ot.vertexAlphas!==yt||ot.vertexTangents!==Lt||ot.morphTargets!==at||ot.morphNormals!==Dt||ot.morphColors!==Mn||ot.morphTargetsCount!==Vn||ot.numLightProbeGrids!==Pd(y.state.lightProbeGridArray)?Wt=!0:(ot.outputColorSpace!==He||ot.toneMapping!==Qt)&&(xo=!0):(Wt=!0,ot.__version=ie.version);let Gn=ot.currentProgram;(Wt===!0||xo===!0)&&(Gn=xo===!0?M1(ie,J,re,He,Qt):ls(ie,J,re),D&&ie.isNodeMaterial&&D.onUpdateProgram(ie,Gn,ot));let yl=!1,Oa=!1,bo=!1,Bt=Gn.getUniforms(),zn=ot.uniforms;if($.useProgram(Gn.program)&&(yl=!0,Oa=!0,bo=!0),ie.id!==T&&(T=ie.id,Oa=!0),yl||U!==B){$.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Bt.setValue(K,"projectionMatrix",B.projectionMatrix),Bt.setValue(K,"viewMatrix",B.matrixWorldInverse);let Pn=Bt.map.cameraPosition;Pn!==void 0&&Pn.setValue(K,_t.setFromMatrixPosition(B.matrixWorld)),zt.logarithmicDepthBuffer&&Bt.setValue(K,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Bt.setValue(K,"isOrthographic",B.isOrthographicCamera===!0),U!==B&&(U=B,Oa=!0,bo=!0)}if(ot.needsLights&&(Jn.state.sunShadowMap.length>0&&Bt.setValue(K,"sunShadowMap",Jn.state.sunShadowMap,Te),Jn.state.directionalShadowMap.length>0&&Bt.setValue(K,"directionalShadowMap",Jn.state.directionalShadowMap,Te),Jn.state.spotShadowMap.length>0&&Bt.setValue(K,"spotShadowMap",Jn.state.spotShadowMap,Te),Jn.state.pointShadowMap.length>0&&Bt.setValue(K,"pointShadowMap",Jn.state.pointShadowMap,Te)),re.isSkinnedMesh){Bt.setOptional(K,re,"bindMatrix"),Bt.setOptional(K,re,"bindMatrixInverse");let cn=re.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Bt.setValue(K,"boneTexture",cn.boneTexture,Te))}re.isBatchedMesh&&(Bt.setOptional(K,re,"batchingTexture"),Bt.setValue(K,"batchingTexture",re._matricesTexture,Te),Bt.setOptional(K,re,"batchingIdTexture"),Bt.setValue(K,"batchingIdTexture",re._indirectTexture,Te),Bt.setOptional(K,re,"batchingColorTexture"),re._colorsTexture!==null&&Bt.setValue(K,"batchingColorTexture",re._colorsTexture,Te));let Li=he.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&ve.update(re,he,Gn),(Oa||ot.receiveShadow!==re.receiveShadow)&&(ot.receiveShadow=re.receiveShadow,Bt.setValue(K,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&J.environment!==null&&(zn.envMapIntensity.value=J.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=g_()),Oa){if(Bt.setValue(K,"toneMappingExposure",L.toneMappingExposure),ot.needsLights&&A1(zn,bo),qe&&ie.fog===!0&&fe.refreshFogUniforms(zn,qe),fe.refreshMaterialUniforms(zn,ie,ne,se,y.state.transmissionRenderTarget[B.id]),ot.needsLights&&ot.numLightProbeGrids>0){let cn=w,Pn=0;for(let fa of y.state.lightProbeGridArray)fa.texture!==null&&(cn.textures[Pn]=fa.texture,cn.min[Pn]=fa.boundingBox.min,cn.max[Pn]=fa.boundingBox.max,cn.resolution[Pn]=fa.resolution,Pn++);for(let fa in cn)cn[fa].length=Pn;zn.probesSH.value=cn.textures,zn.probesMin.value=cn.min,zn.probesMax.value=cn.max,zn.probesResolution.value=cn.resolution}kr.upload(K,Id(ot),zn,Te)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(kr.upload(K,Id(ot),zn,Te),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Bt.setValue(K,"center",re.center),Bt.setValue(K,"modelViewMatrix",re.modelViewMatrix),Bt.setValue(K,"normalMatrix",re.normalMatrix),Bt.setValue(K,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){let cn=ie.uniformsGroups;for(let Pn=0,fa=cn.length;Pn<fa;Pn++){let Nd=cn[Pn];ze.update(Nd,Gn),ze.bind(Nd,Gn)}}return Gn}function A1(B,J){B.ambientLightColor.needsUpdate=J,B.lightProbe.needsUpdate=J,B.sunLights.needsUpdate=J,B.sunLightShadows.needsUpdate=J,B.directionalLights.needsUpdate=J,B.directionalLightShadows.needsUpdate=J,B.pointLights.needsUpdate=J,B.pointLightShadows.needsUpdate=J,B.spotLights.needsUpdate=J,B.spotLightShadows.needsUpdate=J,B.rectAreaLights.needsUpdate=J,B.hemisphereLights.needsUpdate=J}function T1(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(B,J,he){let ie=De.get(B);ie.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),De.get(B.texture).__webglTexture=J,De.get(B.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:he,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,J){let he=De.get(B);he.__webglFramebuffer=J,he.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(B,J=0,he=0){V=B,P=J,N=he;let ie=null,re=!1,qe=!1;if(B){let He=De.get(B);if(He.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(K.FRAMEBUFFER,He.__webglFramebuffer),O.copy(B.viewport),H.copy(B.scissor),X=B.scissorTest,$.viewport(O),$.scissor(H),$.setScissorTest(X),T=-1;return}else if(He.__webglFramebuffer===void 0)Te.setupRenderTarget(B);else if(He.__hasExternalTextures)Te.rebindTextures(B,De.get(B.texture).__webglTexture,De.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let yt=B.depthTexture;if(He.__boundDepthTexture!==yt){if(yt!==null&&De.has(yt)&&(B.width!==yt.image.width||B.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(B)}}let Ke=B.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(qe=!0);let lt=De.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(lt[J])?ie=lt[J][he]:ie=lt[J],re=!0):B.samples>0&&Te.useMultisampledRTT(B)===!1?ie=De.get(B).__webglMultisampledFramebuffer:Array.isArray(lt)?ie=lt[he]:ie=lt,O.copy(B.viewport),H.copy(B.scissor),X=B.scissorTest}else O.copy(te).multiplyScalar(ne).floor(),H.copy(ue).multiplyScalar(ne).floor(),X=Se;if(he!==0&&(ie=S),$.bindFramebuffer(K.FRAMEBUFFER,ie)&&$.drawBuffers(B,ie),$.viewport(O),$.scissor(H),$.setScissorTest(X),re){let He=De.get(B.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+J,He.__webglTexture,he)}else if(qe){let He=J;for(let Ke=0;Ke<B.textures.length;Ke++){let lt=De.get(B.textures[Ke]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ke,lt.__webglTexture,he,He)}}else if(B!==null&&he!==0){let He=De.get(B.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,He.__webglTexture,he)}T=-1};function Dd(B){let J=De.get(B);return(J.__readFormat!==B.format||J.__readType!==B.type)&&(J.__readFormat=B.format,J.__readType=B.type,J.__formatReadable=zt.textureFormatReadable(B.format),J.__typeReadable=zt.textureTypeReadable(B.type)),J}this.readRenderTargetPixels=function(B,J,he,ie,re,qe,tt,He=0){if(!(B&&B.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=De.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&tt!==void 0&&(Ke=Ke[tt],Array.isArray(Ke)&&(Ke=Ke[0])),Ke){$.bindFramebuffer(K.FRAMEBUFFER,Ke);try{let lt=B.textures[He],yt=lt.format,Lt=lt.type;B.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+He);let at=Dd(lt);if(at.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=B.width-ie&&he>=0&&he<=B.height-re&&K.readPixels(J,he,ie,re,be.convert(yt),be.convert(Lt),qe)}finally{let lt=V!==null?De.get(V).__webglFramebuffer:null;$.bindFramebuffer(K.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(B,J,he,ie,re,qe,tt,He=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=De.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&tt!==void 0&&(Ke=Ke[tt],Array.isArray(Ke)&&(Ke=Ke[0])),Ke)if(J>=0&&J<=B.width-ie&&he>=0&&he<=B.height-re){$.bindFramebuffer(K.FRAMEBUFFER,Ke);let lt=B.textures[He],yt=lt.format,Lt=lt.type;B.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+He);let at=Dd(lt);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Dt),K.bufferData(K.PIXEL_PACK_BUFFER,qe.byteLength,K.STREAM_READ),K.readPixels(J,he,ie,re,be.convert(yt),be.convert(Lt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let Mn=V!==null?De.get(V).__webglFramebuffer:null;$.bindFramebuffer(K.FRAMEBUFFER,Mn);let Qt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await tp(K,Qt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Dt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,qe),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Dt),K.deleteSync(Qt),qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,J=null,he=0){let ie=Math.pow(2,-he),re=Math.floor(B.image.width*ie),qe=Math.floor(B.image.height*ie),tt=J!==null?J.x:0,He=J!==null?J.y:0;Te.setTexture2D(B,0),K.copyTexSubImage2D(K.TEXTURE_2D,he,0,0,tt,He,re,qe),$.unbindTexture()},this.copyTextureToTexture=function(B,J,he=null,ie=null,re=0,qe=0){let tt,He,Ke,lt,yt,Lt,at,Dt,Mn,Qt=B.isCompressedTexture?B.mipmaps[qe]:B.image;if(he!==null)tt=he.max.x-he.min.x,He=he.max.y-he.min.y,Ke=he.isBox3?he.max.z-he.min.z:1,lt=he.min.x,yt=he.min.y,Lt=he.isBox3?he.min.z:0;else{let Bt=Math.pow(2,-re);tt=Math.floor(Qt.width*Bt),He=Math.floor(Qt.height*Bt),B.isDataArrayTexture?Ke=Qt.depth:B.isData3DTexture?Ke=Math.floor(Qt.depth*Bt):Ke=1,lt=0,yt=0,Lt=0}ie!==null?(at=ie.x,Dt=ie.y,Mn=ie.z):(at=0,Dt=0,Mn=0);let Jt=be.convert(J.format),Vn=be.convert(J.type),ot;J.isData3DTexture?(Te.setTexture3D(J,0),ot=K.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Te.setTexture2DArray(J,0),ot=K.TEXTURE_2D_ARRAY):(Te.setTexture2D(J,0),ot=K.TEXTURE_2D),$.activeTexture(K.TEXTURE0),$.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,J.flipY),$.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),$.pixelStorei(K.UNPACK_ALIGNMENT,J.unpackAlignment);let Jn=$.getParameter(K.UNPACK_ROW_LENGTH),Wt=$.getParameter(K.UNPACK_IMAGE_HEIGHT),xo=$.getParameter(K.UNPACK_SKIP_PIXELS),Gn=$.getParameter(K.UNPACK_SKIP_ROWS),yl=$.getParameter(K.UNPACK_SKIP_IMAGES);$.pixelStorei(K.UNPACK_ROW_LENGTH,Qt.width),$.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Qt.height),$.pixelStorei(K.UNPACK_SKIP_PIXELS,lt),$.pixelStorei(K.UNPACK_SKIP_ROWS,yt),$.pixelStorei(K.UNPACK_SKIP_IMAGES,Lt);let Oa=B.isDataArrayTexture||B.isData3DTexture,bo=J.isDataArrayTexture||J.isData3DTexture;if(B.isDepthTexture){let Bt=De.get(B),zn=De.get(J),Li=De.get(Bt.__renderTarget),cn=De.get(zn.__renderTarget);$.bindFramebuffer(K.READ_FRAMEBUFFER,Li.__webglFramebuffer),$.bindFramebuffer(K.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let Pn=0;Pn<Ke;Pn++)Oa&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,De.get(B).__webglTexture,re,Lt+Pn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,De.get(J).__webglTexture,qe,Mn+Pn)),K.blitFramebuffer(lt,yt,lt+tt,yt+He,at,Dt,at+tt,Dt+He,K.DEPTH_BUFFER_BIT,K.NEAREST);$.bindFramebuffer(K.READ_FRAMEBUFFER,null),$.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(re!==0||B.isRenderTargetTexture||De.has(B)){let Bt=De.get(B),zn=De.get(J);$.bindFramebuffer(K.READ_FRAMEBUFFER,C),$.bindFramebuffer(K.DRAW_FRAMEBUFFER,R);for(let Li=0;Li<Ke;Li++)Oa?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Bt.__webglTexture,re,Lt+Li):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Bt.__webglTexture,re),bo?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,zn.__webglTexture,qe,Mn+Li):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,zn.__webglTexture,qe),re!==0?K.blitFramebuffer(lt,yt,lt+tt,yt+He,at,Dt,at+tt,Dt+He,K.COLOR_BUFFER_BIT,K.NEAREST):bo?K.copyTexSubImage3D(ot,qe,at,Dt,Mn+Li,lt,yt,tt,He):K.copyTexSubImage2D(ot,qe,at,Dt,lt,yt,tt,He);$.bindFramebuffer(K.READ_FRAMEBUFFER,null),$.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else bo?B.isDataTexture||B.isData3DTexture?K.texSubImage3D(ot,qe,at,Dt,Mn,tt,He,Ke,Jt,Vn,Qt.data):J.isCompressedArrayTexture?K.compressedTexSubImage3D(ot,qe,at,Dt,Mn,tt,He,Ke,Jt,Qt.data):K.texSubImage3D(ot,qe,at,Dt,Mn,tt,He,Ke,Jt,Vn,Qt):B.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,qe,at,Dt,tt,He,Jt,Vn,Qt.data):B.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,qe,at,Dt,Qt.width,Qt.height,Jt,Qt.data):K.texSubImage2D(K.TEXTURE_2D,qe,at,Dt,tt,He,Jt,Vn,Qt);$.pixelStorei(K.UNPACK_ROW_LENGTH,Jn),$.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Wt),$.pixelStorei(K.UNPACK_SKIP_PIXELS,xo),$.pixelStorei(K.UNPACK_SKIP_ROWS,Gn),$.pixelStorei(K.UNPACK_SKIP_IMAGES,yl),qe===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&K.generateMipmap(ot),$.unbindTexture()},this.initRenderTarget=function(B){De.get(B).__webglFramebuffer===void 0&&Te.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Te.setTextureCube(B,0):B.isData3DTexture?Te.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Te.setTexture2DArray(B,0):Te.setTexture2D(B,0),$.unbindTexture()},this.resetState=function(){P=0,N=0,V=null,$.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var{sin:I,cos:k,abs:Xt,PI:_e,min:rt,max:Le,sqrt:Et,exp:Uo,floor:Mt,pow:ge,hypot:Vt,atan2:OM,acos:BM,asin:kM,round:Xe,log:VM,ceil:Ka,sign:Wp}=Math,ye=_e*2,dt=_e/180,et=137.50776*dt,Pe=(n,e=0,t=1)=>rt(t,Le(e,n)),W=(n,e,t)=>n+(e-n)*t,Gt=(n,e,t)=>(t=Pe((t-n)/(e-n)),t*t*(3-2*t)),Ht=n=>()=>(n=Math.imul(n^n>>>15,2246822519)+2654435769|0,((n^n>>>13)>>>0)/4294967296),Df=new Map;function Nn(n){return typeof n!="string"?n:(Df.has(n)||Df.set(n,new ke(n).toArray()),Df.get(n))}var dn=(n,e,t)=>(n=Nn(n),e=Nn(e),[0,1,2].map(i=>W(n[i],e[i],t)));function Ze(n,e){if(!Array.isArray(n)||typeof n[0]=="number")return Nn(n);let t=Pe(e)*(n.length-1),i=rt(n.length-2,Mt(t));return n.length===1?Nn(n[0]):dn(n[i],n[i+1],t-i)}var Ie=(n,e,t=1)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],fn=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Fo=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],yn=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Gi=n=>Et(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),ft=n=>{let e=Gi(n)||1;return[n[0]/e,n[1]/e,n[2]/e]};function qp(n,e,t){let i=k(t),a=I(t),o=Fo(e,n)*(1-i),r=yn(e,n);return[0,1,2].map(s=>n[s]*i+r[s]*a+e[s]*o)}var Qa=n=>{let e=Xt(n[1])<.9?[0,1,0]:[1,0,0];return ft(yn(n,e))},Vp=new rn,Gp=new rn,Hp=new j(0,1,0),v_=new j;function Re(n,e=[0,1,0],t=0,i=1){return Vp.setFromUnitVectors(Hp,v_.set(...ft(e))),Gp.setFromAxisAngle(Hp,t),new ct().compose(new j(...n),Vp.multiply(Gp),typeof i=="number"?new j(i,i,i):new j(...i))}var ce={tallo:0,hoja:1,paralela:2,petalo:3,piel:4,aguja:5,polen:6,seco:7,espina:8,abanico:9,mano:10,arco:11},Nf=[0,0,0,1,0,-1,1,0,-1,0,1,1,-1,-1],Kn=class{pos=[];nor=[];uv=[];col=[];dat=[];idx=[];ver=[];verticilo=0;m=new ct;get n(){return this.pos.length/3}con(e,t){let i=this.m;return this.m=i.clone().multiply(e),t(this),this.m=i,this}brota(e,t,i,a){let o=this.n,r=this.m.elements,s=e==="flor"?100+Mt(t*70):e==="fruto"?180+Mt(t*70):10+Xe(Pe(e)*85),l=[0,1,2].map(c=>r[c]*i[0]+r[c+4]*i[1]+r[c+8]*i[2]+r[c+12]);for(a(this),this.ejes??=[];this.ejes.length<o*3;)this.ejes.push(0);for(let c=o;c<this.n;c++)this.ver[c]=s,this.ejes.push(...l);return this}pega(e,t,i=1){let a=this.m.clone().multiply(t).elements,o=this.n,{pos:r,nor:s,uv:l,col:c,dat:u,ver:d,idx:f}=this,p=e.pos,h=e.nor,[v,g,m,,b,M,w,,_,y,x,,A,F,L]=a;for(let E=0;E<p.length;E+=3){let D=p[E],S=p[E+1],C=p[E+2],R=h[E],P=h[E+1],N=h[E+2],V=v*R+b*P+_*N,T=g*R+M*P+y*N,U=m*R+w*P+x*N,O=1/(Et(V*V+T*T+U*U)||1);r.push(v*D+b*S+_*C+A,g*D+M*S+y*C+F,m*D+w*S+x*C+L),s.push(V*O,T*O,U*O)}for(let E=0;E<e.uv.length;E++)l.push(e.uv[E]);for(let E=0;E<e.dat.length;E++)u.push(e.dat[E]);for(let E=0;E<e.ver.length;E++)d.push(e.ver[E]);for(let E=0;E<e.col.length;E++)c.push(e.col[E]*i);for(let E=0;E<e.idx.length;E++)f.push(e.idx[E]+o);return this}parche(e,t,i,{col:a="#ffffff",dat:o=[0,0,.3,.5],uv:r,cierra:s=!1,voltea:l=!1}={}){let c=this.m.elements,u=this.n,d=e+1,f=new Float64Array(d*(t+1)*3),p=typeof a=="function",h=typeof o=="function",v=p?null:Nn(a),g=l?-1:1;for(let b=0,M=0;b<=t;b++)for(let w=0;w<=e;w++,M+=3){let _=w/e,y=b/t,x=i(_,y),A=x[0],F=x[1],L=x[2];f[M]=c[0]*A+c[4]*F+c[8]*L+c[12],f[M+1]=c[1]*A+c[5]*F+c[9]*L+c[13],f[M+2]=c[2]*A+c[6]*F+c[10]*L+c[14];let E=p?a(_,y):v;if(this.col.push(E[0],E[1],E[2]),r){let S=r(_,y);this.uv.push(S[0],S[1])}else this.uv.push(_,y);let D=h?o(_,y):o;this.dat.push(D[0],D[1],D[2],D[3]),this.ver.push(this.verticilo)}let m=b=>s?(b%e+e)%e:b<0?0:b>e?e:b;for(let b=0,M=0;b<=t;b++)for(let w=0;w<=e;w++,M+=3){let _=0,y=0,x=0,A=0;for(let F=0;F<14;F+=2){let L=Pe(b+Nf[F+1],0,t),E=s?w+Nf[F]:Pe(w+Nf[F],0,e),D=m(E),S=(L*d+m(E+1))*3,C=(L*d+m(E-1))*3,R=(rt(t,L+1)*d+D)*3,P=(Le(0,L-1)*d+D)*3,N=f[S]-f[C],V=f[S+1]-f[C+1],T=f[S+2]-f[C+2],U=f[R]-f[P],O=f[R+1]-f[P+1],H=f[R+2]-f[P+2];if(_=V*H-T*O,y=T*U-N*H,x=N*O-V*U,A=Et(_*_+y*y+x*x),A>1e-14)break}A=g/(A||1),this.pos.push(f[M],f[M+1],f[M+2]),this.nor.push(_*A,y*A,x*A)}for(let b=0;b<t;b++)for(let M=0;M<e;M++){let w=u+b*d+M,_=w+d;l?this.idx.push(w,_,w+1,w+1,_,_+1):this.idx.push(w,w+1,_,w+1,_+1,_)}return this}tubo(e,t,i={}){let a=e.length-1,o=[],r=Qa(ft(fn(e[1],e[0])));for(let l=0;l<=a;l++){let c=ft(fn(e[rt(a,l+1)],e[Le(0,l-1)]));r=ft(fn(r,c.map(u=>u*Fo(r,c)))),o.push([r,yn(c,r)])}let s=e.reduce((l,c,u)=>u?l+Gi(fn(c,e[u-1])):0,0);return this.parche(t,a,(l,c)=>{let u=Xe(c*a),d=e[u],[f,p]=o[u],h=k(l*ye)*d[3],v=I(l*ye)*d[3];return[d[0]+f[0]*h+p[0]*v,d[1]+f[1]*h+p[1]*v,d[2]+f[2]*h+p[2]*v]},{cierra:!0,uv:(l,c)=>[l,c*s],voltea:!0,...i})}torno(e,t,i,a={}){return this.parche(e,t,(o,r)=>{let[s,l]=i(r,o*ye);return[k(o*ye)*s,l,-I(o*ye)*s]},{cierra:!0,...a})}esfera(e,t=10,i={},a=1){return this.torno(t,Le(4,Xe(t*.6)),o=>[I(o*_e)*e,-k(o*_e)*e*a],i)}geometria({verticilos:e=!1,ejes:t=!1}={}){let i=new St;i.setAttribute("position",new Ut(this.pos,3));let a=(r,s,l)=>{let c=new r(s.length/3*4);for(let u=0,d=0;u<s.length;u+=3,d+=4)for(let f=0;f<3;f++)c[d+f]=l(s[u+f]);return new je(c,4,!0)};i.setAttribute("normal",a(Int8Array,this.nor,r=>Xe(r*127))),i.setAttribute("uv",new Ut(this.uv,2)),i.setAttribute("color",a(Uint8Array,this.col,r=>Xe(255*Et(Pe(r)))));let o=new Uint8Array(this.dat.length);for(let r=0;r<o.length;r++)o[r]=r%4?Xe(255*Pe(this.dat[r])):this.dat[r];if(i.setAttribute("dato",new je(o,4,!1)),e&&i.setAttribute("verticilo",new je(Uint8Array.from(this.ver),1,!1)),t){let r=new Float32Array(this.pos.length);r.set(this.ejes||[]),i.setAttribute("eje",new je(r,3))}return i.setIndex(this.n>65535?new je(Uint32Array.from(this.idx),1):new je(Uint16Array.from(this.idx),1)),i}};var ii=`
float hz(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 hz2(vec2 p){float n=hz(p);return vec2(n,hz(p+n+17.3));}
float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1,0)),f.x),mix(hz(i+vec2(0,1)),hz(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ru(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
`,$s=`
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
`,x_=`in vec3 position;in vec3 normal;in vec2 uv;in vec4 color;in vec4 dato;uniform mat4 projectionMatrix,modelViewMatrix;
out vec3 vP,vN,vC;out vec2 vQ;flat out vec4 vD;
void main(){vP=position;vN=normal;vC=color.rgb*color.rgb;vQ=uv;vD=vec4(dato.x,dato.yzw/255.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,Xp=`precision highp float;in vec3 vP,vN,vC;in vec2 vQ;flat in vec4 vD;uniform vec2 hondo;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
${ii}${$s}
void main(){vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.),c=vC;vec2 r=vec2(0.);float tr,br,so;tejido(vQ,vD,c,r,tr,br,so);
 n=relieve(vP,n,vQ,r);if(n.z<0.)n.z=-n.z;n=normalize(n);
 // Lo que queda detr\xE1s recibe menos cielo: ese oscurecimiento da volumen a una carta plana.
 float z=smoothstep(hondo.x,hondo.y,vP.z);c*=mix(.42,1.,z)*so;
 o0=vec4(sqrt(clamp(c,0.,1.)),1.);o1=vec4(n.xy*.5+.5,tr,br);}`,gi=new Bn(-.5,.5,1,0,.01,8);gi.position.z=4;var zo=null;function S0(n,e){return(zo?.width!==n||zo.height!==e)&&(zo?.dispose(),zo=new Yt(n,e,{count:2,samples:4,depthBuffer:!0,generateMipmaps:!1,minFilter:gn,magFilter:gn})),zo}function Yp(){zo?.dispose(),zo=null}var y0;function M0(n,e,t){y0??=Oo("precision highp float;in vec2 v;uniform sampler2D a,b;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){ivec2 p=ivec2(gl_FragCoord.xy);o0=texelFetch(a,p,0);o1=texelFetch(b,p,0);}",{a:{value:null},b:{value:null}},Qs,{depthTest:!1,depthWrite:!1}),y0.uniforms.a.value=e.textures[0],y0.uniforms.b.value=e.textures[1],Bo.material=y0,n.setRenderTarget(t),n.render(Hr,gi),n.setRenderTarget(null)}function Ks(n,e,{repite:t=!1,aniso:i=4}={}){let a=new Yt(n,e,{count:2,samples:0,depthBuffer:!1,generateMipmaps:!0,minFilter:kt,magFilter:qt});for(let o of a.textures)o.anisotropy=i,t&&(o.wrapS=o.wrapT=on);return a}var jp=new Map;function Oo(n,e={},t=x_){let i=n.length+t+n,a=jp.get(i);if(!a)jp.set(i,a=new ea({glslVersion:Ca,vertexShader:t,fragmentShader:n,uniforms:e,side:_n,blending:pi}));else for(let o in e)a.uniforms[o].value=e[o].value;return a}var b_=`precision highp float;in vec2 v;uniform float lado,lugar;out vec4 o;${ii}
void main(){vec2 q=v*2.,c=min(floor(q),1.),p=(q-c-.5)*lado;
 o=c.y<.5?(c.x<.5?vec4(ru(p*.21),fb(p*.035+3.),ru(p*.13+9.),fb(p*.013+20.)):vec4(fb(p*.075+11.),fb(p*.055+40.),ru(p*.06+11.),ru(p*.045+3.))):(c.x<.5?vec4(fb(p*.16+31.),fb(p*.05+70.),fb(p*.22),fb(p*.045)):vec4(hz(mod(floor(gl_FragCoord.xy)-lugar,256.)+.5)));}`;function Zp(n,e,t=1024){let i=new Yt(t*2,t*2,{depthBuffer:!1,generateMipmaps:!0,minFilter:kt,magFilter:qt});return Bo.material=Oo(b_,{lado:{value:e},lugar:{value:t}},Qs),n.setRenderTarget(i),n.render(Hr,gi),n.setRenderTarget(null),i}function Jp(n,e,t=4){let{width:i}=e[0].color.image??e[0].color,a=[...e.map(s=>s.color),...e.map(s=>s.normal)],o=new Ss(i,i,a.length,{depthBuffer:!1,generateMipmaps:!1,minFilter:kt,magFilter:qt,wrapS:on,wrapT:on,anisotropy:t}),r=Oo("precision highp float;in vec2 v;uniform sampler2D a;out vec4 o;void main(){o=texelFetch(a,ivec2(gl_FragCoord.xy),0);}",{a:{value:null}},Qs);return Bo.material=r,a.forEach((s,l)=>{r.uniforms.a.value=s,o.texture.generateMipmaps=l===a.length-1,n.setRenderTarget(o,l),n.render(Hr,gi)}),n.setRenderTarget(null),o}function $p(n,e,{columnas:t=2,ancho:i=512,alto:a=512,margen:o=.02}={}){let r=Math.ceil(e.length/t),s=Ks(t*i,r*a),l=S0(t*i,r*a),c=Oo(Xp,{hondo:{value:new Ye(-.12,.1)}}),u=new un;n.setRenderTarget(l),n.setClearColor(0,0),n.clear();let d=n.autoClear,f=n.getScissorTest();return n.autoClear=!1,e.forEach((p,h)=>{if(!p)return;let v=new Kn;if(p(v),!v.idx.length)return;let g=v.geometria(),m=1e9,b=-1e9;for(let y=2;y<v.pos.length;y+=3)m=Math.min(m,v.pos[y]),b=Math.max(b,v.pos[y]);c.uniforms.hondo.value.set(m-(b-m)*.15,b);let M=new nt(g,c);M.frustumCulled=!1,u.add(M);let w=h%t*i,_=Math.floor(h/t)*a;gi.left=-.5-o,gi.right=.5+o,gi.bottom=-o,gi.top=1+o,gi.updateProjectionMatrix(),l.viewport.set(w,_,i,a),l.scissor.set(w+1,_+1,i-2,a-2),l.scissorTest=!0,n.setRenderTarget(l),n.render(u,gi),u.remove(M),g.dispose()}),l.scissorTest=!1,l.viewport.set(0,0,l.width,l.height),n.setScissorTest(f),n.autoClear=d,M0(n,l,s),{color:s.textures[0],normal:s.textures[1],columnas:t,filas:r,libera:()=>s.dispose()}}var Qs="in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Kp=`precision highp float;in vec2 v;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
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
 vec3 n=normalize(vec3(-hx,-hy,px*22.));o0=vec4(sqrt(clamp(c,0.,1.)),mix(.45,1.,s));o1=vec4(n.xy*.5+.5,h,.5+.4*k);}`,__=`in vec3 position;in vec3 normal;in vec2 uv;in vec4 color;in vec4 dato;uniform vec2 mueve;
out vec3 vP,vN,vC;out vec2 vQ;flat out vec4 vD;
void main(){vP=position;vN=normal;vC=color.rgb*color.rgb;vQ=uv;vD=vec4(dato.x,dato.yzw/255.);vec2 p=(position.xy+mueve)*2.-1.;gl_Position=vec4(p,.5-position.z*4.,1.);}`;function Qp(n,{base:e,dibuja:t,px:i=1024,hondo:a=[-.004,.03]}){let o=Ks(i,i,{repite:!0,aniso:8}),r=S0(i,i),s=e.col.map(u=>new j(...Nn(u))),l=Oo(Kp,{c1:{value:s[0]},c2:{value:s[1]},c3:{value:s[2]||s[1]},f1:{value:e.celdas??6},f2:{value:e.razon??1},px:{value:1/i},tipo:{value:em[e.tipo??"tierra"]},musgo:{value:new j(...Nn(e.musgo||"#5b6b32"))},cuanto:{value:e.cubre??0}},Qs,{depthTest:!1,depthWrite:!1}),c=n.autoClear;if(n.setRenderTarget(r),n.setClearColor(0,0),n.clear(),n.autoClear=!1,Bo.material=l,n.render(Hr,gi),t){let u=new Kn;t(u);let d=u.geometria(),f=Oo(Xp,{hondo:{value:new Ye(...a)},mueve:{value:new Ye}},__),p=new nt(d,f),h=new un;p.frustumCulled=!1,h.add(p);for(let v of[0,1,-1])for(let g of[0,1,-1])f.uniforms.mueve.value.set(v,g),n.render(h,gi);d.dispose()}return n.autoClear=c,M0(n,r,o),{color:o.textures[0],normal:o.textures[1],libera:()=>o.dispose()}}var em={fisurada:0,placas:1,lisa:2,lenticelas:3,fibrosa:4,anillos:5,bases:6,tierra:7},Bo=new nt(new xn(2,2));Bo.frustumCulled=!1;var Hr=new un;Hr.add(Bo);function tm(n,e,t=512){let i=Ks(t,t,{repite:!0,aniso:8}),a=(e.col||["#3d3227","#7d6a55","#8f8370"]).map(r=>new j(...Nn(r))),o=Oo(Kp,{c1:{value:a[0]},c2:{value:a[1]},c3:{value:a[2]||a[1]},f1:{value:e.celdas??6},f2:{value:e.razon??.6},px:{value:1/t},tipo:{value:em[e.tipo]??0},musgo:{value:new j(...Nn(e.musgo||"#5b6b32"))},cuanto:{value:e.cubre??0}},Qs,{depthTest:!1,depthWrite:!1});return Bo.material=o,n.setRenderTarget(i),n.render(Hr,gi),n.setRenderTarget(null),{color:i.textures[0],normal:i.textures[1],libera:()=>i.dispose()}}var nm=(n,e,t)=>new j(n,e,t),Xn={humedad:{value:0},viento:{value:1},tiempo:{value:0},avance:{value:0},noche:{value:0},copa:{value:null},copaP:{value:new ut(0,0,0,3)}},w0=wt;if(!w0.shadowmap_pars_fragment.includes("canopia")){w0.shadowmap_pars_fragment+=`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 uniform sampler2D copa;uniform vec4 copaP;
 float canopia(vec3 c){if(copaP.z<.01)return 1.;vec2 u=c.xy*copaP.w+copaP.xy;float a=texture2D(copa,u,1.6).r,b=texture2D(copa,u*.5+.31,2.4).r;
  return mix(1.,mix(.07,1.22,smoothstep(.30,.72,a*.55+b*.52)),copaP.z);}
 float orillaS(vec3 c){vec2 q=abs(c.xy-.5);return smoothstep(.44,.497,max(q.x,q.y));}
#endif
`;let n="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",e=w0.lights_fragment_begin,t=e;e=e.replace(n,`#if UNROLLED_LOOP_INDEX == 0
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
  }`),w0.lights_fragment_begin=e.slice(0,i)+o+e.slice(a)}var Ti=n=>{n.uniforms.copa=Xn.copa,n.uniforms.copaP=Xn.copaP};fi.prototype.onBeforeCompile=Ti;function y_(n){return()=>(n=Math.imul(n^n>>>15,2246822519)+2654435769|0,((n^n>>>13)>>>0)/4294967296)}function S_(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=y_(91);t.fillStyle="#fff",t.fillRect(0,0,512,512);for(let o=0;o<54;o++){let r=i()*512,s=i()*512,l=i()*6.3,c=60+i()*90;for(let u=0;u<30;u++){let d=u/30,f=c*.42*Math.sin(Math.PI*(.12+.86*d));for(let p of[-1,1])for(let h of[-512,0,512])for(let v of[-512,0,512]){let g=r+h+Math.cos(l)*c*d,m=s+v+Math.sin(l)*c*d;g<-90||g>602||m<-90||m>602||(t.save(),t.translate(g,m),t.rotate(l+p*1.1),t.fillStyle="rgba(0,0,0,.8)",t.beginPath(),t.ellipse(f/2,0,f/2,2.6,0,0,6.3),t.fill(),t.restore())}}}let a=new di(e);return a.wrapS=a.wrapT=on,a.generateMipmaps=!0,a.minFilter=kt,a}Xn.copa.value=S_();var im=`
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
`;function A0(){let n={sol:{value:nm(0,1,0)},luna:{value:nm(0,1,0)},t:Xn.tiempo,noche:Xn.noche,lluvia:{value:0},era:{value:1},corre:{value:0},inv:{value:new ct},cam:{value:new ct},rel:{value:0},fugaz:{value:new ut}},e=new Pt({uniforms:n,depthWrite:!1,vertexShader:"varying vec3 d;uniform mat4 inv,cam;void main(){vec4 p=inv*vec4(position.xy,1.,1.);d=mat3(cam)*(p.xyz/p.w);gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec3 d;"+im+`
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
  gl_FragColor=vec4(min(c,vec3(40.)),1.);}`}),t=new nt(new xn(2,2),e);t.frustumCulled=!1,t.renderOrder=900,t.onBeforeRender=(s,l,c)=>{n.inv.value.copy(c.projectionMatrixInverse),n.cam.value.copy(c.matrixWorld)};let i=new Pt({side:tn,uniforms:{...n,suelo:{value:new ke("#4a4330")}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 suelo;"+im+`void main(){vec3 r=normalize(d);vec3 c=cielo(vec3(r.x,abs(r.y),r.z));float n=smoothstep(.3,1.,noche);vec3 lz=mix(sol,luna,n);c=min(c,vec3(9.));
  vec3 g=suelo*(horizonte()*.55+vec3(.9,.75,.5)*(1.-n)*(1.-lluvia)*.35);vec3 bosque=mix(vec3(.035,.060,.030),vec3(.010,.018,.022),n)*(1.6-n);c=mix(bosque+c*.10,c,smoothstep(.10,.34,r.y+.10*ns(r.xz*9.)));gl_FragColor=vec4(mix(g,c,smoothstep(-.05,.03,r.y)),1.);}`}),a=new un;a.add(new nt(new On(20,48,32),i));let o,r;return{malla:t,u:n,suelo:i.uniforms.suelo.value,entorno(s){o??=new Vr(s);let l=o.fromScene(a,.015,.1,60);return r?.dispose(),r=l,l.texture}}}function am(n,e,t,i=new ke){let a=(s,l,c)=>s.map((u,d)=>u+(l[d]-u)*c),o=(s,l,c)=>(c=Math.min(1,Math.max(0,(c-s)/(l-s))),c*c*(3-2*c)),r=a([.6,.72,.76],[.83,.7,.55],1-o(0,1,n));return r=a(r,[.4,.47,.5],t*.85),r=a(r,[.95,.48,.26],(1-Math.abs(e*2-1))*.55*(1-t)),r=a(r,[.03,.062,.115].map(s=>s*(1-.4*t)),o(.3,1,e)),i.setRGB(...r,_a)}var sn={tiempo:{value:0},viento:{value:1},nitido:{value:-.9},sacude:{value:new ut(0,0,1,0)},ojo:{value:new j},cieloA:{value:new ke(1,1,1)},sueloA:{value:new ke(.4,.4,.3)},muestras:{value:1},lupa:{value:1},granoT:{value:null}},sm=()=>{},lm=n=>sm=n,Uf=`
uniform sampler2D granoT;
float grano(vec2 q){return texture2D(granoT,q/512.,1.35).r;}
`;function M_(n=512){let e=Ht(77),t=[];for(let a=n;a>=1;a>>=1)t.push({width:a,height:a,data:Uint8Array.from({length:a*a},()=>a<4?128:255*e())});let i=new An(t[0].data,n,n,Ja,mn);return Object.assign(i,{mipmaps:t,generateMipmaps:!1,wrapS:on,wrapT:on,magFilter:qt,minFilter:kt,needsUpdate:!0}),i}var w_=`
float trama(vec2 p){p=floor(p);return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,Ff=`uniform vec4 tramo;uniform vec2 solo;uniform vec3 ojo;uniform float lupa;attribute vec4 ind;varying vec3 vTramo;varying vec4 vInd;varying float vPegada;
// Lo que queda pegado a la c\xE1mara se desvanece: nada tapa la vista de golpe.
void midePegada(vec3 p,float a,float b){vPegada=smoothstep(a,b,distance(p,ojo));}
float azV(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void mideTramo(vec3 o,float esc){float d=distance(o,ojo)*lupa/max(esc,.001);if(ind.z==solo.x)d*=solo.y;// Primero entra el nivel nuevo completo y despu\xE9s sale el viejo: nunca quedan huecos.
 vTramo.x=tramo.y>0.?smoothstep(tramo.x,mix(tramo.x,tramo.y,.5),d):1.;vTramo.y=1.-smoothstep(mix(tramo.z,tramo.w,.5),tramo.w,d);vTramo.z=ind.w;vInd=ind;}
`,Wr=`
varying vec3 vTramo;varying vec4 vInd;varying float vPegada;${w_}
// Lo que se desvanece pierde muestras de cada pixel, no pixeles completos: con cuatro muestras se funde sin punteado.
uniform float muestras;float velo=1.;
void cortaTramo(){float f=vTramo.x*vTramo.y*vTramo.z*vPegada;if(f<.999)velo=floor(f*muestras+trama(gl_FragCoord.xy))/muestras;if(velo<=0.)discard;}
void cortaTramoS(){float t=trama(gl_FragCoord.xy);if(t>=vTramo.y||t<1.-vTramo.x||t<-vInd.w)discard;}
`,zf=`uniform float tiempo,viento;uniform vec2 porte;uniform vec4 sacude;
vec3 mece(vec3 p,vec3 o,float hoja,float az){float h=clamp(p.y/porte.x,0.,1.2),f=dot(o.xz,vec2(.045,.062)),r=.55+.45*sin(tiempo*.31+f*1.7);
 float a=viento*r*porte.y*porte.x*h*h;
 vec3 d=vec3(sin(tiempo*.9+f*9.)+.4*sin(tiempo*2.3+f*21.),0.,.7*sin(tiempo*.7+f*13.+1.))*a;
 d+=hoja*viento*vec3(sin(tiempo*2.6+az*40.+p.x),.7*sin(tiempo*3.1+az*61.+p.z),sin(tiempo*2.2+az*23.+p.y))*(.35+.65*r);
 // Alguien jala las ramas de este \xE1rbol.
 if(sacude.w>0.){vec2 q=o.xz-sacude.xy;float w=sacude.w*step(dot(q,q),sacude.z*sacude.z);d+=w*(hoja*4.+h*.10)*vec3(sin(tiempo*7.+az*9.+p.y),.6*sin(tiempo*8.3+az*21.),cos(tiempo*6.1+az*13.));}
 return d;}
`,Of=n=>({...n,solo:{value:new Ye(-1,1)}}),A_=["nitido","tiempo","viento","sacude","ojo","cieloA","sueloA","muestras","lupa","granoT"],ko=`uniform vec3 cieloA,sueloA;
vec3 ambiente(vec3 n){float y=dot(n,viewMatrix[1].xyz)*.5+.5;return mix(sueloA,cieloA,y*y*(3.-2.*y));}
`,T0=n=>({...n,tramo:{value:n.tramo.value.clone()},solo:{value:n.solo.value.clone()}});function vi(n,e,t,i,a){return n.onBeforeCompile=o=>{sm(o),sn.granoT.value??=M_();for(let r of A_)o.uniforms[r]=sn[r];Object.assign(o.uniforms,t);for(let[r,s]of i)o.vertexShader.includes(r)||console.warn("sin ancla (v\xE9rtice)",e,r),o.vertexShader=o.vertexShader.replace(r,()=>s);for(let[r,s]of a)o.fragmentShader.includes(r)||console.warn("sin ancla (fragmento)",e,r),o.fragmentShader=o.fragmentShader.replace(r,()=>s)},n.customProgramCacheKey=()=>e,n.uniforms=t,n.parche=[e,i,a],n}var Bf=n=>vi(n.clone(),n.parche[0],T0(n.uniforms),n.parche[1],n.parche[2]),om=`attribute vec4 fuera;attribute vec4 vida;uniform float tam,crece;uniform vec2 rejilla,pega;uniform vec4 temporada;uniform vec4 cuales;varying vec2 vHoja;varying vec4 vDato;varying vec3 vLado;
${Ff}${zf}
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
`,rm=`
#ifdef USE_INSTANCING
 mat4 mIns=modelMatrix*instanceMatrix;vec3 oIns=mIns[3].xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 mat4 mIns=modelMatrix;vec3 oIns=mIns[3].xyz;float eIns=1.;
#endif
 float cualH,tallaH;vec4 qH=uv4;vec3 transformed=hojaPunto(qH,cualH,tallaH);transformed+=mece(transformed,oIns,.016*tam,vida.z);
 mideTramo(oIns,eIns);midePegada((mIns*vec4(position,1.)).xyz,pega.x*eIns,pega.y*eIns+.1);
 vec2 cH=vec2(mod(cualH,rejilla.x),floor(cualH/rejilla.x));vHoja=(cH+(qH.xy+.02)/1.04)/rejilla;vDato=vec4(qH.z,qH.w,vida.z,max(vida.w,cualH==cuales.y?.8:0.));
`,cm=`
 vec3 aP=dFdx(-vViewPosition),bP=dFdy(-vViewPosition);vec2 sU=dFdx(vHoja),tU=dFdy(vHoja);vec3 uP=cross(bP,normal),wP=cross(normal,aP);vec3 tT=uP*sU.x+wP*tU.x,bT=uP*sU.y+wP*tU.y;float mT=max(dot(tT,tT),dot(bT,bT));
 if(mT>1e-20){mT=inversesqrt(mT);normal=normalize(normal+(tT*nCarta.x+bT*nCarta.y)*mT*relieveC);}
`,T_=`
 {vec3 L=directLight.direction,lc=directLight.color*RECIPROCAL_PI;float nl=dot(normal,L),at=clamp(-nl*.75+.35,0.,1.),vl=pow(clamp(dot(-geometryViewDir,L),0.,1.),3.);
 vec3 cT=diffuseColor.rgb*mix(vec3(1.),mix(pasa,vec3(1.16,1.,1.08),esFlor),trH);reflectedLight.directDiffuse+=lc*cT*trH*(at*.42+vl*.60)*PI*.45;
 vec3 H=normalize(L+geometryViewDir);reflectedLight.directDiffuse+=directLight.color*pow(max(dot(normal,H),0.),mix(9.,46.,brH))*brH*.030*step(0.,nl);}
`;function um({cartas:n,tam:e,porte:t,columnas:i=2,filas:a=1,tramo:o=[0,0,1e9,1e9],cuales:r=[0,-1,-1,-1],plana:s=!1,relieve:l=.7,pasa:c=[1.25,1.35,.42],temporada:u,tinte:d,crece:f,clave:p=""}){let h=Of({atlas:{value:n.color},atlasN:{value:n.normal},tam:{value:e},pega:{value:p==="m"?new Ye(e*.1,e*.3):new Ye(e*.35,e*1.5+.2)},porte:{value:new Ye(...t)},rejilla:{value:new Ye(i,a)},tramo:{value:new ut(...o)},cuales:{value:new ut(...r)},temporada:u||{value:new ut(1,0,0,0)},tinteA:{value:new j(1,1,1)},tinteB:{value:new j(1,1,1)},crece:f||{value:1},pasa:{value:new j(...c)},relieveC:{value:l},...d||{}}),v=new Oi({side:_n,alphaToCoverage:!0}),g=`${ko}uniform float nitido;uniform sampler2D atlas,atlasN;uniform vec4 temporada;uniform vec3 tinteA,tinteB,pasa;uniform float relieveC;varying vec2 vHoja;varying vec4 vDato;
${Wr}
// El promedio de los mapas peque\xF1os adelgaza las hojas; se compensa seg\xFAn qu\xE9 tan lejos se ve.
float nivelH(vec2 q){vec2 t=vec2(textureSize(atlas,0)),a=dFdx(q)*t,b=dFdy(q)*t;return .5*log2(max(max(dot(a,a),dot(b,b)),1e-8));}
${Uf}`;vi(v,"follaje"+(s?1:0)+p,h,[["#include <common>",`#include <common>
#define uv4 uvH
attribute vec4 uvH;
`+om],["#include <begin_vertex>",rm]],[["#include <common>",`#include <common>
`+g],["#include <map_fragment>",`cortaTramo();vec4 cA=texture2D(atlas,vHoja,nitido);float nvH=nivelH(vHoja),aA=cA.a*(1.+max(0.,nvH)*${s?".34":".12"}),gnF=smoothstep(.3,1.7,nvH)*step(vDato.w,.5)*${s?".35":"1."},gnH=.5;if(gnF>.01){gnH=grano(vHoja*vec2(textureSize(atlas,0))+floor(vDato.y*211.)*7.);aA+=(gnH-.52)*.85*gnF*step(.05,cA.a);}aA=(aA-.5)/max(fwidth(aA),.0001)+.5;if(aA<.02)discard;${s?"":"vec3 gC=cross(dFdx(vViewPosition),dFdy(vViewPosition));if(vDato.w<.9)aA=min(aA,1.)*smoothstep(.09,.27,abs(dot(normalize(gC),normalize(vViewPosition))));if(aA<.04)discard;"}diffuseColor.a=clamp(aA,0.,1.)*velo;
 // La muestra n\xEDtida se compara con el promedio de su rama: as\xED cada hoja se separa de la de atr\xE1s.
 vec3 alb=cA.rgb/max(cA.a,.02);alb*=alb;vec4 cM=texture2D(atlas,vHoja,3.);vec3 mM=cM.rgb/max(cM.a,.02);alb=max(alb*.4,mix(mM*mM,alb,1.65));alb*=mix(1.,mix(.42,1.55,smoothstep(.18,.82,gnH)),gnF*.85);float esFlor=step(.5,vDato.w),lumH=dot(alb,vec3(.3,.6,.1));
 vec3 oto=mix(tinteA,tinteB,fract(vDato.y*3.1+vInd.x*2.3))*(.45+lumH*4.2);alb=mix(alb,oto,clamp(temporada.z*1.5-fract(vDato.y*5.7+vInd.x)*.5,0.,1.)*(1.-esFlor));
 alb*=mix(.93,1.07,fract(vDato.y*8.3))*mix(vec3(.93,.98,.90),vec3(1.09,1.03,1.02),vInd.x);// El verde real es m\xE1s apagado de lo que uno recuerda.
 float grH=dot(alb,vec3(.3,.6,.1));alb=mix(mix(vec3(grH),alb,.80)*vec3(1.05,.95,.92),mix(vec3(grH),alb,.92)/(1.+grH*1.15),esFlor);diffuseColor.rgb=alb;`],["#include <normal_fragment_begin>",s?"float faceDirection=gl_FrontFacing?1.:-1.;vec3 normal=normalize(vNormal)*faceDirection;":"float faceDirection=1.;vec3 normal=normalize(vNormal);"],["#include <normal_fragment_maps>","vec4 nA=texture2D(atlasN,vHoja,nitido);nA/=max(cA.a,.02);vec2 nCarta=nA.xy*2.-1.;float trH=nA.z,brH=nA.w;"+cm],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
`+T_+"float luzH=vDato.x*vDato.x;reflectedLight.directDiffuse*=mix(.45,1.,luzH)*mix(1.,.74,esFlor);vec3 rbH=mix(diffuseColor.rgb*3.+vec3(.02,.05,.0),vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1)))*1.5+diffuseColor.rgb*.6,esFlor);vec3 amH=ambiente(normal);amH=mix(amH,vec3(dot(amH,vec3(.3,.6,.1)))*vec3(1.04,1.,1.02)*.88,esFlor*.8);irradiance+=amH*mix(.40,1.,luzH)+rbH*directionalLights[0].color*.085*(1.3-luzH);"]]);let m=new ja({side:_n,depthPacking:qs});return vi(m,"follajeS"+p,T0(h),[["#include <common>",`#include <common>
#define uv4 uvH
attribute vec4 uvH;
`+om],["#include <begin_vertex>",rm]],[["#include <common>",`#include <common>
uniform sampler2D atlas;varying vec2 vHoja;`+Wr],["#include <map_fragment>","cortaTramoS();if(texture2D(atlas,vHoja,-.5).a<.42)discard;"]]),{m:v,d:m,uniforms:h}}function fm({corteza:n,porte:e,tramo:t=[0,0,1e9,1e9],crece:i,conEje:a=!1,liquen:o=0,clave:r=""}){let s=Of({pielC:{value:n.color},pielN:{value:n.normal},porte:{value:new Ye(...e)},tramo:{value:new ut(...t)},crece:i||{value:1},liquen:{value:o}}),l=`attribute vec4 vida;${a?"attribute vec3 eje;":""}uniform float crece;varying vec2 vPiel;varying vec4 vMad;varying vec3 vMundo;varying float vAlto;
${Ff}${zf}`,c=`
#ifdef USE_INSTANCING
 vec3 oIns=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 vec3 oIns=modelMatrix[3].xyz;float eIns=1.;
#endif
 vec3 transformed=position;
 ${a?"float cr=crece*ind.y,nace=smoothstep(vida.x-.02,vida.x+.30,cr*1.32)*(.3+.7*cr);transformed=mix(eje,position,nace);":""}
 transformed+=mece(transformed,oIns,0.,0.);mideTramo(oIns,eIns);midePegada(oIns,-1.,0.);vTramo.z=max(ind.w,(1.-smoothstep(.1,1.5,(position.y+length(position.xz)*.5)*eIns))*clamp(1.+ind.w,0.,1.));// Del \xE1rbol que se aparta queda el pie del tronco, para saber que ah\xED est\xE1.
 vPiel=uv;vMad=vida;${a?"vMad.y=nace;":""}vMundo=(modelMatrix*vec4(transformed,1.)).xyz;vAlto=position.y*eIns;
`,u=vi(new Oi({side:ni,alphaToCoverage:!0}),"madera"+(a?1:0)+r,s,[["#include <common>",`#include <common>
`+l],["#include <begin_vertex>",c]],[["#include <common>",`#include <common>
`+ko+"uniform sampler2D pielC,pielN;uniform float liquen;varying vec2 vPiel;varying vec4 vMad;varying vec3 vMundo;varying float vAlto;"+Wr+ii],["#include <map_fragment>",`${a?"if(vMad.y<.004)discard;":""}cortaTramo();vec4 cA=texture2D(pielC,vPiel);vec3 alb=cA.rgb*cA.rgb;float aoM=cA.a;alb*=mix(.82,1.12,vInd.x);
 // La corteza envejece: manchas grandes, escurrimientos de lluvia y tierra salpicada al pie.
 {float gr=fb(vMundo.xz*.55+vMundo.y*vec2(.21,.17)),es=ru(vec2(atan(vMundo.x*3.1,vMundo.z*3.1)*9.+vMundo.x*2.3,vMundo.y*.35+vMundo.z*2.1));alb*=mix(.62,1.16,smoothstep(.25,.68,gr))*mix(.80,1.05,es);alb=mix(alb,alb*vec3(.62,.60,.46),(1.-smoothstep(.0,.9,vAlto))*.75);}
 float lq=smoothstep(.55,.75,ru(vMundo.xz*1.7+vMundo.y*vec2(1.3,.9)))*liquen;alb=mix(alb,vec3(.115,.150,.060)*(.6+cA.a),lq*.7);diffuseColor=vec4(alb,velo);`],["#include <normal_fragment_maps>","vec4 nA=texture2D(pielN,vPiel);vec2 nCarta=nA.xy*2.-1.;float relieveC=.95;vec2 vHoja=vPiel;"+cm],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
float oc=aoM*mix(.45,1.,vMad.w);irradiance+=ambiente(normal);irradiance*=oc;reflectedLight.directDiffuse*=mix(.6,1.,aoM);`]]),d=vi(new ja({depthPacking:qs}),"maderaS"+(a?1:0)+r,T0(s),[["#include <common>",`#include <common>
`+l],["#include <begin_vertex>",c]],[["#include <common>",`#include <common>
`+(a?"varying vec4 vMad;":"")+Wr],["#include <map_fragment>",(a?"if(vMad.y<.004)discard;":"")+"cortaTramoS();"]]);return{m:u,d,uniforms:s}}var E_=`attribute vec4 dato;attribute float verticilo;uniform float crece;uniform vec4 temporada;
float epoca(float cr){if(verticilo>179.5)return smoothstep(0.,.12,temporada.w-(verticilo-180.)/70.)*smoothstep(.45,.75,cr);if(verticilo>99.5)return smoothstep(0.,.12,temporada.y-(verticilo-100.)/70.)*smoothstep(.4,.7,cr);if(verticilo>9.5)return smoothstep(0.,.22,cr*1.25-(verticilo-10.)/85.);return 1.;}
`;function dm({porte:n,tramo:e=[0,0,1e9,1e9],temporada:t,crece:i,conEje:a=!1}){let o=Of({porte:{value:new Ye(...n)},tramo:{value:new ut(...e)},crece:i||{value:1},temporada:t||{value:new ut(1,0,0,0)}}),r=`${a?"attribute vec3 eje;":""}varying vec2 vQ;flat varying vec4 vDt;
${E_}${Ff}${zf}`,s=`
#ifdef USE_INSTANCING
 vec3 oIns=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 vec3 oIns=modelMatrix[3].xyz;float eIns=1.;
#endif
 float crS=crece*ind.y,epS=epoca(crS);vec3 transformed=${a?"mix(eje,position,epS)":"position*step(.5,epS)"};transformed*=mix(.04,1.,crS);
 transformed+=mece(transformed,oIns,0.,0.);mideTramo(oIns,eIns);midePegada(oIns,-1.,0.);vQ=uv;vDt=vec4(dato.x,dato.yzw/255.);
`,l=vi(new Oi({side:_n,vertexColors:!0,alphaToCoverage:!0}),"solido"+(a?1:0),o,[["#include <common>",`#include <common>
`+r],["#include <begin_vertex>",s],["#include <color_vertex>",`#include <color_vertex>
vColor.rgb=color.rgb*color.rgb;`]],[["#include <common>",`#include <common>
`+ko+"varying vec2 vQ;flat varying vec4 vDt;"+Wr+ii+$s],["#include <color_fragment>","cortaTramo();vec3 alb=vColor.rgb;vec2 rel=vec2(0.);float trH,brH,soH;tejido(vQ,vDt,alb,rel,trH,brH,soH);diffuseColor=vec4(alb*mix(.94,1.06,vInd.x),velo);vec3 pasa=vDt.x==3.?vec3(1.25,1.1,1.1):vec3(1.2,1.25,.55);"],["#include <normal_fragment_maps>","normal=relieve(-vViewPosition,normal,vQ,rel*faceDirection);"],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 {vec3 L=directLight.direction,H=normalize(L+geometryViewDir);float nl=dot(normal,L),at=clamp(-nl*.8+.30,0.,1.),vl=pow(clamp(dot(-geometryViewDir,L),0.,1.),4.);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*mix(vec3(1.),pasa,trH)*trH*(at*.40+vl*.5)*.30;
 reflectedLight.directDiffuse+=directLight.color*pow(max(dot(normal,H),0.),mix(12.,70.,brH))*brH*.035*step(0.,nl);}irradiance+=ambiente(normal);irradiance*=soH;`]]),c=vi(new ja({side:_n,depthPacking:qs}),"solidoS"+(a?1:0),T0(o),[["#include <common>",`#include <common>
`+r],["#include <begin_vertex>",s]],[["#include <common>",`#include <common>
`+Wr],["#include <map_fragment>","cortaTramoS();"]]);return{m:l,d:c,uniforms:o}}var{PI:el,sin:Vo,cos:Go,sqrt:Vf,hypot:pm,asin:C_,min:E0,max:tl,exp:R_,random:oa}=Math,Ra=el*2,Ei={blending:Aa,blendSrc:Bi,blendDst:Bi,blendSrcAlpha:Cc,blendDstAlpha:Bi},hm=(n,e)=>new Pt({uniforms:e,side:n,transparent:!0,depthWrite:!1,blending:Aa,blendSrc:Bi,blendDst:Ta,vertexShader:"varying vec3 vN,vP,vO;void main(){vO=normalize(position);vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 vN,vP,vO;uniform vec3 tinte,hor,cen;uniform float noche,brillo,aire,estre,piso,t,rp;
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
 gl_FragColor=vec4(c*brillo,al*brillo);}`});function eo(n,e,{hor:t="#000",cen:i="#000",aire:a=0,estrellas:o=0,piso:r=-1}={}){let s={tinte:{value:new ke(e)},hor:{value:new ke(t)},cen:{value:new ke(i)},aire:{value:a},estre:{value:o},piso:{value:r},t:{value:0},noche:{value:0},brillo:{value:1},rp:{value:400}},l=new On(n,128,80),c=new pn,u=new nt(l,hm(tn,s)),d=new nt(l,hm(ni,s));u.renderOrder=-1,d.renderOrder=50;for(let f of[u,d])f.frustumCulled=!1;return c.add(u,d),c.userData={u:s,frente:d,atras:u},c}var P_=n=>n.map(([e,t])=>new Ye(e,t));function to(n,{tono:e=1,tapa:t=null}={}){let i=new pn,a=new bn({color:new ke("#573119").multiplyScalar(e),roughness:.4,metalness:0}),o=new bn({color:"#d2a659",roughness:.26,metalness:1});a.onBeforeCompile=u=>{Ti(u),u.uniforms.talla={value:1/n},u.vertexShader=`varying vec3 vO;uniform float talla;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position*talla;`),u.fragmentShader="varying vec3 vO;"+ii+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 {vec3 q=vO;float an=abs(atan(q.x,-q.z)),v=fb(vec2(an*2.6+q.y*3.,q.y*60.+length(q.xz)*34.))*.72+fb(vec2(an*9.,q.y*210.+length(q.xz)*120.))*.28;diffuseColor.rgb*=mix(.55,1.55,smoothstep(.22,.74,v));}`)};let r=P_([[.47,-.8],[.535,-.782],[.553,-.8],[.556,-.838],[.598,-.852],[.618,-.878],[.606,-.912],[.63,-.93],[.688,-.958],[.712,-.992],[.712,-1.03],[.69,-1.045],[.3,-1.045]].map(([u,d])=>[u*n,d*n])),s=new nt(new Eo(r,96),a),l=new nt(new wa(.553*n,.0135*n,12,120).rotateX(el/2),o),c=new nt(new wa(.7*n,.009*n,10,120).rotateX(el/2),o);if(l.position.y=-.806*n,c.position.y=-1.036*n,a.side=2,i.add(s,l,c),t){let u=new nt(new qa(.5*n,72).rotateX(-el/2),new bn({color:t,roughness:1}));u.position.y=-.8*n,i.add(u)}return i.traverse(u=>u.frustumCulled=!1),i}function C0(n,{R:e,cy:t,capas:i,dibujo:a,pinta:o=1,gajos:r=180,aros:s=96}){let l=e*.985,c=new Float32Array(r+1),u=new Float32Array(r+1);for(let D=0;D<=r;D++){let S=D/r*Ra,C=l*.92,R=0;for(let P=0;P<9;P++)R=n.altura(C*Vo(S),C*Go(S)),C=Vf(tl(1,l*l-(R-t)**2));c[D]=C,u[D]=R}let d=[],f=[],p=[],h=r+1,v=e*.02;for(let D=0;D<=s;D++)for(let S=0;S<=r;S++){let C=S/r*Ra,R=c[S]*(D/s),P=R*Vo(C),N=R*Go(C),V=D===s?u[S]:n.altura(P,N),T=n.altura(P+v,N)-n.altura(P-v,N),U=n.altura(P,N+v)-n.altura(P,N-v),O=1/pm(T,2*v,U);if(d.push(P,V,N),f.push(-T*O,2*v*O,-U*O),D<s&&S<r){let H=D*h+S;p.push(H,H+h,H+1,H+1,H+h,H+h+1)}}let g=new St;g.setAttribute("position",new je(new Float32Array(d),3)),g.setAttribute("normal",new je(new Float32Array(f),3)),g.setIndex(p);let m=n.malla;m.geometry.dispose(),m.geometry=g,m.receiveShadow=!0;let b=[],M=[],w=[],_=[],y=40;for(let D=0;D<=y;D++)for(let S=0;S<=r;S++){let C=S/r*Ra,R=C_(tl(-1,E0(1,(u[S]-t)/l))),P=R+(-el/2-R)*(D/y)**1.15,N=l*Go(P),V=t+l*Vo(P);if(b.push(N*Vo(C),V,N*Go(C)),M.push(u[S]-V),w.push(C,P),D<y&&S<r){let T=D*h+S;_.push(T,T+h,T+1,T+1,T+h,T+h+1)}}let x=new St;x.setAttribute("position",new je(new Float32Array(b),3)),x.setAttribute("hondo",new je(new Float32Array(M),1)),x.setAttribute("gajo",new je(new Float32Array(w),2)),x.setIndex(_);let A=a?new di(a):null;A&&(A.colorSpace=an,A.minFilter=kt,A.anisotropy=4);let F={sol:{value:new j},solC:{value:new ke},cieloA:sn.cieloA,sueloA:sn.sueloA,R:{value:e},cy:{value:t},dib:{value:A},hay:{value:A?o:0}},L=new Pt({uniforms:F,vertexShader:"attribute float hondo;attribute vec2 gajo;varying float vH;varying vec2 vG;varying vec3 vP;void main(){vH=hondo;vG=gajo;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float vH;varying vec2 vG;varying vec3 vP;uniform vec3 sol,solC,cieloA,sueloA;uniform float R,cy,hay;uniform sampler2D dib;${ii}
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
 gl_FragColor=vec4(c,1.);}`}),E=new nt(x,L);return E.frustumCulled=!1,{suelo:m,cuerpo:E,u:F,orilla:D=>c[Math.round((D%Ra+Ra)%Ra/Ra*r)],sol(D){F.sol.value.copy(D.dir),F.solC.value.copy(D.sol.color).multiplyScalar(D.sol.intensity)}}}function no({R:n,cy:e,n:t=260,colores:i,talla:a=.03,forma:o=0,piso:r=()=>0}){let s=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t*3),u=new Float32Array(t*2),d=new St,f=new ke,p=n*.95;for(let b=0;b<t;b++)f.set(i[b%i.length]),c.set([f.r,f.g,f.b],b*3),u[b*2]=oa(),u[b*2+1]=0,s[b*3+1]=e;d.setAttribute("position",new je(s,3).setUsage(m0)),d.setAttribute("color",new je(c,3)),d.setAttribute("dato",new je(u,2).setUsage(m0));let h={px:{value:1},t:{value:0},luz:{value:new ke(1,1,1)}},v=new Pt({uniforms:h,transparent:!0,depthWrite:!1,...o&&Ei,vertexShader:"attribute vec3 color;attribute vec2 dato;uniform float px,t;varying vec3 vC;varying vec2 vD;void main(){vC=color;vD=dato;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(.65+.7*dato.x)*step(.004,dato.y);}",fragmentShader:o?"varying vec3 vC;varying vec2 vD;uniform float t;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float b=exp(-r*5.)*1.5+exp(-r*26.)*4.;gl_FragColor=vec4(vC*b*vD.y*(.6+.4*sin(t*(2.+vD.x*2.)+vD.x*40.)),1.);}":"varying vec3 vC;varying vec2 vD;uniform float t;uniform vec3 luz;void main(){vec2 q=gl_PointCoord*2.-1.;float a=vD.x*40.+t*(.5+vD.x)*(vD.x>.5?1.:-1.);q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;q.y/=.35+.6*abs(sin(t*(.8+vD.x)+vD.x*20.));q.x*=1.25+.55*q.y;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(vC*luz*(.75+.45*q.y),vD.y*smoothstep(1.,.75,r));}"}),g=new Sa(d,v);g.frustumCulled=!1,g.visible=!1,g.renderOrder=20;let m=0;return{o:g,u:h,agita(b=1){m=11,g.visible=!0;for(let M=0;M<t;M++){if(u[M*2+1]<.05){let _=oa()*Ra,y=p*.86*Vf(oa());s[M*3]=y*Vo(_),s[M*3+2]=y*Go(_),s[M*3+1]=r(s[M*3],s[M*3+2])+n*.02,u[M*2+1]=.02}let w=n*b*(.35+oa()*.9);l[M*3]+=(oa()-.5)*w*.9,l[M*3+1]+=w,l[M*3+2]+=(oa()-.5)*w*.9}},mueve(b,M){if(!m)return!1;m=tl(0,m-b),h.t.value=M;let w=E0(1,m/2.5),_=R_(-b*1.1),y=n*.085;for(let x=0;x<t;x++){let A=x*3,F=s[A],L=s[A+1],E=s[A+2],D=u[x*2];l[A]=l[A]*_+(-E*.55+Vo(M*1.3+D*40)*n*.1)*b,l[A+2]=l[A+2]*_+(F*.55+Go(M*1.1+D*60)*n*.1)*b,l[A+1]=l[A+1]*_-y*(1.2+D)*b*1.6;let S=F+l[A]*b,C=L+l[A+1]*b,R=E+l[A+2]*b,P=pm(S,C-e,R);if(P>p){let T=p/P;S*=T,R*=T,C=e+(C-e)*T;let U=S/p,O=(C-e)/p,H=R/p,X=l[A]*U+l[A+1]*O+l[A+2]*H;X>0&&(l[A]-=1.4*X*U,l[A+1]-=1.4*X*O,l[A+2]-=1.4*X*H)}let N=r(S,R)+n*.008,V=E0(1,u[x*2+1]+b*3);C<N&&(C=N,l[A]*=.1,l[A+2]*=.1,l[A+1]=tl(0,l[A+1]),V=tl(0,u[x*2+1]-b*.25)),s[A]=S,s[A+1]=C,s[A+2]=R,u[x*2+1]=E0(V,w)}return d.attributes.position.needsUpdate=d.attributes.dato.needsUpdate=!0,m||(g.visible=!1,l.fill(0)),!0}}}function R0({R:n,n:e=60,piso:t,color:i="#ffe08a",r:a=.8,alto:o=.34}){let r=new Float32Array(e*3),s=new Float32Array(e),l=new St;for(let f=0;f<e;f++){let p=oa()*Ra,h=n*a*Vf(oa()),v=h*Vo(p),g=h*Go(p);r.set([v,t(v,g)+n*(.02+o*oa()**2),g],f*3),s[f]=oa()}l.setAttribute("position",new je(r,3)),l.setAttribute("dato",new je(s,1));let c={t:{value:0},noche:{value:0},px:{value:1},R:{value:n},c:{value:new ke(i)}},u=new Pt({uniforms:c,transparent:!0,depthWrite:!1,...Ei,vertexShader:"attribute float dato;uniform float t,px,R,noche;varying float vB;void main(){vec3 q=position+vec3(sin(t*.31+dato*40.),sin(t*.43+dato*70.)*.5,cos(t*.27+dato*90.))*R*.05;vB=noche*pow(max(0.,sin(t*(.55+dato*.5)+dato*50.)),2.);vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=px*step(.01,vB);}",fragmentShader:"varying float vB;uniform vec3 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(c*vB*(exp(-r*7.)*.9+exp(-r*60.)*7.),1.);}"}),d=new Sa(l,u);return d.frustumCulled=!1,d.renderOrder=21,{o:d,u:c}}function P0(n){for(let e of n.sale){let[t,i,a,o]=e.tramo;e.tramo=[i*.985,i,o*.985,o];for(let r of e.mallas)for(let s of[r.material,r.customDepthMaterial])s?.uniforms.tramo.value.set(...e.tramo)}return n}var I_=new ke("#e2e4f0"),kf=new ke("#8f98b8");function I0(n,e,t){if(e<.01)return;n.sol.color.lerp(I_,.7*e),n.sol.intensity*=1+(t-1)*e;let i=sn.cieloA.value,a=(i.r+i.g+i.b)/3;i.r+=(kf.r*a*3.1-i.r)*.65*e,i.g+=(kf.g*a*3.1-i.g)*.65*e,i.b+=(kf.b*a*3.1-i.b)*.65*e,i.multiplyScalar(1+(t-1)*e)}var{PI:xi,sin:nn,cos:Sn,sqrt:mm,max:al,min:ol,log:Gf,tan:L_,exp:gm,abs:Hf,hypot:ow,atan2:rw}=Math,ai=xi/180,ra=xi*2,vm=[27*ai,13*ai],Pa=.66,xm=[-.534,0],L0=.017,D_=.13,Tn={saturno:{r:.098,a:.665,h:-.035,ladea:.05,fase:-.62,vel:L0,gira:.09,cara:0,eje:[.42,.4],anillo:[1.11,2.328]},jupiter:{r:.112,a:.74,h:.13,ladea:.16,fase:2.35,vel:L0,gira:.1,cara:-1,eje:[.16,-.05]},tierra:{r:.066,a:.74,h:.02,ladea:-.08,fase:.82,vel:L0,gira:.05,cara:.05,eje:[.3,.41]},marte:{r:.044,a:.72,h:.05,ladea:.1,fase:-1.75,vel:L0,gira:.07,cara:-1.9,eje:[.2,.44]},halley:{r:.012,a:.62,h:.405,ladea:.18,fase:-2.75,vel:-.02},voyager:{r:.085,a:.3,h:.56,ladea:.05,fase:1.7,vel:.011}},bm=["saturno","jupiter","tierra","marte"],wm=`
uvec3 rev(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
float h13(ivec3 p){uvec3 v=uvec3(p+ivec3(9000));uint n=v.x*1597334677u^v.y*3812015801u^v.z*2798796415u;n=(n^(n>>15u))*2246822519u;n=(n^(n>>13u))*3266489917u;return float(n^(n>>16u))*(1./4294967295.);}
float rd(vec3 x){ivec3 i=ivec3(floor(x));vec3 f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h13(i),h13(i+ivec3(1,0,0)),f.x),mix(h13(i+ivec3(0,1,0)),h13(i+ivec3(1,1,0)),f.x),f.y),mix(mix(h13(i+ivec3(0,0,1)),h13(i+ivec3(1,0,1)),f.x),mix(h13(i+ivec3(0,1,1)),h13(i+ivec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p,int n){float s=0.,a=.5;for(int i=0;i<n;i++){s+=a*rd(p);p=p*2.03+vec3(17.3,9.1,4.7);a*=.5;}return s;}
float cresta(vec3 p,int n){float s=0.,a=.5;for(int i=0;i<n;i++){float r=1.-abs(rd(p)*2.-1.);s+=a*r*r;p=p*2.07+vec3(3.1,11.7,7.3);a*=.5;}return s;}
`,N_=`varying vec2 v;${wm}
float brazo(float r,float t,vec4 z,float an,out float lado){float fi=3.14159265-(z.y-log(max(r,.2)/z.x)/tan(z.z*.0174533)*57.29578)*.0174533;float d=mod(t-fi+3.14159265,6.2831853)-3.14159265;lado=d*r*sin(z.z*.0174533);return exp(-lado*lado/(an*an));}
void main(){vec2 q=(v*2.-1.)*16.5;float r=length(q);float n=fb(vec3(q*.55,1.3),5)-.48;vec2 w=q+vec2(fb(vec3(q*.55,3.),4)-.48,fb(vec3(q*.55,9.),4)-.48)*1.5;float rw=length(w),tw=atan(w.y,w.x);
 float g=fb(vec3(w*1.5,5.),5)-.48,h=fb(vec3(w*5.,7.),4)-.48,hi=cresta(vec3(w*1.1+n,2.),5);
 float B=0.,P=0.,K=0.;for(int i=0;i<6;i++){vec4 z=i==0?vec4(4.46,18.,13.,.70):i==1?vec4(4.91,23.,13.2,1.15):i==2?vec4(6.04,24.,12.6,.85):i==3?vec4(8.87,40.,10.6,1.1):i==4?vec4(12.24,18.,9.4,.62):vec4(8.26,9.,11.4,.42);
  float l,an=.42+rw*.045,b=brazo(rw,tw,z,an,l);if(i==5)b*=smoothstep(1.2,.5,abs(mod(tw-3.+3.14159,6.28318)-3.14159));B+=b*z.w;
  P=max(P,exp(-pow((l+an*.75)/(an*.42),2.))*z.w*.9);K+=exp(-pow((l+an*.15)/(an*.5),2.))*z.w;}
 float fin=smoothstep(15.6,10.5,rw),en=smoothstep(2.6,4.2,rw)*fin;B*=en;P*=en;K*=en;
 // La barra, girada 28 grados respecto a la l\xEDnea que nos une con el centro.
 float A=3.14159265-.4887;vec2 c=vec2(q.x*cos(A)+q.y*sin(A),-q.x*sin(A)+q.y*cos(A));float ba=exp(-pow(abs(c.x)/3.6,2.6)-pow(abs(c.y)/.95,1.6)),nu=exp(-length(c*vec2(.62,1.))/.62),vi=exp(-r/3.3)*fin;
 vec3 vieja=vec3(1.,.64,.31),joven=vec3(.33,.56,1.),col=vieja*(ba*.44+nu*1.25+vi*.46)*(1.+g*.5);col+=mix(vieja,joven,smoothstep(2.2,6.8,r))*B*(.26+max(g+.12,0.)*1.6+h*.45)*(.75+.5*n);
 col+=joven*fin*exp(-r/6.5)*.055*(1.+g);
 col+=vec3(.62,.80,1.)*smoothstep(.16,.42,g*.6+h*.9)*K*.55;col+=vec3(1.,.20,.38)*smoothstep(.18,.32,h*.75+fb(vec3(w*2.6,31.),3)-.46)*K*.80;
 float po=clamp(P*smoothstep(.30,.78,hi*.75+g*1.3+.16)*1.1+smoothstep(.50,.80,hi+g*.7)*.34*fin*smoothstep(1.,4.,r),0.,1.);
 po=max(po,exp(-pow((abs(c.y)-.42-abs(c.x)*.05)/.16,2.))*exp(-pow(c.x/3.2,4.))*step(0.,c.x*c.y)*smoothstep(.2,.6,hi+.1)*.75);
 col*=mix(vec3(1.),vec3(.22,.12,.07),po*.88);float al=smoothstep(16.2,9.,r+n*3.);
 gl_FragColor=vec4(sqrt(clamp(col*.42,0.,1.)),clamp(po*al,0.,1.));}`,U_=`varying vec2 v;uniform int tipo,cuantos;uniform sampler2D tira;uniform vec3 forma,claro,oscuro;uniform vec4 rasgo[14],tinte[14];uniform float semilla;${wm}
vec3 gira(vec3 p,vec3 c,float a){float s=sin(a),k=cos(a);return p*k+cross(c,p)*s+c*dot(c,p)*(1.-k);}
void main(){float lo=(v.x-.5)*6.2831853,la=(v.y-.5)*3.1415927;vec3 p=vec3(cos(la)*cos(lo),cos(la)*sin(lo),sin(la)),q=p,c=vec3(0.),su=vec3(0.);float cu=0.;
 if(tipo==0){
  for(int i=0;i<cuantos;i++){vec4 r=rasgo[i];vec3 d=p-r.xyz;d.z*=1.7;float e=length(d)/r.w;q=gira(q,r.xyz,(r.z>0.?-1.:1.)*3.4*exp(-e*e*.9));float k=smoothstep(1.02,.62,e);su+=tinte[i].rgb*(.80+.34*(.5+.5*sin(e*17.+fb(p*30.,3)*5.)))*k;cu=max(cu,k);}
  vec3 z=q*vec3(forma.x,forma.x,forma.x*5.);float w1=fb(z+semilla,5)-.48,w2=fb(z*2.9+w1*3.+semilla,5)-.48,w3=fb(q*vec3(forma.x*5.,forma.x*5.,forma.x*16.)+w2*5.+semilla,4)-.48;
  c=texture2D(tira,vec2((asin(clamp(q.z,-1.,1.))+(w1*.10+w2*.060+w3*.026)*forma.y)/3.14159+.5,.5)).rgb;c*=1.+w2*forma.z*1.7+w3*forma.z*1.9;c=mix(c,su/max(cu,.001)*(1.+w2*.6),cu*.9);
 }else if(tipo==1){
  float w=fb(p*forma.x+semilla,6)-.48,f=fb(p*forma.x*6.+w*3.+semilla,5)-.48;c=mix(oscuro,claro,smoothstep(-.28,.22,w+f*.5+forma.y));
  for(int i=0;i<cuantos;i++){vec4 r=rasgo[i];float d=length(p-r.xyz)/r.w+(w*1.1+f*.7)*.55;c=mix(c,tinte[i].rgb,smoothstep(1.05,.70,d)*tinte[i].w);}
  // Cr\xE1teres sueltos: un aro claro y el fondo un poco m\xE1s oscuro.
  if(forma.z>0.)for(int k=0;k<2;k++){vec3 g=p*(k==0?9.:19.),i=floor(g);float m=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 o=i+vec3(x,y,z);uvec3 h=rev(uvec3(ivec3(o)+9000));vec3 a=vec3(h)*(1./4294967295.);m=min(m,length(g-o-.2-a*.6)/(.18+.34*a.x*a.y));}c*=1.+forma.z*(.42*exp(-pow((m-1.)/.20,2.))-.24*smoothstep(1.,.6,m));}
  c*=1.+f*.55;
 }else if(tipo==2){
  c=texture2D(tira,v).rgb;float mar=smoothstep(1.12,1.45,c.b/(max(c.r,c.g)+.0015));c=mix(c*1.75,vec3(.012,.055,.15)+c*.5,mar);
  float a=abs(la)*57.3,co=.40+.12*exp(-pow((a-5.)/7.,2.))-.12*exp(-pow((a-24.)/10.,2.))+.12*exp(-pow((a-56.)/14.,2.));vec3 w=vec3(fb(p*2.6+1.7,4),fb(p*2.6+9.2,4),fb(p*2.6+17.3,4))-.5;float n=fb(p*vec3(3.6,3.6,5.6)+w*3.4,6);c=mix(c,vec3(.92,.95,1.),smoothstep(1.-co-.04,1.-co+.18,n+.04)*.95);
 }else{
  // Un azul casi negro con nubes de gas muy tenues.
  float w=fb(p*1.7+3.,5)-.48,n=fb(p*2.3+w*2.6+11.,6),m=fb(p*3.1-w*2.+27.,6),ba=exp(-pow(p.z/.5,2.));float hi=cresta(p*2.7+w*2.,6);c=vec3(.0022,.0042,.0125)+vec3(.012,.036,.110)*smoothstep(.40,.90,n)*(.30+ba)*(.45+hi)+vec3(.050,.016,.070)*smoothstep(.50,.92,m)*(.15+ba*.7)*(.3+hi);
 }
 gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),1.);}`,F_="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";function _m(n,e,t={}){let i=new un,a=new Bn(-1,1,1,-1,0,1),o=new Pt({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:F_,fragmentShader:e}),r=new nt(new xn(2,2),o);return r.frustumCulled=!1,i.add(r),{async pinta(s,l,c,u,d=1){let f=new Yt(s,l,{depthBuffer:!1,minFilter:kt,wrapS:on,anisotropy:4});for(let p in c)t[p].value=c[p];f.scissorTest=!0;for(let p=0;p<d;p++)f.texture.generateMipmaps=p===d-1,f.scissor.set(0,l/d*p,s,l/d),n.setRenderTarget(f),n.render(i,a),n.setRenderTarget(null),await u();return f.texture},acaba(){r.geometry.dispose(),o.dispose()}}}var il=n=>new ke(n),z_=(n,e,t)=>new ut(Sn(n*ai)*Sn(e*ai),Sn(n*ai)*nn(e*ai),nn(n*ai),2*nn(t*ai/2));function nl(n){let e=[],t=[];for(let i=0;i<14;i++){let[a,o,r,s,l=1]=n[i]??[0,0,1,"#000"];e.push(z_(a,o,r));let c=il(s);t.push(new ut(c.r,c.g,c.b,l))}return{rasgo:e,tinte:t,cuantos:n.length}}var Am=(n,e)=>{let t=new An(n,e,1);return t.colorSpace=an,t.generateMipmaps=!0,t.minFilter=kt,t.magFilter=qt,t.needsUpdate=!0,t},ym=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16));function Sm(n){let t=new Uint8Array(1024);for(let i=0,a=0;i<256;i++){let o=i/255*180-90;for(;a<n.length-2&&o>n[a+1][0];)a++;let[r,s]=n[a],[l,c]=n[a+1],u=al(0,ol(1,(o-r)/(l-r))),d=u*u*(3-2*u),f=ym(s),p=ym(c);for(let h=0;h<3;h++)t[i*4+h]=f[h]+(p[h]-f[h])*d;t[i*4+3]=255}return Am(t,256)}var O_=[[-90,"#7f7a78"],[-53,"#ab9e92"],[-46,"#9d897a"],[-35,"#d8cbb7"],[-30,"#bfa386"],[-27,"#e8dfd0"],[-20.5,"#eae1d1"],[-18,"#ad7650"],[-14,"#925738"],[-7.4,"#a26443"],[-5,"#e6d8bf"],[0,"#f1e7d2"],[5.5,"#e6d2ae"],[7,"#8a5134"],[16.5,"#b28059"],[18.5,"#ede1cb"],[22.5,"#e2cdac"],[24,"#a97650"],[28,"#c9ad8d"],[32,"#ddccb2"],[38,"#b1987f"],[56,"#9d9087"],[90,"#77726f"]],B_=[[-90,"#8d7a4e"],[-60,"#c4ad78"],[-52,"#ab935e"],[-45,"#d6c18c"],[-38,"#bfa56c"],[-30,"#e0cd9a"],[-22,"#c9b079"],[-16,"#e9d9ac"],[-9,"#d8c08a"],[0,"#f6ebc9"],[9,"#d3ba83"],[15,"#eadaac"],[22,"#c4a970"],[29,"#dec996"],[36,"#b99e68"],[44,"#cdb682"],[53,"#a8935f"],[70,"#8f8a68"],[90,"#536f74"]],k_=[[8.4,69.5,13,"#5a3b2c"],[47,-22,17,"#66453a",.8],[-4,0,9,"#5f4032"],[-25,-40,17,"#6b4736"],[-33,145,22,"#6e4937"],[-20,105,17,"#6b4736"],[-28,-90,8,"#6a4635"],[-42.4,70.5,17,"#dba274"],[18.65,-133.8,6,"#d9a376",.8],[-10,-78,5,"#64392a"],[-13.5,-59,5,"#64392a"],[88,0,12,"#f4efe8"],[-87,-45,8,"#f4efe8"]],Hi="#5b5650",V_=[[32.8,-15.6,18.5,Hi],[28,17.5,11,Hi],[8.5,31.4,13,Hi],[17,59.1,8,Hi],[-7.8,51.3,12,Hi],[-15.2,35.5,6,Hi],[-21.3,-16.6,11,Hi],[-24.4,-38.6,7,Hi],[-10,-23.1,7,Hi],[22,-58,18,Hi],[2,-50,17,Hi],[-43.3,-11.4,4,"#e4dfd6",.8],[9.6,-20.1,3.4,"#d8d3ca",.8]];function G_(){let e=new Uint8Array(4096),t=(r,s,l)=>{let c=al(0,ol(1,(r-s)/(l-s)));return c*c*(3-2*c)},i=7,a=()=>(i=i*16807%2147483647)/2147483647,o=Array.from({length:40},()=>[a()*500+20,a()*6.3,a()]);for(let r=0;r<1024;r++){let s=r/1023,l=66900+73400*s,c=o.reduce((p,[h,v,g])=>p+nn(s*h+v)*g,0)/7,u=0,d=[214,196,164],f=1;l<74500?u=.02:l<91975?(u=.12+.18*t(l,74500,91e3)+c*.13,d=[148,134,114]):l<117570?(u=.8+.18*t(l,92e3,101e3)+c*.16,f=.8+.14*t(l,92e3,108e3)+c*.26,d=[240,216,178]):l<122050?(u=.07+c*.05,d=[150,142,130]):l<136770&&(u=.66-.1*t(l,122100,136e3)+c*.09,f=.9+c*.12,d=[204,188,160],Hf(l-133589)<260&&(u=.02));for(let p=0;p<3;p++)e[r*4+p]=al(0,ol(255,d[p]*f));e[r*4+3]=al(0,ol(1,u))*255}return Am(e,1024)}var Ho=1/16.5,Mm=[[4.46,18,13,.75],[4.91,23,13.2,1.25],[6.04,24,12.6,.85],[8.87,40,10.6,1.2],[12.24,18,9.4,.6]];function H_(n,e){let t=Ht(20261231),i=()=>mm(-2*Gf(1-t()*.999999))*Sn(ra*t()),a=[],o=[],r=[],s=h=>{let v=t()*4.65,g=Mm[1];for(let w of Mm)if((v-=w[3])<0){g=w;break}let m=3+11.2*t()**.8,b=xi-(g[1]-Gf(m/g[0])/L_(g[2]*ai)/ai)*ai,M=i()*h*(.5+m*.075);return[(m+M)*Sn(b)*Ho,(m+M)*nn(b)*Ho]},l=xi-28*ai,c=(h,v)=>{let g=i()*h,m=i()*v;return[(g*Sn(l)-m*nn(l))*Ho,(g*nn(l)+m*Sn(l))*Ho]},u=(h,v,g,m,b,M)=>{a.push(h,v,g),o.push(m[0]*b,m[1]*b,m[2]*b),r.push(M)},d=Array.from({length:90},()=>[...s(.1),t()]);for(let h=0;h<n;h++){let v=t(),g,m,b,M,w,_;if(v<.17)[g,m]=c(1.8,.8),b=.75,M=[1,.66+t()*.12,.32+t()*.18],w=.16+t()*.34,_=.8;else if(v<.36){let y=4.4*-Gf(1-t()*.96),x=t()*ra;g=y*Sn(x)*Ho,m=y*nn(x)*Ho,b=.34,M=[1,.8,.58],w=.1+t()*.26,_=.8}else if(v<.385){let y=d[t()*90|0];g=y[0]+i()*.011,m=y[1]+i()*.011,b=.05,M=[1,.13,.3],w=.1+y[2]*.26,_=2+t()*5}else{[g,m]=s(.3),b=.15;let y=t();M=y<.85?[.34+y*.3,.6+y*.22,1]:[1,.82,.62],w=.12+t()**9*2.6,_=.75+t()**24*2.2}u(g*Pa,i()*b*Ho*Pa*1.7,-m*Pa,M,w,_)}let f=()=>{let h=new St;return h.setAttribute("position",new je(new Float32Array(a),3)),h.setAttribute("color",new je(new Float32Array(o),3)),h.setAttribute("tam",new je(new Float32Array(r),1)),a=[],o=[],r=[],h},p=f();for(let h=0;h<e;h++){let v=t()*2-1,g=t()*ra,m=.94*(.25+.75*t())**.45,b=mm(1-v*v),M=t();Hf(v*m)<.07&&m<Pa||u(m*b*Sn(g),v*m,m*b*nn(g),M<.7?[.74,.85,1]:[1,.86,.68],.14+t()**7*2.2,.75+t()**18*1.7)}return[p,f()]}var W_=new j(.6,.6,3);function q_(){let n=new pn,e=new bn({color:"#f3f0e8",emissive:"#4a4c55",roughness:.55,metalness:.05,side:2}),t=new bn({color:"#b9b4aa",roughness:.4,metalness:.8}),i=new bn({color:"#e0a93f",roughness:.28,metalness:1}),a=(r,s,l=[0,0,0],c=[0,0,0])=>{let u=new nt(r,s);return u.position.set(...l),u.rotation.set(...c),n.add(u),u};a(new Eo([[0,0],[.18,.02],[.36,.085],[.48,.16],[.5,.175]].map(([r,s])=>new Ye(r,s)),40),e,[0,0,.1],[xi/2,0,0]),a(new ti(.21,.21,.13,10),i,[0,0,.02],[xi/2,0,0]),a(new ti(.03,.06,.12,12),t,[0,0,.32],[xi/2,0,0]);for(let r=0;r<3;r++){let s=r/3*ra,l=a(new ti(.007,.007,.3,6),t);l.position.set(.11*Sn(s),.11*nn(s),.24),l.quaternion.setFromUnitVectors(new j(0,1,0),new j(-.17*Sn(s),-.17*nn(s),.22).normalize())}let o=(r,s,l,c=t)=>a(new ti(l,l,s,6),c,[Sn(r)*(.18+s/2),nn(r)*(.18+s/2),0],[0,0,r-xi/2]);o(2.75,1.7,.022),o(-.5,.62,.028),o(.75,.6,.026),o(-1.75,1,.016),o(-2.35,1,.016);for(let r of[.42,.58,.74])a(new ti(.05,.05,.13,10),t,[Sn(-.5)*r,nn(-.5)*r,0],[0,0,-.5-xi/2]);return a(new ti(.075,.075,.12,12),t,[Sn(.75)*.8,nn(.75)*.8,0]),a(new qa(.1,24),i,[Sn(-2.05)*.206,nn(-2.05)*.206,.02],[xi/2,-2.05+xi/2,0]),n}function j_(){let e=document.createElement("canvas"),t=512/2;e.width=e.height=512;let i=e.getContext("2d");i.translate(t,t),i.strokeStyle=i.fillStyle="#e3bc74",i.lineCap="round";let a=(r,s,l)=>{i.globalAlpha=l,i.lineWidth=s,i.beginPath(),i.arc(0,0,r,0,ra),i.stroke()};a(236,3,.9),a(214,1.2,.7),a(170,1.6,.8),a(96,1,.5),a(24,1.6,.7);for(let r=0;r<180;r++){let s=r/180*ra,l=r%15?r%5?226:221:214;i.globalAlpha=r%15?.55:.95,i.lineWidth=r%15?1:2,i.beginPath(),i.moveTo(l*Sn(s),l*nn(s)),i.lineTo(235*Sn(s),235*nn(s)),i.stroke()}i.font="600 25px Fraunces, Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.globalAlpha=.9,[..."EFMAMJJASOND"].forEach((r,s)=>{i.save(),i.rotate((-s-.5)*(ra/12)),i.fillText(r,0,191),i.restore()});for(let r=0;r<8;r++){i.save(),i.rotate(r/8*ra);let s=r%2?92:166;i.globalAlpha=.75,i.lineWidth=1.2,i.beginPath(),i.moveTo(0,-s),i.lineTo(7,-26),i.moveTo(0,-s),i.lineTo(-7,-26),i.stroke(),i.restore()}let o=new di(e);return o.colorSpace=an,o.anisotropy=8,o}var X_=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n});async function Tm(n,{astros:e,pausa:t,foto:i}){let a=new un,o=1,r=new pn,s=new pn,l=await X_(i);a.add(new Co("#8fb0d8",.42));let c=new ta("#fff1dc",4.2);a.add(c);let u=new j(-.8,.4,.46).normalize();c.position.copy(u).multiplyScalar(4);let d=document.createElement("canvas");d.width=512,d.height=256,d.getContext("2d").drawImage(l,0,0,512,256);let f=new vn(d);f.colorSpace=an,f.wrapS=on,f.needsUpdate=!0;let p=_m(n,N_),h=await p.pinta(e.disco,e.disco,{},t,e.franjas);p.acaba();let v=_m(n,U_,{tipo:{value:0},cuantos:{value:0},tira:{value:null},forma:{value:new j},claro:{value:new ke},oscuro:{value:new ke},rasgo:{value:nl([]).rasgo},tinte:{value:nl([]).tinte},semilla:{value:0}}),g=Sm(O_),m=Sm(B_),b={};b.jupiter=await v.pinta(512,256,{tipo:0,tira:g,forma:new j(2.1,1.15,.36),semilla:2,...nl([[-22.4,-50,8.5,"#bb4f2c"],[-33,20,3.4,"#efe3d2"]])},t),b.saturno=await v.pinta(256,128,{tira:m,forma:new j(2,.62,.17),semilla:9,cuantos:0},t),b.marte=await v.pinta(512,256,{tipo:1,forma:new j(1.5,.1,.35),claro:il("#d9925c"),oscuro:il("#a65c36"),semilla:7,...nl(k_)},t),b.luna=await v.pinta(256,128,{forma:new j(1.4,.12,1),claro:il("#b4afa7"),oscuro:il("#8b867f"),semilla:11,...nl(V_)},t),b.tierra=await v.pinta(512,256,{tipo:2,tira:f,cuantos:0},t);let M=await v.pinta(512,256,{tipo:3},t);v.acaba(),f.dispose(),g.dispose(),m.dispose();let w={disco:{value:h},luz:{value:0},n:{value:e.capas}},_={mapa:{value:M},luz:{value:0}},y=new nt(new On(o*.975,64,40),new Pt({side:tn,transparent:!0,depthWrite:!1,blending:Aa,blendSrc:Bi,blendDst:Ta,uniforms:_,vertexShader:"varying vec2 v;varying vec3 n,p;void main(){v=uv;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying vec3 n,p;uniform sampler2D mapa;uniform float luz;void main(){float z=max(0.,dot(normalize(n),normalize(p))),a=smoothstep(.0,.24,z);vec3 c=texture2D(mapa,v).rgb;gl_FragColor=vec4(c*c*(.35+.65*luz)*a,a*.97);}"}));y.renderOrder=-2;let x=[],A=[],F=[],L=[];for(let de=0;de<e.capas;de++){let be=de/(e.capas-1)*2-1,we=Math.sign(be)*Hf(be)**1.5*.17;for(let[Qe,Me]of[[-1,1],[1,1],[1,-1],[-1,-1]])x.push(Qe*Pa,we,Me*Pa),A.push(Qe*.5+.5,-Me*.5+.5),F.push(we);let ze=de*4;L.push(ze,ze+1,ze+2,ze,ze+2,ze+3)}let E=new St;E.setAttribute("position",new je(new Float32Array(x),3)),E.setAttribute("uv",new je(new Float32Array(A),2)),E.setAttribute("h",new je(new Float32Array(F),1)),E.setIndex(L);let D=de=>{let be=0;for(let we=0;we<e.capas;we++)be+=gm(-((F[we*4]/de)**2));return 1/be},S=new nt(E,new Pt({side:2,transparent:!0,depthWrite:!1,blending:Aa,blendSrc:Bi,blendDst:Ta,uniforms:w,vertexShader:"attribute float h;varying vec2 v;varying float vh;void main(){v=uv;vh=h;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying float vh;uniform sampler2D disco;uniform float luz;void main(){vec2 q=v*2.-1.;float r=length(q);if(r>1.)discard;float a=abs(vh);
 float H=mix(.100,.020,smoothstep(.02,.34,r)),w=exp(-vh*vh/(H*H))*mix(${D(.1).toFixed(4)},${D(.02).toFixed(4)},smoothstep(.02,.34,r));
 vec4 c=texture2D(disco,v,step(.001,a)*.8+a*30.);float o=smoothstep(1.,.80,r),po=c.a*.88*step(a,.001)*o;vec3 e=c.rgb*c.rgb;
 gl_FragColor=vec4(e*w*luz*o*4.7,po*min(1.,luz));}`}));S.renderOrder=5;let C=new nt(new xn(1,1),new Pt({transparent:!0,depthWrite:!1,...Ei,uniforms:w,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);c.xy+=v*vec2(.46,.34);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 v;uniform float luz;void main(){float r=length(v);if(r>1.)discard;float f=1.-r;f*=f;gl_FragColor=vec4((vec3(1.,.50,.17)*.20*exp(-r*r*5.)+vec3(1.,.70,.36)*.70*exp(-r*r*70.)+vec3(1.,.90,.72)*2.2*exp(-r*r*700.))*f*luz,1.);}"}));C.renderOrder=6,C.frustumCulled=!1;let R={px:{value:1},luz:{value:0}},P=new Pt({transparent:!0,depthWrite:!1,...Ei,uniforms:R,vertexShader:"attribute vec3 color;attribute float tam;uniform float px,luz;varying vec3 c;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;float s=tam*px*4.4/-p.z,k=max(s,1.5);gl_PointSize=k;c=color*luz*min(1.,s*s/(k*k));}",fragmentShader:"varying vec3 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(c*(exp(-r*4.2)-.015)*1.5,1.);}"}),[N,V]=H_(e.n,e.fuera).map(de=>new Sa(de,P));N.renderOrder=V.renderOrder=7;let T=new pn;T.add(S,C),s.add(y,T,N,V),r.add(s),r.rotation.set(vm[0],0,vm[1]),a.add(r);let U=new On(1,48,32),O=G_(),H={},X=new j,q=(de,{mapa:be,aire:we=[0,0,0],brillo:ze=1,an:Qe=null})=>{let Me={mapa:{value:be},sol:{value:u},cen:{value:new j},aire:{value:new j(...we)},brillo:{value:ze},dia:{value:1},polo:{value:X},an:{value:new Ye(...Qe??[0,0])},aro:{value:O}},Je=new nt(U,new Pt({uniforms:Me,vertexShader:"varying vec2 v;varying vec3 n,p,o;void main(){v=uv;vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;o=normalize(mat3(modelMatrix)*position);n=normalize(transpose(inverse(mat3(modelMatrix)))*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 v;varying vec3 n,p,o;uniform sampler2D mapa,aro;uniform vec3 sol,cen,aire,polo;uniform vec2 an;uniform float brillo,dia;
void main(){vec3 N=normalize(n),V=normalize(cameraPosition-p);vec3 a=texture2D(mapa,v).rgb;a*=a;float l=dot(N,sol),mu=max(dot(N,V),0.),d=smoothstep(-.10,.25,l)*max(l+.05,0.);
 // La sombra de los anillos sobre las nubes.
 if(an.y>0.){float k=dot(sol,polo),t=-dot(o,polo)/k;if(t>0.){float r=(length(o+sol*t)-an.x)/(an.y-an.x);if(r>0.&&r<1.)d*=1.-texture2D(aro,vec2(r,.5),1.).a*.80;}}
 // El centro de la galaxia ilumina con luz tibia el lado que no ve al Sol.
 float g=max(dot(N,normalize(-p)),0.);vec3 c=a*brillo*(vec3(1.,.95,.87)*d*2.35*dia+vec3(1.,.66,.36)*g*g*.42+vec3(.10,.15,.28)*.34);
 c+=aire*pow(1.-mu,2.4)*(.08+1.15*smoothstep(-.25,.5,l)*dia);gl_FragColor=vec4(c,1.);}`}));return Je.frustumCulled=!1,a.add(Je),{m:Je,u:Me,id:de}};H.saturno=q("saturno",{mapa:b.saturno,brillo:1.05,aire:[.3,.25,.14],an:Tn.saturno.anillo}),H.jupiter=q("jupiter",{mapa:b.jupiter,brillo:1.08,aire:[.24,.2,.15]}),H.tierra=q("tierra",{mapa:b.tierra,brillo:1.15,aire:[.18,.46,1.15]}),H.marte=q("marte",{mapa:b.marte,brillo:1.35,aire:[.34,.2,.12]}),H.luna=q("luna",{mapa:b.luna,brillo:1.25});let Z={aro:{value:O},sol:{value:u},polo:{value:X},an:{value:new Ye(...Tn.saturno.anillo)},dia:{value:1}},Q=new nt(new Ls(Tn.saturno.anillo[0],Tn.saturno.anillo[1],128,1).rotateX(-xi/2),new Pt({side:2,transparent:!0,depthWrite:!1,blending:Aa,blendSrc:Bi,blendDst:Ta,uniforms:Z,vertexShader:"varying vec3 q,p;varying vec2 l;void main(){l=position.xz;q=mat3(modelMatrix)*position/length(modelMatrix[0].xyz);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 q,p;varying vec2 l;uniform sampler2D aro;uniform vec3 sol,polo;uniform vec2 an;uniform float dia;void main(){float r=(length(l)-an.x)/(an.y-an.x);vec4 a=texture2D(aro,vec2(r,.5));float b=dot(q,sol),s=b<0.?smoothstep(.97,1.03,length(q-sol*b)):1.;
 float m=step(0.,dot(sol,polo)*dot(normalize(cameraPosition-p),polo));gl_FragColor=vec4(a.rgb*vec3(1.,.95,.87)*mix(.28,1.18,m)*(s*.97+.03)*dia*a.a,a.a);}`}));Q.frustumCulled=!1,a.add(Q);let se={px:{value:1},dia:{value:1}},ne=new St;ne.setAttribute("position",new je(new Float32Array(12),3));let Ae=new Sa(ne,new Pt({transparent:!0,depthWrite:!1,...Ei,uniforms:se,vertexShader:"uniform float px;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(2.2,px);}",fragmentShader:"uniform float dia;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(vec3(1.,.93,.80)*exp(-r*4.)*1.5*dia,1.);}"}));Ae.frustumCulled=!1,Ae.renderOrder=8,a.add(Ae);let Be=q_();Be.scale.setScalar(Tn.voyager.r*1.5),a.add(Be),Be.traverse(de=>de.frustumCulled=!1);let te=[],ue=[];for(let de of[0,1])for(let be=0;be<=18;be++){let we=te.length/3;te.push(be/18,-1,de,be/18,1,de),be<18&&ue.push(we,we+1,we+2,we+2,we+1,we+3)}let Se=new St;Se.setAttribute("position",new je(new Float32Array(te),3)),Se.setIndex(ue);let xe={cen:{value:new j},sol:{value:u},va:{value:new j},t:{value:0},luz:{value:1}},Ve=new nt(Se,new Pt({side:2,transparent:!0,depthWrite:!1,...Ei,uniforms:xe,vertexShader:"uniform vec3 cen,sol,va;varying vec3 d;varying float s;void main(){float k=position.x;d=position;vec3 e=normalize(-sol),p=cen+e*k*mix(.56,.44,position.z)-va*k*k*mix(.02,.17,position.z);vec3 z=normalize(cross(e,cameraPosition-p));p+=z*position.y*mix(.008+.022*k,.012+.085*k,position.z);s=smoothstep(.955,.84,length(p));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec3 d;varying float s;uniform float t,luz;void main(){float l=min(1.,abs(d.y)),k=clamp(d.x,0.,1.),a=exp(-l*l*3.2)*smoothstep(1.,.7,l)*smoothstep(0.,.02,k)*pow(1.-k,1.7);a*=d.z<.5?.72+.28*sin(d.y*9.+k*22.-t*.5)*sin(d.y*4.-k*13.+t*.3):.86+.14*sin(d.y*13.+k*5.);gl_FragColor=vec4((d.z<.5?vec3(.26,.56,1.)*1.15:vec3(1.,.86,.66)*.62)*a*s*luz,1.);}"}));Ve.frustumCulled=!1,Ve.renderOrder=9,a.add(Ve);let Ue=new nt(new xn(1,1),new Pt({transparent:!0,depthWrite:!1,...Ei,uniforms:xe,vertexShader:"uniform vec3 cen;varying vec2 v;void main(){v=uv*2.-1.;vec4 c=viewMatrix*vec4(cen,1.);c.xy+=v*.075;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 v;uniform float luz;void main(){float r=dot(v,v);if(r>1.)discard;gl_FragColor=vec4((vec3(.42,.86,.86)*.42*exp(-r*7.)*(1.-r)+vec3(1.,.98,.92)*2.6*exp(-r*150.))*luz,1.);}"}));Ue.frustumCulled=!1,Ue.renderOrder=10,a.add(Ue);let We=Object.keys(Tn),Fe=[],_t=[];We.forEach((de,be)=>{for(let ze=0;ze<96;ze++)for(let Qe of[0,1]){let Me=K(de,0,new j,(ze+Qe)/96*ra);Fe.push(Me.x,Me.y,Me.z),_t.push((ze+Qe)/96*ra,be)}});let mt=new St;mt.setAttribute("position",new je(new Float32Array(Fe),3)),mt.setAttribute("dato",new je(new Float32Array(_t),2));let Ct={va:{value:We.map(()=>0)},luz:{value:0}},Ge=new Cs(mt,new Pt({transparent:!0,depthWrite:!1,...Ei,uniforms:Ct,vertexShader:`attribute vec2 dato;uniform float va[${We.length}];varying float k;void main(){int i=int(dato.y+.5);float s=i==4?-1.:1.;k=mod((va[i]-dato.x)*s,6.2831853)/6.2831853;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying float k;uniform float luz;void main(){gl_FragColor=vec4(vec3(1.,.80,.48)*(.030+.30*pow(1.-k,7.))*luz,1.);}"}));Ge.renderOrder=4,s.add(Ge);let $t=(de,be)=>Tn[de].fase+Tn[de].vel*be+(de in H?D_*nn(be*(.011+Tn[de].r*.06)):0);function K(de,be,we,ze){let Qe=Tn[de],Me=ze??$t(de,be);return we.set(Qe.a*nn(Me),Qe.h+Qe.ladea*nn(Me-.9),Qe.a*Sn(Me))}let Zt=to(o,{tapa:"#080c1c"}),At=new nt(new qa(.465,64).rotateX(-xi/2),new bn({map:j_(),transparent:!0,roughness:.32,metalness:.75,depthWrite:!1})),zt=eo(o,"#ffa63f",{estrellas:1}),$=no({R:o,cy:0,n:300,colores:["#ffe2a6","#fff6dc","#9fc4ff","#ff9fb4","#ffffff"],forma:1});At.position.y=-.796,a.add(Zt,At,zt,$.o);let Oe=new rn,De=new rn,Te=new j(0,1,0),G=new j,z=new j,ee=new j,oe=new ct,pe=new rn,fe=Object.fromEntries([...We,"luna"].map(de=>[de,new j])),Ee=Object.fromEntries(bm.map(de=>{let[be,we]=Tn[de].eje;return[de,new rn().setFromAxisAngle(new j(1,0,0),be).multiply(new rn().setFromAxisAngle(new j(0,0,1),we))]}));X.copy(Te).applyQuaternion(Ee.saturno);let le=0,ae=0,Ce=0,Y=0,ve=de=>de.applyQuaternion(De).applyQuaternion(Oe),me={saturno:Tn.saturno.r*1.5,jupiter:Tn.jupiter.r,tierra:Tn.tierra.r,luna:.03,marte:Tn.marte.r,halley:.06,voyager:.11};return{S:a,R:o,cy:0,fija:!0,nev:$,sitio:fe,desvio:{halley:2.05},antes({dt:de,t:be,giro:we,noche:ze,crece:Qe,r:Me,dpr:Je,quieto:ht}){let Ne=Qe*Qe*(3-2*Qe);ht||(le+=de*(1+ae*6)),ae*=gm(-de*.55),ae<.002&&(ae=0),ht||(Ce-=de*(.012+ae*.9)),Y=Ce-(1-Ne)*-1.4,s.rotation.y=-we,T.rotation.y=N.rotation.y=Y,T.scale.setScalar(.55+.45*Ne),N.scale.setScalar(.7+.3*Ne),Oe.copy(r.quaternion),De.setFromAxisAngle(Te,-we);let Tt=Ne*(1+.32*ze),st=1-.45*ze;w.luz.value=Tt,R.luz.value=Ne*(1+.5*ze),_.luz.value=Ne,R.px.value=Me*Je*.0046,Ct.luz.value=Ne*(1+.6*ze),xe.luz.value=Ne,xe.t.value=ht?0:be,Z.dia.value=se.dia.value=st,se.px.value=Me*Je*.02;for(let Kt of We)ve(K(Kt,le,fe[Kt]));ve(G.set(nn(le*.11+2.2)*.125,.03*nn(le*.11+1),Sn(le*.11+2.2)*.125)),fe.luna.copy(fe.tierra).add(G);for(let[Kt,kn]of We.entries())Ct.va.value[Kt]=$t(kn,le);let vt=.2+.8*Ne;for(let Kt of bm){let kn=H[Kt];kn.m.position.copy(fe[Kt]),kn.m.quaternion.copy(Ee[Kt]).multiply(pe.setFromAxisAngle(Te,le*Tn[Kt].gira+Tn[Kt].cara)),kn.m.scale.setScalar(Tn[Kt].r*vt),Kt==="jupiter"&&(kn.m.scale.y*=.935),Kt==="saturno"&&(kn.m.scale.y*=.9),kn.u.dia.value=st}H.luna.m.position.copy(fe.luna),H.luna.m.scale.setScalar(.0185*vt),H.luna.u.dia.value=st,Q.position.copy(fe.saturno),Q.quaternion.copy(Ee.saturno),Q.scale.setScalar(Tn.saturno.r*vt),Q.renderOrder=z.copy(fe.saturno).applyQuaternion(pe.copy(Oe).invert()).y<0&&fe.saturno.z<0?3:11;for(let Kt=0;Kt<4;Kt++){let kn=Tn.jupiter.r*[1.55,1.95,2.5,3.2][Kt],za=le*[.21,.15,.1,.06][Kt]+Kt*1.9;ne.attributes.position.setXYZ(Kt,fe.jupiter.x+kn*Sn(za),fe.jupiter.y+kn*.12*nn(za),fe.jupiter.z+kn*nn(za))}ne.attributes.position.needsUpdate=!0,Ae.visible=Ne>.6,Be.position.copy(fe.voyager),oe.lookAt(G.copy(fe.tierra).lerp(W_,.32),fe.voyager,ee.set(.35,1,0)),Be.quaternion.setFromRotationMatrix(oe),xe.cen.value.copy(fe.halley),xe.va.value.copy(ve(K("halley",le+3,z))).sub(fe.halley).normalize(),c.intensity=4.2-2.2*ze,a.environmentIntensity=1.15-.75*ze;let _i=zt.userData.u;_i.noche.value=ze,_i.rp.value=Me*Je,_i.t.value=ht?0:be,$.u.px.value=Me*.05*Je,$.mueve(de,be)},agita(de=1){ae=ol(1,ae+.8*de),$.agita(de)},mira(){},ancla(de,be=z){return de==="aqui"?be.set(xm[0]*Pa,0,-xm[1]*Pa).applyAxisAngle(Te,Y):fe[de]?de==="luna"?be.copy(fe.luna).applyQuaternion(pe.copy(Oe).invert()).applyQuaternion(pe.copy(De).invert()):K(de,le,be):null},alMundo:ve,tapa(de,be,we){let ze=ee.set(0,4.4*nn(8.5*ai),4.4*Sn(8.5*ai)),Qe=new rn().setFromAxisAngle(Te,-we),Me=z.copy(be).applyQuaternion(Qe).applyQuaternion(Oe);if(Me.z<-.3)return!0;let Je=G.copy(Me).sub(ze),ht=Je.length();Je.divideScalar(ht);for(let Ne of["saturno","jupiter","tierra","marte"]){if(Ne===de)continue;let Tt=K(Ne,le,new j).applyQuaternion(Qe).applyQuaternion(Oe).sub(ze),st=Tt.dot(Je);if(st<ht&&Tt.addScaledVector(Je,-st).length()<me[Ne])return!0}return!1},toca(de,be){let we=null,ze=1;for(let Me in fe){let Je=G.copy(fe[Me]).sub(de.origin),ht=Je.dot(de.direction),Ne=Je.addScaledVector(de.direction,-ht).length()/al(me[Me],be*(Me==="luna"?.45:.8));Ne<ze&&(ze=Ne,we=Me)}if(we)return{id:we};z.copy(Te).applyQuaternion(Oe);let Qe=-de.origin.dot(z)/de.direction.dot(z);return Qe>0&&G.copy(de.direction).multiplyScalar(Qe).add(de.origin).length()<Pa?{id:"galaxia"}:null}}}var Y_="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Ia=4;function Em(n){let e={type:qn,depthBuffer:!1},t=new Yt(4,4,{type:qn,samples:4}),i=new Yt(2,2,e),a=Array.from({length:5},()=>new Yt(2,2,e)),o=Array.from({length:4},()=>new Yt(2,2,e)),r=new un,s=new Bn(-1,1,1,-1,0,1),l=new nt(new xn(2,2));l.frustumCulled=!1,r.add(l);let c=(D,S)=>new Pt({uniforms:S,depthTest:!1,depthWrite:!1,vertexShader:Y_,fragmentShader:`varying vec2 v;
`+D}),u={value:Array.from({length:Ia},()=>new ut(0,0,1,0))},d={value:Array.from({length:Ia},()=>new ke(0,0,0))},f={value:new Ye(1,1)},p={value:0},h={value:0},v=c(`uniform vec4 esf[${Ia}];uniform vec3 tin[${Ia}];uniform vec2 tam;uniform float noche;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=v*tam;vec3 c=mix(vec3(.0042,.0075,.0070),vec3(.0090,.0150,.0148),smoothstep(0.,1.,v.y));c*=mix(1.,.55,noche);
 for(int i=0;i<${Ia};i++){vec4 e=esf[i];if(e.w<=0.)continue;vec2 q=(p-e.xy)/e.z;float d=length(q);vec3 T=tin[i];
  // Halo del mundo sobre la pared.
  c+=T*(exp(-d*d*.62)*.060+exp(-d*d*.16)*.016)*e.w*mix(1.,.85,noche);
  // La mesa: charco de luz tibia, sombra de contacto y una c\xE1ustica suave que cruza el cristal.
  vec2 b=(p-vec2(e.x,e.y-1.10*e.z))/e.z;float el=dot(b*vec2(.72,2.9),b*vec2(.72,2.9));c+=(vec3(.060,.046,.030)*mix(1.,.25,noche)+T*.018)*exp(-el*1.15)*e.w*smoothstep(.25,-.05,b.y);
  vec2 k=(b-vec2(.42,-.10))*vec2(1.5,7.5);c+=(vec3(.16,.12,.075)*mix(1.,.0,noche)+T*mix(.05,.10,noche))*exp(-dot(k,k)*1.4)*e.w*(.75+.5*ns(b*vec2(9.,30.)));
  vec2 s=(b-vec2(0.,.005))*vec2(1.22,7.6);c*=1.-.86*exp(-dot(s,s)*.95)*e.w;}
 gl_FragColor=vec4(c,0.);}`,{esf:u,tin:d,tam:f,noche:p}),g=c("uniform sampler2D a;uniform vec2 px;vec4 s(float x,float y){return min(texture2D(a,v+vec2(x,y)*px),vec4(18.));}void main(){gl_FragColor=s(0.,0.)*.25+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125+(s(-2.,0.)+s(2.,0.)+s(0.,-2.)+s(0.,2.))*.0625;}",{a:{value:null},px:{value:new Ye}}),m=c("uniform sampler2D a,b;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<8;i++){float g=float(i)*.7854;c+=texture2D(a,v+vec2(cos(g),sin(g))*px*1.4).rgb;}gl_FragColor=vec4(texture2D(b,v).rgb+(c/8.)*.85,1.);}",{a:{value:null},b:{value:null},px:{value:new Ye}}),b={value:Array.from({length:Ia},()=>new j(1.012,.255,.675))},M={tex:{value:t.texture},luzB:{value:o[0].texture},suave1:{value:a[1].texture},suave0:{value:a[0].texture},fon:{value:i.texture},pie:b,esf:u,tam:f,noche:p,t:h,velo:{value:0},veloC:{value:new ke}},w=c(`uniform sampler2D tex,luzB,suave0,suave1,fon;uniform vec4 esf[${Ia}];uniform vec3 pie[${Ia}];uniform vec2 tam;uniform float noche,t,velo;uniform vec3 veloC;
vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec2 p=v*tam;vec4 T=texture2D(tex,v);vec3 c=T.rgb+texture2D(fon,v).rgb*(1.-clamp(T.a,0.,1.));
 // Reflejo en la mesa pulida: la imagen de arriba, volteada, cada vez m\xE1s borrosa y tenue.
 for(int i=0;i<${Ia};i++){vec4 e=esf[i];if(e.w<=0.)continue;float x=(p.x-e.x)/e.z;if(abs(x)>1.05)continue;
  // La peana es redonda: su orilla de enfrente toca la mesa m\xE1s abajo que los lados.
  float yc=e.y-e.z*(pie[i].x+pie[i].y*sqrt(max(0.,1.-x*x/(pie[i].z*pie[i].z)))),d=(yc-p.y)/e.z;if(d<0.||d>.9)continue;vec2 w=vec2(p.x,yc+d*e.z)/tam;vec4 r=mix(texture2D(suave0,w),texture2D(suave1,w),smoothstep(.0,.30,d));c+=r.rgb*min(r.a,1.)*.34*exp(-d*3.8)*e.w;}
 c+=texture2D(luzB,v).rgb*mix(.040,.085,noche);c=aces(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c,smoothstep(0.,1.,c),.14);
 c=mix(c,veloC,velo);float gr=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(t)*61.,vec2(.06711056,.00583715))));c=pow(max(c,0.),vec3(1./2.2));c+=(gr-.5)*.014;gl_FragColor=vec4(c,1.);}`,M),_=(D,S)=>{l.material=D,n.setRenderTarget(S),n.render(r,s)},y=0,x=0,A="",F=new Ye,L=D=>Math.max(2,Math.floor(D));function E(){n.getDrawingBufferSize(F),!(F.x===y&&F.y===x)&&(y=F.x,x=F.y,A="",t.setSize(y,x),i.setSize(L(y/2),L(x/2)),a.forEach((D,S)=>D.setSize(L(y/2**(S+1)),L(x/2**(S+1)))),o.forEach((D,S)=>D.setSize(L(y/2**(S+1)),L(x/2**(S+1)))))}return{u:M,pie:b.value,esf:u.value,tin:d.value,tam:f.value,rt:t,muestras(D){sn.muestras.value=Math.max(1,D),t.samples!==D&&(t.dispose(),t.samples=D,A="")},empieza(D){E();let S=[p.value,...u.value.flatMap(C=>[C.x,C.y,C.z,C.w]),...d.value.map(C=>C.r)].map(C=>C.toFixed(2)).join(" ");S!==A&&(A=S,_(v,i)),n.setRenderTarget(t),D&&n.clear()},acaba(){for(let D=0;D<5;D++){let S=D?a[D-1]:t;g.uniforms.a.value=S.texture,g.uniforms.px.value.set(1/S.width,1/S.height),_(g,a[D])}for(let D=3;D>=0;D--){let S=D===3?a[4]:o[D+1];m.uniforms.a.value=S.texture,m.uniforms.b.value=a[D].texture,m.uniforms.px.value.set(1/S.width,1/S.height),_(m,o[D])}_(w,null)}}}var{PI:Lm,sin:Wf,cos:D0,min:qf,max:jf,sqrt:Cm,abs:N0,exp:Rm,tan:Z_}=Math,Pm=24,rl=4.4,Im=8.5*Lm/180;function Dm(n,{nivel:e=2,calma:t=!1}={}){let i=new x0({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});i.outputColorSpace=_a,i.toneMapping=Ai,i.shadowMap.enabled=!0,i.shadowMap.type=Ro,i.autoClear=!1,i.info.autoReset=!1;let a=Em(i),o=new $n(Pm,1,.1,100),r=[],s=new j,l=new j,c=new Fs,u=new Ye,d=new j,f=[0,1].map(R=>{let P=A0();return Xn.noche.value=R,P.u.sol.value.set(-.5,R?-.2:.6,.6).normalize(),P.u.luna.value.set(-.45,.62,.5).normalize(),P.entorno(i)});Xn.noche.value=0;let p=Cm(rl*rl-1),h=(R,P)=>{let N=Wf(P),V=D0(P),T=H=>(1.045*V+H*N)*p/(rl+1.045*N-H*V),U=T(.712),O=T(-.712);R.set((U+O)/2,(U-O)/2,.712*p/(rl+1.045*N)*1.006)},v=1,g=1,m=1,b=0,M=0,w=0,_=!1,y=0,x=0,A="",F=[1.5,1.75,2][e];function L(){v=jf(1,n.clientWidth),g=jf(1,n.clientHeight),i.setPixelRatio(qf(devicePixelRatio||1,F)*m),i.setSize(v,g,!1),a.muestras(i.getPixelRatio()>=1.45?2:4),a.tam.set(v,g),o.aspect=v/g,x=0}function E(R,P){let N={el:R,tinte:new ke(P),m:null,x:0,y:0,r:1,giro:0,vel:0,inc:0,ve:0,veM:1,crece:0,listo:!1};return r.push(N),N}function D(R){let P=R.m,N=rl*P.R,V=P.fija?0:R.giro,T=Im+R.inc;s.set(0,P.cy,0),l.set(Wf(V)*D0(T),Wf(T),D0(V)*D0(T)),o.position.copy(s).addScaledVector(l,N),o.lookAt(s),o.near=N-P.R*1.5,o.far=N+P.R*1.6,o.zoom=R.r*2*Z_(Pm*Lm/360)*Cm(N*N-P.R*P.R)/(g*P.R),o.setViewOffset(v,g,v/2-R.x,g/2-R.y,v,g),o.updateMatrixWorld(),sn.ojo.value.copy(s).addScaledVector(l,jf(P.R*2.3,1176*P.R/(R.r*1.15)))}function S(R){let P=R.r*1.02,N=R.x<P||R.x+P>v||R.y<P||R.y+P>g?[R.x,R.y,R.r,v,g].map(Math.round).join():"",V=R.vista;return V&&V.corte===N&&N0(R.r/V.r-1)<.03&&N0(R.giro-V.giro)<.05?!1:(R.vista={corte:N,r:R.r,giro:R.giro},!0)}function C(R){b+=R,sn.tiempo.value=Xn.tiempo.value=b,Xn.viento.value=.55,Xn.copaP.value.z=0,M+=(w-M)*(1-Rm(-R*1.35)),N0(w-M)<.002&&(M=w),a.u.noche.value=M,a.u.t.value=b,r.forEach((U,O)=>{U.ve+=(U.veM-U.ve)*(1-Rm(-R*5)),a.esf[O].set(U.x,g-U.y,U.r,U.m?U.ve:0),h(a.pie[O],Im+U.inc),a.tin[O].copy(U.tinte).multiplyScalar(.35+.65*U.crece)});let P=r.filter(U=>U.m&&U.ve>.01&&U.x+U.r*1.3>0&&U.x-U.r*1.3<v&&U.y+U.r*1.3>0&&U.y-U.r*1.3<g).sort((U,O)=>U.r-O.r),N=P.map(U=>[U.x,U.y,U.r,U.ve].map(O=>O.toFixed(1)).join()).join(" ")+i.getPixelRatio();x=N===A?x+1:0,A=N;let V=P.some((U,O)=>P.some((H,X)=>X>O&&N0(U.x-H.x)<(U.r+H.r)*1.02&&U.y-U.r*1.02<H.y+H.r*1.32&&H.y-H.r*1.02<U.y+U.r*1.32)),T=_&&P.length>1&&x>2&&!V;y++,i.info.reset(),a.empieza(!T),P.forEach((U,O)=>{if(U.dt=(U.dt||0)+R,T&&y%P.length!==O)return;let H=qf(.1,U.dt);if(U.dt=0,U.crece=qf(1,U.crece+H/(t?.01:1.9)),D(U),U.m.S.environment=f[M>.5?1:0],U.m.antes({dt:H,t:b,C:o,cambia:S(U),ojo:sn.ojo.value,giro:U.giro,noche:M,crece:U.crece,r:U.r,dpr:i.getPixelRatio(),quieto:t}),i.setRenderTarget(a.rt),T){a.rt.scissorTest=!0;let X=i.getPixelRatio();a.rt.scissor.set((U.x-U.r*1.02)*X,(g-U.y-U.r*1.32)*X,U.r*2.04*X,U.r*2.34*X),i.setRenderTarget(a.rt),i.clear()}else i.clearDepth();i.render(U.m.S,o),T&&(a.rt.scissorTest=!1)}),a.acaba()}return{R:i,L:a,Q:r,C:o,entornos:f,agrega:E,mide:L,cuadro:C,toma:D,get W(){return v},get H(){return g},get t(){return b},get noche(){return M},lampara(R,P){w=R,P&&(M=R)},calidad(R){m=R,L()},set turnos(R){_=R},get turnos(){return _},proyecta(R,P){D(R),d.copy(P).sub(s).divideScalar(R.m.R);let N=d.dot(l);return d.copy(P).project(o),{x:(d.x+1)*.5*v,y:(1-d.y)*.5*g,z:N}},rayo(R,P,N){return D(R),c.setFromCamera(u.set(P/v*2-1,1-N/g*2),o),c.ray}}}var{sin:Ft,cos:U0,abs:Nm,PI:qi,min:qr,max:io,atan2:sl,sqrt:Zf,acos:Um,exp:Wo,hypot:F0}=Math,Fm=qi*2,qo=na.clamp,ao=na.lerp,oo=na.smoothstep,Un=(n=0,e=0,t=0)=>new j(n,e,t);var O0=new Map,Om=new Map;globalThis.MESO_PAQUETE=(n,e)=>{O0.set(n,e),Om.get(n)?.(e)};function J_(n){return O0.has(n)?Promise.resolve(O0.get(n)):new Promise((e,t)=>{Om.set(n,e);let i=document.createElement("script");i.src=n.endsWith("~")?(globalThis.MESO_LIGEROS||"ligeros/")+n.slice(0,-1)+".js":(globalThis.MESO_RAIZ||"modelos/")+n+".js",i.onerror=()=>t(new Error("No se pudo cargar "+n)),document.head.append(i)})}var Bm=async n=>{try{return new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+n)).arrayBuffer())}catch{return Uint8Array.from(atob(n),e=>e.charCodeAt(0))}};async function Xf(n,e,t){let i=new Blob([await Bm(n)],{type:"image/webp"}),a=await createImageBitmap(i,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=new vn(a);return o.flipY=!1,o.colorSpace=e?an:Vi,o.anisotropy=t,o.needsUpdate=!0,o}var Wi;function zm(){if(Wi)return Wi;let n=256,e=20,t=new Uint8Array(n*n*4),i=99,a=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=Array.from({length:e*e},()=>[.15+.7*a(),.15+.7*a()]),r=l=>(l+e)%e,s=new Float32Array(n*n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){let u=c/n*e,d=l/n*e,f=u|0,p=d|0,h=9,v=9;for(let g=p-1;g<=p+1;g++)for(let m=f-1;m<=f+1;m++){let[b,M]=o[r(m)+r(g)*e],w=(m+b-u)**2+(g+M-d)**2;w<h?(v=h,h=w):w<v&&(v=w)}s[l*n+c]=qr(1,(Zf(v)-Zf(h))*2.6)*.8+(1-h)*.25+a()*.05}for(let l=0;l<n;l++)for(let c=0;c<n;c++){let u=(f,p)=>s[(l+p+n)%n*n+(c+f+n)%n],d=(l*n+c)*4;t[d]=128+qo((u(-1,0)-u(1,0))*95,-127,127),t[d+1]=128+qo((u(0,-1)-u(0,1))*95,-127,127),t[d+2]=s[l*n+c]*230,t[d+3]=255}return Wi=new An(t,n,n),Wi.wrapS=Wi.wrapT=on,Wi.magFilter=qt,Wi.minFilter=kt,Wi.generateMipmaps=!0,Wi.anisotropy=4,Wi.needsUpdate=!0,Wi}var Yf=new Map;function $_(n,e){let t=n+e;if(Yf.has(t))return Yf.get(t);let i=new Dr({color:"#fff",roughness:.12,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.25});return i.onBeforeCompile=a=>{Ti(a),a.uniforms.iris={value:new ke(n)},a.uniforms.ran={value:e==="ranura"?1:0},a.vertexShader=`varying vec3 vO;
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
  c=mix(c,vec3(.004),o.x>0.?pup:0.);diffuseColor.rgb=c;`)},Yf.set(t,i),i}var km=new bn({vertexColors:!0,roughness:.4});km.onBeforeCompile=n=>{Ti(n),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.66,.33,smoothstep(.02,.35,dot(vColor.rgb,vec3(.33))));")};var Vm=new bn({vertexColors:!0,roughness:.92});Vm.onBeforeCompile=n=>{Ti(n),n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor*=.12;material.specularF90=.06;`)};var z0=new Map,K_=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());function Q_(n,e,t,i,a){let o=new i(t),r=t/a,s=i.BYTES_PER_ELEMENT;for(let l=0;l<a;l++){let c=e+l*r*s,u=0;for(let d=0;d<r;d++){let f=n[c+d];for(let p=1;p<s;p++)f|=n[c+p*r+d]<<8*p;u=u+f|0,o[d*a+l]=u}}return o}async function ey(n,e){let t=await J_(n),i=await Bm(t.bin),a=t.z?await K_(i):i,o=new DataView(a.buffer),r=o.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(a.subarray(4,4+r))),l=4+r,c={uint16:Uint16Array,int8:Int8Array,uint8:Uint8Array,uint32:Uint32Array},u=y=>{let[x,A,F,L]=s.buf[y];return t.z?Q_(a,l+x,A,c[F],L):new c[F](a.buffer.slice(l+x,l+x+A*c[F].BYTES_PER_ELEMENT))},d=y=>{let x=u(y),A=x.length/4,F=new Float32Array(A*3);for(let L=0;L<A;L++)for(let E=0;E<3;E++)F[L*3+E]=x[L*4+E]/65535*s.esc+s.min[E];return new je(F,3)},f=new St;f.setAttribute("position",d("pos")),f.setAttribute("normal",new je(u("nor"),4,!0)),f.setAttribute("uv",new je(u("uv"),2,!0)),f.setAttribute("skinIndex",new je(u("hue"),4)),f.setAttribute("skinWeight",new je(u("pes"),4,!0)),f.setIndex(new je(u("idx"),1));let p=new St,h=u("xhue"),v=new Uint8Array(h.length);for(let y=0;y<v.length;y+=4)v[y]=255,h[y+1]=h[y+2]=h[y+3]=0;let g=u("xcol"),m=new Float32Array(g.length/4*3);for(let y=0;y<m.length/3;y++)for(let x=0;x<3;x++)m[y*3+x]=(g[y*4+x]/255)**2.2;p.setAttribute("position",d("xpos")),p.setAttribute("normal",new je(u("xnor"),4,!0)),p.setAttribute("color",new je(m,3)),p.setAttribute("skinIndex",new je(h,4)),p.setAttribute("skinWeight",new je(v,4,!0)),p.setIndex(new je(u("xidx"),1));let[b,M,w]=await Promise.all([Xf(t.color,!0,e),Xf(t.normal,!1,e),Xf(t.orm,!1,4)]),_=[];{let y=f.attributes.position.array,x=f.attributes.skinIndex.array,A=s.huesos.length,F=Array.from({length:A},()=>[]),L=s.huesos.map((R,P)=>s.huesos.findIndex((N,V)=>N[1]===P&&N[0]!=="mandibula")),E=Un(),D=Un(),S=Un(),C=new zs;for(let R=0;R<y.length/3;R+=n.endsWith("~")?1:5){let P=x[R*4],N=L[P];N<0||(E.set(...s.huesos[P][2]),D.set(...s.huesos[N][2]),S.set(y[R*3],y[R*3+1],y[R*3+2]),(s.huesos[P][0][0]==="p"||s.huesos[P][0][0]==="l")&&(S.y*=.8),C.set(E,D).closestPointToPoint(S,!0,E),F[P].push(E.distanceTo(S)))}s.huesos.forEach(([R],P)=>{let N=L[P];if(R==="cabeza"){_.push({k:P,h:-1,r:s.cabeza.e*.24,nm:R});return}N<0||F[P].length<8||(F[P].sort((V,T)=>V-T),_.push({k:P,h:N,r:F[P][F[P].length*.6|0],nm:R}))})}return{D:s,g:f,x:p,map:b,normalMap:M,orm:w,tramos:_}}async function Jf(n,{aniso:e=8}={}){let t=z0.get(n);t||z0.set(n,t={usos:0,p:ey(n,e)}),t.usos++;let i=await t.p.catch($=>{throw z0.delete(n),$}),{D:a,g:o,x:r,map:s,normalMap:l,orm:c}=i,u=a.talla,d=new pn,f=new pn;f.rotation.x=-qi/2,d.add(f);let p=a.huesos.map(([$])=>{let Oe=new Ir;return Oe.name=$,Oe}),h={},v={};a.huesos.forEach(([$,Oe,De],Te)=>{h[$]=p[Te],v[$]=Un(...De),Oe<0?(p[Te].position.set(...De),f.add(p[Te])):(p[Te].position.set(De[0]-a.huesos[Oe][2][0],De[1]-a.huesos[Oe][2][1],De[2]-a.huesos[Oe][2][2]),p[Oe].add(p[Te]))}),d.updateMatrixWorld(!0);let g=new Es(p),m=new bn({map:s,normalMap:l,aoMap:c,roughnessMap:c,roughness:1,metalness:0,aoMapIntensity:1.15,normalScale:new Ye(1.25,1.25)}),b=v.lomo2||v.lomo1||v.pelvis,M={resp:{value:0},voz:{value:0},temblor:{value:Un()},toque:{value:new ut(0,0,0,0)}};m.onBeforeCompile=$=>{Ti($),Object.assign($.uniforms,M,{fina:{value:zm()},humedad:Xn.humedad,pecho:{value:b},garganta:{value:v.cuello2||v.cabeza},E:{value:u}}),$.vertexShader=`uniform float resp,voz,E;uniform vec3 pecho,garganta,temblor;uniform vec4 toque;varying float vAlto;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  {vec3 a=(position-pecho-vec3(.0,0.,-.35*E))/(vec3(1.15,.95,.95)*E);float w=exp(-dot(a,a));
  transformed+=objectNormal*w*resp*.030*E;transformed+=temblor*w;
  vec3 b=(position-garganta+vec3(-.1,0.,.25)*E)/(vec3(.6,.5,.5)*E);transformed+=objectNormal*exp(-dot(b,b))*voz*.032*E;
  vec3 c=(position-toque.xyz)/(.34*E);float h=dot(c,c);transformed-=objectNormal*(exp(-h)-.35*exp(-h*.35))*toque.w*.05*E;
  vAlto=objectNormal.z;}`),$.fragmentShader=`uniform sampler2D fina;uniform float humedad;varying float vAlto;
`+$.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
  reflectedLight.indirectSpecular*=1.-.95*bocaM;reflectedLight.directSpecular*=1.-.86*bocaM;reflectedLight.indirectDiffuse+=diffuseColor.rgb*bocaM*vec3(.20,.10,.09);`)};let w=new Ao(o,m);f.add(w),w.bind(g),w.frustumCulled=!1,w.castShadow=w.receiveShadow=!0;let _=new Ao(r,a.extra.plumas?Vm:km);f.add(_),_.bind(g),_.frustumCulled=!1,_.castShadow=!0;let y=null,x=a.extra.plumas;if(x){if(!i.gp){let G=o.attributes.position.count,z=new Float32Array(G),ee=o.attributes.skinIndex.array,oe=o.attributes.skinWeight.array,pe=a.huesos.map(([ae])=>(x.pelonas||[]).some(Ce=>ae.startsWith(Ce))?0:ae==="cabeza"?.34:ae==="mandibula"?.12:/^cuello/.test(ae)?1.12:/^(musloI|musloD|brazo|antebrazo)/.test(ae)?.72:/^cola/.test(ae)?.86:1);for(let ae=0;ae<G;ae++){let Ce=0;for(let Y=0;Y<4;Y++)Ce+=oe[ae*4+Y]/255*pe[ee[ae*4+Y]];z[ae]=Ce}let fe=o.attributes.position.array,Ee=a.ojo.p[0];for(let ae=0;ae<G;ae++)fe[ae*3]>Ee-.02*u&&(z[ae]*=io(0,1-(fe[ae*3]-Ee+.02*u)/(a.cabeza.e*.22)));let le=new Nr;le.index=o.index;for(let ae in o.attributes)le.setAttribute(ae,o.attributes[ae]);le.setAttribute("aPlu",new je(z,1)),i.gp=le}let $=new Nr;$.index=i.gp.index;for(let G in i.gp.attributes)$.setAttribute(G,i.gp.attributes[G]);$.instanceCount=8;let Oe=new bn({map:s,roughness:.92,metalness:0}),De={capas:{value:8},largoP:{value:x.largo},densa:{value:x.densa||1/(x.largo*.12+.0018)},puntaP:{value:new ke(x.punta||"#fff")}};Oe.onBeforeCompile=G=>{Ti(G),Object.assign(G.uniforms,M,De,{pecho:{value:b},E:{value:u}}),G.vertexShader=`uniform float capas,largoP,resp,E;uniform vec3 pecho,temblor;attribute float aPlu;varying float vCapa,vPlu;varying vec3 vRep;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vCapa=(float(gl_InstanceID)+1.)/capas;vPlu=aPlu;vRep=position;
   {vec3 a=(position-pecho-vec3(.0,0.,-.35*E))/(vec3(1.15,.95,.95)*E);float w=exp(-dot(a,a));transformed+=objectNormal*w*resp*.030*E+temblor*w;
   vec3 at=vec3(-1.,0.,-.22)-objectNormal*dot(objectNormal,vec3(-1.,0.,-.22));transformed+=(objectNormal*(.62-.22*vCapa)+at*vCapa*1.15)*largoP*aPlu*vCapa;}`),G.fragmentShader=`uniform float densa;uniform vec3 puntaP;varying float vCapa,vPlu;varying vec3 vRep;float hP(vec3 p){p=fract(p*.3183+vec3(.11,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
`+G.fragmentShader.replace("#include <map_fragment>",`
   if(vPlu<.04)discard;vec3 qP=vRep*densa;qP.x*=.24;qP.y+=sin(vRep.x*densa*.11)*.35;vec3 cP=floor(qP),fP=fract(qP)-.5;float hh=hP(cP);
   if(vCapa>.28+.80*hh||length(fP.yz)>.66*(1.-vCapa*.62))discard;
   #include <map_fragment>
   diffuseColor.rgb*=mix(.46,1.18,vCapa)*(.80+.36*hP(cP+7.3));diffuseColor.rgb=mix(diffuseColor.rgb,puntaP,.16*vCapa);`)};let Te=new Ao($,Oe);f.add(Te),Te.bind(g),Te.frustumCulled=!1,Te.receiveShadow=!0,y={o:Te,U:De,gp:$,mp:Oe}}let A=$=>{!y||y.n===$||(y.n=$,y.o.visible=$>0,y.gp.instanceCount=io(1,$),y.U.capas.value=io(1,$))};A(n.endsWith("~")?6:16);let F=[],{ojo:L}=a,E=new bn({color:new ke().fromArray(L.parpado),roughness:.62});E.onBeforeCompile=$=>{Ti($),$.uniforms.fina={value:zm()},$.fragmentShader=`uniform sampler2D fina;
`+$.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 fp=texture2D(fina,vUv*vec2(1.7,.9)).xyz;diffuseColor.rgb*=.45+.9*fp.z;`)},E.defines={USE_UV:""};let D=new On(1,40,28),S=new On(1.075,40,14,0,qi,0,qi);for(let $ of[1,-1]){let Oe=new pn;Oe.position.set(L.p[0],L.p[1]*$,L.p[2]).sub(v.cabeza),Oe.scale.setScalar(L.r*1.02);let De=Un(L.mira[0],L.mira[1]*$,L.mira[2]).normalize(),Te=new rn().setFromUnitVectors(Un(1,0,0),De);Oe.quaternion.copy(Te);let G=new nt(D,$_(L.iris,L.pupila)),z=new nt(S,E),ee=new nt(S,E);z.castShadow=ee.castShadow=!0,Oe.add(G,z,ee),h.cabeza.add(Oe),F.push({o:Oe,globo:G,sup:z,inf:ee,s:$})}let C=($,Oe)=>{$.quaternion.setFromAxisAngle(Un(0,1,0),Oe)};for(let $ of F)$.sup.geometry=$.sup.geometry;let R=($,Oe)=>({h:v[$],k:v[Oe]}),P=[],N=($,Oe,De)=>{let[Te,G,z,ee]=$.map(Ce=>Ce+Oe),oe=[v[Te],v[G],v[z],v[ee]],pe=De?a.huesos[a.huesos.findIndex(Ce=>Ce[0]===Te)][1]:0,fe=F0(oe[1].x-oe[0].x,oe[1].z-oe[0].z),Ee=F0(oe[2].x-oe[1].x,oe[2].z-oe[1].z),le=(Ce,Y)=>sl(Y.x-Ce.x,-(Y.z-Ce.z)),ae=(oe[1].x-oe[0].x)*(oe[2].z-oe[0].z)-(oe[1].z-oe[0].z)*(oe[2].x-oe[0].x);return{b:[h[Te],h[G],h[z],h[ee]],q:oe,l1:fe,l2:Ee,t:[le(oe[0],oe[1]),le(oe[1],oe[2]),le(oe[2],oe[3])],dobla:ae<0?1:-1,padre:p[pe],delante:De,izq:Oe==="I",meta:Un().subVectors(oe[3],oe[2]),lat:sl(oe[2].y-oe[0].y,-(oe[2].z-oe[0].z))}},V=["muslo","tibia","meta","dedos"],T=["humero","antebrazo","mano","dedosm"];for(let $ of["I","D"])P.push(N(V,$,!1));if(a.cuad)for(let $ of["I","D"])P.push(N(T,$,!0));let U=v.cadera||v.musloI,O=v.musloI.z,H=a.extra.paso||(a.cuad?.4:.46)*O*(a.cuad?1:1.12),X=a.cuad?.68:.62,q=new ct,Z=new ct,Q=Un(),se=new rn,ne=new rn,Ae=Un(1,0,0),Be=Un(0,1,0),te=Un(0,0,1),ue=new Mi,Se=P.map(()=>({pos:Un(),peso:0,antes:0,golpe:!1}));function xe($){q.identity();for(let Oe=$;Oe&&Oe!==f;Oe=Oe.parent)Oe.updateMatrix(),q.premultiply(Oe.matrix);return q}function Ve($,Oe,De,Te,G){let z=(De+($.izq?0:.5)+($.delante?a.extra.desfase??.23:0))%1,ee=z<X,oe=ee?z/X:(z-X)/(1-X),pe=oe*oe*(3-2*oe),fe=(ee?ao(.5,-.5,oe):ao(-.5,.5,pe))*H,le=(ee?0:Ft(qi*qr(1,oe*1.02))**1.2)*O*(a.cuad?.105:.17)*Te,ae=ee?oo(oe,.55,1):1-oo(oe,.35,1),Ce=($.delante?.35:a.cuad?.42:.62)*Te,Y=ae*Ce+(ee?-(.5-oe)*.12*Te:Ft(qi*qr(1,oe*1.5))*.3*Te-oo(oe,.6,1)*.06*Te),ve=$.q[3],me=ve.z,de=ve.x+fe*Te+(1-Te)*($.izq?.05:-.05)*O*.6,be=ve.y*(1-.1*Te),we=me+le,ze=U0(Y),Qe=Ft(Y),Me=$.meta.x*ze+$.meta.z*Qe,Je=-$.meta.x*Qe+$.meta.z*ze;Q.set(de-Me,be-$.meta.y,we-Je);let ht=xe($.b[0].parent),Ne=sl(-ht.elements[2],ht.elements[0]);Z.copy(ht).invert(),Q.applyMatrix4(Z).sub($.b[0].position);let Tt=sl(Q.y,-Q.z)-$.lat,st=F0(Q.y,Q.z),vt=qo(F0(Q.x,st),Nm($.l1-$.l2)*1.02,($.l1+$.l2)*.9985),_i=sl(Q.x,st),Kt=Um(qo(($.l1**2+vt*vt-$.l2**2)/(2*$.l1*vt),-1,1)),kn=Um(qo(($.l2**2+vt*vt-$.l1**2)/(2*$.l2*vt),-1,1)),za=_i+$.dobla*Kt,bl=_i-$.dobla*kn,Zi=-(za-$.t[0]),ar=-(bl-$.t[1]),ss=Y-Ne,_l=(ee?0:Ft(qi*oe)*.62*Te)-Ne;$.b[0].quaternion.setFromAxisAngle(Ae,Tt).multiply(ne.setFromAxisAngle(Be,Zi)),$.b[1].quaternion.setFromAxisAngle(Be,ar-Zi),$.b[2].quaternion.setFromAxisAngle(Ae,-Tt*.8).multiply(ne.setFromAxisAngle(Be,ss-ar)),$.b[3].quaternion.setFromAxisAngle(Be,_l*1-ss);let Ii=Se[Oe];Ii.pos.set(de,be,0),Ii.peso=ee?oo(oe,0,.1)*(1-oo(oe,.88,1)):0,Te<.5&&(Ii.peso=1),Ii.golpe=Te>.3&&Ii.antes>X&&ee,Ii.antes=z}let Ue=i.tramos.map(({k:$,h:Oe,r:De,nm:Te})=>Oe<0?{a:p[$],b:null,punta:Un(a.cabeza.e*.75,0,a.cabeza.e*.1),r:De,nm:Te}:{a:p[$],b:p[Oe],r:De,nm:Te}),We=a.huesos.filter($=>/^cola/.test($[0])).map($=>h[$[0]]),Fe=[...a.huesos.filter($=>/^cuello/.test($[0])).map($=>h[$[0]]),h.cabeza],_t=$=>Array.from({length:$},()=>({y:0,p:0,vy:0,vp:0})),mt=_t(We.length),Ct=_t(Fe.length),Ge={t:0,giro:0,mira:null,mx:0,my:0,parp:0,sigue:2,abre:0,azote:0,ta:0,jig:0,vj:0,golpes:[]},$t=a.extra.cuello0||0;function K($,Oe,De,Te,G){let z=Math.ceil(Oe*Te*2.5)||1;Oe/=z;let ee=$.map((oe,pe)=>G(pe));for(let oe=0;oe<z;oe++)for(let pe=0;pe<$.length;pe++){let fe=$[pe],Ee=$[pe-1],[le,ae]=ee[pe],Ce=De*(1-.45*pe/$.length);fe.vy+=((le-fe.y)*Ce+(Ee?(Ee.y-fe.y)*Ce*.35:0)-fe.vy*Te)*Oe,fe.vp+=((ae-fe.p)*Ce+(Ee?(Ee.p-fe.p)*Ce*.25:0)-fe.vp*Te)*Oe,fe.y+=fe.vy*Oe,fe.p+=fe.vp*Oe}}let Zt=1/Zf(u);function At($,{fase:Oe=0,mov:De=1,ruge:Te=0,come:G=0,giro:z=0,masca:ee=0}={}){let oe=qr($,.05);Ge.t+=oe,Ge.giro=ao(Ge.giro,z,1-Wo(-oe*3));let pe=Ge.giro,fe=Ge.t,Ee=Oe*Fm,le=(a.cuad?.035:.055)*De,ae=U0(Ee*2+(a.cuad?.4:.9)),Ce=h.pelvis;Ce.position.copy(v.pelvis),Ce.position.z+=(ae*.014-.018)*O*De+Ft(fe*1.3)*.0035*O-(G?.05*O*G:0),Ce.position.y+=Ft(Ee+.4)*(a.cuad?.018:.028)*O*De,ue.set(Ft(Ee+.35)*le*.55,Ft(Ee*2+.4)*.012*De+Te*(a.extra.alza??.05)*-1+G*.13,Ft(Ee-.6)*le*.9-(Ge.azote?Ft(Ge.ta*Fm)*.1*Ge.azote:0),"ZYX"),Ce.quaternion.setFromEuler(ue);let Y=[h.lomo1,h.lomo2].filter(Boolean);for(let st of Y)ue.set(-Ft(Ee+.35)*le*.45,-Ft(Ee*2+.4)*.008*De-Te*.03+G*.09,-Ft(Ee-.6)*le*.95+pe*.14,"ZYX"),st.quaternion.setFromEuler(ue);let ve=Ge.mira,me=Ft(fe*.37)*.22+Ft(fe*.83+1)*.1,de=Ft(fe*.53+2)*.06;ve&&(me=qo(ve.x,-1.05,1.05),de=qo(ve.y,-.5,.6)),Ge.mx=ao(Ge.mx,me,1-Wo(-oe*2.6)),Ge.my=ao(Ge.my,de,1-Wo(-oe*2.6));let be=Fe.length;K(Ct,oe,95*Zt,13*Zt,st=>{let vt=st===be-1?.36:.64/(be-1);return[Ge.mx*vt+pe*.55*vt+Ft(Ee-.5-st*.35)*.016*De+Te*Ft(fe*17+st)*.01,-Ge.my*vt-Te*(a.extra.levanta??.3)*(st===be-1?-.35:1)/(be-1)*1.3+G*(a.extra.baja??1)/be+U0(Ee*2-.8-st*.5)*.013*De+Ft(fe*1.15-st*.4)*.006]}),Fe.forEach((st,vt)=>{ue.set(vt===be-1?Ft(fe*.61)*.05+Ge.mx*.1+Te*Ft(fe*21)*.03:0,Ct[vt].p,Ct[vt].y,"ZYX"),st.quaternion.setFromEuler(ue)});let we=We.length,ze=a.extra.cola??1;Ge.azote&&(Ge.ta+=oe/1.25,Ge.ta>=1&&(Ge.ta=0,Ge.azote=0));let Qe=Ge.ta,Me=Ge.azote?(Qe<.34?-.85*oo(Qe,0,.34):Qe<.56?ao(-.85,1.55,oo(Qe,.34,.56)):1.55*(1-oo(Qe,.6,1)))*Ge.azote*.52:0;K(mt,oe,Ge.azote?150*Zt:46*Zt,Ge.azote?10*Zt:6.2*Zt,st=>{let vt=(st+1)/we;return[(Ft(Ee-.9-st*.52)*(.028+.05*vt)*De+Ft(fe*.72-st*.42)*(.012+.035*vt)+Te*Ft(fe*3.1-st*.5)*.04)*ze-pe*.62/we+Me*2.6/we*(1.25-vt*.5),(U0(Ee*2-1.2-st*.5)*.012*De+Ft(fe*.55-st*.35)*.012+Te*.022)*ze]}),We.forEach((st,vt)=>{ue.set(0,mt[vt].p,mt[vt].y,"ZYX"),st.quaternion.setFromEuler(ue)});let Je=a.extra.jadeo??.1,ht=Te>.02?ao(a.abertura*Je,a.abertura*(a.extra.ruge??1.75),qr(1,Te*1.15)):a.abertura*(Je+.05*Ft(fe*1.9))+(G||ee?io(0,Ft(fe*7))*a.abertura*.7*io(G,ee):0);if(Ge.abre=ao(Ge.abre,ht,1-Wo(-oe*9)),h.mandibula.quaternion.setFromAxisAngle(Be,Ge.abre-a.abertura),M.resp.value=(.5+.5*Ft(fe*(1.25+De*.55)*Zt*1.15))*(1+De*.35)+Te*.9,M.voz.value=Te*(.6+.4*Ft(fe*41))+io(0,Ft(fe*.9)-.93)*4,!a.cuad&&h.humeroI)for(let[st,vt]of[["I",1],["D",-1]]){let _i=Ft(Ee+(vt>0?qi:0))*.1*De+Ft(fe*.9+vt)*.05;h["humero"+st].quaternion.setFromEuler(ue.set(-vt*.05-vt*Te*.12,.1+_i-Te*.25,0,"ZYX")),h["antebrazo"+st].quaternion.setFromAxisAngle(Be,-.12-_i*.6-Te*.35),h["mano"+st].quaternion.setFromAxisAngle(Be,.18*Ft(fe*1.7+vt*2)*(.4+Te))}Ge.golpes.length=0,P.forEach((st,vt)=>{Ve(st,vt,Oe,De,0),Se[vt].golpe&&(Ge.golpes.push(Se[vt].pos),Ge.vj-=.9)}),Ge.vj+=(-Ge.jig*210*Zt-Ge.vj*9)*oe,Ge.jig+=Ge.vj*oe,M.temblor.value.set(0,0,Ge.jig*.55*u),M.toque.value.w*=Wo(-oe*3.2),fe>Ge.sigue&&(Ge.sigue=fe+1.8+(Ft(fe*91.7)*.5+.5)**2*5,Ge.parp=1),Ge.parp=io(0,Ge.parp-oe*5.2);let Ne=Ft(qi*qr(1,Ge.parp)),Tt=((fe*.7|0)*37%7-3)*.035+Ge.mx*.12;for(let st of F){let vt=io(Ne,Te*.3);C(st.sup,-qi/2+0),st.sup.rotation.set(0,-(.13-.39*vt),0),st.inf.rotation.set(qi,-(.42-.32*vt),0),st.globo.rotation.set(0,de*.12,Tt*st.s*0+Tt)}}function zt($,Oe=1){Q.copy($),f.worldToLocal(Q),M.toque.value.set(Q.x,Q.y,Q.z,Oe);let De=Q.y>=0?-1:1;Q.x<v.pelvis.x-.3*u?mt.forEach((Te,G)=>{let z=Nm(We[G].getWorldPosition(Un()).distanceTo($));Te.vy+=De*3.2*Oe*Wo(-z*.5),Te.vp+=1.1*Oe*Wo(-z*.5)}):Q.x>v.cuello1.x&&Ct.forEach(Te=>{Te.vy+=De*1.6*Oe,Te.vp-=.8*Oe}),Ge.vj-=1.1*Oe}return At(.016,{fase:.1,mov:0}),At(.016,{fase:.1,mov:0}),{id:n,raiz:d,cuerpo:f,capas:A,malla:w,marfil:_,ojos:F,piel:m,D:a,H:h,R0:v,E:u,alto:O,paso:H/X,pisadas:Se,est:Ge,mueve:At,toca:zt,capsulas:Ue,azota($=1){Ge.azote=$},mira($){Ge.mira=$},cabeza:($=Un())=>h.cabeza.getWorldPosition($),punto($,Oe,De=Un()){return De.set(...Oe).sub(v[$]).applyMatrix4(h[$].matrixWorld)},libera(){if(m.dispose(),E.dispose(),y?.mp.dispose(),!(--t.usos>0)){for(let $ of[o,r,s,l,c])$.dispose();for(let $ of[s,l,c])$.image.close?.();z0.delete(n),O0.delete(n)}}}}var{sin:ll,cos:$f,abs:cl,min:ro,max:jo,exp:ji,hypot:so,atan2:lo,random:sa,PI:nd}=Math,co=na.clamp,Kf=na.lerp,k0=()=>new j,B0=k0(),Qf=k0(),ed=k0(),Xo=k0(),td=nd*2,ul=(n,e)=>{let t=(e-n)%td;return t>nd&&(t-=td),t<-nd&&(t+=td),t},ty=n=>n>13?.44:n>6?.6:.92;async function id(n,e,t,i,a,{aniso:o=4,estorbos:r=null}={}){let s=a.length,l=[0];for(let S=0;S<s;S++){let C=a[S],R=a[(S+1)%s];l.push(l[S]+so(R[0]-C[0],R[1]-C[1]))}let c=l[s],u=Math.ceil(c/.5),d=new Float32Array(u),f=new Float32Array(u);for(let S=0,C=0;S<u;S++){let R=S/u*c;for(;l[C+1]<R;)C++;let P=(R-l[C])/(l[C+1]-l[C]||1),N=a[C%s],V=a[(C+1)%s];d[S]=Kf(N[0],V[0],P),f[S]=Kf(N[1],V[1],P)}let p=jo(2,Math.round(i.length*.5));for(let S=0;S<3;S++)for(let C of[d,f]){let R=C.slice(),P=0;for(let N=-p;N<=p;N++)P+=R[(N+u)%u];for(let N=0;N<u;N++)C[N]=P/(2*p+1),P+=R[(N+p+1)%u]-R[(N-p+u)%u]}let h=(S,C)=>{let R=(C/c%1+1)%1*u,P=R|0,N=R-P;return S[P%u]*(1-N)+S[(P+1)%u]*N},v=await Promise.all(t.tallas.slice(0,t.n).map(()=>Jf(i.id+"~",{aniso:o}))),g=ty(i.length),m=i.length,b=0,M=v.map((S,C)=>{let R=t.tallas[C],P=i.meat;C&&(b+=(R<.7?.42:m>13?1.12:.86)*m);let N=C?(C%2?1:-1)*(m>13?.2:.42)*m*(R<.7?1.25:.8+.4*sa()):0;return S.raiz.scale.setScalar(R),S.raiz.rotation.order="YZX",n.add(S.raiz),{an:S,k:R,i:C,gap:b,s:0,lado:N,ladoA:N,fase:sa(),mov:.8,rumbo:0,x:0,y:0,z:0,meta:null,libre:!1,dx:0,dz:0,prisa:1,alza:0,alzaM:0,masca:0,mascaM:0,atento:null,L:m*R,cad:g/Math.sqrt(R),come:0,comeM:0,ruge:-9,t0:sa()*9,deuda:0,dt:0,manada:null,d:i,vis:!0}}),w=ro(...M.map(S=>S.cad*S.an.paso*S.k))*.8,_={d:i,m:t,ind:M,vel:w,s:sa()*c,estado:"anda",t:0,dura:9+sa()*14,largo:c,region:t.region,alto:0,prisa:1,alParar:null};_.alto=v[0].malla.geometry.boundingBox?.max.z||(v[0].malla.geometry.computeBoundingBox(),v[0].malla.geometry.boundingBox.max.z);for(let S of M)S.manada=_,S.alto=_.alto*S.k,S.s=_.s-S.gap,S.rumbo=null;function y(S,C){let R=h(d,S.s),P=h(f,S.s),N=jo(1.2,S.L*.22),V=h(d,S.s+N),T=h(f,S.s+N),U=h(d,S.s-N),O=h(f,S.s-N),H=V-U,X=T-O,q=so(H,X)||1;H/=q,X/=q,S.ladoA+=(S.lado*(1+.25*ll(_.s*.05+S.i*2.1))-S.ladoA)*(C?1-ji(-C*.5):1),S.dx*=C?ji(-C*.9):0,S.dz*=C?ji(-C*.9):0,S.x=R-X*S.ladoA+S.dx,S.z=P+H*S.ladoA+S.dz;let Z=lo(-X,H);S.rumbo===null&&(S.rumbo=Z);let Q=ul(S.rumbo,Z),se=C?1-ji(-C*(1.1+S.mov*1.6)):1;S.rumbo+=Q*se;let ne=lo(-(T-P),V-R),Ae=lo(-(P-O),R-U);S.giro=co(ul(Ae,ne)*1.1,-.9,.9)*ro(1,S.mov*1.4),x(S,C)}function x(S,C){let R=jo(1,S.L*.24)*(i.legs===4?1:.5),P=$f(S.rumbo),N=-ll(S.rumbo),V=e.altura(S.x,S.z),T=e.altura(S.x+P*R,S.z+N*R),U=jo(V,-1.7),O=co(lo(jo(T,-1.7)-U,R),-.35,.35)*(i.legs===4?1:.35);S.y+=(U-.02-S.y)*(C?1-ji(-C*9):1),S.pen=Kf(S.pen||0,O,C?1-ji(-C*4):1);let H=S.an.raiz;H.position.set(S.x,S.y,S.z),H.rotation.set(0,S.rumbo,S.pen)}function A(S,C){let R=jo(1.2,S.L*.22),P=h(d,S.s),N=h(f,S.s),V=h(d,S.s+R)-h(d,S.s-R),T=h(f,S.s+R)-h(f,S.s-R),U=so(V,T)||1;return V/=U,T/=U,C.x=P-T*S.ladoA,C.z=N+V*S.ladoA,C.rumbo=lo(-T,V),C}let F={x:0,z:0,rumbo:0};function L(S,C){let R=S.meta||A(S,F),P=R.x-S.x,N=R.z-S.z,V=so(P,N),T=S.meta?R.cerca??S.L*.1+.25:S.L*.12+.5;if(!S.meta&&V<T*1.6&&cl(ul(S.rumbo,R.rumbo))<1.1)return S.libre=!1,S.dx=P*-1,S.dz=N*-1,y(S,C);let U=P/(V||1),O=N/(V||1),H=$f(S.rumbo),X=-ll(S.rumbo);if(r&&V>T)for(let ue of r(S.x+H*S.L*.45,S.z+X*S.L*.45)){let Se=S.x+H*S.L*.35-ue.x,xe=S.z+X*S.L*.35-ue.z,Ve=so(Se,xe),Ue=ue.r+S.L*.16+1.1;if(Ve<Ue&&Ve>.01){let We=(1-Ve/Ue)*1.7;U+=Se/Ve*We,O+=xe/Ve*We}}let q=V>T,Z=q?lo(-O,U):R.rumbo??S.rumbo,Q=ul(S.rumbo,Z),se=S.prisa,ne=q?co(V/(S.L*.4+.6),.42,1)*(cl(Q)>1.1?.55:1):cl(Q)>.16?.34:0;S.mov+=(ne-S.mov)*(1-ji(-C*2.2)),!ne&&S.mov<.05&&(S.mov=0);let Ae=(.2+.62*S.mov*se)*(S.L>13?.62:S.L<4?1.9:1.15);S.rumbo+=co(Q*2.4,-Ae,Ae)*C,S.giro=co(Q*.8,-.8,.8)*ro(1,S.mov*1.4);let Be=C*S.cad*se*(S.mov>.01?.4+.6*S.mov:0),te=q?Be*S.an.paso*ro(1.1,S.mov)*S.k:0;S.fase=(S.fase+Be)%1,S.x+=$f(S.rumbo)*te,S.z-=ll(S.rumbo)*te,x(S,C),S.meta&&!S.meta.ya&&!q&&cl(Q)<.2&&(S.meta.ya=!0,S.meta.alLlegar?.(S))}M.forEach(S=>y(S,0));function E(S,C,R,{noche:P=0,atento:N=null}={}){let V=M.some(T=>T.meta||T.libre);V||(_.t+=S),_.t>_.dura&&_.prisa<=1&&(_.t=0,_.estado==="anda"?(_.estado="quieta",_.dura=7+sa()*11,_.alParar?.(_)):(_.estado="anda",_.dura=14+sa()*20)),_.estado==="anda"&&!V&&(_.s+=w*_.prisa*S);for(let T of M){if(T.meta&&!T.libre&&(T.libre=!0),T.libre)L(T,S);else{let Be=_.s-T.gap-T.s,ue=T.ruge>0?0:_.estado==="anda"?co(.8+Be/(T.L*.6+1),0,1.2):Be>T.L*.22?.7:0;T.mov+=(ue-T.mov)*(1-ji(-S*1.5)),!ue&&T.mov<.05&&(T.mov=0);let Se=S*T.cad*_.prisa*(T.mov>.01?.4+.6*T.mov:0);T.fase=(T.fase+Se)%1,T.s+=Se*T.an.paso*ro(1.1,T.mov)*T.k,y(T,S)}T.libre?T.comeM=T.meta?.ya&&T.meta.come?T.meta.come:0:(T.t0-=S)<0&&(T.t0=3.5+sa()*6,T.comeM=T.mov<.05&&!i.meat&&sa()<.72||i.id==="spinosaurus"&&T.mov<.05&&sa()<.5?1:0),T.mov>.3&&(T.comeM=0),T.alza+=(T.alzaM-T.alza)*(1-ji(-S*1.4)),T.masca+=(T.mascaM-T.masca)*(1-ji(-S*3)),T.come+=(T.comeM-T.come)*(1-ji(-S*1.6)),T.ruge>-5&&(T.ruge-=S);let U=T.x-C.x,O=T.y-C.y,H=T.z-C.z,X=so(U,O,H);if(T.D=X,T.vis=R(T.x,T.y+T.alto*.5,T.z,T.L*.75+T.alto*.6),T.an.raiz.visible=T.vis,!T.vis){T.dt=0;continue}T.dt+=S;let q=X>T.L*16?.066:X>T.L*8?.033:0;if(T.dt<q)continue;let Z=2.3-T.ruge,Q=T.ruge>0?na.smoothstep(Z,.12,.55)*(1-na.smoothstep(Z,1.55,2.25)):0,se=T.atento,ne=se?{x:se.x,y:se.y+se.alto*.7,z:se.z}:N;if(T.alza>.05)T.an.mira({x:.12*ll(_.t*.7+T.i),y:.62*T.alza});else if(ne&&(se||so(ne.x-T.x,ne.z-T.z)<jo(14,T.L*2.4))&&T.come<.3){T.an.cabeza(Xo);let Be=ul(T.rumbo,lo(-(ne.z-Xo.z),ne.x-Xo.x));T.an.mira(cl(Be)<2?{x:co(Be,-1,1),y:co(lo(ne.y-Xo.y,so(ne.x-Xo.x,ne.z-Xo.z))*.8,-.35,.4)}:null)}else T.an.mira(null);T.an.mueve(ro(.05,T.dt),{fase:T.fase,mov:ro(1,T.mov),ruge:Q,come:T.come,giro:T.giro,masca:T.masca}),T.dt=0;let Ae=X<T.L*3+14;for(let Be of T.an.ojos)Be.o.visible!==Ae&&(Be.o.visible=Ae);T.an.capas(X<T.L*3+10?12:X<T.L*8+26?6:0),T.an.marfil.visible=X<T.L*9+20}}function D(S,C){let R=null;for(let P of M)if(P.vis&&(B0.set(P.x,P.y+P.alto*.5,P.z),!(S.distanceSqToPoint(B0)>(P.L*.75+P.alto+C(P.D))**2))){P.an.raiz.updateMatrixWorld(!0);for(let N of P.an.capsulas){B0.setFromMatrixPosition(N.a.matrixWorld),N.b?Qf.setFromMatrixPosition(N.b.matrixWorld):Qf.copy(N.punta).applyMatrix4(N.a.matrixWorld);let V=S.distanceSqToSegment(B0,Qf,ed,Xo),T=N.r*P.k*1.1+C(P.D);if(V<T*T){let U=ed.distanceTo(S.origin);(!R||U<R.t)&&(R={t:U,q:P,p:ed.clone()})}}}return R}return Object.assign(_,{actualiza:E,toca:D,lleva(S){_.s=S;for(let C of M)C.meta=null,C.libre=!1,C.atento=null,C.alzaM=C.mascaM=C.dx=C.dz=0,C.prisa=1,C.s=S-C.gap,C.rumbo=null,y(C,0)},async viste(S,C,R){if(!(S.fino===C||S.vistiendo)){S.vistiendo=!0;try{let P=await Jf(i.id+(C?"":"~"),{aniso:o});if(R&&await R(P),_.fuera){P.libera();return}P.raiz.scale.setScalar(S.k),P.raiz.rotation.order="YZX",P.est.t=S.an.est.t;for(let N=0;N<24;N++)P.mueve(1/30,{fase:S.fase,mov:ro(1,S.mov),come:S.come,giro:S.giro,masca:S.masca});P.raiz.position.copy(S.an.raiz.position),P.raiz.rotation.copy(S.an.raiz.rotation),P.raiz.visible=S.vis,n.add(P.raiz),S.an.raiz.removeFromParent(),S.an.libera(),S.an=P,S.fino=C}finally{S.vistiendo=!1}}},ruge(S=M[0]){if(S.ruge<=0)return S.ruge=2.3,S.comeM=0,!0},libera(){_.fuera=!0;for(let S of M)S.an.raiz.removeFromParent(),S.an.libera()}})}var H0={};Ud(H0,{SILUETA:()=>fo,foliolo:()=>jr,hoja:()=>Xi,lamina:()=>Rt,nervio:()=>uo,palmeada:()=>Xr,ramita:()=>ho,sueltaMoldes:()=>od});var ny=([n,e])=>{let t=n/(n+e),i=ge(t,n)*ge(1-t,e);return a=>a<=0||a>=1?0:ge(a,n)*ge(1-a,e)/i},ad=n=>1-(n-Mt(n));function Rt(n,e,t,{fino:i=1}={}){let a=e.largo*(1+(t()-.5)*(e.varia??.25)),o=e.ancho*a/2,r=ny(e.beta||[.9,1.2]),[s,l]=e.lobulos||[0,0],[c,u,d=0]=e.dientes||[0,0],f=Le(3,Xe((e.pasos??8+s*5)*i)),p=Xe((e.cara??(i<.6?2:4))*Le(1,rt(2.5,i))),h=(e.cae??.5)*(.7+.6*t()),v=e.pliegue??.18,g=(e.onda??rt(.03,e.ancho*.12))*a,m=t()*ye,b=t()*ye,M=e.copa||0,w=e.muesca||0,_=t(),y=e.clase??ce.hoja,x=e.col||["#4d7a2c","#6b9a3a"],A=e.trans??.8,F=(E,D)=>{let S=r(W(.004,.996,E));return e.vaina&&(S=Le(S,e.vaina*(1-E*1.5))),s&&(S*=1-l*ge(.5+.5*k(ye*(s*ge(E,.92)+(D<0?.12:0))),.8)*Gt(.03,.2,E)),c&&(S*=1-u*(1-ad(E*c))*(d?Gt(d,d+.12,E):1)),S},L=[[0,0,0]];for(let E=1;E<=f;E++){let D=h*((E-.5)/f)*_e*.5+(e.alza||0)*dt,[S,C]=L[E-1];L.push([S+k(D)*a/f,C-I(D)*a/f,D])}n.parche(p,f,(E,D)=>{let S=E*2-1,C=Xe(D*f),[R,P,N]=L[C],V=o*F(D,S),T=S*V,U=Xt(S),O=v*U*V+M*U*U*V+g*I(D*9+m+S*2)*U+g*.6*I(D*17+b)*U*S,H=w?w*a*Uo(-ge(S/.35,2))*Gt(.75,1,D):0;return[T,R-H+I(N)*O,P+k(N)*O]},{dat:[y,A,e.brillo??.45,_],col:e.pinta?(E,D)=>e.pinta(E*2-1,D,_):(E,D)=>Ze(x,Pe(D*.8+(_-.5)*.5+.12)),uv:(E,D)=>[E,D]})}var fo={arce:{nervios:["mano",42],contorno:[[0,1],[3,.87],[5.6,.79],[9.5,.75],[14.5,.77],[15.5,.64],[18.5,.46],[24,.53],[28,.63],[30,.71],[34.5,.73],[38.5,.84],[43,1],[46.5,.85],[50,.78],[55,.79],[57,.66],[60,.53],[64,.44],[73,.52],[82,.64],[88,.5],[100,.42],[116,.32],[134,.21],[152,.1],[168,.02]]},liquidambar:{nervios:["mano",62],dientes:[70,.03],contorno:[[0,1],[4,.87],[9,.73],[16,.59],[24,.48],[32,.42],[40,.49],[48,.64],[55,.8],[62,.95],[68,.79],[75,.61],[83,.47],[92,.38],[101,.41],[110,.5],[119,.6],[128,.43],[140,.31],[155,.23],[168,.13],[180,.02]]},ginkgo:{nervios:["abanico",.6],contorno:[[0,.56],[2.4,.8],[5,.95],[11,1],[18,.975],[25,1],[32,.965],[39,.975],[46,.94],[53,.91],[59,.85],[64,.74],[68,.52],[71,.3],[73,.02]]},girasol:{nervios:["mano",38],dientes:[30,.045],contorno:[[0,1],[5,.92],[12,.84],[22,.77],[35,.72],[50,.68],[68,.62],[88,.55],[108,.49],[128,.45],[146,.43],[158,.38],[167,.22],[175,.04]]},calabaza:{nervios:["mano",58],dientes:[40,.05],contorno:[[0,1],[9,.93],[18,.83],[27,.76],[34,.77],[44,.86],[56,.93],[67,.87],[78,.75],[86,.68],[95,.69],[106,.74],[118,.75],[131,.69],[145,.6],[157,.46],[167,.24],[175,.05]]},maracuya:{nervios:["mano",58],dientes:[70,.05],contorno:[[0,1],[7,.9],[15,.72],[22,.57],[29,.5],[36,.55],[44,.71],[52,.86],[58,.93],[64,.84],[73,.63],[84,.43],[98,.31],[116,.23],[138,.15],[158,.07],[172,.02]]},alcatraz:{nervios:["arco"],contorno:[[0,1],[4,.93],[10,.85],[18,.77],[28,.69],[40,.6],[55,.52],[72,.46],[92,.43],[112,.44],[130,.49],[144,.55],[154,.56],[162,.47],[169,.27],[175,.05]]}};function Xr(n,e,t,{fino:i=1}={}){let a=e.largo*(1+(t()-.5)*(e.varia??.2)),o=e.polar,r=t(),s=(o.abre??165)*dt,l=o.contorno&&(i<.6?o.contorno.filter((y,x,A)=>!(x%2)||x===A.length-1):o.contorno),c=l?l.length-1:0,u=l?2*c*Le(1,Xe(i*(o.dientes?5:3)/1.6)):Xe((o.pasos??60)*i),d=i<.6?2:i>=2?9:4,[f,p=0]=o.nervios||[],h=(o.lobulos||[]).map(([y,x,A])=>[y*dt,x,A*dt]),v=e.cae??.4,g=(e.onda??.03)*a,m=t()*ye,b=e.col||["#4d7a2c","#6b9a3a"],M=y=>{if(o.radio)return o.radio(y);let x=o.fondo??.28;for(let[A,F,L]of h){let E=Xt(y-A)/L;if(E<1){let D=F*(1-(o.agudo??.62)*ge(E,o.filo??.8));o.dientes&&(D*=1-o.dientes[1]*(1-ad(E*o.dientes[0]))),x=Le(x,D)}}return x},w=y=>{let x=y*2-1,A=Xt(x)*c,F=rt(c-1,Mt(A)),L=A-F,E=W(l[F][0],l[F+1][0],L),D=o.dientes?1-o.dientes[1]*(1-ad(E/180*o.dientes[0]))*Gt(2,9,E):1;return[Wp(x)*E*dt,W(l[F][1],l[F+1][1],L)*D]},_=y=>{if(!h.length)return y/s*.5+.5;let x=h[0];for(let A of h)Xt(y-A[0])/A[2]<Xt(y-x[0])/x[2]&&(x=A);return Pe((y-x[0])/x[2],-1,1)*.5+.5};n.parche(u,d,(y,x)=>{let[A,F]=l?w(y):[W(-s,s,y)],L=(l?F:M(A))*a,E=x*L,D=I(A)*E,S=k(A)*E,C=(o.copa||0)*x*x*L*.5-v*.35*a*ge(E/a,2)+g*I(A*7+m)*x*x;return[D,S,C]},{voltea:!0,dat:[f?ce[f]:e.clase??ce.hoja,e.trans??.85,e.brillo??.4,f==="mano"?p/90:f?p:r],col:e.pinta?(y,x)=>e.pinta(y*2-1,x,r):(y,x)=>Ze(b,Pe(x*.7+(r-.5)*.5+.15)),uv:f?(y,x)=>{let[A,F]=l?w(y):[W(-s,s,y)],L=x*(l?F:M(A));return[.5+.45*I(A)*L,.5+.45*k(A)*L]}:(y,x)=>[_(W(-s,s,y)),x]})}var G0=!1;function jr(n,e,t,i,a,o,r,s=ce.hoja,l=0){if(G0&&i>0){let p=ft([I(t),k(t),.1+l]),h=r,v=()=>h=(h*7.13+.37)%1;return s===ce.aguja?n.tubo([0,.3,.75,1].map(g=>[e[0]+p[0]*i*g,e[1]+p[1]*i*g,e[2]+(p[2]*g-.1*g*g)*i,a*[.5,1,.75,.05][Xe(g*3.2)>2?3:Xe(g*3)]]),5,{col:o,dat:[s,.4,.5,r]}):n.con(Re(e,p),()=>Rt(n,{largo:i,ancho:a*2.1/i,beta:[.6,.72],cae:.14,pliegue:.22,pasos:7,cara:4,varia:.04,col:[o,o.map(g=>g*1.25)],trans:.8,brillo:.35},v))}let c=[I(t),k(t)],u=[c[1],-c[0]],d=n.m.elements,f=n.n;for(let[p,h,v,g,m]of[[0,0,0,.5,0],[a,i*.45,l*i,1,.45],[-a,i*.45,l*i,0,.45],[0,i,l*i*.7,.5,1]]){let b=e[0]+u[0]*p+c[0]*h,M=e[1]+u[1]*p+c[1]*h,w=e[2]+v;n.pos.push(d[0]*b+d[4]*M+d[8]*w+d[12],d[1]*b+d[5]*M+d[9]*w+d[13],d[2]*b+d[6]*M+d[10]*w+d[14]);let _=[u[0]*(g-.5)*.7,u[1]*(g-.5)*.7,1],y=d[0]*_[0]+d[4]*_[1]+d[8]*_[2],x=d[1]*_[0]+d[5]*_[1]+d[9]*_[2],A=d[2]*_[0]+d[6]*_[1]+d[10]*_[2],F=1/(Vt(y,x,A)||1);n.nor.push(y*F,x*F,A*F),n.uv.push(g,m),n.col.push(...o),n.dat.push(s,.8,.35,r),n.ver.push(n.verticilo)}n.idx.push(f,f+1,f+2,f+1,f+3,f+2)}var uo=(n,e,t,i,a={})=>n.tubo([[0,0,0,t],[0,e*.5,a.arco||0,t*.7],[0,e,(a.arco||0)*.6,t*.25]],a.lados||5,{col:i,dat:[ce.tallo,.2,.3,.5]});function Xi(n,e,t,i={}){G0=(i.fino??1)>=2,iy(n,e,t,i),G0=!1}var Gm=(n,e,t,i,a)=>G0&&n.tubo([[...e,i],[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2+(t[2]?-t[2]*.25:0),i*.75],[...t,i*.3]],5,{col:a,dat:[ce.tallo,.2,.3,.5]});function iy(n,e,t,i={}){let a=e.nervio||"#7d9050",o=(e.peciolo??.12)*e.largo,r=(e.tallito||0)*e.largo;o>0&&!e.sinPeciolo&&uo(n,(o+r)*1.04,e.largo*(e.grueso??.012),a,{lados:4}),n.con(Re([0,o,0]),()=>{switch(e.tipo){case"propia":return e.dibuja(n,e,t,i);case"palmeada":return Xr(n,e,t,i);case"pinnada":{let s=e.foliolos,l=e.largo,c={...e,tipo:"simple",...e.folio||{},varia:.15};uo(n,l*.98,l*.009,a);for(let u=0;u<s;u++)for(let d of[-1,1]){let f=(u+.9+(d>0&&e.alterna||0))/(s+.6),p=(e.silueta?e.silueta(f):.75+.25*I(f*_e))*(e.folio?.largo??.3)*l;n.con(Re([0,f*l,0],[d*I((e.abre??62)*dt),k((e.abre??62)*dt),.05+.1*t()],0,1),()=>Rt(n,{...c,largo:p},t,i))}e.par||n.con(Re([0,l*.97,0]),()=>Rt(n,{...c,largo:(e.folio?.largo??.3)*l*1.05},t,i));return}case"bipinnada":{let s=e.foliolos,l=e.folio?.n??18,c=e.largo,u=e.col||["#4d7a2c","#6b9a3a"];uo(n,c,c*.008,a);for(let d=0;d<s;d++)for(let f of[-1,1]){let p=(d+.7)/(s+.2),h=c*(e.folio?.largo??.3)*(.62+.38*I(ge(p,.8)*_e)),v=f*W(78,28,p)*dt,g=t();Gm(n,[0,p*c,0],[I(v)*h,p*c+k(v)*h,-.1*h],c*.0042,a);for(let m=0;m<l;m++)for(let b of[-1,1]){let M=(m+.5)/l,w=[I(v)*h*M,p*c+k(v)*h*M,-.1*h*M*M];jr(n,w,v+b*62*dt,h*(e.folio?.talla??.13)*(1-.45*M*M),h*.024,Ze(u,Pe(.2+g*.5+M*.3)),g)}}return}case"digitada":{let s=e.foliolos,l={...e,...e.folio||{},tipo:"simple",varia:.1};for(let c=0;c<s;c++){let u=W(-1,1,s>1?c/(s-1):.5)*(e.abre??125)*dt;n.con(Re([0,u?0:r,0],[I(u),k(u),.1],0,1),()=>Rt(n,{...l,largo:e.largo*W(1,.62,Xt(u)/(130*dt))},t,i))}return}case"fronda":{let s=e.pinnas,l=e.largo,c=e.folio?.n??14,u=e.col||["#41702a","#76a13d"],d=e.silueta||(f=>ge(I(_e*ge(Pe(f*.93+.07),.62)),.75));uo(n,l,l*.008,a,{arco:0});for(let f=0;f<s;f++)for(let p of[-1,1]){let h=(f+.4+(p>0?.25:0))/(s+.4),v=l*e.ancho*.5*d(h),g=p*W(e.abre??84,40,ge(h,2.5))*dt,m=t();if(!c){jr(n,[0,h*l,0],g,v,l/s*(e.folio?.ancho??.42),Ze(u,Pe(.15+m*.6+h*.2)),m,ce.hoja,.05);continue}Gm(n,[0,h*l,0],[I(g)*v,h*l+k(g)*v,0],l*.0036,a);for(let b=0;b<c;b++)for(let M of[-1,1]){let w=(b+.35)/c,_=[I(g)*v*w,h*l+k(g)*v*w,.03*v*I(w*3)];jr(n,_,g+M*W(72,48,w)*dt,(l/s*.62+v*.02)*ge(1-w,.55),v/c*.46,Ze(u,Pe(.12+m*.5+w*.35)),m)}}return}case"agujas":{let s=e.n,l=e.col||["#2f5a2c","#5f8a3f"],c=e.largo*(e.grueso??.012);if(e.filas){uo(n,e.largo,e.largo*.009,a);for(let u=0;u<s;u++)for(let d of[-1,1]){let f=(u+.5)/s,p=e.largo*e.ancho*.5*ge(I(_e*Pe(f*.9+.06)),.45)*(.9+.2*t());jr(n,[0,f*e.largo,0],d*(e.abre??64)*dt,p,c,Ze(l,Pe(.2+t()*.6)),t(),ce.aguja,t()*.15)}}else for(let u=0;u<s;u++){let d=(t()-.5)*2*(e.abre??70)*dt,f=e.largo*(.8+.3*t());jr(n,[0,0,0],d,f*W(1,.85,Xt(d)),c,Ze(l,Pe(t())),t(),ce.aguja,(t()-.3)*.5)}return}default:return Rt(n,e,t,i)}})}var V0=new WeakMap,od=n=>V0.delete(n);function ho(n,e,t,{desnuda:i=!1,extra:a,moldes:o=0,fino:r=e.ramita.fino??((e.ramita.hojas??12)>60?.5:.7)}={}){let s=e.ramita,l=s.hojas??12,c=s.madera||"#6a5a41",u=s.zig??.03,d=s.eje??.86,f=[],p=(t()-.5)*(s.arco??.12);for(let M=0;M<=6;M++){let w=M/6;f.push([p*I(w*_e*.5)+u*(M%2?1:-1)*w,w*d,0,W(s.grueso??.011,.003,w)])}let h=M=>{let w=Pe(M)*6,_=rt(5,Mt(w)),y=w-_;return[0,1,2].map(x=>W(f[_][x],f[_+1][x],y))};s.sinEje||n.tubo(f,5,{col:(M,w)=>dn(c,e.hoja.nervio||"#7d9050",w*.6),dat:[ce.tallo,0,.25,.5]});let v=s.laterales??4,g=[[h,d,0]];for(let M=0;M<v;M++){let w=W(.12,.72,(M+t()*.5)/v),_=M%2?1:-1,y=_*W(58,38,w)*dt,x=W(.42,.2,w)*(s.lateral??1)*(.85+.3*t()),A=h(w),F=[0,.33,.66,1].map(E=>[A[0]+I(y*(1-E*.3))*x*E,A[1]+k(y*(1-E*.3))*x*E,(t()-.5)*.05*E,W(.006,.0022,E)]);n.tubo(F,4,{col:c,dat:[ce.tallo,0,.25,.5]});let L=E=>{let D=Pe(E)*3,S=rt(2,Mt(D));return[0,1,2].map(C=>W(F[S][C],F[S+1][C],D-S))};g.push([L,x,y]);for(let E=0;E<(s.sub??2);E++){let D=W(.3,.8,(E+t()*.6)/(s.sub??2)),S=y+(E%2?1:-1)*W(30,48,t())*dt,C=x*W(.5,.34,D)*(.8+.4*t()),R=L(D),P=(t()-.4)*.12,N=[R[0]+I(S)*C,R[1]+k(S)*C,R[2]+P];n.tubo([[...R,.0032],[...N,.0014]],3,{col:c,dat:[ce.tallo,0,.25,.5]}),g.push([V=>[0,1,2].map(T=>W(R[T],N[T],V)),C,S])}}if(a&&a(n,g,t),i)return n;let m=g.reduce((M,w)=>M+w[1],0),b=null;o&&(V0.has(e)||V0.set(e,{}),b=V0.get(e)[r]??=Array.from({length:o},()=>{let M=new Kn;return Xi(M,e.hoja,t,{fino:r}),M}));for(let[M,w,_]of g){let y=Le(2,Xe(l*w/m));for(let x=0;x<y;x++){let A=s.punta?W(s.punta,1,(x+.5)/y):(x+.6)/(y+.1),F=M(A),L=s.filo==="opuesta"?[-1,1]:[x%2?1:-1];for(let E of L){let D=x===y-1&&s.filo!=="opuesta",S=_+(D?0:E*W(s.angulo??62,30,A*A)*dt)+(t()-.5)*.45,C=(s.talla??.3)*W(1,.72,A)*(.85+.3*t()),R=Re([F[0],F[1],F[2]+(t()-.3)*.03],[I(S),k(S),(t()-.25)*(s.fondo??.7)],(t()-.5)*(s.tuerce??.9),C/e.hoja.largo);b?n.pega(b[Mt(t()*b.length)],R):n.con(R,()=>Xi(n,e.hoja,t,{fino:r}))}}}return n}var La={abedul:[.57,.6,.72,.07],aguacate:[.64,.62,.82,.07],ahuehuete:[.64,.68,.87,.54],aile:[.65,.7,.77,.31],amaranto:[.75,.75,.86,.6],araucaria:[.61,.67,.81,.17],araucarioxilon:[.63,.69,.85,.13],"arbol-del-viajero":[.96,1.04,1.31,.53],arborescente:[.49,.5,.4,.4],arbustoseco:[.62,.63,.72,.07],arce:[.72,.7,.94,.26],baiera:[.68,.75,.88,.07],bambu:[.62,.62,.77,.16],baobab:[.69,.78,.78,.15],braquifilum:[.59,.65,.78,.07],bugambilia:[.6,.6,.75,.07],cacao:[.47,.49,.63,.07],cafe:[.69,.62,.8,.6],calabaza:[.99,.97,1.07,.6],camelia:[.74,.65,.83,.26],cana:[.51,.51,.69,.58],cazahuate:[.64,.66,.75,.16],"cedro-blanco":[.66,.7,.86,.13],"cedro-del-libano":[.84,.86,1.01,.14],ceiba:[.59,.61,.77,.28],cerezo:[.65,.64,.82,.07],chicozapote:[.79,.85,.99,.07],cicada:[.27,.3,.4,.41],cicadeoidea:[.31,.34,.4,.6],cirio:[.61,.7,.71,.31],cladophlebis:[.51,.5,.4,.58],colorin:[.64,.62,.82,.07],conifera:[.71,.72,.9,.11],coniopteris:[.53,.51,.4,.54],czekanowskia:[.68,.7,.84,.07],dicroidium:[.82,.82,1.03,.07],drago:[.59,.52,.64,.6],driofilum:[.72,.71,.92,.07],efedra:[.89,.85,.97,.6],eloxochitl:[.68,.71,.88,.26],encino:[.62,.63,.78,.14],"eucalipto-arcoiris":[.68,.7,.87,.07],framboyan:[.71,.73,.88,.07],fresno:[.68,.72,.89,.1],ginkgo:[.68,.69,.92,.17],girasol:[.66,.67,.82,.6],helechito:[.5,.48,.4,.51],helecho:[.48,.48,.4,.41],hibisco:[.59,.53,.71,.23],"higuera-de-bengala":[.78,.74,1.04,.36],hortensia:[.78,.7,.86,.6],hule:[.81,.73,.97,.38],jacaranda:[.8,.81,.96,.14],lavanda:[.99,.99,1.01,.6],lepidopteris:[.49,.49,.4,.51],liquidambar:[.67,.7,.89,.29],lobelia:[.93,.94,1.03,.6],madrono:[.61,.7,.85,.28],magnolia:[.72,.69,.94,.07],maguey:[1.64,1.49,1.75,.6],maiz:[.41,.41,.4,.6],mangle:[.64,.62,.8,.07],mango:[.67,.67,.85,.41],manzano:[.65,.65,.81,.07],metasequoia:[.58,.6,.78,.28],mezquite:[.69,.71,.86,.07],mirasol:[.84,.83,.93,.46],monstera:[.74,.7,.95,.59],naranjo:[.61,.59,.75,.07],neocalamites:[.52,.55,.65,.15],nilsonia:[.53,.51,.4,.6],nochebuena:[.65,.61,.76,.37],nopal:[.7,.78,.81,.6],ocotillo:[.54,.61,.58,.25],olivo:[.69,.73,.85,.07],oyamel:[.73,.73,.92,.54],palma:[.49,.48,.4,.46],"palma-china":[.23,.25,.4,.4],"palo-mulato":[.77,.76,.95,.32],papaya:[1.89,2.3,2.2,.29],pasiflora:[.56,.56,.69,.5],pelourdea:[.59,.56,.4,.6],pina:[.35,.33,.4,.6],pino:[.53,.61,.75,.07],platano:[.52,.55,.4,.6],platanoide:[.63,.64,.85,.11],plumeria:[.65,.68,.74,.41],pterophyllum:[.35,.37,.4,.6],rosa:[.65,.61,.75,.13],sabalites:[.39,.39,.4,.53],sabila:[1.48,1.36,1.69,.6],sagenopteris:[.63,.63,.82,.07],saguaro:[1.49,1.37,1.55,.55],sanmiguelia:[.51,.49,.4,.6],sauce:[.61,.61,.72,.11],secuoya:[.66,.67,.89,.5],tejocote:[.68,.7,.84,.13],tempskya:[.58,.65,.7,.07],tepozan:[.69,.72,.83,.12],tigridia:[1.08,1.09,1.15,.6],titan:[.65,.71,.82,.6],tule:[.82,.82,.95,.6],tulipan:[.87,.9,.93,.6],vainilla:[.76,.75,.9,.26],velvichia:[.86,.84,.92,.45],vid:[.81,.74,.97,.6],viejito:[.47,.46,.42,.6],weichselia:[.43,.44,.4,.45],wielandiella:[.51,.54,.4,.54],williamsonia:[.4,.4,.4,.6]};var po={encino:{alto:14,semilla:3,tronco:{radio:.42,punta:.012,curva:.05,raiz:{sube:1,fuera:.5,lobulos:5}},corteza:{tipo:"fisurada",col:["#3b342c","#8d8273","#a59c8b"],celdas:11,talla:1.2,liquen:.6},copa:{perfil:"domo",radio:7.2,base:.24,lobulos:20,lobulo:.9,puntos:1700,finura:44,horqueta:{n:4,desde:.75,abre:48}},hoja:{tipo:"simple",largo:.11,ancho:.62,beta:[.92,.46],dientes:[11,.13,.42],pasos:22,cae:.3,pliegue:-.12,onda:.035,col:["#33481f","#61763a"],brillo:.5,trans:.7,nervio:"#7f8f4a"},ramita:{hojas:105,talla:.135,laterales:8,madera:"#5d5143"},follaje:{carta:1.3,cada:.4,madera:.1,max:2300},caduca:!0,otono:["#b0702a","#8a4a20"]},ceiba:{alto:32,semilla:5,tronco:{radio:1.15,punta:.02,curva:.02,raiz:{sube:1.9,fuera:1.5,lobulos:6,filo:3}},corteza:{tipo:"lisa",col:["#5e5a4e","#8f8c7e","#a7a595"],talla:2.2,liquen:.35},copa:{perfil:"parasol",radio:15,base:.56,lobulos:16,chato:.5,puntos:1500,finura:34,horqueta:{n:5,desde:.86,abre:62}},hoja:{tipo:"digitada",largo:.2,ancho:.27,foliolos:7,beta:[1,1.15],peciolo:.9,col:["#33611f","#6b9a37"],brillo:.45,trans:.85},ramita:{hojas:60,talla:.143,laterales:7,madera:"#7a7666",punta:.3},follaje:{carta:2,cada:.6,madera:.24,max:2300},caduca:!0,otono:["#b99a35","#8f7a2a"]},pino:{alto:26,semilla:7,tronco:{radio:.42,conicidad:.8,curva:.03,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"placas",col:["#2c2019","#8a5c3e","#a77c58"],celdas:6,razon:.55,talla:1.3},eje:{ramas:88,verticilo:5,base:.3,junta:.95,angulo:[88,34],largo:n=>.2*Math.pow(1-n,.62)*Math.min(1,.55+n*3),cae:.18,alza:.55,ramillas:9,ancho:.34,abre:48,falta:.25,desnuda:.38,fofo:.5},hoja:{tipo:"agujas",largo:.24,n:26,abre:74,grueso:.011,col:["#2c5228","#6d9446"],peciolo:0},ramita:{hojas:22,talla:.3,laterales:6,sub:1,madera:"#6d4c33",punta:.45,angulo:46},follaje:{carta:1.35,cada:.62,max:1900,sombra:.36,pasa:[1.1,1.15,.5]}},ahuehuete:{alto:24,semilla:9,tronco:{radio:1.5,punta:.012,curva:.03,acanala:.5,raiz:{sube:1.3,fuera:.62,lobulos:9,filo:1.4}},corteza:{tipo:"fibrosa",col:["#33241b","#7a5b45","#978472"],celdas:9,talla:1.5,liquen:.4},copa:{perfil:"domo",radio:11,base:.2,lobulos:18,chato:.8,puntos:1900,finura:46,horqueta:{n:6,desde:.72,abre:42},sube:.2},hoja:{tipo:"agujas",filas:!0,largo:.12,ancho:.34,n:26,abre:62,grueso:.028,col:["#3a6326","#7ba043"],peciolo:0},ramita:{hojas:130,talla:.17,laterales:10,sub:3,madera:"#6b4c36",angulo:42},follaje:{carta:1.36,cada:.27,madera:.1,max:5200,cuelga:.6,sube:-.5},caduca:!0,otono:["#a8652b","#7f4420"]},jacaranda:{alto:12,semilla:12,tronco:{radio:.27,punta:.012,curva:.12,raiz:{sube:.8,fuera:.4,lobulos:5}},corteza:{tipo:"fisurada",col:["#4a4137","#9a8d7b","#b0a794"],celdas:13,talla:.9,liquen:.3},copa:{perfil:"domo",radio:6,base:.34,lobulos:12,chato:.6,puntos:1100,finura:40,horqueta:{n:3,desde:.72,abre:46}},hoja:{tipo:"bipinnada",largo:.38,foliolos:9,folio:{n:11,largo:.3,talla:.15},col:["#3d6b25","#79a843"],peciolo:.06},ramita:{hojas:13,talla:.46,laterales:4,sub:0,madera:"#6f6555",angulo:58,fondo:.5},follaje:{carta:1.25,cada:.45,madera:.07,max:1900},caduca:!0,otono:["#c7a53a","#a8862c"]},palma:{alto:13,semilla:14,tronco:{alto:9.5,radio:.19,punta:.72,curva:.16,raiz:{sube:1.1,fuera:.55,lobulos:1}},corteza:{tipo:"anillos",col:["#4f4639","#8b7f6c","#a0957f"],celdas:6,talla:.75},roseta:{hojas:30,angulo:[4,122],largo:4.8,ancho:.34,arco:1.1,pliegue:.5,corona:.05,vence:.9,angosta:.5,secas:.1},hoja:{tipo:"pinnada",largo:1,foliolos:44,folio:{largo:.2,ancho:.075,beta:[.5,.75],cara:2,pasos:4,pliegue:.3},abre:58,silueta:n=>Math.pow(Math.sin(Math.PI*Math.pow(n*.94+.05,.75)),.55),clase:ce.paralela,col:["#46702a","#93b04a"],nervio:"#a8a45c",trans:.8,brillo:.6}},helecho:{alto:6,semilla:16,tronco:{alto:4,radio:.13,punta:.9,curva:.08,raiz:{sube:1.4,fuera:.9,lobulos:1}},corteza:{tipo:"bases",col:["#2a2018","#6d5641","#7d6a50"],celdas:5,razon:.8,talla:.5},roseta:{hojas:24,angulo:[14,100],largo:2.9,ancho:.42,arco:1,pliegue:.12,corona:.1,vence:.3,angosta:.62,secas:.12},hoja:{tipo:"fronda",largo:1,ancho:.42,pinnas:26,folio:{n:15},col:["#35642a","#7fae42"],nervio:"#5d5a2c"}},secuoya:{alto:62,semilla:18,tronco:{radio:2.6,conicidad:.72,curva:.01,acanala:.25,raiz:{sube:1.2,fuera:.45,lobulos:8,filo:1.3}},corteza:{tipo:"fibrosa",col:["#33170f","#9c5533","#b67a52"],celdas:7,talla:3},eje:{ramas:130,base:.36,junta:1,angulo:[98,40],largo:n=>.125*Math.pow(1-n,.42)*Math.min(1,.5+n*3),cae:.3,alza:.7,ramillas:12,ancho:.45,abre:50,falta:.15,desnuda:.35,fofo:.8,robusta:.028},hoja:{tipo:"agujas",filas:!0,largo:.1,ancho:.24,n:30,abre:40,grueso:.05,col:["#2f5a34","#6a8f4c"],peciolo:0},ramita:{hojas:130,talla:.17,laterales:9,sub:3,madera:"#7b4a32",angulo:40},follaje:{carta:2.7,cada:1.25,max:1900,sombra:.34}},sauce:{alto:13,semilla:20,tronco:{radio:.45,punta:.012,curva:.12,raiz:{sube:.9,fuera:.45,lobulos:5}},corteza:{tipo:"fisurada",col:["#3f3629","#8c7d64","#a2957c"],celdas:9,talla:1.1,liquen:.4},copa:{perfil:"domo",radio:6.4,base:.34,lobulos:12,puntos:1e3,finura:38,horqueta:{n:4,desde:.75,abre:42}},hoja:{tipo:"simple",largo:.13,ancho:.13,beta:[.9,1.2],cae:.7,col:["#5a7d34","#9dba5b"],brillo:.35,trans:.85},ramita:{hojas:90,talla:.12,laterales:7,lateral:1.25,sub:1,madera:"#a3924e",angulo:34,eje:.95},follaje:{carta:2.6,proporcion:.55,cada:.36,madera:.08,max:1900,sube:-2.6,afuera:.5,revuelto:.35,cuelga:.2,mete:.02},caduca:!0,otono:["#d6bd3f","#b89a34"]},araucaria:{alto:30,semilla:22,tronco:{radio:.6,conicidad:.42,curva:.01,raiz:{sube:.9,fuera:.4,lobulos:6}},corteza:{tipo:"placas",col:["#2b2622","#7b6f62","#90877a"],celdas:7,razon:.8,talla:1.4,liquen:.5},eje:{ramas:66,verticilo:6,base:.5,junta:.9,angulo:[100,30],largo:n=>.25*Math.pow(1-n,.38),cae:.35,alza:1.1,ramillas:9,ancho:.26,abre:42,desnuda:.42,fofo:.7},hoja:{tipo:"agujas",filas:!0,largo:.1,ancho:.42,n:18,abre:48,grueso:.12,col:["#24482a","#517a3a"],peciolo:0},ramita:{hojas:60,talla:.26,laterales:7,madera:"#4c5a34",angulo:40,grueso:.02},follaje:{carta:1.7,cada:.6,max:1700,sombra:.36,pasa:[1.05,1.1,.5]}},helechito:{alto:.7,semilla:31,rigidez:.05,roseta:{hojas:15,angulo:[16,84],largo:.85,ancho:.4,arco:.75,pliegue:.12,vence:.3,angosta:.6,pasos:[5,3,2]},hoja:{tipo:"fronda",largo:1,ancho:.4,pinnas:22,folio:{n:11},col:["#37622a","#86ad48"],nervio:"#6d6a34"}},cola:{alto:1.3,semilla:33,rigidez:.05,mata:{n:11,radio:.55,alto:1.3,ancho:.26,abre:8,dibujos:2,cruce:2,dibuja(n,e,t){let a=["#3f6a35","#7fa351"];n.tubo([0,.25,.5,.75,1].map(o=>[.012*I(o*4+t),o*.98,0,W(.013,.003,o)]),6,{col:(o,r)=>Ze(["#6f8a45","#8fae5b"],r),dat:[ce.tallo,.2,.4,.5]});for(let o=1;o<13;o++){let r=ge(o/13,.9)*.95,s=.125*ge(I(_e*rt(1,o/13+.12)),.6)*(t?.8:1);n.torno(6,3,l=>[.0135*(1-r*.7)*(1+.35*I(l*_e)),r-.006+l*.016],{col:"#4d4a2c",dat:[ce.tallo,0,.3,.5]});for(let l=0;l<13;l++){let c=l/13*ye+o,u=s*(.8+.4*e());n.tubo([[0,r,0,.0028],[k(c)*u*.6,r+u*.3,I(c)*u*.6,.0022],[k(c)*u,r+u*.75,I(c)*u,8e-4]],3,{col:Ze(a,e()),dat:[ce.aguja,.5,.35,e()]})}}}},hoja:{}},hierba:{alto:.42,semilla:35,rigidez:.12,mata:{n:9,radio:.3,alto:.42,ancho:.7,abre:26,dibujos:2,cruce:1,sombra:.35,dibuja(n,e){for(let t=0;t<34;t++){let i=(e()-.5)*.36,a=(e()-.5)*1.1;n.con(Re([i,0,(e()-.5)*.1],[I(a)*.6,1,(e()-.5)*.4],(e()-.5)*2),()=>Rt(n,{largo:W(.45,.95,e()),ancho:.03,beta:[.25,.8],cae:.55,col:["#3f5a22","#8ba04a"],clase:ce.paralela,trans:.8,pasos:5,cara:1,varia:0},e))}}},hoja:{}}};for(let n in La)po[n]&&(po[n].lejos=La[n]);var cd={};Ud(cd,{ESPECIAL:()=>jm,FLORES:()=>qm,carta:()=>j0,dibujaFlor:()=>q0});var Hm=new j,rd=new j,sd=new j;function ld(n,e,t=0,i=0,a=1,o=0){let r=k(n),s=I(n),l=k(e),c=I(e);rd.set(r*c,l,s*c),sd.set(-r*l,c,-s*l),Hm.crossVectors(rd,sd);let u=new ct().makeBasis(Hm,rd,sd);return o&&u.multiply(new ct().makeRotationY(o)),u.scale(new j(a,a,a)).setPosition(r*t,i,s*t)}var it=({base:n,punta:e,garganta:t,veta:i,pecas:a,orilla:o})=>{let[r,s]=[n,e||n].map(Nn),l=t&&Nn(t),c=o&&Nn(o),u=a&&Nn(a);return(d,f,p)=>{let h=W0(r,s,Gt(.05,.95,f));return l&&(h=W0(l,h,Gt(.06,.38,f+.1*Math.abs(d)))),c&&(h=W0(h,c,Gt(.72,1,Le(Math.abs(d),f*.98)))),i&&(h=h.map(v=>v*(1-i*ge(.5+.5*k(d*22),3)*(1-f)))),u&&Math.sin(d*31+p*9)*Math.sin(f*37+p*5)>.72&&f<.7&&(h=W0(h,u,.8)),h.map(v=>v*(.93+.14*p))}},W0=(n,e,t)=>[0,1,2].map(i=>W(n[i],e[i],t));function Wm(n,e,t,{abre:i=1,fino:a=1,sinPie:o=!1}={}){let r=(u,d)=>{let f=n.verticilo;n.verticilo=u,d(),n.verticilo=f},s=a<=.32,l=e.pie;if(l&&!o&&r(0,()=>n.tubo([[0,-l.largo,0,l.grueso??.02],[0,-l.largo*.3,0,(l.grueso??.02)*.9],[0,0,0,(l.grueso??.02)*1.5]],7,{col:l.col||"#6f8a45",dat:[ce.tallo,.2,.35,.5]})),e.receptaculo){let u=e.receptaculo;r(u.v??0,()=>n.torno(14,6,d=>[u.r*I(_e*W(.08,.94,d))*(1+(u.panza||0)*(1-d)),(u.y??-.02)+u.alto*d],{col:u.col||"#7d9a4e",dat:[ce.tallo,.2,.35,.5]}))}let c=(u,d,f)=>{a<=.6&&u.espiral&&u.n>24&&(u={...u,n:Math.round(u.n*.5),ancho:u.ancho*1.28});let p=u.n*(u.vueltas??1);r(d,()=>{for(let h=0;h<p;h++){let v=p>1?h/(p-1):1,g=Math.floor(h/u.n),m=u.espiral?h*et:h/u.n*ye+g*_e/u.n+(u.giro||0)*dt+(t()-.5)*(u.suelto??.06),b=Array.isArray(u.abre)?W(u.abre[0],u.abre[1],u.espiral?v:(u.vueltas??1)>1?g/(u.vueltas-1):1):u.abre,M=W(u.cierra??4,b,i)*dt+(t()-.5)*.08,w=Array.isArray(u.talla)?W(u.talla[0],u.talla[1],u.espiral?v:(u.vueltas??1)>1?g/(u.vueltas-1):1):u.talla??1,_=Array.isArray(u.radio)?W(u.radio[0],u.radio[1],v):u.radio??.02,y=(u.sube??0)+(u.escalon??0)*(1-v),x=u.colores?u.colores[h%u.colores.length]:null;n.con(ld(m,M,_,y,w,(u.tuerce??0)*dt+(t()-.5)*(u.baila??.12)),()=>(u.forma||Rt)(n,{clase:u.clase??ce.petalo,trans:u.trans??.75,brillo:u.brillo??.25,varia:u.varia??.06,pliegue:.05,...u,...s?{cara:rt(2,u.cara??2),pasos:rt(8,u.pasos??8)}:0,cae:W(u.caeCerrada??-.35,u.cae??.3,i),pinta:x?it(x):u.pinta,abre:void 0,radio:void 0,talla:void 0},t,{fino:a}))}})};if(e.sepalos&&c({clase:ce.hoja,trans:.4,brillo:.3,cara:3,pasos:5,...e.sepalos},1),e.tubo){let u=e.tubo;r(2,()=>n.torno(u.lados??20,u.pasos??9,d=>[W(u.radio,u.boca,ge(d,u.curva??2))*W(.75,1,i)*(u.panza?ge(I(_e*W(.05,u.panza,d)),.6):1),u.largo*d],{col:u.pinta?(d,f)=>u.pinta(d*2-1,f,.5):u.col,dat:[ce.petalo,.75,.25,.5]}))}for(let u of[].concat(e.petalos||[]))c(u,2);if(e.disco){let u=e.disco,d=Math.round(u.n*(s?.24:a<.6?.45:1));r(u.v??3,()=>{n.torno(24,5,f=>[u.radio*I(f*_e*.5)*1,(u.sube??0)+u.alto*k(f*_e*.5)-.012],{col:u.fondo||u.col[0],dat:[ce.tallo,0,.2,.5],voltea:!0});for(let f=0;f<d;f++){let p=Et((f+.5)/d),h=f*et,v=(u.sube??0)+u.alto*Et(Le(0,1-p*p)),g=Ze(u.col,Pe(p+(t()-.5)*.12)),m=(u.talla??.03)*W(.75,1.1,p),b=[k(h)*p*u.radio,v,I(h)*p*u.radio],M=[b[0]*.4,m*1.6,b[2]*.4];n.tubo([[...b,m*.42],[b[0]+M[0]*.5,b[1]+M[1]*.6,b[2]+M[2]*.5,m*.5],[b[0]+M[0]*.8,b[1]+M[1],b[2]+M[2]*.8,m*.12]],s?3:a<.6?4:5,{col:g,dat:[ce.polen,.2,.2,t()]})}})}if(e.columna&&r(3,()=>n.torno(16,8,u=>[W(e.columna.r,e.columna.boca,u*u),e.columna.alto*u],{col:e.columna.col,dat:[ce.petalo,.5,.3,.5]})),e.estambres){let u={...e.estambres,n:Math.ceil(e.estambres.n*(s?.16:a<=.6?.34:a<.85?.62:1))},d=u.antera||{};r(3,()=>{for(let f=0;f<u.n;f++){let p=u.n>1?f/(u.n-1):.5,h=u.espiral?f*et:f/u.n*ye+(u.giro||0)*dt,v=W(3,Array.isArray(u.abre)?W(u.abre[0],u.abre[1],t()):u.abre??25,W(.35,1,i))*dt,g=u.largo*W(.85,1.1,t()),m=u.espiral?(u.radio??.03)*Et(p):u.radio??.02,b=(u.sube??0)+(u.escalon??0)*(1-p),M=u.curva??.15,w=F=>[k(h)*(m+I(v)*g*F+M*g*F*F),b+k(v)*g*F-M*g*.4*F*F,I(h)*(m+I(v)*g*F+M*g*F*F)];n.tubo((s?[0,1]:[0,.5,1]).map(F=>[...w(F),(u.grueso??.007)*(s?1.5:1)*W(1,.7,F)]),s?3:4,{col:u.col||"#f3ecc9",dat:[ce.petalo,.5,.2,.5]});let _=w(1),y=d.largo??.05,x=d.grueso??.013,A=d.cruza?[-I(h),.15,k(h)]:ft([k(h)*I(v),k(v),I(h)*I(v)]);n.tubo((s?[-.6,0,.6]:[-.5,-.3,.3,.5]).map((F,L)=>[_[0]+A[0]*y*F,_[1]+A[1]*y*F,_[2]+A[2]*y*F,x*(s?L%2?1.9:.3:L%3?1:.35)]),s?3:5,{col:d.col||"#e3b23a",dat:[ce.polen,.1,.2,t()]})}})}if(e.pistilo){let u=e.pistilo;r(4,()=>{if(u.cono){let v=Math.ceil(u.cono.n*(a<=.6?.4:1));for(let g=0;g<v;g++){let m=g/v,b=g*et,M=(u.sube??0)+u.cono.alto*m,w=u.cono.r*I(_e*W(.5,.97,m)),_=[k(b)*w,M,I(b)*w],y=[k(b)*.8,.8,I(b)*.8],x=u.cono.talla*(a<=.6?1.5:1);n.tubo([[..._,x*.5],[_[0]+y[0]*x*.8,_[1]+y[1]*x*.6,_[2]+y[2]*x*.8,x*.42],[_[0]+y[0]*x*1.5,_[1]+y[1]*x*1.8,_[2]+y[2]*x*1.5,x*.1]],5,{col:u.col||"#a8b05a",dat:[ce.piel,.3,.4,t()]})}return}let d=u.sube??0,f=u.ovario;f&&n.torno(12,7,v=>[f.r*I(_e*W(.04,.93,v)),d+f.alto*v],{col:f.col||"#8fae55",dat:[ce.piel,.25,.45,.5]});let p=d+(f?f.alto*.9:0);u.largo&&n.tubo([[0,p,0,u.grueso??.012],[0,p+u.largo*.6,0,(u.grueso??.012)*.9],[0,p+u.largo,0,u.grueso??.012]],7,{col:u.col||"#c9d58a",dat:[ce.piel,.3,.4,.5]});let h=u.estigma;if(h){let v=h.n??1,g=p+(u.largo||0);if(v===1)n.con(new ct().makeTranslation(0,g,0),()=>n.esfera(h.talla,9,{col:h.col||"#d9c65a",dat:[ce.polen,.1,.5,.5]}));else for(let m=0;m<v;m++){let b=m/v*ye,M=h.largo??.04;n.tubo([[0,g-.004,0,h.talla*.8],[k(b)*M*.6,g+M*.4,I(b)*M*.6,h.talla*.8],[k(b)*M,g+M*.35,I(b)*M,h.talla*1.3],[k(b)*M*1.15,g+M*.3,I(b)*M*1.15,h.talla*.4]],5,{col:h.col||"#b6364f",dat:[ce.polen,.2,.4,.5]})}}})}return n}var oi=["#5b7d33","#8bab52"],Yo=(n,e,t={})=>({pie:{largo:.9,grueso:.022,col:"#6b8a3f"},receptaculo:{r:.15,alto:.1,y:-.09,panza:.2,v:1},sepalos:{n:10,vueltas:2,largo:.17,ancho:.38,beta:[.7,1],col:oi,abre:[70,84],radio:.1,sube:-.05,cae:.1},petalos:n,disco:e,...t}),qm={magnolia:{pie:{largo:.3,grueso:.03,col:"#7d7449"},petalos:[{n:3,vueltas:2,largo:.56,ancho:.62,beta:[1.15,.75],abre:[62,38],cae:-.25,copa:.5,pinta:it({base:"#f3e6cf",punta:"#fffaf0",veta:.05}),radio:.04},{n:3,largo:.5,ancho:.58,beta:[1.1,.8],abre:76,cae:.12,copa:.45,giro:60,pinta:it({base:"#e9dcc0",punta:"#fffbf4",veta:.05}),radio:.05,sube:-.02}],estambres:{n:70,espiral:!0,radio:.075,largo:.06,abre:[35,75],sube:0,escalon:.06,col:"#d9b7a5",grueso:.008,antera:{largo:.05,grueso:.009,col:"#e8cfae"}},pistilo:{sube:.05,col:"#a9b45c",cono:{n:46,alto:.17,r:.05,talla:.022}}},nenufar:{petalos:[{n:26,espiral:!0,largo:.46,ancho:.3,beta:[1,1.05],abre:[30,82],talla:[.72,1.02],radio:[.05,.075],escalon:.03,cae:-.18,copa:.55,pinta:it({base:"#f7dfe6",punta:"#fffdfb"})}],sepalos:{n:4,largo:.47,ancho:.36,beta:[.9,.95],col:["#5d7434","#a4a769"],abre:88,radio:.07,sube:-.02,cae:-.1,copa:.3},estambres:{n:60,espiral:!0,radio:.1,largo:.12,abre:[8,48],col:"#f0b52c",grueso:.011,curva:-.25,antera:{largo:.075,grueso:.01,col:"#f5c33a"},sube:.02},pistilo:{sube:0,ovario:{r:.075,alto:.07,col:"#e6b33a"}}},williamsonia:{petalos:[{n:14,espiral:!0,largo:.5,ancho:.27,beta:[.8,1.1],abre:[36,82],talla:[.72,1],radio:.06,clase:ce.petalo,trans:.4,brillo:.2,cae:.05,copa:.4,pinta:it({base:"#8f4d38",punta:"#e3b88c",veta:.12,orilla:"#f0d2a6"})}],pistilo:{sube:-.01,col:"#c98f4e",cono:{n:110,alto:.17,r:.12,talla:.02}}},jacaranda:{pie:{largo:.25,grueso:.02,col:"#7d6a5c"},sepalos:{n:5,largo:.09,ancho:.6,beta:[.6,1],col:["#5d3f6b","#7a568c"],abre:14,radio:.05,sube:-.03},tubo:{largo:.62,radio:.05,boca:.21,curva:1.5,pinta:(n,e)=>Ze(["#7d63b0","#8f7cc2","#8674bd"],e)},petalos:{n:5,largo:.27,ancho:.95,beta:[.7,.6],abre:66,radio:.2,sube:.6,cae:.55,onda:.09,pinta:it({base:"#8472bd",punta:"#a99ad8",veta:.1})},estambres:{n:4,largo:.5,abre:7,sube:.12,col:"#efe9ff",antera:{largo:.07,col:"#f3e6b8"}},pistilo:{sube:.05,largo:.55,col:"#e9dcf5",estigma:{talla:.018}}},cempasuchil:Yo({n:170,espiral:!0,largo:.3,ancho:.62,beta:[1.5,.35],abre:[8,104],talla:[.5,1.08],radio:[0,.17],escalon:.2,cae:.45,onda:.13,pliegue:.35,muesca:.1,pasos:5,cara:4,pinta:it({base:"#cf5c02",punta:"#f08205",garganta:"#a94402"})},null,{receptaculo:{r:.17,alto:.24,y:-.25,panza:.1,v:1,col:"#6f8f3f"},sepalos:null,pie:{largo:1.1,grueso:.03,col:"#718c41"}}),dalia:Yo({n:120,espiral:!0,largo:.4,ancho:.42,beta:[1.1,.8],abre:[6,100],talla:[.32,1.08],radio:[0,.1],escalon:.16,cae:-.15,copa:.9,pliegue:.1,pasos:6,cara:4,pinta:it({base:"#7d0f3c",punta:"#d3245f",orilla:"#ea5c86"})},null),daliaSilvestre:Yo({n:8,largo:.42,ancho:.6,beta:[1.1,.6],abre:84,radio:.09,cae:.12,onda:.05,copa:.2,pinta:it({base:"#9d1530",punta:"#d3283d",veta:.1})},{n:90,radio:.105,alto:.05,col:["#8d5a10","#e2a41c","#f4c13a"],talla:.018}),girasol:Yo({n:17,vueltas:2,largo:.27,ancho:.36,beta:[.8,1],abre:[76,90],radio:.24,cae:.18,onda:.05,pinta:it({base:"#e08a07",punta:"#ffc31f",veta:.12})},{n:620,radio:.26,alto:.035,col:["#4b2d12","#5a3413","#8a5316","#d39a22"],talla:.013,fondo:"#3a2411"},{sepalos:{n:14,vueltas:2,largo:.17,ancho:.5,beta:[.6,1.1],col:oi,abre:[88,100],radio:.22,sube:-.03,cae:.2},receptaculo:{r:.26,alto:.09,y:-.075,v:1},pie:{largo:1.4,grueso:.035,col:"#7d9448"}}),margarita:Yo({n:21,largo:.33,ancho:.24,beta:[.7,.5],abre:86,radio:.13,cae:.15,pinta:it({base:"#f0ecd8",punta:"#ffffff"})},{n:190,radio:.14,alto:.06,col:["#c8860e","#f2b61d","#f8cf4c"],talla:.014}),rosa:{pie:{largo:1,grueso:.03,col:"#6b8240"},receptaculo:{r:.07,alto:.12,y:-.12,col:"#7a9447",v:1},sepalos:{n:5,largo:.34,ancho:.26,beta:[.6,1.4],col:oi,abre:112,radio:.05,sube:-.02,cae:.5},petalos:[{n:34,espiral:!0,largo:.4,ancho:.98,beta:[.95,.42],abre:[2,74],talla:[.6,1.06],radio:[0,.05],escalon:.02,cae:.3,copa:1.15,onda:.05,pasos:9,cara:7,pinta:it({base:"#b31438",punta:"#e23a5c",veta:.05})}],estambres:{n:26,espiral:!0,radio:.03,largo:.12,abre:[5,40],col:"#e8cf7a",antera:{largo:.02,col:"#d99e22"}}},tulipan:{pie:{largo:1.5,grueso:.045,col:"#8aa65b"},petalos:[{n:3,vueltas:2,largo:.78,ancho:.62,beta:[.75,.62],abre:[13,17],radio:.07,cae:-.62,caeCerrada:-.8,copa:.85,pasos:10,cara:6,pinta:it({base:"#f3c338",punta:"#e23a2e",veta:.08,orilla:"#f2703f"})}],estambres:{n:6,largo:.24,abre:12,radio:.04,col:"#3a2540",grueso:.016,antera:{largo:.13,grueso:.018,col:"#2a1a33"}},pistilo:{ovario:{r:.05,alto:.24,col:"#a9bd63"},estigma:{n:3,talla:.018,largo:.05,col:"#e3d38a"}}},hibisco:{pie:{largo:.4,grueso:.025},sepalos:{n:5,largo:.24,ancho:.42,beta:[.6,1.1],col:oi,abre:78,radio:.03,copa:.4,sube:-.05},petalos:{n:5,largo:.52,ancho:.95,beta:[1.25,.5],abre:64,radio:.03,cae:.42,onda:.07,tuerce:14,pasos:10,cara:7,pinta:it({base:"#8a0d24",garganta:"#4d0616",punta:"#ea2f3d",veta:.16})},columna:{r:.034,boca:.021,alto:.47,col:"#e58d97"},estambres:{n:54,espiral:!0,radio:.026,largo:.062,abre:[58,96],sube:.45,escalon:-.22,curva:0,col:"#f7d9d0",grueso:.0038,antera:{largo:.02,grueso:.0095,col:"#f2c531"}},pistilo:{largo:.56,grueso:.011,col:"#f0b7b0",estigma:{n:5,talla:.012,largo:.05,col:"#c01e35"}}},pasiflora:{pie:{largo:.4,grueso:.018},sepalos:{n:5,largo:.45,ancho:.36,beta:[.8,.8],abre:88,radio:.04,giro:36,sube:-.012,pinta:it({base:"#dfe8c8",punta:"#eef0e0"}),clase:ce.petalo,copa:.3},petalos:{n:5,largo:.44,ancho:.34,beta:[.8,.75],abre:86,radio:.04,copa:.3,pinta:it({base:"#f1e9f3",punta:"#ffffff"})},corona:{n:84,vueltas:2,largo:.36,col:["#3d1550","#5b2a86","#f4eefc","#6f55c9","#5144b8"]},estambres:{n:5,largo:.13,abre:72,sube:.12,curva:.05,grueso:.013,col:"#a9b86a",antera:{largo:.11,grueso:.017,col:"#d9cf6c",cruza:!0}},pistilo:{sube:.02,largo:.1,grueso:.02,col:"#a4b765",ovario:{r:.034,alto:.09,col:"#8fa858"},estigma:{n:3,talla:.014,largo:.13,col:"#7d2a4d"}}},amapola:{pie:{largo:1.2,grueso:.018,col:"#7f9350"},petalos:[{n:2,vueltas:2,largo:.48,ancho:1.35,beta:[.75,.38],abre:[56,70],radio:.02,cae:.1,copa:.5,onda:.1,pasos:9,cara:8,trans:.95,pinta:it({base:"#c51d12",garganta:"#2a0a14",punta:"#f0381c",veta:.12})}],estambres:{n:60,espiral:!0,radio:.05,largo:.12,abre:[18,62],col:"#3b2440",antera:{largo:.03,grueso:.009,col:"#2d1c3a"}},pistilo:{ovario:{r:.055,alto:.1,col:"#9bab62"},estigma:{talla:.05,col:"#6f5a52"}}},lirio:{pie:{largo:.6,grueso:.022,col:"#7d9a4a"},petalos:[{n:3,vueltas:2,largo:.6,ancho:.32,beta:[.95,.95],abre:[58,50],radio:.025,cae:.85,copa:.25,onda:.04,pasos:11,cara:5,pinta:it({base:"#f5b9c9",garganta:"#d8e0a0",punta:"#fbeff1",pecas:"#9b1f48",veta:.05})}],estambres:{n:6,largo:.46,abre:27,radio:.02,curva:.3,col:"#cfe0a3",grueso:.009,antera:{largo:.1,grueso:.014,col:"#a8481b",cruza:!0}},pistilo:{largo:.54,grueso:.013,col:"#bcd08a",estigma:{talla:.024,col:"#7a3b52"}}},cerezo:{pie:{largo:.7,grueso:.015,col:"#7f8f4a"},sepalos:{n:5,largo:.2,ancho:.45,beta:[.6,1],col:["#8a4a4a","#a8685c"],abre:82,radio:.03,giro:36,sube:-.025},petalos:{n:5,largo:.45,ancho:.86,beta:[1,.45],abre:72,radio:.03,cae:-.12,copa:.45,muesca:.16,onda:.04,pinta:it({base:"#ea7ba3",punta:"#fbd5e2",garganta:"#c93f6e"})},estambres:{n:26,largo:.25,abre:[12,52],col:"#f9dbe3",grueso:.006,antera:{largo:.028,grueso:.011,col:"#e8b440"}},pistilo:{largo:.22,grueso:.009,col:"#d5dc98",estigma:{talla:.014}}},manzano:{pie:{largo:.5,grueso:.016},sepalos:{n:5,largo:.2,ancho:.4,beta:[.6,1.1],col:oi,abre:74,radio:.03,giro:36},petalos:{n:5,largo:.45,ancho:.78,beta:[1.05,.5],abre:72,radio:.035,cae:-.1,copa:.5,onda:.05,pinta:it({base:"#fff9f7",punta:"#fbe2e8",orilla:"#f3b9c9"})},estambres:{n:20,largo:.2,abre:[14,44],col:"#fbf7e2",grueso:.007,antera:{largo:.035,grueso:.013,col:"#efc64a"}},pistilo:{largo:.17,col:"#d5dc98",estigma:{n:5,talla:.008,largo:.03,col:"#cbd488"}}},azahar:{pie:{largo:.35,grueso:.02},sepalos:{n:5,largo:.1,ancho:.8,beta:[.6,.8],col:oi,abre:92,radio:.04,sube:-.03,cae:-.5},petalos:{n:5,largo:.5,ancho:.36,beta:[.75,.85],abre:76,radio:.045,cae:.4,copa:.4,brillo:.5,pinta:it({base:"#fbf8ea",punta:"#ffffff"})},estambres:{n:20,largo:.22,abre:14,radio:.05,col:"#ffffff",grueso:.013,curva:0,antera:{largo:.055,grueso:.016,col:"#f0b92c"}},pistilo:{ovario:{r:.045,alto:.08,col:"#9cb95a"},largo:.16,grueso:.02,col:"#e6e9b5",estigma:{talla:.036,col:"#e8c63c"}}},framboyan:{pie:{largo:.5,grueso:.02,col:"#a4453a"},sepalos:{n:5,largo:.3,ancho:.34,beta:[.7,1],abre:96,radio:.03,giro:36,cae:.4,col:["#b3372c","#8f2a26"]},petalos:{n:5,largo:.5,ancho:.72,beta:[2.4,.45],abre:76,radio:.03,cae:.2,onda:.11,colores:[{base:"#f0a56a",punta:"#f7cfa2",veta:.4,pecas:"#c8230f"},{base:"#cc1d08",punta:"#ea3b17"},{base:"#cc1d08",punta:"#ea3b17"},{base:"#c01605",punta:"#e23110"},{base:"#cc1d08",punta:"#ea3b17"}]},estambres:{n:10,largo:.42,abre:[24,42],curva:.35,col:"#d6402e",grueso:.009,antera:{largo:.04,col:"#5a2a20"}},pistilo:{largo:.4,grueso:.012,col:"#b8c26a",estigma:{talla:.012}}},bugambilia:{petalos:{n:3,largo:.52,ancho:.78,beta:[.62,.85],abre:38,radio:.02,cae:.2,copa:.35,clase:ce.hoja,trans:.95,brillo:.15,pinta:it({base:"#c21a78",punta:"#ea4bb0",veta:.04})},florecitas:{n:3,largo:.34,radio:.014,boca:.052,col:["#d98aa8","#fdf6e3"]}},nochebuena:{petalos:[{n:7,vueltas:2,largo:.52,ancho:.44,beta:[.95,1.15],abre:[70,88],talla:[.66,1],radio:.05,cae:.24,clase:ce.hoja,trans:.6,brillo:.3,onda:.05,pinta:it({base:"#b30c1c",punta:"#e01f2b"})}],disco:{n:14,radio:.09,alto:.03,col:["#f0c030","#a4b33a","#c9a62c"],talla:.036,fondo:"#6f8f3a"}},alcatraz:{especial:"alcatraz"},paraiso:{especial:"paraiso"},orquidea:{especial:"orquidea"},frijol:{especial:"papilionada",caliz:"#7f9a4e",bandera:{largo:.5,ancho:1.1,base:"#c9a6dc",punta:"#f1e6f6",veta:.18,abre:62},alas:{largo:.42,ancho:.62,base:"#b58ad0",punta:"#dcc3ea"},quilla:"#e8dcef"},colorin:{especial:"papilionada",caliz:"#7a3b2c",bandera:{largo:1.05,ancho:.24,base:"#b8140f",punta:"#e8341f",veta:.1,abre:12,copa:1.5},alas:{largo:.16,ancho:.5,base:"#c9584a",punta:"#e08a78"},quilla:"#d98a7c",corta:.42},cactus:{receptaculo:{r:.11,alto:.2,y:-.18,col:"#6f8a4a",v:1},petalos:[{n:30,espiral:!0,largo:.44,ancho:.32,beta:[1.2,.6],abre:[26,74],talla:[.75,1.05],radio:.05,escalon:.03,cae:.12,copa:.4,brillo:.5,pinta:it({base:"#f0a01e",punta:"#ffd53a",garganta:"#d9661a"})}],estambres:{n:80,espiral:!0,radio:.07,largo:.16,abre:[4,40],col:"#f8e7a0",grueso:.005,antera:{largo:.022,grueso:.009,col:"#f3cf45"}},pistilo:{largo:.24,grueso:.016,col:"#d8dc8a",estigma:{n:7,talla:.013,largo:.05,col:"#8fb24a"}}},saguaro:{receptaculo:{r:.12,alto:.34,y:-.3,col:"#7f9455",v:1},petalos:[{n:34,espiral:!0,largo:.36,ancho:.42,beta:[1.1,.5],abre:[50,98],talla:[.85,1.05],radio:.12,escalon:.02,cae:.3,copa:.25,brillo:.4,pinta:it({base:"#f1edd0",punta:"#ffffff"})}],estambres:{n:120,espiral:!0,radio:.13,largo:.11,abre:[2,30],col:"#fbf3c6",grueso:.005,antera:{largo:.02,grueso:.009,col:"#f0cf52"}},pistilo:{largo:.2,grueso:.018,col:"#dfe0a0",estigma:{n:9,talla:.012,largo:.05,col:"#c8d489"}}},calabaza:{pie:{largo:.4,grueso:.035},sepalos:{n:5,largo:.28,ancho:.16,beta:[.6,1.4],col:oi,abre:38,radio:.05},petalos:{n:5,largo:.62,ancho:.8,beta:[.55,.85],abre:34,radio:.05,cae:.7,copa:.55,onda:.07,pasos:10,cara:6,pinta:it({base:"#e9a21a",punta:"#ffc52c",veta:.15,garganta:"#b9b53a"})},estambres:{n:3,largo:.2,abre:3,col:"#f2d27a",grueso:.026,antera:{largo:.13,grueso:.036,col:"#f0a71c"}}},jitomate:{pie:{largo:.5,grueso:.022},sepalos:{n:5,largo:.4,ancho:.18,beta:[.6,1.3],col:oi,abre:97,radio:.03,giro:36,cae:.2,sube:-.025},petalos:{n:5,largo:.48,ancho:.34,beta:[.6,1.2],abre:92,radio:.03,cae:.5,pinta:it({base:"#f0c01c",punta:"#ffdd3c"})},estambres:{n:6,largo:.05,abre:2,radio:.028,col:"#f5cf30",grueso:.02,antera:{largo:.28,grueso:.026,col:"#f3b71c"},sube:.08,curva:0},pistilo:{largo:.3,grueso:.008,col:"#a7bf58",estigma:{talla:.014,col:"#7f9d3a"}}},papa:{pie:{largo:.5,grueso:.022},sepalos:{n:5,largo:.26,ancho:.2,beta:[.6,1.3],col:oi,abre:92,radio:.03,giro:36,sube:-.03},petalos:{n:5,largo:.44,ancho:1,beta:[.6,.7],abre:84,radio:.02,cae:.12,pliegue:.2,pinta:it({base:"#cfc6ea",punta:"#a892d6",garganta:"#e9e6c2"})},estambres:{n:5,largo:.05,abre:3,radio:.03,col:"#e9b41c",grueso:.02,antera:{largo:.2,grueso:.034,col:"#f0a91a"},sube:.06,curva:0},pistilo:{largo:.27,grueso:.01,col:"#a7bf58",estigma:{talla:.016,col:"#6f9133"}}},fresa:{pie:{largo:.6,grueso:.018},sepalos:{n:10,largo:.3,ancho:.34,beta:[.6,1.1],col:oi,abre:86,radio:.05},petalos:{n:5,largo:.36,ancho:.98,beta:[.95,.4],abre:82,radio:.12,copa:.35,pinta:it({base:"#f6f3dc",punta:"#ffffff"})},estambres:{n:22,largo:.09,abre:[30,60],radio:.11,col:"#f3e39a",antera:{largo:.035,grueso:.014,col:"#e9b22c"}},pistilo:{col:"#d9d35a",cono:{n:90,alto:.1,r:.09,talla:.012}}},ceiba:{pie:{largo:.35,grueso:.03,col:"#7d7a45"},sepalos:{n:5,largo:.2,ancho:.72,beta:[.5,.6],col:["#6f7a3c","#9aa35c"],abre:20,radio:.055,copa:.5},petalos:{n:5,largo:.54,ancho:.36,beta:[1.1,.7],abre:68,radio:.04,cae:.4,copa:.35,brillo:.15,pinta:it({base:"#f3e2bd",punta:"#eab0b4",veta:.08})},estambres:{n:5,largo:.46,abre:[22,28],col:"#f3e9cf",grueso:.014,curva:.08,antera:{largo:.08,grueso:.022,col:"#d99f3a",cruza:!0}},pistilo:{ovario:{r:.04,alto:.07},largo:.44,grueso:.012,col:"#ead9a8",estigma:{talla:.022,col:"#e08a9a"}}},cacao:{pie:{largo:.55,grueso:.018,col:"#c98f7d"},sepalos:{n:5,giro:36,largo:.5,ancho:.3,beta:[.7,1.2],col:["#f3d9d2","#e9b7b4"],clase:ce.petalo,trans:.8,abre:88,radio:.04,cae:.12},petalos:{n:5,largo:.3,ancho:.42,beta:[.9,.5],abre:44,radio:.06,cae:1,copa:1.1,pinta:it({base:"#8d2f45",punta:"#f2d98a",garganta:"#b5405a"})},estambres:{n:5,giro:36,largo:.32,abre:7,radio:.05,col:"#8d1d3a",grueso:.014,antera:{largo:.03,grueso:.006,col:"#7d1c34"}},pistilo:{ovario:{r:.035,alto:.07,col:"#e9e0b8"},largo:.1,grueso:.01,estigma:{n:5,talla:.007,largo:.03,col:"#f4efd8"}}},palma:{petalos:[{n:3,largo:.15,ancho:.85,beta:[.6,.6],abre:46,radio:.06,brillo:.5,copa:.4,pinta:it({base:"#cfc489",punta:"#e8dfae"})},{n:3,giro:60,largo:.5,ancho:.46,beta:[.7,.8],abre:58,radio:.05,brillo:.6,cae:-.1,copa:.35,pinta:it({base:"#dccf8b",punta:"#f6efc9"})}],estambres:{n:6,largo:.2,abre:26,col:"#f3ecc9",grueso:.014,antera:{largo:.16,grueso:.022,col:"#e7c257"}},pistilo:{ovario:{r:.03,alto:.05},largo:.04,estigma:{n:3,talla:.008,largo:.03,col:"#cfd08a"}}},mangle:{pie:{largo:.5,grueso:.03,col:"#8a9a55"},sepalos:{n:4,largo:.46,ancho:.36,beta:[.6,1.2],col:["#d2c97e","#efe6a9"],abre:72,radio:.06,cae:.1,brillo:.6},petalos:{n:4,giro:45,largo:.34,ancho:.2,beta:[.7,1],abre:62,radio:.05,cae:.5,copa:.6,onda:.08,pinta:it({base:"#f4efdb",punta:"#e9ddc0"})},estambres:{n:8,largo:.1,abre:26,radio:.05,col:"#f2ebc8",antera:{largo:.13,grueso:.02,col:"#e6c25a"}},pistilo:{ovario:{r:.055,alto:.08,col:"#b9bf6a"},largo:.12,estigma:{n:2,talla:.01,largo:.03,col:"#8f9a4a"}}},platano:{receptaculo:{r:.06,alto:.44,y:-.42,col:"#a9bf66",v:4},petalos:[{n:5,largo:.46,ancho:.32,beta:[.35,.5],abre:9,radio:.055,cae:.5,copa:.5,pinta:it({base:"#f3ecc6",punta:"#f0a83a"})},{n:1,giro:180,largo:.32,ancho:.72,beta:[.6,.6],abre:24,radio:.09,copa:.5,trans:1,brillo:.6,pinta:it({base:"#fbf7ea",punta:"#ffffff"})}],estambres:{n:5,largo:.4,abre:6,radio:.035,col:"#f5eed2",antera:{largo:.14,grueso:.014,col:"#c99a6a"}},pistilo:{largo:.46,grueso:.022,col:"#f6efcf",estigma:{talla:.045,col:"#e9c95a"}}},pina:{receptaculo:{r:.13,alto:.24,y:-.2,col:"#b5693f",v:4},sepalos:{n:3,largo:.24,ancho:.8,beta:[.6,.9],col:["#b84a3c","#e08a6a"],abre:24,radio:.09,copa:.5},petalos:{n:3,giro:60,largo:.64,ancho:.34,beta:[.6,.7],abre:20,radio:.045,cae:.6,copa:.7,pinta:it({base:"#f3eef6",punta:"#6a3fa8"})},estambres:{n:6,largo:.4,abre:7,col:"#f0e9f2",antera:{largo:.07,grueso:.013,col:"#e9d08a"}},pistilo:{largo:.46,grueso:.012,col:"#efe8f3",estigma:{n:3,talla:.008,largo:.04,col:"#b9a2da"}}},maguey:{receptaculo:{r:.075,alto:.48,y:-.46,col:"#8fa35a",v:4},petalos:{n:6,largo:.34,ancho:.3,beta:[.5,.7],abre:16,radio:.055,copa:.6,cae:.1,pinta:it({base:"#b9bf5a",punta:"#efcf4a"})},estambres:{n:6,largo:.78,abre:15,radio:.04,col:"#e9d77a",grueso:.013,curva:.06,antera:{largo:.2,grueso:.018,col:"#e6b02c",cruza:!0}},pistilo:{largo:.7,grueso:.016,col:"#cfd07a",estigma:{talla:.022,col:"#e3d99a"}}},arce:{pie:{largo:.9,grueso:.011,col:"#b9b56a"},sepalos:{n:5,largo:.3,ancho:.62,beta:[.6,.7],col:["#c9c45e","#e6df8a"],clase:ce.petalo,trans:.8,abre:26,radio:.06,copa:.4},estambres:{n:8,largo:.42,abre:[10,26],col:"#e9e4a9",grueso:.009,antera:{largo:.07,grueso:.018,col:"#d9a92c"}},pistilo:{ovario:{r:.05,alto:.07,col:"#a3ae55"},largo:.16,grueso:.01,estigma:{n:2,talla:.008,largo:.1,col:"#d8d08a"}}},baobab:{pie:{largo:.6,grueso:.035,col:"#7f8a55"},sepalos:{n:5,largo:.46,ancho:.44,beta:[.6,.8],col:["#6f7f4a","#cdbf95"],abre:122,radio:.06,cae:.5,copa:.2},petalos:{n:5,giro:36,largo:.52,ancho:.88,beta:[.9,.5],abre:98,radio:.05,cae:.35,copa:.3,onda:.07,pinta:it({base:"#efe8d0",punta:"#fffdf4"})},columna:{r:.05,boca:.075,alto:.26,col:"#f4eed6"},estambres:{n:170,espiral:!0,radio:.075,sube:.24,largo:.2,abre:[4,98],col:"#fbf6e2",grueso:.005,antera:{largo:.022,grueso:.009,col:"#e3b95a"}},pistilo:{largo:.66,grueso:.012,col:"#f0ead0",estigma:{n:7,talla:.009,largo:.05,col:"#e9dfb6"}}},chile:{pie:{largo:.5,grueso:.026},sepalos:{n:5,largo:.14,ancho:.7,beta:[.5,.8],col:oi,abre:98,radio:.045,giro:36,sube:-.035,cae:.7},petalos:{n:5,largo:.48,ancho:.46,beta:[.55,1],abre:84,radio:.03,cae:.25,pliegue:.12,pinta:it({base:"#f6f5e2",punta:"#ffffff",garganta:"#dfe6b0"})},estambres:{n:5,largo:.1,abre:22,radio:.04,col:"#eee9dc",grueso:.012,antera:{largo:.13,grueso:.028,col:"#6f7fb0"}},pistilo:{ovario:{r:.05,alto:.09},largo:.16,grueso:.012,col:"#dfe3ae",estigma:{talla:.02,col:"#9cab4a"}}},aguacate:{pie:{largo:.35,grueso:.026,col:"#a3b06a"},petalos:{n:3,vueltas:2,largo:.46,ancho:.42,beta:[.7,.85],abre:72,radio:.05,cae:.12,copa:.3,pinta:it({base:"#b9c46a",punta:"#e6e8a9"})},estambres:{n:9,largo:.24,abre:[14,44],radio:.05,col:"#e3e3a4",grueso:.012,antera:{largo:.075,grueso:.02,col:"#e0b03a"}},pistilo:{ovario:{r:.055,alto:.1,col:"#a9bd5e"},largo:.15,grueso:.012,estigma:{talla:.02,col:"#f1ecc2"}}},mango:{pie:{largo:.4,grueso:.022,col:"#c08a6a"},sepalos:{n:5,giro:36,largo:.24,ancho:.6,beta:[.6,.9],col:["#a9b05a","#d8d08a"],abre:78,radio:.05},petalos:{n:5,largo:.46,ancho:.42,beta:[.9,.8],abre:74,radio:.05,cae:.45,copa:.25,pinta:it({base:"#e9b04a",punta:"#fbf0d8",veta:.3,garganta:"#d9793a"})},estambres:{n:1,giro:20,largo:.26,abre:22,col:"#f0d9d0",grueso:.014,antera:{largo:.07,grueso:.03,col:"#b03a5a"}},pistilo:{ovario:{r:.085,alto:.12,col:"#c9cf5e"},largo:.17,grueso:.012,estigma:{talla:.012,col:"#efe9b0"}}},lobelia:{pie:{largo:.3,grueso:.018,col:"#7a4a3a"},receptaculo:{r:.075,alto:.14,y:-.12,col:"#7f8f4a",v:1},sepalos:{n:5,largo:.3,ancho:.14,beta:[.5,1.3],col:["#6d7f3c","#a8604a"],abre:34,radio:.06},tubo:{largo:.44,radio:.05,boca:.085,curva:1.6,pinta:(n,e)=>Ze(["#9d0f18","#cf1620","#e0202a"],e)},petalos:[[0,.44,.44,72],[46,.42,.42,74],[-46,.42,.42,74],[138,.4,.17,84],[222,.4,.17,84]].map(([n,e,t,i])=>({n:1,suelto:0,giro:n,largo:e,ancho:t,beta:[.8,.9],abre:i,radio:.07,sube:.4,cae:.35,copa:.2,pinta:it({base:"#b80f1c",punta:"#ee2430",veta:.08})})),columna:{r:.022,boca:.024,alto:.84,col:"#c81420"},estambres:{n:5,largo:.05,abre:12,radio:.02,sube:.82,curva:-.2,col:"#8d939c",grueso:.014,antera:{largo:.09,grueso:.02,col:"#7d858f"}},pistilo:{largo:.93,grueso:.01,col:"#e0626a",estigma:{n:2,talla:.014,largo:.03,col:"#f0a9a4"}}},madrono:{pie:{largo:.4,grueso:.035,col:"#b5654a"},sepalos:{n:5,largo:.18,ancho:.7,beta:[.6,.8],col:["#b98a6a","#d9c2a0"],abre:60,radio:.08,sube:-.02},tubo:{largo:.72,radio:.31,boca:.13,curva:3,panza:.62,pasos:14,pinta:(n,e)=>Ze(["#e3c3b0","#efe0d0","#f1e4d6","#e6b8ac"],e)},petalos:{n:5,largo:.17,ancho:.85,beta:[.8,.5],abre:84,radio:.12,sube:.71,cae:.7,pinta:it({base:"#e6b8ac",punta:"#f1ddd2"})},estambres:{n:10,largo:.3,abre:14,radio:.09,col:"#f4ecd8",grueso:.018,antera:{largo:.09,grueso:.028,col:"#a8452c"}},pistilo:{ovario:{r:.09,alto:.16,col:"#9db35a"},largo:.42,grueso:.018,estigma:{talla:.03,col:"#c9c06a"}}},cafe:{pie:{largo:.2,grueso:.024},receptaculo:{r:.05,alto:.1,y:-.08,col:"#7d9a4a",v:4},sepalos:{n:5,largo:.06,ancho:.8,beta:[.6,.8],col:oi,abre:60,radio:.04},tubo:{largo:.36,radio:.032,boca:.055,curva:2,col:"#fbf9f0"},petalos:{n:5,largo:.46,ancho:.32,beta:[.8,.9],abre:80,radio:.045,sube:.35,cae:.35,copa:.25,tuerce:12,brillo:.4,pinta:it({base:"#ece9da",punta:"#f6f4ec"})},estambres:{n:5,giro:36,largo:.1,abre:40,radio:.05,sube:.36,col:"#ffffff",grueso:.01,antera:{largo:.17,grueso:.013,col:"#e3cf9a"}},pistilo:{largo:.62,grueso:.012,col:"#f6f2dc",estigma:{n:2,talla:.01,largo:.07,col:"#f4efd2"}}},vainilla:{especial:"orquidea",angosta:.62,tinte:{base:"#b9cc78",punta:"#e3eab0",veta:.08},labelo:{base:"#e6cf4e",garganta:"#f0b92c",punta:"#f0eec0",veta:.12,orilla:"#f7f4d0"}},ocotillo:{pie:{largo:.2,grueso:.022,col:"#a84a32"},sepalos:{n:5,largo:.24,ancho:.8,beta:[.7,.6],col:["#a8382a","#d9705a"],abre:10,radio:.08,copa:.6},tubo:{largo:.72,radio:.09,boca:.13,curva:1.4,pinta:(n,e)=>Ze(["#d9381a","#e8421c","#f05a24"],e)},petalos:{n:5,largo:.2,ancho:.8,beta:[.8,.6],abre:112,radio:.12,sube:.7,cae:.7,pinta:it({base:"#e8421c",punta:"#f5713a"})},estambres:{n:14,largo:.9,abre:[4,12],radio:.06,sube:.2,curva:.03,col:"#e8563a",grueso:.009,antera:{largo:.08,grueso:.02,col:"#efc23c"}},pistilo:{largo:1,grueso:.009,col:"#e9a08a",estigma:{n:3,talla:.01,largo:.06,col:"#e9c9a0"}}},sabila:{pie:{largo:.2,grueso:.026,col:"#a9a95a"},petalos:{n:3,vueltas:2,largo:.82,ancho:.2,beta:[.5,.7],abre:[5,8],radio:.09,copa:.7,cae:.12,pinta:it({base:"#f0b52c",punta:"#f6dc5c",veta:.14,orilla:"#dfe08a"})},estambres:{n:6,largo:.92,abre:4,radio:.035,curva:.02,col:"#f3e9a8",grueso:.012,antera:{largo:.08,grueso:.024,col:"#d9791f"}},pistilo:{ovario:{r:.05,alto:.2,col:"#a9b85a"},largo:.78,grueso:.012,col:"#f0e6a0",estigma:{talla:.018,col:"#f4e9a0"}}},cazahuate:{pie:{largo:.3,grueso:.024,col:"#9aa06a"},sepalos:{n:5,largo:.2,ancho:.7,beta:[.7,.6],col:["#7d8a4e","#b5b98a"],abre:16,radio:.05,copa:.5},tubo:{largo:.42,radio:.05,boca:.2,curva:2.4,pinta:(n,e)=>Ze(["#c9c694","#dcd9bc","#e6e3d2"],e)},petalos:{n:5,largo:.36,ancho:1.28,beta:[.55,.42],abre:72,radio:.18,sube:.4,cae:.3,onda:.05,muesca:.06,pinta:it({base:"#dfdcc8",punta:"#f1efe6",veta:.08})},estambres:{n:5,largo:.36,abre:12,radio:.03,col:"#f6f2e2",grueso:.011,antera:{largo:.08,grueso:.018,col:"#efe3b0"}},pistilo:{largo:.46,grueso:.011,col:"#f3efd8",estigma:{n:2,talla:.024,largo:.02,col:"#f0ead0"}}},plumeria:{pie:{largo:.35,grueso:.024,col:"#b5705a"},sepalos:{n:5,largo:.06,ancho:.8,beta:[.6,.8],col:["#a8604a","#c98a6a"],abre:40,radio:.04},tubo:{largo:.24,radio:.032,boca:.055,curva:1.4,pinta:(n,e)=>Ze(["#e9a08a","#f3c9a0"],e)},petalos:{n:5,suelto:0,largo:.5,ancho:.62,beta:[.9,.62],abre:70,radio:.04,sube:.22,cae:.3,copa:.18,tuerce:24,brillo:.35,pasos:10,cara:6,pinta:it({base:"#f7b91e",garganta:"#f0940f",punta:"#fdf6f2",orilla:"#f08fae"})}},camelia:{sepalos:{n:6,largo:.17,ancho:.95,beta:[.9,.5],col:["#6f8a3c","#a5ab6a"],abre:60,radio:.05,sube:-.04,copa:.5},petalos:{n:6,largo:.52,ancho:.98,beta:[.85,.42],abre:58,radio:.05,cae:.12,copa:.55,muesca:.1,onda:.04,pasos:10,cara:7,brillo:.4,pinta:it({base:"#a80f24",punta:"#dc2440",veta:.08})},columna:{r:.09,boca:.105,alto:.2,col:"#f6ead0"},estambres:{n:90,espiral:!0,radio:.1,sube:.19,largo:.1,abre:[0,26],curva:0,col:"#f9f0d6",grueso:.007,antera:{largo:.035,grueso:.014,col:"#f0b41c"}},pistilo:{ovario:{r:.05,alto:.1},largo:.22,grueso:.014,estigma:{n:3,talla:.01,largo:.05,col:"#e3e0a0"}}},mirasol:Yo({n:8,largo:.42,ancho:.72,beta:[.8,.32],abre:84,radio:.08,cae:.12,muesca:.1,pliegue:.16,onda:.04,pasos:9,cara:6,pinta:it({base:"#c2328a",punta:"#ee86c4",veta:.2,garganta:"#96206a"})},{n:90,radio:.1,alto:.05,col:["#b5760e","#eab020","#f8cf3c"],talla:.018},{pie:{largo:1.3,grueso:.014,col:"#7d9a4a"},receptaculo:{r:.09,alto:.07,y:-.06,panza:.2,v:1}}),mirasolBlanco:Yo({n:8,largo:.42,ancho:.72,beta:[.8,.32],abre:84,radio:.08,cae:.12,muesca:.1,pliegue:.16,onda:.04,pasos:9,cara:6,pinta:it({base:"#f3e3ee",punta:"#ffffff",veta:.08})},{n:90,radio:.1,alto:.05,col:["#b5760e","#eab020","#f8cf3c"],talla:.018}),tigridia:{pie:{largo:.5,grueso:.026,col:"#7f9a4a"},petalos:[{n:3,suelto:0,largo:.54,ancho:.86,beta:[.5,.55],abre:74,radio:.03,cae:.55,copa:.45,pasos:12,cara:8,pinta:it({base:"#f0a83e",garganta:"#f3e6a8",punta:"#de1c16",pecas:"#9c0f1a"})},{n:3,suelto:0,giro:60,largo:.27,ancho:.8,beta:[.6,.7],abre:60,radio:.03,cae:.7,copa:.5,pasos:8,cara:6,pinta:it({base:"#f6e6a4",punta:"#f0b93a",pecas:"#9d1220"})}],columna:{r:.02,boca:.022,alto:.4,col:"#e8705a"},estambres:{n:3,largo:.05,abre:24,radio:.02,sube:.38,col:"#e8705a",grueso:.014,antera:{largo:.16,grueso:.018,col:"#f0c22c"}},pistilo:{largo:.44,grueso:.01,col:"#e9a08a",estigma:{n:6,talla:.008,largo:.07,col:"#e8563a"}}},tejocote:{pie:{largo:.45,grueso:.02},sepalos:{n:5,giro:36,largo:.2,ancho:.42,beta:[.6,1.1],col:oi,abre:80,radio:.06},petalos:{n:5,largo:.42,ancho:1,beta:[.95,.42],abre:76,radio:.06,cae:-.08,copa:.5,onda:.05,pinta:it({base:"#f6f2e2",punta:"#ffffff"})},estambres:{n:18,largo:.26,abre:[22,52],radio:.06,col:"#fbf7e6",grueso:.009,antera:{largo:.045,grueso:.018,col:"#d97a8a"}},pistilo:{ovario:{r:.08,alto:.07},largo:.14,grueso:.014,estigma:{n:4,talla:.012,largo:.04,col:"#cbd488"}}},sauce:{especial:"amento",largo:.86,n:120,radio:.05,bractea:["#6d6a4a","#d9dcc0"],pelo:!0,filamento:.13,anteras:2,antera:"#f0c52e",hembra:2,sube:!0},encino:{especial:"amento",largo:1.05,n:34,radio:.02,bractea:["#8f8a4a","#c9c06a"],filamento:.05,anteras:6,antera:"#e3c04a",hembra:3},abedul:{especial:"amento",largo:.95,n:130,radio:.05,bractea:["#8a6a3a","#c9a85a"],filamento:.05,anteras:3,antera:"#edc93e",hembra:2},liquidambar:{especial:"amento",sube:!0,largo:.62,n:90,radio:.075,bractea:["#8a9a4a","#c9c86a"],filamento:.035,anteras:2,antera:"#d9b23a",hembra:14},amaranto:{especial:"amento",sube:!0,largo:.95,n:170,radio:.1,bractea:["#8d1248","#d62f74"],filamento:.03,anteras:1,antera:"#ecc84a",hembra:3},tule:{especial:"tule"},lavanda:{especial:"labiada"},maiz:{especial:"espiguilla"},zanahoria:{especial:"umbela",rayos:24,flores:19}},jm={amento(n,e,t,i){let a=i.sube?1:-1,o=i.sube?-.4:.5,r=-.2,s=u=>[r+.05*I(u*3),o+a*i.largo*u,.04*I(u*2.2)];n.verticilo=0,n.tubo([-.14,0,.3,.65,1].map(u=>[...s(u),W(.016,.006,Le(0,u))]),6,{col:"#8a8a4e",dat:[ce.tallo,.2,.3,.5]});for(let u=0;u<i.n;u++){let d=(u+.5)/i.n,f=u*et,p=s(d),h=I(_e*W(.12,.94,d)),v=i.radio*(.7+.3*h),g=[k(f),a*.35,I(f)],m=[p[0]+g[0]*v*.4,p[1],p[2]+g[2]*v*.4];n.verticilo=1;for(let b=0;b<(i.n<60?5:1);b++){let M=f+(i.n<60?b/5*ye:0),w=i.n<60?[g[0]+k(M)*.7,g[1]+.4,g[2]+I(M)*.7]:g;n.con(Re(m,w,0,1),()=>Rt(n,{largo:i.n<60?.045:.062+i.radio*.3,ancho:.8,beta:[.6,.7],cae:.2,copa:.5,pasos:4,cara:2,clase:ce.seco,trans:.3,col:i.bractea},e))}if(i.pelo)for(let b=0;b<3;b++){let M=[(e()-.5)*.5,(e()-.5)*.5,(e()-.5)*.5];n.tubo([[...m,.0016],[m[0]+(g[0]+M[0])*.1,m[1]+(g[1]+M[1])*.1,m[2]+(g[2]+M[2])*.1,7e-4]],3,{col:"#f4f3e6",dat:[ce.petalo,.9,.2,e()]})}n.verticilo=3;for(let b=0;b<i.anteras;b++){let M=((b+.5)/i.anteras-.5)*(i.anteras>3?ye:.9),w=[g[0]*k(M*.6)-g[2]*I(M),g[1]+I(M*1.7)*.4,g[2]*k(M*.6)+g[0]*I(M)],_=i.filamento*W(.25,1,t)*W(.8,1.1,e()),y=[m[0]+w[0]*(_+v*.6),m[1]+w[1]*_,m[2]+w[2]*(_+v*.6)];n.tubo([[...m,.0028],[...y,.002]],3,{col:"#f1ecc0",dat:[ce.petalo,.5,.2,.5]}),n.con(Re(y,w,0,[.011,.015,.011]),()=>n.esfera(1,5,{col:i.antera,dat:[ce.polen,.1,.2,e()]}))}}let l=.32,c=-.12;n.verticilo=0,n.tubo([[l,c-.34,0,.018],[l,c-.08,0,.022]],7,{col:"#8a9a55",dat:[ce.tallo,.2,.4,.5]}),n.verticilo=1;for(let u=0;u<9;u++){let d=u*et;n.con(Re([l+k(d)*.03,c-.1+u*.006,I(d)*.03],[k(d)*.6,1,I(d)*.6],0,1),()=>Rt(n,{largo:.15,ancho:.7,beta:[.6,.8],cae:-.2,copa:.5,pasos:6,cara:3,col:["#7d8a44","#b9b872"]},e))}n.verticilo=4,n.con(Re([l,c-.08,0]),()=>n.torno(14,8,u=>[.062*ge(I(_e*W(.06,.96,u)),.8),u*.2],{col:"#9db35a",dat:[ce.piel,.3,.45,.5]}));for(let u=0;u<i.hembra;u++){let d=u/i.hembra*ye+.4;n.tubo([[l,c+.1,0,.012],[l+k(d)*.04,c+.17,I(d)*.04,.012],[l+k(d)*.1,c+.2,I(d)*.1,.007]],6,{col:"#b8455a",dat:[ce.polen,.2,.4,.5]})}},tule(n,e,t){let i=a=>[.02*I(a*3),a,0];n.verticilo=0,n.tubo([-.9,-.5,0,.5,.98].map(a=>[...i(a),W(.026,.01,(a+.9)/1.9)]),8,{col:"#8a9a52",dat:[ce.tallo,.2,.4,.5]});for(let[a,o,r,s,l,c]of[[4,-.55,.12,.085,420,["#6f4a22","#9a6a34","#b98a4c"]],[3,.26,.92,.05,260,["#c98f1c","#ecbc34","#f6d862"]]]){n.verticilo=a,n.torno(14,8,u=>[s*.8*ge(I(_e*W(.03,.97,u)),.25),W(o,r,u)],{col:c[0],dat:[ce.polen,.1,.2,.5]});for(let u=0;u<l;u++){let d=(u+.5)/l,f=u*et,p=i(W(o,r,d)),h=s*ge(I(_e*W(.03,.97,d)),.25),v=a===3?.05*t:.016;n.tubo([[p[0]+k(f)*h*.7,p[1],I(f)*h*.7,.004],[p[0]+k(f)*(h+v*.7),p[1]+.006,I(f)*(h+v*.7),a===3?.007:.005],[p[0]+k(f)*(h+v),p[1]+.01,I(f)*(h+v),.002]],3,{col:Ze(c,e()),dat:[ce.polen,.15,.2,e()]})}}},labiada(n,e,t){n.verticilo=0,n.tubo([[0,-.62,0,.02],[0,-.42,0,.026]],7,{col:"#8d9a72",dat:[ce.tallo,.2,.3,.5]}),n.verticilo=1,n.torno(26,9,(a,o)=>[W(.045,.115,ge(I(_e*W(.1,.8,a)),.8))*(1+.07*k(o*13)),-.44+a*.46+.02*ge(a,6)*k(o*5)],{col:(a,o)=>Ze(["#8d9a86","#7d6f9c","#6a4f96"],o),dat:[ce.hoja,.3,.2,.5]}),n.verticilo=2,n.torno(18,8,a=>[W(.05,.11,ge(a,2))*W(.8,1,t),-.1+a*.36],{col:["#8a74c4","#a592dc"][0],dat:[ce.petalo,.8,.25,.5]});let i=it({base:"#8468c2",punta:"#b7a4ea",garganta:"#6a4aa8"});for(let[a,o,r]of[[62,.27,.8],[118,.27,.8],[206,.2,.8],[270,.22,.86],[334,.2,.8]])n.con(ld(a*dt,W(6,a<180?52:76,t)*dt,.09,.25,1),()=>Rt(n,{largo:o,ancho:r,beta:[.7,.45],cae:.3,copa:.2,onda:.05,pasos:9,cara:6,clase:ce.petalo,trans:.8,varia:.02,pinta:i},e));n.verticilo=3;for(let[a,o]of[[230,.17],[310,.17],[215,.12],[325,.12]]){let r=a*dt;n.tubo([[k(r)*.05,.02,I(r)*.05,.006],[k(r)*.05,o,I(r)*.05,.005],[k(r)*.02,o+.09,I(r)*.03,.005]],5,{col:"#e9e2f4",dat:[ce.petalo,.5,.2,.5]}),n.con(Re([k(r)*.02,o+.1,I(r)*.03]),()=>n.esfera(.018,7,{col:"#e6b84a",dat:[ce.polen,.1,.2,e()]}))}n.verticilo=4;for(let a=0;a<4;a++){let o=a/4*ye+.78;n.con(Re([k(o)*.026,-.36,I(o)*.026],[0,1,0],0,[.022,.036,.022]),()=>n.esfera(1,8,{col:"#7f9a4a",dat:[ce.piel,.2,.4,.5]}))}n.tubo([[0,-.36,0,.007],[0,.05,0,.006],[0,.2,-.01,.008]],6,{col:"#d9cfe9",dat:[ce.piel,.3,.4,.5]})},espiguilla(n,e,t){n.verticilo=0,n.tubo([[-.26-.02,-.62,0,.018],[-.26,-.18,0,.02]],6,{col:"#9aa860",dat:[ce.tallo,.2,.3,.5]}),n.verticilo=1;for(let o of[-1,1])for(let[r,s,l,c]of[[.62,.36,24,0],[.5,.34,12,.04]])n.con(Re([-.26+o*(.02+c),-.18,0],[o*I(W(4,l,t)*dt),k(l*dt),0],o*_e*.5,1),()=>Rt(n,{largo:r,ancho:s,beta:[.6,.9],cae:.06,copa:.8,pasos:14,cara:6,clase:ce.paralela,trans:.6,varia:.02,col:c?["#d6d59a","#efe9c0"]:["#8a9a52","#a8705a"]},e));n.verticilo=3;for(let o=0;o<6;o++){let r=o/6*ye+.3,s=W(.1,.44,t)*W(.85,1.1,e()),l=[-.26+k(r)*.26*t,.24-s*.55,I(r)*.2*t+.05];n.tubo([[-.26,.05,0,.004],[-.26+k(r)*.09,.27+.04*t,I(r)*.08,.004],[...l,.003]],4,{col:"#f3efd8",dat:[ce.petalo,.5,.2,.5]}),n.tubo([[l[0],l[1],l[2],.008],[l[0],l[1]-.05,l[2],.024],[l[0],l[1]-.2,l[2],.024],[l[0],l[1]-.24,l[2],.007]],7,{col:["#e6c04a","#c98a5a"][o%2],dat:[ce.polen,.1,.25,e()]})}let a=.34;n.verticilo=1;for(let o=0;o<5;o++){let r=o/5*ye;n.con(Re([a+k(r)*.05,-.42,I(r)*.05],[k(r)*.7,1,I(r)*.7],0,1),()=>Rt(n,{largo:.2,ancho:.8,beta:[.6,.6],cae:-.1,copa:.6,pasos:6,cara:3,clase:ce.paralela,trans:.8,col:["#e6e3b4","#f6f2d4"]},e))}n.verticilo=4,n.con(Re([a,-.3,0],[0,1,0],0,[.13,.16,.12]),()=>n.esfera(1,18,{col:(o,r)=>Ze(["#d7dc8a","#f3eeb4","#f7f2cc"],r),dat:[ce.piel,.4,.6,.5]})),n.tubo([0,.12,.3,.5,.7,.88,1].map(o=>[a+.1*I(o*4.4),-.18+.86*o-.16*o*o*o,.1*I(o*3),W(.012,.005,o)]),6,{col:(o,r)=>Ze(["#e3e6a0","#e9c9a0","#b3543a"],r),dat:[ce.petalo,.7,.4,.5]});for(let o=0;o<46;o++){let r=W(.35,1,o/46),s=o*et,l=[a+.1*I(r*4.4),-.18+.86*r-.16*r*r*r,.1*I(r*3)];n.tubo([[...l,.0018],[l[0]+k(s)*.035,l[1]+.012,l[2]+I(s)*.035,7e-4]],3,{col:"#d99a72",dat:[ce.petalo,.8,.3,e()]})}},umbela(n,e,t,i){n.verticilo=0,n.tubo([[0,-.72,0,.026],[0,-.3,0,.022],[0,-.05,0,.026]],8,{col:"#7f9a4e",dat:[ce.tallo,.2,.3,.5]}),n.verticilo=1;for(let a=0;a<9;a++){let o=a/9*ye;for(let r of[-.5,0,.5])n.con(Re([0,-.05,0],[k(o+r*.5)*1.2,.1,I(o+r*.5)*1.2],0,1),()=>Rt(n,{largo:r?.2:.3,ancho:.06,beta:[.5,1],cae:.5,pasos:6,cara:2,col:oi},e))}for(let a=0;a<i.rayos;a++){let o=(a+.5)/i.rayos,r=a*et,s=W(.16,.62,t)*ge(o,.55),l=W(.4,.5,o),c=[k(r)*s,.9-s*.45,I(r)*s],u=c.map((d,f)=>d*l/Math.hypot(...c)*1.12+(f===1?-.05:0));n.verticilo=0,n.tubo([[0,-.05,0,.007],[u[0]*.55,u[1]*.45,u[2]*.55,.0055],[...u,.006]],4,{col:"#8fa85a",dat:[ce.tallo,.3,.3,.5]});for(let d=0;d<i.flores;d++){let f=Math.sqrt((d+.5)/i.flores),p=d*et,h=[u[0]+k(p)*f*.085*W(.6,1,t),u[1]+.055-f*f*.02,u[2]+I(p)*f*.085*W(.6,1,t)];n.verticilo=0,n.tubo([[...u,.0022],[h[0],h[1]-.004,h[2],.0022]],3,{col:"#a9bb72",dat:[ce.tallo,.3,.2,.5]}),n.verticilo=2;let v=a===0&&d===0;for(let g=0;g<5;g++){let m=g/5*ye+p;n.con(Re(h,[k(m)+c[0]*.5,.35,I(m)+c[2]*.5],0,1),()=>Rt(n,{largo:.024*W(.5,1,t),ancho:.95,beta:[.9,.4],cae:.2,pasos:3,cara:2,clase:ce.petalo,trans:.8,varia:.2,col:v?["#5a1030","#7d1c48"]:["#f3f1df","#ffffff"]},e))}n.verticilo=3,n.con(Re([h[0],h[1]+.01,h[2]]),()=>n.esfera(.006,4,{col:"#e3dc9a",dat:[ce.polen,.1,.2,e()]}))}}},alcatraz(n,e,t){n.verticilo=0,n.tubo([[0,-1.2,0,.045],[0,-.5,0,.044],[0,-.05,0,.05]],9,{col:"#7f9f52",dat:[ce.tallo,.3,.5,.5]}),n.verticilo=2,n.parche(40,16,(i,a)=>{let o=(i-.5)*ye*1.12,r=ge(k((i-.5)*_e),2),s=W(.045,W(.16,.44,t)*(.72+.35*r),ge(a,1.35))*(1-.1*Math.abs(i-.5)),l=-.05+a*(.62+.34*r)-ge(a,5)*(.3-.06*r)*t,c=ge(a,7)*ge(r,12)*.2;return[I(o)*s,l+c*.35,-k(o)*(s+c)].map((u,d)=>d===2?-u:u)},{dat:[ce.petalo,.7,.45,.4],col:(i,a)=>Ze(["#a9c07a","#eef0dc","#fffdf6","#fffefa"],ge(a,.7))}),n.verticilo=3,n.torno(12,16,i=>[.042*ge(I(_e*W(.1,.97,i)),.4),.02+i*.58],{col:"#f0b51c",dat:[ce.polen,.1,.25,.5]})},paraiso(n,e,t){n.verticilo=0,n.tubo([[0,-1.3,0,.04],[0,-.3,0,.036],[.02,-.02,0,.034]],8,{col:"#76954c",dat:[ce.tallo,.2,.4,.5]}),n.verticilo=1,n.parche(10,16,(i,a)=>{let o=(i-.5)*_e*1.35,r=.07*ge(I(_e*W(.12,1,a)),.55);return[a*.95-.06,-.01+I(a*1.9)*.1-r*k(o)*.9,I(o)*r]},{dat:[ce.paralela,.3,.55,.4],col:(i,a)=>Ze(["#6f8f4b","#7f9150","#a5524b","#8d3f55"],Pe(a*.8+Math.abs(i-.5)*.7))});for(let i=0;i<4;i++){let a=.08+i*.09,o=W(8,58,i/3)*t;for(let r of[-1,0,1])n.verticilo=2,n.con(Re([a,.07,0],[I((o+(r?0:16))*dt)*-.7+.25,k(o*dt),r*.26],0,1),()=>Rt(n,{largo:.62,ancho:.17,beta:[.7,1.1],cae:.12,copa:.5,clase:ce.petalo,trans:.8,varia:.1,pinta:it({base:"#f06a10",punta:"#ffab1c"})},e));n.verticilo=3,n.con(Re([a+.02,.08,0],[I((o+34)*dt)+.15,k((o+34)*dt),0],_e/2,1),()=>Rt(n,{largo:.44,ancho:.24,beta:[.45,1.6],cae:.05,clase:ce.petalo,brillo:.5,trans:.3,pinta:it({base:"#2b2f9c",punta:"#4a63e0"})},e))}},papilionada(n,e,t,i){let a=i.bandera,o=i.corta??1,r=c=>W(14,c,t)*dt;n.verticilo=0,n.tubo([[0,-.62,-.2,.016],[0,-.3,-.1,.017],[0,-.05,-.04,.026]],7,{col:"#7d9350",dat:[ce.tallo,.2,.4,.5]}),n.verticilo=1,n.con(Re([0,-.04,-.06],[0,.35,1]),()=>n.torno(20,7,(c,u)=>[.025+.085*ge(c,.55),c*(.17+.05*ge(.5+.5*k(u*5),2))],{col:i.caliz,dat:[ce.hoja,.3,.35,.5]}));let s=(c,u,d,f,p={})=>n.con(Re([0,0,.05],c,p.g||0),()=>Rt(n,{largo:u,ancho:d,beta:[.8,.6],cae:.18,copa:.3,clase:ce.petalo,trans:.8,varia:.03,pasos:12,cara:8,pinta:it(f),...p},e));n.verticilo=2,s([0,k(r(30))*.6+I(r(a.abre))*.7,k(r(a.abre))],a.largo,a.ancho,a,{muesca:.1,copa:a.copa??.25,cae:-.3});for(let c of[-1,1])s([c*W(.1,.5,t),.02,1],i.alas.largo,i.alas.ancho,i.alas,{g:c*1.1,beta:[1.1,.5],cae:.1});n.tubo([[0,-.03,.07,.02],[0,-.075,.17*o+.03,.05*o+.012],[0,-.05,.29*o+.03,.055*o+.01],[0,.03,.37*o+.03,.032*o+.006],[0,.1*o,.39*o+.03,.006]],12,{col:i.quilla,dat:[ce.petalo,.8,.3,.5]}),n.verticilo=3;for(let c=0;c<10;c++){let u=c/10*ye,d=c?.014:.03,f=k(u)*d,p=c?I(u)*d:.032,h=i.corta?.62:.33;n.tubo([[f,p-.03,.06,.006],[f,p-.04,h*.55,.005],[f*1.4,p+.02+e()*.03,h,.004]],5,{col:"#f4eed2",dat:[ce.petalo,.5,.2,.5]}),n.tubo([[f*1.4,p+.02,h-.01,.004],[f*1.4,p+.04,h+.02,.011],[f*1.4,p+.05,h+.045,.003]],5,{col:"#e0a92e",dat:[ce.polen,.1,.2,e()]})}n.verticilo=4;let l=i.corta?.7:.36;n.tubo([[0,-.03,.06,.008],[0,-.035,l*.3,.017],[0,-.03,l*.62,.013],[0,0,l*.85,.006],[0,.07,l,.005]],7,{col:"#8fae55",dat:[ce.piel,.3,.4,.5]}),n.con(Re([0,.075,l]),()=>n.esfera(.012,8,{col:"#e8dd9a",dat:[ce.polen,.1,.5,.5]}))},orquidea(n,e,t,i){let a=c=>W(10,c,t)*dt,o=i.angosta??1,r=it(i.tinte||{base:"#e9c2ea",punta:"#c986d6",veta:.16});n.verticilo=0,n.tubo([[0,-.1,-.5,.014],[0,-.04,-.2,.016],[0,0,0,.026]],7,{col:"#8a9a5a",dat:[ce.tallo,.2,.4,.5]});let s=(c,u,d,f={})=>n.con(Re([0,0,0],[I(c*dt)*I(a(86)),k(c*dt)*I(a(86)),k(a(86))],0,1).multiply(Re([0,0,0],[0,1,0],f.g||0)),()=>Rt(n,{largo:u,ancho:d*o,beta:[.95,.85],cae:.12,copa:.2,clase:ce.petalo,trans:.8,varia:.03,pinta:r,pasos:9,cara:6,...f},e));n.verticilo=1,s(0,.5,.36),s(126,.48,.38),s(-126,.48,.38),n.verticilo=2,s(68,.5,.78,{beta:[.9,.55],onda:.06}),s(-68,.5,.78,{beta:[.9,.55],onda:.06});let l=it(i.labelo||{base:"#f2b434",garganta:"#f6d25c",punta:"#8d1c78",veta:.25,orilla:"#b13a96"});n.con(Re([0,-.02,.05],[0,-.75,.62],0,1),()=>Rt(n,{largo:.4,ancho:.95,beta:[.9,.5],cae:.6,copa:.9,onda:.12,muesca:.12,clase:ce.petalo,trans:.7,varia:.02,pinta:l,pasos:10,cara:8},e)),n.verticilo=4,n.tubo([[0,0,.01,.03],[0,.03,.09,.036],[0,.02,.15,.03],[0,0,.17,.01]],9,{col:"#f7eef4",dat:[ce.petalo,.5,.4,.5]})}};function q0(n,e,t,i={}){let a=typeof e=="string"?qm[e]:e;if(a.especial)return jm[a.especial](n,t,i.abre??1,a),n.verticilo=0,n;if(Wm(n,a,t,i),a.corona){let o=a.corona;n.verticilo=2;for(let r=0;r<o.vueltas;r++)for(let s=0;s<o.n/(i.fino<.6?2:1);s++){let l=s/(o.n/(i.fino<.6?2:1))*ye+r*.03,c=o.largo*(r?.62:1)*W(.92,1.05,t())*W(.4,1,i.abre??1),u=t()*.05,d=[0,.3,.55,.8,1].map(f=>[k(l+u*f)*(.06+c*f),.015+r*.02+I(f*_e*.8)*.045,I(l+u*f)*(.06+c*f),W(.0062,.003,f)]);n.tubo(d,4,{col:(f,p)=>Ze(o.col,p),dat:[ce.petalo,.4,.2,.5]})}n.verticilo=0}if(a.florecitas){let o=a.florecitas;n.verticilo=3;for(let r=0;r<o.n;r++){let s=r/o.n*ye+.3;n.con(Re([k(s)*.05,.02,I(s)*.05],[k(s)*.2,1,I(s)*.2]),()=>{n.torno(8,6,l=>[l<.9?W(o.radio,o.radio*1.5,l):o.boca,l*o.largo],{col:(l,c)=>Ze(o.col,ge(c,2)),dat:[ce.petalo,.5,.2,.5]})})}n.verticilo=0}return n}var j0=(n,e=.94,t={})=>(i,a)=>i.con(Re([0,0,0],[0,1,0],0,e),()=>q0(i,n,a,{sinPie:!0,fino:.8,...t}));var{araucaria:ay,helecho:oy,helechito:ud,cola:Xm}=po;var ry=(n=15,e=9)=>({tipo:"fronda",largo:1,pinnas:n,folio:{n:e},abre:70,silueta:t=>ge(Pe(1-t),.8)*Gt(-.05,.12,t)});var Da={araucaria:{...ay},braquifilum:{alto:17,semilla:57,tronco:{radio:.34,conicidad:.7,curva:.04,raiz:{sube:.8,fuera:.4,lobulos:6}},corteza:{tipo:"fibrosa",col:["#37271d","#85644c","#9c8068"],celdas:7,talla:1.1},eje:{ramas:92,base:.14,junta:.95,angulo:[66,22],largo:n=>.2*ge(I(_e*W(.24,.98,n)),.8),cae:.05,alza:.9,ramillas:9,ancho:.5,abre:40,desnuda:.18,fofo:1},hoja:{tipo:"agujas",filas:!0,largo:.12,ancho:.13,n:16,abre:22,grueso:.085,col:["#2f5538","#6f9150"],peciolo:0},ramita:{hojas:90,talla:.17,laterales:9,sub:3,madera:"#59693a",angulo:32,grueso:.016},follaje:{carta:1.15,cada:.46,max:2e3,sombra:.34}},ginkgo:{alto:17,semilla:59,tronco:{radio:.36,punta:.014,curva:.04,raiz:{sube:.8,fuera:.42,lobulos:6}},corteza:{tipo:"fisurada",col:["#40382e","#928672","#aca18d"],celdas:9,talla:1.1,liquen:.4},copa:{perfil:"huevo",radio:5,base:.2,lobulos:16,puntos:1150,finura:40,sube:.28},hoja:{tipo:"palmeada",largo:.085,col:["#3a6726","#769c40"],trans:.85,brillo:.35,peciolo:.75,cae:.3,polar:fo.ginkgo},ramita:{hojas:130,talla:.113,laterales:8,sub:2,madera:"#857863"},follaje:{carta:.95,cada:.34,madera:.08,max:2900,revuelto:1.1},caduca:!0,otono:["#f0c630","#e3ab1e"]},williamsonia:{alto:2.6,semilla:61,rigidez:.02,tronco:{alto:1,radio:.13,punta:.8,curva:.08,raiz:{sube:.8,fuera:.35,lobulos:1}},corteza:{tipo:"bases",col:["#2e261c","#7a684e","#93805f"],celdas:4,razon:.8,talla:.42},roseta:{hojas:13,angulo:[16,92],largo:1.05,ancho:.24,arco:.7,pliegue:.2,corona:.12,vence:.3,angosta:.42,secas:.08,pasos:[6,4,2],brazos:{n:3,veces:1,largo:.55,abre:46,acorta:.8,talla:.95}},hoja:{tipo:"pinnada",largo:1,foliolos:34,folio:{largo:.12,ancho:.24,beta:[.45,.5],cara:2,pasos:3,cae:.1,pliegue:.05},abre:72,silueta:n=>ge(I(_e*ge(n*.94+.05,.75)),.5),clase:ce.paralela,col:["#355c2e","#7a9c48"],nervio:"#8d8450",trans:.55,brillo:.55},flores:{siempre:.9,n:4,talla:.34,copa:.5,sube:.12,radio:.2,dibuja:j0("williamsonia")}},cicadeoidea:{alto:1.7,semilla:62,rigidez:.015,tronco:{alto:.66,radio:.36,punta:.82,curva:.02,panza:.24,raiz:{sube:.4,fuera:.12,lobulos:1}},corteza:{tipo:"bases",col:["#2b241b","#6f5d47","#8a765c"],celdas:7,razon:.8,talla:.8},roseta:{hojas:30,angulo:[8,98],largo:1.2,ancho:.24,arco:.7,pliegue:.3,corona:.2,vence:.3,angosta:.42,secas:.1,pasos:[6,4,2]},hoja:{tipo:"pinnada",largo:1,foliolos:40,folio:{largo:.125,ancho:.13,beta:[.4,.55],cara:2,pasos:3,pliegue:.1},abre:68,silueta:n=>ge(I(_e*ge(n*.94+.05,.72)),.5),clase:ce.paralela,col:["#38592f","#7f9b4d"],nervio:"#968d54",trans:.5,brillo:.6}},arborescente:{...oy,alto:6.4,semilla:63},nilsonia:{alto:1.1,semilla:65,rigidez:.03,roseta:{hojas:13,angulo:[14,78],largo:1.05,ancho:.22,arco:.6,pliegue:.22,vence:.3,angosta:.4,pasos:[6,3,2]},hoja:{tipo:"propia",largo:1,col:["#3b6a2b","#8db24c"],nervio:"#97964f",trans:.7,brillo:.5,dibuja(n,e,t){uo(n,.98,.012,e.nervio);let i=.08;for(;i<.96;){let a=W(.03,.1,t());for(let o of[-1,1]){let r=.105*ge(I(_e*Pe(.1+i*.86)),.55),s=Ze(e.col,t());n.parche(3,2,(l,c)=>[o*l*r*(1-.1*c),i+c*a*.94+l*.03,.012*l],{dat:[ce.paralela,.7,.5,t()],col:s,uv:(l,c)=>[c,l],voltea:o<0})}i+=a}}}},equisetites:{...Xm,alto:1.7,semilla:67,mata:{...Xm.mata,alto:1.7,ancho:.22,n:12,radio:.7}},coniopteris:{...ud,alto:.95,semilla:69,roseta:{hojas:12,angulo:[20,80],largo:1.05,ancho:.62,arco:.8,pliegue:.1,vence:.3,angosta:.72,pasos:[5,3,2]},hoja:{...ry(13,9),ancho:.62,col:["#3d6b2b","#94b84f"],nervio:"#77703a"}},cladophlebis:{...ud,semilla:71,hoja:{...ud.hoja,col:["#365f2a","#7ea245"]}},nenufar:{alto:.25,semilla:87,rigidez:0,flores:{siempre:1,flota:2.2,n:16,talla:.7,copa:.06,sube:.015,dibuja(n,e){let t=(i,a,o,r)=>n.con(Re([i,0,a],[k(r),0,I(r)],0,o),()=>Xr(n,{largo:1,polar:{abre:168,pasos:40,nervios:["abanico",.35],radio:s=>1-.02*k(s*8)},cae:0,col:["#3b6a2c","#7da548"],brillo:.8,trans:.4,onda:.02},e));t(-.13,-.1,.32,1),t(.22,.2,.22,3.4),t(.26,-.24,.17,5),n.con(Re([-.2,.03,.27],[0,1,0],0,.34),()=>j0("nenufar",1)(n,e))}},hoja:{}},roca:{alto:1.2,semilla:91,rigidez:0,roca:{talla:1,chata:.66},corteza:{tipo:"lisa",col:["#38342d","#6c665a","#8a8272"],celdas:7,talla:.7,liquen:.85}},arenisca:{alto:1.2,semilla:93,rigidez:0,roca:{talla:1,chata:.55},corteza:{tipo:"lisa",col:["#553a2a","#8f664a","#ac8362"],celdas:6,talla:.7,liquen:.2}},leno:{alto:1.4,semilla:95,rigidez:0,tronco:{radio:.45},leno:{largo:9,radio:.44,ramas:5},corteza:{tipo:"fibrosa",col:["#3a2f25","#857461","#9c8d77"],celdas:6,talla:1,liquen:.45}}};for(let n in La)Da[n]&&(Da[n].lejos=La[n]);function sy(n=128){let e=Ht(77),t=Array.from({length:26},()=>[Xe((e()-.5)*14),Xe((e()-.5)*14),e()*ye,.3+e()]).filter(o=>o[0]||o[1]),i=new Uint8Array(n*n*4);for(let o=0;o<n;o++)for(let r=0;r<n;r++){let s=0,l=0;for(let[c,u,d,f]of t){let p=k((c*r+u*o)/n*ye+d)*f/Math.hypot(c,u);s+=p*c,l+=p*u}i.set([128+s*13,128+l*13,0,255],(o*n+r)*4)}let a=new An(i,n,n,Dn,mn);return a.wrapS=a.wrapT=on,a.minFilter=kt,a.magFilter=qt,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var Ym;function X0(n,e,{fondo:t="#2c3a24",nivel:i=0,corre:a=[.05,.02],claro:o=[.085,.125,.068]}={}){Ym??=sy();let r=Array.from({length:6},()=>new ut(0,0,-99,0)),s=0,l={gotas:{value:r},ola:{value:Ym},alturas:{value:n.alturas},ladoT:{value:n.lado},solD:{value:e.astro||e.dir},solC:{value:e.sol.color},solI:{value:1},corre:{value:new Ye(...a)},claroA:{value:new j(...o)}},c=vi(new Pr({transparent:!0}),"agua",l,[["#include <common>",`#include <common>
varying vec3 vMu;`],["#include <begin_vertex>","vec3 transformed=position;vMu=(modelMatrix*vec4(position,1.)).xyz;"]],[["#include <common>",`#include <common>
uniform sampler2D ola,alturas;uniform vec4 gotas[6];uniform float ladoT,tiempo,solI;uniform vec3 solD,solC,cieloA,sueloA,ojo,claroA;uniform vec2 corre;varying vec3 vMu;`+ii],["#include <map_fragment>",`vec2 pA=vMu.xz;float hA=texture2D(alturas,pA/ladoT+.5).r,pr=vMu.y-hA;if(pr<-.05)discard;vec3 ve=normalize(ojo-vMu);float dA=distance(ojo,vMu);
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
 diffuseColor=vec4(co,mix(.18,.96,smoothstep(.0,1.15,pr)));diffuseColor.a=max(diffuseColor.a*step(0.,pr),es*step(0.,pr));`]]),u=new nt(new xn(n.lado,n.lado).rotateX(-_e/2),c);return u.position.y=i,u.renderOrder=5,u.frustumCulled=!1,u.userData.uniforms=l,u.userData.gota=(d,f,p=1)=>r[s=(s+1)%6].set(d,f,sn.tiempo.value,p),u.userData.libera=()=>(u.geometry.dispose(),c.dispose()),u}var ly={esfera:n=>Et(Le(0,1-ge(2*n-1,2))),domo:n=>ge(Le(0,1-ge(n,2.4)),.5)*Gt(-.02,.1,n+.04),huevo:n=>ge(I(_e*ge(Pe(n),.72)),.7),parasol:n=>ge(Pe(n),.55)*Et(Le(0,1-ge(n,5))),abanico:n=>(.25+.75*ge(n,.8))*Et(Le(0,1-ge(n,7))),columna:n=>ge(I(_e*Pe(n*.94+.05)),.35)};function cy(n,e){let t=n.copa,i=n.alto,a=t.radio,o=t.base*i,r=i-o,s=i/(t.finura||40),l=ly[t.perfil||"esfera"],c=T=>a*l(Pe((T-o)/r)),u=[],d=[];for(let T=0,U=0;T<(t.lobulos??9)&&U<400;U++){let O=W(.12,.9,ge(e(),.8)),H=T*et+e()*.8,X=W(.42,.72,e())*(O>.8?.4:1),q=o+O*r,Z=[k(H)*c(q)*X,q,I(H)*c(q)*X],Q=a*W(.36,.54,e())*(t.lobulo??1);d.some(se=>Gi(fn(se.p,Z))<(se.k+Q)*.46)||(d.push({p:Z,k:Q}),T++)}let f=n.semilla||1,p=(T,U)=>.55*I(3*T+f+U*4)+.45*I(5*T+f*1.7-U*7)-.25,h=t.puntos||900;for(let T=0,U=0;T<h&&U<h*40;U++){let O;if(d.length){let H=d[Mt(e()*d.length)],X=e()*2-1,q=e()*ye,Z=Et(1-X*X),Q=H.k*ge(W(t.hueco??.28,1,e()),1/3);if(O=[H.p[0]+k(q)*Z*Q,H.p[1]+X*Q*(t.chato??.72),H.p[2]+I(q)*Z*Q],O[1]<o*.96||O[1]>i||Vt(O[0],O[2])>c(O[1])*(1.06+(t.rota?t.rota*p(Math.atan2(O[2],O[0]),(O[1]-o)/r):0)))continue}else{let H=o+e()*r,X=e()*ye,q=c(H)*Et(W(t.hueco??.15,1,e()));if(e()>ge(c(H)/a,2)+.05)continue;O=[k(X)*q,H,I(X)*q]}u.push(O),T++}let v=[],g=[],m=(T,U)=>(v.push(T),g.push(U),v.length-1),b=(e()-.5)*(n.tronco.curva??.08)*i,M=(e()-.5)*(n.tronco.curva??.08)*i,w=e()*ye,_=t.horqueta?o*t.horqueta.desde:o,y=m([0,0,0],-1),x=T=>{let U=T/i;return[b*U*(1+.6*I(U*5+w)),T,M*U*(1+.6*k(U*4+w))]},A=Le(3,Xe(_/s));for(let T=1;T<=A;T++)y=m(x(_*T/A),y);let F=[];if(t.horqueta){let{n:T,abre:U}=t.horqueta,O=e()*ye;for(let H=0;H<T;H++){let X=O+H*ye/T+(e()-.5)*.6,q=U*dt*W(.7,1.15,e()),Z=(o-_)*W(.95,1.35,e())+s*2,Q=Le(3,Xe(Z/s)),se=t.horqueta.pie?m(Ie(v[y],[k(X),0,I(X)],t.horqueta.pie*W(.6,1.2,e())),y):y;for(let ne=1;ne<=Q;ne++){let Ae=ne/Q,Be=q*(1-.45*Ae);se=m(Ie(v[se],[k(X)*I(Be),k(Be),I(X)*I(Be)],Z/Q),se)}F.push(se)}}else F.push(y);let L=u.length,E=new Int32Array(L).fill(-1),D=new Float64Array(L).fill(1e18),S=new Uint8Array(L).fill(1),C=ge((t.alcance??9)*s,2),R=ge((t.llega??1.9)*s,2),P=0,N=()=>{let T=Le(P,Ka(A*.6)),U=new Float64Array(Le(0,v.length-T)*3);for(let O=T,H=0;O<v.length;O++)for(let X=0;X<3;X++)U[H++]=v[O][X];for(let O=0;O<L;O++){if(!S[O])continue;let[H,X,q]=u[O],Z=D[O],Q=E[O];for(let se=0,ne=T;se<U.length;se+=3,ne++){let Ae=U[se]-H,Be=U[se+1]-X,te=U[se+2]-q,ue=Ae*Ae+Be*Be+te*te;ue<Z&&(Z=ue,Q=ne)}D[O]=Z,E[O]=Q,Z<R&&(S[O]=0)}P=v.length};N();let V=new Map;for(let T=0;T<220&&v.length<(t.tope||4200);T++){let U=new Map,O=T<30?1e18:C;for(let X=0;X<L;X++){if(!S[X]||D[X]>O)continue;let q=E[X],Z=ft(fn(u[X],v[q])),Q=U.get(q);Q?(Q[0]+=Z[0],Q[1]+=Z[1],Q[2]+=Z[2]):U.set(q,Z)}if(!U.size)break;let H=0;for(let[X,q]of U){let Z=g[X]<0?[0,1,0]:ft(fn(v[X],v[g[X]])),Q=ft(q);Q=ft([Q[0]+Z[0]*(t.inercia??.35)+(e()-.5)*.3,Q[1]+Z[1]*(t.inercia??.35)+(t.sube??.12)+(e()-.5)*.3,Q[2]+Z[2]*(t.inercia??.35)+(e()-.5)*.3]);let se=Ie(v[X],Q,s),ne=V.get(X)||[];ne.some(Ae=>Gi(fn(v[Ae],se))<s*.45)||(ne.push(m(se,X)),V.set(X,ne),H++)}if(!H)break;N()}return uy(v,g,n,e)}function uy(n,e,t,i){let a=n.length,o=n.map(()=>[]);for(let p=1;p<a;p++)o[e[p]].push(p);for(let p=0;p<2;p++)for(let h=a-1;h>0;h--){if(!o[h].length||e[h]<0)continue;let v=n[e[h]],g=n[o[h][0]];for(let m of[0,1,2])n[h][m]=W(n[h][m],(v[m]+g[m])/2,.4)}let r=new Float64Array(a);for(let p=a-1;p>=0;p--)r[p]=o[p].length?o[p].reduce((h,v)=>h+r[v],0):1;let s=t.tronco.radio,l=t.tronco.punta??.012,c=t.copa.reparto??2.15,u=p=>s*ge(r[p]/r[0],1/c),d=[],f=[[0,-1,0,0]];for(;f.length;){let[p,h,v,g]=f.pop(),m={p:[],s:[],nivel:g},b=v,M=p;for(h>=0&&(m.p.push([...n[h],rt(u(p)*1.25,u(h))]),m.s.push(b),b+=Gi(fn(n[p],n[h])));m.p.push([...n[M],u(M)]),m.s.push(b),!!o[M].length;){let _=[...o[M]].sort((y,x)=>r[x]-r[y]);for(let y of _.slice(1))f.push([y,M,b,g+1]);b+=Gi(fn(n[_[0]],n[M])),M=_[0]}let w=m.s[m.s.length-1]-v||1;for(let _=0;_<m.p.length;_++){let y=(m.s[_]-v)/w;m.p[_][3]=W(m.p[_][3],rt(l,m.p[_][3]),ge(y,g?1.6:3)),_&&(m.p[_][3]=Le(m.p[_][3],m.p[_-1][3]-(g?.1:.16)*(m.s[_]-m.s[_-1])))}if(!g&&t.tronco.panza){let _=rt(m.p[m.p.length-1][1],t.copa.base*t.alto);for(let y of m.p)y[3]*=1+t.tronco.panza*I(_e*Pe(y[1]/_))}d.push(m)}return{tallos:d,brotes:Zm(d,t,i)}}function Zm(n,e,t){let i=[],a=e.follaje?.madera??.05,o=e.follaje?.cada??.5;for(let{p:r,s}of n){let l=t()*o;for(let c=1;c<r.length;c++){let u=c===r.length-1;if(r[c][3]>a&&!u)continue;let d=ft(fn(r[c],r[c-1])),f=Gi(fn(r[c],r[c-1]));for(l-=f;l<0;){let p=Pe(1+l/f);i.push({p:[0,1,2].map(h=>W(r[c-1][h],r[c][h],p)),d,s:W(s[c-1],s[c],p),fin:!1}),l+=o*(.7+.6*t())}u&&i.push({p:r[c].slice(0,3),d,s:s[c],fin:!0})}}return i}function fy(n,e){let t=n.eje,i=n.alto,a=n.tronco.radio,o=[],r=[],s=26,l=(e()-.5)*(n.tronco.curva??.03)*i,c=(e()-.5)*(n.tronco.curva??.03)*i,u=e()*ye,d=m=>[l*m*m+.004*i*I(m*9+u),m*i,c*m*m+.004*i*k(m*8+u)],f=m=>Le(a*ge(1-m,n.tronco.conicidad??.85),.012),p={p:[],s:[],nivel:0};for(let m=0;m<=s;m++){let b=ge(m/s,.92);p.p.push([...d(b),f(b)]),p.s.push(b*i)}o.push(p);let h=t.ramas,v=t.verticilo||0,g=t.base??.12;for(let m=0;m<h;m++){let b=v?Mt(m/v)/Ka(h/v):m/h,M=W(g,.985,ge(b,t.junta??.9))+(e()-.5)*(v?.006:.012),w=v?m%v/v*ye+Mt(m/v)*1.1+(e()-.5)*.35:m*et+(e()-.5)*.4,_=(M-g)/(1-g),y=i*t.largo(_)*W(.82,1.12,e());if(y<.08||t.falta&&e()<t.falta*(1-_))continue;let x=W(t.angulo[0],t.angulo[1],_)*dt+(e()-.5)*.14,A=d(M),F=[k(w),0,I(w)],L=[],E=[],D=7,S=rt(f(M)*.62,y*(t.robusta??.014)+.008),C=A,R=M*i;for(let H=0;H<=D;H++){let X=H/D,q=x+(t.cae??.25)*I(X*_e*.62)-(t.alza??.35)*X*X;if(H){let Z=[F[0]*I(q),k(q),F[2]*I(q)];C=Ie(C,Z,y/D),R+=y/D}L.push([...C,Le(S*(1-X*.86),.005)]),E.push(R)}o.push({p:L,s:E,nivel:1});let P=H=>{let X=Pe(H)*D,q=rt(D-1,Mt(X)),Z=L[q],Q=L[q+1];return[[0,1,2].map(se=>W(Z[se],Q[se],X-q)),ft(fn(Q,Z)),W(E[q],E[q+1],X-q)]},N=Le(2,Xe((t.ramillas??10)*ge(y/(i*.2),.7))),V=t.ancho??.42;for(let H=0;H<N;H++){let X=W(t.desnuda??.2,.97,(H+.5)/N),[q,Z,Q]=P(X),se=H%2?1:-1,ne=y*V*ge(1-X*.8,.8)*W(.75,1.15,e()),Ae=ft(yn([0,1,0],Z)),Be=(t.abre??55)*dt,te=ft(Ie(Ie(Z.map(Se=>Se*k(Be)),Ae,se*I(Be)),[0,1,0],(e()-.5)*(t.fofo??.25)-(t.pende??.05)));if(ne>.5&&!t.sinRamillas){let Se=[0,.5,1].map(xe=>[...Ie(Ie(q,te,ne*xe),[0,1,0],-(t.pende??.05)*ne*xe*xe),W(rt(.018,S*.5),.004,xe)]);o.push({p:Se,s:[Q,Q+ne*.5,Q+ne],nivel:2})}let ue=Le(1,Xe(ne/(n.follaje.cada??.6)));for(let Se=0;Se<ue;Se++)r.push({p:Ie(Ie(q,te,ne*Se/ue),[0,1,0],-(t.pende??.05)*ne*ge(Se/ue,2)),d:te,s:Q+ne*Se/ue,fin:Se===ue-1,plano:t.plano})}let[T,U,O]=P(.94);r.push({p:T,d:U,s:O,fin:!0,plano:t.plano})}return r.push({p:d(.97),d:[0,1,0],s:i*.97,fin:!0},{p:d(.9),d:[.1,1,.1],s:i*.9,fin:!0}),{tallos:o,brotes:r}}function dy(n,e){let t=n.roseta,i=n.tronco?.alto??0,a=[],o=[],r=(e()-.5)*2*(n.tronco?.curva??.1)*i,s=(e()-.5)*2*(n.tronco?.curva??.1)*i,l=d=>[r*ge(d,1.7),d*i,s*ge(d,1.7)],c=[[l(1),ft([r*.8,i||1,s*.8]),1,i]];if(i>.05){let d=[],f=[];for(let p=0;p<=14;p++){let h=p/14;d.push([...l(h),n.tronco.radio*W(1,n.tronco.punta??.72,h)*(1+(n.tronco.panza??0)*I(h*_e))]),f.push(h*i)}a.push({p:d,s:f,nivel:0})}if(t.brazos){c.length=0;let d=(f,p,h,v,g,m)=>{let b=m?t.brazos.n:0,M=Ie(f,p,h);a.push({p:[0,.35,.7,1].map(y=>[...Ie(Ie(f,p,h*y),[0,1,0],.12*h*y*y),v*W(1,.8,y)]),s:[0,.35,.7,1].map(y=>g+h*y),nivel:t.brazos.veces-m+1});let w=Ie(M,[0,1,0],.12*h);if(!b)return c.push([w,ft(Ie(p,[0,1,0],.5)),t.brazos.talla??1,g+h]);let _=e()*ye;for(let y=0;y<b;y++){let x=_+y*ye/b+(e()-.5)*.5,A=(t.brazos.abre??38)*dt*W(.75,1.2,e()),F=Qa(p),L=yn(p,F);d(w,ft(Ie(Ie(p.map(E=>E*k(A)),F,I(A)*k(x)),L,I(A)*I(x))),h*(t.brazos.acorta??.72),v*.78,g+h,m-1)}};d(l(1),[0,1,0],t.brazos.largo,n.tronco.radio*(n.tronco.punta??.72),i,t.brazos.veces)}let u=t.brazos?0:.8*(n.tronco?.radio??0);for(let[d,f,p,h]of c){let v=t.hojas,g=Qa(f),m=yn(f,g);for(let b=0;b<v;b++){let M=b/Le(1,v-1),w=b*(t.giro?t.giro*dt:et)+(e()-.5)*.2,_=W(t.angulo[0],t.angulo[1],ge(M,t.reparto??.9))*dt+(e()-.5)*.12,y=Ie(g.map(F=>F*k(w)),m,I(w)),x=t.largo*p*(t.crece?t.crece(M):W(.8,1,I(_e*rt(1,M+.25))))*W(.9,1.08,e()),A=Ie(Ie(d,f,-(t.corona??.12)*M*(n.tronco?.radio??.1)*6-u),y,(n.tronco?.radio??.03)*.6);o.push({b:A,fuera:ft(y),dir:f,inc:_,L:x,W:x*t.ancho,arco:(t.arco??1)*W(.8,1.2,e()),t:M,s:h,seca:t.secas&&M>1-t.secas})}}return{tallos:a,brotes:[],frondas:o}}function hy(n,e){let t=n.varas,i=n.tronco.radio,a=[];for(let o=0;o<t.n;o++){let r=Et((o+.5)/t.n),s=o*et+(e()-.5)*.5,l=(t.abre??20)*dt*W(.35,1.1,r)+(e()-.5)*.08,c=n.alto*W(t.corta??.75,1,e()),u=t.tramos??9,d=[],f=[],p=[k(s)*(t.radio??.1)*r,0,I(s)*(t.radio??.1)*r],h=s;for(let v=0;v<=u;v++){let g=v/u;if(v){let m=l+(t.arco??0)*g*g;h+=(e()-.5)*(t.tuerce??.25),p=Ie(p,[k(h)*I(m),k(m),I(h)*I(m)],c/u)}d.push([...p,i*W(1,t.punta??.4,g)*W(.85,1.1,o*.37%1)]),f.push(c*g)}a.push({p:d,s:f,nivel:0});for(let v=0;v<(t.ramas??0);v++){let g=W(t.desde??.3,.97,(v+e()*.7)/t.ramas),m=rt(u-.001,g*u),b=d[Mt(m)],M=d[Mt(m)+1],w=[0,1,2].map(F=>W(b[F],M[F],m%1)),_=v*et+s,y=(t.lado??50)*dt,x=n.alto*(t.largo??.16)*W(1,.45,(g-(t.desde??.3))/.7)*W(.8,1.2,e()),A=F=>[...Ie(Ie(w,[k(_)*I(y),k(y),I(_)*I(y)],x*F),[0,1,0],-(t.pende??0)*x*F*F),W(b[3]*.4,.003,F)];a.push({p:[0,.33,.66,1].map(A),s:[0,.33,.66,1].map(F=>c*g+x*F),nivel:1})}}return{tallos:a,brotes:Zm(a,n,e)}}function py(n,e){let t=n.mata,i=[];for(let a=0;a<t.n;a++){let o=a*et+e()*.7,r=(t.radio??.3)*Et((a+.3*e())/t.n),s=(t.abre??12)*dt*(r/(t.radio||1))+(e()-.5)*.12,l=t.alto*W(.72,1.1,e()),c=Mt(e()*(t.dibujos??2));i.push({p:[k(o)*r,0,I(o)*r],d:ft([k(o)*I(s),k(s),I(o)*I(s)]),giro:e()*_e,h:l,w:l*t.ancho,cual:c,az:e()})}return{tallos:[],brotes:[],pies:i}}function my(n,e){let{largo:t,radio:i,ramas:a=4}=n.leno,o=[],r=[],s=e()*ye,l=[];for(let c=0;c<=12;c++){let u=c/12,d=rt(1,rt(u,1-u)*16+.12);o.push([(u-.5)*t,i*.62+I(u*4+s)*i*.12,I(u*3+s)*t*.02,i*W(1,.66,u)*d]),r.push(u*t)}l.push({p:o,s:r,nivel:1});for(let c=0;c<a;c++){let u=W(.3,.9,e()),d=W(.2,_e-.2,e()),f=i*W(.8,3,e()),p=o[Xe(u*12)],h=ft([.7,I(d),k(d)]);l.push({p:[0,.5,1].map(v=>[...Ie(p.slice(0,3),h,f*v),i*.24*W(1,.5,v)]),s:[0,f/2,f],nivel:2})}return{tallos:l,brotes:[]}}function gy(n,e,t){let i=e.flores,a=[],o=(r,s,l,c=1,u=t())=>a.push({p:r,n:ft(s),t:i.talla*c*W(.8,1.15,t()),s:l,az:u});if(i.flota)for(let r=0;r<i.n;r++){let s=r*et,l=i.flota*Et((r+.4*t())/i.n);o([k(s)*l,(i.sube??.03)+.012*t(),I(s)*l],[(t()-.5)*.12,1,(t()-.5)*.12],0)}else if(n.pies)for(let r of n.pies)t()<(i.n??1)&&o(Ie(r.p,r.d,r.h*(i.alto??.97)),Ie(Ie(r.d,[k(r.giro),0,I(r.giro)],i.lado??.3),[0,1,0],i.arriba??.2),0,1,r.az);else if(n.frondas){let r=n.frondas[0];for(let s=0;s<i.n;s++){let l=s*et,c=[k(l),0,I(l)];o(Ie(Ie(r.b,r.dir,i.sube??.1),c,s?i.radio??.12:0),Ie([0,1,0],c,s?.7:0),0)}}else{let r=n.brotes.filter(l=>l.fin),s=[0,1,2].map(l=>r.reduce((c,u)=>c+u.p[l],0)/Le(1,r.length));for(let l=0;l<i.n&&r.length;l++){let c=r[Mt(t()*r.length)],u=ft(fn(c.p,s));o(Ie(c.p,ft(Ie(c.d,u,.6)),(e.follaje?.carta??1)*(i.lejos??.62)),Ie(Ie(u,[0,1,0],i.arriba??.75),c.d,.4),c.s)}}n.flores=a}var fd=(n,e=1)=>{let t=Ht(e*7919+(n.semilla||1)),i=n.mata?py(n,t):n.copa?cy(n,t):n.eje?fy(n,t):n.roseta?dy(n,t):n.varas?hy(n,t):n.leno?my(n,t):{tallos:[],brotes:[]};return n.flores&&gy(i,n,t),i},Jm=[{lados:1,minimo:0,cartas:1,crece:1,cruce:2},{lados:.62,minimo:.022,cartas:.42,crece:1.5,cruce:1},{lados:.4,minimo:.05,cartas:.13,crece:2.5,cruce:1}];function $m(n,e,t=0){let i=Jm[t],a=[],o=[],r=[],s=[],l=[],c=[],u=Le(...n.tallos.map(p=>p.s[p.s.length-1]),.01),d=e.tronco?.raiz??{sube:1.1,fuera:.55,lobulos:5};for(let[p,{p:h,s:v,nivel:g}]of n.tallos.entries()){if(h[0][3]<i.minimo&&g)continue;let m=[0];for(let F=1;F<h.length-1;F++){let L=h[m[m.length-1]],E=ft(fn(h[F],L)),D=ft(fn(h[F+1],h[F])),S=Gi(fn(h[F],L));(Fo(E,D)<1-.006*(1+t*3)||Xt(h[F][3]-L[3])>L[3]*(.16+t*.12)||S>(g?14+t*12:5)*h[F][3]*2||!g&&h[F][1]<h[0][3]*6)&&m.push(F)}m.push(h.length-1);let b=h[0][3],M=Le(3,Xe((g?Pe(4+b*34,4,10):Pe(12+b*10+(d.lobulos||0)*1.6,10,b>1.4?46:30))*i.lados)),w=a.length/3,_=Le(1,Xe(ye*b/(e.corteza?.talla??.9))),y=g?0:.25+b*.3,x=Qa(ft(fn(h[m[1]],h[0]))),A=0;for(let F=0;F<m.length;F++){let L=m[F],E=h[L],D=ft(fn(h[m[rt(m.length-1,F+1)]],h[m[Le(0,F-1)]]));x=ft(fn(x,D.map(C=>C*Fo(x,D))));let S=yn(D,x);F&&(A+=Vt(Gi(fn(E,h[m[F-1]])),E[3]-h[m[F-1]][3]));for(let C=0;C<=M;C++){let R=C/M*ye,P=E[3],N=0;if(!g&&t<3){let U=E[1]/(b*d.sube*2.2),O=ge(.5+.5*k(R*(d.lobulos||5)+1.7*I(R*2+p)),d.filo??1.3);N=Uo(-U)*d.fuera*(.35+.95*O),P*=1+N+(e.tronco.acanala||0)*(O-.5)*Uo(-U*.12)}let V=Ie(x.map(U=>U*k(R)),S,I(R));a.push(E[0]+V[0]*P,E[1]+V[1]*P-(F?0:y),E[2]+V[2]*P);let T=ft([V[0],V[1]+N*.35,V[2]]);o.push(Xe(T[0]*127),Xe(T[1]*127),Xe(T[2]*127),0),r.push(C/M*_,(A-(F?0:y))/(e.corteza?.talla??.9)),s.push(Xe(255*v[L]/u),Xe(255*Pe(E[3]/(e.tronco?.radio||.1))),Xe(255*(p*.37%1)),g?Xe(255*Gt(0,.35,F/(m.length-1))*.5+127):255),l.push(E[0],E[1],E[2])}}for(let F=0;F<m.length-1;F++)for(let L=0;L<M;L++){let E=w+F*(M+1)+L,D=E+M+1;c.push(E,E+1,D,E+1,D+1,D)}}if(!a.length)return null;let f=new St;return f.setAttribute("position",new je(Float32Array.from(a),3)),f.setAttribute("normal",new je(Int8Array.from(o),4,!0)),f.setAttribute("uv",new je(Float32Array.from(r),2)),f.setAttribute("vida",new je(Uint8Array.from(s),4,!0)),t||f.setAttribute("eje",new je(Float32Array.from(l),3)),f.setIndex(new je(a.length/3>65535?Uint32Array.from(c):Uint16Array.from(c),1)),f}function Km(n,e,t=0,i=1,a=0,o=0){let r=Jm[t],s=Ht(i*31+5+t),l=e.follaje||{},c=Le(...n.tallos.map(E=>E.s[E.s.length-1]),.01),u=[],d=[],f=[],p=[],h=[],v=[],g=n.brotes,m=[],b=g.length?g.map(E=>E.p):(n.frondas||n.pies||n.flores||[]).map(E=>E.L?Ie(E.b,E.fuera,E.L*.5):E.p),M=[0,1,2].map(E=>b.reduce((D,S)=>D+S[E],0)/Le(1,b.length)),w=[0,1,2].map(E=>Le(.1,Et(b.reduce((D,S)=>D+(S[E]-M[E])**2,0)/Le(1,b.length))*1.9));M[1]-=w[1]*.35;let _=Le(.05,g.length?(l.carta??1)*r.crece*1.6:0,...(n.frondas||[]).map(E=>Le(E.L,E.W*1.6)*1.15),...(n.pies||[]).map(E=>Le(E.h,E.w*2)*1.2),...(n.flores||[]).map(E=>E.t*1.3)),y=(E,D,S,C,R,P,N,V,T)=>(u.push(...E),d.push(Xe(D[0]/_*32767),Xe(D[1]/_*32767),Xe(D[2]/_*32767),0),f.push(Xe(S[0]*127),Xe(S[1]*127),Xe(S[2]*127),0),p.push(Xe(C*255),Xe(R*255),Xe(P*255),Xe(N*255)),h.push(Xe(255*Pe(V/c)),T,Xe(s()*255),0),u.length/3-1),x=(E,D)=>E.map(S=>S.az).sort((S,C)=>S-C)[Le(Math.min(2,E.length),Math.ceil(D*E.length))-1]??0;if(n.pies&&t>=(e.mata.desde||0)){let E=n.pies.length<6,D=t&&x(n.pies,E?[1,1,.62][t]:[1,.62,.36][t]);for(let S of n.pies){if(t&&S.az>D)continue;let C=t?n.pies.length<4||E&&t<2?2:1:e.mata.cruce??1,R=t>1?1:2;for(let P=0;P<C;P++){let N=S.giro+P*_e/C,V=S.w/2*(E?[1,1.1,1.35]:[1,1.25,1.6])[t],T=[k(N),0,I(N)];T=ft(fn(T,S.d.map(H=>H*Fo(T,S.d))));let U=yn(T,S.d),O;for(let H=0;H<=R;H++){let X=H/R,q=Ie(S.d.map(Q=>Q*X*S.h),U,(e.mata.dobla??.12)*S.h*X*X),Z=[-1,1].map(Q=>y(S.p,Ie(q,T,Q*V),ft(Ie(Ie([0,1,0],U,.35),T,Q*.3)),.5+Q*.5,X,W(e.mata.sombra??.5,1,X),S.az,0,S.cual));O&&v.push(O[0],O[1],Z[0],O[1],Z[1],Z[0]),O=Z}}}}if(n.frondas)for(let[E,D]of n.frondas.entries()){if(t&&n.frondas.length>9&&(t>1?E%2:E%4===3))continue;let S=(e.roseta.pasos||[9,5,3])[t],C=n.frondas.length>9?[1,1.16,1.42][t]:1,R=s(),P=ft(yn(D.dir,D.fuera)),N=e.roseta.pliegue??.3,V=D.seca?1:0,T=[0,0,0],U=[];for(let O=0;O<=S;O++){let H=O/S,X=D.inc+D.arco*ge(H,e.roseta.dobla??1.5)*(D.inc>1.9?.25:1),q=Ie(D.dir.map(Ae=>Ae*k(X)),D.fuera,I(X)),Z=ft(Ie(D.dir.map(Ae=>Ae*I(X)),D.fuera,-k(X)));O&&(T=Ie(T,q,D.L/S));let Q=D.W/2*C,se=t<2?[-1,0,1]:[-1,1],ne=se.map(Ae=>{let Be=Ie(Ie(T,P,Ae*Q*(1-N*.35)),Z,Xt(Ae)*Q*N*(e.roseta.pliega??1)*(1-1.6*H*(e.roseta.vence??.4)));return y(D.b,Be,ft(Ie(Z,P,-Ae*N*.9)),.5+Ae*.5,H,W(.55,1,H)*(D.seca?.6:1),R,D.s,V)});if(O)for(let Ae=0;Ae<se.length-1;Ae++)v.push(U[Ae],U[Ae+1],ne[Ae],U[Ae+1],ne[Ae+1],ne[Ae]);U=ne}}if(g.length){let E=(l.max??1700)*r.cartas,D=g.length*(l.dobles??1),S=rt(1,E/D),C=(l.carta??1)*(l.justo?rt(r.crece,1.12*Et(rt(1,(l.max??1700)/D)/S)):r.crece);for(let R of g)for(let P=0;P<(l.dobles??1);P++)s()>S*(R.fin?1.25:.9)||m.push([R,C*W(.78,1.16,s())*(R.fin?1:.88)]);for(let[R,P]of m){let N=[0,1,2].map(q=>(R.p[q]-M[q])/w[q]),V=ft(N.map((q,Z)=>q/w[Z])),T=Gi(N),U=ft(Ie(Ie(R.d,V,l.afuera??.35),[0,1,0],l.sube??.1).map(q=>q+(s()-.5)*(l.revuelto??.7))),O=W(l.sombra??.42,1,Gt(.3,1.25,T))*W(.78,1,Gt(-1,.7,N[1])),H=s(),X=R.plano?1:r.cruce;for(let q=0;q<X;q++){let Z=ft(yn(U,R.plano?[0,1,0]:[s()-.5,s()-.5,s()-.5]));R.plano&&(Z=qp(Z,U,(s()-.5)*.7)),q&&(Z=ft(yn(U,Z)));let Q=yn(Z,U),se=Fo(Q,Ie(V,[0,1,0],.4))<0?Q.map(xe=>-xe):Q,ne=P*(l.proporcion??1)/2,Ae=(l.cuelga??.16)*P,Be=t?1:2,te=(xe,Ve)=>ft(Ie(Ie(Ie(V,se,l.plana??.55),Z,xe*.35),U,(Ve-.5)*.35)),ue=-(l.mete??.12)*P,Se;for(let xe=0;xe<=Be;xe++){let Ve=xe/Be,Ue=Ie(Ie(U.map(Fe=>Fe*(Ve*P+ue)),[0,1,0],-Ae*Ve*Ve),se,-.1*P*Ve*(1-Ve)),We=[-1,1].map(Fe=>y(R.p,Ie(Ue,Z,Fe*ne),te(Fe,Ve),.5+Fe*.5,Ve,O,H,R.s,t>1?o:0));Se&&v.push(Se[0],Se[1],We[0],Se[1],We[1],We[0]),Se=We}}}}let A=n.pies||e.flores?.flota,F=t&&n.flores?x(n.flores,(e.flores.flota?[1,.8,.5]:n.pies?n.pies.length<6?[1,1,.62]:[1,.62,.36]:[1,.5,.22])[t]):1;for(let E of n.flores||[]){if(t<(e.flores.desde||0)||t&&E.az>F)continue;let D=[4,2,1][t],S=E.t/2*(A?[1,1.12,1.35]:[1,1.35,1.9])[t],C=Qa(E.n),R=yn(E.n,C),P=E.az*ye,N=Ie(C.map(U=>U*k(P)),R,I(P)),V=yn(E.n,N),T=u.length/3;for(let U=0;U<=D;U++)for(let O=0;O<=D;O++){let H=O/D*2-1,X=U/D*2-1,q=H*H+X*X,Z=y(E.p,Ie(Ie(Ie([0,0,0],N,H*S),V,X*S),E.n,(e.flores.copa??.25)*S*(q-.5)),ft(Ie(Ie(E.n,N,H*.35),V,X*.35)),O/D,U/D,1,E.az,E.s,a);h[Z*4+3]=255}for(let U=0;U<D;U++)for(let O=0;O<D;O++){let H=T+U*(D+1)+O;v.push(H,H+1,H+D+1,H+1,H+D+2,H+D+1)}}if(!v.length)return null;let L=new St;return L.setAttribute("position",new je(Float32Array.from(u),3)),L.setAttribute("fuera",new je(Int16Array.from(d),4,!0)),L.setAttribute("normal",new je(Int8Array.from(f),4,!0)),L.setAttribute("uvH",new je(Uint8Array.from(p),4,!0)),L.setAttribute("vida",new je(Uint8Array.from(h),4,!0)),L.setIndex(new je(u.length/3>65535?Uint32Array.from(v):Uint16Array.from(v),1)),L.userData.tam=_,L}function Qm(n,e,t){let{talla:i,chata:a=.62,filo:o=.5}=n.roca,r=Ht((n.semilla||1)*31+t*977),s=[34,18,9][e],l=[20,11,6][e],c=Array.from({length:15},()=>{let w=r()*ye,_=r()*1.6-.6,y=Math.sqrt(Le(0,1-_*_));return[k(w)*y,_,I(w)*y,W(.5,.86,r())]}),u=[r()*9,r()*9,r()*9],d=[],f=[],p=[],h=[],v=[],g=[];for(let w=0;w<=l;w++)for(let _=0;_<=s;_++){let y=_%s/s*ye,x=w/l*_e,A=[k(y)*I(x),k(x),I(y)*I(x)],F=1,L=null;for(let[D,S,C,R]of c){let P=A[0]*D+A[1]*S+A[2]*C;P>R&&R/P<F&&(F=R/P,L=[D,S/a,C])}F*=1+.045*I(A[0]*5+u[0])*k(A[2]*6+u[1])+.022*I(A[1]*13+A[0]*11+u[2]),v.push(L);let E=[A[0]*F*i,(A[1]*F*a+a*.42)*i,A[2]*F*i*.84];d.push(...E),f.push(_/s*Le(1,Xe(i*2.2)),w/l*Le(1,Xe(i*1.4))),p.push(0,255,Xe(255*r()),Xe(255*W(.45,1,Le(0,Math.min(1,E[1]/(i*.4)))))),h.push(0,0,0)}for(let w=0;w<l;w++)for(let _=0;_<s;_++){let y=w*(s+1)+_,x=y+s+1;g.push(y,y+1,x,y+1,x+1,x)}let m=new St;m.setAttribute("position",new je(Float32Array.from(d),3)),m.setIndex(new je(Uint16Array.from(g),1)),m.computeVertexNormals();let b=m.attributes.normal.array,M=new Int8Array(b.length/3*4);for(let w=0;w<=l;w++){let _=w*(s+1)*3,y=_+s*3;for(let x=0;x<3;x++)b[_+x]=b[y+x]=b[_+x]+b[y+x]}for(let w=0;w<b.length/3;w++){let _=Vt(b[w*3],b[w*3+1],b[w*3+2])||1,y=v[w],x=y?Vt(...y):1,A=[0,1,2].map(L=>b[w*3+L]/_*(y?.35:1)+(y?y[L]/x*.65:0)),F=Vt(...A)||1;for(let L=0;L<3;L++)M[w*4+L]=Xe(A[L]/F*127)}return m.setAttribute("normal",new je(M,4,!0)),m.setAttribute("uv",new je(Float32Array.from(f),2)),m.setAttribute("vida",new je(Uint8Array.from(p),4,!0)),e||m.setAttribute("eje",new je(Float32Array.from(h),3)),m}var dd=["madera","follaje","solido"];function*vy(n,e,t,i){let a=new Kn;return yield"pesa",n.cuerpo(a,Ht((n.semilla||1)*53+i*7),t,e),yield"pesa",a.idx.length?a.geometria({verticilos:!0,ejes:!t}):null}var e1={lejos:1},xy=(n,e=1)=>{let t=Le(2,n)*e,i=Math.min(t*6*(n<5?1.7:1)*e1.lejos,112+(e1.lejos-1)*56),a=Math.min(t*3.2,i*.86);return[[0,0,t*1.15,t*1.25],[t*1.15,t*1.25,a*.94,a],[a*.94,a,i*.93,i]]},by=n=>{for(let e of[...Object.values(n.attributes),n.index])e?.onUpload(function(){this.array=null})};function Y0(n,e,{px:t=512,corte:i=512,variantes:a=2,niveles:o=[0,1,2],detalle:r=1,crece:s,luego:l=!1,ligera:c=!1}={}){let u=Ht((e.semilla||1)*101+7),d=e.follaje||{},f=!!e.roseta,p=!!e.mata,h=[],v=[0,-1,-1,-1],g=t<=384?6:0,m=(N,V)=>N.con(new ct().makeScale(1/e.roseta.ancho,1,1/e.roseta.ancho),()=>Xi(N,{...V,largo:.96,sinPeciolo:!0,cae:0,varia:0},u));if(p){let N=e.mata,V=T=>U=>U.con(new ct().makeScale(1/N.ancho,1,1/N.ancho),()=>T(U,u));for(let T=0;T<(N.dibujos??2);T++)h.push(V((U,O)=>N.dibuja(U,O,T,!1)));e.florece&&(v[1]=h.length,h.push(V((T,U)=>N.dibuja(T,U,0,!0)))),e.fructifica&&(v[3]=h.length,h.push(V((T,U)=>N.dibuja(T,U,0,!1,!0))))}else f?(h.push(N=>m(N,e.hoja)),h.push(N=>m(N,{...e.hoja,col:["#5d4526","#8a6b3c"],nervio:"#6d5330",trans:.2,clase:7}))):e.ramita&&(h.push(N=>ho(N,e,u,{moldes:g})),h.push(N=>ho(N,e,u,{moldes:g})),e.florece&&(v[1]=h.length,h.push(N=>ho(N,e,u,{desnuda:!e.florece.conHoja,extra:e.florece.dibuja,moldes:g}))),e.caduca&&(v[2]=h.length,h.push(N=>ho(N,e,u,{desnuda:!0}))),e.fructifica&&(v[3]=h.length,h.push(N=>ho(N,e,u,{extra:e.fructifica.dibuja,moldes:g}))));let b=0;e.ramita&&o.includes(2)&&(b=h.length,h.push(N=>{let V=[0,1].map(()=>{let U=new Kn;return ho(U,e,u,g?{moldes:g,fino:.3}:{}),U}),T=9;N.tubo([0,.4,.8].map(U=>[.015*Math.sin(U*5),U,0,.009-U*.007]),4,{col:e.ramita.madera||"#6a5a41",dat:[0,0,.25,.5]});for(let U=0;U<T;U++){let O=U/(T-1),H=U%2?1:-1,X=U===T-1?.05:H*(78-50*O+14*(u()-.5))*.01745,q=U%3/2,Z=.4*(.72+.42*u()),Q=U===T-1?0:.1+.05*u(),se=[Math.sin(X)*Q,.02+O*.6+Math.cos(X)*Q,.05-q*.14];N.tubo([[0,.02+O*.6,0,.004],[...se,.003]],3,{col:e.ramita.madera||"#6a5a41",dat:[0,0,.25,.5]}),N.pega(V[U%2],Re(se,[Math.sin(X),Math.cos(X),(u()-.5)*.4],(u()-.5)*1.1,Z),1.08-q*.26)}}));let M=0;e.flores&&(M=h.length,h.push(N=>N.con(Re([0,.5,0],[0,0,1],0,1),()=>e.flores.dibuja(N,u))));let w=2,_=Math.ceil(h.length/2),y=Math.round(t*(e.angosta??e.roseta?.angosta??(f?.5:p?Pe(e.mata.ancho,.25,1):1))),x=h.length?$p(n,h,{columnas:w,ancho:y,alto:t}):null,A=e.corteza?tm(n,e.corteza,i):null,F=[e.alto,e.rigidez??.012],L=xy(e.alto,r*(e.detalle??1)),E={value:new ut(1,e.flores?.siempre??0,0,0)},D={tinteA:{value:new j(...Nn(e.otono?.[0]||"#c8892c"))},tinteB:{value:new j(...Nn(e.otono?.[1]||"#a3411f"))}},S=[];od(e);let C=[];function*R(N,V,T){let U=[...L[T]];T===o[0]&&(U[0]=U[1]=0),T===o[o.length-1]&&(U[2]=1e8,U[3]=1e9);let O={v:V,l:T,tramo:U},H=e.roca?Qm(e,T,V):A&&N.tallos.length?$m(N,e,T):null;H&&(O.madera={g:H,...fm({corteza:A,porte:F,tramo:U,crece:s,conEje:T===0,liquen:e.corteza.liquen??0})}),yield;let X=x?Km(N,e,T,V+1,M,b):null;X&&(O.follaje={g:X,...um({cartas:x,tam:X.userData.tam,porte:F,columnas:w,filas:_,tramo:U,cuales:v,plana:f,clave:p?"m":"",relieve:e.relieve??.7,pasa:d.pasa,temporada:E,tinte:D,crece:s})}),yield;let q=e.cuerpo?yield*vy(e,N,T,V):null;q&&(O.solido={g:q,...dm({porte:F,tramo:U,crece:s,temporada:E,conEje:T===0})}),C[T]=((H?.index.count||0)+(X?.index.count||0)+(q?.index.count||0))/3;for(let Z of dd)O[Z]&&(O[Z].g.computeBoundingSphere(),O[Z].g.computeBoundingBox(),c&&by(O[Z].g));return O}for(let N=0;N<a;N++){let V=fd(e,N+1);for(let T of o)if(T||!l){let U=R(V,N,T),O;for(;!(O=U.next()).done;);S.push(O.value)}}let P=N=>{for(let V of N)for(let T of dd)V[T]&&(V[T].g.dispose(),V[T].m.dispose(),V[T].d.dispose())};return{sp:e,partes:S,temporada:E,tinte:D,tri:C,cartas:x,piel:A,tramos:L,falta:l&&o.includes(0),perezosa:l,*afina(){let N=[];for(let V=0;V<a;V++){let T=fd(e,V+1);yield,N.push(yield*R(T,V,0)),yield}if(!this.falta)return P(N);S.push(...N),this.falta=!1},olvida(){let N=S.filter(V=>!V.l);S.splice(0,S.length,...S.filter(V=>V.l)),P(N),this.falta=!0},libera(){x?.libera(),A?.libera(),P(S)}}}function t1(n,e,t=!0,i=()=>!0){let a=[];for(let o of n.partes.filter(i))for(let r of dd){let s=o[r];if(!s)continue;let l=new ya(new Float32Array(e*4),4),c=new St;for(let d in s.g.attributes)c.setAttribute(d,s.g.attributes[d]);c.setIndex(s.g.index),c.setAttribute("ind",l),c.boundingSphere=s.g.boundingSphere,c.boundingBox=s.g.boundingBox,c.userData=s.g.userData;let u=new To(c,s.m,e);u.customDepthMaterial=s.d,u.castShadow=t,u.receiveShadow=!0,u.frustumCulled=!1,u.count=0,u.userData={v:o.v,l:o.l,tramo:o.tramo,ind:l,parte:r},a.push(u)}return a}var Qn=6,_y=(n,e)=>{let t=n*2-1,i=e*2-1,a=(t+i)/2,o=(t-i)/2;return new j(a,1-Math.abs(a)-Math.abs(o),o).normalize()},n1="uniform mat4 projectionMatrix,modelViewMatrix;out vec2 vU;out vec3 vN;out vec4 vD;",yy=`in vec3 position;in vec4 fuera,normal,uvH,vida;uniform float tam;uniform vec2 rejilla;uniform vec4 temporada,cuales;${n1}
void main(){float cual=floor(vida.y*255.+.5),r=fract(uvH.w*11.01),t=1.;
 if(vida.w>.5)t=step(r,temporada.y);else if(cuales.y>=0.&&r<temporada.y)cual=cuales.y;else if(cuales.w>=0.&&fract(r*9.7+.3)<temporada.w)cual=cuales.w;else if(fract(r*5.3+.17)>temporada.x){if(cuales.z>=0.)cual=cuales.z;else t=0.;}
 vec3 p=position+fuera.xyz*tam*t;vU=(vec2(mod(cual,rejilla.x),floor(cual/rejilla.x))+(uvH.xy+.02)/1.04)/rejilla;vN=normal.xyz;vD=vec4(uvH.z,uvH.w,vida.z,max(vida.w,cual==cuales.y?1.:0.));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,Sy=`precision highp float;in vec2 vU;in vec3 vN;in vec4 vD;uniform sampler2D atlas,atlasN;uniform vec4 temporada;uniform vec3 tinteA,tinteB;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
// El follaje fino se retrata por trama: conserva la densidad real de la copa aunque cada hoja mida menos de un pixel.
void main(){vec4 c=texture(atlas,vU);float uT=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy)+floor(vD.y*197.)*vec2(5.,3.),vec2(.06711056,.00583715))));if(c.a<.08+.62*uT)discard;vec3 a=c.rgb/c.a;a*=a;float l=dot(a,vec3(.3,.6,.1));
 vec3 oto=mix(tinteA,tinteB,fract(vD.y*3.1))*(.45+l*4.2);a=mix(a,oto,clamp(temporada.z*1.5-fract(vD.y*5.7)*.5,0.,1.)*(1.-vD.w));a*=mix(.86,1.14,fract(vD.y*8.3));float g=dot(a,vec3(.3,.6,.1));a=mix(mix(vec3(g),a,.80)*vec3(1.05,.95,.92),mix(vec3(g),a,.92)/(1.+g*1.15),vD.w);
 vec4 n=texture(atlasN,vU)/c.a;float h=vD.x*vD.x;o0=vec4(sqrt(a*mix(.5,1.,h)),1.);o1=vec4(normalize(vN)*.5+.5,n.z);}`,My=`in vec3 position;in vec4 normal,vida;in vec2 uv;${n1}
void main(){vU=uv;vN=normal.xyz;vD=vida;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,wy=`precision highp float;in vec2 vU;in vec3 vN;in vec4 vD;uniform sampler2D pielC;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
void main(){vec4 c=texture(pielC,vU);o0=vec4(c.rgb*sqrt(mix(.45,1.,vD.w)*.74),1.);o1=vec4(normalize(vN)*.5+.5,0.);}`,Ay=`in vec3 position;in vec4 normal,color,dato;in vec2 uv;in float verticilo;uniform vec4 temporada;out vec2 vU;out vec3 vN,vC;flat out vec4 vD;uniform mat4 projectionMatrix,modelViewMatrix;
void main(){float t=verticilo>179.5?step((verticilo-180.)/70.+.06,temporada.w):verticilo>99.5?step((verticilo-100.)/70.+.06,temporada.y):1.;vU=uv;vN=normal.xyz;vC=color.rgb*color.rgb;vD=vec4(dato.x,dato.yzw/255.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position*t,1.);}`,Ty=`precision highp float;in vec2 vU;in vec3 vN,vC;flat in vec4 vD;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;${ii}${$s}
void main(){vec3 c=vC,n=normalize(vN);vec2 r=vec2(0.);float t,b,s;tejido(vU,vD,c,r,t,b,s);o0=vec4(sqrt(clamp(c*s,0.,1.)),1.);o1=vec4(n*.5+.5,t*.4);}`,Zo=new Bn;function i1(n,e,{px:t=128,variante:i=0}={}){let a=e.partes.filter(m=>m.v===i),o=a.find(m=>m.l===1)??a[a.length-1],r=new un,s=[],l=1,c=1;if(o.follaje){let m=o.follaje,b=new ea({glslVersion:Ca,vertexShader:yy,fragmentShader:Sy,side:_n,blending:pi,uniforms:m.uniforms}),M=new nt(m.g,b);M.frustumCulled=!1,r.add(M),s.push(b),m.g.boundingBox||m.g.computeBoundingBox()}if(o.madera){let m=new ea({glslVersion:Ca,vertexShader:My,fragmentShader:wy,side:ni,blending:pi,uniforms:o.madera.uniforms}),b=new nt(o.madera.g,m);b.frustumCulled=!1,r.add(b),s.push(m),o.madera.g.boundingBox||o.madera.g.computeBoundingBox()}if(o.solido){let m=new ea({glslVersion:Ca,vertexShader:Ay,fragmentShader:Ty,side:_n,blending:pi,uniforms:o.solido.uniforms}),b=new nt(o.solido.g,m);b.frustumCulled=!1,r.add(b),s.push(m),o.solido.g.boundingBox||o.solido.g.computeBoundingBox()}let u=[o.follaje,o.madera,o.solido].filter(Boolean).map(m=>m.g.boundingBox),d=o.follaje?o.follaje.uniforms.tam.value*.55:0,f=Math.max(...u.map(m=>Math.max(-m.min.x,m.max.x,-m.min.z,m.max.z)))+d,p=Math.max(...u.map(m=>m.max.y))+d,h=Math.min(0,...u.map(m=>m.min.y));c=(h+p)/2,l=Math.hypot(f,(p-h)/2)*.96;let v=Ks(Qn*t,Qn*t),g=()=>{let m=n.autoClear,b=S0(Qn*t,Qn*t);n.setRenderTarget(b),n.setClearColor(0,0),n.clear(),n.autoClear=!1;for(let M=0;M<Qn;M++)for(let w=0;w<Qn;w++){let _=_y((w+.5)/Qn,(M+.5)/Qn);Object.assign(Zo,{left:-l,right:l,top:l,bottom:-l,near:.1,far:l*4}),Zo.updateProjectionMatrix(),Zo.up.set(0,1,0),Zo.position.set(0,c,0).addScaledVector(_,l*2),Zo.lookAt(0,c,0),Zo.updateMatrixWorld(),b.viewport.set(w*t,M*t,t,t),b.scissor.set(w*t+1,M*t+1,t-2,t-2),b.scissorTest=!0,n.setRenderTarget(b),n.render(r,Zo)}b.scissorTest=!1,b.viewport.set(0,0,b.width,b.height),n.autoClear=m,M0(n,b,v)};return g(),{t:v,radio:l,cy:c,dibuja:g,libera:()=>(v.dispose(),s.forEach(m=>m.dispose()))}}var Ey=new xn(2,2);function a1(n,e,t,i){let a={foto:{value:e.t.textures[0]},fotoN:{value:e.t.textures[1]},medida:{value:new Ye(e.radio,e.cy)},tramo:{value:new ut(...i)},solo:{value:new Ye(-1,1)},cal:{value:new ut(...n.sp.lejos||[1,1,1,.37])},alSol:{value:n.sp.roseta&&n.sp.tronco?1:0},temporada:n.temporada},o=new Oi({alphaToCoverage:!0,side:_n});vi(o,"lejano",a,[["#include <common>",`#include <common>
attribute vec4 ind;uniform vec2 medida,solo;uniform vec4 tramo;uniform vec3 ojo;uniform float lupa;varying vec3 vPl,vEj;varying vec2 vPs;varying vec2 vOct;varying float vFun;varying vec4 vInd;varying mat3 vGiro;`],["#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);"],["#include <begin_vertex>",`mat4 mI=modelMatrix*instanceMatrix;float eI=length(mI[1].xyz);vec3 oI=mI[3].xyz;vec3 cI=oI+vec3(0.,medida.y*eI,0.);vec3 ve=normalize(ojo-cI);ve.y=max(ve.y,.03);ve=normalize(ve);
 vec3 rI=normalize(cross(vec3(0.,1.,0.),ve)),uI=cross(ve,rI);vec3 pI=(rI*position.x+uI*position.y)*medida.x;vPs=position.xy;
 mat3 gI=mat3(mI[0].xyz/eI,mI[1].xyz/eI,mI[2].xyz/eI);vGiro=gI;vPl=transpose(gI)*pI/medida.x;vec3 dO=transpose(gI)*ve;vEj=dO;dO/=abs(dO.x)+dO.y+abs(dO.z);vOct=vec2(dO.x+dO.z,dO.x-dO.z)*.5+.5;
 float dI=distance(oI,ojo)*lupa/eI;if(ind.z==solo.x)dI*=solo.y;vFun=smoothstep(tramo.x,mix(tramo.x,tramo.y,.5),dI);vInd=ind;vec3 transformed=transpose(gI)*(pI+vec3(0.,medida.y,0.))+transpose(gI)*ve*medida.x*.35;`]],[["#include <common>",`#include <common>
${ko}${Uf}uniform sampler2D foto,fotoN;uniform vec2 medida;uniform vec4 cal,temporada;uniform float muestras,alSol;varying vec3 vPl,vEj;varying vec2 vPs;varying vec2 vOct;varying float vFun;varying vec4 vInd;varying mat3 vGiro;
float trama(vec2 p){p=floor(p);return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 desdeOct(vec2 q){q=q*2.-1.;float a=(q.x+q.y)*.5,b=(q.x-q.y)*.5;return normalize(vec3(a,1.-abs(a)-abs(b),b));}`],["#include <map_fragment>",`float veL=vFun*vInd.w;if(veL<.999)veL=floor(veL*muestras+trama(gl_FragCoord.xy))/muestras;if(veL<=0.)discard;vec2 gL=clamp(vOct*${Qn}.-.5,vec2(0.),vec2(${Qn-1}.)),iL=min(floor(gL),vec2(${Qn-2}.)),fL=smoothstep(.35,.65,gL-iL);
 vec2 gx=dFdx(vPl.xy+vPl.zz)/${Qn*2}.,gy=dFdy(vPl.xy+vPl.zz)/${Qn*2}.;vec4 cA=vec4(0.);vec2 qL=vec2(0.);float mejor=-1.;
 // Mezcla de las cuatro vistas vecinas: la copa gira sin saltos ni punteado.
 for(int k=0;k<4;k++){vec2 e=vec2(float(k&1),float(k>>1)),i=iL+e;float w=mix(1.-fL.x,fL.x,e.x)*mix(1.-fL.y,fL.y,e.y);if(w<.02)continue;
  vec3 dL=desdeOct((i+.5)/${Qn}.),rL=normalize(cross(vec3(0.,1.,0.),dL)),uL=cross(dL,rL);vec2 pL=vec2(dot(vPl,rL),dot(vPl,uL))*.5+.5;if(any(lessThan(pL,vec2(.01)))||any(greaterThan(pL,vec2(.99))))continue;
  vec2 q=(i+pL)/${Qn}.;cA+=textureGrad(foto,q,gx,gy)*w;if(w>mejor){mejor=w;qL=q;}}
 if(mejor<0.)discard;// El grano sigue a la pantalla en octavas: de dos a cinco pixeles por mancha, del tama\xF1o de un manojo de hojas.
 vec2 qG=vPs*medida.x*40.+vInd.x*97.;float gnL=grano(qG),gnA=1.-clamp(1.-temporada.x-temporada.y,0.,1.);cA.a+=(gnL-.5)*.5*gnA*smoothstep(.02,.2,cA.a)*(1.-smoothstep(.9,1.,cA.a)*.5);float aA=(cA.a-cal.w)/min(max(fwidth(vPl.y)*2.2,.18),cal.w*1.9)+.5;// Sin hojas, las varas finas se ven como una bruma de ramas y no como puntos.
 float dS=clamp(1.-temporada.x-temporada.y,0.,1.);aA=mix(aA,cA.a*cA.a*1.05,dS*.95);if(aA<.04)discard;diffuseColor.a=clamp(aA,0.,1.)*veL;
 vec3 alb=cA.rgb/max(cA.a,.02);alb*=alb*mix(vec3(.93,.98,.90),vec3(1.09,1.03,1.02),vInd.x);diffuseColor.rgb=alb*cal.rgb*mix(1.,mix(.48,1.5,smoothstep(.2,.8,gnL)),gnA*.8);// Donde la mejor vista no tiene copa, la normal sale de una copa redonda.
 float aN=textureGrad(foto,qL,gx,gy).a;vec3 pS=normalize(vPl+vEj*sqrt(max(0.,1.-dot(vPl,vPl)))+vec3(0.,.55,0.));vec4 nA=mix(vec4(pS*.5+.5,.4),textureGrad(fotoN,qL,gx,gy)/max(aN,.02),smoothstep(.04,.30,aN));nA=mix(nA,vec4(pS*.5+.5,0.),dS*.88);diffuseColor.rgb*=1.-.16*dS;float leS=alSol*(1.-smoothstep(.02,.12,nA.w));diffuseColor.rgb*=1.+1.5*leS;`],["#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(mat3(viewMatrix)*(vGiro*(nA.xyz*2.-1.)));"],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 {float nl=dot(normal,directLight.direction);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(1.2,1.3,.5)*nA.w*clamp(-nl*.75+.35,0.,1.)*.19;
  // La copa se da sombra a s\xED misma: el lado contrario al sol queda m\xE1s oscuro.
  float lS=smoothstep(-.35,.75,dot(normalize(mat3(viewMatrix)*(vGiro*pS)),directLight.direction));lS=mix(lS,max(lS,smoothstep(-.3,.6,dot(normal,directLight.direction))),leS);
  reflectedLight.directDiffuse*=mix(.22,1.28,lS);}irradiance+=ambiente(normal)*.86;`]]);let r=Ey.clone(),s=new ya(new Float32Array(t*4),4);r.setAttribute("ind",s);let l=new To(r,o,t);return l.frustumCulled=!1,l.receiveShadow=!1,l.count=0,l.userData={ind:s,uniforms:a},l}var Cy=new ct,hd=new Qi,Yr=new ei;function Z0(n,e,{px:t=128,alista:i=null}={}){let a=[];function o(_,y,{lejos:x=!0,alcance:A=1e9,sombra:F=!0,celda:L=36,foto:E=1,ligera:D=!1,presta:S=null,fino:C=1}={}){let R=O=>Mt(O.x/L)*4096+Mt(O.z/L);y=[...y].sort((O,H)=>R(O)-R(H));let P=1+Le(..._.partes.map(O=>O.v)),N=y.length,V={E:_,n:N,V:P,alcance:A,x:new Float32Array(N),y:new Float32Array(N),z:new Float32Array(N),c:new Float32Array(N),s:new Float32Array(N),t:new Float32Array(N),a:new Float32Array(N),v:new Uint8Array(N),nivel:new Uint8Array(N),crece:new Float32Array(N).fill(1),ve:new Float32Array(N).fill(1),radio:1,alto:_.sp.alto,sale:[],lista:y,presta:S};y.forEach((O,H)=>{V.x[H]=O.x,V.y[H]=O.y,V.z[H]=O.z,V.t[H]=O.talla,V.c[H]=k(O.giro)*O.talla,V.s[H]=I(O.giro)*O.talla,V.a[H]=O.azar,V.v[H]=O.v%P});let T=Array.from({length:P},(O,H)=>V.v.reduce((X,q)=>X+(q===H),0));if(V.tope=Le(1,...T),V.da=F,V.ligera=D,V.fino=C,V.cerca=0,V.mas=1,V.solo=-1,V.urge=1e9,V.uso=0,r(V,()=>!0),x){let O=_.tramos[2];V.retratos=[];for(let H=0;H<P;H++){let X=S?.retratos?.[H]||i1(e,_,{px:Math.max(32,Math.round(t*E/16)*16),variante:H}),q=a1(_,X,Le(1,T[H]),[O[2],O[3],0,0]);V.retratos.push(X),q.renderOrder=3,V.sale.push({v:H,l:3,tramo:[O[2],O[3],1e8,1e9],mallas:[q],ind:q.userData.ind,mat:q.instanceMatrix,n:0}),n.add(q)}for(let H of V.sale)if(H.l===2)for(let X of H.mallas)for(let q of[X.material,X.customDepthMaterial])q.uniforms.tramo.value.set(H.tramo[0],H.tramo[1],O[2],O[3]);for(let H of V.sale)H.l===2&&(H.tramo=[H.tramo[0],H.tramo[1],O[2],O[3]])}if(A<1e8){let O=Le(...V.sale.map(H=>H.l));for(let H of V.sale)if(H.l===O){H.tramo=[H.tramo[0],H.tramo[1],A*.5,A];for(let X of H.mallas)for(let q of[X.material,X.customDepthMaterial])q.uniforms.tramo.value.set(...H.tramo)}}if(C!==1)for(let O of V.sale){let H=X=>X.map(q=>q<1e7?q*C:q);O.tramo=H(O.tramo);for(let X of O.mallas)for(let q of[X.material,X.customDepthMaterial])q?.uniforms?.tramo&&q.uniforms.tramo.value.fromArray(H(q.uniforms.tramo.value.toArray()))}s(V,_.falta?0:1);let U=_.partes.find(O=>O.l<2)||_.partes[0];if(!_.medida)for(let O of[U.madera,U.follaje,U.solido])O&&(O.g.boundingSphere||O.g.computeBoundingSphere(),V.radio=Le(V.radio,O.g.boundingSphere.radius+Vt(O.g.boundingSphere.center.x,O.g.boundingSphere.center.z)+(O===U.follaje?O.uniforms.tam.value*.5:0)));V.radio=_.medida??=V.radio,V.cima=_.cima??=Le(V.alto,...[U.madera,U.follaje,U.solido].map(O=>O?.g.boundingBox?.max.y??0)),V.ancho=_.ancho??=Le(.05,...[U.madera,U.follaje,U.solido].filter(Boolean).map(O=>{let H=O.g.boundingBox;return H?Le(-H.min.x,H.max.x,-H.min.z,H.max.z)+(O===U.follaje?O.uniforms.tam.value*.3:0):V.radio})),V.celdas=[];for(let O=0;O<N;){let H=R(y[O]),X=O,q=1e9,Z=-1e9,Q=1e9,se=-1e9,ne=1e9,Ae=-1e9;for(;O<N&&R(y[O])===H;O++){let Be=y[O];q=rt(q,Be.x),Z=Le(Z,Be.x),Q=rt(Q,Be.z),se=Le(se,Be.z),ne=rt(ne,Be.y),Ae=Le(Ae,Be.y)}V.celdas.push({ini:X,fin:O,x:(q+Z)/2,y:(ne+Ae)/2+V.alto/2,z:(Q+se)/2,r:Vt(Z-q,Ae-ne,se-Q)/2+V.radio*1.3})}return a.push(V),S&&(_.prestada=(_.prestada||0)+1),V}function r(_,y){for(let x of t1(_.E,_.tope,_.da,y)){let{v:A,l:F}=x.userData;_.presta&&(x.material=Bf(x.material),x.customDepthMaterial=Bf(x.customDepthMaterial));let L=_.sale.find(E=>E.v===A&&E.l===F);L?(x.instanceMatrix=L.mat,x.geometry.setAttribute("ind",L.ind)):_.sale.push(L={v:A,l:F,tramo:x.userData.tramo,mallas:[],ind:x.userData.ind,mat:x.instanceMatrix,n:0}),x.renderOrder=F,x.visible=!1,L.mallas.push(x),n.add(x)}}function s(_,y=_.cerca){_.cerca=y;let x=_.E.tramos[0],A=_.fino*y,F=(E,D)=>{E?.uniforms?.tramo&&(E.uniforms.tramo.value.set(...D),E.uniforms.solo.value.set(_.solo,1/_.mas))},L=!_.sale.some(E=>E.l===1);for(let E of _.sale){E.base??=[...E.tramo];let D=[...E.base];if(E.tramo=D,E.l===0&&!L){E.tramo=[0,0,(_.ligera?x[3]*.985:x[2])*A,x[3]*A];for(let S of E.mallas)S.castShadow=_.da&&!_.ligera,F(S.material,E.tramo),F(S.customDepthMaterial,E.tramo)}else if(E.l===1){let S=_.ligera?[x[3]*.97*A,x[3]*.985*A,D[2],D[3]]:[x[2]*A,x[3]*A,D[2],D[3]];E.tramo=_.ligera?[0,0,D[2],D[3]]:S;for(let C of E.mallas)F(C.material,S),F(C.customDepthMaterial,E.tramo)}else for(let S of E.mallas)F(S.material,D),F(S.customDepthMaterial,D)}}function l(_,y){for(let x of _.mallas){if(n.remove(x),y&&_.l<3){for(let A of Object.keys(x.geometry.attributes))A!=="ind"&&x.geometry.deleteAttribute(A);x.geometry.setIndex(null)}x.geometry.dispose(),x.dispose(),(y||_.l===3)&&(x.material.dispose(),x.customDepthMaterial?.dispose())}}let c=null,u=0;function d(_,{ms:y=3,cupo:x=24,urge:A=null,cual:F=-1,lejos:L=0,quieto:E=!0}={}){u++,A||=null;for(let C of a){C===A&&C.solo!==F&&C.mas<1.005&&(C.solo=F);let R=C===A&&C.solo===F?Le(1,rt(6,(L+.3)*sn.lupa.value/(C.E.tramos[0][2]*C.fino))):1;if(Xt(R-C.mas)>.004&&(C.mas=Xt(R-C.mas)<.02?R:C.mas+(R-C.mas)*rt(1,_*5),s(C)),C.urge<1&&(C.uso=u),!C.E.falta&&!C.cerca&&!C.espera){C.sale.some(V=>!V.l)||r(C,V=>!V.l),s(C,0);let P=C.sale.filter(V=>!V.l).flatMap(V=>V.mallas),N=()=>{C.espera=!1,!C.E.falta&&C.sale.some(V=>!V.l)&&s(C,.001)};C.espera=!0,i?i({traverse:V=>P.forEach(V),traverseVisible(){}}).then(N,N):N()}else C.cerca&&C.cerca<1&&s(C,rt(1,C.cerca+_*3))}let D=C=>C.E.falta&&(C===A||C.urge<1.5);if(c&&!c.g.E.falta&&(c=null),!c||A?.E.falta&&c.g!==A){let C=A?.E.falta?A:a.filter(D).sort((R,P)=>R.urge-P.urge)[0];C&&C!==c?.g&&(c={g:C,paso:C.E.afina()})}if(c){let C=performance.now();for(;performance.now()-C<y&&(E||!c.pesa||c.g===A);){let R=c.paso.next();if(R.done){c.g.uso=u,c=null;break}c.pesa=R.value==="pesa"}}let S=a.filter(C=>C.cerca===1&&C.E.olvida&&C.E.perezosa&&!C.presta&&!C.E.prestada);if(S.length>x){let C=S.reduce((R,P)=>P.uso<R.uso?P:R);if(C!==A&&u-C.uso>120){for(let R of C.sale.filter(P=>!P.l))l(R);C.sale=C.sale.filter(R=>R.l),C.E.olvida(),s(C,0)}}}let f=0;function p(_,y,x,A=0){let F=y.n++,L=y.mat.array,E=F*16;L[E]=L[E+10]=_.c[x],L[E+1]=L[E+3]=L[E+4]=L[E+6]=L[E+7]=L[E+9]=L[E+11]=0,L[E+2]=-_.s[x],L[E+5]=_.t[x],L[E+8]=_.s[x],L[E+12]=_.x[x]+A,L[E+13]=_.y[x],L[E+14]=_.z[x],L[E+15]=1;let D=y.ind.array;D[F*4]=_.a[x],D[F*4+1]=_.crece[x],D[F*4+2]=x,D[F*4+3]=_.ve[x]}function h(_){for(let y of _.sale){for(let x of y.mallas)x.count=y.n,x.visible=y.n>0;y.n&&(y.mat.clearUpdateRanges(),y.mat.addUpdateRange(0,y.n*16),y.mat.needsUpdate=!0,y.ind.clearUpdateRanges(),y.ind.addUpdateRange(0,y.n*4),y.ind.needsUpdate=!0)}}function v(_,y,x){_.updateMatrixWorld(),hd.setFromProjectionMatrix(Cy.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));let{x:A,y:F,z:L}=sn.ojo.value;f=0;let E=x?x.x-A:0,D=x?x.y-F:0,S=x?x.z-L:0,C=E*E+D*D+S*S||1,R=x?.pie!=null,P=Vt(E,S)||1,N=x?rt(1,x.dt*(R?3.6:1.7)):1,V=sn.lupa.value;for(let T of a){for(let Z of T.sale)Z.n=0;T.urge=1e9;let U=T.E.tramos[0][3]*T.fino,O=T.alto*.5,H=y?y.x*T.alto:0,X=y?y.z*T.alto:0,q=Vt(H,X);for(let Z of T.celdas)Z.d=Vt(Z.x+(Z.dx||0)-A,Z.y-F,Z.z-L)-Z.r;T.celdas.sort((Z,Q)=>Z.d-Q.d);for(let Z of T.celdas){if(Z.d*V>T.alcance)break;let Q=Z.dx||0;if(Yr.center.set(Z.x+Q+H*.5,Z.y,Z.z+X*.5),Yr.radius=Z.r+q*.5,!!hd.intersectsSphere(Yr))for(let se=Z.ini;se<Z.fin;se++){let ne=T.t[se],Ae=T.x[se]+Q,Be=T.y[se],te=T.z[se],ue=Vt(Ae-A,Be-F,te-L);if(ue*V>T.alcance||(Yr.center.set(Ae+H*ne*.5,Be+O*ne,te+X*ne*.5),Yr.radius=T.radio*ne+q*ne*.5,!hd.intersectsSphere(Yr)))continue;if(f++,R||T.ve[se]<1||T.alto*ne>(x?.alto??1.8)){let xe=1;if(R){if((x.g!==T||x.i!==se)&&x.deja!==T){let Ue=((Ae-A)*E+(te-L)*S)/(P*P),We=Xt((Ae-A)*S-(te-L)*E)/P,Fe=T.ve[se]<.5?1.12:1,_t=T.radio*ne*.62;Ue>-_t/P&&(1-Ue)*P>-.2*x.r&&We<(x.r*Le(.3,rt(1,Ue))+_t)*Fe&&Be+T.cima*ne*Fe>F+(x.pie-F)*rt(1,Ue)&&(xe=-1)}}else if(x&&x.r>0&&T.alto*ne>(x.alto??1.8)&&!(x.g===T&&x.i===se)){let Ue=Be+T.alto*ne*.62,We=((Ae-A)*E+(Ue-F)*D+(te-L)*S)/C,Fe=Le(0,rt(.97,We));xe=Vt(Ae-A-E*Fe,(Ue-F-D*Fe)*.8,te-L-S*Fe)<x.r+T.radio*ne*(T.ve[se]<.5?.72:.62)&&We*Et(C)<Et(C)-T.radio*ne*(T.ve[se]<.5?.25:.4)?0:1}let Ve=T.ve[se];Ve!==xe&&(T.ve[se]=xe>Ve?rt(xe,Ve+N):Le(xe,Ve-N))}let Se=ue*V/ne/(se===T.solo?T.mas:1);Se<T.urge*U&&(T.urge=Se/U);for(let xe of T.sale)xe.v!==T.v[se]||Se<xe.tramo[0]||Se>xe.tramo[3]||p(T,xe,se,Q)}}h(T)}return f}function g(_,y){for(let x of a)for(let A of x.celdas)A.dx=y*Mt((_-A.x)/y+.5)-_}function m(){for(let _ of a){for(let x of _.sale)x.n=0;if(_.alcance<1e8){for(let x of _.sale)for(let A of x.mallas)A.visible=!1;continue}let y=Le(..._.sale.filter(x=>x.l<3).map(x=>x.l));for(let x=0;x<_.n;x++)for(let A of _.sale)A.v===_.v[x]&&A.l===y&&(p(_,A,x),A.ind.array[A.n*4-1]=1);for(let x of _.sale){let A=x.mallas.flatMap(F=>F.customDepthMaterial?[F.customDepthMaterial.uniforms.tramo.value]:[]);x.guarda=A.map(F=>F.toArray()),A.forEach(F=>F.set(0,0,1e8,1e9))}h(_)}}let b=()=>{for(let _ of a)for(let y of _.sale)y.guarda&&(y.mallas.filter(x=>x.customDepthMaterial).forEach((x,A)=>x.customDepthMaterial.uniforms.tramo.value.set(...y.guarda[A])),y.guarda=null)};function M(_,y,{chicas:x=!0,vale:A}={}){let F=_.origin,L=_.direction,E=y?Vt(y.x-F.x,y.y-F.y,y.z-F.z):1e9,D=null,S=null;for(let N of a){if(A&&!A(N))continue;let V=N.alto>1.7,T=N.radio*.66,U=N.alto*.44;if(!(!V&&(!x||!y)))for(let O of N.celdas){let H=O.x-F.x,X=O.y-F.y,q=O.z-F.z;if(V){let Z=H*L.x+X*L.y+q*L.z;if(H*H+X*X+q*q-Z*Z>O.r*O.r)continue}else if(Vt(O.x-y.x,O.z-y.z)>O.r+1)continue;for(let Z=O.ini;Z<O.fin;Z++){let Q=N.t[Z];if(N.crece[Z]<.15||N.ve[Z]<.5)continue;if(!V){let Ge=Vt(N.x[Z]-y.x,N.z[Z]-y.z)/(N.radio*Q*.8+.12);Ge<1&&(!S||Ge<S.e)&&(S={g:N,i:Z,e:Ge,t:E});continue}let se=(F.x-N.x[Z])/(T*Q),ne=(F.y-N.y[Z]-N.alto*Q*.6)/(U*Q),Ae=(F.z-N.z[Z])/(T*Q),Be=L.x/(T*Q),te=L.y/(U*Q),ue=L.z/(T*Q),Se=Be*Be+te*te+ue*ue,xe=se*Be+ne*te+Ae*ue,Ve=xe*xe-Se*(se*se+ne*ne+Ae*Ae-1),Ue=1e9;Ve>0&&(Ue=(-xe-Math.sqrt(Ve))/Se,Ue<0&&(Ue=1e9));let We=N.x[Z]-F.x,Fe=N.z[Z]-F.z,_t=L.x*L.x+L.z*L.z||1e-9,mt=(We*L.x+Fe*L.z)/_t,Ct=F.y+L.y*mt-N.y[Z];mt>0&&Ct>0&&Ct<N.alto*Q*.6&&Vt(F.x+L.x*mt-N.x[Z],F.z+L.z*mt-N.z[Z])<Le(.5,N.alto*Q*.03)&&(Ue=rt(Ue,mt)),Ue<E+1&&(!D||Ue<D.t)&&(D={g:N,i:Z,t:Ue})}}}let C=S&&(!D||D.t>E-.5)?S:D;if(!C)return null;let{g:R,i:P}=C;return{g:R,i:P,t:C.t,x:R.x[P],y:R.y[P],z:R.z[P],talla:R.t[P],alto:R.alto*R.t[P],radio:R.radio*R.t[P]}}function w(){for(let _ of a){for(let y of _.sale)l(y,!!_.presta);if(_.presta){_.E.prestada--;continue}_.retratos?.forEach(y=>y.libera()),_.E.libera()}a.length=0}return{grupos:a,limpia:Yp,toca:M,libera:w,siembra:o,reparte:v,cuida:d,corre:g,todas:m,vuelve:b,get visibles(){return f},retrata:_=>_.retratos?.forEach(y=>y.dibuja())}}lm(Ti);var pd=new ke,md=new ke,Jo=new j,J0=new j,Zr=new j,gd=new j,o1=[-.45,.62,.5];function $0(n,e,{era:t=1,sombra:i=2048,neblina:a=[90,420],reflejos:o=!0}={}){let r=A0(),s=new ta("#fff",6);r.u.era.value=t,n.add(r.malla,s,s.target);let l=n.fog=new Ms("#fff",...a);s.castShadow=!0,s.shadow.mapSize.set(i,i),s.shadow.radius=1.6,s.shadow.autoUpdate=!1;let c=null;sn.tiempo=Xn.tiempo;let u={hora:10.5,agua:0,calor:.6,azimut:-38,era:t,relleno:1},d=new j(.4,.7,.3),f=new j(.4,.7,.3),p=0,h=-9,v=!1;function g(){let x=u.hora,A=Math.sin((x-6)/12*Math.PI),F=1-Gt(-.16,.14,A),L=Le(1-Gt(.05,.55,A),u.dorado||0),E=u.azimut*dt+(x-12)/12*.9,D=Le(.16,A)*1.05;Xn.noche.value=F,Jo.set(I(E)*k(D),I(D),k(E)*k(D)).normalize(),r.u.sol.value.set(I(E)*k(D),A<0?-.15:I(D),k(E)*k(D)).normalize(),r.u.luna.value.set(...u.luna||o1).normalize(),d.copy(F>.5?J0.set(...o1).normalize():Jo),f.copy(F>.5?r.u.luna.value:Jo),r.u.lluvia.value=u.agua,r.u.era.value=u.era,s.color.set("#fff1dc").lerp(pd.set("#ffb067"),L*.75).lerp(md.set("#8fb0ea"),F),s.intensity=W(7.2,3.7,F)*(1-.8*u.agua)*(1-.35*L*(1-F));let S=W(u.relleno,.4,F)*(1-.25*u.agua);sn.cieloA.value.set("#9fc4f2").lerp(pd.set("#cfd6da"),u.agua*.8).lerp(md.set("#f3b98d"),L*.35*(1-F)).lerp(md.set("#4f6fae"),F).multiplyScalar(2.5*S),sn.sueloA.value.set("#8f8656").lerp(pd.set("#3a4a5e"),F).multiplyScalar(1.05*S),am(u.era,F,u.agua,l.color),o&&Math.abs(h-x-u.agua*3)>.35&&(h=x+u.agua*3,n.environment=r.entorno(e),n.environmentIntensity=.75),v=!0}let m=new j,b=0;function M(x,A,F=!1){let E=Math.pow(1.22,Math.ceil(Math.log(Le(6,A))/Math.log(1.22)));if(F&&E===p&&(b^=1)&&x.distanceToSquared(m)<E*E*4e-4)return;if(m.copy(x),E!==p){p=E;let P=s.shadow.camera;Object.assign(P,{left:-E,right:E,top:E,bottom:-E,near:1,far:420}),P.updateProjectionMatrix(),s.shadow.bias=-4e-4,s.shadow.normalBias=E/i*3.2}let D=2*E/i;Zr.copy(d),Jo.set(0,1,0).cross(Zr).normalize(),J0.crossVectors(Zr,Jo);let S=Xe(x.dot(Jo)/D)*D,C=Xe(x.dot(J0)/D)*D,R=x.dot(Zr);gd.set(0,0,0).addScaledVector(Jo,S).addScaledVector(J0,C).addScaledVector(Zr,R),s.target.position.copy(gd),s.position.copy(gd).addScaledVector(Zr,200),s.updateMatrixWorld(),s.target.updateMatrixWorld(),s.shadow.needsUpdate=!0}let w=new Bn(-1,1,1,-1,0,1),_=new Yt(1,1);w.layers.set(5);function y(x,A,F=2048){c||(c=new ta("#000",0),c.castShadow=!0,c.shadow.mapSize.set(F,F),c.shadow.autoUpdate=!1,c.shadow.radius=1.4,c.shadow.camera.layers.enableAll(),s.layers.enable(5),c.layers.enable(5),n.add(c,c.target));let L=x*1.12;Object.assign(c.shadow.camera,{left:-L,right:L,top:L,bottom:-L,near:1,far:1400}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-.001,c.shadow.normalBias=L/F*2.5,c.target.position.set(0,0,0),c.position.copy(d).multiplyScalar(700),c.updateMatrixWorld(),c.target.updateMatrixWorld(),A(),c.shadow.needsUpdate=!0;let E=s.shadow.needsUpdate;s.shadow.needsUpdate=!1;let D=n.environment;e.setRenderTarget(_),e.render(n,w),e.setRenderTarget(null),n.environment=D,s.shadow.needsUpdate=E}return{sol:s,bov:r,sombraLejana:y,dir:d,astro:f,e:u,pon(x){Object.assign(u,x),g()},sigue:M,set lejana(x){c&&(c.shadow.intensity=x)},get lista(){return v},get radio(){return p}}}var ri=1/4;function Yi(n,e,t,i){for(let a=0;a<t;a++)i(e(),e(),e()*ye,a/t)}var vd=(n,e,t,i,a,o)=>n.con(Re([t,i,0],[(e()-.5)*.6,(e()-.5)*.6,1],e()*ye,[a,a*W(.3,.6,e()),a*W(.6,1,e())]),()=>{let r=e()*9;n.torno(9,5,(s,l)=>[I(s*_e)*(1+.16*I(l*2+r)+.1*I(l*3+r*2)),-k(s*_e)],{col:dn(o[0],o[1],e()),dat:[ce.tallo,0,.3,e()]})}),xd=(n,e,t,i,a,o,r,s=.35)=>{let l=e()*ye,c=[k(l),I(l)],u=[-c[1],c[0]],d=Ze(r,e()),f=a*W(.4,1,e()),p=(e()-.5)*a*.7,h=n.n,v=e();for(let[g,m]of[[0,1],[0,-1],[.5,.8],[.5,-.8],[1,0]]){let b=o*m/2,M=g*a*s+g*g*a*(1-s);n.pos.push(t+c[0]*M+u[0]*(b+p*g*g),i+c[1]*M+u[1]*(b+p*g*g),.002+f*I(g*_e*.62)*.55),n.nor.push(c[0]*.35+u[0]*m*.4,c[1]*.35+u[1]*m*.4,.85),n.uv.push(m*.5+.5,g),n.col.push(...d.map(w=>w*W(.42,1.12,g))),n.dat.push(ce.paralela,.7,.35,v),n.ver.push(0)}n.idx.push(h,h+1,h+2,h+1,h+3,h+2,h+2,h+3,h+4)},Ry={hojarasca:(n={})=>({base:{col:n.tierra||["#2a231a","#51432f","#645640"]},hondo:[-.003,.026],dibuja(e){let t=Ht(n.semilla||11),i=n.hojas||[{tipo:"simple",largo:.09,ancho:.5,beta:[.85,1]}],a=n.col||["#5b4a31","#8b744d","#6b5535","#a08d62","#574a34","#5f6238"],o=n.n||1500;Yi(e,t,90,(r,s,l)=>{let c=W(.06,.32,t())*ri*2.4;e.tubo([0,.5,1].map(u=>[r+k(l+u*.3)*c*u,s+I(l+u*.3)*c*u,.006+.004*t(),W(.0022,.001,u)]),5,{col:dn("#4b3a2a","#83705a",t()),dat:[ce.tallo,0,.3,t()]})}),Yi(e,t,o,(r,s,l,c)=>{let u=i[Mt(t()*i.length)],d=Ze(a,t()),f=W(.75,1.25,t());e.con(Re([r,s,.004+c*.018],[k(l),I(l),(t()-.35)*.5],(t()-.5)*1.2,ri*f*(n.talla||1)),()=>Xi(e,{...u,col:[d.map(p=>p*.7),d],nervio:"#6b5234",trans:.15,brillo:.25,clase:ce.seco,sinPeciolo:!0,cae:t()*.9-.2,onda:.07},t,{fino:.4}))}),Yi(e,t,n.verde??260,(r,s)=>xd(e,t,r,s,.05*ri*W(1,2.4,t()),.007*ri*2,["#3c4d1f","#6f7d38"]))}}),pasto:(n={})=>({base:{col:["#1f2412","#39401f","#4c4a2a"]},hondo:[-.004,.03],dibuja(e){let t=Ht(n.semilla||21);Yi(e,t,n.n||9500,(i,a)=>xd(e,t,i,a,W(.09,.2,t())*ri,.0085*ri*1.5,t()<(n.seco??.12)?["#8d8148","#a99a5c"]:n.col||["#34481a","#56702a","#7b8f3f"])),Yi(e,t,n.trebol??260,(i,a,o)=>{for(let r=0;r<3;r++)e.con(Re([i,a,.016],[k(o+r*ye/3),I(o+r*ye/3),.15],0,.028*ri),()=>Xi(e,{tipo:"simple",largo:1,ancho:.95,beta:[1.1,.35],col:["#3f5a24","#5f7f36"],sinPeciolo:!0,cae:.2},t,{fino:.4}))})}}),musgo:(n={})=>({base:{col:["#1c2110","#38401e","#4d4a2b"],tipo:"tierra",cubre:.7,musgo:"#4c5a26"},hondo:[-.004,.022],dibuja(e){let t=Ht(n.semilla||31),i=n.col||["#33451c","#52672a","#77863c"];Yi(e,t,5200,(a,o)=>xd(e,t,a,o,W(.02,.055,t())*ri,.011*ri,i,.8)),Yi(e,t,210,(a,o,r)=>e.con(Re([a,o,.008+t()*.01],[k(r),I(r),.12],(t()-.5)*.5,ri*W(.16,.34,t())),()=>Xi(e,{tipo:"fronda",largo:1,ancho:.4,pinnas:11,folio:{n:0,ancho:.4},col:i,sinPeciolo:!0},t))),Yi(e,t,160,(a,o)=>vd(e,t,a,o,W(.006,.02,t())*ri*2,["#4d483c","#7a7362"]))}}),barro:(n={})=>({base:{col:n.col||["#3a2c1e","#6d5840","#84705a"],celdas:4},hondo:[-.006,.012],dibuja(e){let t=Ht(n.semilla||41);Yi(e,t,n.piedras??620,(i,a)=>vd(e,t,i,a,W(.004,.034,ge(t(),4))*ri*2.4,n.piedra||["#5d5142","#93856f"])),Yi(e,t,n.varas??70,(i,a,o)=>{let r=W(.03,.14,t())*ri*2;e.tubo([[i,a,.002,.0012],[i+k(o)*r,a+I(o)*r,.003,7e-4]],4,{col:"#5b4a36",dat:[ce.tallo,0,.3,t()]})})}}),grava:(n={})=>({base:{col:n.base||["#3b352b","#6e6453","#857b69"],celdas:5},hondo:[-.006,.02],dibuja(e){let t=Ht(n.semilla||51);Yi(e,t,n.n||1500,(i,a)=>vd(e,t,i,a,W(.007,.036,ge(t(),2.2))*ri*2,n.col||["#5f574a","#a39a88"]))}})},K0=(n,e,t,i)=>Qp(n,{...Ry[e](t),px:i});function Py(n){let e=Ht(n),t=Float32Array.from({length:4096},e),i=(o,r)=>t[(o&63)<<6|r&63],a=(o,r)=>{let s=Mt(o),l=Mt(r),c=o-s,u=r-l,d=c*c*(3-2*c),f=u*u*(3-2*u);return W(W(i(s,l),i(s+1,l),d),W(i(s,l+1),i(s+1,l+1),d),f)};return(o,r,s=4)=>{let l=0,c=.5;for(let u=0;u<s;u++){l+=c*a(o,r);let d=o*1.62+r*1.18+7.3;r=r*1.62-o*1.18+3.1,o=d,c*=.5}return l}}function r1(n,e=10,t=!1){let i=[],a=n.length,o=r=>t?n[(r%a+a)%a]:n[Pe(r,0,a-1)];for(let r=0;r<(t?a:a-1);r++){let[s,l,c,u]=[o(r-1),o(r),o(r+1),o(r+2)];for(let d=0;d<e;d++){let f=d/e,p=l.map((h,v)=>.5*(2*l[v]+((c[v]??0)-(s[v]??0))*f+(2*(s[v]??0)-5*l[v]+4*(c[v]??0)-(u[v]??0))*f*f+(3*l[v]-(s[v]??0)-3*(c[v]??0)+(u[v]??0))*f*f*f));i.push(p)}}return t||i.push([...n[a-1]]),i}var Iy=(n,e)=>e?[...n,n[0]]:n;function Q0(n,e,{malla:t=256,mapa:i=512,suelos:a}){let o=e.lado,r=t+1,s=new Float32Array(r*r),l=Py(e.semilla||1),c=i,u=new Float32Array(c*c).fill(99),d=new Float32Array(c*c).fill(99),f=new Float32Array(c*c).fill(0),p=(te,ue,Se,xe)=>{for(let Ve=0;Ve<ue.length-1;Ve++){let[Ue,We,Fe=Se]=ue[Ve],[_t,mt,Ct=Se]=ue[Ve+1],Ge=((rt(Ue,_t)-xe)/o+.5)*c,$t=((Le(Ue,_t)+xe)/o+.5)*c,K=((rt(We,mt)-xe)/o+.5)*c,Zt=((Le(We,mt)+xe)/o+.5)*c,At=_t-Ue,zt=mt-We,$=At*At+zt*zt||1;for(let Oe=Le(0,Mt(K));Oe<=rt(c-1,Ka(Zt));Oe++)for(let De=Le(0,Mt(Ge));De<=rt(c-1,Ka($t));De++){let Te=((De+.5)/c-.5)*o,G=((Oe+.5)/c-.5)*o,z=Pe(((Te-Ue)*At+(G-We)*zt)/$),ee=Vt(Te-Ue-At*z,G-We-zt*z)-W(Fe,Ct,z);ee<te[Oe*c+De]&&(te[Oe*c+De]=ee)}}},h=(e.rios||[]).map(te=>r1(te.puntos,12));h.forEach((te,ue)=>p(u,te,e.rios[ue].ancho||5,46));for(let te of e.lagos||[]){let ue=Ht(Xe(te.x*7+te.z*13+te.r)),Se=te.n??7;for(let xe=0;xe<Se;xe++){let Ve=xe*2.4+ue(),Ue=xe?te.r*W(.35,.72,ue()):0,We=te.r*(xe?W(.24,.46,ue()):.62),Fe=[te.x+k(Ve)*Ue*(te.e||1),te.z+I(Ve)*Ue,We];p(u,[Fe,[Fe[0]+.1,Fe[1],We]],We,46)}}let v=e.bulto??1,g=(te,ue,Se)=>{let xe=ue+(l(ue*.042+3,Se*.042+8,3)-.44)*17*v,Ve=Se+(l(ue*.042+40,Se*.042+21,3)-.44)*17*v;ue=xe,Se=Ve;let Ue=Pe((ue/o+.5)*c-.5,0,c-1.001),We=Pe((Se/o+.5)*c-.5,0,c-1.001),Fe=Mt(Ue),_t=Mt(We),mt=Ue-Fe,Ct=We-_t;return W(W(te[_t*c+Fe],te[_t*c+Fe+1],mt),W(te[(_t+1)*c+Fe],te[(_t+1)*c+Fe+1],mt),Ct)},m=typeof e.veredas=="function"?e.veredas({rio:(te,ue)=>g(u,te,ue),ruido:l}):e.veredas||[],b=m.map(te=>r1(te.puntos,10,te.cierra));b.forEach((te,ue)=>p(d,Iy(te,m[ue].cierra),m[ue].ancho||1.6,12));for(let te of e.claros||[])for(let ue=0;ue<c;ue++)for(let Se=0;Se<c;Se++){let xe=((Se+.5)/c-.5)*o,Ve=((ue+.5)/c-.5)*o,Ue=Vt(xe-te.x,Ve-te.z)/(te.r*(.42+1.25*l(xe*.035+3,Ve*.035+te.r,4)));f[ue*c+Se]=Le(f[ue*c+Se],1-Gt(.7,1.1,Ue))}let M=e.plano||[];function w(te,ue){let Se=Vt(te,ue)/(o*.5),xe=g(u,te,ue),Ve=l(te*.011+5,ue*.011+9,4)-.47,Ue=l(te*.034+1,ue*.034+2,3)-.44,We=1.5+(e.ondula??9)*Ve+(e.menudo??2)*Ue+(e.borde??34)*ge(Gt(.5,1.02,Se),1.6)*(.55+1.1*l(te*.016+11,ue*.016+4,4));for(let Fe of M)We=W(We,Fe.y??1.2,1-Gt(Fe.r*.7,Fe.r*1.25,Vt(te-Fe.x,ue-Fe.z)));return We=Le(We,.55+.5*Ue),We=W(.42+.35*Ue,We,Gt(.5,e.vega??34,xe)),xe<3&&(We=W(-(e.hondo??1.9),We,Gt(-6,2.2,xe))),We}for(let te=0;te<r;te++)for(let ue=0;ue<r;ue++)s[te*r+ue]=w((ue/t-.5)*o,(te/t-.5)*o);let _=(te,ue)=>{let Se=Pe((te/o+.5)*t,0,t-.001),xe=Pe((ue/o+.5)*t,0,t-.001),Ve=Mt(Se),Ue=Mt(xe),We=Se-Ve,Fe=xe-Ue,_t=s[Ue*r+Ve],mt=s[Ue*r+Ve+1],Ct=s[(Ue+1)*r+Ve],Ge=s[(Ue+1)*r+Ve+1];return We+Fe<1?_t+(mt-_t)*We+(Ct-_t)*Fe:Ge+(Ct-Ge)*(1-We)+(mt-Ge)*(1-Fe)},y=(te,ue)=>Vt(_(te+1.5,ue)-_(te-1.5,ue),_(te,ue+1.5)-_(te,ue-1.5))/3,x=new Float32Array(r*r*3),A=new Int8Array(r*r*4),F=new Uint32Array(t*t*6),L=o/t;for(let te=0;te<r;te++)for(let ue=0;ue<r;ue++){let Se=te*r+ue,xe=s[te*r+rt(t,ue+1)]-s[te*r+Le(0,ue-1)],Ve=s[rt(t,te+1)*r+ue]-s[Le(0,te-1)*r+ue],Ue=1/Vt(xe,2*L,Ve);x.set([(ue/t-.5)*o,s[Se],(te/t-.5)*o],Se*3),A.set([Xe(-xe*Ue*127),Xe(2*L*Ue*127),Xe(-Ve*Ue*127)],Se*4)}let E=0;for(let te=0;te<t;te++)for(let ue=0;ue<t;ue++){let Se=te*r+ue;F[E++]=Se,F[E++]=Se+r,F[E++]=Se+1,F[E++]=Se+1,F[E++]=Se+r,F[E++]=Se+r+1}let D=new St;D.setAttribute("position",new je(x,3)),D.setAttribute("normal",new je(A,4,!0)),D.setIndex(new je(F,1));let S=new Uint8Array(c*c*4),C=new Uint16Array(c*c);for(let te=0;te<c;te++)for(let ue=0;ue<c;ue++){let Se=te*c+ue,xe=((ue+.5)/c-.5)*o,Ve=((te+.5)/c-.5)*o,Ue=l(xe*.12,Ve*.12,3)-.45;S[Se*4]=255*(1-Gt(-1,9,g(u,xe,Ve)+Ue*9)),S[Se*4+1]=255*Pe(1-Gt(-.7,1.5,g(d,xe,Ve)+Ue*2.4)),S[Se*4+2]=255*Pe(g(f,xe,Ve)+Ue*.3),S[Se*4+3]=255*Gt(.45,.85,y(xe,Ve)+Ue*.25),C[Se]=ws.toHalfFloat(_(xe,Ve))}let R=64,P=new Uint8Array(R*R*4);for(let te=0;te<R;te++)for(let ue=0;ue<R;ue++){let Se=((ue+.5)/R-.5)*o,xe=((te+.5)/R-.5)*o,Ve=[1,1,1],Ue=1,We=0;for(let Fe of e.tintes||[]){let _t=Vt(Fe.x,Fe.z)||1,mt=(Se*Fe.x+xe*Fe.z)/_t,Ct=Fe.seca&&mt>_t?rt(Vt(Se-Fe.x,xe-Fe.z),Xt(Se*Fe.z-xe*Fe.x)/_t):Vt(Se-Fe.x,xe-Fe.z),Ge=1.6*(1-Gt(Fe.r*.6,Fe.r*1.5,Ct+(l(Se*.03,xe*.03,3)-.45)*Fe.r*.9));Ue+=Ge,We=Le(We,Ge/1.6*(Fe.seca||0));for(let $t=0;$t<3;$t++)Ve[$t]+=Ge*Fe.c[$t]}P.set([...Ve.map(Fe=>Pe(Fe/Ue*127.5,0,255)),Pe(We)*255],(te*R+ue)*4)}let N=new An(P,R,R,Dn,mn);N.minFilter=N.magFilter=qt,N.needsUpdate=!0;let V=new An(S,c,c,Dn,mn),T=new An(C,c,c,Ja,qn);for(let te of[V,T])te.minFilter=te.magFilter=qt,te.needsUpdate=!0;let U=512,O=new An(new Uint8Array(U*U*4),U,U,Dn,mn);O.minFilter=O.magFilter=qt,O.needsUpdate=!0;function H(te,ue,Se){let xe=new Float32Array(U*U*4);for(let Ue of te)for(let We of Ue.lista){let Fe=Le(.75,Ue.radio*We.talla*U/o),_t=(We.x/o+.5)*U-.5,mt=(We.z/o+.5)*U-.5;for(let Ct=Le(0,Ka(mt-Fe));Ct<=rt(U-1,Mt(mt+Fe));Ct++)for(let Ge=Le(0,Ka(_t-Fe));Ge<=rt(U-1,Mt(_t+Fe));Ge++){let $t=(Ct*U+Ge)*4,K=(1-Vt(Ge-_t,Ct-mt)/(Fe*1.25))*(Ue.fuerza??.8),Zt=.8+.4*We.azar;if(!(K<=0)){for(let At=0;At<3;At++)xe[$t+At]+=K*Ue.col[At]*Zt;xe[$t+3]+=K}}}let Ve=O.image.data;for(let Ue=0;Ue<xe.length;Ue+=4){let We=xe[Ue+3];if(We>0)for(let Fe=0;Fe<3;Fe++)Ve[Ue+Fe]=255*Et(Pe(xe[Ue+Fe]/We));Ve[Ue+3]=255*(1-Uo(-We*1.15))}O.needsUpdate=!0,Q.rangoM.value.set(ue,Se)}let X=null;e.dibujo&&(X=new di(e.dibujo),X.flipY=!1,X.minFilter=kt,X.anisotropy=4);let q=Zp(n,o,i<512?512:1024),Z=Jp(n,a),Q={tapT:{value:Z.texture},manT:{value:q.texture},ladoM:{value:q.width},dibT:{value:X},mataT:{value:O},rangoM:{value:new Ye(80,120)},mapaT:{value:V},ladoT:{value:o},escala:{value:new ut(...e.escala||[4,4,4,5])},tinteT:{value:new ke(...e.tinte||[1,1,1])},sombraT:{value:e.sotobosque??1},regionT:{value:N},verdorT:{value:new ut(...e.verdor||[.05,.075,.025,0])},cespedT:{value:new ke(...e.cesped?.sube||[1,1,1])},cespedC:{value:new ke(...e.cesped?.col||[.05,.09,.02])},pradoT:{value:e.cesped?.prado??0},bosqueT2:{value:new ke(...e.cesped?.hojarasca||[1,1,1])},marca:{value:new ut(0,0,1,0)},marcaC:{value:new ke("#ffd185")}},se=vi(new Oi,X?"terreno-plano":"terreno",Q,[["#include <common>",`#include <common>
varying vec3 vMu;varying vec3 vNo;`],["#include <begin_vertex>","vec3 transformed=position;vMu=position;vNo=normal.xyz;"]],[["#include <common>",`#include <common>
${ko}${ii}uniform vec3 ojo;uniform float lupa;uniform sampler2DArray tapT;uniform sampler2D manT,mapaT;uniform sampler2D regionT,mataT${X?",dibT":""};uniform vec2 rangoM;uniform float ladoT,sombraT;uniform vec4 escala,marca;uniform vec3 tinteT,marcaC;uniform vec4 verdorT;uniform vec3 cespedT,cespedC,bosqueT2;uniform float pradoT;varying vec3 vMu,vNo;
// Dos lecturas a distinta escala y giro: el tapete no se nota repetido desde el aire.
// g: c\xF3mo cambia la posici\xF3n entre pixeles vecinos, para leer bien aunque el tapete se salte donde no se ve. De lejos ya no hay relieve que leer.
void lee(float n,vec2 p,vec4 g,float e,float q,float cn,out vec3 a,out vec3 r){mat2 m=mat2(.8,.6,-.6,.8);vec2 u=p/e,w=m*p/(e*2.7)+.37,ux=g.xy/e,uy=g.zw/e,wx=m*ux/2.7,wy=m*uy/2.7;vec3 x=textureGrad(tapT,vec3(u,n),ux,uy).rgb,y=textureGrad(tapT,vec3(w,n),wx,wy).rgb;a=mix(x*x,y*y,q);r=vec3(0.,0.,mix(dot(x,vec3(.33)),dot(y,vec3(.33)),q));if(cn>0.)r.xy=(mix(textureGrad(tapT,vec3(u,n+4.),ux,uy).xy,textureGrad(tapT,vec3(w,n+4.),wx,wy).xy,q)*2.-1.)*cn;}
// Ruido de detalle con una sola lectura, y manchas ya horneadas.
uniform float ladoM;float rt(vec2 p){vec2 i=mod(floor(p),256.),f=fract(p);return textureLod(manT,.5+(i+f*f*(3.-2.*f)+.5)/ladoM,0.).r;}
vec4 man(float x,float y){return texture2D(manT,(clamp(vMu.xz/ladoT+.5,.001,.999)+vec2(x,y))*.5);}`],["#include <map_fragment>",`vec2 pT=vMu.xz;vec4 mT=texture2D(mapaT,pT/ladoT+.5),mA0=man(0.,0.),mA1=man(1.,0.);${X?"":"vec4 mA2=man(0.,1.);"}float dT=length(vViewPosition),lj=smoothstep(14.,70.,dT),nT=mA0.r,nG=mA0.g,k1=mix(smoothstep(.3,.7,mA0.b),.62,lj),cn=1.-smoothstep(64.,110.,dT);vec4 gT4=vec4(dFdx(pT),dFdy(pT));
 vec3 a0,a1,a2,a3,r0,r1,r2,r3;lee(0.,pT,gT4,escala.x,k1,cn,a0,r0);a1=a2=a3=a0;r1=r2=r3=r0;
 // La mezcla respeta el relieve de cada tapete: las piedras asoman antes que la tierra.
 // Cada tapete se lee solo donde alcanza a asomarse: en casi todo el suelo hay uno o dos.
 float hu=mT.r,sqT=0.,cl,pi,ro;
 ${X?"":`sqT=texture2D(regionT,pT/ladoT+.5).a;cl=mT.b+(nG-.47)*1.1;pi=mT.g*(.30+1.05*smoothstep(.30,.66,mA2.r));
 if(cl>.02)lee(1.,pT,gT4,escala.y,k1,cn,a1,r1);if(pi>.06||sqT>0.)lee(2.,pT,gT4,escala.z,k1,cn,a2,r2);if(mT.a>.01||hu>.06)lee(3.,pT,gT4,escala.w,k1,cn,a3,r3);
 cl=smoothstep(.28,.62,cl+(r1.z-r0.z)*.35);pi=smoothstep(.34,.80,pi+(r2.z-.4)*.45)*mix(.5,.26,lj);ro=smoothstep(.35,.65,mT.a+(r3.z-.4)*.6);`}
 ${X?"":`// Los desiertos muestran su arena: casi sin musgo ni hojarasca. Sus piedritas siguen a la vista.
 {cl*=1.-.85*sqT;pi=max(pi,sqT*(.72+.28*k1));if(sqT>.02){vec3 mA=textureLod(tapT,vec3(pT*.01,2.),9.).rgb;mA*=mA;float oA=mA2.g,fO=(pT.x*.55+pT.y*.84)*9.+mA2.b*16.,on=sin(fO);vec3 ar=mA*vec3(1.75,1.62,1.45)*mix(.88,1.10,smoothstep(.25,.75,oA))*(.94+.12*rt(pT*3.))*(1.+on*.07*(1.-smoothstep(12.,60.,dT)));{vec2 uA=pT/escala.z*1.7+.13,uB=mat2(.8,.6,-.6,.8)*pT/escala.z*.9;vec3 wL=vec3(.33);float f1=dot(texture(tapT,vec3(uA,2.)).rgb,wL)/max(dot(textureLod(tapT,vec3(uA,2.),5.5).rgb,wL),.05),f2=dot(texture(tapT,vec3(uB,2.)).rgb,wL)/max(dot(textureLod(tapT,vec3(uB,2.),5.5).rgb,wL),.05);float fA=clamp(f1*f2,.45,1.7);ar*=mix(1.,fA*fA,.9);float pG=rt(pT*9.)*rt(pT*23.+5.);ar*=1.-.42*smoothstep(.52,.66,pG)*(1.-lj)+.10*smoothstep(.3,.1,pG);}float qA=sqT*(.62+.3*smoothstep(.35,.6,oA));a2=mix(a2,ar,qA);r2.xy=mix(r2.xy,vec2(.55,.84)*cos(fO)*.22*(1.-lj),qA);}}`}${X?"vec3 dj=texture2D(dibT,pT/ladoT+.5).rgb;float bo=(rt(pT*2.3)-.5)*mix(.34,.12,lj);if(dj.g+bo>.16)lee(1.,pT,gT4,escala.y,k1,cn,a1,r1);cl=smoothstep(.36,.64,dj.g+bo+(r1.z-r0.z)*.2);pi=smoothstep(.40,.60,dj.r+bo*.5);ro=smoothstep(.36,.64,dj.b+bo*.7);float ce=(1.-cl)*(1.-pi)*(1.-ro),bp=smoothstep(.10,.42,dj.r+bo*.35)*(1.-pi);if(pi>0.)lee(2.,pT,gT4,escala.z,k1,cn,a2,r2);if(ro>0.||bp>0.||hu>.06)lee(3.,pT,gT4,escala.w,k1,cn,a3,r3);":""}
 float gv=smoothstep(.55,.95,hu+(r3.z-.4)*.5+(nT-.5)*.35);
 vec3 aT=mix(a0,a1,cl),rT=mix(r0,r1,cl);aT=mix(aT,a2,pi);rT=mix(rT,r2,pi);aT=mix(aT,a3*mix(.85,.42,gv),max(ro,gv*.85));rT=mix(rT,r3,max(ro,gv*.85));
 ${X?`// El c\xE9sped se aclara hasta igualar a las briznas que crecen encima; la grava se asienta y su orilla es de tierra.
 aT=mix(aT,mix(aT*cespedT,cespedC*(.55+rT.z*1.5),.55),ce);aT*=mix(vec3(1.),bosqueT2,cl*(1.-pi)*(1.-ro));aT=mix(aT,a3*1.15,bp*.75);aT*=mix(1.,mix(.58,.86,smoothstep(.50,.80,dj.r)),pi);
 {// Flores silvestres en manchones: de lejos son motas de color, no manchas.
  float pr=smoothstep(.46,.66,mA1.g),e1=rt(pT*2.1+7.),e2=rt(pT*.9+19.);vec3 cP=mix(vec3(.50,.40,.07),mix(vec3(.55,.54,.47),vec3(.40,.22,.42),step(.62,mA1.b)),step(.48,mA1.a));aT=mix(aT,cP,ce*pr*smoothstep(.55,.95,e1*.65+e2*.35)*.34*lj*pradoT);}
 `:""}${X?"aT*=mix(.90,1.12,smoothstep(.22,.74,nG))*mix(.95,1.05,nT)*(1.+.055*(1.-cl)*(1.-pi)*(1.-ro)*smoothstep(-.25,.25,sin(pT.x*.78+pT.y*.46))*(1.-smoothstep(50.,120.,dT)));":"aT*=mix(.74,1.30,smoothstep(.22,.74,nG))*mix(.88,1.12,nT);"}float gT=dot(aT,vec3(.3,.6,.1));aT=mix(vec3(gT),aT,.78);aT=mix(aT,aT*vec3(1.10,.98,.80),smoothstep(.4,.8,mA0.a)*.6);aT*=tinteT*texture2D(regionT,pT/ladoT+.5).rgb*2.;
 float mj=smoothstep(.30,.95,hu);aT*=mix(1.,.46,mj);
 vec4 ma=texture2D(mataT,pT/ladoT+.5);float lM=smoothstep(rangoM.x,rangoM.y,distance(vMu,ojo)*lupa),nM=rt(pT*1.9+rt(pT*.7)*1.4),nM2=rt(pT*4.7+5.);
 // Musgos y brotes que tapizan la tierra h\xFAmeda.
 {float vd=smoothstep(.40,.66,mA1.r+(nM-.5)*.22)*verdorT.w*(1.-.9*sqT)*(1.-pi)*(1.-gv)*(1.-cl);aT=mix(aT,aT*.30+verdorT.rgb*mix(.55,1.25,nM*.5+nM2*.5)*mix(.35,1.75,smoothstep(.12,.62,rT.z)),vd);}
 // Bajo cada mata hay penumbra; de lejos la mata misma es color y volumen del suelo.
 aT*=1.-.42*ma.a*(1.-lM);float cM=lM*smoothstep(.18,.72,ma.a*1.15+(nM*.6+nM2*.4-.5)*.75);{vec3 vM=ma.rgb*ma.rgb;vM=mix(vec3(dot(vM,vec3(.3,.6,.1))),vM,.70);aT=mix(aT,vM*mix(.20,.66,nM*.55+nM2*.45)*mix(.55,1.6,smoothstep(.12,.62,rT.z)),cM*.9);}
 ${X?"":`// Laderas secas: capas de roca de colores que siguen la altura, como en los ca\xF1ones.
 {float la=smoothstep(.10,.34,1.-vNo.y/length(vNo))*smoothstep(.15,.55,sqT);if(la>.01){float yE=vMu.y*.62+mA2.a*2.6,e1=ru(vec2(yE,7.)),e2=ru(vec2(yE*3.1,19.)),e3=ru(vec2(yE*.37,41.)),gE=dot(aT,vec3(.3,.6,.1));
  vec3 cE=mix(vec3(1.22,.80,.60),vec3(1.16,1.04,.86),smoothstep(.35,.65,e1));cE=mix(cE,vec3(1.02,.66,.54),smoothstep(.62,.8,e3));aT=mix(aT,mix(gE,.17,.55)*cE*mix(.72,1.25,e2)*mix(.86,1.12,rt(pT*.9)),la*.86);}}`}
 diffuseColor.rgb=aT;`],["#include <normal_fragment_begin>","float faceDirection=1.;vec3 nW=normalize(vNo);nW=normalize(nW+vec3(rT.x,0.,-rT.y)*mix(.95,.4,lj)+vec3(nM-.5,0.,nM2-.5)*cM*1.1);vec3 normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 irradiance+=ambiente(normal)*mix(1.,.72,(1.-cl)*(1.-pi)*sombraT);{vec3 HT=normalize(directLight.direction+geometryViewDir);reflectedLight.directDiffuse+=directLight.color*pow(max(dot(normal,HT),0.),60.)*mj*.05;}
 if(marca.w>.001){float dM=distance(vMu.xz,marca.xy)/marca.z;totalEmissiveRadiance+=marcaC*marca.w*(exp(-pow((dM-1.)*marca.z/max(.10,distance(vMu,ojo)*.010),2.)));}`]]),ne=new nt(D,se);ne.renderOrder=800,ne.receiveShadow=!0,ne.frustumCulled=!1,ne.matrixAutoUpdate=!1;let Ae=te=>(ue,Se)=>g(te,ue,Se);return{malla:ne,libera:()=>{D.dispose(),se.dispose();for(let te of[V,T,N,O,X,q,Z])te?.dispose()},mata:H,altura:_,pendiente:y,rio:Ae(u),vereda:Ae(d),claro:Ae(f),rios:h,veredas:b,alturas:T,lado:o,ruido:l,uniforms:Q}}var{PI:Kr,sin:Na,cos:fl,hypot:bd,sqrt:Ly,max:eu,min:s1,abs:Dy}=Math,$r=Kr*2,bi=26,mo=8.4,Jr=17.2,Ny={araucaria:[[-5.5,-4.5,.8],[2.5,-9.5,.64],[-11.5,1.5,.56],[21,-7,.4]],ginkgo:[[-1.5,-.5,.78],[10,-8,.6],[-20.5,-8.5,.52]],braquifilum:[[-8.5,-10,.62],[6.5,-3,.55],[-3,-21.3,.6],[12.5,-18,.5]],arborescente:[[-6.5,5,.95],[-10.5,7,.7],[1.5,3.4,.62],[12.2,.5,.8],[-12,-5.5,.85],[6.5,21.8,.4]]};function Uy(){let n=document.createElement("canvas");n.width=1024,n.height=512;let e=n.getContext("2d"),t=Ht(5),i=(o,r,s,l,c)=>{let u=bd(s-o,l-r),d=Math.atan2(l-r,s-o);e.save(),e.translate(o,r),e.rotate(d),e.beginPath(),e.moveTo(0,-c),e.bezierCurveTo(u*.2,-c*.35,u*.8,-c*.35,u,-c),e.bezierCurveTo(u+c,-c,u+c,c,u,c),e.bezierCurveTo(u*.8,c*.35,u*.2,c*.35,0,c),e.bezierCurveTo(-c,c,-c,-c,0,-c),e.fill(),e.stroke(),e.restore()};e.shadowColor="rgba(24,12,8,.9)",e.shadowBlur=12,e.fillStyle="#d2c199",e.strokeStyle="rgba(48,28,18,.7)",e.lineWidth=2.4,e.lineCap="round";let a=[];for(let o=0;o<=46;o++){let r=o/46;a.push([250+545*r,300-120*Na(Kr*s1(1,eu(0,(.3-r)/.3))*.5)-34*Na(Kr*r)+66*eu(0,r-.62)**1.3])}for(let o=5;o<25;o++){let[r,s]=a[o],l=(o-5)/20,c=74*Na(Kr*(.16+.74*l));e.lineWidth=7,e.strokeStyle="rgba(48,28,18,.8)";for(let u of[0,1])e.beginPath(),e.moveTo(r,s),e.quadraticCurveTo(r+13,s+c*.55,r-8+t()*5,s+c),u&&(e.lineWidth=4.4,e.strokeStyle="#cdbb92"),e.stroke()}e.strokeStyle="rgba(48,28,18,.85)",e.lineWidth=2,a.forEach(([o,r],s)=>{let l=s/46,c=10.5*Na(Kr*(.1+.62*(1-l)+.1))+1.5,u=a[s1(46,s+1)],d=Math.atan2(u[1]-r,u[0]-o);e.save(),e.translate(o,r),e.rotate(d),e.beginPath(),e.roundRect(-5,-c*.6,9.5,c*1.2,3),e.fill(),e.stroke(),s>3&&s<36&&(e.beginPath(),e.moveTo(-2,-c*.6),e.lineTo(5,-c*1.75),e.lineTo(8,-c*1.6),e.lineTo(4,-c*.5),e.fill(),e.stroke()),e.restore()}),i(a[24][0],a[24][1]+10,556,372,9),i(556,372,520,432,7),i(520,432,566,446,5),i(a[26][0]-14,a[26][1]+4,590,356,8),i(a[7][0],a[7][1]+26,318,372,6),i(318,372,352,414,5),e.save(),e.translate(a[0][0]-6,a[0][1]-4),e.rotate(-.35),e.beginPath(),e.moveTo(6,-17),e.bezierCurveTo(-22,-30,-58,-20,-84,-2),e.bezierCurveTo(-88,6,-78,9,-70,8),e.lineTo(-20,10),e.bezierCurveTo(-4,14,10,6,6,-17),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-6,17),e.bezierCurveTo(-34,22,-60,20,-78,14),e.lineTo(-76,21),e.bezierCurveTo(-50,30,-18,30,2,24),e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(48,28,18,.9)";for(let[o,r,s,l]of[[-18,-9,7,8],[-40,-6,8,6],[-64,-3,4,3]])e.beginPath(),e.ellipse(o,r,s,l,0,0,$r),e.fill();e.fillStyle="#e9ddc0";for(let o=0;o<9;o++)e.beginPath(),e.moveTo(-72+o*6,8),e.lineTo(-69+o*6,15),e.lineTo(-67+o*6,8),e.fill();return e.restore(),n}var Fy=`float o=(rp(vec2(w*9.,3.),9.)-.5)*2.4+(rp(vec2(w*43.,9.),43.)-.5)*.7,y=vH+o,ma=fp(vec2(w*72.,y*1.25),72.),mi=fp(vec2(w*230.,h*3.1),230.),gr=rp(vec2(w*620.,h*9.),620.),li=rp(vec2(w*26.,y*7.),26.);
 // Suelo vivo, arcilla roja, limo verdoso, arenisca, grava de un r\xEDo antiguo y lodo oscuro.
 vec3 q=vec3(.052,.036,.024);q=mix(q,vec3(.150,.074,.046),smoothstep(.9,1.9,y));q=mix(q,vec3(.124,.122,.092),smoothstep(3.9,4.25,y));q=mix(q,vec3(.160,.070,.052),smoothstep(5.6,5.95,y));q=mix(q,vec3(.300,.220,.135),smoothstep(8.4,8.75,y));q=mix(q,vec3(.108,.068,.060),smoothstep(11.2,11.6,y));q=mix(q,vec3(.060,.046,.044),smoothstep(13.4,16.,y));
 float ar=smoothstep(8.4,8.8,y)*smoothstep(11.4,11.,y);
 alb=q*mix(.58,1.44,ma)*mix(.70,1.30,mi)*mix(.84,1.16,gr)*mix(1.,mix(.80,1.16,li),.35+.65*ar);
 // Grietas del lodo que se sec\xF3 al sol hace millones de a\xF1os.
 float gi=abs(fp(vec2(w*96.,h*.85),96.)-.47);alb*=1.-.45*smoothstep(.012,.0,gi)*(1.-ar)*smoothstep(1.6,2.6,y);
 vec4 pi=piedras(vec2(w*150.,h*.92),150.);float en=smoothstep(11.1,11.7,y)*smoothstep(13.4,12.8,y);alb=mix(alb,vec3(.25,.19,.145)*mix(.55,1.35,pi.y)*(1.+.35*pi.w)*mix(.75,1.2,mi),smoothstep(1.,.86,pi.x)*step(mix(.90,.25,en),pi.z)*smoothstep(1.2,2.2,y));`;async function l1(n,{q:e,pausa:t,ligeros:i}){globalThis.MESO_LIGEROS=i;let a=new un,o=$0(a,n,{sombra:e.sombra,reflejos:!1,neblina:[1e6,2e6]}),r=[];o.bov.malla.visible=!1,o.pon({hora:10,azimut:-52,era:1,agua:0,dorado:.18});for(let[T,U]of[["hojarasca",{tierra:["#2b2219","#55422f","#6a543c"],n:900,verde:0}],["musgo",{}],["barro",{}],["grava",{}]])r.push(K0(n,T,U,e.suelo)),await t();let s=Array.from({length:28},(T,U)=>{let O=U/28*$r;return[Jr*Na(O),Jr*fl(O)]}),l=Q0(n,{lado:58,semilla:23,ondula:0,menudo:5,borde:0,bulto:.22,vega:7,hondo:1.4,lagos:[{x:6.4,z:5.6,r:5.4,n:6}],plano:[{x:-4,z:-5,r:9,y:2.3}],veredas:[{puntos:s,cierra:!0,ancho:1.5}],claros:[{x:-14,z:12,r:15},{x:16,z:-8,r:15},{x:3,z:15,r:9},{x:-12,z:-12,r:12}],verdor:[.045,.075,.022,.85],sotobosque:.6,escala:[3.6,3.4,3.2,3.6]},{suelos:r,malla:160,mapa:256});r.forEach(T=>T.libera()),await t();let c=C0(l,{R:bi,cy:mo,capas:Fy,dibujo:Uy()}),u=X0(l,o,{fondo:"#2c3a24"});a.add(c.suelo,c.cuerpo,u);let d=Z0(a,n,{px:64}),f=Ht(41),p=[],h=(T,U,O=1)=>{let H=Y0(n,T,{px:e.px,corte:e.px,variantes:O}),X=d.siembra(H,U,{lejos:!1,alcance:4e3,celda:60});return X.crece.fill(1),P0(X)},v=(T,U,O,H={})=>({x:T,z:U,y:l.altura(T,U)-.05,giro:f()*$r,talla:O,azar:f(),v:Math.floor(f()*4),...H});for(let[T,U]of Object.entries(Ny)){h(Da[T],U.map(([O,H,X])=>v(O,H,X)),e.variantes).id=T;for(let[O,H]of U)p.push([O,H,1.1]);await t()}let g=(T,U,O,H)=>{let X=[];for(let q=0;q<T*14&&X.length<T;q++){let Z=f()*$r,Q=23.2*Ly(f()),se=Q*Na(Z),ne=Q*fl(Z),Ae=Dy(Q-Jr);l.altura(se,ne)<.12||!H(se,ne,Q,Ae)||p.some(([Be,te,ue])=>bd(Be-se,te-ne)<ue*U)||X.some(Be=>bd(Be.x-se,Be.z-ne)<U*.8)||X.push(v(se,ne,O[0]+(O[1]-O[0])*f()))}return X},m=e.hierba;for(let[T,U,O,H,X]of[["williamsonia",9,2.6,[.7,1.05],(q,Z,Q,se)=>se>2.5],["cicadeoidea",10,1.9,[.7,1.15],(q,Z,Q,se)=>se>2.2],["nilsonia",44*m,1.05,[.8,1.3],(q,Z,Q,se)=>se>1.7],["coniopteris",190*m,.7,[.8,1.5],(q,Z,Q,se)=>se>1.5],["cladophlebis",330*m,.5,[.8,1.4],(q,Z,Q,se)=>se>1.1],["equisetites",34,.8,[.7,1.1],(q,Z)=>l.altura(q,Z)<.62]]){let q=g(Math.round(U),O,H,X);q.length&&(h(Da[T],q).id=T),await t()}h(Da.leno,[v(9.5,11.6,1.1,{giro:.5}),v(-15,13.5,.9,{giro:2.2})]).id="leno",h(Da.roca,[[12.5,7,.9],[2.4,11.8,.6],[13.2,9.2,.55],[-1.5,8.2,.7],[-14,-13.5,1.1],[.6,12.6,.35]].map(([T,U,O])=>v(T,U,O))).id="roca",d.limpia(),await t();let b=to(bi,{tono:.4}),M=eo(bi,"#e3a552",{hor:"#f2d3a0",cen:"#6f9fb4",aire:.78,piso:-mo/bi}),w=no({R:bi,cy:mo,n:280,colores:["#8fae4a","#c9a24a","#a8572e","#d9c06a"],piso:l.altura}),_=R0({R:bi,n:70,piso:(T,U)=>eu(0,l.altura(T,U))});b.position.y=M.position.y=mo,a.add(b,M,w.o,_.o);let y={},x=Jr*$r,A=async()=>{let T=q=>Array.from({length:q},(Z,Q)=>{let se=-Q/q*$r;return[Jr*Na(se),Jr*fl(se)]}),U=(q,Z)=>{q.s=Z;for(let Q of q.ind)Q.s=Z-Q.gap,Q.rumbo=null},O=await id(a,l,{n:1,tallas:[1.04]},{id:"brachiosaurus",length:22,legs:4},T(40),{aniso:4});U(O,x*.885),y.brachiosaurus=O,await t();let H=await id(a,l,{n:2,tallas:[1,.52]},{id:"stegosaurus",length:9,legs:4},T(40),{aniso:4}),X=H.ind[1];X.gap=6.4,X.lado=X.ladoA=1.7,U(H,x*1.125),y.stegosaurus=H};function F(){let T=y.brachiosaurus,U=y.stegosaurus;if(!(!T||!U))for(let[O,H,X]of[[T,U,17],[U,T,13]])((H.s-O.s)%x+x)%x<X+3&&(O.estado="quieta",O.t=0,O.dura=4)}let L=new j,E=new j(0,mo*.4,0),D=new j,S=new j,C=new wi,R=9,P=0,N=0,V=9;return{S:a,R:bi,cy:mo,nev:w,M:y,B:d,G:l,animales:A,antes({dt:T,t:U,C:O,cambia:H,ojo:X,giro:q,noche:Z,r:Q,dpr:se,quieto:ne}){let Ae=10+10.4*Z;o.pon({hora:Ae,azimut:-52+q*180/Kr-48*Z,dorado:.18}),I0(o,Z,1.7),L.set(-o.dir.x/o.dir.y,0,-o.dir.z/o.dir.y),c.sol(o),a.environmentIntensity=3.2+Z*3.6,H&&(R=q,d.reparte(O,L,null)),N=eu(0,N-T),D.copy(O.position).sub(E).setLength(bi*.98).add(E),F();for(let Be of Object.values(y))Be.actualiza?.(ne&&P++>9?0:T,X,()=>!0,{atento:N>0?D:null});(V+=T)>(Q>200?0:.09)&&(V=0,o.sigue(E,bi*.95)),M.userData.u.noche.value=Z,M.userData.u.rp.value=Q*se,M.userData.u.t.value=ne?0:U,b.rotation.y=q,w.u.px.value=Q*.05*se,w.u.luz.value.setScalar(1.5-1.15*Z),w.mueve(T,U),_.u.t.value=U,_.u.noche.value=Z,_.u.px.value=Q*.05*se},paso(){let T=y.brachiosaurus?.ind[0];return T?Math.atan2(T.x,T.z):null},mira:(T=3)=>N=T,llama(T){let U=y[T];U?.ind&&U.ruge(U.ind[0])},agita:T=>w.agita(T),ancla(T,U=S){let O=y[T];if(O?.ind){let X=O.ind[0];return T==="stegosaurus"?U.set(X.x,X.y+X.alto*.86,X.z):(X.an.cabeza(U),U)}let H=d.grupos.find(X=>X.id===T);return H?U.set(H.x[0],H.y[0]+H.alto*H.t[0]*.8,H.z[0]):T==="fosil"?U.set(bi*.75*Na(R+.1),mo-bi*.62,bi*.75*fl(R+.1)):null},tapa(T,U,O){let H=4.4*bi;C.origin.set(H*.98*Na(O),mo+H*.2,H*.98*fl(O)),C.direction.copy(U).sub(C.origin);let X=C.direction.length();C.direction.divideScalar(X);let q=d.toca(C,null,{chicas:!1,vale:Z=>Z.id!==T});return!!q&&q.t<X-1},toca(T,U){let O=null;for(let[X,q]of Object.entries(y)){let Z=q.toca?.(T,()=>U);Z&&(!O||Z.t<O.t)&&(O={t:Z.t,id:X,q:Z.q,m:q})}let H=d.toca(T,null,{chicas:!1});return H&&(!O||H.t<O.t-6)?{id:H.g.id,planta:!0}:(O&&O.m.ruge(O.q),O&&{id:O.id,animal:!0})}}}var{PI:nu,sin:$o,cos:dl,sqrt:zy,max:yd,min:_d,acos:Oy,exp:wA,abs:AA}=Math,Ua=nu/180,tu=(n,e,t=1)=>new j(t*dl(n*Ua)*$o(e*Ua),t*$o(n*Ua),t*dl(n*Ua)*dl(e*Ua)),c1=[19.4,-99.1,10,20.7,-103.3,5,25.7,-100.3,5,40.7,-74,10,34,-118.2,9,41.9,-87.6,7,29.8,-95.4,6,32.8,-96.8,6,33.7,-84.4,5,25.8,-80.2,5,43.7,-79.4,6,45.5,-73.6,4,37.8,-122.4,6,47.6,-122.3,4,49.3,-123.1,3,39.7,-105,4,33.4,-112.1,4,42.4,-71.1,5,38.9,-77,5,14.6,-90.5,3,9.9,-84.1,2,9,-79.5,2,23.1,-82.4,3,18.5,-69.9,3,4.7,-74.1,6,6.2,-75.6,3,10.5,-66.9,4,-.2,-78.5,3,-2.2,-79.9,3,-12,-77,6,-16.5,-68.1,2,-23.6,-46.6,10,-22.9,-43.2,8,-19.9,-43.9,4,-15.8,-47.9,4,-12.9,-38.5,3,-8,-34.9,3,-3.7,-38.5,3,-30,-51.2,3,-34.6,-58.4,8,-34.9,-56.2,2,-33.4,-70.7,5,-31.4,-64.2,2,51.5,-.1,8,53.5,-2.2,4,48.9,2.4,8,45.8,4.8,3,43.3,5.4,3,40.4,-3.7,6,41.4,2.2,5,38.7,-9.1,3,52.4,4.9,5,50.9,4.4,4,51.2,6.8,6,52.5,13.4,5,48.1,11.6,4,53.6,10,3,45.5,9.2,5,41.9,12.5,5,40.9,14.3,4,48.2,16.4,4,47.5,19,3,50.1,14.4,3,52.2,21,4,59.3,18.1,3,59.9,10.8,2,55.7,12.6,3,60.2,24.9,2,59.9,30.3,5,55.8,37.6,9,56.3,44,2,56.8,60.6,3,55,82.9,3,50.5,30.5,4,44.4,26.1,3,38,23.7,4,41,29,8,39.9,32.9,4,30,31.2,9,31.2,29.9,4,36.8,3.1,3,33.6,-7.6,4,36.8,10.2,2,14.7,-17.4,3,5.6,-.2,3,6.5,3.4,8,9.1,7.4,3,12,8.5,3,-4.3,15.3,5,-8.8,13.2,4,9,38.7,4,-1.3,36.8,4,-6.8,39.3,3,-26.2,28,6,-33.9,18.4,4,-29.9,31,3,15.6,32.5,3,24.7,46.7,5,21.5,39.2,4,25.2,55.3,5,33.3,44.4,5,35.7,51.4,7,32.1,34.8,3,33.9,35.5,2,41.3,69.3,3,43.2,76.9,2,34.5,69.2,3,31.5,74.3,6,24.9,67,8,28.6,77.2,10,19.1,72.9,10,22.6,88.4,8,13.1,80.3,6,13,77.6,6,17.4,78.5,6,23,72.6,5,23.8,90.4,8,6.9,79.9,2,16.8,96.2,3,13.8,100.5,7,10.8,106.7,6,21,105.9,5,3.1,101.7,5,1.3,103.8,6,-6.2,106.8,10,-7.3,112.7,4,14.6,121,9,25,121.5,5,22.3,114.2,8,23.1,113.3,9,31.2,121.5,10,30.3,120.2,5,32.1,118.8,5,39.9,116.4,10,39.1,117.2,6,30.6,114.3,6,29.6,106.6,6,30.7,104.1,6,34.3,108.9,5,41.8,123.4,5,45.8,126.5,4,36.1,120.4,5,43.8,87.6,2,37.6,127,9,35.2,129.1,4,39,125.8,2,35.7,139.7,11,34.7,135.5,8,35.2,136.9,6,33.6,130.4,4,43.1,141.3,3,43.1,131.9,2,-33.9,151.2,5,-37.8,145,5,-27.5,153,3,-32,115.9,3,-34.9,138.6,2,-36.8,174.8,2,21.3,-157.9,1],By=[[19.2,-96.1,51.9,4.5],[19.1,-104.3,34,-118.2],[-24,-46.3,31.2,121.5],[26.5,50.2,1.3,103.8],[31.2,121.5,34,-118.2],[1.3,103.8,51.9,4.5],[-23.6,-70.4,31.2,121.5],[40.7,-74,51.5,-.1],[-33.9,151.2,35.7,139.7],[6.5,3.4,41.4,2.2],[-34.6,-58.4,19.2,-96.1],[19.4,-99.1,40.4,-3.7]];function ky(){let t=document.createElement("canvas");t.width=1024,t.height=512;let i=t.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,1024,512),i.globalCompositeOperation="lighter";let a=7,o=()=>(a=a*16807%2147483647)/2147483647,r=(l,c,u,d)=>{let f=(c+180)/360*1024,p=(90-l)/180*512,h=1/yd(.3,dl(l*Ua));i.save(),i.translate(f,p),i.scale(h,1);let v=i.createRadialGradient(0,0,0,0,0,u);v.addColorStop(0,`rgba(255,236,205,${d})`),v.addColorStop(.35,`rgba(255,196,120,${d*.42})`),v.addColorStop(1,"rgba(255,170,90,0)"),i.fillStyle=v,i.fillRect(-u,-u,u*2,u*2),i.restore()};for(let l=0;l<c1.length;l+=3){let[c,u,d]=c1.slice(l,l+3);r(c,u,1.5+d*.42,.95);for(let f=0;f<d*5;f++){let p=o()*nu*2,h=(.5+d*.42)*o()**.7*1.5;r(c+$o(p)*h,u+dl(p)*h,.7+o()*.7,.16+.4*o())}}let s=new di(t);return s.colorSpace=an,s.wrapS=on,s.minFilter=kt,s.anisotropy=4,s}var u1=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n});function f1(n,e){let t=new vn(n);return e&&(t.colorSpace=an),t.wrapS=on,t.minFilter=kt,t.anisotropy=8,t.needsUpdate=!0,t}var Vy=`varying vec2 v;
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
 gl_FragColor=vec4(vec3(a),1.);}`;function Gy(n,e){let t=new Yt(e,e/2,{depthBuffer:!1,generateMipmaps:!0,minFilter:kt,wrapS:on,anisotropy:8}),i=new un,a=new nt(new xn(2,2),new Pt({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Vy}));return a.frustumCulled=!1,i.add(a),n.setRenderTarget(t),n.render(i,new Bn(-1,1,1,-1,0,1)),n.setRenderTarget(null),a.geometry.dispose(),a.material.dispose(),t.texture}async function d1(n,e,{nubesPx:t=2048}={}){let[i,a]=await Promise.all([u1(e.tierra),u1(e.relieve)]),o=new un,r=1,s=.745,l=new pn,c=new pn;o.add(new Co("#8fb0d8",.5));let u=new ta("#fff1dc",4.2);u.position.set(-2.2,2.6,2.6),o.add(u);let d={dia:{value:f1(i,!0)},rel:{value:f1(a)},luz:{value:ky()},nub:{value:Gy(n,t)},sol:{value:new j},noche:{value:0},t:{value:0},sale:{value:0},giroN:{value:0}},f=new Pt({uniforms:d,vertexShader:"varying vec3 vL,vW,vV;varying vec2 vU;void main(){vL=normalize(position);vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=normalize(mat3(modelMatrix)*vL);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vL,vW,vV;varying vec2 vU;uniform sampler2D dia,rel,luz,nub;uniform vec3 sol;uniform float noche,t,sale;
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
 float f=pow(1.-max(dot(n,v),0.),2.6);c+=vec3(.16,.42,1.)*f*mix(.12,1.25,d);gl_FragColor=vec4(c*sale,1.);}`}),p=new nt(new On(s,128,96).rotateY(-nu/2),f),h=new nt(new On(s*1.075,96,64),new Pt({side:tn,transparent:!0,depthWrite:!1,...Ei,uniforms:d,vertexShader:"varying vec3 vW,vV;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 vW,vV;uniform vec3 sol;uniform float sale;void main(){float k=max(0.,-dot(normalize(vW),normalize(vV)));float a=pow(smoothstep(0.,.37,k),2.4);float d=smoothstep(-.35,.45,dot(normalize(vW),sol));gl_FragColor=vec4(mix(vec3(.10,.22,.62),vec3(.24,.56,1.),d)*a*mix(.16,1.1,d)*sale,1.);}"})),v=[],g=[],m=[],b=[],M=0;By.forEach(([T,U,O,H],X)=>{let q=tu(T,U),Z=tu(O,H),Q=Oy(yd(-1,_d(1,q.dot(Z)))),se=56,ne=new j,Ae=new j,Be=new j,te=(ue,Se)=>{let xe=$o(Q),Ve=$o((1-ue)*Q)/xe,Ue=$o(ue*Q)/xe;return Se.copy(q).multiplyScalar(Ve).addScaledVector(Z,Ue).normalize().multiplyScalar(s*(1.004+.075*$o(nu*ue)*_d(1,Q*.9)))};for(let ue=0;ue<=se;ue++){let Se=ue/se;te(Se,ne),te(_d(1,Se+.01),Ae),Be.copy(Ae).sub(te(yd(0,Se-.01),new j)).normalize();for(let xe of[-1,1])v.push(ne.x,ne.y,ne.z),g.push(Be.x,Be.y,Be.z),m.push(Se,xe,X*.377,Q);if(ue<se){let xe=M+ue*2;b.push(xe,xe+1,xe+2,xe+2,xe+1,xe+3)}}M+=(se+1)*2});let w=new St;w.setAttribute("position",new je(new Float32Array(v),3)),w.setAttribute("lado",new je(new Float32Array(g),3)),w.setAttribute("dato",new je(new Float32Array(m),4)),w.setIndex(b);let _=new nt(w,new Pt({side:2,transparent:!0,depthWrite:!1,...Ei,uniforms:d,vertexShader:"attribute vec3 lado;attribute vec4 dato;varying vec4 vD;varying float vF;void main(){vD=dato;vec4 w=modelMatrix*vec4(position,1.);vec3 z=normalize(cross(normalize(mat3(modelMatrix)*lado),normalize(w.xyz-cameraPosition)));w.xyz+=z*dato.y*.0040;vF=smoothstep(-.02,.22,dot(normalize(mat3(modelMatrix)*position),normalize(cameraPosition)));gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec4 vD;varying float vF;uniform float t,sale,noche;void main(){float v=.075/max(.5,vD.w),k=fract(vD.x-t*v-vD.z),c=pow(k,9.),o=1.-vD.y*vD.y;float b=(.055+c*1.25)*o*o;b*=smoothstep(0.,.03,vD.x)*smoothstep(1.,.97,vD.x);gl_FragColor=vec4(mix(vec3(1.,.66,.26),vec3(1.,.84,.50),c)*b*vF*sale*mix(.55,1.25,noche),1.);}"}));_.frustumCulled=!1,l.add(p,_),c.add(l),c.rotation.z=-23.4*Ua;let y=new bn({color:"#d7ac60",roughness:.24,metalness:1}),x=new nt(new wa(s*1.115,.0125,14,200),y),A=new nt(new wa(s*1.115,.0195,6,200),y);A.scale.z=.35;let F=T=>{let U=new nt(new ti(.011,.011,s*.13,12),y);U.position.y=T*s*1.055;let O=new nt(new On(.021,20,14),y);O.position.y=T*s*1.142,c.add(U,O)};F(1),F(-1),c.add(x,A);let L=new nt(new ti(.02,.034,.05,24),y);L.position.y=-s*1.115+.01;let E=new nt(new ti(.115,.15,.03,64),y);E.position.y=-.785;let D=to(r,{tapa:"#0d1a33"}),S=eo(r,"#4f9dff",{estrellas:1}),C=no({R:r,cy:0,n:300,colores:["#ffd98a","#fff3cf","#ffc55c","#bfe0ff"],forma:1});o.add(c,L,E,D,S,C.o),l.add(h);let R=new j(-.62,.46,.64).normalize(),P=new j(.8,.3,-.62).normalize(),N=new j,V=new j;return{S:o,R:r,cy:0,fija:!0,nev:C,antes({dt:T,t:U,giro:O,noche:H,crece:X,r:q,dpr:Z,quieto:Q}){l.rotation.y=-O,d.t.value=Q?0:U,d.noche.value=H,d.sale.value=X*X*(3-2*X),d.sol.value.copy(R).lerp(P,H).normalize(),u.position.copy(d.sol.value).multiplyScalar(4),u.intensity=4.2-2.4*H,o.environmentIntensity=1.15-.75*H,S.userData.u.noche.value=H,S.userData.u.rp.value=q*Z,S.userData.u.t.value=d.t.value,C.u.px.value=q*.05*Z,C.mueve(T,U)},agita:T=>C.agita(T),lugar(T,U,O){return c.updateMatrixWorld(!0),l.localToWorld(O.copy(tu(T,U,s*1.01)))},frente(T,U,O){return N.copy(tu(T,U)).transformDirection(l.matrixWorld).dot(V.copy(O.position).normalize())},toca(T){let U=T.origin,O=T.direction,H=U.dot(O),X=H*H-U.dot(U)+s*s;if(X<0)return null;let q=l.worldToLocal(N.copy(O).multiplyScalar(-H-zy(X)).add(U)).normalize();return{la:Math.asin(q.y)/Ua,lo:Math.atan2(q.x,q.z)/Ua}}}}var Fn=[ce.piel,.1,.75,.5],It=[ce.piel,.05,.35,.5],Qr=[ce.piel,.5,.65,.4],Ot=[ce.tallo,0,.25,.5],Hy=({w:n=.9,e=1,hunde:t=0,punta:i=0,hombro:a=0,n:o=0,hondo:r=.1,cintura:s=0})=>(l,c)=>{let u=I(_e*Pe(l)),d=n*.5*ge(Le(0,u),e)*(1+a*(l-.5)*2)*(1-s*ge(I(_e*Pe(l*1.5-.55)),2))*(o?1-r*(1-ge(Xt(I(c*o/2)),.7)):1);return[d,-.5*k(_e*l)-(l>.5?t:-i)*Math.exp(-ge(d/(n*.17),2))]},Wy=(n,e,t=.5)=>(i,a)=>dn(n,e,Pe(t+.42*I(i*ye+.6)+(a-.5)*.7));function si(n,e,t,i,a){return{tipo:"C\xE1psula",talla:e,n,hondo:.26,piel:(o,r)=>dn(Ze(t,Pe(r*.8+.1)),"#3d3320",.55*ge(1-Xt(I(o*_e*n)),6)),dat:It,corte:"ancho",gajos:n,capas:[["Pericarpio",1,t[1]],[n+" c\xE1maras con semillas",.86,["#e3dcb0","#f0e9c6"]]],pared:t[2],centro:.1,ancha:.12,semillas:{n:a.pocas?3:a.fino?220:42,r:a.pocas?[.45,.45]:[.22,.74],a:a.pocas?.12:a.fino?.008:.034,b:a.pocas?.12:a.fino?.011:.028,col:i},...a}}var qy={mango:{tipo:"Drupa",talla:.12,w:.72,e:.86,hombro:.12,chata:.8,piel:Wy("#e0a526","#c4452c",.42),dat:Fn,corte:"largo",capas:[["Exocarpo",1,"#c9632b"],["Mesocarpo",.95,["#f6a21d","#ffb93b"]],["Endocarpo (hueso)",{x:0,y:-.01,a:.15,b:.36},"#d9bd86"],["Semilla",{x:0,y:0,a:.085,b:.26},"#efe3c6"]]},aguacate:{tipo:"Baya de una semilla",talla:.12,w:.66,e:.8,hombro:-.34,piel:["#1d2a15","#33401f"],dat:It,corte:"largo",capas:[["Exocarpo",1,"#243017"],["Mesocarpo",.95,["#ecdf7c","#b9c653"]],["Semilla",{x:0,y:-.16,a:.185,b:.205,sale:.17},"#7a4a2b"]]},manzana:{tipo:"Pomo",talla:.08,w:1.08,e:.72,hunde:.17,punta:.09,hombro:.1,piel:(n,e)=>dn("#a8121a","#dfae48",Pe(.62*ge(.5+.5*I(n*ye+.6),3)+.16*ge(.5+.5*I(n*90),2))),dat:Fn,corte:"largo",capas:[["Exocarpo",1,"#b8222a"],["Hipantio (lo que se come)",.965,["#fbf3d9","#f3e6b8"]],["Mesocarpo",.4,"#efe0ae"],["Endocarpo (coraz\xF3n)",.3,"#dfcb90"]],semillas:{en:[[-.075,0],[.075,0]],a:.036,b:.07,col:"#4c2817"}},naranja:{tipo:"Hesperidio",talla:.08,w:1,e:1,hunde:.03,piel:["#ec7a12","#f79a24"],dat:[ce.piel,.1,.55,.9],corte:"ancho",gajos:10,capas:[["Exocarpo (flavedo)",1,"#ef8a1c"],["Mesocarpo (albedo)",.94,"#fbf3df"],["Endocarpo: gajos con jugo",.84,["#f58a17","#ffb443"]]],pared:"#fdeecb",centro:.11},jitomate:{tipo:"Baya",talla:.07,w:1.12,e:.8,hunde:.1,punta:.03,n:5,hondo:.05,piel:["#c4160f","#e8391f"],dat:Fn,corte:"ancho",gajos:5,capas:[["Exocarpo",1,"#c4190f"],["Mesocarpo",.965,["#e2442a","#ec6a45"]],["L\xF3culos con semillas",.76,["#d9531f","#e88a35"]]],pared:"#ee7853",ancha:.17,centro:.3,semillas:{gajo:3,r:[.44,.62],a:.028,b:.042,col:"#f0d9a0"},caliz:5},chile:{tipo:"Baya hueca",talla:.1,w:.36,e:.62,hombro:.5,punta:-.02,piel:["#2f6a22","#3f8a2c","#b3231a"],dat:Fn,corte:"largo",capas:[["Exocarpo",1,"#3c7d2a"],["Mesocarpo",.93,"#8fbf58"],["Cavidad",.7,"#dfe8b4"]],placenta:!0,caliz:5},calabaza:{tipo:"Pep\xF3nide",talla:.28,w:1.36,e:.72,hunde:.12,punta:.06,n:12,hondo:.15,piel:["#c26a1c","#e08a2a","#d6812a"],dat:It,corte:"ancho",capas:[["Exocarpo (c\xE1scara)",1,"#d17a22"],["Mesocarpo",.95,["#f2a02c","#f8b94c"]],["Endocarpo fibroso",.6,["#e98f22","#f3ad45"]]],semillas:{n:26,r:[.3,.5],a:.032,b:.06,col:"#f7ecc9"},rabo:.05},cereza:{tipo:"Drupa",talla:.022,w:1.06,e:.9,hunde:.12,piel:["#8d0f1f","#c21d30"],dat:Fn,corte:"largo",capas:[["Exocarpo",1,"#8f1020"],["Mesocarpo",.95,["#c8243a","#d94a54"]],["Endocarpo (hueso)",{x:0,y:0,a:.23,b:.25},"#c9a475"],["Semilla",{x:0,y:0,a:.15,b:.17},"#efe0c0"]],rabo:.03,colgante:1.6},cacao:{tipo:"Baya le\xF1osa (mazorca)",talla:.2,w:.5,e:.82,hombro:.1,n:10,hondo:.13,piel:["#a53a1c","#d2752a","#e09a34"],dat:It,corte:"largo",capas:[["Pericarpio",1,"#a9572a"],["Mesocarpo",.9,"#e7c98d"],["Pulpa blanca",.68,"#f6efe0"]],semillas:{en:[-3,-2,-1,0,1,2,3].flatMap(n=>[[-.062,n*.095],[.062,n*.095+.04]]),a:.056,b:.043,sale:.04,col:"#efe3d3"},rabo:.03},coco:{tipo:"Drupa fibrosa",talla:.28,w:.86,e:.92,n:3,hondo:.06,piel:["#6f8a35","#8ea245","#a08a45"],dat:It,corte:"largo",capas:[["Exocarpo",1,"#84893c"],["Mesocarpo (fibra)",.96,["#b98d58","#a37443"]],["Endocarpo (c\xE1scara dura)",{x:0,y:-.04,a:.275,b:.3},"#4a2f1c"],["Endospermo (pulpa)",{x:0,y:-.04,a:.25,b:.275},"#fdfbf4"],["Agua de coco",{x:0,y:-.04,a:.185,b:.21},"#cfd9cf"]]},tuna:{tipo:"Baya",talla:.075,w:.72,e:.62,hunde:.13,piel:["#a3123f","#c8375a"],dat:[ce.piel,.1,.4,.5],corte:"largo",capas:[["C\xE1scara",1,"#b5314f"],["Mesocarpo",.93,"#d9728a"],["Pulpa con semillas",.76,["#b3123f","#cf2a54"]]],semillas:{n:34,r:[0,.62],a:.02,b:.02,col:"#3a231c"},ahuates:!0},maracuya:{tipo:"Baya",talla:.07,w:.96,e:.92,piel:["#4b1f3f","#6d2f52"],dat:Fn,corte:"ancho",capas:[["Pericarpio",1,"#5a2646"],["Mesocarpo",.95,"#f3e3e3"],["Arilos con jugo",.78,["#e79a16","#f7b92c"]]],semillas:{n:30,r:[0,.62],a:.032,b:.05,col:"#2a211c"}},amapola:{tipo:"C\xE1psula",talla:.03,w:.8,e:.72,n:9,hondo:.05,piel:["#8f9a63","#b5ab78"],dat:It,corte:"ancho",gajos:9,capas:[["Pericarpio",1,"#a49b6c"],["L\xF3culos",.9,["#d8cd9c","#cbbd86"]]],pared:"#8f8555",semillas:{n:44,r:[.25,.8],a:.017,b:.017,col:"#4a4650"},corona:!0},bellota:{especial:"bellota",tipo:"Nuez",talla:.03},frijol:{especial:"vaina",tipo:"Legumbre",talla:.13,w:.1,n:7,col:["#5c7f35","#8aa650"],grano:["#1f1a22","#3a3038"],curva:.05},framboyan:{especial:"vaina",tipo:"Legumbre",talla:.5,w:.11,n:18,col:["#33211a","#5a3a28"],grano:["#7a5a3a","#b59a70"],curva:.04,lena:!0},colorin:{especial:"vaina",tipo:"Legumbre",talla:.16,w:.1,n:7,col:["#3b2a22","#6a4a35"],grano:["#b3120f","#e0291c"],curva:.09,ce\u00F1ida:.55,lena:!0},arce:{especial:"samara",tipo:"S\xE1mara doble",talla:.035},maiz:{especial:"mazorca",tipo:"Mazorca de cari\xF3psides",talla:.2},fresa:{especial:"fresa",tipo:"Eterio: cada \xABsemillita\xBB es un fruto",talla:.035},pina:{especial:"pina",tipo:"Sorosis: muchas flores en un solo fruto",talla:.2},platano:{especial:"platano",tipo:"Baya sin semillas",talla:.17},cono:{especial:"cono",tipo:"Cono (no es fruto)",talla:.09},tulipan:si(3,.035,["#8f9a5a","#b8b878","#c9bd8a"],"#a5703a",{w:.52,e:.6}),lirio:si(3,.05,["#7f8f4a","#a9b06a","#b5a873"],"#b98a4c",{w:.46,e:.55}),orquidea:si(3,.045,["#6f8a45","#93a85c","#a5a765"],"#efe3b8",{w:.42,e:.7,fino:1}),paraiso:si(3,.04,["#5f7a40","#86984f","#8a7a48"],"#1d1a18",{w:.6,e:.6,mechon:"#f0831c"}),maguey:si(3,.05,["#6b5a3c","#8d7a52","#a48f62"],"#17140f",{w:.5,e:.6}),nochebuena:si(3,.015,["#6f8f45","#93a955","#a8a35a"],"#7d5a3a",{w:.95,e:.75,pocas:3}),hibisco:si(5,.025,["#8a7a4a","#ab9a66","#b9a878"],"#4a382a",{w:.7,e:.62}),baobab:{tipo:"C\xE1psula le\xF1osa",talla:.2,w:.56,e:.72,piel:["#6f7248","#8e8c5c","#a39c6e"],dat:It,corte:"largo",capas:[["C\xE1scara de madera",1,"#7c7a4c"],["Fibras rojas",.88,"#b5583a"],["Pulpa seca y \xE1cida",.8,["#f3e9cf","#fbf5e3"]]],semillas:{en:[-3,-2,-1,0,1,2].flatMap(n=>[-1,0,1].map(e=>[e*.1+n%2*.04,n*.105+.05+e*.02])),a:.032,b:.042,col:"#4a2c1c"},colgante:.4},nenufar:{tipo:"Baya acu\xE1tica",talla:.03,w:.96,e:.8,piel:["#5f7a3a","#7f9450","#9a8a4a"],dat:It,corte:"ancho",gajos:11,capas:[["Pared esponjosa",1,"#8a9a5c"],["C\xE1maras con semillas",.84,["#dfe0b4","#f0ecc9"]]],pared:"#b9bd84",centro:.12,semillas:{n:60,r:[.25,.92],a:.018,b:.024,col:"#6d7a3c"}},saguaro:{tipo:"Baya",talla:.06,w:.62,e:.66,piel:["#7d8a45","#a8604a","#b8443f"],dat:It,corte:"largo",capas:[["C\xE1scara",1,"#a34a42"],["Mesocarpo",.92,"#e58a86"],["Pulpa roja y dulce",.8,["#c3172c","#dc3040"]]],semillas:{n:90,r:[0,.68],a:.011,b:.013,col:"#17120f"}},biznaga:{tipo:"Baya seca",talla:.03,w:.56,e:.55,piel:["#efe6c9","#d9c893","#b8a35e"],dat:It,corte:"largo",capas:[["Pared con lana",1,"#e6dab2"],["Cavidad seca",.84,["#f3ecd2","#e3d5a6"]]],semillas:{n:60,r:[0,.72],a:.02,b:.024,col:"#1f1712"}},alcatraz:{tipo:"Baya",talla:.01,w:.94,e:.86,piel:["#7a9a3c","#d9a52f","#ee8a1e"],dat:Fn,corte:"largo",capas:[["Exocarpo",1,"#e59222"],["Mesocarpo",.93,["#f3b84c","#f7cd78"]]],semillas:{en:[[-.14,-.05],[.13,-.08],[0,.12]],a:.07,b:.09,col:"#a8905a"}},papa:{tipo:"Baya (venenosa)",talla:.02,w:1,e:.95,piel:["#3f6a28","#6d8f3c","#8aa64a"],dat:Fn,corte:"ancho",gajos:2,capas:[["Exocarpo",1,"#5c8234"],["Mesocarpo",.95,["#a9c06a","#c4d487"]],["L\xF3culos con semillas",.72,["#c3cf7a","#dbe2a4"]]],pared:"#b7ca78",centro:.1,semillas:{n:34,r:[.2,.62],a:.03,b:.034,col:"#efe6b8"}},rosa:{tipo:"Escaramujo",talla:.018,w:.82,e:.66,piel:["#b3230f","#d9401a","#e55a22"],dat:Fn,corte:"largo",capas:[["Recept\xE1culo carnoso",1,"#d2401c"],["Pulpa con vitamina C",.94,["#ec7a34","#f29a4e"]],["Cavidad",.66,"#f4d9a8"]],semillas:{en:[[-.1,-.12],[.02,-.16],[.12,-.08],[-.08,.02],[.05,.02],[.13,.08],[-.02,.14],[-.12,.12]],a:.038,b:.06,col:"#c9a468"},caliz:5,corona:!1},ginkgo:{tipo:"Semilla desnuda (no es fruto)",talla:.026,w:.88,e:.94,piel:["#c98f2c","#e3b352","#ecc878"],dat:It,corte:"largo",capas:[["Sarcotesta: la capa que huele",1,"#dda63f"],["Pulpa de la cubierta",.96,["#ebbf62","#f3d48a"]],["Esclerotesta: c\xE1scara dura",{x:0,y:-.02,a:.235,b:.31},"#f3ecd6"],["Reserva de alimento",{x:0,y:-.02,a:.195,b:.265},["#b9c95e","#d8dc8a"]]],colgante:.5},girasol:{tipo:"Aquenio",talla:.012,w:.56,e:.62,hombro:.42,chata:.55,piel:(n,e)=>dn("#1f1c1c","#efe8d8",ge(Xt(I(n*ye*4.5)),9)),dat:It,corte:"largo",capas:[["Pericarpio: la c\xE1scara",1,"#4a4038"],["Semilla: la pepita",.8,["#e9dcc0","#f6eeda"]]],rabo:0},lobelia:si(2,.009,["#7d8a4a","#a3a566","#b09a66"],"#8a5a34",{w:.8,e:.7,fino:1}),ocotillo:si(3,.018,["#8a7a4a","#a8905a","#b8a070"],"#e9dcc0",{w:.46,e:.7,semillas:{n:9,r:[.3,.55],a:.055,b:.075,col:"#e6d6b2"}}),sabila:si(3,.022,["#7f8f4a","#a5a566","#b09a62"],"#3a3028",{w:.44,e:.6}),cazahuate:si(4,.02,["#8a7048","#a88a5a","#b89a6a"],"#3a2a1e",{w:.72,e:.7,semillas:{n:4,r:[.45,.45],a:.11,b:.13,col:"#3a2a1e"}}),camelia:si(3,.035,["#7d7a3a","#a08a48","#a8704a"],"#4a2f20",{w:.96,e:.86,pocas:3}),tigridia:si(3,.045,["#6f8a45","#98a65a","#b0a068"],"#8a4a2c",{w:.34,e:.55}),vainilla:{...si(3,.18,["#5f7a34","#86a04a","#a5a85a"],"#17110d",{w:.13,e:.24,hondo:.1,fino:1}),colgante:.12},madrono:{tipo:"Baya",talla:.01,w:1,e:.96,n:26,hondo:.05,piel:["#a8121a","#d3271c","#e2502a"],dat:It,corte:"ancho",gajos:5,capas:[["Piel rugosa",1,"#c9241c"],["Pulpa con semillas",.92,["#ecb04a","#f3cf7a"]]],pared:"#e9a03c",centro:.14,semillas:{n:26,r:[.26,.62],a:.036,b:.05,col:"#7a5230"}},cafe:{tipo:"Drupa con dos semillas",talla:.015,w:.84,e:.86,hunde:.05,punta:.05,piel:["#8d0f14","#c41c1c","#d8382a"],dat:Fn,corte:"largo",capas:[["C\xE1scara",1,"#b3181a"],["Pulpa dulce",.93,["#d9584a","#eb9a78"]],["Pergamino",{x:0,y:0,a:.32,b:.37},["#e3cf98","#efe2b8"]]],semillas:{en:[[-.145,0],[.145,0]],gira:0,a:.135,b:.31,col:"#aeb088"}},tejocote:{tipo:"Pomo",talla:.025,w:1.02,e:.84,hunde:.08,punta:.07,piel:(n,e)=>dn("#d98a1c","#f2b63a",Pe(.5+.5*I(n*ye*2+e*4))),dat:[ce.piel,.05,.45,.9],corte:"largo",capas:[["Piel",1,"#e09a28"],["Pulpa harinosa",.95,["#f6d98a","#f9e8b4"]],["Coraz\xF3n",.42,"#efcf84"]],semillas:{en:[[-.13,-.03],[.13,-.05],[0,.07]],a:.075,b:.12,col:"#7a4a28"},caliz:5},bambu:{tipo:"Cari\xF3pside",talla:.022,w:.17,e:.62,piel:["#7a5a34","#a8824e","#c4a068"],dat:It,corte:"largo",capas:[["Pared pegada a la semilla",1,"#8a6438"],["Reserva de almid\xF3n",.84,["#efe4c6","#f8f1dc"]]],rabo:0},amaranto:{tipo:"Pixidio: se abre como una tapa",talla:.002,w:.86,e:.72,punta:-.1,piel:["#a03a62","#c9708a","#dba48a"],dat:It,corte:"largo",capas:[["Pared delgada",1,"#b85a78"],["Hueco",.93,"#a8707a"],["Una sola semilla",{x:0,y:-.08,a:.3,b:.27},["#efe3c0","#faf4e0"]]]},ceiba:{especial:"algodon",tipo:"C\xE1psula con kapok",talla:.14,valvas:5,piel:["#5c4430","#8a6a48","#a5845a"],dentro:"#d9c49a",grano:"#2a1f18"},sauce:{especial:"algodon",tipo:"C\xE1psula con pelusa",talla:.007,valvas:2,piel:["#6f7f42","#93a05a","#a89a60"],dentro:"#d5cf9a",grano:"#5a5a34"},jacaranda:{especial:"castanuela",tipo:"C\xE1psula plana",talla:.06},magnolia:{especial:"foliculos",tipo:"Polifol\xEDculo",talla:.09},mangle:{especial:"propagulo",tipo:"Prop\xE1gulo: una planta lista para sembrarse",talla:.28},bugambilia:{especial:"bractea",tipo:"Aquenio con br\xE1ctea",talla:.035},abedul:{especial:"alitas",tipo:"S\xE1mara",talla:.003},mirasol:{especial:"aguja",tipo:"Aquenio",talla:.012,col:["#2a211c","#5a4638"],pincel:0,w:.07},tule:{especial:"aguja",tipo:"Fruto con pelos",talla:.008,col:["#7a5a34","#a8824e"],pincel:"#efe9d6",w:.04,n1:"Fruto diminuto, con una semilla",n2:"Pelos: se lo lleva el viento"},plumeria:{especial:"vaina",tipo:"Dos fol\xEDculos con semillas aladas",talla:.25,w:.09,n:14,ce\u00F1ida:0,col:["#4a3524","#7a5a3c"],grano:["#b08a5a","#cda87a"],curva:.06,lena:!0},liquidambar:{especial:"globo",tipo:"Bola de c\xE1psulas",talla:.03,w:.94,alto:.94,n:46,forma:[.1,.085,.07],col:["#3f2c1c","#6f5234","#8d6d46"],punta:.16,n1:"Cada c\xE1psula acaba en dos picos",n2:"Por estos huecos salen las semillas"},cempasuchil:{especial:"aguja",tipo:"Aquenio",talla:.012,col:["#141212","#2c2624"],pincel:"#e9d9a4",w:.055},dalia:{especial:"aguja",tipo:"Aquenio",talla:.009,col:["#3a3028","#6b5a46"],pincel:0,w:.13},lavanda:{especial:"nuculas",tipo:"Cuatro n\xFAculas",talla:.003},zanahoria:{especial:"ganchos",tipo:"Esquizocarpo",talla:.003},soros:{especial:"soros",tipo:"Esporas (no es fruto)",talla:.03},osmunda:{especial:"racimo",tipo:"Esporas (no es fruto)",talla:.12},cola:{especial:"globo",tipo:"Estr\xF3bilo con esporas",talla:.02,w:.42,alto:1,n:96,forma:[.058,.052,.02],col:["#4a3a2c","#8d7a52","#b5a06a"],pie:"#7f9a5a",n1:"Escamas en forma de hex\xE1gono",n2:"Debajo guardan las esporas"},ahuehuete:{especial:"globo",tipo:"Cono (no es fruto)",talla:.022,w:.94,alto:.96,n:28,forma:[.19,.16,.05],col:["#5f7a5c","#8a9a78","#a8ab86"],punta:.04,n1:"Escama",n2:"Al madurar se deshace"},secuoya:{especial:"globo",tipo:"Cono (no es fruto)",talla:.06,w:.76,alto:1,n:40,forma:[.17,.1,.055],col:["#4a3a24","#7d6238","#94804a"],arruga:!0,n1:"Escama cerrada",n2:"Adentro: unas 200 semillas"},oyamel:{especial:"globo",tipo:"Cono (no es fruto)",talla:.13,w:.36,alto:1,n:210,forma:[.045,.02,.022],col:["#352a4c","#5a4a72","#7a6a86"],punta:.03,de:"#c9b27a",n1:"Escama con dos semillas",n2:"Br\xE1ctea que asoma"},araucaria:{especial:"globo",tipo:"Cono (no es fruto)",talla:.17,w:.98,alto:.98,n:230,forma:[.068,.056,.03],col:["#4f5a2c","#7f8440","#a39a55"],punta:.08,n1:"Escama: un pi\xF1\xF3n en cada una",n2:"P\xFAa"},cicada:{especial:"globo",tipo:"Cono de semillas (no es fruto)",talla:.28,w:.72,alto:1,n:96,forma:[.096,.076,.04],col:["#a89468","#d3c194","#e8dcb8"],punta:.02,lana:!0,n1:"Escama lanuda",n2:"Debajo hay dos semillas grandes"}},jy=(n,e)=>[n.x+n.a*I(e*ye),n.y+n.b*k(e*ye)],h1=(n,e)=>Array.isArray(n)?Ze(n,e):dn(n,n,0);function Sd(n,e,t,i,a,o,r,s=0,l=1){n.con(Re(e,[I(s),k(s),0],0,[t,i,a]),()=>n.esfera(1,l<.6?5:8,{col:dn(o,"#ffffff",r()*.12),dat:[ce.piel,.1,.7,r()]}))}function p1(n,e,t,{corte:i=!1,fino:a=1,rabo:o=!0}={}){let r=typeof e=="string"?qy[e]:e,s=[];if(r.especial)return Xy[r.especial](n,r,t,i,a,s),s;let l=Hy(r),c=Le(3,Xe((r.n?Le(18,r.n*5):22)*a)),u=Le(2,Xe(16*a)),d=r.chata||1,f=r.corte==="ancho",p=typeof r.piel=="function"?r.piel:(h,v)=>Ze(r.piel,Pe(v*.75+.14*I(h*ye*3)+.1));if(n.parche(i&&!f?c>>1:c,i&&f?u>>1:u,(h,v)=>{let g=i&&!f?_e+h*_e:h*ye,[m,b]=l(i&&f?v*.5:v,g);return[k(g)*m,b,I(g)*m*d]},{cierra:!(i&&!f),voltea:!0,col:p,dat:r.dat||Fn,uv:(h,v)=>[h,v]}),i){let h=r.capas.length,v=f?r.gajos?r.gajos*14:64:56,g=(M,w)=>{let _=r.capas[M][1];if(typeof _=="object")return jy(_,w);if(f){let F=w*ye,L=l(.5,F)[0]*_;return[k(F)*L,I(F)*L]}let y=w<.5,[x,A]=l(y?1-w*2:w*2-1,y?0:_e);return[(y?x:-x)*_,A*(1-(1-_)*.75)]},m=([M,w],_=0)=>f?[M,_,-w]:[M,w,_+5e-4];for(let M=0;M<h;M++){let[w,_,y]=r.capas[M],x=r.gajos&&M===h-1,A=typeof _=="object"&&_.sale,F=S=>M<h-1?g(M+1,S):typeof _=="object"?[_.x,_.y]:[0,0];A?n.con(Re(m([_.x,_.y]),[0,1,0],0,[_.a,_.b,A]),()=>n.esfera(1,18,{col:(S,C)=>dn(y,"#b98a5c",.25+.2*I(S*25+C*9)),dat:Fn})):n.parche(v,x?14:4,(S,C)=>{let R=g(M,S),P=F(S);return m([W(R[0],P[0],C),W(R[1],P[1],C)],x?-.012*I(_e*Pe(C*1.3)):0)},{cierra:!0,voltea:!0,dat:Qr,uv:(S,C)=>[S*6,C],col:x?(S,C)=>{let R=Xt(S*r.gajos%1-.5)*2,P=Gt(1-(r.ancha??.09)/Le(.25,1-C),1,R)+Gt(1-r.centro,1-r.centro*.6,C);return dn(h1(y,Pe(.5+.5*I(S*r.gajos*44+C*3))),r.pared,Pe(P))}:(S,C)=>h1(y,Pe(C*.8+.2*I(S*60)*I(C*5)))});let L=[.12,.2,.3,.38,.46][M]??.4,[E,D]=[g(M,L),M<h-1||typeof _=="object"?F(L):g(M,L).map(S=>S*.6)];s.push({n:w,p:m([(E[0]+D[0])/2,(E[1]+D[1])/2],A||0)})}let b=r.semillas;if(b){let M=(w,_,y)=>Sd(n,m([w,_],.006),b.a,f?b.sale||b.a*.6:b.b,f?b.b:b.sale||b.a*.6,b.col,t,f?0:y,a);if(b.en)b.en.forEach(([w,_])=>M(w,_,w*(b.gira??3)));else if(b.gajo)for(let w=0;w<r.gajos;w++)for(let _=0;_<b.gajo*2;_++){let y=(w+.5+(_%2?.16:-.16))/r.gajos*ye,x=l(.5,0)[0]*W(b.r[0],b.r[1],Mt(_/2)/Le(1,b.gajo-1));M(k(y)*x,I(y)*x,y)}else for(let w=0;w<b.n;w++){let _=w*et,y=W(b.r[0],b.r[1],Et((w+.5)/b.n)),x=l(.5,0)[0]*y;M(k(_)*x,I(_)*x*(f?1:1.35),_)}s.push({n:"Semillas",p:m(b.en?b.en[1]:[l(.5,0)[0]*W(b.r?.[0]??.4,b.r?.[1]??.4,.75)*k(3.7),l(.5,0)[0]*W(b.r?.[0]??.4,b.r?.[1]??.4,.75)*I(3.7)],.02)})}if(r.placenta){n.con(Re([0,.2,.004],[0,1,0],0,[.075,.2,.03]),()=>n.esfera(1,10,{col:"#eef0cf",dat:Qr}));for(let M=0;M<26;M++)Sd(n,[(t()-.5)*.17,.2+(t()-.62)*.46,.026],.013,.013,.007,"#f4dd9a",t,0,.5);s.push({n:"Placenta (lo que m\xE1s pica)",p:[.02,.27,.03]},{n:"Semillas",p:[-.05,.02,.03]})}}else{let[,h]=l(.999,0);if(r.caliz)for(let v=0;v<r.caliz;v++){let g=v/r.caliz*ye;n.con(Re([0,h+.02,0],[k(g),.12,I(g)],0,1),()=>Rt(n,{largo:r.w*.36,ancho:.32,beta:[.6,1.3],cae:-.5,col:["#4c6b2c","#7a9a48"],pasos:4,cara:2},t))}if(r.ahuates&&a>.65)for(let v=0;v<60*a;v++){let g=.1+.8*t(),m=t()*ye,[b,M]=l(g,m);n.con(Re([k(m)*b,M,I(m)*b],[k(m),.1,I(m)],0,.014),()=>n.esfera(1,5,{col:"#d9c48c",dat:It}))}if(r.lana&&a>.65)for(let v=0;v<r.lana*a;v++){let g=t()*ye,m=.02+.96*t(),b=t()*ye,M=[];for(let w=0;w<5;w++){let[_,y]=l(Pe(m,.01,.99),g),x=_+.012+.05*t()*I(_e*w/4);M.push([k(g)*x,y+.02*(t()-.5),I(g)*x,.0026]),b+=(t()-.5)*2.6,g+=k(b)*.13,m+=I(b)*.035}n.tubo(M,3,{col:t()<.6?"#ffffff":"#f3eddd",dat:It})}if(r.corona&&n.con(Re([0,.47,0],[0,1,0]),()=>n.torno(18,3,(v,g)=>[.36*I(v*_e*.5)*(.86+.14*k(g*9)),.07-.04*v],{col:"#9b8f62",dat:It})),o&&r.rabo!==0){let v=r.rabo||.022,g=r.colgante||.18;n.tubo([[0,h-.02,0,v*1.25],[.01,h+g*.5,0,v],[.02,h+g,0,v*1.1]],6,{col:"#6f7a40",dat:Ot})}}return s}var Ko=(n,e,t,i,a=It,o=[0,1,0],r=8)=>n.con(Re(e,o,0,t),()=>n.esfera(1,r,{col:i,dat:a})),Xy={globo(n,e,t,i,a,o){let r=Xe(e.n*(a<.6?.6:1)),s=e.alto/2,[l,c,u]=e.forma.map(d=>d*Et(e.n/r));Ko(n,[0,0,0],[e.w*.44,s*.92,e.w*.44],e.col[0],It,[0,1,0],16);for(let d=0;d<r;d++){let f=(d+.5)/r,p=1-2*f,h=ge(1-p*p,.42),v=d*et,g=W(.62,1.05,h),m=[k(v)*h*e.w*.47,p*s,I(v)*h*e.w*.47],b=[k(v)*h,p*.8,I(v)*h],M=dn(Ze(e.col,Pe(.25+.5*t()+.3*f)),"#000000",.04);n.con(Re(m,b,0,1),()=>{if(n.con(Re([0,0,0],[0,1,0],0,[l*g,u*g*1.3,c*g*1.25]),()=>n.esfera(1,a<.6?6:9,{col:(w,_)=>dn(M,e.col[2],Pe(_*.8-.1+(e.arruga?.25*I(w*60):0))),dat:Ot})),e.punta&&n.tubo([[0,u*g,0,.012*g],[.01,u*g+e.punta*g,-e.punta*.4*g,.002]],4,{col:e.de||e.col[1],dat:Ot}),e.lana&&a>.6)for(let w=0;w<5;w++)n.tubo([[0,u,0,.002],[(t()-.5)*.09,u+.045,(t()-.5)*.09,8e-4]],3,{col:"#f4ecd2",dat:It})})}if(n.tubo([[0,e.pie?-.9:-.48,0,e.pie?.05:.035],[0,e.pie?-.5:-.66,0,e.pie?.045:.04]],8,{col:e.pie||"#6b5538",dat:Ot}),e.pie)for(let d=0;d<12;d++){let f=d/12*ye;n.con(Re([k(f)*.05,-.82,I(f)*.05],[k(f)*.25,1,I(f)*.25],0,1),()=>Rt(n,{largo:.19,ancho:.2,beta:[.4,1],cae:-.1,pasos:4,cara:2,clase:ce.seco,col:["#8a9a5a","#3a3024"]},t))}o.push({n:e.n1,p:[e.w*.36,.12,e.w*.36]},{n:e.n2,p:[-e.w*.44,-.14,e.w*.24]})},algodon(n,e,t,i,a,o){for(let u=0;u<e.valvas;u++){let d=u/e.valvas*ye+.4,f=1.9/e.valvas;n.parche(8,14,(p,h)=>{let v=(p-.5)*f*_e*.94,g=.2*ge(I(_e*W(.1,.97,h)),.6),m=.16*h*h+.02,b=g*k(v*.5)+m;return[k(d)*b-I(d)*I(v*.5)*g,-.46+h*.92,I(d)*b+k(d)*I(v*.5)*g]},{voltea:!0,col:(p,h)=>Ze(e.piel,Pe(.2+h*.6+.2*I(p*30))),dat:Ot}),n.parche(8,14,(p,h)=>{let v=(p-.5)*f*_e*.9,g=.185*ge(I(_e*W(.1,.97,h)),.6),m=.16*h*h+.012,b=g*k(v*.5)+m;return[k(d)*b-I(d)*I(v*.5)*g,-.455+h*.905,I(d)*b+k(d)*I(v*.5)*g]},{col:e.dentro,dat:Ot})}let r=80,s=[],l=e.valvas===2?4:e.valvas,c=(u,d,f,p=1)=>{let h=u/l*ye+.4,v=d*ye,g=W(.03,.985,f),m=.15*ge(I(_e*ge(g,.8)),.55)*p*(1+.1*I(v*3+u*2+f*5)+.05*I(v*7-f*6+u)+.03*I(v*23+f*4)),b=.075+.1*f*f;return[k(h)*b+k(v)*m,-.4+g*.9+.04*I(u*3),I(h)*b+I(v)*m]};for(let u=0;u<l;u++)n.parche(a<.6?10:64,a<.6?7:20,(d,f)=>c(u,d,f),{cierra:!0,voltea:!0,col:(d,f)=>Ze(["#d8cdb2","#efe8d6","#fffcf2"],Pe(.42+.16*I(d*97+f*6+u)+.14*I(d*41-f*4)+.3*f)),dat:[ce.piel,.2,0,.5]});for(let u=0;u<r;u++)s.push(c(u%l,t(),.14+.8*(u/r),.96));if(a>.6)for(let u=0;u<2600;u++){let d=Mt(t()*l),f=t(),p=ge(t(),.7),h=c(d,f,p,.98),v=c(d,f,p,1.5),g=W(.3,1.2,t()),m=[(v[0]-h[0])*g,.05+.09*t(),(v[2]-h[2])*g],b=(t()-.5)*.07;n.tubo([[...h,.0026],[h[0]+m[0]*.6+b,h[1]+m[1]*.4,h[2]+m[2]*.6-b,.0021],[h[0]+m[0],h[1]+m[1]*1.3,h[2]+m[2],7e-4]],3,{col:Ze(["#e9dfc8","#fffdf4"],t()),dat:[ce.seco,.6,.05,t()]})}for(let u=2;u<r;u+=5){let d=s[u];Ko(n,[d[0]*1.1,d[1],d[2]*1.1],[.022,.026,.02],e.grano,Fn)}n.tubo([[0,-.44,0,.03],[0,-.64,0,.024]],6,{col:e.piel[1],dat:Ot}),o.push({n:"Valva: la c\xE1psula se abre",p:[.24,-.2,.1]},{n:"Pelusa para volar",p:[-.05,.36,.2]},{n:"Semilla",p:(s.filter((u,d)=>d%5===2).sort((u,d)=>d[2]-u[2])[0]||s[0]).map((u,d)=>d===1?u:u*1.1)})},castanuela(n,e,t,i,a,o){let r=(s,l,c,u)=>n.con(Re([s,0,l],[0,1,0],c,1),()=>{for(let d of[-1,1])n.parche(44,6,(f,p)=>{let h=f*ye,v=.42*p*(1+.035*I(h*2+1)+.05*p*I(h*7)*.3),g=.075*Et(Le(0,1-p*p));return[k(h)*v,I(h)*v,d*(d>0&&u?g*.35:g)+.03*p*p*I(h*3)]},{cierra:!0,voltea:d<0,col:(f,p)=>Ze(d>0&&u?["#e6d3a4","#d5bb84","#8a6238"]:["#6d4526","#8f6238","#5a3a22"],Pe(p+.1*I(f*40))),dat:Ot})});r(-.47,0,.35,!1),r(.47,-.02,-.25,!0),n.tubo([[-.47,.4,0,.02],[-.47,.62,0,.018]],6,{col:"#6b4a2c",dat:Ot});for(let s=0;s<7;s++){let l=s*et,c=.24*Et((s+.4)/7),u=[.46+k(l)*c,I(l)*c,.05+s*.006];n.con(Re(u,[k(l*3),I(l*3),.1],0,1),()=>{n.parche(18,3,(d,f)=>{let p=d*ye;return[k(p)*.09*f,I(p)*.062*f,.004*I(p*5)*f]},{cierra:!0,voltea:!0,col:"#f2ead2",dat:[ce.petalo,.95,.5,t()]}),Ko(n,[0,0,.003],[.026,.022,.006],"#6a4a2a")})}o.push({n:"Dos tapas de madera",p:[-.59,.1,.06]},{n:"Semilla con ala transparente",p:[.46,.02,.09]})},foliculos(n,e,t,i,a,o){let r=Xe(a<.6?34:58);Ko(n,[0,-.04,0],[.19,.4,.19],"#8a6a48",Ot,[0,1,0],14);for(let s=0;s<r;s++){let l=(s+.5)/r,c=1-2*l,u=ge(1-c*c,.45),d=s*et,f=[k(d)*u*.2,c*.4-.04,I(d)*u*.2],p=[k(d),.35,I(d)];if(n.con(Re(f,p,0,1),()=>{n.con(Re([0,0,0],[0,1,0],0,[.052,.085,.05]),()=>n.esfera(1,8,{col:Ze(["#7a5a3c","#a88560","#b9a07a"],t()),dat:It})),n.tubo([[0,.07,0,.012],[.005,.12,-.02,.002]],4,{col:"#5a4028",dat:Ot})}),s%3===1){let h=[f[0]+p[0]*.13,f[1]-0-.07*t(),f[2]+p[2]*.13];Ko(n,h,[.034,.042,.03],Ze(["#a80f12","#d8261c","#e8442a"],t()),Fn,[p[0],-.6,p[2]]),n.tubo([[f[0]+p[0]*.05,f[1]+.02,f[2]+p[2]*.05,.002],[h[0],h[1]+.03,h[2],.002]],3,{col:"#f3efe0",dat:It})}}n.tubo([[0,-.42,0,.045],[.02,-.64,0,.04]],8,{col:"#7d6a48",dat:Ot}),o.push({n:"Fol\xEDculo: se abre como bolsita",p:[.2,.12,.14]},{n:"Semilla roja que cuelga de un hilo",p:[-.27,-.03,.16]})},propagulo(n,e,t,i,a,o){n.torno(18,9,r=>[.075*ge(I(_e*W(.08,.96,r)),.7)*W(1.15,.7,r),.24+r*.22],{col:(r,s)=>Ze(["#8a6238","#7a5230","#6b7a3a"],s),dat:It});for(let r=0;r<4;r++){let s=r/4*ye;n.con(Re([0,.44,0],[k(s)*1.1,.5,I(s)*1.1],0,1),()=>Rt(n,{largo:.13,ancho:.4,beta:[.6,1],cae:-.3,pasos:5,cara:3,col:["#b9b56a","#d9cf8a"]},t))}n.tubo([[0,.26,0,.02],[.004,.1,0,.03],[.012,-.15,0,.037],[.012,-.38,0,.033],[0,-.5,0,.012],[-.004,-.53,0,.002]],14,{col:(r,s)=>Ze(["#7f9a45","#6b8a3a","#5f7a34","#7a5a34"],ge(s,1.4)),dat:[ce.piel,.1,.5,.9]}),n.tubo([[0,.45,0,.012],[0,.6,0,.012]],6,{col:"#7a8a4a",dat:Ot}),o.push({n:"Fruto",p:[.06,.34,.03]},{n:"Ra\xEDz que ya naci\xF3 en el \xE1rbol",p:[-.02,-.12,.03]},{n:"Punta: se clava en el lodo",p:[0,-.5,.01]})},bractea(n,e,t,i,a,o){n.con(Re([0,-.46,0],[0,1,.12],0,1),()=>Rt(n,{largo:.98,ancho:.78,beta:[.62,.95],cae:.18,copa:.18,onda:.05,clase:ce.petalo,trans:.95,brillo:.15,varia:0,pasos:18,cara:8,pinta:(r,s)=>dn("#a8487a","#e39ab8",Pe(s*.8+.25*Xt(r)))},t)),n.tubo([[0,-.46,.02,.008],[0,-.2,.05,.01],[0,-.06,.06,.018]],6,{col:"#a8607a",dat:It}),n.tubo([[0,-.1,.06,.012],[0,-.02,.07,.034],[0,.1,.075,.03],[0,.17,.08,.014]],10,{col:(r,s)=>Ze(["#8a6a44","#a98a58","#7a5a3a"],Pe(.5+.5*I(r*ye*5))),dat:Ot}),n.tubo([[0,-.62,-.02,.012],[0,-.44,.01,.012]],6,{col:"#7a8a4a",dat:Ot}),o.push({n:"Br\xE1ctea: hoja de color que hace de ala",p:[.24,.12,.04]},{n:"Aquenio: el fruto",p:[0,.06,.11]})},alitas(n,e,t,i,a,o){for(let r of[-1,1])n.parche(12,10,(s,l)=>{let c=W(.03,.97,l),u=.13*ge(I(_e*c),.7),d=.37*ge(I(_e*ge(c,.86)),.5);return[r*(u+s*d),.4-c*.78+s*.1*(.62-c)*2,.012*I(s*9+l*6)*s]},{voltea:r>0,col:(s,l)=>Ze(["#cdb27c","#ecdcae","#e2cd97"],Pe(s+.1*I(l*46+s*3))),dat:[ce.petalo,.95,.35,.5]});n.parche(24,14,(r,s)=>{let l=r*ye,c=ge(I(_e*Pe(s)),.7);return[k(l)*c*.16,.4-s*.78,I(l)*c*.05]},{cierra:!0,col:(r,s)=>Ze(["#8a6a3c","#a8854c","#7a5a30"],s),dat:It});for(let r of[-1,1])n.tubo([[r*.01,.38,0,.012],[r*.05,.5,.01,.008],[r*.1,.56,.02,.003]],5,{col:"#6a3f34",dat:It});o.push({n:"Dos alas delgadas",p:[.36,.1,.02]},{n:"Semilla",p:[-.02,-.05,.06]},{n:"Restos del pistilo",p:[-.07,.52,.02]})},aguja(n,e,t,i,a,o){for(let[r,s]of[[-.12,.06],[.14,-.1]])n.con(Re([r,0,0],[s,1,0],r*5,1),()=>{if(!e.pincel){n.parche(40,30,(l,c)=>{let u=l*ye,d=e.w*ge(I(_e*ge(W(.02,.985,c),1.55)),.62)*(1+.035*k(u*14));return[k(u)*d,-.5+c*.86,I(u)*d*.42]},{cierra:!0,col:(l,c)=>Ze(["#2c231c","#54443a","#8a755e"],Pe(.32+.3*k(l*ye*14)+.22*I(c*21+l*9))),dat:It});for(let l of[-1,1])n.tubo([[l*e.w*.22,.34,0,.012],[l*e.w*.4,.44,0,.003]],5,{col:"#54443a",dat:It});return}if(n.tubo([[0,-.5,0,.006],[0,-.3,0,e.w*.62],[0,0,0,e.w],[0,.22,0,e.w*.8],[0,.26,0,e.w*.5]],8,{col:(l,c)=>Ze(e.col,Pe(.5+.5*I(l*ye*4))),dat:Ot}),e.pincel)for(let l=0;l<11;l++){let c=l*et;n.tubo([[k(c)*.02,.24,I(c)*.02,.009],[k(c)*.05,.4,I(c)*.05,.008],[k(c)*.075,.5+.06*t(),I(c)*.075,.002]],4,{col:e.pincel,dat:[ce.seco,.5,.2,t()]})}});o.push({n:e.n1||"Aquenio: fruto de una sola semilla",p:[-.12,-.05,.05]}),e.pincel&&o.push({n:e.n2||"Vilano: el pincel",p:[.1,.42,.05]})},nuculas(n,e,t,i,a,o){for(let r=0;r<4;r++){let s=r/4*ye+.5;n.con(Re([k(s)*.17,-.06,I(s)*.17],[k(s)*.12,1,I(s)*.12],0,[.16,.27,.15]),()=>n.esfera(1,18,{col:(l,c)=>Ze(["#4a3626","#6d5238","#8a6a48"],Pe(c+.15*I(l*50)*I(c*40))),dat:Fn}))}for(let r of[0,1])n.parche(110,16,(s,l)=>{let c=_e*.93+s*_e*1.14,u=W(.13,.4,ge(I(_e*.5*ge(l,.72)),.9))*(1+.035*k(c*13))-r*.014,d=.86+.05*k(c*5);return[k(c)*u,-.42+l*d,I(c)*u]},{voltea:!r,col:(s,l)=>dn(Ze(["#93a088","#8d84a6","#6f5a9a"],l),"#54447a",.35*ge(.5-.5*k((_e*.93+s*_e*1.14)*13),2)),dat:[ce.piel,.15,.2,.5]});n.tubo([[0,-.42,0,.05],[0,-.58,0,.045]],10,{col:"#8a9a7a",dat:It}),o.push({n:"Cada n\xFAcula guarda una semilla",p:[.15,.05,.28]},{n:"C\xE1liz que las protege",p:[-.37,.26,-.05]})},ganchos(n,e,t,i,a,o){for(let r of[-1,1])n.con(Re([r*.2,0,0],[r*.16,1,0],0,1),()=>{n.parche(28,16,(s,l)=>{let c=s*ye,u=ge(I(_e*Pe(l)),.66)*(1+.07*k(c*9));return[k(c)*u*.15,.42-l*.84,I(c)*u*.13]},{cierra:!0,col:(s,l)=>Ze(["#8a7a4a","#b5a46a","#c9bb84"],Pe(.5+.5*k(s*ye*9))),dat:Ot});for(let s=0;s<5;s++)for(let l=0;l<9;l++){let c=s/5*ye+r,u=W(.12,.88,l/8),d=ge(I(_e*u),.66),f=[k(c)*d*.15,.42-u*.84,I(c)*d*.13];n.tubo([[...f,.009],[f[0]+k(c)*.09,f[1]+.012,f[2]+I(c)*.09,.005],[f[0]+k(c)*.105,f[1]+.034,f[2]+I(c)*.105,.0015]],4,{col:"#d9cb94",dat:Ot})}});o.push({n:"Dos mitades, una semilla en cada una",p:[.2,-.02,.14]},{n:"Ganchos: viajan en el pelo de los animales",p:[-.42,.12,.05]})},racimo(n,e,t,i,a,o){n.tubo([[0,-.62,0,.016],[.01,0,0,.012],[0,.5,0,.004]],6,{col:"#a8854a",dat:Ot});for(let r of[-1,1])for(let s=0;s<2;s++)n.con(Re([0,-.5+s*.13,0],[r,.4,.1],0,1),()=>{for(let l=0;l<5;l++)for(let c of[-1,1])n.con(Re([0,.05+l*.075,0],[c,.55,0],0,1),()=>Rt(n,{largo:.15-l*.014,ancho:.42,beta:[.4,.5],cae:.1,pasos:8,cara:3,col:["#4f8a3a","#8fb95c"],trans:.85},t));n.tubo([[0,0,0,.007],[0,.42,0,.003]],5,{col:"#8a8a4a",dat:Ot})});for(let r=0;r<11;r++)for(let s of[-1,1]){let l=(r+.4)/11,c=-.2+l*.7,u=.26*ge(1-l,.6)+.03,d=[s*.8,.62,(t()-.5)*.4],f=Xe((a<.6?9:26)*(u/.29))+3;n.tubo([[0,c,0,.005],[d[0]*u,c+d[1]*u,d[2]*u,.002]],4,{col:"#9a7440",dat:Ot});for(let p=0;p<f;p++){let h=(p+.5)/f,v=p*et,g=.016*(1.1-h*.5);Ko(n,[d[0]*u*h+k(v)*g,c+d[1]*u*h+I(v)*g*.6,d[2]*u*h+I(v)*g],.0125,Ze(["#7a4a1e","#b0713a","#c9924e","#8a8a3a"],t()),Ot,[0,1,0],a<.6?4:6)}}o.push({n:"C\xE1psulas llenas de esporas",p:[.14,.12,.03]},{n:"Hojitas que no llevan esporas",p:[-.26,-.38,.02]})},soros(n,e,t,i,a,o){n.tubo([[0,-.62,0,.018],[0,0,.01,.014],[0,.56,0,.004]],6,{col:"#8a7a45",dat:Ot});for(let s=0;s<9;s++)for(let l of[-1,1]){let c=(s+.5)/9,u=-.5+c,d=.44*ge(I(_e*W(.24,.97,c)),.7);n.con(Re([0,u,0],[l,.42,0],0,1),()=>{Rt(n,{largo:d,ancho:.115/d*1,beta:[.28,.6],dientes:[7,.1],cae:.05,varia:0,pasos:16,cara:4,col:["#6d8f45","#8fae5c"],trans:.8,brillo:.15},t);for(let f=0;f<7;f++)for(let p of[-1,1]){let h=(f+.7)/7.6,v=.03*ge(1-h,.4);for(let g=0;g<(a<.6?2:6);g++){let m=g*et,b=g?.0085:0;Ko(n,[p*v+k(m)*b,h*d*.92+I(m)*b,.008+.004*t()],.0075,Ze(["#6a3f1c","#a5662c","#c98a44"],t()),Ot,[0,0,1],5)}}})}o.push({n:"Soro: mont\xF3n de c\xE1psulas con esporas",p:[.17,.05,.02]},{n:"P\xEDnula vista por debajo",p:[-.3,-.12,.01]},{n:"Raquis",p:[0,-.52,.02]})},bellota(n,e,t,i,a,o){let r=Xe(20*a),s=c=>[.31*ge(I(_e*Pe(c)),.62),W(-.5,.36,c)-(c<.08?(.08-c)*.9:0)];n.parche(i?r>>1:r,12,(c,u)=>{let d=i?_e+c*_e:c*ye,[f,p]=s(u);return[k(d)*f,p,I(d)*f]},{cierra:!i,voltea:!0,col:(c,u)=>Ze(["#7b4c22","#b67f3d","#c99c5a"],u),dat:Fn});for(let c=0;c<7;c++)for(let u=0;u<18;u++){let d=(u+c%2*.5)/18*ye,f=c/7,p=.35*k(f*_e*.46);i&&I(d)>.02||n.con(Re([k(d)*p,.17+f*.27,I(d)*p],[k(d)*.6,1,I(d)*.6],0,[.075,.075,.03]),()=>n.esfera(1,5,{col:Ze(["#7d6a4c","#a8926c"],t()),dat:Ot}))}if(n.tubo([[0,.42,0,.035],[.02,.6,0,.03]],6,{col:"#6d5b3f",dat:Ot}),!i)return;let l=(c,u,d,f,p,h)=>n.parche(30,3,(v,g)=>{let m=v*ye;return[I(m)*c*(1-g),W(d,f,.5)+k(m)*((f-d)/2)*(1-g),h]},{cierra:!0,voltea:!0,col:p,dat:Qr});l(.31,0,-.5,.36,"#a8743a",.001),l(.285,0,-.45,.32,"#efdcae",.003),l(.05,0,-.44,-.26,"#d9b767",.006),o.push({n:"C\xFApula",p:[.3,.3,0]},{n:"Pericarpio",p:[.296,0,0]},{n:"Cotiledones (reserva)",p:[.1,.05,.01]},{n:"Embri\xF3n",p:[0,-.35,.01]})},vaina(n,e,t,i,a,o){let r=e.n,s=e.w,l=e.curva||0,c=e.ce\u00F1ida??.16,u=Xe(r*5*a)+6,d=v=>{let g=ge(I(_e*Pe(v*.96+.02)),.32),m=.5+.5*k(ye*(Pe((v-.06)/.88)*r-.5));return[l*I(_e*v)*2,.5-v,s*g*(1-c*(1-m)),s*.38*g*(c?.45+.55*m:1)]};n.parche(i?6:12,u,(v,g)=>{let[m,b,M,w]=d(g),_=i?_e+v*_e:v*ye;return[m+k(_)*M,b,I(_)*w]},{cierra:!i,voltea:!1,col:(v,g)=>Ze(e.col,Pe(.5+.4*I(g*40+v*9))),dat:e.lena?Ot:It});let f=d(0);if(n.tubo([[f[0],.49,0,.012],[f[0]+.01,.6,0,.012]],5,{col:e.col[0],dat:Ot}),!i)return;for(let v=0;v<r;v++){let[g,m]=d(.06+.88*(v+.5)/r);Sd(n,[g,m,-s*.05],s*.42,.33/r*1.1,s*.3,e.grano[v%2],t)}let[p,h]=d(.06+.88*1.5/r);o.push({n:"Vaina (pericarpio)",p:[d(.3)[0]+s*.9,.2,0]},{n:"Semillas",p:[p,h,.02]},{n:"Sutura: por aqu\xED se abre",p:[d(.8)[0]-s*.85,-.3,0]})},samara(n,e,t,i,a,o){for(let r of[-1,1])n.con(Re([r*.1,.3,0],[r*.72,-.7,0],0,1),()=>Rt(n,{largo:.86,ancho:.32,beta:[.55,.42],cae:.12,clase:ce.paralela,trans:.9,col:["#a4894f","#d6b877"],varia:.02,pasos:9},t)),n.con(Re([r*.13,.27,.005],[r*.72,-.7,0],0,[.075,.1,.05]),()=>n.esfera(1,9,{col:"#8a6a3a",dat:It}));n.tubo([[0,.31,0,.012],[0,.55,0,.01]],5,{col:"#8d7a4d",dat:Ot}),o.push({n:"Ala: la hace girar al caer",p:[.42,-.02,.01]},{n:"Semilla",p:[-.14,.25,.05]})},mazorca(n,e,t,i,a,o){let s=Xe(34*(a<.6?.6:1)),l=c=>.135*ge(I(_e*Pe(.13+c*.8)),.5);n.torno(12,6,c=>[l(c)*.82,-.44+c*.9],{col:"#d9c58c",dat:It});for(let c=0;c<s;c++)for(let u=0;u<14;u++){let d=(c+.5)/s,f=(u+c%2*0)/14*ye+(t()-.5)*.05,p=l(1-d);n.con(Re([k(f)*p,.46-d*.9,I(f)*p],[0,1,0],-f,[.034,.45/s*1.12,_e*p/14]),()=>n.esfera(1,6,{col:Ze(["#d98f12","#f2bd33","#f9d768"],t()),dat:[ce.piel,.25,.8,t()]}))}for(let c=0;c<7;c++){let u=c/7*ye;n.con(Re([k(u)*.06,-.47,I(u)*.06],[k(u)*.9,.8,I(u)*.9],0,1),()=>Rt(n,{largo:.92,ancho:.24,beta:[.45,.9],cae:.6,clase:ce.paralela,col:["#9fae5e","#c6cc88"],trans:.7,pasos:8},t))}for(let c=0;c<26*a;c++){let u=t()*ye,d=.12+.12*t();n.tubo([[0,.44,0,.0025],[k(u)*d*.4,.5+d*.6,I(u)*d*.4,.0022],[k(u)*d,.5+d*.3,I(u)*d,.0015]],3,{col:Ze(["#8a4a22","#d8a94c"],t()),dat:Ot})}o.push({n:"Cada grano es un fruto (cari\xF3pside)",p:[.14,.1,.05]},{n:"Totomoxtle (br\xE1cteas)",p:[.45,.05,.1]},{n:"Cabellos (estilos)",p:[.06,.58,.05]})},fresa(n,e,t,i,a,o){let r=u=>[.42*ge(I(_e*Pe(u*.94+.02)),.72)*W(.5,1.12,ge(u,.8)),-.5+u*.86],s=Xe(20*a);n.parche(i?s>>1:s,14,(u,d)=>{let f=i?_e+u*_e:u*ye,[p,h]=r(d);return[k(f)*p,h,I(f)*p]},{cierra:!i,voltea:!0,col:(u,d)=>Ze(["#a50d12","#d3201c","#e2452e"],d),dat:Fn});let l=130*a*(a<.5?.7:1),c=a<.5?3:5;for(let u=0;u<l;u++){let d=W(.06,.9,(u+.5)/l),f=u*et,[p,h]=r(d);i&&I(f)>-.05||n.con(Re([k(f)*p,h,I(f)*p],[k(f)*.3,1,I(f)*.3],0,[.012,.021,.01]),()=>n.esfera(1,c,{col:"#e8c65a",dat:It}))}for(let u=0;u<9;u++){let d=u/9*ye;i&&I(d)>.3||n.con(Re([0,.35,0],[k(d),.25,I(d)],0,1),()=>Rt(n,{largo:.36,ancho:.36,beta:[.6,1.2],cae:-.4,col:["#4b7a2b","#7fa84a"],pasos:4,cara:2},t))}if(n.tubo([[0,.33,0,.022],[.02,.62,0,.018]],6,{col:"#7d9a4a",dat:Ot}),i){let u=(d,f,p)=>n.parche(2,16,(h,v)=>{let[g,m]=r(v);return[(h*2-1)*g*d,m*d+(d-1)*.05,p]},{voltea:!0,col:f,dat:Qr});u(1,"#cf231c",.001),u(.86,"#ee6a52",.003),u(.55,"#f9c4ae",.005),u(.25,"#fdf0e6",.007),o.push({n:"Recept\xE1culo de la flor: la parte roja",p:[.1,-.05,.02]})}o.push({n:"Aquenio: el verdadero fruto",p:[-.3,.05,i?.02:.24]},{n:"C\xE1liz",p:[.24,.42,.05]})},pina(n,e,t,i,a,o){let r=l=>.3*ge(I(_e*Pe(l*.9+.05)),.42),s=Xe(120*(a<.6?.55:1));n.parche(i?9:16,8,(l,c)=>{let u=i?_e+l*_e:l*ye;return[k(u)*r(c)*.96,-.5+c*.66,I(u)*r(c)*.96]},{cierra:!i,voltea:!0,col:"#8a5a1c",dat:It});for(let l=0;l<s;l++){let c=(l+.5)/s,u=l*et,d=r(c),f=.62/Et(s);i&&I(u)>.02||n.con(Re([k(u)*d,-.5+c*.66,I(u)*d],[k(u),.15,I(u)],0,[f,.03,f]),()=>{n.esfera(1,6,{col:Ze(["#a86a1a","#d99a2b","#8c8a35"],Pe(c*.8+t()*.3)),dat:It}),n.tubo([[0,.5,0,.2],[.1,1.9,0,.03]],3,{col:"#b58a4a",dat:Ot})})}for(let l=0;l<34*a;l++){let c=l/(34*a),u=l*et;n.con(Re([k(u)*.05,.14+.05*(1-c),I(u)*.05],[k(u)*W(.9,.08,c),1,I(u)*W(.9,.08,c)],0,1),()=>Rt(n,{largo:W(.2,.36,c),ancho:.14,beta:[.3,1],cae:.5*(1-c),clase:ce.paralela,col:["#4c7040","#86a565"],pasos:5,cara:2,pliegue:.4},t))}i&&(n.parche(24,24,(l,c)=>[(l*2-1)*r(c)*.99,-.5+c*.66,.004],{voltea:!0,dat:Qr,col:(l,c)=>{let u=Xt(l*2-1);return u<.2?dn("#f6dc7a","#f0d064",u*5):dn("#f7c52f","#eaa91c",.5+.5*I(c*60)*I(u*20))}}),o.push({n:"Eje: el tallo de la inflorescencia",p:[0,-.2,.01]},{n:"Pulpa: ovarios unidos",p:[.17,-.1,.01]})),o.push({n:"Cada \xABojo\xBB fue una flor",p:[-.28,-.05,i?0:.1]},{n:"Corona: hojas que pueden dar otra planta",p:[.1,.36,.05]})},platano(n,e,t,i,a,o){let r=c=>{let u=(c-.5)*1.5;return[k(u)*.72-.62,.5-c*1,0,.098*ge(I(_e*Pe(c*.9+.05)),.4)*(c<.1?.45+c*5.5:1)]},s=i?.5:1,l=Xe(16*a);if(n.parche(15,l,(c,u)=>{let[d,f,,p]=r(u*s),h=c*ye,v=p*(1+.07*k(h*5));return[d+k(h)*v,f,I(h)*v]},{cierra:!0,col:(c,u)=>dn(Ze(["#8a9a35","#f0c52e","#f6d13c","#5a4420"],i?u*.55:u),"#6b4a1c",.12*ge(Xt(k(c*_e*5)),9)),dat:Fn}),i){let[c,u,,d]=r(.5);for(let[f,p,h]of[[1,.86,"#f3dc7a"],[.86,.36,"#fdf3cf"],[.36,0,"#f1dfa4"]])n.parche(30,3,(v,g)=>{let m=v*ye,b=d*W(f,p,g)*(1+.07*f*k(m*5));return[c+k(m)*b,u-.001,I(m)*b]},{cierra:!0,voltea:!0,col:h,dat:Qr});for(let f=0;f<12;f++){let p=Mt(f/4)*(ye/3)+.3+f%2*.25,h=d*(.14+.05*(f%4));n.con(Re([c+k(p)*h,u-.004,I(p)*h],[0,1,0],0,.0045),()=>n.esfera(1,5,{col:"#5a3a20",dat:It}))}o.push({n:"Exocarpo (c\xE1scara)",p:[c+d*.93,u,.02]},{n:"Pulpa",p:[c+d*.6,u,d*.3]},{n:"Semillas que no se desarrollan",p:[c,u,.02]})}},cono(n,e,t,i,a,o){let r=Xe(90*a);n.torno(10,6,s=>[.2*ge(I(_e*Pe(s*.9+.06)),.6),-.5+s*.95],{col:"#4a3222",dat:Ot});for(let s=0;s<r;s++){let l=(s+.5)/r,c=s*et,u=.22*ge(I(_e*Pe(l*.86+.08)),.7),d=.45-l*.95;n.con(Re([k(c)*u*.7,d,I(c)*u*.7],[k(c),-.35,I(c)],0,1),()=>Rt(n,{largo:.2*W(.7,1,I(_e*l)),ancho:.85,beta:[.8,.35],cae:-.5,copa:.3,clase:ce.seco,trans:0,col:["#5c3d26","#a87b4e"],pasos:4,cara:3,varia:.05},t))}n.tubo([[0,.4,0,.05],[.02,.6,0,.045]],6,{col:"#5a432d",dat:Ot}),o.push({n:"Escamas con dos semillas cada una",p:[.3,0,.1]})}};var hl={fino:1},{foliolo:LA,nervio:DA}=H0,{carta:es}=cd,pl=n=>(e,t,i,a)=>n(e,t,i,{...a,fino:(a?.fino??1)*hl.fino}),iu=pl(Xi),Ci=pl(Rt),wd=pl(Xr),li=pl(q0),ts=pl(p1),Yn=(n=.5)=>[ce.tallo,.15,.35,n],Ad={sepalos:{n:5,largo:.16,ancho:.5,beta:[.6,1.1],col:["#5b7d33","#8bab52"],abre:70,radio:.04},petalos:{n:5,largo:.44,ancho:.52,beta:[.7,.95],abre:80,radio:.05,cae:.2,pinta:it({base:"#f1efdc",punta:"#ffffff"})},estambres:{n:5,largo:.1,abre:14,col:"#e9ead0",antera:{largo:.09,grueso:.02,col:"#5f6d9a"}},pistilo:{largo:.16,grueso:.014,col:"#a7bf58",estigma:{talla:.018}}},Md=new Map,ns=(n,e,t)=>{let i=n+e+JSON.stringify(t||0)+hl.fino;return Md.has(i)||Md.set(i,li(new Kn,n==="chile"?Ad:n,Ht(e*17+5),{sinPie:!0,fino:.4,...t})),Md.get(i)},au=({id:n,n:e=40,talla:t=.12,desde:i=.2,junta:a=1,fondo:o=.7,cuelga:r=0,abre:s=78})=>(l,c,u)=>{let d=c.reduce((f,p)=>f+p[1],0);for(let[f,p,h]of c){let v=Le(1,Xe(e*p/d));for(let g=0;g<v;g++){let m=W(i,1,ge((g+u())/v,1/a)),b=f(Pe(m)),M=h+(u()-.5)*2*s*dt,w=t*W(.8,1.15,u()),_=[I(M),k(M)-r,(u()-.2)*o*2];l.pega(ns(n,g%3),Re([b[0]+_[0]*w*.35,b[1]+_[1]*w*.35,b[2]+(u()-.3)*.08],_,u()*ye,w),W(.8,1.1,u()))}}},m1=({id:n,n:e=5,flores:t=16,largo:i=.4,talla:a=.1,forma:o=l=>I(_e*(.2+.75*l)),ancho:r=.12,col:s="#8d7a5c"})=>(l,c,u)=>{for(let d=0;d<e;d++){let[f,,p]=c[d%c.length],h=f(.98-.3*Mt(d/c.length)),v=p+(u()-.5)*.5,g=i*W(.8,1.15,u());l.tubo([[...h,.005],[h[0]+I(v)*g,h[1]+k(v)*g,h[2]+.04,.002]],4,{col:s,dat:Yn()});for(let m=0;m<t;m++){let b=(m+.5)/t,M=m*et,w=r*o(b),_=[h[0]+I(v)*g*b+k(M)*w,h[1]+k(v)*g*b+(u()-.5)*.02,h[2]+I(M)*w*.8+.03];l.pega(ns(n,m%3),Re(_,[k(M),.1+(u()-.5)*.7,I(M)*.8+.25],u()*ye,a*W(.8,1.1,u())),W(.82,1.08,u()))}}};var ml=({id:n,n:e=60,talla:t,racimo:i=1,baja:a=1.4,fuera:o=.55})=>(r,s,l,c)=>{let u=c.brotes.filter(h=>h.p[1]>.6&&h.fin),d=[0,1,2].map(h=>u.reduce((v,g)=>v+g.p[h],0)/Le(1,u.length)),f=new Kn;ts(f,n,s,{fino:[.55,.36,.28][l],rabo:!l});let p=[e,e,e*.6][l];for(let h=0;h<p&&u.length;h++){let v=u[Mt(s()*u.length)];for(let g=0;g<i;g++){let m=Ie(v.p,ft([v.p[0]-d[0],(v.p[1]-d[1])*.4,v.p[2]-d[2]]),o*(.6+.6*s())),b=[m[0]+(s()-.5)*2.4*t*(i-1),m[1]-t*a-s()*.1,m[2]+(s()-.5)*2.4*t*(i-1)];r.brota("fruto",s(),Ie(b,[0,1,0],t*.6),()=>r.pega(f,Re(b,[(s()-.5)*.3,1,(s()-.5)*.3],s()*ye,t*W(.85,1.1,s())),W(.9,1.06,s())))}}},is=(n,e={})=>(t,i,a,o)=>{if(a)return;let r=[0,1].map(s=>li(new Kn,n,Ht(s*31+3),{fino:e.fino??.7,sinPie:e.sinPie??!0}));o.flores.forEach((s,l)=>t.brota("flor",s.az,s.p,()=>t.pega(r[l%2],Re(s.p,s.n,s.az*ye,s.t*(e.talla??.94)))))},g1=(n,e,t)=>{let o=(r,s)=>n.tubo([[...r,.018],[...s,.018]],t?3:5,{col:(l,c)=>Ze(["#7d6748","#a58c66","#8a7352"],Pe(.5+.5*I(c*23+l*9))),dat:[ce.tallo,0,.15,.5]});for(let r of[-.5,.5])o([r,0,0],[r,2.35,0]);for(let r=1;r<5;r++)o([-.5*1.12,r*.55,.02],[.5*1.12,r*.55,.02])},Td=(...n)=>(e,t,i,a)=>n.forEach(o=>o(e,t,i,a)),Rn=(n,e,t,i,a,o)=>t.vivo?n.brota(i,e()*.94,a,o):t[i]&&o(),ln=(n,e,t,i,a={})=>({alto:n,semilla:e,rigidez:.05,detalle:2,hoja:{},florece:!0,mata:{n:5,radio:.4,alto:n,ancho:.8,abre:10,dibujos:2,cruce:1,sombra:.55,dobla:.04,desde:1,...t,dibuja:(o,r,s,l,c)=>i(o,r,{flor:l,fruto:c,i:s})},cuerpo:(o,r,s,l)=>{if(!s)for(let c of l.pies)o.con(Re(c.p,c.d,c.giro,c.h),()=>i(o,r,{vivo:!0}))},...a});function hn(n,e,{alto:t=1,grueso:i=.012,col:a="#6b8a3f",o=[0,0,0],d:r=[0,1,0],comba:s=.12,lados:l=6,punta:c=.55}){let u=e()*ye,d=f=>Ie(Ie(o,ft(r),t*f),[k(u),0,I(u)],s*t*f*f);return n.tubo([0,.25,.5,.75,1].map(f=>[...d(f),i*W(1,c,f)]),l,{col:a,dat:Yn()}),d}function Ri(n,e,t,i,{n:a=10,desde:o=.08,hasta:r=.9,talla:s=.2,forma:l=()=>1,abre:c=[78,40],giro:u=et,fino:d=.7,opuestas:f=!1}){for(let p=0;p<a;p++){let h=W(o,r,a>1?p/(a-1):.5),v=t(h),g=f?Mt(p/2)*(_e/2)+p%2*_e:p*u+e()*.4,m=W(c[0],c[1],h)*dt+(e()-.5)*.25,b=s*l(h)*W(.85,1.12,e()),M=[k(g)*I(m),k(m),I(g)*I(m)];n.con(Zn(v,M,b/(i.largo||1)),()=>iu(n,i,e,{fino:d}))}}function Zn(n,e,t){let i=ft(e),a=ft(yn(i,[0,1,1e-4])),o=yn(a,i),r=Re([0,0,0]);return r.set(a[0]*t,i[0]*t,o[0]*t,n[0],a[1]*t,i[1]*t,o[1]*t,n[1],a[2]*t,i[2]*t,o[2]*t,n[2],0,0,0,1),r}var la=(n,e,t,i,a,o,r,s={})=>Rn(n,e,t,"flor",a,()=>n.con(Re(a,o,e()*ye,r),()=>li(n,i,e,{sinPie:!0,fino:t.vivo?.75:.5,...s}))),as=(n,e,t,i,a,o,r,s={})=>Rn(n,e,t,"fruto",Ie(a,o,r*.5),()=>n.con(Re(a,o,e()*ye,r),()=>ts(n,i,e,{fino:t.vivo?.7:.4,...s})));function ou(n,e,t,i,{col:a=["#46663a","#7c9a5b"],hondo:o=.2,areola:r=.09}={}){let s=t*[5,3,2][i],l=Qa(ft([0,1,0])),c=0,u=e.map((p,h)=>(h&&(c+=Et([0,1,2].reduce((v,g)=>v+(p[g]-e[h-1][g])**2,0))),c)),d=[],f=l;e.forEach((p,h)=>{let v=e[Le(0,h-1)],g=e[rt(e.length-1,h+1)],m=ft([g[0]-v[0],g[1]-v[1],g[2]-v[2]]);f=ft(Ie(f,m,-(f[0]*m[0]+f[1]*m[1]+f[2]*m[2]))),d.push([f,yn(m,f)])}),n.parche(s,e.length-1,(p,h)=>{let v=Xe(h*(e.length-1)),g=e[v],[m,b]=d[v],M=p*ye,w=g[3]*(1-o*ge(Xt(k(M*t/2)),1.4));return[0,1,2].map(_=>g[_]+(m[_]*k(M)+b[_]*I(M))*w)},{cierra:!0,voltea:!0,col:(p,h)=>Ze(a,Pe(.25+.6*Xt(I(p*ye*t/2))+.15*h)),dat:[ce.espina,0,.35,.5],uv:(p,h)=>[p*t+1e-4,u[Xe(h*(e.length-1))]/r]})}var Ed=n=>{let[e,t,i,a]=n[n.length-1],o=n[n.length-2],r=ft([e-o[0],t-o[1],i-o[2]]);for(let s of[.35,.65,.88,1])n.push([e+r[0]*a*s,t+r[1]*a*s,i+r[2]*a*s,a*Et(Le(4e-4,1-s*s))]);return n},ru=(n,e=9)=>({tipo:"lisa",col:n,celdas:e,talla:1,liquen:.4}),go=(n,e,t,i)=>({n,desde:e,abre:t,pie:i}),vo=n=>({tronco:{radio:.045,punta:.006,curva:.05,raiz:{sube:.6,fuera:.2,lobulos:3}},corteza:ru(["#5a4d3c","#8d7c64","#a2937a"]),detalle:1.5,rigidez:.03,...n}),Fa={tipo:"simple",largo:1,ancho:.1,beta:[.4,.9],clase:ce.paralela,trans:.7,brillo:.5,pasos:9,cara:3};var Zy={alto:9,semilla:201,rigidez:.001,hoja:{},raiz:"extendida",cuerpo(n,e,t){let a=[22,12,7][t],o=[];for(let l=0;l<=a;l++){let c=l/a;o.push([.1*I(c*2),c*8.6,.08*I(c*3),.27*W(.82,1,I(_e*Pe(c*.85+.12)))])}ou(n,Ed(o),16,t);let r=4,s=[o[o.length-1]];for(let l=0;l<r;l++){let c=l*et+e(),u=W(2.9,4.9,e()),d=W(1.6,3.6,e()),f=W(.62,.9,e()),p=[],h=[16,9,6][t],v=W(.15,.2,e());for(let g=0;g<=h;g++){let m=g/h,b=rt(1,m*2.6),M=I(b*_e*.5)*f,w=(1-k(b*_e*.5))*f*.8+Le(0,m-.385)*d*1.6;p.push([k(c)*M,u+w,I(c)*M,v*W(.7,1,rt(1,m*3))])}n.brota(.34+l*.12,0,[0,u,0],()=>ou(n,Ed(p),12,t)),s.push(p[p.length-1])}for(let[l,c,u]of s)for(let d=0;d<(t>1?4:9);d++){let f=d*et,p=.06+.1*Et(d/9),h=[l+k(f)*p,c-p*.5,u+I(f)*p];n.brota("flor",e()*.9,h,()=>t?n.con(Re(h,[k(f)*.6,1,I(f)*.6],0,.06),()=>n.esfera(1,5,{col:"#f4f1dc",dat:[ce.petalo,.6,.2,.5]})):n.pega(ns("saguaro",d%3),Re(h,[k(f)*.6,1,I(f)*.6],f,.13))),d%2&&n.brota("fruto",e()*.9,h,()=>n.con(Re(h,[k(f)*.7,1,I(f)*.7],0,.05),()=>n.esfera(1,6,{col:"#b3302f",dat:[ce.piel,.1,.5,.5]},1.5)))}}},Jy={alto:2.8,semilla:203,rigidez:.003,detalle:1.6,hoja:{},cuerpo(n,e,t){let i=[14,9,6][t],a=[9,6,4][t],o=[],r=(s,l,c,u,d,f)=>{let p=ft(l),h=ft(Ie(c,p,-(c[0]*p[0]+c[1]*p[1]+c[2]*p[2]))),v=yn(h,p),g=u*.36;if(n.brota(f,0,s,()=>n.parche(i,a,(b,M)=>{let w=b*ye,_=ge(I(_e*Pe(M*.985+.008)),.62)*W(.62,1.08,ge(M,.7)),y=k(w)*g*_,x=I(w)*u*.062*ge(Le(_,.02),.6);return[0,1,2].map(A=>s[A]+h[A]*y+p[A]*M*u+v[A]*x)},{cierra:!0,voltea:!0,col:(b,M)=>Ze(d<1?["#6d6a44","#7f8450"]:["#4f7440","#86a75c","#9abf6a"],Pe(d*.22+M*.35)),dat:[ce.espina,1,.4,.5],uv:(b,M)=>[.5+(k(b*ye)*.5+.5)*5,M*7]})),o.push({o:s,x:h,y:p,z:v,L:u,W:g,nivel:d,nace:f}),d>3)return;let m=d===0?3:e()<.6?2:1;for(let b=0;b<m;b++){let M=m===1?(e()-.5)*.9:(b/(m-1)-.5)*1.5,w=[0,1,2].map(y=>s[y]+h[y]*I(M)*g*.92+p[y]*u*(.55+.42*k(M))),_=(e()-.5)*1.5;r(w,Ie(Ie(p,h,I(M)*.95),v,(e()-.5)*.7),Ie(h.map(y=>y*k(_)),v,I(_)),u*W(.76,.92,e()),d+1,rt(.9,f+.16))}};for(let s=0;s<3;s++){let l=s*et+e();r([k(l)*.22,-.05,I(l)*.22],[k(l)*.35,1,I(l)*.35],[I(l),0,-k(l)],.78,0,.01)}for(let s of o)if(s.nivel>1)for(let l=0;l<4;l++){let c=(l/3-.5)*1.7,u=[0,1,2].map(f=>s.o[f]+s.x[f]*I(c)*s.W*.94+s.y[f]*s.L*(.52+.47*k(c))),d=Ie(s.y,s.x,I(c));e()<.3?n.brota("flor",e()*.9,u,()=>t?n.con(Re(Ie(u,d,.05),d,0,.045),()=>n.esfera(1,5,{col:"#f2c12c",dat:[ce.petalo,.6,.2,.5]})):n.pega(ns("cactus",l%3),Re(Ie(u,d,.05),d,e()*6,.1))):e()<.8&&n.brota("fruto",e()*.9,u,()=>n.con(Re(Ie(u,d,.035),d,0,.085),()=>ts(n,"tuna",e,{fino:t?.35:.6,rabo:!1})))}}},$y={alto:1.1,semilla:205,rigidez:0,detalle:2,hoja:{},cuerpo(n,e,t){let a=[16,9,6][t],o=[];for(let r=0;r<=a;r++){let s=r/a;o.push([0,1.02*(.5-.5*k(_e*W(.1,.985,s)))-.03,0,.44*ge(I(_e*W(.1,.985,s)),.62)])}if(ou(n,o,26,t,{col:["#3f6136","#6f9455"],hondo:.2,areola:.075}),!t)for(let r=0;r<26;r++)for(let s=1;s<15;s++){let l=(r+.5)/26*ye+(s%2,0),c=W(.12,.96,s/15),u=o[Xe(c*a)],d=u[3],f=[-k(l)*d,u[1],I(l)*d],p=[-k(l),.35+(c-.5),I(l)];for(let h=0;h<3;h++){let v=Ie(p,[(e()-.5)*1.3,(e()-.5)*1.3,(e()-.5)*1.3]);n.tubo([[...f,.0035],[...Ie(f,ft(v),.055+.03*e()),6e-4]],3,{col:Ze(["#d9b45a","#f1dfa4"],e()),dat:Yn(e())})}}n.torno(12,3,r=>[.13*I(r*_e*.5),1-.03*r],{col:"#d9cc9b",dat:[ce.polen,0,.1,.5]});for(let r=0;r<12;r++){let s=r*et,l=.05+.1*Et(r/12),c=[k(s)*l,1-l*.2,I(s)*l];n.brota("flor",e()*.9,c,()=>t?n.con(Re(c,[k(s)*.4,1,I(s)*.4],0,.035),()=>n.esfera(1,5,{col:"#f4cf35",dat:[ce.petalo,.6,.2,.5]})):n.pega(ns("cactus",r%3),Re(Ie(c,[0,1,0],.03),[k(s)*.4,1,I(s)*.4],s,.085)))}}},Ky={alto:1.9,semilla:207,rigidez:.002,detalle:1.8,hoja:{},cuerpo(n,e,t){let a=[11,6,4][t],o=[8,6,4][t];for(let r=0;r<32;r++){let s=r/31,l=r*et,c=W(4,84,ge(s,.8))*dt,u=W(1.3,1.65,I(_e*rt(1,s+.2)))*W(.92,1.06,e()),d=.25*W(.7,1.1,s),f=[k(l),I(l)],p=[-I(l),0,k(l)],h=v=>{let g=c+.2*I(_e*v)-.2*v*v,m=u*v;return[f[0]*(.09+I(g)*m),.04+.22*(1-s)+k(g)*m,f[1]*(.09+I(g)*m),g]};if(n.brota(.02+.5*(1-s)*.9,0,[0,.05,0],()=>n.parche(o,a,(v,g)=>{let[m,b,M,w]=h(g),_=v*ye,y=ge(Pe(1-g),.62)*W(.72,1.08,I(_e*rt(1,g*1.5)))+.004,x=k(_)*d*y,A=(I(_)>0?.16:.5)*I(_)*d*y*.8+ge(k(_),2)*d*y*.42,F=[-k(w)*f[0],I(w),-k(w)*f[1]];return[m+p[0]*x+F[0]*A,b+F[1]*A,M+p[2]*x+F[2]*A]},{cierra:!0,col:(v,g)=>g>.96?[.03,.02,.015]:Ze(["#4c6d62","#7f9f8f","#a3bba8"],Pe(.2+.5*g+.25*I(v*ye))),dat:[ce.paralela,.1,.35,e()]})),!t)for(let v=1;v<13;v++)for(let g of[-1,1]){let m=v/14,[b,M,w,_]=h(m),y=ge(1-m,.62)*W(.72,1.08,I(_e*rt(1,m*1.5)))*d,x=[-k(_)*f[0],I(_),-k(_)*f[1]],A=[b+p[0]*g*y+x[0]*y*.42,M+x[1]*y*.42,w+p[2]*g*y+x[2]*y*.42];n.tubo([[...A,.006],[A[0]+p[0]*g*.02,A[1]+.006,A[2]+p[2]*g*.02,8e-4]],3,{col:"#4a2f22",dat:Yn()})}}for(let r of["flor","fruto"])n.brota(r,.05,[0,.4,0],()=>{let l=r==="fruto";n.tubo([0,.3,.6,1].map(c=>[.04*I(c*4),.3+5.4*c,0,W(.075,.02,c)*(l?1.03:1)]),t?5:9,{col:l?"#9c9565":["#7f9a5c","#a5ab6c"][t?1:0],dat:Yn()});for(let c=0;c<18;c++){let u=W(.5,.98,c/17),d=c*et,f=W(.85,.2,(u-.5)*2),p=.3+5.4*u,h=[k(d)*f,p+f*.35,I(d)*f];n.tubo([[0,p,0,.018],[h[0]*.6,p+f*.12,h[2]*.6,.014],[...h,.01]],4,{col:"#8f9c5a",dat:Yn()});let v=[34,13,5][t],g=.2*W(1.1,.75,u);for(let m=0;m<(l?v*.55:v);m++){let b=m*et,M=Et((m+.5)/v)*g,w=Ie(h,[k(b)*M,.05-M*M*.9+e()*.025,I(b)*M]),_=[1,1.9,3.4][t];n.con(Re(w,[k(b)*M*3.2,1,I(b)*M*3.2],0,l?[.014*_,.03*W(1,_,.5),.014*_]:[.0115*_,.043*W(1,_,.25),.0115*_]),()=>n.esfera(1,t?4:5,{col:(y,x)=>Ze(l?["#6f6a40","#57472f"]:["#8fa04a","#d2c14c","#e8d263"],Pe(x*.8+e()*.25)),dat:[l?ce.piel:ce.petalo,.4,.2,e()]}))}}})}},{jacaranda:Qy,encino:e3,pino:jA,ahuehuete:t3,ceiba:n3,palma:XA,secuoya:i3,araucaria:a3,helecho:o3,helechito:r3,cola:s3,sauce:l3}=po,{ginkgo:c3,magnolia:u3,cicada:YA,nenufar:f3}=Da;var Pi={ahuehuete:t3,encino:e3,ceiba:n3,helecho:o3,araucaria:a3,helechito:r3,cola:s3,magnolia:u3,nenufar:f3,sauce:l3,ginkgo:{...c3},secuoya:i3,jacaranda:{...Qy,florece:{dibuja:m1({id:"jacaranda",n:8,flores:19,largo:.34,talla:.1,ancho:.12})}},cerezo:{alto:8,semilla:109,tronco:{radio:.21,punta:.01,curva:.08,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"lenticelas",col:["#3b2a24","#7a5c4c","#8f7262"],celdas:6,talla:.7,liquen:.2},copa:{perfil:"abanico",radio:4.8,base:.26,lobulos:15,puntos:1150,finura:38,horqueta:go(4,.62,42)},hoja:{tipo:"simple",largo:.1,ancho:.52,beta:[.95,1.15],dientes:[14,.12],col:["#38642a","#77a047"],brillo:.45,trans:.8},ramita:{hojas:80,talla:.135,laterales:7,sub:1,madera:"#5d463a"},follaje:{carta:1.1,cada:.38,madera:.06,max:2e3},caduca:!0,otono:["#d0602a","#a83a24"],florece:{dibuja:au({id:"cerezo",n:150,talla:.085,desde:.08,abre:90})},cuerpo:ml({id:"cereza",n:100,talla:.032,racimo:2,baja:2,fuera:.5})},bugambilia:vo({alto:3.6,semilla:127,copa:{rota:.34,perfil:"esfera",radio:2.3,base:.04,lobulos:9,puntos:520,finura:26,chato:.8},hoja:{tipo:"simple",largo:.06,ancho:.66,beta:[.7,1.05],col:["#33642a","#76a044"],trans:.85,brillo:.4},ramita:{hojas:62,talla:.14,laterales:6,sub:1,madera:"#7a6248"},follaje:{carta:.85,cada:.27,madera:.03,max:1500,cuelga:.35},florece:{conHoja:!0,dibuja:au({id:"bugambilia",n:130,talla:.105,desde:.25,junta:1.7})}}),hibisco:vo({alto:2.6,semilla:129,copa:{rota:.3,perfil:"huevo",radio:1.25,base:.05,lobulos:12,puntos:520,finura:28,horqueta:go(4,.1,32,.12)},hoja:{tipo:"simple",largo:.09,ancho:.66,beta:[.62,1.1],dientes:[7,.16],col:["#24531f","#5f8f34"],brillo:.85,trans:.6},ramita:{hojas:34,talla:.21,laterales:5,sub:1,madera:"#7a6a50"},follaje:{justo:!0,carta:.6,cada:.2,madera:.03,max:1100},flores:{n:72,talla:.22,copa:.3,lejos:.5,arriba:.4,desde:1,dibuja:es("hibisco")},cuerpo:is("hibisco",{fino:.45})}),nochebuena:vo({alto:2.6,semilla:131,tronco:{radio:.04,punta:.006,curva:.05,raiz:{sube:.5,fuera:.2,lobulos:3}},copa:{rota:.24,perfil:"abanico",radio:1.25,base:.08,lobulos:10,puntos:500,finura:28,horqueta:go(5,.1,38,.15)},hoja:{tipo:"simple",largo:.14,ancho:.52,beta:[.95,1.1],lobulos:[2,.3],col:["#24522a","#5b8c3e"],brillo:.35,trans:.7,peciolo:.4},ramita:{hojas:26,talla:.28,laterales:4,sub:1,madera:"#7d7a58"},follaje:{justo:!0,carta:.6,cada:.2,madera:.03,max:1e3},flores:{n:88,talla:.38,copa:-.12,lejos:.55,arriba:1.1,desde:1,dibuja:es("nochebuena")},cuerpo:is("nochebuena",{fino:.5})}),rosa:vo({alto:1.5,semilla:133,detalle:2,tronco:{radio:.024,punta:.004,curva:.05,raiz:{sube:.4,fuera:.2,lobulos:3}},corteza:ru(["#4c5a30","#6f7d44","#8a8f58"]),copa:{rota:.3,perfil:"abanico",radio:.74,base:.07,lobulos:10,puntos:460,finura:26,horqueta:go(5,.1,40,.09)},hoja:{tipo:"pinnada",largo:.11,foliolos:2,folio:{largo:.46,ancho:.64,beta:[.8,1],dientes:[9,.14],pasos:6,cara:2},abre:66,col:["#1f4622","#557f38"],brillo:.6,trans:.6},ramita:{hojas:18,talla:.27,laterales:4,sub:1,madera:"#6b7a44"},follaje:{justo:!0,carta:.4,cada:.15,madera:.02,max:700},flores:{n:64,talla:.17,copa:.3,lejos:.55,arriba:.9,desde:1,dibuja:es("rosa")},cuerpo:is("rosa",{fino:.42})}),pasiflora:vo({alto:2.6,semilla:135,tronco:{radio:.02,punta:.006,curva:.03,raiz:{sube:.4,fuera:.2,lobulos:3}},copa:{perfil:"columna",radio:.72,base:.04,lobulos:16,puntos:520,finura:30,chato:.8,horqueta:go(3,.3,12)},hoja:{tipo:"palmeada",largo:.1,col:["#2c5c26","#6f9d40"],trans:.8,brillo:.6,peciolo:.4,polar:fo.maracuya},ramita:{hojas:34,talla:.22,laterales:5,sub:1,madera:"#7d8a4c"},follaje:{justo:!0,carta:.5,cada:.19,madera:.03,max:1100,cuelga:.3},flores:{n:70,talla:.19,copa:.2,lejos:.55,arriba:.1,desde:1,dibuja:es("pasiflora")},cuerpo:Td(is("pasiflora",{fino:.4}),ml({id:"maracuya",n:44,talla:.1,fuera:.1,baja:.9}),g1)}),saguaro:Zy,nopal:Jy,biznaga:$y,maguey:Ky};Object.assign(Pi,{tulipan:ln(.48,151,{n:9,radio:.32,ancho:.7,abre:7},(n,e,t)=>{for(let i=0;i<3;i++){let a=i*et+e();n.con(Zn([0,0,0],[k(a)*W(.25,.6,e()),1,I(a)*W(.25,.6,e())],W(.6,.85,e())),()=>Ci(n,{...Fa,ancho:.24,beta:[.42,.85],cae:.5,pliegue:.5,col:["#4f7d58","#8cb07c"]},e))}Rn(n,e,t,"flor",[0,.1,0],()=>{let i=hn(n,e,{alto:.82,grueso:.014,col:"#8aa968",comba:.03});n.con(Re(i(.99),[0,1,0],e()*6,.24),()=>li(n,"tulipan",e,{sinPie:!0,fino:t.vivo?.8:.6}))})}),amapola:ln(.62,153,{n:8,radio:.45,ancho:.8},(n,e,t)=>{let i={tipo:"simple",largo:1,ancho:.46,beta:[.9,1],lobulos:[6,.72],dientes:[16,.2],col:["#3f6f3a","#7ba25a"],trans:.7,brillo:.2};for(let a=0;a<9;a++){let o=a*et;n.con(Zn([0,.02,0],[k(o),W(.4,1.2,e()),I(o)],W(.3,.46,e())),()=>Ci(n,i,e,{fino:.7}))}for(let a=0;a<3;a++)Rn(n,e,t,a<2?"flor":"fruto",[0,.1,0],()=>{let o=a*2.2+e(),r=hn(n,e,{alto:W(.8,1,e())*.94,grueso:.007,d:[k(o)*.2,1,I(o)*.2],comba:.08,col:"#6f8f4c"}),s=r(1);a<2?n.con(Re(s,[k(o)*.3,1,I(o)*.3],e()*6,.15),()=>li(n,"amapola",e,{sinPie:!0,fino:t.vivo?.75:.55})):n.con(Re(s,[0,1,0],0,.06),()=>ts(n,"amapola",e,{fino:.7,rabo:!1}))})}),lirio:ln(1.05,155,{n:5,radio:.4,ancho:.62},(n,e,t)=>{let i=hn(n,e,{alto:.86,grueso:.011,col:"#6d8f44",comba:.05});Ri(n,e,i,{...Fa,ancho:.17,beta:[.5,1],col:["#3c6d2e","#7fa848"],cae:.55},{n:26,desde:.08,hasta:.88,talla:.29,forma:a=>W(1,.45,a),abre:[84,52]});for(let a=0;a<4;a++){let o=a*1.7+e(),r=i(.9+a*.03),s=Ie(r,[k(o)*.09,.06,I(o)*.09]);Rn(n,e,t,"flor",r,()=>{n.tubo([[...r,.006],[...s,.005]],5,{col:"#7f9a4c",dat:Yn()}),n.con(Re(s,[k(o),.45,I(o)],e()*6,.17),()=>li(n,"lirio",e,{sinPie:!0,fino:t.vivo?.75:.55}))})}}),girasol:ln(2.3,157,{n:3,radio:.42,ancho:.62,abre:4},(n,e,t)=>{let i=hn(n,e,{alto:.93,grueso:.0095,col:"#6f8c42",comba:.03,punta:.8,lados:8});Ri(n,e,i,{tipo:"palmeada",largo:1,polar:fo.girasol,col:["#2f5f24","#6d9a3c"],trans:.7,brillo:.2,peciolo:.42,cae:.7,onda:.05,nervio:"#8fa85a"},{n:14,desde:.1,hasta:.92,talla:.18,forma:a=>W(1.1,.5,a*a),abre:[70,56]}),Rn(n,e,t,"flor",i(.96),()=>n.con(Re(Ie(i(1),[.02,.012,.02]),t.vivo?[.45*k(e()*ye),.55,.8]:[.1,.4,1],0,.2),()=>li(n,"girasol",e,{sinPie:!0,fino:t.vivo?.8:.55})))}),cempasuchil:ln(.82,159,{n:6,radio:.4,ancho:.8,abre:12},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*et+e(),o=hn(n,e,{alto:W(.76,.95,e()),grueso:.011,d:[k(a)*.34,1,I(a)*.34],comba:-.1,col:"#66843c"});Ri(n,e,o,{tipo:"pinnada",largo:1,foliolos:5,folio:{largo:.34,ancho:.32,beta:[.8,1],pasos:4,cara:2},abre:58,col:["#2c5a26","#6a9640"],trans:.8,brillo:.3,peciolo:.05},{n:9,desde:.12,hasta:.93,talla:.3,forma:r=>W(1,.62,r),giro:et,abre:[68,48]}),la(n,e,t,"cempasuchil",Ie(o(1),[0,.03,0]),[k(a)*.35,1,I(a)*.35],.15,{fino:.45})}}),dalia:ln(1.15,161,{n:5,radio:.45,ancho:.8},(n,e,t)=>{for(let i=0;i<5;i++){let a=i*et+e(),o=hn(n,e,{alto:W(.72,.95,e()),grueso:.011,d:[k(a)*.36,1,I(a)*.36],comba:-.08,col:"#5f6f3c"});Ri(n,e,o,{tipo:"pinnada",largo:1,foliolos:2,folio:{largo:.46,ancho:.56,beta:[.85,1],dientes:[8,.14],pasos:6,cara:3},abre:62,col:["#2b5426","#64903c"],trans:.75,brillo:.35,peciolo:.2},{n:8,desde:.12,hasta:.82,talla:.24,forma:r=>W(1.05,.65,r),opuestas:!0}),la(n,e,t,i%3===2?"daliaSilvestre":"dalia",Ie(o(1),[0,.02,0]),[k(a)*.5,.9,I(a)*.5+(t.vivo?0:.4)],.17,{fino:t.vivo?.7:.5})}}),lavanda:ln(.62,163,{n:7,radio:.34,ancho:.95,abre:14},(n,e,t)=>{for(let i=0;i<30;i++){let a=i*et,o=Et(i/30)*.12,r=[k(a)*W(.1,.62,o*8),1,I(a)*W(.1,.62,o*8)];n.con(Zn([k(a)*o,0,I(a)*o],r,W(.3,.52,e())),()=>Ci(n,{...Fa,ancho:.05,col:["#5d7a62","#a0b397"],pasos:4,cara:2,cae:.2},e))}Rn(n,e,t,"flor",[0,.2,0],()=>{for(let i=0;i<22;i++){let a=i*et,o=Et(i/22),r=hn(n,e,{alto:W(.76,.98,e()),grueso:.0042,d:[k(a)*o*.42,1,I(a)*o*.42],comba:.04,col:"#7f9a78",lados:3});for(let s=0;s<8;s++)for(let l=0;l<4;l++){let c=r(W(.76,1,s/7)),u=l/4*ye+s,d=.02*I(_e*W(.25,.95,s/7))+.004,f=[c[0]+k(u)*d,c[1]+.012,c[2]+I(u)*d];n.tubo([[c[0],c[1],c[2],.003],[...f,.0105],[f[0]+k(u)*.005,f[1]+.016,f[2]+I(u)*.005,.002]],4,{col:Ze(["#4b3a8f","#7a62c4","#a591e0"],e()),dat:[ce.petalo,.5,.2,e()]})}}})},{otono:["#9aa58f","#8d9a80"]}),alcatraz:ln(.95,165,{n:4,radio:.4,ancho:.95},(n,e,t)=>{for(let i=0;i<7;i++){let a=i*et+e()*.4,o=W(.16,.62,i/6),r=hn(n,e,{alto:W(.5,.72,e()),grueso:.014,d:[k(a)*o,1,I(a)*o],comba:.1,col:"#6f9a48"});n.con(Zn(r(1),[k(a)*.8,.7,I(a)*.8],.3),()=>wd(n,{largo:1,polar:fo.alcatraz,cae:.7,onda:.05,col:["#24571f","#5f9636"],brillo:.9,trans:.7},e))}for(let i=0;i<3;i++){let a=i*2.3+1;Rn(n,e,t,"flor",[0,.1,0],()=>{let o=hn(n,e,{alto:W(.66,.84,e()),grueso:.015,d:[k(a)*.24,1,I(a)*.24],comba:.06,col:"#7fa351"});n.con(Re(o(.98),[k(a)*.3,1,I(a)*.3],t.vivo?e()*6:e()-.5,.2),()=>li(n,"alcatraz",e))})}}),paraiso:ln(1.3,167,{n:5,radio:.5,ancho:.8},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*et+e()*.4,o=W(.08,.42,i/5),r=hn(n,e,{alto:W(.42,.56,e()),grueso:.012,d:[k(a)*o,1,I(a)*o],comba:.05,col:"#7f9a5c"});n.con(Zn(r(1),[k(a)*o,.95,I(a)*o],.42),()=>Ci(n,{largo:1,ancho:.38,beta:[.62,.75],cae:.18,pliegue:.5,col:["#3c6a4a","#7fa27a"],clase:ce.hoja,brillo:.5,trans:.45,pasos:10,cara:4},e))}for(let i=0;i<2;i++){let a=i*2.6+.4;Rn(n,e,t,"flor",[0,.1,0],()=>{let o=hn(n,e,{alto:W(.8,.94,e()),grueso:.011,d:[k(a)*.12,1,I(a)*.12],comba:.04,col:"#6f9250"});n.con(Re(o(1),[0,1,0],t.vivo?e()*6:i*_e,.22),()=>li(n,"paraiso",e))})}}),orquidea:ln(.42,169,{n:4,radio:.22,ancho:.95},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*et,o=.05+.13*Et(i/6),r=k(a)*o,s=I(a)*o;n.con(Re([r,.09,s],[k(a)*.2,1,I(a)*.2],0,[.062,.12,.062]),()=>n.esfera(1,10,{col:"#8aa35c",dat:[ce.paralela,.1,.5,e()]})),n.con(Zn([r,.2,s],[k(a)*.7,1,I(a)*.7],.42),()=>Ci(n,{...Fa,ancho:.17,beta:[.5,.7],col:["#43702f","#84a94e"],cae:.35,pliegue:.35},e))}for(let i=0;i<3;i++){let a=i*2.1+e();Rn(n,e,t,"flor",[0,.2,0],()=>{let o=hn(n,e,{alto:.72,grueso:.007,d:[k(a)*.35,1,I(a)*.35],comba:.1,col:"#7f8f4c"});n.con(Re(o(1),t.vivo?[0,1,0]:[0,1,0],t.vivo?-a+_e/2:e()-.5,.34),()=>li(n,"orquidea",e))})}}),jitomate:ln(1.35,171,{n:3,radio:.35,ancho:.66},(n,e,t)=>{let i={tipo:"pinnada",largo:1,foliolos:3,folio:{largo:.4,ancho:.52,beta:[.8,1.1],lobulos:[3,.4],pasos:7,cara:3},abre:66,col:["#2f5c26","#6f9a42"],trans:.75,brillo:.2,peciolo:.15,cae:.5};for(let a=0;a<3;a++){let o=a*et+e(),r=hn(n,e,{alto:W(.78,.96,e()),grueso:.01,d:[k(o)*.2,1,I(o)*.2],col:"#6f9048"});Ri(n,e,r,i,{n:9,desde:.14,hasta:.97,talla:.27,abre:[80,44]});for(let s=0;s<3;s++){let l=r(.3+s*.22),c=o+s*2.2,u=Ie(l,[k(c)*.06,-.03,I(c)*.06]);for(let d=0;d<3;d++)as(n,e,t,"jitomate",Ie(u,[k(d*2.1)*.035,-.02*d,I(d*2.1)*.035]),[0,1,0],.062);la(n,e,t,"jitomate",Ie(l,[k(c+1)*.07,.02,I(c+1)*.07]),[k(c),-.3,I(c)],.035)}}},{fructifica:!0}),chile:ln(.8,173,{n:4,radio:.3,ancho:.85},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*et+e(),o=hn(n,e,{alto:W(.76,.95,e()),grueso:.011,d:[k(a)*.5,1,I(a)*.5],comba:-.12,col:"#5f8a3c"});Ri(n,e,o,{tipo:"simple",largo:1,ancho:.46,beta:[.8,1.2],col:["#2a5d22","#64973a"],brillo:.6,trans:.75,peciolo:.3,pasos:6},{n:11,desde:.2,hasta:.98,talla:.145});for(let r=0;r<3;r++){let s=o(.45+r*.2),l=e()*ye;as(n,e,t,"chile",Ie(s,[k(l)*.03,-.07,I(l)*.03]),[(e()-.5)*.4,1,(e()-.5)*.4],.12),la(n,e,t,Ad,Ie(s,[k(l)*.04,-.01,I(l)*.04]),[k(l),-.4,I(l)],.035,{fino:.4})}}},{fructifica:!0}),calabaza:ln(.62,175,{n:9,radio:1.25,ancho:1.5,abre:4},(n,e,t)=>{{let o=e()*ye;n.tubo([0,.35,.7,1].map(r=>[k(o+r*.9)*1.25*r,.05+.05*I(r*7),I(o+r*.9)*1.25*r,.02-.012*r]),5,{col:"#86a04e",dat:Yn()})}for(let o=0;o<7;o++){let r=o*et+e(),s=W(.5,1.1,e()),l=hn(n,e,{alto:W(.55,.9,e()),grueso:.016,d:[k(r)*s,.8,I(r)*s],comba:0,col:"#7f9a4c"});n.con(Zn(l(1),[k(r),.35,I(r)],.36),()=>wd(n,{largo:1,polar:fo.calabaza,cae:.35,onda:.05,col:["#2f5f27","#6c9a42"],trans:.75,brillo:.15},e))}let i=e()*ye,a=[k(i)*.3,0,I(i)*.3];la(n,e,t,"calabaza",Ie(a,[0,.42,0]),[k(i)*.4,1,I(i)*.4],.32),e()<.75&&as(n,e,t,"calabaza",[-a[0]*1.1,.2,-a[2]*1.1],[.1,1,.1],.42)},{fructifica:!0}),frijol:ln(.6,177,{n:6,radio:.34,ancho:.9},(n,e,t)=>{for(let i=0;i<4;i++){let a=i*et+e(),o=hn(n,e,{alto:W(.7,.95,e()),grueso:.008,d:[k(a)*.4,1,I(a)*.4],col:"#6d9143"});Ri(n,e,o,{tipo:"digitada",foliolos:3,tallito:.3,abre:100,largo:1,ancho:.8,beta:[.62,1.05],peciolo:.55,col:["#33682a","#77a848"],trans:.85,brillo:.2},{n:7,desde:.2,hasta:.98,talla:.2});for(let r=0;r<3;r++){let s=o(.4+r*.2),l=e()*ye;as(n,e,t,"frijol",Ie(s,[k(l)*.05,-.11,I(l)*.05]),[k(l)*-.2,1,I(l)*-.2],.2),Rn(n,e,t,"flor",s,()=>{for(let c=0;c<4;c++){let u=Ie(s,[k(l)*.05,.03+c*.02,I(l)*.05]);for(let d of[-1,0,1])n.con(Re(u,[d*.7,.8,.4],0,1),()=>Ci(n,{largo:.034,ancho:1,beta:[.8,.5],clase:ce.petalo,col:["#e9d3f0","#fbf4fb"],pasos:3,cara:2},e))}})}}},{fructifica:!0}),zanahoria:ln(.42,179,{n:8,radio:.3,ancho:.95,abre:14},(n,e)=>{for(let t=0;t<9;t++){let i=t*et+e()*.3,a=W(.1,.75,t/8);n.con(Zn([0,0,0],[k(i)*a,1,I(i)*a],W(.75,1.02,e())),()=>iu(n,{tipo:"fronda",largo:1,ancho:.5,pinnas:9,folio:{n:7,ancho:.3},abre:58,silueta:o=>o<.32?0:ge(I(_e*Pe((o-.3)/.72)),.7),col:["#3b7530","#86b850"],nervio:"#8fae5c",sinPeciolo:!0},e))}},{florece:!1}),papa:ln(.6,181,{n:6,radio:.34,ancho:.95},(n,e,t)=>{for(let i=0;i<5;i++){let a=i*et+e(),o=hn(n,e,{alto:W(.7,.92,e()),grueso:.013,d:[k(a)*.4,1,I(a)*.4],col:"#6b8a48"});Ri(n,e,o,{tipo:"pinnada",largo:1,foliolos:3,folio:{largo:.42,ancho:.66,beta:[.75,.95],pasos:5,cara:3},abre:66,col:["#2f5f28","#6f9b45"],trans:.75,brillo:.25,peciolo:.12},{n:8,desde:.16,hasta:.95,talla:.3});for(let r=0;r<3;r++){let s=r*2.1;la(n,e,t,"papa",Ie(o(1),[k(s)*.05,.05,I(s)*.05]),[k(s)*.7,1,I(s)*.7],.07)}}}),fresa:ln(.24,183,{n:7,radio:.3,ancho:1.5,abre:6},(n,e,t)=>{for(let i=0;i<8;i++){let a=i*et+e()*.3,o=W(.2,1.1,i/7),r=hn(n,e,{alto:W(.6,.85,e()),grueso:.014,d:[k(a)*o,.9,I(a)*o],comba:.05,col:"#8fa35c"});n.con(Zn(r(1),[k(a),.3,I(a)],.42),()=>iu(n,{tipo:"digitada",foliolos:3,abre:88,largo:1,ancho:.82,beta:[.85,.6],dientes:[7,.16],sinPeciolo:!0,col:["#2c6326","#69a043"],trans:.7,brillo:.5},e))}for(let i=0;i<5;i++){let a=i*1.9+e(),o=[k(a)*.5,.26,I(a)*.5];Rn(n,e,t,"fruto",[0,.2,0],()=>{n.tubo([[0,.1,0,.012],[o[0]*.6,.52,o[2]*.6,.01],[o[0],.42,o[2],.008]],5,{col:"#8fa35c",dat:Yn()}),n.con(Re(o,[0,1,0],0,.2),()=>ts(n,"fresa",e,{fino:.45}))}),la(n,e,t,"fresa",[k(a+.8)*.42,.72,I(a+.8)*.42],[k(a+.8)*.3,1,I(a+.8)*.3],.2)}},{fructifica:!0})});Object.assign(Pi,{tule:ln(2.5,211,{n:9,radio:.5,ancho:.46,abre:9,cruce:2},(n,e,t)=>{for(let i=0;i<13;i++){let a=i*et+e(),o=W(.02,.17,i/12);n.con(Zn([k(a)*.012,0,I(a)*.012],[k(a)*o,1,I(a)*o],W(.62,1,e())),()=>Ci(n,{...Fa,ancho:.019,beta:[.25,.5],cae:.26*e(),pliegue:.3,col:["#55773c","#9ab560"],pasos:7,cara:2},e))}for(let i=0;i<2;i++){let a=i*2.6+e(),o=W(.84,.98,e()),r=l=>[k(a)*(.02+.05*l),o*l,I(a)*(.02+.05*l)],s=(l,c,u,d,f=ce.polen)=>n.tubo([0,.06,.5,.94,1].map(p=>[...r(W(l,c,p)),u*[.35,1,1,.95,.3][Xe(p*4)]]),t.vivo?8:6,{col:(p,h)=>Ze(d,Pe(.3+.5*h+.25*I(p*ye*2))),dat:[f,.1,.15,e()]});n.tubo([0,.4,.8].map(l=>[...r(l),.0042]),5,{col:"#8aa352",dat:Yn()}),Rn(n,e,t,"flor",r(.6),()=>{s(.66,.8,.0086,["#7d8a3c","#a89a4a"]),s(.83,1,.007,["#d9a826","#f3d25a"])}),Rn(n,e,t,"fruto",r(.6),()=>{s(.64,.81,.0125,["#4f2f18","#7a4c28","#8f6238"]),n.tubo([[...r(.81),.0022],[...r(.97),8e-4]],4,{col:"#a08a5a",dat:Yn()})})}},{fructifica:!0,rigidez:.09}),lobelia:ln(1.1,213,{n:5,radio:.28,ancho:.5,abre:7},(n,e,t)=>{let i=hn(n,e,{alto:.93,grueso:.0085,col:"#7a5a3c",comba:.04});Ri(n,e,i,{tipo:"simple",largo:1,ancho:.27,beta:[.7,1.1],dientes:[14,.08],col:["#2f5f2a","#74a046"],brillo:.4,trans:.75,pasos:7,cae:.35},{n:15,desde:.05,hasta:.6,talla:.2,forma:a=>W(1.1,.6,a),abre:[80,50]});for(let a=0;a<24;a++){let o=W(.58,.99,a/23),r=a*et,s=[k(r),.5,I(r)];la(n,e,t,"lobelia",Ie(i(o),s,.012),s,W(.105,.045,ge(a/23,3)),{fino:.3})}}),cafe:vo({alto:3,semilla:219,tronco:{radio:.05,punta:.007,curva:.03,raiz:{sube:.6,fuera:.2,lobulos:3}},copa:{rota:.24,perfil:"columna",radio:1.05,base:.09,lobulos:14,lobulo:.8,puntos:560,finura:28,chato:.6,sube:-.04,horqueta:go(3,.4,16)},hoja:{tipo:"simple",largo:.17,ancho:.4,beta:[.85,1.2],onda:.06,col:["#1f4a1c","#56893a"],brillo:1,trans:.5,cae:.4,nervio:"#7fa05a"},ramita:{hojas:24,talla:.27,laterales:4,sub:1,madera:"#7a6a4c",filo:"opuesta",angulo:56},follaje:{justo:!0,carta:.74,cada:.2,madera:.03,max:1100,cuelga:.35,sube:0},florece:{conHoja:!0,dibuja:au({id:"cafe",n:90,talla:.075,desde:.1,junta:.8,abre:60})},cuerpo:ml({id:"cafe",n:130,talla:.036,racimo:6,baja:.7,fuera:.12})}),vainilla:ln(2.4,221,{n:1,radio:0,ancho:.5,abre:0,cruce:2},(n,e,t)=>{n.tubo([0,.3,.65,.97].map(i=>[.012*I(i*5),i,.01*k(i*4),W(.024,.017,i)]),t.vivo?9:7,{col:(i,a)=>Ze(["#4a4032","#73674f","#66683f"],Pe(.5+.4*I(i*19+a*30))),dat:[ce.tallo,0,.15,.5]});for(let i=0;i<3;i++)n.con(Zn([0,.95,0],[k(i*2.1),.9,I(i*2.1)],.13),()=>Ci(n,{...Fa,ancho:.4,col:["#4f7a34","#8fb052"]},e));for(let i of[0,2.1,4.2]){let a=o=>{let r=i+o*9.5,s=.032+.016*I(o*17+i);return[k(r)*s,.02+o*.9,I(r)*s]};n.tubo(Array.from({length:19},(o,r)=>[...a(r/18),.0064]),6,{col:"#6f9a42",dat:Yn()});for(let o=0;o<17;o++){let r=(o+.6)/17.5,s=a(r),l=i+r*9.5+(o%2?.9:-.9),c=[k(l),W(-.1,.5,e()),I(l)];if(n.con(Zn(s,c,W(.115,.15,e())),()=>Ci(n,{tipo:"simple",largo:1,ancho:.4,beta:[.8,.95],clase:ce.paralela,col:["#3f7a2c","#86b54c"],brillo:.9,trans:.45,cae:.4,pasos:7,cara:3},e)),t.vivo&&o%2&&n.tubo([[...s,.0018],[s[0]*.55,s[1]-.02,s[2]*.55,8e-4]],3,{col:"#cfcfa0",dat:Yn()}),o%3!==1||o<3)continue;let u=Ie(s,c,.02);for(let d=0;d<3;d++){let f=l+(d-1)*.75,p=[k(f),.25+.2*d,I(f)];Rn(n,e,t,"flor",u,()=>n.con(Re(Ie(u,p,.022),[0,1,0],_e/2-f,.062),()=>li(n,"vainilla",e)))}for(let d=0;d<4;d++){let f=l+(d-1.5)*.5;as(n,e,t,"vainilla",Ie(u,[k(f)*.02,-.045,I(f)*.02]),[k(f)*-.22,1,I(f)*-.22],.082)}}}},{fructifica:!0,rigidez:.004}),camelia:vo({alto:4,semilla:231,detalle:1.3,copa:{rota:.3,perfil:"huevo",radio:1.6,base:.05,lobulos:10,puntos:900,finura:30,horqueta:go(4,.2,24)},tronco:{radio:.07,punta:.007,curva:.05,raiz:{sube:.6,fuera:.2,lobulos:3}},corteza:ru(["#4f4538","#7f7360","#968a74"]),hoja:{tipo:"simple",largo:.085,ancho:.52,beta:[.8,1.05],dientes:[16,.05],col:["#16401a","#4a7f34"],brillo:1,trans:.4},ramita:{hojas:42,talla:.17,laterales:6,sub:1,madera:"#7d7058"},follaje:{justo:!0,carta:.68,cada:.22,madera:.03,max:1700,sombra:.32},flores:{n:120,talla:.19,copa:.55,lejos:.66,arriba:.25,desde:1,dibuja:es("camelia")},cuerpo:Td(is("camelia",{fino:.32}),ml({id:"camelia",n:26,talla:.045,fuera:.24}))}),mirasol:ln(1.25,235,{n:6,radio:.42,ancho:.72,abre:11},(n,e,t)=>{for(let i=0;i<5;i++){let a=i*et+e(),o=hn(n,e,{alto:W(.74,.97,e()),grueso:.0058,d:[k(a)*.3,1,I(a)*.3],comba:-.06,col:"#6f9244"});if(Ri(n,e,o,{tipo:"propia",largo:1,dibuja(r){for(let s=0;s<6;s++)for(let l of[-1,1]){let c=.16+s*.13,u=.36*I(_e*(.25+s*.12));r.tubo([[0,c,0,.009],[l*u*.6,c+u*.55,.02,.008],[l*u,c+u*1.05,0,.003]],3,{col:s%2?"#7fae4c":"#5f9238",dat:[ce.hoja,.6,.2,.5]})}r.tubo([[0,0,0,.016],[0,.5,.02,.013],[0,1,0,.004]],3,{col:"#6f9a40",dat:Yn()})}},{n:10,desde:.06,hasta:.74,talla:.17,forma:r=>W(1.15,.6,r),opuestas:!0,abre:[60,36]}),la(n,e,t,i%5===3?"mirasolBlanco":"mirasol",Ie(o(1),[0,.012,0]),[k(a)*.55,.95,I(a)*.55+(t.vivo?0:.5)],.165,{fino:t.vivo?.6:.5}),i%2){let r=o(.72),s=[k(a+2)*.7,1,I(a+2)*.7],l=Ie(r,s,.12);Rn(n,e,t,"flor",r,()=>{n.tubo([[...r,.004],[...l,.0035]],4,{col:"#6f9244",dat:Yn()}),n.con(Re(l,s,e()*6,.15),()=>li(n,"mirasol",e,{sinPie:!0,fino:.45}))})}}}),tigridia:ln(.62,237,{n:7,radio:.3,ancho:.72,abre:6},(n,e,t)=>{for(let a=0;a<4;a++){let o=a*_e+(e()-.5)*.7,r=W(.1,.42,a/3);n.con(Zn([0,0,0],[k(o)*r,1,I(o)*r],W(.62,.92,e())),()=>Ci(n,{...Fa,ancho:.085,beta:[.6,.9],pliegue:.6,cae:.14,col:["#4a7a34","#93b85a"],pasos:8,cara:4},e))}let i=hn(n,e,{alto:.9,grueso:.011,col:"#7a9a48",comba:.04});n.con(Zn(i(.62),[.3,1,.1],.3),()=>Ci(n,{...Fa,ancho:.13,pliegue:.6,col:["#5a8a3c","#9cc060"]},e)),Rn(n,e,t,"flor",i(.95),()=>n.con(Re(i(1),t.vivo?[.55*k(e()*ye),.8,.45]:[0,.6,.8],e()*6,.27),()=>li(n,"tigridia",e,{sinPie:!0,fino:t.vivo?.7:.6})))}),amaranto:ln(1.9,239,{n:4,radio:.34,ancho:.5,abre:5},(n,e,t)=>{let i=hn(n,e,{alto:.7,grueso:.0085,col:"#a8476a",comba:.03,punta:.7,lados:8});Ri(n,e,i,{tipo:"simple",largo:1,ancho:.44,beta:[.72,1.1],col:["#3f6f2c","#8aa84a"],nervio:"#c77a92",brillo:.3,trans:.8,peciolo:.4,pasos:7,cara:3,cae:.45},{n:30,desde:.08,hasta:1.02,talla:.2,forma:a=>W(1.1,.5,a),abre:[72,52]});for(let[a,o]of[["flor",["#8d1048","#cf2468","#ea5a92"]],["fruto",["#8a2a4a","#b8546a","#d99a80"]]])Rn(n,e,t,a,i(.95),()=>{let r=i(.97),s=a==="fruto"?.1:.03,l=c=>[r[0]+s*c*c,r[1]+.3*c-s*.4*c*c,r[2]];for(let c=0;c<(t.vivo?34:26);c++){let u=c/34,d=c*et,f=l(u*.8),p=W(.12,.05,u),h=c?ft([k(d),W(.75,2.2,u)-s*5,I(d)]):[0,1,0],v=Ie(f,h,p),g=W(.0135,.009,u);n.tubo([[...f,g*.5],[...Ie(f,h,p*.35),g],[...Ie(v,h,-p*.25),g*.85],[v[0],v[1]-s*.1,v[2],g*.2]],t.vivo?6:5,{col:(m,b)=>Ze(o,Pe(.45+.35*b+.35*I(m*25+b*31))),dat:[ce.polen,.45,.12,e()]})}n.tubo([0,.4,.8,1].map(c=>[...l(c),W(.017,.004,c*c)]),7,{col:(c,u)=>Ze(o,Pe(.5+.4*I(c*25+u*40))),dat:[ce.polen,.45,.12,.5]})})},{fructifica:!0})});for(let n in La)Pi[n]&&(Pi[n].lejos=La[n]);var{PI:lu,sin:er,cos:tr,hypot:os,sqrt:d3,max:v1}=Math,cu=lu*2,ca=9,Qo=3,rs=20,h3=new ke(1.12,.97,.76),Cd=[["tulipan",-3.7,4.2,1.9,.75,.55,.23,.9,1.2],["lavanda",.2,6.6,1.7,.55,-.05,.42,.85,1.15],["amapola",6,-.8,.95,1.5,.25,.3,.85,1.2],["alcatraz",.95,2.1,.75,.45,.8,.42,.7,.95],["tulipan",2.6,-6.4,1.7,.6,.35,.25,.9,1.15],["amapola",-4.6,-5.6,1.5,.7,-.6,.32,.85,1.2]],nr=[-1,-1.25,.72],su=[3,3.1],gl=[[-7.6,5.2],[-5.6,2.4],[-3.4,1.2],[-1,.9],[.6,-.6],[2.2,-1.7],[4.6,-1.9],[7.6,-3.4],[9,-4]],p3=([,n,e,t,i,a],o,r,s=1)=>{let l=tr(a),c=er(a),u=(o-n)*l+(r-e)*c,d=-(o-n)*c+(r-e)*l;return os(u/t,d/i)<s};function m3(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=a=>(a/rs+.5)*512;t.fillStyle="#000",t.fillRect(0,0,512,512),t.filter="blur(2px)",t.fillStyle="rgb(0,0,255)";for(let[,a,o,r,s,l]of Cd)t.save(),t.translate(i(a),i(o)),t.rotate(l),t.beginPath(),t.ellipse(0,0,r*1.12*512/rs,s*1.2*512/rs,0,0,cu),t.fill(),t.restore();return t.fillStyle="rgb(0,150,0)",t.beginPath(),t.arc(i(nr[0]),i(nr[1]),1*512/rs,0,cu),t.fill(),t.strokeStyle="rgb(255,0,0)",t.lineWidth=.95*512/rs,t.lineCap=t.lineJoin="round",t.beginPath(),gl.forEach(([a,o],r)=>{let s=gl[r+1];r?s?t.quadraticCurveTo(i(a),i(o),i((a+s[0])/2),i((o+s[1])/2)):t.lineTo(i(a),i(o)):t.moveTo(i(a),i(o))}),t.stroke(),e}function g3(){let n=document.createElement("canvas");n.width=1024,n.height=512;let e=n.getContext("2d"),t=Ht(19);e.lineCap="round";let i=(a,o,r,s,l)=>{if(s<.7||l>9)return;let c=a,u=o,d=r,f=5+(t()*9|0);for(let h=0;h<f;h++){d+=(t()-.5)*.42+(lu/2-d)*.035;let v=c+tr(d)*11,g=u+er(d)*11,m=s*(1-h/f*.32);e.strokeStyle="rgba(28,17,10,.55)",e.lineWidth=m+2.4,e.beginPath(),e.moveTo(c,u+1.5),e.lineTo(v,g+1.5),e.stroke(),e.strokeStyle=`rgb(${150-l*5},${112-l*5},${74-l*4})`,e.lineWidth=m,e.beginPath(),e.moveTo(c,u),e.lineTo(v,g),e.stroke(),c=v,u=g}let p=s*.68;i(c,u,d-.32-t()*.4,p,l+1),i(c,u,d+.32+t()*.4,p,l+1),t()<.4&&i(c,u,d+(t()-.5)*.3,p*.7,l+1)};for(let[a,o]of[[300,15],[345,10],[262,9],[520,5],[640,6],[700,4.4],[430,4],[160,4.4],[800,5],[90,3],[900,3.4]])i(a,-6,lu/2+(t()-.5)*.9,o,o>8?0:4);return e.strokeStyle="rgba(30,14,12,.6)",e.lineWidth=15,e.beginPath(),e.moveTo(560,190),e.bezierCurveTo(600,160,622,226,664,196),e.stroke(),e.strokeStyle="#b06a62",e.lineWidth=9,e.beginPath(),e.moveTo(562,188),e.bezierCurveTo(600,162,622,224,662,195),e.stroke(),e.strokeStyle="rgba(226,160,146,.75)",e.lineWidth=2.6,e.beginPath(),e.moveTo(564,185),e.bezierCurveTo(600,159,622,221,660,192),e.stroke(),n}var v3=`float y=vH/.35+(rp(vec2(w*11.,3.),11.)-.5)*3.,f=fp(vec2(w*46.,h*2.6),46.),mi=fp(vec2(w*190.,h*11.),190.),gr=rp(vec2(w*900.,h*42.),900.);
 // Tierra negra con migaj\xF3n, tierra caf\xE9 y, al fondo, la roca que se va deshaciendo.
 vec3 q=vec3(.036,.024,.016);q=mix(q,vec3(.072,.044,.028),smoothstep(1.,3.4,y));q=mix(q,vec3(.135,.084,.050),smoothstep(5.,7.8,y));q=mix(q,vec3(.165,.132,.094),smoothstep(10.,13.,y));
 alb=q*mix(.55,1.5,f)*mix(.62,1.36,mi)*mix(.80,1.18,gr);
 vec4 pi=piedras(vec2(w*210.,h*3.7),210.),pj=piedras(vec2(w*76.,h*1.35),76.);
 alb=mix(alb,vec3(.17,.145,.115)*mix(.55,1.4,pi.y)*(1.+.4*pi.w),smoothstep(1.,.84,pi.x)*step(.80,pi.z)*smoothstep(1.4,3.,y));
 alb=mix(alb,vec3(.20,.175,.145)*mix(.6,1.3,pj.y)*(1.+.4*pj.w)*mix(.7,1.2,mi),smoothstep(1.,.90,pj.x)*step(mix(.95,.42,smoothstep(7.,12.,y)),pj.z)*smoothstep(5.,8.,y));`;async function x1(n,{q:e,pausa:t}){hl.fino=e.fino;let i=new un,a=$0(i,n,{sombra:e.sombra,reflejos:!1,neblina:[1e6,2e6]}),o=[];a.bov.malla.visible=!1,a.pon({hora:10,azimut:-52,era:1,agua:0,dorado:.12});for(let[L,E]of[["pasto",{seco:.03,col:["#43602a","#6a8b3c","#93ad54"]}],["hojarasca",{}],["grava",{col:["#8f8064","#cdbd9c"],base:["#6e604a","#a08e70","#bcab8a"]}],["barro",{col:["#2b1f16","#4c382a","#634d3a"],piedras:160}]])o.push(K0(n,L,E,e.suelo)),await t();let r=Q0(n,{lado:rs,semilla:9,ondula:0,menudo:1.6,borde:0,bulto:.03,vega:2.6,hondo:1.5,lagos:[{x:su[0],z:su[1],r:2.9,n:5}],plano:[{x:0,z:0,r:20,y:.75}],dibujo:m3(),sotobosque:.12,verdor:[.05,.075,.025,0],escala:[2.6,3,2.2,2.8]},{suelos:o,malla:128,mapa:256});o.forEach(L=>L.libera()),await t();let s=C0(r,{R:ca,cy:Qo,capas:v3,dibujo:g3()}),l=X0(r,a);i.add(s.suelo,s.cuerpo,l);let c=Z0(i,n,{px:64}),u=Ht(77),d=[],f=(L,E,{n:D=1,detalle:S=e.detalle,t:C=[1,1,0,0],sombra:R=!0}={})=>{let P=Y0(n,L,{px:e.px,corte:e.px,variantes:D,detalle:S});P.temporada?.value.set(...C);let N=c.siembra(P,E,{lejos:!1,alcance:4e3,celda:60,sombra:R});return N.crece.fill(1),P0(N)},p=(L,E,D,S={})=>({x:L,z:E,y:r.altura(L,E)-.02,giro:u()*cu,talla:D,azar:u(),v:Math.floor(u()*4),...S});f(Pi.jacaranda,[p(...nr,{giro:.6})],{t:[.1,1,0,0]}).id="jacaranda",d.push([nr[0],nr[1],.6]),await t(),f(Pi.cerezo,[p(4.3,-4.2,.5),p(-6.1,-1.6,.35)],{t:[.05,1,0,0]}).id="cerezo",d.push([4.3,-4.2,.4],[-6.1,-1.6,.3]),await t(),f(Pi.bugambilia,[p(-1.2,-5.9,.54),p(6.5,2,.4)],{t:[1,1,0,0]}).id="bugambilia",d.push([-1.2,-5.9,.9],[6.5,2,.6]),await t(),f(Pi.rosa,[[-5.5,3.5,.8],[-2.2,2.35,.72],[2,-3.1,.75],[-.6,4.6,.7],[6.3,-4.6,.7]].map(([L,E,D])=>(d.push([L,E,.5]),p(L,E,D)))).id="rosa",await t(),f(Pi.girasol,[[-6.6,1.7],[-7,1],[-6.4,.9],[-7.2,.2],[-6.7,2.4],[-7,2.7],[-6.2,.2]].map(([L,E],D)=>(d.push([L,E,.25]),p(L,E,.62+D%3*.08,{giro:.7+u()*.8})))).id="girasol",await t();let h=new Map;for(let L of Cd){let[E,D,S,C,R,P,N,V,T]=L,U=h.get(E)||h.set(E,[]).get(E);for(let O=-C;O<=C;O+=N)for(let H=-R;H<=R;H+=N){let X=O+(u()-.5)*N*.7,q=H+(u()-.5)*N*.7;os(X/C,q/R)>1||u()>e.cama||U.push(p(D+X*tr(P)-q*er(P),S+X*er(P)+q*tr(P),V+(T-V)*u()))}}for(let[L,E]of h){let D=Pi[L],S=E.filter(C=>r.altura(C.x,C.z)>.05);f({...D,mata:{...D.mata,n:v1(1,Math.round((D.mata.n||2)*.55))}},S,{detalle:e.detalle*.7}).id=L,await t()}{let L=[];for(let E=0;E<300&&L.length<11;E++){let D=su[0]+(u()-.5)*4.6,S=su[1]+(u()-.5)*4.6;r.altura(D,S)>-.28||L.some(C=>os(C.x-D,C.z-S)<.62)||L.push(p(D,S,.62+u()*.3,{y:.02}))}L.length&&(f(Pi.nenufar,L).id="nenufar"),await t()}let v=(L,E)=>{let D=9;for(let S=0;S<gl.length-1;S++){let[C,R]=gl[S],[P,N]=gl[S+1],V=Math.max(0,Math.min(1,((L-C)*(P-C)+(E-R)*(N-R))/((P-C)**2+(N-R)**2)));D=Math.min(D,os(L-C-(P-C)*V,E-R-(N-R)*V))}return D};{let L=[],E=Math.round(1500*e.hierba);for(let D=0;D<E*3&&L.length<E;D++){let S=u()*cu,C=8.25*d3(u()),R=C*er(S),P=C*tr(S);r.altura(R,P)<.1||v(R,P)<.62||Cd.some(N=>p3(N,R,P,1.1))||os(R-nr[0],P-nr[1])<.8||L.push(p(R,P,.42+.34*u()))}f(po.hierba,L,{sombra:!1}).id="hierba",await t()}c.limpia(),await t();let g=to(ca,{tono:.52}),m=eo(ca,"#8fdc9a",{hor:"#f3e3cb",cen:"#69a6d0",aire:.78,piso:-Qo/ca}),b=no({R:ca,cy:Qo,n:320,colores:["#8d6be0","#a98bf0","#7a55cf","#f3b9cc","#ffd9e4"],piso:r.altura}),M=R0({R:ca,n:64,piso:(L,E)=>v1(0,r.altura(L,E))});g.position.y=m.position.y=Qo,i.add(g,m,b.o,M.o);let w=new j,_=new j(0,Qo*.5,0),y=new j,x=new wi,A=9,F=9;return{S:i,R:ca,cy:Qo,nev:b,B:c,G:r,antes({dt:L,t:E,C:D,cambia:S,giro:C,noche:R,r:P,dpr:N}){a.pon({hora:10+10.4*R,azimut:-52+C*180/lu-48*R,dorado:.12}),w.set(-a.dir.x/a.dir.y,0,-a.dir.z/a.dir.y),sn.cieloA.value.multiply(h3),I0(a,R,1.35),s.sol(a),i.environmentIntensity=1.9+R*2,S&&(A=C,c.reparte(D,w,null)),(F+=L)>(P>200?.03:.12)&&(F=0,a.sigue(_,ca*.95)),m.userData.u.noche.value=R,m.userData.u.rp.value=P*N,m.userData.u.t.value=E,g.rotation.y=C,b.u.px.value=P*.042*N,b.u.luz.value.setScalar(1.7-1.3*R),b.mueve(L,E),M.u.t.value=E,M.u.noche.value=R,M.u.px.value=P*.05*N},mira(){},agita:L=>b.agita(L),ancla(L,E=y){let D=c.grupos.find(R=>R.id===L);if(!D)return null;let S=0,C=1e9;for(let R=0;R<D.n;R++){let P=-D.z[R]*tr(A)-D.x[R]*er(A);P<C&&(C=P,S=R)}return E.set(D.x[S],D.y[S]+D.alto*D.t[S]*.78,D.z[S])},tapa(L,E,D){let S=4.4*ca;x.origin.set(S*.98*er(D),Qo+S*.2,S*.98*tr(D)),x.direction.copy(E).sub(x.origin);let C=x.direction.length();x.direction.divideScalar(C);let R=c.toca(x,null,{chicas:!1,vale:P=>P.id!==L&&P.id!=="hierba"});return!!R&&R.t<C-.4},toca(L){let E=null;for(let S=0;S<ca*8;S+=.12)if(y.copy(L.direction).multiplyScalar(S).add(L.origin),os(y.x,y.z)<8.3&&y.y<Math.max(0,r.altura(y.x,y.z))){E=y.clone();break}let D=c.toca(L,E,{vale:S=>S.id!=="hierba"});return D&&{id:D.g.id,planta:!0}}}}var{max:b1,min:x3,sqrt:b3}=Math;function _1(n,e,{minimo:t=.6,lento:i=.0245}={}){let a=0,o=0,r=0,s=i,l=null,c=!0,u=globalThis.requestAnimationFrame?[]:null,d=0,f={pr:n,ligero:!1,cuadro:m},p=b=>{u&&(d&&u.push((b-d)/1e3),d=b,u.length<90&&requestAnimationFrame(p))};u&&requestAnimationFrame(p);let h=()=>{c=!0,r=0,e(f)},v=()=>f.ligero?t*.7:t,g=b=>{f.pr=b1(v(),f.pr*(b<.036?.86:b1(.6,b3(.019/b)))),h()};function m(b){if(u){let w=u.sort((_,y)=>_-y)[1];u.length>5&&w>.029&&w<.037&&(s=.045),u=null}if(!(b>0)||(a+=x3(b,.3),++o<5||o<45&&a<.9))return;let M=a/o;if(a=o=0,c){c=!1;return}if(M<=s){r=0,l=null;return}if(!(!l&&++r<2&&M<.09)){if(l&&M>l.m*.93){if(l.pr&&++l.pasos<3&&f.pr>v()+.01)return g(M);if(l.pr){if(f.pr=l.pr,!f.ligero)return f.ligero=!0,l={m:M},h()}else if(M>.045){l=null;return}else f.ligero=!1;return l=null,s=M*1.3,h()}f.pr>v()+.01?(l={m:M,pr:f.pr,pasos:0},g(M)):f.ligero?(l=null,s=M*1.3):(l={m:M},f.ligero=!0,h())}}return f}var{PI:uu,abs:ir,atan2:_3,exp:vl,hypot:y3,max:ua,min:xl,sin:S3}=Math,y1=uu*2,M3=uu/180,S1=n=>(n=(n+uu)%y1,(n<0?n+y1:n)-uu),w3=[{sombra:1024,suelo:256,px:224,hierba:.35,variantes:1,fino:.45,detalle:.62,cama:.55,nubes:1024,astros:{n:2600,fuera:420,capas:5,disco:512,franjas:4}},{sombra:1024,suelo:256,px:288,hierba:.6,variantes:1,fino:.7,detalle:.8,cama:.8,nubes:1024,astros:{n:5200,fuera:700,capas:7,disco:768,franjas:4}},{sombra:2048,suelo:512,px:384,hierba:1,variantes:2,fino:1,detalle:1,cama:1,nubes:2048,astros:{n:11e3,fuera:1300,capas:9,disco:1024,franjas:2}}],A3={meridiano:(n,e,t,i)=>d1(n,i.tierra,{nubesPx:e.nubes}),mesozoico:(n,e,t,i)=>l1(n,{q:e,pausa:t,ligeros:i.ligeros}),botanica:(n,e,t)=>x1(n,{q:e,pausa:t}),espacio:(n,e,t,i)=>Tm(n,{astros:e.astros,pausa:t,foto:i.tierra.tierra})};async function T3({lienzo:n,mundos:e,nivel:t=2,calma:i=!1,rutas:a,al:o}){let r=w3[t],s=Dm(n,{nivel:t,calma:i}),l={},c=s.Q,u=new j,d={},f=!1,p=null,h=0,v=!1,g=0,m=0,b=0,M=0,w=(R=2.5)=>h=ua(h,s.t+R),_=_1(1,R=>{s.calidad(R.pr),s.turnos=R.ligero||!t});for(let[R,P]of e.entries()){let N=s.agrega(P.el,P.tinte);Object.assign(N,{id:P.id,mano:P.giro||0,meta:null,incM:0,ve:0,veM:0,fase:R*1.9,vaiven:1,quieta:0,espera:0,vuelta:0}),l[P.id]=N,y(N)}function y(R){let P=null,N=!1,V=R.el;V.addEventListener("pointerdown",U=>{U.button||P||(N=!1,P={id:U.pointerId,x:U.clientX,y:U.clientY,x0:U.clientX,y0:U.clientY,t:U.timeStamp,v:0,anda:!1})}),V.addEventListener("pointermove",U=>{if(!P||U.pointerId!==P.id)return;let O=U.clientX-P.x,H=U.clientY-P.y,X=ua(4,U.timeStamp-P.t)/1e3;if(!P.anda){if(y3(U.clientX-P.x0,U.clientY-P.y0)<7)return;P.anda=!0,V.setPointerCapture(P.id),V.classList.add("girando"),R.meta=null,R.vel=0}let q=1.15/R.r;R.mano-=O*q,R.vuelta+=ir(O*q),(U.pointerType==="mouse"||p)&&(R.incM=ua(-.06,xl(.42,R.incM+H*q*.5))),R.inc=R.incM,P.v+=(-O*q/X-P.v)*.4,P.x=U.clientX,P.y=U.clientY,P.t=U.timeStamp,R.vaiven=0,R.espera=14,w()});let T=U=>{!P||U.pointerId!==P.id||(P.anda&&(N=U.type==="pointerup",R.vel=i||U.timeStamp-P.t>90?0:ua(-3.6,xl(3.6,P.v*.8)),V.classList.remove("girando"),w(4)),P=null)};V.addEventListener("pointerup",T),V.addEventListener("pointercancel",T),V.addEventListener("click",U=>{N&&(U.stopImmediatePropagation(),U.preventDefault(),N=!1)},!0),V.addEventListener("keydown",U=>{let O={ArrowLeft:-1,ArrowRight:1}[U.key];O&&(U.preventDefault(),R.meta=null,R.vaiven=0,R.espera=14,R.vuelta+=.3,i?R.mano+=O*.3:R.vel+=O*1.3,w(4))})}function x(){let R=n.getBoundingClientRect();for(let P of c){let N=P.el.getBoundingClientRect(),V=(N.left+N.right)/2-R.left,T=(N.top+N.bottom)/2-R.top,U=N.width/2;ir(V-P.x)+ir(T-P.y)+ir(U-P.r)>.05&&w(.3),P.x=V,P.y=T,P.r=ua(2,U)}}function A(R){for(let P of c){if(P.vel*=vl(-R*1.7),ir(P.vel)<.004&&(P.vel=0),P.mano+=P.vel*R,P.meta!==null){let V=S1(P.meta()-P.mano);P.mano+=i?V:V*(1-vl(-R*2.6)),P.quieta=1}else P.quieta=ua(0,P.quieta-R*.6);!i&&P.id==="meridiano"&&(P.mano+=R*-.045*(1-P.quieta)),P.espera=ua(0,P.espera-R);let N=i||P.meta!==null||P.espera?null:P.m?.paso?.()??null;if(N!==null){let V=S1(N+.72-P.mano)*(1-vl(-R*.6));P.mano+=ua(-.24*R,xl(.24*R,V))}P.vaiven=P.meta===null?xl(1,P.vaiven+R*.12):ua(0,P.vaiven-R),P.inc+=(P.incM-P.inc)*(1-vl(-R*3)),P.giro=P.mano+(i||P.id==="meridiano"?0:S3(s.t*.21+P.fase)*.17*P.vaiven)}b+=(M-b)*(1-vl(-R*7)),s.L.u.velo.value=b}function F(R){m=requestAnimationFrame(F);let P=(R-g)/1e3,N=s.t<h;if(P<(N?.007:.022))return;N&&f&&_.cuadro(P),g=R,x();let V=xl(.05,ua(.001,P));A(V),s.cuadro(V),o.cambia?.()}let L=R=>{R!==v&&(v=R,cancelAnimationFrame(m),R&&(g=performance.now(),m=requestAnimationFrame(F)))};new ResizeObserver(()=>{s.mide(),w()}).observe(n),s.mide(),x();let E=()=>new Promise(R=>setTimeout(R));n.addEventListener("webglcontextlost",R=>{R.preventDefault(),L(!1),o.falla?.()});async function D(){for(let R of c){R.haciendo=!0;try{let P=await A3[R.id](s.R,r,E,a);await E(),s.toma(Object.assign(R,{m:P})),R.m=null,P.S.environment=s.entornos[0],await s.R.compileAsync(P.S,s.C),R.m=P,R.listo=!0,R.veM=1,w(1.5),o.listo(R.id)}catch(P){console.warn("No se pudo armar la esfera "+R.id,P),R.m=null}finally{R.haciendo=!1}await new Promise(P=>setTimeout(P,60))}try{await l.mesozoico?.m?.animales()}catch(R){console.warn("El bosque se queda sin dinosaurios por ahora",R.message)}f=!0,t||(s.turnos=!0),o.completo?.()}function S(R,P,N,V,T){let U=0,O=1e9;for(let H of[0,.22,-.22,.45,-.45,.7,-.7,.95,-.95,1.2,-1.2]){let X=(R.m.tapa(P,N,V+H)?3:0)+ir(H)*.7+ir(H-T)*.5;X<O&&(O=X,U=H)}return U}return{G:s,Q:l,anda:L,construye:D,foco(R){p=R;for(let P of c)P.incM=P.id===R?.055:0,P.id!==R&&(P.meta=null);w(2)},lampara(R,P){s.lampara(R?1:0,P),w(4)},agita(R,P=1){l[R]?.m?.agita(P),w(9)},mira(R,P){let N=l[R];if(!N?.m)return;if(w(4),N.vel=0,Array.isArray(P)){let U=P[1]*M3;N.meta=()=>U;return}let V=0,T=0;N.meta=()=>{let U=N.m.ancla(P,u);if(!U)return N.mano;let O=_3(U.x,U.z);return s.t>=T&&(T=s.t+1.2,V=S(N,P,U,O+(N.m.desvio?.[P]??0),V)),O+V+(N.m.desvio?.[P]??0)},N.m.mira?.(6),N.m.llama?.(P)},vuelta:R=>l[R]?.vuelta??0,suelta(R){let P=l[R];P&&(P.meta=null)},punto(R,P){let N=l[R];if(!N?.m)return null;if(Array.isArray(P)){let O=N.m.lugar(...P,u),H=s.proyecta(N,O),X=N.m.frente(...P,s.C);return{x:H.x,y:H.y,fuera:X<.22}}let V=N.m.ancla(P,u);if(!V)return null;let T=d[P]||={t:-1,si:!1};s.t>T.t&&(T.t=s.t+.35,T.si=N.m.tapa(P,V,N.giro)),N.m.alMundo?.(V);let U=s.proyecta(N,V);return{x:U.x,y:U.y,fuera:T.si}},toca(R,P,N){let V=l[R];return V?.m?(w(3),x(),V.m.toca(s.rayo(V,P,N),24/V.r*V.m.R*.6)):null},entra(R,P){s.L.u.veloC.value.set(P),w(3),setTimeout(()=>M=1,i?0:420)},vuelve(){M=b=0,w()}}}globalThis.VITRINA=T3;})();
