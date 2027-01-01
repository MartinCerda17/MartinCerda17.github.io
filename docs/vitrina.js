(()=>{var _1=Object.defineProperty;var Cd=(n,e)=>{for(var t in e)_1(n,t,{get:e[t],enumerable:!0})};var mh=0,Vu=1,gh=2;var Co=1,vh=2,Dr=3,ti=0,en=1,bn=2,di=0,Nr=1,Gu=2,Hu=3,Wu=4,Aa=5;var Ro=100,xh=101,bh=102,_h=103,yh=104,Ac=200,Oi=201,Sh=202,Mh=203,qu=204,Ta=205,wh=206,Ah=207,Th=208,Eh=209,Ch=210,Rh=211,Ph=212,Ih=213,Lh=214,Yl=0,Zl=1,Jl=2,_r=3,$l=4,Kl=5,Ql=6,ec=7,Tc=0,Dh=1,Nh=2,Mi=0,ju=1,Xu=2,Yu=3,Zu=4,Ju=5,$u=6,Ku=7,Iu="attached",Uh="detached",Qu=300,Po=301,Ur=302,Ec=303,Cc=304,hn=1e3,Ji=1001,tc=1002,mn=1003,Fh=1004;var Ns=1005;var jt=1006,Rc=1007;var qt=1008;var pn=1009,ef=1010,tf=1011,Fr=1012,Pc=1013,Bi=1014,hi=1015,qn=1016,Ic=1017,Lc=1018,Io=1020,nf=35902,af=35899,of=1021,rf=1022,Dn=1023,ba=1026,Ea=1027,Ja=1028,Dc=1029,$a=1030,Nc=1031;var Uc=1033,Us=33776,Fs=33777,zs=33778,Os=33779,Fc=35840,zc=35841,Oc=35842,Bc=35843,kc=36196,Vc=37492,Gc=37496,Hc=37488,Wc=37489,Bs=37490,qc=37491,jc=37808,Xc=37809,Yc=37810,Zc=37811,Jc=37812,$c=37813,Kc=37814,Qc=37815,e0=37816,t0=37817,n0=37818,i0=37819,a0=37820,o0=37821,r0=36492,s0=36494,l0=36495,c0=36283,u0=36284,ks=36285,f0=36286;var ms=2300,nc=2301,jl=2302,Lu=2303,Du=2400,Nu=2401,Uu=2402;var zh=3200,Vs=3201;var Gs=0,Oh=1,ki="",nn="srgb",_a="srgb-linear",gs="linear",Wt="srgb";var Xl=7680;var Bh=519,kh=512,Vh=513,Gh=514,sf=515,Hh=516,Wh=517,lf=518,cf=519,qh=35044,d0=35048;var Ca="300 es",_i=2e3,yr=2001;function y1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function S1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jh(){let n=vs("canvas");return n.style.display="block",n}var Rd={},Sr=null;function uf(...n){let e="THREE."+n.shift();Sr?Sr("log",e,...n):console.log(e,...n)}function Xh(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ht(...n){n=Xh(n);let e="THREE."+n.shift();if(Sr)Sr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function mt(...n){n=Xh(n);let e="THREE."+n.shift();if(Sr)Sr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Mo(...n){let e=n.join(" ");e in Rd||(Rd[e]=!0,ht(...n))}function Yh(n,e,t){return new Promise(function(i,a){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var Zh={[Yl]:Yl,[Jl]:Ql,[$l]:$l,[_r]:Kl,[Zl]:Zl,[Ql]:Jl,[ec]:ec,[Kl]:_r},$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let o=a.indexOf(t);o!==-1&&a.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let o=0,r=a.length;o<r;o++)a[o].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,hs=Math.PI/180,Mr=180/Math.PI;function Lo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function ff(n,e){return(n%e+e)%e}function M1(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function w1(n,e,t){return n!==e?(t-n)/(e-n):0}function ps(n,e,t){return(1-t)*n+t*e}function A1(n,e,t,i){return ps(n,e,1-Math.exp(-t*i))}function T1(n,e=1){return e-Math.abs(ff(n,e*2)-e)}function E1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function C1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function R1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function P1(n,e){return n+Math.random()*(e-n)}function I1(n){return n*(.5-Math.random())}function L1(n){n!==void 0&&(Pd=n);let e=Pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function D1(n){return n*hs}function N1(n){return n*Mr}function U1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function F1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function df(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function z1(n,e,t,i,a){let o=Math.cos,r=Math.sin,s=o(t/2),l=r(t/2),c=o((e+i)/2),u=r((e+i)/2),d=o((e-i)/2),f=r((e-i)/2),m=o((i-e)/2),h=r((i-e)/2);switch(a){case"XYX":n.set(s*u,l*d,l*f,s*c);break;case"YZY":n.set(l*f,s*u,l*d,s*c);break;case"ZXZ":n.set(l*d,l*f,s*u,s*c);break;case"XZX":n.set(s*u,l*h,l*m,s*c);break;case"YXY":n.set(l*m,s*u,l*h,s*c);break;case"ZYZ":n.set(l*h,l*m,s*u,s*c);break;default:ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function hf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jh(n,e){if(e.constructor===Float32Array)return n;let t=hf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function $h(n,e){if(e.constructor===Float32Array)return n;let t=hf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ta={DEG2RAD:hs,RAD2DEG:Mr,generateUUID:Lo,clamp:xt,euclideanModulo:ff,mapLinear:M1,inverseLerp:w1,lerp:ps,damp:A1,pingpong:T1,smoothstep:E1,smootherstep:C1,randInt:R1,randFloat:P1,randFloatSpread:I1,seededRandom:L1,degToRad:D1,radToDeg:N1,isPowerOfTwo:U1,ceilPowerOfTwo:F1,floorPowerOfTwo:df,setQuaternionFromProperEuler:z1,normalize:$h,denormalize:Jh},Xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*a+e.x,this.y=o*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,o,r,s){let l=i[a+0],c=i[a+1],u=i[a+2],d=i[a+3],f=o[r+0],m=o[r+1],h=o[r+2],v=o[r+3];if(d!==v||l!==f||c!==m||u!==h){let p=l*f+c*m+u*h+d*v;p<0&&(f=-f,m=-m,h=-h,v=-v,p=-p);let g=1-s;if(p<.9995){let x=Math.acos(p),_=Math.sin(x);g=Math.sin(g*x)/_,s=Math.sin(s*x)/_,l=l*g+f*s,c=c*g+m*s,u=u*g+h*s,d=d*g+v*s}else{l=l*g+f*s,c=c*g+m*s,u=u*g+h*s,d=d*g+v*s;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,a,o,r){let s=i[a],l=i[a+1],c=i[a+2],u=i[a+3],d=o[r],f=o[r+1],m=o[r+2],h=o[r+3];return e[t]=s*h+u*d+l*m-c*f,e[t+1]=l*h+u*f+c*d-s*m,e[t+2]=c*h+u*m+s*f-l*d,e[t+3]=u*h-s*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,o=e._z,r=e._order,s=Math.cos,l=Math.sin,c=s(i/2),u=s(a/2),d=s(o/2),f=l(i/2),m=l(a/2),h=l(o/2);switch(r){case"XYZ":this._x=f*u*d+c*m*h,this._y=c*m*d-f*u*h,this._z=c*u*h+f*m*d,this._w=c*u*d-f*m*h;break;case"YXZ":this._x=f*u*d+c*m*h,this._y=c*m*d-f*u*h,this._z=c*u*h-f*m*d,this._w=c*u*d+f*m*h;break;case"ZXY":this._x=f*u*d-c*m*h,this._y=c*m*d+f*u*h,this._z=c*u*h+f*m*d,this._w=c*u*d-f*m*h;break;case"ZYX":this._x=f*u*d-c*m*h,this._y=c*m*d+f*u*h,this._z=c*u*h-f*m*d,this._w=c*u*d+f*m*h;break;case"YZX":this._x=f*u*d+c*m*h,this._y=c*m*d+f*u*h,this._z=c*u*h-f*m*d,this._w=c*u*d-f*m*h;break;case"XZY":this._x=f*u*d-c*m*h,this._y=c*m*d-f*u*h,this._z=c*u*h+f*m*d,this._w=c*u*d+f*m*h;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],o=t[8],r=t[1],s=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+s+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(o-c)*m,this._z=(r-a)*m}else if(i>s&&i>d){let m=2*Math.sqrt(1+i-s-d);this._w=(u-l)/m,this._x=.25*m,this._y=(a+r)/m,this._z=(o+c)/m}else if(s>d){let m=2*Math.sqrt(1+s-i-d);this._w=(o-c)/m,this._x=(a+r)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-i-s);this._w=(r-a)/m,this._x=(o+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,o=e._z,r=e._w,s=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*s+a*c-o*l,this._y=a*u+r*l+o*s-i*c,this._z=o*u+r*c+i*l-a*s,this._w=r*u-i*s-a*l-o*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,o=e._z,r=e._w,s=this.dot(e);s<0&&(i=-i,a=-a,o=-o,r=-r,s=-s);let l=1-t;if(s<.9995){let c=Math.acos(s),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*a,this.y=o[1]*t+o[4]*i+o[7]*a,this.z=o[2]*t+o[5]*i+o[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*a+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*a+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*a+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*a+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,o=e.x,r=e.y,s=e.z,l=e.w,c=2*(r*a-s*i),u=2*(s*t-o*a),d=2*(o*i-r*t);return this.x=t+l*c+r*d-s*u,this.y=i+l*u+s*c-o*d,this.z=a+l*d+o*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*a,this.y=o[1]*t+o[5]*i+o[9]*a,this.z=o[2]*t+o[6]*i+o[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,o=e.z,r=t.x,s=t.y,l=t.z;return this.x=a*l-o*s,this.y=o*r-i*l,this.z=i*s-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return su.copy(this).projectOnVector(e),this.sub(su)}reflect(e){return this.sub(su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new W,Id=new an,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,a,o,r,s,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,o,r,s,l,c)}set(e,t,i,a,o,r,s,l,c){let u=this.elements;return u[0]=e,u[1]=a,u[2]=s,u[3]=t,u[4]=o,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,o=this.elements,r=i[0],s=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],m=i[5],h=i[8],v=a[0],p=a[3],g=a[6],x=a[1],_=a[4],y=a[7],M=a[2],S=a[5],b=a[8];return o[0]=r*v+s*x+l*M,o[3]=r*p+s*_+l*S,o[6]=r*g+s*y+l*b,o[1]=c*v+u*x+d*M,o[4]=c*p+u*_+d*S,o[7]=c*g+u*y+d*b,o[2]=f*v+m*x+h*M,o[5]=f*p+m*_+h*S,o[8]=f*g+m*y+h*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*s*c-i*o*u+i*s*l+a*o*c-a*r*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=u*r-s*c,f=s*l-u*o,m=c*o-r*l,h=t*d+i*f+a*m;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/h;return e[0]=d*v,e[1]=(a*c-u*i)*v,e[2]=(s*i-a*r)*v,e[3]=f*v,e[4]=(u*t-a*l)*v,e[5]=(a*o-s*t)*v,e[6]=m*v,e[7]=(i*l-c*t)*v,e[8]=(r*t-i*o)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,o,r,s){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*s)+r+e,-a*c,a*l,-a*(-c*r+l*s)+s+t,0,0,1),this}scale(e,t){return Mo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lu.makeScale(e,t)),this}rotate(e){return Mo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lu.makeRotation(-e)),this}translate(e,t){return Mo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lu=new vt,Ld=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O1(){let n={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(a,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Wt&&(a.r=xa(a.r),a.g=xa(a.g),a.b=xa(a.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[o].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Wt&&(a.r=br(a.r),a.g=br(a.g),a.b=br(a.b))),a},workingToColorSpace:function(a,o){return this.convert(a,this.workingColorSpace,o)},colorSpaceToWorking:function(a,o){return this.convert(a,o,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ki?gs:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,o=this.workingColorSpace){return a.fromArray(this.spaces[o].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,o,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_a]:{primaries:e,whitePoint:i,transfer:gs,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:Wt,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var It=O1();function xa(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ir,ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=vs("canvas")),ir.width=e.width,ir.height=e.height;let a=ir.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),o=a.data;for(let r=0;r<o.length;r++)o[r]=xa(o[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xa(t[i]/255)*255):t[i]=xa(t[i]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},B1=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=Lo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let o;if(Array.isArray(a)){o=[];for(let r=0,s=a.length;r<s;r++)a[r].isDataTexture?o.push(cu(a[r].image)):o.push(cu(a[r]))}else o=cu(a);i.url=o}return t||(e.images[this.uuid]=i),i}};function cu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ic.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var k1=0,uu=new W,gn=class n extends $i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,a=Ji,o=jt,r=qt,s=Dn,l=pn,c=n.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Lo(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uu).x}get height(){return this.source.getSize(uu).y}get depth(){return this.source.getSize(uu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Qu;gn.DEFAULT_ANISOTROPY=1;var st=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,o,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],h=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(h-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(h+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(m+1)/2,M=(g+1)/2,S=(u+f)/4,b=(d+v)/4,E=(h+p)/4;return _>y&&_>M?_<.01?(i=0,a=.707106781,o=.707106781):(i=Math.sqrt(_),a=S/i,o=b/i):y>M?y<.01?(i=.707106781,a=0,o=.707106781):(a=Math.sqrt(y),i=S/a,o=E/a):M<.01?(i=.707106781,a=.707106781,o=0):(o=Math.sqrt(M),i=b/o,a=E/o),this.set(i,a,o,t),this}let x=Math.sqrt((p-h)*(p-h)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-h)/x,this.y=(d-v)/x,this.z=(f-u)/x,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ac=class extends $i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=new gn({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,o=this.textures.length;a<o;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends ac{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xs=class extends gn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oc=class extends gn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,a,o,r,s,l,c,u,d,f,m,h,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,o,r,s,l,c,u,d,f,m,h,v,p)}set(e,t,i,a,o,r,s,l,c,u,d,f,m,h,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=a,g[1]=o,g[5]=r,g[9]=s,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=m,g[7]=h,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/ar.setFromMatrixColumn(e,0).length(),o=1/ar.setFromMatrixColumn(e,1).length(),r=1/ar.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,o=e.z,r=Math.cos(i),s=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let f=r*u,m=r*d,h=s*u,v=s*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+h*c,t[5]=f-v*c,t[9]=-s*l,t[2]=v-f*c,t[6]=h+m*c,t[10]=r*l}else if(e.order==="YXZ"){let f=l*u,m=l*d,h=c*u,v=c*d;t[0]=f+v*s,t[4]=h*s-m,t[8]=r*c,t[1]=r*d,t[5]=r*u,t[9]=-s,t[2]=m*s-h,t[6]=v+f*s,t[10]=r*l}else if(e.order==="ZXY"){let f=l*u,m=l*d,h=c*u,v=c*d;t[0]=f-v*s,t[4]=-r*d,t[8]=h+m*s,t[1]=m+h*s,t[5]=r*u,t[9]=v-f*s,t[2]=-r*c,t[6]=s,t[10]=r*l}else if(e.order==="ZYX"){let f=r*u,m=r*d,h=s*u,v=s*d;t[0]=l*u,t[4]=h*c-m,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=m*c-h,t[2]=-c,t[6]=s*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,m=r*c,h=s*l,v=s*c;t[0]=l*u,t[4]=v-f*d,t[8]=h*d+m,t[1]=d,t[5]=r*u,t[9]=-s*u,t[2]=-c*u,t[6]=m*d+h,t[10]=f-v*d}else if(e.order==="XZY"){let f=r*l,m=r*c,h=s*l,v=s*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=r*u,t[9]=m*d-h,t[2]=h*d-m,t[6]=s*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(V1,e,G1)}lookAt(e,t,i){let a=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Ba.crossVectors(i,si),Ba.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Ba.crossVectors(i,si)),Ba.normalize(),bl.crossVectors(si,Ba),a[0]=Ba.x,a[4]=bl.x,a[8]=si.x,a[1]=Ba.y,a[5]=bl.y,a[9]=si.y,a[2]=Ba.z,a[6]=bl.z,a[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,o=this.elements,r=i[0],s=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],m=i[13],h=i[2],v=i[6],p=i[10],g=i[14],x=i[3],_=i[7],y=i[11],M=i[15],S=a[0],b=a[4],E=a[8],z=a[12],R=a[1],D=a[5],L=a[9],w=a[13],T=a[2],A=a[6],C=a[10],U=a[14],H=a[3],P=a[7],F=a[11],V=a[15];return o[0]=r*S+s*R+l*T+c*H,o[4]=r*b+s*D+l*A+c*P,o[8]=r*E+s*L+l*C+c*F,o[12]=r*z+s*w+l*U+c*V,o[1]=u*S+d*R+f*T+m*H,o[5]=u*b+d*D+f*A+m*P,o[9]=u*E+d*L+f*C+m*F,o[13]=u*z+d*w+f*U+m*V,o[2]=h*S+v*R+p*T+g*H,o[6]=h*b+v*D+p*A+g*P,o[10]=h*E+v*L+p*C+g*F,o[14]=h*z+v*w+p*U+g*V,o[3]=x*S+_*R+y*T+M*H,o[7]=x*b+_*D+y*A+M*P,o[11]=x*E+_*L+y*C+M*F,o[15]=x*z+_*w+y*U+M*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],o=e[12],r=e[1],s=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],h=e[3],v=e[7],p=e[11],g=e[15],x=l*m-c*f,_=s*m-c*d,y=s*f-l*d,M=r*m-c*u,S=r*f-l*u,b=r*d-s*u;return t*(v*x-p*_+g*y)-i*(h*x-p*M+g*S)+a*(h*_-v*M+g*b)-o*(h*y-v*S+p*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],o=e[1],r=e[5],s=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-s*c)-i*(o*u-s*l)+a*(o*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],h=e[12],v=e[13],p=e[14],g=e[15],x=t*s-i*r,_=t*l-a*r,y=t*c-o*r,M=i*l-a*s,S=i*c-o*s,b=a*c-o*l,E=u*v-d*h,z=u*p-f*h,R=u*g-m*h,D=d*p-f*v,L=d*g-m*v,w=f*g-m*p,T=x*w-_*L+y*D+M*R-S*z+b*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=(s*w-l*L+c*D)*A,e[1]=(a*L-i*w-o*D)*A,e[2]=(v*b-p*S+g*M)*A,e[3]=(f*S-d*b-m*M)*A,e[4]=(l*R-r*w-c*z)*A,e[5]=(t*w-a*R+o*z)*A,e[6]=(p*y-h*b-g*_)*A,e[7]=(u*b-f*y+m*_)*A,e[8]=(r*L-s*R+c*E)*A,e[9]=(i*R-t*L-o*E)*A,e[10]=(h*S-v*y+g*x)*A,e[11]=(d*y-u*S-m*x)*A,e[12]=(s*z-r*D-l*E)*A,e[13]=(t*D-i*z+a*E)*A,e[14]=(v*_-h*M-p*x)*A,e[15]=(u*M-d*_+f*x)*A,this}scale(e){let t=this.elements,i=e.x,a=e.y,o=e.z;return t[0]*=i,t[4]*=a,t[8]*=o,t[1]*=i,t[5]*=a,t[9]*=o,t[2]*=i,t[6]*=a,t[10]*=o,t[3]*=i,t[7]*=a,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),o=1-i,r=e.x,s=e.y,l=e.z,c=o*r,u=o*s;return this.set(c*r+i,c*s-a*l,c*l+a*s,0,c*s+a*l,u*s+i,u*l-a*r,0,c*l-a*s,u*l+a*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,o,r){return this.set(1,i,o,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,o=t._x,r=t._y,s=t._z,l=t._w,c=o+o,u=r+r,d=s+s,f=o*c,m=o*u,h=o*d,v=r*u,p=r*d,g=s*d,x=l*c,_=l*u,y=l*d,M=i.x,S=i.y,b=i.z;return a[0]=(1-(v+g))*M,a[1]=(m+y)*M,a[2]=(h-_)*M,a[3]=0,a[4]=(m-y)*S,a[5]=(1-(f+g))*S,a[6]=(p+x)*S,a[7]=0,a[8]=(h+_)*b,a[9]=(p-x)*b,a[10]=(1-(f+v))*b,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let r=ar.set(a[0],a[1],a[2]).length(),s=ar.set(a[4],a[5],a[6]).length(),l=ar.set(a[8],a[9],a[10]).length();o<0&&(r=-r),Li.copy(this);let c=1/r,u=1/s,d=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,t.setFromRotationMatrix(Li),i.x=r,i.y=s,i.z=l,this}makePerspective(e,t,i,a,o,r,s=_i,l=!1){let c=this.elements,u=2*o/(t-e),d=2*o/(i-a),f=(t+e)/(t-e),m=(i+a)/(i-a),h,v;if(l)h=o/(r-o),v=r*o/(r-o);else if(s===_i)h=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(s===yr)h=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,o,r,s=_i,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-a),f=-(t+e)/(t-e),m=-(i+a)/(i-a),h,v;if(l)h=1/(r-o),v=r/(r-o);else if(s===_i)h=-2/(r-o),v=-(r+o)/(r-o);else if(s===yr)h=-1/(r-o),v=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=h,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ar=new W,Li=new rt,V1=new W(0,0,0),G1=new W(1,1,1),Ba=new W,bl=new W,si=new W,Nd=new rt,Ud=new an,yi=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,o=a[0],r=a[4],s=a[8],l=a[1],c=a[5],u=a[9],d=a[2],f=a[6],m=a[10];switch(t){case"XYZ":this._y=Math.asin(xt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(s,m));break;case"XZY":this._z=Math.asin(-xt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-u,m),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H1=0,Fd=new W,or=new an,da=new rt,_l=new W,os=new W,W1=new W,q1=new an,zd=new W(1,0,0),Od=new W(0,1,0),Bd=new W(0,0,1),kd={type:"added"},j1={type:"removed"},rr={type:"childadded",child:null},fu={type:"childremoved",child:null},Ln=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new yi,i=new an,a=new W(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new rt},normalMatrix:{value:new vt}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Fd.copy(e).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(da.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_l.copy(e):_l.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?da.lookAt(os,_l,this.up):da.lookAt(_l,os,this.up),this.quaternion.setFromRotationMatrix(da),a&&(da.extractRotation(a.matrixWorld),or.setFromRotationMatrix(da),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),rr.child=e,this.dispatchEvent(rr),rr.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j1),fu.child=e,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),da.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),da.multiply(e.parent.matrixWorld)),e.applyMatrix4(da),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let o=0,r=a.length;o<r;o++)a[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,W1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,q1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,a=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*a,o[13]+=i-o[1]*t-o[5]*i-o[9]*a,o[14]+=a-o[2]*t-o[6]*i-o[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(s=>({...s})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function o(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=o(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(o(e.materials,this.material[l]));a.material=s}else a.material=o(e.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];a.animations.push(o(e.animations,l))}}if(t){let s=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),d=r(e.shapes),f=r(e.skeletons),m=r(e.animations),h=r(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),h.length>0&&(i.nodes=h)}return i.object=a,i;function r(s){let l=[];for(let c in s){let u=s[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new W(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},X1={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,o=null,r=null,s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,h=.005;c.inputState.pinching&&f>m+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&o!==null&&(a=o),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(X1)))}return s!==null&&(s.visible=a!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ka={h:0,s:0,l:0},yl={h:0,s:0,l:0};function du(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=It.workingColorSpace){return this.r=e,this.g=t,this.b=i,It.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=It.workingColorSpace){if(e=ff(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=du(r,o,e+1/3),this.g=du(r,o,e),this.b=du(r,o,e-1/3)}return It.colorSpaceToWorking(this,a),this}setStyle(e,t=nn){function i(o){o!==void 0&&parseFloat(o)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=a[1],s=a[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=a[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let i=Kh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return It.workingToColorSpace(Wn.copy(this),e),Math.round(xt(Wn.r*255,0,255))*65536+Math.round(xt(Wn.g*255,0,255))*256+Math.round(xt(Wn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Wn.copy(this),t);let i=Wn.r,a=Wn.g,o=Wn.b,r=Math.max(i,a,o),s=Math.min(i,a,o),l,c,u=(s+r)/2;if(s===r)l=0,c=0;else{let d=r-s;switch(c=u<=.5?d/(r+s):d/(2-r-s),r){case i:l=(a-o)/d+(a<o?6:0);break;case a:l=(o-i)/d+2;break;case o:l=(i-a)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=nn){It.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,i=Wn.g,a=Wn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(ka),this.setHSL(ka.h+e,ka.s+t,ka.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ka),e.getHSL(yl);let i=ps(ka.h,yl.h,t),a=ps(ka.s,yl.s,t),o=ps(ka.l,yl.l,t);return this.setHSL(i,a,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*a,this.g=o[1]*t+o[4]*i+o[7]*a,this.b=o[2]*t+o[5]*i+o[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Oe;Oe.NAMES=Kh;var bs=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sn=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new W,ha=new W,hu=new W,pa=new W,sr=new W,lr=new W,Vd=new W,pu=new W,mu=new W,gu=new W,vu=new st,xu=new st,bu=new st,Wa=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Di.subVectors(e,t),a.cross(Di);let o=a.lengthSq();return o>0?a.multiplyScalar(1/Math.sqrt(o)):a.set(0,0,0)}static getBarycoord(e,t,i,a,o){Di.subVectors(a,t),ha.subVectors(i,t),hu.subVectors(e,t);let r=Di.dot(Di),s=Di.dot(ha),l=Di.dot(hu),c=ha.dot(ha),u=ha.dot(hu),d=r*c-s*s;if(d===0)return o.set(0,0,0),null;let f=1/d,m=(c*l-s*u)*f,h=(r*u-s*l)*f;return o.set(1-m-h,h,m)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,pa)===null?!1:pa.x>=0&&pa.y>=0&&pa.x+pa.y<=1}static getInterpolation(e,t,i,a,o,r,s,l){return this.getBarycoord(e,t,i,a,pa)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,pa.x),l.addScaledVector(r,pa.y),l.addScaledVector(s,pa.z),l)}static getInterpolatedAttribute(e,t,i,a,o,r){return vu.setScalar(0),xu.setScalar(0),bu.setScalar(0),vu.fromBufferAttribute(e,t),xu.fromBufferAttribute(e,i),bu.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(vu,o.x),r.addScaledVector(xu,o.y),r.addScaledVector(bu,o.z),r}static isFrontFacing(e,t,i,a){return Di.subVectors(i,t),ha.subVectors(e,t),Di.cross(ha).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),ha.subVectors(this.a,this.b),Di.cross(ha).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,o=this.c,r,s;sr.subVectors(a,i),lr.subVectors(o,i),pu.subVectors(e,i);let l=sr.dot(pu),c=lr.dot(pu);if(l<=0&&c<=0)return t.copy(i);mu.subVectors(e,a);let u=sr.dot(mu),d=lr.dot(mu);if(u>=0&&d<=u)return t.copy(a);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(i).addScaledVector(sr,r);gu.subVectors(e,o);let m=sr.dot(gu),h=lr.dot(gu);if(h>=0&&m<=h)return t.copy(o);let v=m*c-l*h;if(v<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(lr,s);let p=u*h-m*d;if(p<=0&&d-u>=0&&m-h>=0)return Vd.subVectors(o,a),s=(d-u)/(d-u+(m-h)),t.copy(a).addScaledVector(Vd,s);let g=1/(p+v+f);return r=v*g,s=f*g,t.copy(i).addScaledVector(sr,r).addScaledVector(lr,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,s=o.count;r<s;r++)e.isMesh===!0?e.getVertexPosition(r,Ni):Ni.fromBufferAttribute(o,r),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sl.copy(i.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}let a=e.children;for(let o=0,r=a.length;o<r;o++)this.expandByObject(a[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),Ml.subVectors(this.max,rs),cr.subVectors(e.a,rs),ur.subVectors(e.b,rs),fr.subVectors(e.c,rs),Va.subVectors(ur,cr),Ga.subVectors(fr,ur),bo.subVectors(cr,fr);let t=[0,-Va.z,Va.y,0,-Ga.z,Ga.y,0,-bo.z,bo.y,Va.z,0,-Va.x,Ga.z,0,-Ga.x,bo.z,0,-bo.x,-Va.y,Va.x,0,-Ga.y,Ga.x,0,-bo.y,bo.x,0];return!_u(t,cr,ur,fr,Ml)||(t=[1,0,0,0,1,0,0,0,1],!_u(t,cr,ur,fr,Ml))?!1:(wl.crossVectors(Va,Ga),t=[wl.x,wl.y,wl.z],_u(t,cr,ur,fr,Ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new W,new W,new W,new W,new W,new W,new W,new W],Ni=new W,Sl=new Fi,cr=new W,ur=new W,fr=new W,Va=new W,Ga=new W,bo=new W,rs=new W,Ml=new W,wl=new W,_o=new W;function _u(n,e,t,i,a){for(let o=0,r=n.length-3;o<=r;o+=3){_o.fromArray(n,o);let s=a.x*Math.abs(_o.x)+a.y*Math.abs(_o.y)+a.z*Math.abs(_o.z),l=e.dot(_o),c=t.dot(_o),u=i.dot(_o);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>s)return!1}return!0}var va=Y1();function Y1(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,a[l]=24,a[l|256]=24):(i[l]=31744,i[l|256]=64512,a[l]=13,a[l|256]=13)}let o=new Uint32Array(2048),r=new Uint32Array(64),s=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,o[l]=c|u}for(let l=1024;l<2048;++l)o[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(s[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:a,mantissaTable:o,exponentTable:r,offsetTable:s}}function Z1(n){Math.abs(n)>65504&&ht("DataUtils.toHalfFloat(): Value out of range."),n=xt(n,-65504,65504),va.floatView[0]=n;let e=va.uint32View[0],t=e>>23&511;return va.baseTable[t]+((e&8388607)>>va.shiftTable[t])}function J1(n){let e=n>>10;return va.uint32View[0]=va.mantissaTable[va.offsetTable[e]+(n&1023)]+va.exponentTable[e],va.floatView[0]}var _s=class{static toHalfFloat(e){return Z1(e)}static fromHalfFloat(e){return J1(e)}},wn=new W,Al=new Xe,$1=0,He=class extends $i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qh,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?hf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,o=this.itemSize;a<o;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Al.fromBufferAttribute(this,t),Al.applyMatrix3(e),this.setXY(t,Al.x,Al.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.array)}};var ys=class extends He{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ss=class extends He{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Dt=class extends He{constructor(e,t,i){super(new Float32Array(e),t,i)}},K1=new Fi,ss=new W,yu=new W,Qn=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):K1.setFromPoints(e).getCenter(i);let a=0;for(let o=0,r=e.length;o<r;o++)a=Math.max(a,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(ss,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(yu)),this.expandByPoint(ss.copy(e.center).sub(yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Q1=0,bi=new rt,Su=new Ln,dr=new W,li=new Fi,ls=new Fi,In=new W,St=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=Lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(y1(e)?Ss:ys)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new vt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return Su.lookAt(e),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,o=e.length;a<o;a++){let r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Dt(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let o=e[a];t.setXYZ(a,o.x,o.y,o.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let o=t[i];li.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let s=t[o];ls.setFromBufferAttribute(s),this.morphTargetsRelative?(In.addVectors(li.min,ls.min),li.expandByPoint(In),In.addVectors(li.max,ls.max),li.expandByPoint(In)):(li.expandByPoint(ls.min),li.expandByPoint(ls.max))}li.getCenter(i);let a=0;for(let o=0,r=e.count;o<r;o++)In.fromBufferAttribute(e,o),a=Math.max(a,i.distanceToSquared(In));if(t)for(let o=0,r=t.length;o<r;o++){let s=t[o],l=this.morphTargetsRelative;for(let c=0,u=s.count;c<u;c++)In.fromBufferAttribute(s,c),l&&(dr.fromBufferAttribute(e,c),In.add(dr)),a=Math.max(a,i.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,o=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new He(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let s=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)s[z]=new W,l[z]=new W;let u=new W,d=new W,f=new W,m=new Xe,h=new Xe,v=new Xe,p=new W,g=new W;function x(z,R,D){c[z]=c[R]=c[D]=1,u.fromBufferAttribute(i,z),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,D),m.fromBufferAttribute(o,z),h.fromBufferAttribute(o,R),v.fromBufferAttribute(o,D),d.sub(u),f.sub(u),h.sub(m),v.sub(m);let L=1/(h.x*v.y-v.x*h.y);isFinite(L)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(f,-h.y).multiplyScalar(L),g.copy(f).multiplyScalar(h.x).addScaledVector(d,-v.x).multiplyScalar(L),s[z].add(p),s[R].add(p),s[D].add(p),l[z].add(g),l[R].add(g),l[D].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let z=0,R=_.length;z<R;++z){let D=_[z],L=D.start,w=D.count;for(let T=L,A=L+w;T<A;T+=3)x(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let y=new W,M=new W,S=new W,b=new W;function E(z){S.fromBufferAttribute(a,z),b.copy(S);let R=s[z];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),M.crossVectors(b,R);let L=M.dot(l[z])<0?-1:1;r.setXYZW(z,y.x,y.y,y.z,L)}for(let z=0,R=i.count;z<R;++z)c[z]&&E(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new He(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let a=new W,o=new W,r=new W,s=new W,l=new W,c=new W,u=new W,d=new W;if(e)for(let f=0,m=e.count;f<m;f+=3){let h=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);a.fromBufferAttribute(t,h),o.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),u.subVectors(r,o),d.subVectors(a,o),u.cross(d),s.fromBufferAttribute(i,h),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),s.add(u),l.add(u),c.add(u),i.setXYZ(h,s.x,s.y,s.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)a.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,o),d.subVectors(a,o),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(s,l){let c=s.array,u=s.itemSize,d=s.normalized,f=new c.constructor(l.length*u),m=0,h=0;for(let v=0,p=l.length;v<p;v++){s.isInterleavedBufferAttribute?m=l[v]*s.data.stride+s.offset:m=l[v]*u;for(let g=0;g<u;g++)f[h++]=c[m++]}return new He(f,u,d)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let s in a){let l=a[s],c=e(l,i);t.setAttribute(s,c)}let o=this.morphAttributes;for(let s in o){let l=[],c=o[s];for(let u=0,d=c.length;u<d;u++){let f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let s=0,l=r.length;s<l;s++){let c=r[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(a[l]=u,o=!0)}o&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(t))}let o=e.morphAttributes;for(let c in o){let u=[],d=o[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mu=new W,eg=new W,tg=new vt,Ui=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=Mu.subVectors(i,t).cross(eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(Mu),o=this.normal.dot(a);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||tg.getNormalMatrix(e),a=this.coplanarPoint(Mu).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ng=0,ci=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Lo(),this.name="",this.type="Material",this.blending=Nr,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qu,this.blendDst=Ta,this.blendEquation=Ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xl,this.stencilZFail=Xl,this.stencilZPass=Xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(o){let r=[];for(let s in o){let l=o[s];delete l.metadata,r.push(l)}return r}if(t){let o=a(e.textures),r=a(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let o=0;o!==a;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ga=new W,wu=new W,Tl=new W,El=new W,Si=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ga.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,t),ga.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){wu.copy(e).add(t).multiplyScalar(.5),Tl.copy(t).sub(e).normalize(),El.copy(this.origin).sub(wu);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Tl),s=El.dot(this.direction),l=-El.dot(Tl),c=El.lengthSq(),u=Math.abs(1-r*r),d,f,m,h;if(u>0)if(d=r*l-s,f=r*s-l,h=o*u,d>=0)if(f>=-h)if(f<=h){let v=1/u;d*=v,f*=v,m=d*(d+r*f+2*s)+f*(r*d+f+2*l)+c}else f=o,d=Math.max(0,-(r*f+s)),m=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(r*f+s)),m=-d*d+f*(f+2*l)+c;else f<=-h?(d=Math.max(0,-(-r*o+s)),f=d>0?-o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+c):f<=h?(d=0,f=Math.min(Math.max(-o,-l),o),m=f*(f+2*l)+c):(d=Math.max(0,-(r*o+s)),f=d>0?o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+c);else f=r>0?-o:o,d=Math.max(0,-(r*f+s)),m=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(wu).addScaledVector(Tl,f),m}intersectSphere(e,t){if(e.radius<0)return null;ga.subVectors(e.center,this.origin);let i=ga.dot(this.direction),a=ga.dot(ga)-i*i,o=e.radius*e.radius;if(a>o)return null;let r=Math.sqrt(o-a),s=i-r,l=i+r;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,o,r,s,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,a=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,a=(e.min.x-f.x)*c),u>=0?(o=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),i>r||o>a||((o>i||isNaN(i))&&(i=o),(r<a||isNaN(a))&&(a=r),d>=0?(s=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(s=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||s>a)||((s>i||i!==i)&&(i=s),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,t,i,a,o){let r=this.origin,s=this.direction,l=s.x,c=s.y,u=s.z,d=e.x-r.x,f=e.y-r.y,m=e.z-r.z,h=t.x-r.x,v=t.y-r.y,p=t.z-r.z,g=i.x-r.x,x=i.y-r.y,_=i.z-r.z,y=Math.abs(l),M=Math.abs(c),S=Math.abs(u),b,E,z,R,D,L,w,T,A,C,U,H;if(y>=M&&y>=S?(z=l,L=d,A=h,H=g,l>=0?(b=c,E=u,R=f,D=m,w=v,T=p,C=x,U=_):(b=u,E=c,R=m,D=f,w=p,T=v,C=_,U=x)):M>=S?(z=c,L=f,A=v,H=x,c>=0?(b=u,E=l,R=m,D=d,w=p,T=h,C=_,U=g):(b=l,E=u,R=d,D=m,w=h,T=p,C=g,U=_)):(z=u,L=m,A=p,H=_,u>=0?(b=l,E=c,R=d,D=f,w=h,T=v,C=g,U=x):(b=c,E=l,R=f,D=d,w=v,T=h,C=x,U=g)),z===0)return null;let P=b/z,F=E/z,V=1/z,j=R-P*L,Y=D-F*L,q=w-P*A,ee=T-F*A,te=C-P*H,be=U-F*H,de=te*ee-be*q,K=j*be-Y*te,ce=q*Y-ee*j;if(a){if(de<0||K<0||ce<0)return null}else if((de<0||K<0||ce<0)&&(de>0||K>0||ce>0))return null;let Me=de+K+ce;if(Me===0)return null;let Ae=V*(de*L+K*A+ce*H);return(Me>0?Ae<0:Ae>0)?null:this.at(Ae/Me,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Er=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gd=new rt,yo=new Si,Cl=new Qn,Hd=new W,Rl=new W,Pl=new W,Il=new W,Au=new W,Ll=new W,Wd=new W,Dl=new W,et=class extends Ln{constructor(e=new St,t=new Er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=a.length;o<r;o++){let s=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let s=this.morphTargetInfluences;if(o&&s){Ll.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let u=s[l],d=o[l];u!==0&&(Au.fromBufferAttribute(d,e),r?Ll.addScaledVector(Au,u):Ll.addScaledVector(Au.sub(t),u))}t.add(Ll)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,o=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(o),yo.copy(e.ray).recast(e.near),!(Cl.containsPoint(yo.origin)===!1&&(yo.intersectSphere(Cl,Hd)===null||yo.origin.distanceToSquared(Hd)>(e.far-e.near)**2))&&(Gd.copy(o).invert(),yo.copy(e.ray).applyMatrix4(Gd),!(i.boundingBox!==null&&yo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,yo)))}_computeIntersections(e,t,i){let a,o=this.geometry,r=this.material,s=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,m=o.drawRange;if(s!==null)if(Array.isArray(r))for(let h=0,v=f.length;h<v;h++){let p=f[h],g=r[p.materialIndex],x=Math.max(p.start,m.start),_=Math.min(s.count,Math.min(p.start+p.count,m.start+m.count));for(let y=x,M=_;y<M;y+=3){let S=s.getX(y),b=s.getX(y+1),E=s.getX(y+2);a=Nl(this,g,e,i,c,u,d,S,b,E),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{let h=Math.max(0,m.start),v=Math.min(s.count,m.start+m.count);for(let p=h,g=v;p<g;p+=3){let x=s.getX(p),_=s.getX(p+1),y=s.getX(p+2);a=Nl(this,r,e,i,c,u,d,x,_,y),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let h=0,v=f.length;h<v;h++){let p=f[h],g=r[p.materialIndex],x=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=x,M=_;y<M;y+=3){let S=y,b=y+1,E=y+2;a=Nl(this,g,e,i,c,u,d,S,b,E),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{let h=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=h,g=v;p<g;p+=3){let x=p,_=p+1,y=p+2;a=Nl(this,r,e,i,c,u,d,x,_,y),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}}};function ig(n,e,t,i,a,o,r,s){let l;if(e.side===en?l=i.intersectTriangle(r,o,a,!0,s):l=i.intersectTriangle(a,o,r,e.side===ti,s),l===null)return null;Dl.copy(s),Dl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Dl);return c<t.near||c>t.far?null:{distance:c,point:Dl.clone(),object:n}}function Nl(n,e,t,i,a,o,r,s,l,c){n.getVertexPosition(s,Rl),n.getVertexPosition(l,Pl),n.getVertexPosition(c,Il);let u=ig(n,e,t,i,Rl,Pl,Il,Wd);if(u){let d=new W;Wa.getBarycoord(Wd,Rl,Pl,Il,d),a&&(u.uv=Wa.getInterpolatedAttribute(a,s,l,c,d,new Xe)),o&&(u.uv1=Wa.getInterpolatedAttribute(o,s,l,c,d,new Xe)),r&&(u.normal=Wa.getInterpolatedAttribute(r,s,l,c,d,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:s,b:l,c,normal:new W,materialIndex:0};Wa.getNormal(Rl,Pl,Il,f.normal),u.face=f,u.barycoord=d}return u}var cs=new st,qd=new st,jd=new st,ag=new st,Xd=new rt,Ul=new W,Tu=new Qn,Yd=new rt,Eu=new Si,wo=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Iu,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ul),this.boundingBox.expandByPoint(Ul)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ul),this.boundingSphere.expandByPoint(Ul)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,a=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tu.copy(this.boundingSphere),Tu.applyMatrix4(a),e.ray.intersectsSphere(Tu)!==!1&&(Yd.copy(a).invert(),Eu.copy(e.ray).applyMatrix4(Yd),!(this.boundingBox!==null&&Eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Eu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let i=0,a=t.count;i<a;i++){e.fromBufferAttribute(t,i);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Uh?this.bindMatrixInverse.copy(this.bindMatrix).invert():ht("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,a=this.geometry;qd.fromBufferAttribute(a.attributes.skinIndex,e),jd.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(cs.copy(t),t.set(0,0,0,0)):(cs.set(t.x,t.y,t.z,1),t.set(0,0,0)),cs.applyMatrix4(this.bindMatrix);for(let o=0;o<4;o++){let r=jd.getComponent(o);if(r!==0){let s=qd.getComponent(o);Xd.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(ag.copy(cs).applyMatrix4(Xd),r)}}return t.isVector4&&(t.w=cs.w),t.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends Ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},An=class extends gn{constructor(e=null,t=1,i=1,a,o,r,s,l,c=mn,u=mn,d,f){super(null,r,s,l,c,u,a,o,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zd=new rt,og=new rt,Ms=class n{constructor(e=[],t=[]){this.uuid=Lo(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ht("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,a=this.bones.length;i<a;i++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new rt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,a=this.boneTexture;for(let o=0,r=e.length;o<r;o++){let s=e[o]?e[o].matrixWorld:og;Zd.multiplyMatrices(s,t[o]),Zd.toArray(i,o*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new An(t,e,e,Dn,hi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,a=e.bones.length;i<a;i++){let o=e.bones[i],r=t[o];r===void 0&&(ht("Skeleton: No bone found with UUID:",o),r=new Cr),this.bones.push(r),this.boneInverses.push(new rt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let a=0,o=t.length;a<o;a++){let r=t[a];e.bones.push(r.uuid);let s=i[a];e.boneInverses.push(s.toArray())}return e}},ya=class extends He{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new rt,Jd=new rt,Fl=[],$d=new Fi,rg=new rt,us=new et,fs=new Qn,Ao=class extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hr),$d.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union($d)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hr),fs.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(fs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,o=i.length+1,r=e*o+1;for(let s=0;s<i.length;s++)i[s]=a[r+s]}raycast(e,t){let i=this.matrixWorld,a=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(i),e.ray.intersectsSphere(fs)!==!1))for(let o=0;o<a;o++){this.getMatrixAt(o,hr),Jd.multiplyMatrices(i,hr),us.matrixWorld=Jd,us.raycast(e,Fl);for(let r=0,s=Fl.length;r<s;r++){let l=Fl[r];l.instanceId=o,l.object=this,t.push(l)}Fl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new An(new Float32Array(a*this.count),a,this.count,Ja,hi));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let s=this.geometry.morphTargetsRelative?1:1-r,l=a*e;return o[l]=s,o.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},So=new Qn,sg=new Xe(.5,.5),zl=new W,Ki=class{constructor(e=new Ui,t=new Ui,i=new Ui,a=new Ui,o=new Ui,r=new Ui){this.planes=[e,t,i,a,o,r]}set(e,t,i,a,o,r){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(a),s[4].copy(o),s[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){let a=this.planes,o=e.elements,r=o[0],s=o[1],l=o[2],c=o[3],u=o[4],d=o[5],f=o[6],m=o[7],h=o[8],v=o[9],p=o[10],g=o[11],x=o[12],_=o[13],y=o[14],M=o[15];if(a[0].setComponents(c-r,m-u,g-h,M-x).normalize(),a[1].setComponents(c+r,m+u,g+h,M+x).normalize(),a[2].setComponents(c+s,m+d,g+v,M+_).normalize(),a[3].setComponents(c-s,m-d,g-v,M-_).normalize(),i)a[4].setComponents(l,f,p,y).normalize(),a[5].setComponents(c-l,m-f,g-p,M-y).normalize();else if(a[4].setComponents(c-l,m-f,g-p,M-y).normalize(),t===_i)a[5].setComponents(c+l,m+f,g+p,M+y).normalize();else if(t===yr)a[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),So.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),So.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(So)}intersectsSprite(e){So.center.set(0,0,0);let t=sg.distanceTo(e.center);return So.radius=.7071067811865476+t,So.applyMatrix4(e.matrixWorld),this.intersectsSphere(So)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(zl.x=a.normal.x>0?e.max.x:e.min.x,zl.y=a.normal.y>0?e.max.y:e.min.y,zl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kd=new rt,rc=class n{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let o=t[a];Kd.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[a]===void 0&&(i[a]=new Ki),i[a].setFromProjectionMatrix(Kd,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new Ki),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new n().copy(this)}};var sc=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new W,cc=new W,Qd=new rt,ds=new Si,Ol=new Qn,Cu=new W,eh=new W,uc=class extends Ln{constructor(e=new St,t=new sc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let a=1,o=t.count;a<o;a++)lc.fromBufferAttribute(t,a-1),cc.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=lc.distanceTo(cc);e.setAttribute("lineDistance",new Dt(i,1))}else ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,o=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(a),Ol.radius+=o,e.ray.intersectsSphere(Ol)===!1)return;Qd.copy(a).invert(),ds.copy(e.ray).applyMatrix4(Qd);let s=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let m=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let v=m,p=h-1;v<p;v+=c){let g=u.getX(v),x=u.getX(v+1),_=Bl(this,e,ds,l,g,x,v);_&&t.push(_)}if(this.isLineLoop){let v=u.getX(h-1),p=u.getX(m),g=Bl(this,e,ds,l,v,p,h-1);g&&t.push(g)}}else{let m=Math.max(0,r.start),h=Math.min(f.count,r.start+r.count);for(let v=m,p=h-1;v<p;v+=c){let g=Bl(this,e,ds,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Bl(this,e,ds,l,h-1,m,h-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=a.length;o<r;o++){let s=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}};function Bl(n,e,t,i,a,o,r){let s=n.geometry.attributes.position;if(lc.fromBufferAttribute(s,a),cc.fromBufferAttribute(s,o),t.distanceSqToSegment(lc,cc,Cu,eh)>i)return;Cu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cu);if(!(c<e.near||c>e.far))return{distance:c,point:eh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var th=new W,nh=new W,ws=class extends uc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let a=0,o=t.count;a<o;a+=2)th.fromBufferAttribute(t,a),nh.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+th.distanceTo(nh);e.setAttribute("lineDistance",new Dt(i,1))}else ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fc=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ih=new rt,Fu=new Si,kl=new Qn,Vl=new W,Sa=class extends Ln{constructor(e=new St,t=new fc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(a),kl.radius+=o,e.ray.intersectsSphere(kl)===!1)return;ih.copy(a).invert(),Fu.copy(e.ray).applyMatrix4(ih);let s=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let h=f,v=m;h<v;h++){let p=c.getX(h);Vl.fromBufferAttribute(d,p),ah(Vl,p,l,a,e,t,this)}}else{let f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let h=f,v=m;h<v;h++)Vl.fromBufferAttribute(d,h),ah(Vl,h,l,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=a.length;o<r;o++){let s=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}};function ah(n,e,t,i,a,o,r){let s=Fu.distanceSqToPoint(n);if(s<t){let l=new W;Fu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;o.push({distance:c,distanceToRay:Math.sqrt(s),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var As=class extends gn{constructor(e=[],t=Po,i,a,o,r,s,l,c,u){super(e,t,i,a,o,r,s,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ui=class extends gn{constructor(e,t,i,a,o,r,s,l,c){super(e,t,i,a,o,r,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ma=class extends gn{constructor(e,t,i=Bi,a,o,r,s=mn,l=mn,c,u=ba,d=1){if(u!==ba&&u!==Ea)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,a,o,r,s,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ts=class extends Ma{constructor(e,t=Bi,i=Po,a,o,r=mn,s=mn,l,c=ba){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,a,o,r,s,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Es=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rr=class n extends St{constructor(e=1,t=1,i=1,a=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:o,depthSegments:r};let s=this;a=Math.floor(a),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=0,m=0;h("z","y","x",-1,-1,i,t,e,r,o,0),h("z","y","x",1,-1,i,t,-e,r,o,1),h("x","z","y",1,1,e,i,t,a,r,2),h("x","z","y",1,-1,e,i,-t,a,r,3),h("x","y","z",1,-1,e,t,i,a,o,4),h("x","y","z",-1,-1,e,t,-i,a,o,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(d,2));function h(v,p,g,x,_,y,M,S,b,E,z){let R=y/b,D=M/E,L=y/2,w=M/2,T=S/2,A=b+1,C=E+1,U=0,H=0,P=new W;for(let F=0;F<C;F++){let V=F*D-w;for(let j=0;j<A;j++){let Y=j*R-L;P[v]=Y*x,P[p]=V*_,P[g]=T,c.push(P.x,P.y,P.z),P[v]=0,P[p]=0,P[g]=S>0?1:-1,u.push(P.x,P.y,P.z),d.push(j/b),d.push(1-F/E),U+=1}}for(let F=0;F<E;F++)for(let V=0;V<b;V++){let j=f+V+A*F,Y=f+V+A*(F+1),q=f+(V+1)+A*(F+1),ee=f+(V+1)+A*F;l.push(j,Y,ee),l.push(Y,q,ee),H+=6}s.addGroup(m,H,z),m+=H,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qa=class n extends St{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);let o=[],r=[],s=[],l=[],c=new W,u=new Xe;r.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let m=i+d/t*a;c.x=e*Math.cos(m),c.y=e*Math.sin(m),r.push(c.x,c.y,c.z),s.push(0,0,1),u.x=(r[f]/e+1)/2,u.y=(r[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(s,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ei=class n extends St{constructor(e=1,t=1,i=1,a=32,o=1,r=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:o,openEnded:r,thetaStart:s,thetaLength:l};let c=this;a=Math.floor(a),o=Math.floor(o);let u=[],d=[],f=[],m=[],h=0,v=[],p=i/2,g=0;x(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Dt(d,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(m,2));function x(){let y=new W,M=new W,S=0,b=(t-e)/i;for(let E=0;E<=o;E++){let z=[],R=E/o,D=R*(t-e)+e;for(let L=0;L<=a;L++){let w=L/a,T=w*l+s,A=Math.sin(T),C=Math.cos(T);M.x=D*A,M.y=-R*i+p,M.z=D*C,d.push(M.x,M.y,M.z),y.set(A,b,C).normalize(),f.push(y.x,y.y,y.z),m.push(w,1-R),z.push(h++)}v.push(z)}for(let E=0;E<a;E++)for(let z=0;z<o;z++){let R=v[z][E],D=v[z+1][E],L=v[z+1][E+1],w=v[z][E+1];(e>0||z!==0)&&(u.push(R,D,w),S+=3),(t>0||z!==o-1)&&(u.push(D,L,w),S+=3)}c.addGroup(g,S,0),g+=S}function _(y){let M=h,S=new Xe,b=new W,E=0,z=y===!0?e:t,R=y===!0?1:-1;for(let L=1;L<=a;L++)d.push(0,p*R,0),f.push(0,R,0),m.push(.5,.5),h++;let D=h;for(let L=0;L<=a;L++){let T=L/a*l+s,A=Math.cos(T),C=Math.sin(T);b.x=z*C,b.y=p*R,b.z=z*A,d.push(b.x,b.y,b.z),f.push(0,R,0),S.x=A*.5+.5,S.y=C*.5*R+.5,m.push(S.x,S.y),h++}for(let L=0;L<a;L++){let w=M+L,T=D+L;y===!0?u.push(T,T+1,w):u.push(T+1,T,w),E+=3}c.addGroup(g,E,y===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var To=class n extends St{constructor(e=[new Xe(0,-.5),new Xe(.5,0),new Xe(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=xt(a,0,Math.PI*2);let o=[],r=[],s=[],l=[],c=[],u=1/t,d=new W,f=new Xe,m=new W,h=new W,v=new W,p=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,m.x=g*1,m.y=-p,m.z=g*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,m.x=g*1,m.y=-p,m.z=g*0,h.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(h)}for(let x=0;x<=t;x++){let _=i+x*u*a,y=Math.sin(_),M=Math.cos(_);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*y,d.y=e[S].y,d.z=e[S].x*M,r.push(d.x,d.y,d.z),f.x=x/t,f.y=S/(e.length-1),s.push(f.x,f.y);let b=l[3*S+0]*y,E=l[3*S+1],z=l[3*S+0]*M;c.push(b,E,z)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,M=y,S=y+e.length,b=y+e.length+1,E=y+1;o.push(M,S,E),o.push(b,E,S)}this.setIndex(o),this.setAttribute("position",new Dt(r,3)),this.setAttribute("uv",new Dt(s,2)),this.setAttribute("normal",new Dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var vn=class n extends St{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let o=e/2,r=t/2,s=Math.floor(i),l=Math.floor(a),c=s+1,u=l+1,d=e/s,f=t/l,m=[],h=[],v=[],p=[];for(let g=0;g<u;g++){let x=g*f-r;for(let _=0;_<c;_++){let y=_*d-o;h.push(y,-x,0),v.push(0,0,1),p.push(_/s),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<s;x++){let _=x+c*g,y=x+c*(g+1),M=x+1+c*(g+1),S=x+1+c*g;m.push(_,y,S),m.push(y,M,S)}this.setIndex(m),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Cs=class n extends St{constructor(e=.5,t=1,i=32,a=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:a,thetaStart:o,thetaLength:r},i=Math.max(3,i),a=Math.max(1,a);let s=[],l=[],c=[],u=[],d=e,f=(t-e)/a,m=new W,h=new Xe;for(let v=0;v<=a;v++){for(let p=0;p<=i;p++){let g=o+p/i*r;m.x=d*Math.cos(g),m.y=d*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),h.x=(m.x/t+1)/2,h.y=(m.y/t+1)/2,u.push(h.x,h.y)}d+=f}for(let v=0;v<a;v++){let p=v*(i+1);for(let g=0;g<i;g++){let x=g+p,_=x,y=x+i+1,M=x+i+2,S=x+1;s.push(_,y,S),s.push(y,M,S)}}this.setIndex(s),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var On=class n extends St{constructor(e=1,t=32,i=16,a=0,o=Math.PI*2,r=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:o,thetaStart:r,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+s,Math.PI),c=0,u=[],d=new W,f=new W,m=[],h=[],v=[],p=[];for(let g=0;g<=i;g++){let x=[],_=g/i,y=r+_*s,M=e*Math.cos(y),S=Math.sqrt(e*e-M*M),b=0;g===0&&r===0?b=.5/t:g===i&&l===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let z=E/t,R=a+z*o;d.x=-S*Math.cos(R),d.y=M,d.z=S*Math.sin(R),h.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),p.push(z+b,1-_),x.push(c++)}u.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let _=u[g][x+1],y=u[g][x],M=u[g+1][x],S=u[g+1][x+1];(g!==0||r>0)&&m.push(_,y,S),(g!==i-1||l<Math.PI)&&m.push(y,M,S)}this.setIndex(m),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wa=class n extends St{constructor(e=1,t=.4,i=12,a=48,o=Math.PI*2,r=0,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:o,thetaStart:r,thetaLength:s},i=Math.floor(i),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=new W,m=new W,h=new W;for(let v=0;v<=i;v++){let p=r+v/i*s;for(let g=0;g<=a;g++){let x=g/a*o;m.x=(e+t*Math.cos(p))*Math.cos(x),m.y=(e+t*Math.cos(p))*Math.sin(x),m.z=t*Math.sin(p),c.push(m.x,m.y,m.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),h.subVectors(m,f).normalize(),u.push(h.x,h.y,h.z),d.push(g/a),d.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=a;p++){let g=(a+1)*v+p-1,x=(a+1)*(v-1)+p-1,_=(a+1)*(v-1)+p,y=(a+1)*v+p;l.push(g,x,y),l.push(x,_,y)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Do(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];if(oh(a))a.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(oh(a[0])){let o=[];for(let r=0,s=a.length;r<s;r++)o[r]=a[r].clone();e[t][i]=o}else e[t][i]=a.slice();else e[t][i]=a}}return e}function jn(n){let e={};for(let t=0;t<n.length;t++){let i=Do(n[t]);for(let a in i)e[a]=i[a]}return e}function oh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var Qh={clone:Do,merge:jn},cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Do(e.uniforms),this.uniformsGroups=lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(a.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(a.value);break;case"v3":this.uniforms[i].value=new W().fromArray(a.value);break;case"v4":this.uniforms[i].value=new st().fromArray(a.value);break;case"m3":this.uniforms[i].value=new vt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new rt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qi=class extends Et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pr=class extends xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Mo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Mo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zi=class extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ja=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Gl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Xa=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<a)){for(let s=i+2;;){if(a===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(o=a,a=t[++i],e<a)break e}r=t.length;break t}if(!(e>=o)){let s=t[1];e<s&&(i=2,o=s);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let s=i+r>>>1;e<t[s]?r=s:i=s+1}if(a=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,a)}return this.interpolate_(i,o,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,o=e*a;for(let r=0;r!==a;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends Xa{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(e,t,i){let a=this.parameterPositions,o=e-2,r=e+1,s=a[o],l=a[r];if(s===void 0)switch(this.getSettings_().endingStart){case Nu:o=e,s=2*t-i;break;case Uu:o=a.length-2,s=t+a[o]-a[o+1];break;default:o=e,s=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nu:r=e,l=2*i-t;break;case Uu:r=1,l=i+a[1]-a[0];break;default:r=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(l-i),this._offsetPrev=o*u,this._offsetNext=r*u}interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,h=(i-t)/(a-t),v=h*h,p=v*h,g=-f*p+2*f*v-f*h,x=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*h+1,_=(-1-m)*p+(1.5+m)*v+.5*h,y=m*p-m*v;for(let M=0;M!==s;++M)o[M]=g*r[u+M]+x*r[c+M]+_*r[l+M]+y*r[d+M];return o}},pc=class extends Xa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=(i-t)/(a-t),d=1-u;for(let f=0;f!==s;++f)o[f]=r[c+f]*d+r[l+f]*u;return o}},mc=class extends Xa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},gc=class extends Xa{interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this.inTangents,d=this.outTangents;if(!u||!d){let h=(i-t)/(a-t),v=1-h;for(let p=0;p!==s;++p)o[p]=r[c+p]*v+r[l+p]*h;return o}let f=s*2,m=e-1;for(let h=0;h!==s;++h){let v=r[c+h],p=r[l+h],g=m*f+h*2,x=d[g],_=d[g+1],y=e*f+h*2,M=u[y],S=u[y+1],b=dg(i,t,x,M,a);o[h]=ep(b,v,_,S,p)}return o}};function ep(n,e,t,i,a){let o=1-n;return o*o*o*e+3*o*o*n*t+3*o*n*n*i+n*n*n*a}function fg(n,e,t,i,a){let o=1-n;return 3*o*o*(t-e)+6*o*n*(i-t)+3*n*n*(a-i)}function dg(n,e,t,i,a){let o=(n-e)/(a-e);for(let r=0;r<8;r++){let s=ep(o,e,t,i,a)-n;if(Math.abs(s)<1e-10)break;let l=fg(o,e,t,i,a);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-s/l))}return o}var fi=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),Gl(e.settings)&&(i.settings={inTangents:pr(e.settings.inTangents,Array),outTangents:pr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case nc:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth;break;case Lu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ht("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return jl;case this.InterpolantFactoryMethodBezier:return Lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;Gl(this.settings)&&(rh(this.settings.inTangents,e),rh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;Gl(this.settings)&&(sh(this.settings.inTangents,e),sh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,o=0,r=a-1;for(;o!==a&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==a){o>=r&&(r=Math.max(r,1),o=r-1);let s=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*s,r*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,o=i.length;o===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let s=0;s!==o;s++){let l=i[s];if(typeof l=="number"&&isNaN(l)){mt("KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(r!==null&&r>l){mt("KeyframeTrack: Out of order keys.",this,s,l,r),e=!1;break}r=l}if(a!==void 0&&S1(a))for(let s=0,l=a.length;s!==l;++s){let c=a[s];if(isNaN(c)){mt("KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===jl,o=e.length-1,r=1;for(let s=1;s<o;++s){let l=!1,c=e[s],u=e[s+1];if(c!==u&&(s!==1||c!==e[0]))if(a)l=!0;else{let d=s*i,f=d-i,m=d+i;for(let h=0;h!==i;++h){let v=t[d+h];if(v!==t[f+h]||v!==t[m+h]){l=!0;break}}}if(l){if(s!==r){e[r]=e[s];let d=s*i,f=r*i;for(let m=0;m!==i;++m)t[f+m]=t[d+m]}++r}}if(o>0){e[r]=e[o];for(let s=o*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[s+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,Gl(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function rh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function sh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=nc;var Ya=class extends fi{constructor(e,t,i){super(e,t,i)}};Ya.prototype.ValueTypeName="bool";Ya.prototype.ValueBufferType=Array;Ya.prototype.DefaultInterpolation=ms;Ya.prototype.InterpolantFactoryMethodLinear=void 0;Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends fi{constructor(e,t,i,a){super(e,t,i,a)}};vc.prototype.ValueTypeName="color";var xc=class extends fi{constructor(e,t,i,a){super(e,t,i,a)}};xc.prototype.ValueTypeName="number";var bc=class extends Xa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=(i-t)/(a-t),c=e*s;for(let u=c+s;c!==u;c+=4)an.slerpFlat(o,0,r,c-s,r,c,l);return o}},Rs=class extends fi{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends fi{constructor(e,t,i){super(e,t,i)}};Za.prototype.ValueTypeName="string";Za.prototype.ValueBufferType=Array;Za.prototype.DefaultInterpolation=ms;Za.prototype.InterpolantFactoryMethodLinear=void 0;Za.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends fi{constructor(e,t,i,a){super(e,t,i,a)}};_c.prototype.ValueTypeName="vector";var yc=class{constructor(e,t,i){let a=this,o=!1,r=0,s=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){s++,o===!1&&a.onStart!==void 0&&a.onStart(u,r,s),o=!0},this.itemEnd=function(u){r++,a.onProgress!==void 0&&a.onProgress(u,r,s),r===s&&(o=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],h=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tp=new yc,Sc=class{constructor(e){this.manager=e!==void 0?e:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,o){i.load(e,a,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=class extends Ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ru=new rt,lh=new W,ch=new W,Mc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lh.setFromMatrixPosition(e.matrixWorld),t.position.copy(lh),ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ch),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){Ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ru,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,r=a?a.z/o.x:1,s=a?a.w/o.y:1,l=a?a.x/o.x:0,c=a?a.y/o.y:0;e.coordinateSystem===yr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*s,0,.5*s+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*s,0,.5*s+c,0,0,.5,.5,0,0,0,1),t.multiply(Ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hl=new W,Wl=new an,Zi=new W,Is=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hl,Wl,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Wl,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Hl,Wl,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Wl,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ha=new W,uh=new Xe,fh=new Xe,$n=class extends Is{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z)}getViewSize(e,t){return this.getViewBounds(e,uh,fh),t.subVectors(fh,uh)}setViewOffset(e,t,i,a,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hs*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,o=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*a/l,t-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}let s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bn=class extends Is{constructor(e=-1,t=1,i=1,a=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,o=i-e,r=i+e,s=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zu=class extends Mc{constructor(){super(new Bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new zu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Eo=class extends Ps{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ir=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var mr=-90,gr=1,Lr=class extends Ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new $n(mr,gr,e,t);a.layers=this.layers,this.add(a);let o=new $n(mr,gr,e,t);o.layers=this.layers,this.add(o);let r=new $n(mr,gr,e,t);r.layers=this.layers,this.add(r);let s=new $n(mr,gr,e,t);s.layers=this.layers,this.add(s);let l=new $n(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new $n(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,o,r,s,l]=t;for(let c of t)this.remove(c);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,s,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=h,i.texture.needsPMREMUpdate=!0}},wc=class extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mf="\\[\\]\\.:\\/",hg=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",pg="[^"+mf.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",gf),gg=/(WCOD+)?/.source.replace("WCOD",pg),vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),bg=new RegExp("^"+mg+gg+vg+xg+"$"),_g=["material","materials","bones","map"],Ou=class{constructor(e,t,i){let a=i||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,o=i.length;a!==o;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hg,"")}static parseTrackName(e){let t=bg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let o=i.nodeName.substring(a+1);_g.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let s=o[r];if(s.name===t||s.uuid===t)return s;let l=i(s.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[a];if(r===void 0){let c=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=Ou;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b3=new Float32Array(1);var dh=new rt,Ls=class{constructor(e,t,i=0,a=1/0){this.ray=new Si(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dh),this}intersectObject(e,t=!0,i=[]){return Bu(e,this,i,t),i.sort(hh),i}intersectObjects(e,t=!0,i=[]){for(let a=0,o=e.length;a<o;a++)Bu(e[a],this,i,t);return i.sort(hh),i}};function hh(n,e){return n.distance-e.distance}function Bu(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){let o=n.children;for(let r=0,s=o.length;r<s;r++)Bu(o[r],e,t,!0)}}var ku=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=a,this}};var ph=new W,ql=new W,vr=new W,xr=new W,Pu=new W,yg=new W,Sg=new W,Ds=class{constructor(e=new W,t=new W){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ph.subVectors(e,this.start),ql.subVectors(this.end,this.start);let i=ql.dot(ql);if(i===0)return 0;let o=ql.dot(ph)/i;return t&&(o=xt(o,0,1)),o}closestPointToPoint(e,t,i){let a=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(a).add(this.start)}distanceSqToLine3(e,t=yg,i=Sg){let a=10000000000000001e-32,o,r,s=this.start,l=e.start,c=this.end,u=e.end;vr.subVectors(c,s),xr.subVectors(u,l),Pu.subVectors(s,l);let d=vr.dot(vr),f=xr.dot(xr),m=xr.dot(Pu);if(d<=a&&f<=a)return t.copy(s),i.copy(l),t.distanceToSquared(i);if(d<=a)o=0,r=m/f,r=xt(r,0,1);else{let h=vr.dot(Pu);if(f<=a)r=0,o=xt(-h/d,0,1);else{let v=vr.dot(xr),p=d*f-v*v;p!==0?o=xt((v*m-h*f)/p,0,1):o=0,r=(v*o+m)/f,r<0?(r=0,o=xt(-h/d,0,1)):r>1&&(r=1,o=xt((v-h)/d,0,1))}}return t.copy(s).addScaledVector(vr,o),i.copy(l).addScaledVector(xr,r),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function vf(n,e,t,i){let a=Mg(i);switch(t){case of:return n*e;case Ja:return n*e/a.components*a.byteLength;case Dc:return n*e/a.components*a.byteLength;case $a:return n*e*2/a.components*a.byteLength;case Nc:return n*e*2/a.components*a.byteLength;case rf:return n*e*3/a.components*a.byteLength;case Dn:return n*e*4/a.components*a.byteLength;case Uc:return n*e*4/a.components*a.byteLength;case Us:case Fs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zs:case Os:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:case Bc:return Math.max(n,16)*Math.max(e,8)/4;case Fc:case Oc:return Math.max(n,8)*Math.max(e,8)/2;case kc:case Vc:case Hc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gc:case Bs:case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case e0:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case t0:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case n0:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case i0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case a0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case o0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case r0:case s0:case l0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case c0:case u0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ks:case f0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mg(n){switch(n){case pn:case ef:return{byteLength:1,components:1};case Fr:case tf:case qn:return{byteLength:2,components:1};case Ic:case Lc:return{byteLength:2,components:4};case Bi:case Pc:case hi:return{byteLength:4,components:1};case nf:case af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Mp(){let n=null,e=!1,t=null,i=null;function a(o,r){i=n.requestAnimationFrame(a),t(o,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Ag(n){let e=new WeakMap;function t(s,l){let c=s.array,u=s.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),s.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:d}}function i(s,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,s),d.length===0)n.bufferSubData(c,0,u);else{d.sort((m,h)=>m.start-h.start);let f=0;for(let m=1;m<d.length;m++){let h=d[f],v=d[m];v.start<=h.start+h.count+1?h.count=Math.max(h.count,v.start+v.count-h.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,h=d.length;m<h;m++){let v=d[m];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=e.get(s);l&&(n.deleteBuffer(l.buffer),e.delete(s))}function r(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:a,remove:o,update:r}}var Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zg=`#define PI 3.141592653589793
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
} // validated`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iv=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dv=`#ifdef USE_GRADIENTMAP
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
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vv=`#ifdef USE_ENVMAP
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
#endif`,xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sv=`PhysicalMaterial material;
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
#endif`,Mv=`uniform sampler2D dfgLUT;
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
}`,wv=`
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
#endif`,Av=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ev=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,Fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bv=`#if defined( USE_MORPHCOLORS )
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
#endif`,kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`#ifdef USE_MORPHTARGETS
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
#endif`,Gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yv=`#ifdef USE_NORMALMAP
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
#endif`,Zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u2=`float getShadowMask() {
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
}`,f2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d2=`#ifdef USE_SKINNING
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
#endif`,h2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p2=`#ifdef USE_SKINNING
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
#endif`,m2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b2=`#ifdef USE_TRANSMISSION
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
#endif`,_2=`#ifdef USE_TRANSMISSION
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T2=`uniform sampler2D t2D;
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
}`,E2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C2=`uniform float backgroundBlurriness;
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
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I2=`#include <common>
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
}`,L2=`#if DEPTH_PACKING == 3200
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
}`,D2=`#define DISTANCE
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
}`,N2=`#define DISTANCE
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z2=`uniform float scale;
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
}`,O2=`uniform vec3 diffuse;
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
}`,B2=`#include <common>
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
}`,k2=`uniform vec3 diffuse;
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
}`,V2=`#define LAMBERT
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
}`,G2=`#define LAMBERT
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
}`,H2=`#define MATCAP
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
}`,W2=`#define MATCAP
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
}`,q2=`#define NORMAL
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
}`,j2=`#define NORMAL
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
}`,X2=`#define PHONG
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
}`,Y2=`#define PHONG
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
}`,Z2=`#define STANDARD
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
}`,J2=`#define STANDARD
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
}`,$2=`#define TOON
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
}`,K2=`#define TOON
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
}`,Q2=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Tg,alphahash_pars_fragment:Eg,alphamap_fragment:Cg,alphamap_pars_fragment:Rg,alphatest_fragment:Pg,alphatest_pars_fragment:Ig,aomap_fragment:Lg,aomap_pars_fragment:Dg,batching_pars_vertex:Ng,batching_vertex:Ug,begin_vertex:Fg,beginnormal_vertex:zg,bsdfs:Og,iridescence_fragment:Bg,bumpmap_pars_fragment:kg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Hg,clipping_planes_vertex:Wg,color_fragment:qg,color_pars_fragment:jg,color_pars_vertex:Xg,color_vertex:Yg,common:Zg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:$g,displacementmap_vertex:Kg,emissivemap_fragment:Qg,emissivemap_pars_fragment:ev,colorspace_fragment:tv,colorspace_pars_fragment:nv,envmap_fragment:iv,envmap_common_pars_fragment:av,envmap_pars_fragment:ov,envmap_pars_vertex:rv,envmap_physical_pars_fragment:vv,envmap_vertex:sv,fog_vertex:lv,fog_pars_vertex:cv,fog_fragment:uv,fog_pars_fragment:fv,gradientmap_pars_fragment:dv,lightmap_pars_fragment:hv,lights_lambert_fragment:pv,lights_lambert_pars_fragment:mv,lights_pars_begin:gv,lights_toon_fragment:xv,lights_toon_pars_fragment:bv,lights_phong_fragment:_v,lights_phong_pars_fragment:yv,lights_physical_fragment:Sv,lights_physical_pars_fragment:Mv,lights_fragment_begin:wv,lights_fragment_maps:Av,lights_fragment_end:Tv,lightprobes_pars_fragment:Ev,logdepthbuf_fragment:Cv,logdepthbuf_pars_fragment:Rv,logdepthbuf_pars_vertex:Pv,logdepthbuf_vertex:Iv,map_fragment:Lv,map_pars_fragment:Dv,map_particle_fragment:Nv,map_particle_pars_fragment:Uv,metalnessmap_fragment:Fv,metalnessmap_pars_fragment:zv,morphinstance_vertex:Ov,morphcolor_vertex:Bv,morphnormal_vertex:kv,morphtarget_pars_vertex:Vv,morphtarget_vertex:Gv,normal_fragment_begin:Hv,normal_fragment_maps:Wv,normal_pars_fragment:qv,normal_pars_vertex:jv,normal_vertex:Xv,normalmap_pars_fragment:Yv,clearcoat_normal_fragment_begin:Zv,clearcoat_normal_fragment_maps:Jv,clearcoat_pars_fragment:$v,iridescence_pars_fragment:Kv,opaque_fragment:Qv,packing:e2,premultiplied_alpha_fragment:t2,project_vertex:n2,dithering_fragment:i2,dithering_pars_fragment:a2,roughnessmap_fragment:o2,roughnessmap_pars_fragment:r2,shadowmap_pars_fragment:s2,shadowmap_pars_vertex:l2,shadowmap_vertex:c2,shadowmask_pars_fragment:u2,skinbase_vertex:f2,skinning_pars_vertex:d2,skinning_vertex:h2,skinnormal_vertex:p2,specularmap_fragment:m2,specularmap_pars_fragment:g2,tonemapping_fragment:v2,tonemapping_pars_fragment:x2,transmission_fragment:b2,transmission_pars_fragment:_2,uv_pars_fragment:y2,uv_pars_vertex:S2,uv_vertex:M2,worldpos_vertex:w2,background_vert:A2,background_frag:T2,backgroundCube_vert:E2,backgroundCube_frag:C2,cube_vert:R2,cube_frag:P2,depth_vert:I2,depth_frag:L2,distance_vert:D2,distance_frag:N2,equirect_vert:U2,equirect_frag:F2,linedashed_vert:z2,linedashed_frag:O2,meshbasic_vert:B2,meshbasic_frag:k2,meshlambert_vert:V2,meshlambert_frag:G2,meshmatcap_vert:H2,meshmatcap_frag:W2,meshnormal_vert:q2,meshnormal_frag:j2,meshphong_vert:X2,meshphong_frag:Y2,meshphysical_vert:Z2,meshphysical_frag:J2,meshtoon_vert:$2,meshtoon_frag:K2,points_vert:Q2,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:ax},Ye={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},ia={basic:{uniforms:jn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:jn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:jn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:jn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:jn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:jn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:jn([Ye.points,Ye.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:jn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:jn([Ye.common,Ye.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:jn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:jn([Ye.sprite,Ye.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:jn([Ye.common,Ye.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:jn([Ye.lights,Ye.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};ia.physical={uniforms:jn([ia.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var h0={r:0,b:0,g:0},ox=new rt,wp=new vt;wp.set(-1,0,0,0,1,0,0,0,1);function rx(n,e,t,i,a,o){let r=new Oe(0),s=a===!0?0:1,l,c,u=null,d=0,f=null;function m(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let y=x.backgroundBlurriness>0;_=e.get(_,y)}return _}function h(x){let _=!1,y=m(x);y===null?p(r,s):y&&y.isColor&&(p(y,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,_){let y=m(_);y&&y.isCubeTexture?(c===void 0&&(c=new et(new Rr(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Do(ia.backgroundCube.uniforms),vertexShader:ia.backgroundCube.vertexShader,fragmentShader:ia.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wp),c.material.toneMapped=It.getTransfer(y.colorSpace)!==Wt,(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new et(new vn(2,2),new Et({name:"BackgroundMaterial",uniforms:Do(ia.background.uniforms),vertexShader:ia.background.vertexShader,fragmentShader:ia.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=It.getTransfer(y.colorSpace)!==Wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(h0,pf(n)),t.buffers.color.setClear(h0.r,h0.g,h0.b,_,o)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,_=1){r.set(x),s=_,p(r,s)},getClearAlpha:function(){return s},setClearAlpha:function(x){s=x,p(r,s)},render:h,addToRenderList:v,dispose:g}}function sx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=f(null),o=a,r=!1;function s(D,L,w,T,A){let C=!1,U=d(D,T,w,L);o!==U&&(o=U,c(o.object)),C=m(D,T,w,A),C&&h(D,T,w,A),A!==null&&e.update(A,n.ELEMENT_ARRAY_BUFFER),(C||r)&&(r=!1,y(D,L,w,T),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function d(D,L,w,T){let A=T.wireframe===!0,C=i[L.id];C===void 0&&(C={},i[L.id]=C);let U=D.isInstancedMesh===!0?D.id:0,H=C[U];H===void 0&&(H={},C[U]=H);let P=H[w.id];P===void 0&&(P={},H[w.id]=P);let F=P[A];return F===void 0&&(F=f(l()),P[A]=F),F}function f(D){let L=[],w=[],T=[];for(let A=0;A<t;A++)L[A]=0,w[A]=0,T[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:w,attributeDivisors:T,object:D,attributes:{},index:null}}function m(D,L,w,T){let A=o.attributes,C=L.attributes,U=0,H=w.getAttributes();for(let P in H)if(H[P].location>=0){let V=A[P],j=C[P];if(j===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),V===void 0||V.attribute!==j||j&&V.data!==j.data)return!0;U++}return o.attributesNum!==U||o.index!==T}function h(D,L,w,T){let A={},C=L.attributes,U=0,H=w.getAttributes();for(let P in H)if(H[P].location>=0){let V=C[P];V===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(V=D.instanceColor));let j={};j.attribute=V,V&&V.data&&(j.data=V.data),A[P]=j,U++}o.attributes=A,o.attributesNum=U,o.index=T}function v(){let D=o.newAttributes;for(let L=0,w=D.length;L<w;L++)D[L]=0}function p(D){g(D,0)}function g(D,L){let w=o.newAttributes,T=o.enabledAttributes,A=o.attributeDivisors;w[D]=1,T[D]===0&&(n.enableVertexAttribArray(D),T[D]=1),A[D]!==L&&(n.vertexAttribDivisor(D,L),A[D]=L)}function x(){let D=o.newAttributes,L=o.enabledAttributes;for(let w=0,T=L.length;w<T;w++)L[w]!==D[w]&&(n.disableVertexAttribArray(w),L[w]=0)}function _(D,L,w,T,A,C,U){U===!0?n.vertexAttribIPointer(D,L,w,A,C):n.vertexAttribPointer(D,L,w,T,A,C)}function y(D,L,w,T){v();let A=T.attributes,C=w.getAttributes(),U=L.defaultAttributeValues;for(let H in C){let P=C[H];if(P.location>=0){let F=A[H];if(F===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(F=D.instanceColor)),F!==void 0){let V=F.normalized,j=F.itemSize,Y=e.get(F);if(Y===void 0)continue;let q=Y.buffer,ee=Y.type,te=Y.bytesPerElement,be=ee===n.INT||ee===n.UNSIGNED_INT||F.gpuType===Pc;if(F.isInterleavedBufferAttribute){let de=F.data,K=de.isInterleavedBuffer===!0?de.stride:de.itemSize,ce=F.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Me=0;Me<P.locationSize;Me++)g(P.location+Me,de.meshPerAttribute);D.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Me=0;Me<P.locationSize;Me++)p(P.location+Me);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Me=0;Me<P.locationSize;Me++)_(P.location+Me,j/P.locationSize,ee,V,K*te,(ce+j/P.locationSize*Me)*te,be)}else{if(F.isInstancedBufferAttribute){for(let de=0;de<P.locationSize;de++)g(P.location+de,F.meshPerAttribute);D.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let de=0;de<P.locationSize;de++)p(P.location+de);n.bindBuffer(n.ARRAY_BUFFER,q);for(let de=0;de<P.locationSize;de++)_(P.location+de,j/P.locationSize,ee,V,j*te,j/P.locationSize*de*te,be)}}else if(U!==void 0){let V=U[H];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(P.location,V);break;case 3:n.vertexAttrib3fv(P.location,V);break;case 4:n.vertexAttrib4fv(P.location,V);break;default:n.vertexAttrib1fv(P.location,V)}}}}x()}function M(){z();for(let D in i){let L=i[D];for(let w in L){let T=L[w];for(let A in T){let C=T[A];for(let U in C)u(C[U].object),delete C[U];delete T[A]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let L=i[D.id];for(let w in L){let T=L[w];for(let A in T){let C=T[A];for(let U in C)u(C[U].object),delete C[U];delete T[A]}}delete i[D.id]}function b(D){for(let L in i){let w=i[L];for(let T in w){let A=w[T];if(A[D.id]===void 0)continue;let C=A[D.id];for(let U in C)u(C[U].object),delete C[U];delete A[D.id]}}}function E(D){for(let L in i){let w=i[L],T=D.isInstancedMesh===!0?D.id:0,A=w[T];if(A!==void 0){for(let C in A){let U=A[C];for(let H in U)u(U[H].object),delete U[H];delete A[C]}delete w[T],Object.keys(w).length===0&&delete i[L]}}}function z(){R(),r=!0,o!==a&&(o=a,c(o.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:z,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function lx(n,e,t){let i;function a(l){i=l}function o(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function s(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let m=0;m<u;m++)f+=c[m];t.update(f,i,1)}this.setMode=a,this.render=o,this.renderInstances=r,this.renderMultiDraw=s}function cx(n,e,t,i){let a;function o(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(b){return!(b!==Dn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(b){let E=b===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==pn&&b!==hi&&!E&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:h,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:M,samples:S}}function ux(n){let e=this,t=null,i=0,a=!1,o=!1,r=new Ui,s=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||i!==0||a;return a=f,i=d.length,m},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){let h=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,g=n.get(d);if(!a||h===null||h.length===0||o&&!p)o?u(null):c();else{let x=o?0:i,_=x*4,y=g.clippingState||null;l.value=y,y=u(h,f,_,m);for(let M=0;M!==_;++M)y[M]=t[M];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,m,h){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,h!==!0||p===null){let g=m+v*4,x=f.matrixWorldInverse;s.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,y=m;_!==v;++_,y+=4)r.copy(d[_]).applyMatrix4(x,s),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var qs=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new As(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Rr(5,5,5),o=new Et({name:"CubemapFromEquirect",uniforms:Do(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:di});o.uniforms.tEquirect.value=t;let r=new et(a,o),s=t.minFilter;return t.minFilter===qt&&(t.minFilter=jt),new Lr(1,10,this).update(e,r),t.minFilter=s,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(o)}},np=256,fx=3,dx=20,Ap=256,Tp=16,hx=3,px=new W,mx=new Oe,Or=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new et(new Rr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,o={}){let{size:r=256,position:s=px}=o,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,h=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(mx));let p=new Lr(i,a,u);return p.position.copy(s),p.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=h,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(np,df(e))}_fromTexture(e,t){e.mapping===Po||e.mapping===Ur?this._setSize(e.image.length===0?np:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ip(e,!1,!1),i=Math.log2(e)-fx;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ip(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let a=this._boxMesh,o=this._cubeCamera;a.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),o.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Po||e.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=op()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ap()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gx(),this._integrationMaterial=vx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Tp);for(let r=0;r<=i;r++){let s=n.lodToRoughness(r,i);if(r>i-hx)o.roughness.value=s,this._renderCube(e,r,this._integrationMaterial);else{let l=s>0?Math.log2(t)+.5*Math.log2(6/(Ap*Math.pow(s,4)))+.5:0;a.roughness.value=s,a.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xx());let i=this._blurMaterial,a=i.uniforms,o=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=o.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(o,0,i)}};function ip(n,e,t){return new qs(n,{minFilter:qt,generateMipmaps:e,type:qn,colorSpace:_a,depthBuffer:t})}function js(n,e,t){return new Et({name:n,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:en,blending:di,depthTest:!1,depthWrite:!1})}function gx(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ap}u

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
	`)}function vx(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function xx(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dx}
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
	`)}function ap(){return js("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function op(){return js("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bx(n){let e=new WeakMap,t=new WeakMap,i=null;function a(f,m=!1){return f==null?null:m?r(f):o(f)}function o(f){if(f&&f.isTexture){let m=f.mapping;if(m===Ec||m===Cc)if(e.has(f)){let h=e.get(f).texture;return s(h,f.mapping)}else{let h=f.image;if(h&&h.height>0){let v=new qs(h.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),s(v.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,h=m===Ec||m===Cc,v=m===Po||m===Ur;if(h||v){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Or(n)),p=h?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return h&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Or(n)),p=h?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function s(f,m){return m===Ec?f.mapping=Po:m===Cc&&(f.mapping=Ur),f}function l(f){let m=0,h=6;for(let v=0;v<h;v++)f[v]!==void 0&&m++;return m===h}function c(f){let m=f.target;m.removeEventListener("dispose",c);let h=e.get(m);h!==void 0&&(e.delete(m),h.dispose())}function u(f){let m=f.target;m.removeEventListener("dispose",u);let h=t.get(m);h!==void 0&&(t.delete(m),h.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function _x(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&Mo("WebGLRenderer: "+i+" extension not supported."),a}}}function yx(n,e,t,i){let a={},o=new WeakMap,r=new FinalizationRegistry(h=>delete a[h]);function s(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",s),delete a[h.id],r.unregister(h);let v=o.get(h);v&&(e.remove(v),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h,v){return a[v.id]!==void 0||(v.addEventListener("dispose",s),a[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function u(h){let v=h.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function d(h){let v=h.index,p=h.attributes.position,g=0;if(p===void 0)return;let x=v!==null?v.array.length:p.array.length/3-1,_=p.count>=65535?Ss:ys,y=new _(Math.ceil(x/3)*6,1),M=y.array;if(v!==null){let b=v.array;g=v.version;for(let E=0,z=0;E<x;E+=3){let R=b[E+0],D=b[E+1],L=b[E+2];M[z++]=R,M[z++]=D,M[z++]=D,M[z++]=L,M[z++]=L,M[z++]=R}}else{g=p.version;for(let b=0,E=0;b<x;b+=3){let z=b+0,R=b+1,D=b+2;M[E++]=z,M[E++]=R,M[E++]=R,M[E++]=D,M[E++]=D,M[E++]=z}}y.version=g;let S=o.get(h);S&&e.remove(S),o.set(h,y)}function f(h){let v=o.get(h);if(v){let p=h.index;p!==null&&v.version<p.version&&d(h)}else d(h);return o.get(h)}function m(){for(let h in a){let v=a[h].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:m}}function Sx(n,e,t){let i;function a(d){i=d}let o,r;function s(d){o=d.type,r=d.bytesPerElement}function l(d,f){n.drawElements(i,f,o,d*r),t.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,o,d*r,m),t.update(f,i,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,d,0,m);let v=0;for(let p=0;p<m;p++)v+=f[p];t.update(v,i,1)}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Mx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,s){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=s*(o/3);break;case n.LINES:t.lines+=s*(o/2);break;case n.LINE_STRIP:t.lines+=s*(o-1);break;case n.LINE_LOOP:t.lines+=s*o;break;case n.POINTS:t.points+=s*o;break;default:mt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function wx(n,e,t){let i=new WeakMap,a=new st;function o(r,s,l){let c=r.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(s);if(f===void 0||f.count!==d){let z=function(){b.dispose(),i.delete(s),s.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let m=s.morphAttributes.position!==void 0,h=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],x=s.morphAttributes.color||[],_=0;m===!0&&(_=1),h===!0&&(_=2),v===!0&&(_=3);let y=s.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*M*4*d),b=new xs(S,y,M,d);b.type=hi,b.needsUpdate=!0;let E=_*4;for(let R=0;R<d;R++){let D=p[R],L=g[R],w=x[R],T=y*M*4*R;for(let A=0;A<D.count;A++){let C=A*E;m===!0&&(a.fromBufferAttribute(D,A),S[T+C+0]=a.x,S[T+C+1]=a.y,S[T+C+2]=a.z,S[T+C+3]=0),h===!0&&(a.fromBufferAttribute(L,A),S[T+C+4]=a.x,S[T+C+5]=a.y,S[T+C+6]=a.z,S[T+C+7]=0),v===!0&&(a.fromBufferAttribute(w,A),S[T+C+8]=a.x,S[T+C+9]=a.y,S[T+C+10]=a.z,S[T+C+11]=w.itemSize===4?a.w:1)}}f={count:d,texture:b,size:new Xe(y,M)},i.set(s,f),s.addEventListener("dispose",z)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let h=s.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",h),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function Ax(n,e,t,i,a){let o=new WeakMap;function r(c){let u=a.render.frame,d=c.geometry,f=e.get(c,d);if(o.get(f)!==u&&(e.update(f),o.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;o.get(m)!==u&&(m.update(),o.set(m,u))}return f}function s(){o=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:s}}var Tx={[ju]:"LINEAR_TONE_MAPPING",[Xu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[Zu]:"ACES_FILMIC_TONE_MAPPING",[$u]:"AGX_TONE_MAPPING",[Ku]:"NEUTRAL_TONE_MAPPING",[Ju]:"CUSTOM_TONE_MAPPING"};function Ex(n,e,t,i,a,o){let r=new Zt(e,t,{type:n,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,c=null,u=new St;u.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let d=new Qi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new et(u,d),m=new Bn(-1,1,1,-1,0,1),h=null,v=null,p=!1,g,x=null,_=[],y=!1;this.setSize=function(M,S){r.setSize(M,S),s!==null&&s.setSize(M,S),l!==null&&l.setSize(M,S);for(let b=0;b<_.length;b++){let E=_[b];E.setSize&&E.setSize(M,S)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let S=r.width,b=r.height;_.length>0&&s===null&&(s=new Zt(S,b,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Zt(S,b,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let E=a===!0&&_.some(z=>z.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ma(S,b),o===!0&&(c.format=Ea,c.type=Io)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let z=0;z<_.length;z++){let R=_[z];R.setSize&&R.setSize(S,b),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,S){if(p||M.toneMapping===Mi&&_.length===0)return!1;if(x=S,S!==null){let b=S.width,E=S.height;(r.width!==b||r.height!==E)&&this.setSize(b,E)}return y===!1&&M.setRenderTarget(r),g=M.toneMapping,M.toneMapping=Mi,!0},this.hasRenderPass=function(){return y},this.end=function(M,S){M.toneMapping=g,p=!0;let b=r,E=s;for(let z=0;z<_.length;z++){let R=_[z];R.enabled!==!1&&(R.render(M,E,b,S),R.needsSwap!==!1&&(b=E,E=E===s?l:s))}if(h!==M.outputColorSpace||v!==M.toneMapping){h=M.outputColorSpace,v=M.toneMapping,d.defines={},It.getTransfer(h)===Wt&&(d.defines.SRGB_TRANSFER="");let z=Tx[v];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(x),M.render(f,m),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Ep=new gn,Cp=new Ma(1,1),Rp=new Ts(1),Pp=new xs,Ip=new oc,Lp=new As,rp=[],sp=[],lp=new Float32Array(16),cp=new Float32Array(9),up=new Float32Array(4);function Br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,o=rp[a];if(o===void 0&&(o=new Float32Array(a),rp[a]=o),e!==0){i.toArray(o,0);for(let r=1,s=0;r!==e;++r)s+=t,n[r].toArray(o,s)}return o}function En(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function g0(n,e){let t=sp[e];t===void 0&&(t=new Int32Array(e),sp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2fv(this.addr,e),Cn(t,e)}}function Px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;n.uniform3fv(this.addr,e),Cn(t,e)}}function Ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4fv(this.addr,e),Cn(t,e)}}function Lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,i))return;up.set(i),n.uniformMatrix2fv(this.addr,!1,up),Cn(t,i)}}function Dx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,i))return;cp.set(i),n.uniformMatrix3fv(this.addr,!1,cp),Cn(t,i)}}function Nx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,i))return;lp.set(i),n.uniformMatrix4fv(this.addr,!1,lp),Cn(t,i)}}function Ux(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2iv(this.addr,e),Cn(t,e)}}function zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3iv(this.addr,e),Cn(t,e)}}function Ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4iv(this.addr,e),Cn(t,e)}}function Bx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2uiv(this.addr,e),Cn(t,e)}}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3uiv(this.addr,e),Cn(t,e)}}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4uiv(this.addr,e),Cn(t,e)}}function v0(n){return n.version===0&&(n.compareFunction=cf,n.needsUpdate=!0),n}function Hx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let o;this.type===n.SAMPLER_2D_SHADOW?o=v0(Cp):o=Ep,t.setTexture2D(e||o,a)}function Wx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Ip,a)}function qx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=v0(Rp):o=Lp,t.setTextureCube(e||o,a)}function jx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Pp,a)}function Xx(n){switch(n){case 5126:return Cx;case 35664:return Rx;case 35665:return Px;case 35666:return Ix;case 35674:return Lx;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return zx;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return kx;case 36295:return Vx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return jx}}function Yx(n,e){n.uniform1fv(this.addr,e)}function Zx(n,e){let t=Br(e,this.size,2);n.uniform2fv(this.addr,t)}function Jx(n,e){let t=Br(e,this.size,3);n.uniform3fv(this.addr,t)}function $x(n,e){let t=Br(e,this.size,4);n.uniform4fv(this.addr,t)}function Kx(n,e){let t=Br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qx(n,e){let t=Br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function eb(n,e){let t=Br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tb(n,e){n.uniform1iv(this.addr,e)}function nb(n,e){n.uniform2iv(this.addr,e)}function ib(n,e){n.uniform3iv(this.addr,e)}function ab(n,e){n.uniform4iv(this.addr,e)}function ob(n,e){n.uniform1uiv(this.addr,e)}function rb(n,e){n.uniform2uiv(this.addr,e)}function sb(n,e){n.uniform3uiv(this.addr,e)}function lb(n,e){n.uniform4uiv(this.addr,e)}function cb(n,e,t){let i=this.cache,a=e.length,o=g0(t,a);En(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=v0(Cp):r=Ep;for(let s=0;s!==a;++s)t.setTexture2D(e[s]||r,o[s])}function ub(n,e,t){let i=this.cache,a=e.length,o=g0(t,a);En(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Ip,o[r])}function fb(n,e,t){let i=this.cache,a=e.length,o=g0(t,a);En(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=v0(Rp):r=Lp;for(let s=0;s!==a;++s)t.setTextureCube(e[s]||r,o[s])}function db(n,e,t){let i=this.cache,a=e.length,o=g0(t,a);En(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Pp,o[r])}function hb(n){switch(n){case 5126:return Yx;case 35664:return Zx;case 35665:return Jx;case 35666:return $x;case 35674:return Kx;case 35675:return Qx;case 35676:return eb;case 5124:case 35670:return tb;case 35667:case 35671:return nb;case 35668:case 35672:return ib;case 35669:case 35673:return ab;case 5125:return ob;case 36294:return rb;case 36295:return sb;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return ub;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return db}}var _f=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xx(t.type)}},yf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hb(t.type)}},Sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let o=0,r=a.length;o!==r;++o){let s=a[o];s.setValue(e,t[s.id],i)}}},xf=/(\w+)(\])?(\[|\.)?/g;function fp(n,e){n.seq.push(e),n.map[e.id]=e}function pb(n,e,t){let i=n.name,a=i.length;for(xf.lastIndex=0;;){let o=xf.exec(i),r=xf.lastIndex,s=o[1],l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&r+2===a){fp(t,c===void 0?new _f(s,n,e):new yf(s,n,e));break}else{let d=t.map[s];d===void 0&&(d=new Sf(s),fp(t,d)),t=d}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),l=e.getUniformLocation(t,s.name);pb(s,l,this)}let a=[],o=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):o.push(r);a.length>0&&(this.seq=a.concat(o))}setValue(e,t,i,a){let o=this.map[t];o!==void 0&&o.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let o=0,r=t.length;o!==r;++o){let s=t[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,o=e.length;a!==o;++a){let r=e[a];r.id in t&&i.push(r)}return i}};function dp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var mb=37297,gb=0;function vb(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=a;r<o;r++){let s=r+1;i.push(`${s===e?">":" "} ${s}: ${t[r]}`)}return i.join(`
`)}var hp=new vt;function xb(n){It._getMatrix(hp,It.workingColorSpace,n);let e=`mat3( ${hp.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(n)){case gs:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function pp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+vb(n.getShaderSource(e),s)}else return o}function bb(n,e){let t=xb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _b={[ju]:"Linear",[Xu]:"Reinhard",[Yu]:"Cineon",[Zu]:"ACESFilmic",[$u]:"AgX",[Ku]:"Neutral",[Ju]:"Custom"};function yb(n,e){let t=_b[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var p0=new W;function Sb(){It.getLuminanceCoefficients(p0);let n=p0.x.toFixed(4),e=p0.y.toFixed(4),t=p0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function wb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ab(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let o=n.getActiveAttrib(e,a),r=o.name,s=1;o.type===n.FLOAT_MAT2&&(s=2),o.type===n.FLOAT_MAT3&&(s=3),o.type===n.FLOAT_MAT4&&(s=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:s}}return t}function Ws(n){return n!==""}function mp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(n){return n.replace(Tb,Eb)}function Eb(n,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mf(t)}var Cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vp(n){return n.replace(Cb,Rb)}function Rb(n,e,t,i){let a="";for(let o=parseInt(e);o<parseInt(t);o++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function xp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Pb={[Co]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function Ib(n){return Pb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lb={[Ur]:"ENVMAP_MODE_REFRACTION"};function Db(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Lb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nb={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[Dh]:"ENVMAP_BLENDING_MIX",[Nh]:"ENVMAP_BLENDING_ADD"};function Ub(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Nb[n.combine]||"ENVMAP_BLENDING_NONE"}function Fb(n,e,t,i){let a=n.getContext(),o=t.defines,r=t.vertexShader,s=t.fragmentShader,l=Ib(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Db(t),d=Ub(t),f=Mb(t),m=wb(o),h=a.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ws).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(v=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Mi?yb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,bb("linearToOutputTexel",t.outputColorSpace),Sb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),r=Mf(r),r=mp(r,t),r=gp(r,t),s=Mf(s),s=mp(s,t),s=gp(s,t),r=vp(r),s=vp(s),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Ca?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ca?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+v+r,_=g+p+s,y=dp(a,a.VERTEX_SHADER,x),M=dp(a,a.FRAGMENT_SHADER,_);a.attachShader(h,y),a.attachShader(h,M),t.index0AttributeName!==void 0?a.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(h,0,"position"),a.linkProgram(h);function S(R){if(n.debug.checkShaderErrors){let D=a.getProgramInfoLog(h)||"",L=a.getShaderInfoLog(y)||"",w=a.getShaderInfoLog(M)||"",T=D.trim(),A=L.trim(),C=w.trim(),U=!0,H=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,h,y,M);else{let P=pp(a,y,"vertex"),F=pp(a,M,"fragment");mt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+T+`
`+P+`
`+F)}else T!==""?ht("WebGLProgram: Program Info Log:",T):(A===""||C==="")&&(H=!1);H&&(R.diagnostics={runnable:U,programLog:T,vertexShader:{log:A,prefix:v},fragmentShader:{log:C,prefix:p}})}a.deleteShader(y),a.deleteShader(M),b=new zr(a,h),E=Ab(a,h)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=a.getProgramParameter(h,mb)),z},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gb++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=y,this.fragmentShader=M,this}var zb=0,wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Af(e),t.set(e,i)),i}},Af=class{constructor(e){this.id=zb++,this.code=e,this.usedTimes=0}};function Ob(n){return n===$a||n===Bs||n===ks}function Bb(n,e,t,i,a,o){let r=new Ar,s=new wf,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return l.add(b),b===0?"uv":`uv${b}`}function h(b,E,z,R,D,L){let w=R.fog,T=D.geometry,A=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,C=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,U=e.get(b.envMap||A,C),H=f[b.type],P=i.precision;b.precision!==null&&(P=i.getMaxPrecision(b.precision),P!==b.precision&&ht("WebGLProgram.getParameters:",b.precision,"not supported, using",P,"instead."));let F=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,V=F!==void 0?F.length:0,j=0;T.morphAttributes.position!==void 0&&(j=1),T.morphAttributes.normal!==void 0&&(j=2),T.morphAttributes.color!==void 0&&(j=3);let Y,q,ee,te;if(H){let Ne=ia[H];Y=Ne.vertexShader,q=Ne.fragmentShader}else{Y=b.vertexShader,q=b.fragmentShader;let Ne=s.getVertexShaderStage(b),wt=s.getFragmentShaderStage(b);s.update(b,Ne,wt),ee=Ne.id,te=wt.id}let be=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),K=D.isInstancedMesh===!0,ce=D.isBatchedMesh===!0,Me=!!b.map,Ae=!!b.matcap,Pe=!!U,ye=Pe&&U.isPMREMTexture===!0,Be=!!b.aoMap,ke=!!b.lightMap,dt=!!b.bumpMap&&b.wireframe===!1,pt=!!b.normalMap,Ht=!!b.displacementMap,yt=!!b.emissiveMap,kt=!!b.metalnessMap,$e=!!b.roughnessMap,Sn=b.anisotropy>0,$=b.clearcoat>0,Xt=b.diffuseRoughness>0,Ft=b.dispersion>0,Lt=b.retroreflectivity>0,Z=b.iridescence>0,ze=b.sheen>0,De=b.transmission>0,Te=Sn&&!!b.anisotropyMap,k=$&&!!b.clearcoatMap,N=$&&!!b.clearcoatNormalMap,Q=$&&!!b.clearcoatRoughnessMap,ae=Xt&&!!b.diffuseRoughnessMap,he=Z&&!!b.iridescenceMap,le=Z&&!!b.iridescenceThicknessMap,Ee=ze&&!!b.sheenColorMap,re=ze&&!!b.sheenRoughnessMap,ie=!!b.specularMap,Ce=!!b.specularColorMap,X=!!b.specularIntensityMap,ge=De&&!!b.transmissionMap,pe=De&&!!b.thicknessMap,ue=!!b.gradientMap,ve=!!b.alphaMap,we=b.alphaTest>0,Fe=!!b.alphaHash,Je=!!b.extensions,Se=Mi;b.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Se=n.toneMapping);let je=ye?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ut={shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:Y,fragmentShader:q,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:te,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:P,batching:ce,batchingColor:ce&&D._colorsTexture!==null,instancing:K,instancingColor:K&&D.instanceColor!==null,instancingMorph:K&&D.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Me,matcap:Ae,envMap:Pe,envMapMode:Pe&&U.mapping,envMapPMREM:ye,envMapMaxLod:ye?je.length-1:null,envMapSize:ye?je[0].width:null,aoMap:Be,lightMap:ke,bumpMap:dt,normalMap:pt,displacementMap:Ht,emissiveMap:yt,normalMapObjectSpace:pt&&b.normalMapType===Oh,normalMapTangentSpace:pt&&b.normalMapType===Gs,packedNormalMap:pt&&b.normalMapType===Gs&&Ob(b.normalMap.format),metalnessMap:kt,roughnessMap:$e,anisotropy:Sn,anisotropyMap:Te,clearcoat:$,clearcoatMap:k,clearcoatNormalMap:N,clearcoatRoughnessMap:Q,diffuseRoughness:Xt,diffuseRoughnessMap:ae,dispersion:Ft,retroreflection:Lt,iridescence:Z,iridescenceMap:he,iridescenceThicknessMap:le,sheen:ze,sheenColorMap:Ee,sheenRoughnessMap:re,specularMap:ie,specularColorMap:Ce,specularIntensityMap:X,transmission:De,transmissionMap:ge,thicknessMap:pe,gradientMap:ue,opaque:b.transparent===!1&&b.blending===Nr&&b.alphaToCoverage===!1,alphaMap:ve,alphaTest:we,alphaHash:Fe,combine:b.combine,mapUv:Me&&m(b.map.channel),aoMapUv:Be&&m(b.aoMap.channel),lightMapUv:ke&&m(b.lightMap.channel),bumpMapUv:dt&&m(b.bumpMap.channel),normalMapUv:pt&&m(b.normalMap.channel),displacementMapUv:Ht&&m(b.displacementMap.channel),emissiveMapUv:yt&&m(b.emissiveMap.channel),metalnessMapUv:kt&&m(b.metalnessMap.channel),roughnessMapUv:$e&&m(b.roughnessMap.channel),anisotropyMapUv:Te&&m(b.anisotropyMap.channel),clearcoatMapUv:k&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:N&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&m(b.diffuseRoughnessMap.channel),iridescenceMapUv:he&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(b.sheenRoughnessMap.channel),specularMapUv:ie&&m(b.specularMap.channel),specularColorMapUv:Ce&&m(b.specularColorMap.channel),specularIntensityMapUv:X&&m(b.specularIntensityMap.channel),transmissionMapUv:ge&&m(b.transmissionMap.channel),thicknessMapUv:pe&&m(b.thicknessMap.channel),alphaMapUv:ve&&m(b.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(pt||Sn),vertexNormals:!!T.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!T.attributes.uv&&(Me||ve),fog:!!w,useFog:b.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||T.attributes.normal===void 0&&pt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:j,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:L.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:Me&&b.map.isVideoTexture===!0&&It.getTransfer(b.map.colorSpace)===Wt,decodeVideoTextureEmissive:yt&&b.emissiveMap.isVideoTexture===!0&&It.getTransfer(b.emissiveMap.colorSpace)===Wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===bn,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Je&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&b.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function v(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let z in b.defines)E.push(z),E.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(p(E,b),g(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function p(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function g(b,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),b.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),b.push(r.mask)}function x(b){let E=f[b.type],z;if(E){let R=ia[E];z=Qh.clone(R.uniforms)}else z=b.uniforms;return z}function _(b,E){let z=u.get(E);return z!==void 0?++z.usedTimes:(z=new Fb(n,E,b,a),c.push(z),u.set(E,z)),z}function y(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function M(b){s.remove(b)}function S(){s.dispose()}return{getParameters:h,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:S}}function kb(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let s=n.get(r);return s===void 0&&(s={},n.set(r,s)),s}function i(r){n.delete(r)}function a(r,s,l){n.get(r)[s]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:o}}function Vb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function bp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _p(){let n=[],e=0,t=[],i=[],a=[];function o(){e=0,t.length=0,i.length=0,a.length=0}function r(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function s(f,m,h,v,p,g){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:m,material:h,materialVariant:r(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},n[e]=x):(x.id=f.id,x.object=f,x.geometry=m,x.material=h,x.materialVariant=r(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=p,x.group=g),e++,x}function l(f,m,h,v,p,g,x){x.reversedDepth===!0&&(p=-p);let _=s(f,m,h,v,p,g);h.transmission>0?i.push(_):h.transparent===!0?a.push(_):t.push(_)}function c(f,m,h,v,p,g){let x=s(f,m,h,v,p,g);h.transmission>0?i.unshift(x):h.transparent===!0?a.unshift(x):t.unshift(x)}function u(f,m){t.length>1&&t.sort(f||Vb),i.length>1&&i.sort(m||bp),a.length>1&&a.sort(m||bp)}function d(){for(let f=e,m=n.length;f<m;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:a,init:o,push:l,unshift:c,finish:d,sort:u}}function Gb(){let n=new WeakMap;function e(i,a){let o=n.get(i),r;return o===void 0?(r=new _p,n.set(i,[r])):a>=o.length?(r=new _p,o.push(r)):r=o[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Hb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Oe};break;case"SpotLight":t={position:new W,direction:new W,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function Wb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qb=0;function jb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xb(n){let e=new Hb,t=Wb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let a=new W,o=new rt,r=new rt;function s(c){let u=0,d=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let m=0,h=0,v=0,p=0,g=0,x=0,_=0,y=0,M=0,S=0,b=0,E=0,z=0,R=0;c.sort(jb);for(let L=0,w=c.length;L<w;L++){let T=c[L],A=T.color,C=T.intensity,U=T.distance,H=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===$a?H=T.shadow.map.texture:H=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=A.r*C,d+=A.g*C,f+=A.b*C;else if(T.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(T.sh.coefficients[P],C);R++}else if(T.isSunLight){let P=e.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,V=t.get(T);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[h]=V,i.sunShadowMap[h]=H;let j=F.getViewportCount();for(let Y=0;Y<j;Y++)i.sunShadowMatrix[v+Y]=F.getMatrix(Y),i.sunShadowCascade[v+Y]=F._cascadeData[Y];v+=j,h++}i.sun[m]=P,m++}else if(T.isDirectionalLight){let P=e.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,V=t.get(T);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=T.shadow.matrix,M++}i.directional[p]=P,p++}else if(T.isSpotLight){let P=e.get(T);P.position.setFromMatrixPosition(T.matrixWorld),P.color.copy(A).multiplyScalar(C),P.distance=U,P.coneCos=Math.cos(T.angle),P.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),P.decay=T.decay,i.spot[x]=P;let F=T.shadow;if(T.map&&(i.spotLightMap[E]=T.map,E++,F.updateMatrices(T),T.castShadow&&z++),i.spotLightMatrix[x]=F.matrix,T.castShadow){let V=t.get(T);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=H,b++}x++}else if(T.isRectAreaLight){let P=e.get(T);P.color.copy(A).multiplyScalar(C),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),i.rectArea[_]=P,_++}else if(T.isPointLight){let P=e.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),P.distance=T.distance,P.decay=T.decay,T.castShadow){let F=T.shadow,V=t.get(T);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,V.shadowCameraNear=F.camera.near,V.shadowCameraFar=F.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=T.shadow.matrix,S++}i.point[g]=P,g++}else if(T.isHemisphereLight){let P=e.get(T);P.skyColor.copy(T.color).multiplyScalar(C),P.groundColor.copy(T.groundColor).multiplyScalar(C),i.hemi[y]=P,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ye.LTC_FLOAT_1,i.rectAreaLTC2=Ye.LTC_FLOAT_2):(i.rectAreaLTC1=Ye.LTC_HALF_1,i.rectAreaLTC2=Ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let D=i.hash;(D.sunLength!==m||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==_||D.hemiLength!==y||D.numSunShadows!==h||D.numDirectionalShadows!==M||D.numPointShadows!==S||D.numSpotShadows!==b||D.numSpotMaps!==E||D.numLightProbes!==R)&&(i.sun.length=m,i.directional.length=p,i.spot.length=x,i.rectArea.length=_,i.point.length=g,i.hemi.length=y,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+E-z,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=R,D.sunLength=m,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=_,D.hemiLength=y,D.numSunShadows=h,D.numDirectionalShadows=M,D.numPointShadows=S,D.numSpotShadows=b,D.numSpotMaps=E,D.numLightProbes=R,i.version=qb++)}function l(c,u){let d=0,f=0,m=0,h=0,v=0,p=0,g=u.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let y=c[x];if(y.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(g),f++}else if(y.isSpotLight){let M=i.spot[h];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(g),h++}else if(y.isRectAreaLight){let M=i.rectArea[v];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),r.identity(),o.copy(y.matrixWorld),o.premultiply(g),r.extractRotation(o),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),v++}else if(y.isPointLight){let M=i.point[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),m++}else if(y.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:s,setupView:l,state:i}}function yp(n){let e=new Xb(n),t=[],i=[],a=[];function o(d){u.camera=d,t.length=0,i.length=0,a.length=0}function r(d){d.isLightProbeGrid?a.push(d):t.push(d)}function s(d){i.push(d)}function l(){e.setup(t),a.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:s}}function Yb(n){let e=new WeakMap;function t(a,o=0){let r=e.get(a),s;return r===void 0?(s=new yp(n),e.set(a,[s])):o>=r.length?(s=new yp(n),r.push(s)):s=r[o],s}function i(){e=new WeakMap}return{get:t,dispose:i}}var Zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jb=`uniform sampler2D shadow_pass;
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
}`,$b=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Kb=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Sp=new rt,Hs=new W,bf=new W;function Qb(n,e,t){let i=new Ki,a=new Xe,o=new Xe,r=new st,s=new ja,l=new dc,c={},u=t.maxTextureSize,d={[ti]:en,[en]:ti,[bn]:bn},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:Zb,fragmentShader:Jb}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new St;h.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new et(h,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Co;let g=this.type;this.render=function(S,b,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===vh&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Co);let z=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),L=n.state;L.setBlending(di),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let w=g!==this.type;w&&b.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(A=>A.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,A=S.length;T<A;T++){let C=S[T],U=C.shadow;if(U===void 0){ht("WebGLShadowMap:",C,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;a.copy(U.mapSize);let H=U.getFrameExtents();a.multiply(H),o.copy(U.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(o.x=Math.floor(u/H.x),a.x=o.x*H.x,U.mapSize.x=o.x),a.y>u&&(o.y=Math.floor(u/H.y),a.y=o.y*H.y,U.mapSize.y=o.y));let P=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=P,U.map===null||w===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Dr){if(C.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Zt(a.x,a.y,{format:$a,type:qn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),U.map.texture.name=C.name+".shadowMap",U.map.depthTexture=new Ma(a.x,a.y,hi),U.map.depthTexture.name=C.name+".shadowMapDepth",U.map.depthTexture.format=ba,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=mn,U.map.depthTexture.magFilter=mn}else C.isPointLight?(U.map=new qs(a.x),U.map.depthTexture=new Ts(a.x,Bi)):(U.map=new Zt(a.x,a.y),U.map.depthTexture=new Ma(a.x,a.y,Bi)),U.map.depthTexture.name=C.name+".shadowMap",U.map.depthTexture.format=ba,this.type===Co?(U.map.depthTexture.compareFunction=P?lf:sf,U.map.depthTexture.minFilter=jt,U.map.depthTexture.magFilter=jt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=mn,U.map.depthTexture.magFilter=mn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==a.x||U.map.height!==a.y)&&U.map.setSize(a.x,a.y);let F=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();C.isPointLight!==!0&&U.updateMatrices(C,E);let V=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:E.layers;for(let j=0;j<F;j++){let Y=U.getCamera(j);if(C.isPointLight){let q=U.camera,ee=U.matrix,te=C.distance||q.far;te!==q.far&&(q.far=te,q.updateProjectionMatrix()),Hs.setFromMatrixPosition(C.matrixWorld),q.position.copy(Hs),bf.copy(q.position),bf.add($b[j]),q.up.copy(Kb[j]),q.lookAt(bf),q.updateMatrixWorld(),ee.makeTranslation(-Hs.x,-Hs.y,-Hs.z),Sp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Sp,q.coordinateSystem,q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,j),n.clear();else{j===0&&(n.setRenderTarget(U.map),n.clear());let q=U.getViewport(j);r.set(o.x*q.x,o.y*q.y,o.x*q.z,o.y*q.w),L.viewport(r)}i=U.getFrustum(j),y(b,E,Y,C,V,this.type)}U.isPointLightShadow!==!0&&this.type===Dr&&x(U,E),U.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(z,R,D)};function x(S,b){let E=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new Zt(a.x,a.y,{format:$a,type:qn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(b,null,E,f,v,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(b,null,E,m,v,null)}function _(S,b,E,z){let R=null,D=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=E.isPointLight===!0?l:s,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=R.uuid,w=b.uuid,T=c[L];T===void 0&&(T={},c[L]=T);let A=T[w];A===void 0&&(A=R.clone(),T[w]=A,b.addEventListener("dispose",M)),R=A}if(R.visible=b.visible,R.wireframe=b.wireframe,z===Dr?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:d[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=n.properties.get(R);L.light=E}return R}function y(S,b,E,z,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Dr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let T=e.update(S),A=S.material;if(Array.isArray(A)){let C=T.groups;for(let U=0,H=C.length;U<H;U++){let P=C[U],F=A[P.materialIndex];if(F&&F.visible){let V=_(S,F,z,D);S.onBeforeShadow(n,S,b,E,T,V,P),n.renderBufferDirect(E,null,T,V,S,P),S.onAfterShadow(n,S,b,E,T,V,P)}}}else if(A.visible){let C=_(S,A,z,D);S.onBeforeShadow(n,S,b,E,T,C,null),n.renderBufferDirect(E,null,T,C,S,null),S.onAfterShadow(n,S,b,E,T,C,null)}}let w=S.children;for(let T=0,A=w.length;T<A;T++)y(w[T],b,E,z,R,D)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let z=c[E],R=S.target.uuid;R in z&&(z[R].dispose(),delete z[R])}}}function e_(n,e){function t(){let X=!1,ge=new st,pe=null,ue=new st(0,0,0,0);return{setMask:function(ve){pe!==ve&&!X&&(n.colorMask(ve,ve,ve,ve),pe=ve)},setLocked:function(ve){X=ve},setClear:function(ve,we,Fe,Je,Se){Se===!0&&(ve*=Je,we*=Je,Fe*=Je),ge.set(ve,we,Fe,Je),ue.equals(ge)===!1&&(n.clearColor(ve,we,Fe,Je),ue.copy(ge))},reset:function(){X=!1,pe=null,ue.set(-1,0,0,0)}}}function i(){let X=!1,ge=!1,pe=null,ue=null,ve=null;return{setReversed:function(we){if(ge!==we){let Fe=e.get("EXT_clip_control");we?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ge=we;let Je=ve;ve=null,this.setClear(Je)}},getReversed:function(){return ge},setTest:function(we){we?de(n.DEPTH_TEST):K(n.DEPTH_TEST)},setMask:function(we){pe!==we&&!X&&(n.depthMask(we),pe=we)},setFunc:function(we){if(ge&&(we=Zh[we]),ue!==we){switch(we){case Yl:n.depthFunc(n.NEVER);break;case Zl:n.depthFunc(n.ALWAYS);break;case Jl:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case $l:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case Ql:n.depthFunc(n.GREATER);break;case ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=we}},setLocked:function(we){X=we},setClear:function(we){ve!==we&&(ve=we,ge&&(we=1-we),n.clearDepth(we))},reset:function(){X=!1,pe=null,ue=null,ve=null,ge=!1}}}function a(){let X=!1,ge=null,pe=null,ue=null,ve=null,we=null,Fe=null,Je=null,Se=null;return{setTest:function(je){X||(je?de(n.STENCIL_TEST):K(n.STENCIL_TEST))},setMask:function(je){ge!==je&&!X&&(n.stencilMask(je),ge=je)},setFunc:function(je,ut,Ne){(pe!==je||ue!==ut||ve!==Ne)&&(n.stencilFunc(je,ut,Ne),pe=je,ue=ut,ve=Ne)},setOp:function(je,ut,Ne){(we!==je||Fe!==ut||Je!==Ne)&&(n.stencilOp(je,ut,Ne),we=je,Fe=ut,Je=Ne)},setLocked:function(je){X=je},setClear:function(je){Se!==je&&(n.clearStencil(je),Se=je)},reset:function(){X=!1,ge=null,pe=null,ue=null,ve=null,we=null,Fe=null,Je=null,Se=null}}}let o=new t,r=new i,s=new a,l={},c=new WeakMap,u={},d={},f={},m=new WeakMap,h=[],v=null,p=!1,g=null,x=null,_=null,y=null,M=null,S=null,b=null,E=new Oe(0,0,0),z=0,R=!1,D=null,L=null,w=null,T=null,A=null,C=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(P)[1]),U=H>=1):P.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),U=H>=2);let F=null,V={},j=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),q=new st().fromArray(j),ee=new st().fromArray(Y);function te(X,ge,pe,ue){let ve=new Uint8Array(4),we=n.createTexture();n.bindTexture(X,we),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<pe;Fe++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(ge+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return we}let be={};be[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),s.setClear(0),de(n.DEPTH_TEST),r.setFunc(_r),dt(!1),pt(Vu),de(n.CULL_FACE),Be(di);function de(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function K(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function ce(X,ge){return f[X]!==ge?(n.bindFramebuffer(X,ge),f[X]=ge,X===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ge),X===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function Me(X,ge){let pe=h,ue=!1;if(X){pe=m.get(ge),pe===void 0&&(pe=[],m.set(ge,pe));let ve=X.textures;if(pe.length!==ve.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Fe=ve.length;we<Fe;we++)pe[we]=n.COLOR_ATTACHMENT0+we;pe.length=ve.length,ue=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,ue=!0);ue&&n.drawBuffers(pe)}function Ae(X){return v!==X?(n.useProgram(X),v=X,!0):!1}let Pe={[Ro]:n.FUNC_ADD,[xh]:n.FUNC_SUBTRACT,[bh]:n.FUNC_REVERSE_SUBTRACT};Pe[_h]=n.MIN,Pe[yh]=n.MAX;let ye={[Ac]:n.ZERO,[Oi]:n.ONE,[Sh]:n.SRC_COLOR,[qu]:n.SRC_ALPHA,[Ch]:n.SRC_ALPHA_SATURATE,[Th]:n.DST_COLOR,[wh]:n.DST_ALPHA,[Mh]:n.ONE_MINUS_SRC_COLOR,[Ta]:n.ONE_MINUS_SRC_ALPHA,[Eh]:n.ONE_MINUS_DST_COLOR,[Ah]:n.ONE_MINUS_DST_ALPHA,[Rh]:n.CONSTANT_COLOR,[Ph]:n.ONE_MINUS_CONSTANT_COLOR,[Ih]:n.CONSTANT_ALPHA,[Lh]:n.ONE_MINUS_CONSTANT_ALPHA};function Be(X,ge,pe,ue,ve,we,Fe,Je,Se,je){if(X===di){p===!0&&(K(n.BLEND),p=!1);return}if(p===!1&&(de(n.BLEND),p=!0),X!==Aa){if(X!==g||je!==R){if((x!==Ro||M!==Ro)&&(n.blendEquation(n.FUNC_ADD),x=Ro,M=Ro),je)switch(X){case Nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gu:n.blendFunc(n.ONE,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:mt("WebGLState: Invalid blending: ",X);break}else switch(X){case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hu:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wu:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",X);break}_=null,y=null,S=null,b=null,E.set(0,0,0),z=0,g=X,R=je}return}ve=ve||ge,we=we||pe,Fe=Fe||ue,(ge!==x||ve!==M)&&(n.blendEquationSeparate(Pe[ge],Pe[ve]),x=ge,M=ve),(pe!==_||ue!==y||we!==S||Fe!==b)&&(n.blendFuncSeparate(ye[pe],ye[ue],ye[we],ye[Fe]),_=pe,y=ue,S=we,b=Fe),(Je.equals(E)===!1||Se!==z)&&(n.blendColor(Je.r,Je.g,Je.b,Se),E.copy(Je),z=Se),g=X,R=!1}function ke(X,ge){X.side===bn?K(n.CULL_FACE):de(n.CULL_FACE);let pe=X.side===en;ge&&(pe=!pe),dt(pe),X.blending===Nr&&X.transparent===!1?Be(di):Be(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),o.setMask(X.colorWrite);let ue=X.stencilWrite;s.setTest(ue),ue&&(s.setMask(X.stencilWriteMask),s.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),s.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),yt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):K(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(X){D!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),D=X)}function pt(X){X!==mh?(de(n.CULL_FACE),X!==L&&(X===Vu?n.cullFace(n.BACK):X===gh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):K(n.CULL_FACE),L=X}function Ht(X){X!==w&&(U&&n.lineWidth(X),w=X)}function yt(X,ge,pe){X?(de(n.POLYGON_OFFSET_FILL),(T!==ge||A!==pe)&&(T=ge,A=pe,r.getReversed()&&(ge=-ge,pe=-pe),n.polygonOffset(ge,pe))):K(n.POLYGON_OFFSET_FILL)}function kt(X){X?de(n.SCISSOR_TEST):K(n.SCISSOR_TEST)}function $e(X){X===void 0&&(X=n.TEXTURE0+C-1),F!==X&&(n.activeTexture(X),F=X)}function Sn(X,ge,pe){pe===void 0&&(F===null?pe=n.TEXTURE0+C-1:pe=F);let ue=V[pe];ue===void 0&&(ue={type:void 0,texture:void 0},V[pe]=ue),(ue.type!==X||ue.texture!==ge)&&(F!==pe&&(n.activeTexture(pe),F=pe),n.bindTexture(X,ge||be[X]),ue.type=X,ue.texture=ge)}function $(){let X=V[F];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Xt(){try{n.compressedTexImage2D(...arguments)}catch(X){mt("WebGLState:",X)}}function Ft(){try{n.compressedTexImage3D(...arguments)}catch(X){mt("WebGLState:",X)}}function Lt(){try{n.texSubImage2D(...arguments)}catch(X){mt("WebGLState:",X)}}function Z(){try{n.texSubImage3D(...arguments)}catch(X){mt("WebGLState:",X)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(X){mt("WebGLState:",X)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(X){mt("WebGLState:",X)}}function Te(){try{n.texStorage2D(...arguments)}catch(X){mt("WebGLState:",X)}}function k(){try{n.texStorage3D(...arguments)}catch(X){mt("WebGLState:",X)}}function N(){try{n.texImage2D(...arguments)}catch(X){mt("WebGLState:",X)}}function Q(){try{n.texImage3D(...arguments)}catch(X){mt("WebGLState:",X)}}function ae(X){return d[X]!==void 0?d[X]:n.getParameter(X)}function he(X,ge){d[X]!==ge&&(n.pixelStorei(X,ge),d[X]=ge)}function le(X){q.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),q.copy(X))}function Ee(X){ee.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),ee.copy(X))}function re(X,ge){let pe=c.get(ge);pe===void 0&&(pe=new WeakMap,c.set(ge,pe));let ue=pe.get(X);ue===void 0&&(ue=n.getUniformBlockIndex(ge,X.name),n.uniformBlockBinding(ge,ue,ue),pe.set(X,ue))}function ie(X,ge,pe){let ve=c.get(ge).get(X);l[ve]!==pe&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,pe),l[ve]=pe)}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,V={},f={},l={},m=new WeakMap,h=[],v=null,p=!1,g=null,x=null,_=null,y=null,M=null,S=null,b=null,E=new Oe(0,0,0),z=0,R=!1,D=null,L=null,w=null,T=null,A=null,q.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),s.reset()}return{buffers:{color:o,depth:r,stencil:s},enable:de,disable:K,bindFramebuffer:ce,drawBuffers:Me,useProgram:Ae,setBlending:Be,setMaterial:ke,setFlipSided:dt,setCullFace:pt,setLineWidth:Ht,setPolygonOffset:yt,setScissorTest:kt,activeTexture:$e,bindTexture:Sn,unbindTexture:$,compressedTexImage2D:Xt,compressedTexImage3D:Ft,texImage2D:N,texImage3D:Q,pixelStorei:he,getParameter:ae,updateUBOMapping:re,uniformBlockBinding:ie,texStorage2D:Te,texStorage3D:k,texSubImage2D:Lt,texSubImage3D:Z,compressedTexSubImage2D:ze,compressedTexSubImage3D:De,scissor:le,viewport:Ee,reset:Ce}}function t_(n,e,t,i,a,o,r){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,u=new WeakMap,d=new Set,f,m=new WeakMap,h=new Set,v=new FinalizationRegistry(k=>h.delete(k)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,N){return p?new OffscreenCanvas(k,N):vs("canvas")}function x(k,N,Q){let ae=1,he=Te(k);if((he.width>Q||he.height>Q)&&(ae=Q/Math.max(he.width,he.height)),ae<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let le=Math.floor(ae*he.width),Ee=Math.floor(ae*he.height);f===void 0&&(f=g(le,Ee));let re=N?g(le,Ee):f;return re.width=le,re.height=Ee,re.getContext("2d").drawImage(k,0,0,le,Ee),ht("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+le+"x"+Ee+")."),re}else return"data"in k&&ht("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),k;return k}function _(k){return k.generateMipmaps}function y(k){n.generateMipmap(k)}function M(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(k,N,Q,ae,he,le=!1){if(k!==null){if(n[k]!==void 0)return n[k];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ee;ae&&(Ee=e.get("EXT_texture_norm16"),Ee||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=N;if(N===n.RED&&(Q===n.FLOAT&&(re=n.R32F),Q===n.HALF_FLOAT&&(re=n.R16F),Q===n.UNSIGNED_BYTE&&(re=n.R8),Q===n.UNSIGNED_SHORT&&Ee&&(re=Ee.R16_EXT),Q===n.SHORT&&Ee&&(re=Ee.R16_SNORM_EXT)),N===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.R8UI),Q===n.UNSIGNED_SHORT&&(re=n.R16UI),Q===n.UNSIGNED_INT&&(re=n.R32UI),Q===n.BYTE&&(re=n.R8I),Q===n.SHORT&&(re=n.R16I),Q===n.INT&&(re=n.R32I)),N===n.RG&&(Q===n.FLOAT&&(re=n.RG32F),Q===n.HALF_FLOAT&&(re=n.RG16F),Q===n.UNSIGNED_BYTE&&(re=n.RG8),Q===n.UNSIGNED_SHORT&&Ee&&(re=Ee.RG16_EXT),Q===n.SHORT&&Ee&&(re=Ee.RG16_SNORM_EXT)),N===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RG8UI),Q===n.UNSIGNED_SHORT&&(re=n.RG16UI),Q===n.UNSIGNED_INT&&(re=n.RG32UI),Q===n.BYTE&&(re=n.RG8I),Q===n.SHORT&&(re=n.RG16I),Q===n.INT&&(re=n.RG32I)),N===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(re=n.RGB16UI),Q===n.UNSIGNED_INT&&(re=n.RGB32UI),Q===n.BYTE&&(re=n.RGB8I),Q===n.SHORT&&(re=n.RGB16I),Q===n.INT&&(re=n.RGB32I)),N===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),Q===n.UNSIGNED_INT&&(re=n.RGBA32UI),Q===n.BYTE&&(re=n.RGBA8I),Q===n.SHORT&&(re=n.RGBA16I),Q===n.INT&&(re=n.RGBA32I)),N===n.RGB&&(Q===n.UNSIGNED_SHORT&&Ee&&(re=Ee.RGB16_EXT),Q===n.SHORT&&Ee&&(re=Ee.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),N===n.RGBA){let ie=le?gs:It.getTransfer(he);Q===n.FLOAT&&(re=n.RGBA32F),Q===n.HALF_FLOAT&&(re=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(re=ie===Wt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Ee&&(re=Ee.RGBA16_EXT),Q===n.SHORT&&Ee&&(re=Ee.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function b(k,N){let Q;return k?N===null||N===Bi||N===Io?Q=n.DEPTH24_STENCIL8:N===hi?Q=n.DEPTH32F_STENCIL8:N===Fr&&(Q=n.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Bi||N===Io?Q=n.DEPTH_COMPONENT24:N===hi?Q=n.DEPTH_COMPONENT32F:N===Fr&&(Q=n.DEPTH_COMPONENT16),Q}function E(k,N){return _(k)===!0||k.isFramebufferTexture&&k.minFilter!==mn&&k.minFilter!==jt?Math.log2(Math.max(N.width,N.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?N.mipmaps.length:1}function z(k){let N=new WeakRef(k);i.get(k).__ref=N,h.add(N),v.register(k,N,N)}function R(k){let N=i.get(k).__ref;N!==void 0&&(h.delete(N),v.unregister(N))}function D(k){w(k.target)}function L(k){T(k.target)}function w(k){k.removeEventListener("dispose",D),R(k),C(k),k.isVideoTexture&&u.delete(k),k.isHTMLTexture&&d.delete(k)}function T(k){k.removeEventListener("dispose",L),R(k),H(k)}function A(){for(let k of h){let N=k.deref();N!==void 0&&(N.isRenderTarget===!0?T(N):w(N))}h.clear(),d.clear()}function C(k){let N=i.get(k);if(N.__webglInit===void 0)return;let Q=k.source,ae=m.get(Q);if(ae){let he=ae[N.__cacheKey];he.usedTimes--,he.usedTimes===0&&U(k),Object.keys(ae).length===0&&m.delete(Q)}i.remove(k)}function U(k){let N=i.get(k);n.deleteTexture(N.__webglTexture);let Q=k.source,ae=m.get(Q);delete ae[N.__cacheKey],r.memory.textures--}function H(k){let N=i.get(k);N.__depthDisposeCallback&&N.__depthDisposeCallback();let Q=k.depthTexture;if(Q&&Q.renderTarget===k&&w(Q),k.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(N.__webglFramebuffer[he]))for(let le=0;le<N.__webglFramebuffer[he].length;le++)n.deleteFramebuffer(N.__webglFramebuffer[he][le]);else n.deleteFramebuffer(N.__webglFramebuffer[he]);N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer[he])}else{if(Array.isArray(N.__webglFramebuffer))for(let he=0;he<N.__webglFramebuffer.length;he++)n.deleteFramebuffer(N.__webglFramebuffer[he]);else n.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&n.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let he=0;he<N.__webglColorRenderbuffer.length;he++)N.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(N.__webglColorRenderbuffer[he]);N.__webglDepthRenderbuffer&&n.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let ae=k.textures;for(let he=0,le=ae.length;he<le;he++){let Ee=i.get(ae[he]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),r.memory.textures--),i.remove(ae[he])}i.remove(k)}let P=0;function F(){P=0}function V(){return P}function j(k){P=k}function Y(){let k=P;return k>=a.maxTextures&&ht("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+a.maxTextures),P+=1,k}function q(k){let N=[];return N.push(k.wrapS),N.push(k.wrapT),N.push(k.wrapR||0),N.push(k.magFilter),N.push(k.minFilter),N.push(k.anisotropy),N.push(k.internalFormat),N.push(k.format),N.push(k.type),N.push(k.generateMipmaps),N.push(k.mipmapsAutoUpdate),N.push(k.premultiplyAlpha),N.push(k.flipY),N.push(k.unpackAlignment),N.push(k.colorSpace),N.join()}function ee(k,N){let Q=i.get(k);if(k.isVideoTexture&&ze(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Q.__version!==k.version){let ae=k.image;if(ae===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(Q,k,N);return}}else k.isExternalTexture&&(Q.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+N)}function te(k,N){let Q=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Q.__version!==k.version){ke(Q,k,N);return}else k.isExternalTexture&&(Q.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+N)}function be(k,N){let Q=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Q.__version!==k.version){ke(Q,k,N);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+N)}function de(k,N){let Q=i.get(k);if(k.version>0&&Q.__version!==k.version){dt(Q,k,N);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+N)}let K={[hn]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[tc]:n.MIRRORED_REPEAT},ce={[mn]:n.NEAREST,[Fh]:n.NEAREST_MIPMAP_NEAREST,[Ns]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[Rc]:n.LINEAR_MIPMAP_NEAREST,[qt]:n.LINEAR_MIPMAP_LINEAR},Me={[kh]:n.NEVER,[cf]:n.ALWAYS,[Vh]:n.LESS,[sf]:n.LEQUAL,[Gh]:n.EQUAL,[lf]:n.GEQUAL,[Hh]:n.GREATER,[Wh]:n.NOTEQUAL};function Ae(k,N){if(N.type===hi&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===jt||N.magFilter===Rc||N.magFilter===Ns||N.magFilter===qt||N.minFilter===jt||N.minFilter===Rc||N.minFilter===Ns||N.minFilter===qt)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,K[N.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,K[N.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,K[N.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,ce[N.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,ce[N.minFilter]),N.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,Me[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===mn||N.minFilter!==Ns&&N.minFilter!==qt||N.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||i.get(N).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,a.getMaxAnisotropy())),i.get(N).__currentAnisotropy=N.anisotropy}}}function Pe(k,N){let Q=!1;k.__webglInit===void 0&&(k.__webglInit=!0,N.addEventListener("dispose",D),z(N));let ae=N.source,he=m.get(ae);he===void 0&&(he={},m.set(ae,he));let le=q(N);if(le!==k.__cacheKey){he[le]===void 0&&(he[le]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Q=!0),he[le].usedTimes++;let Ee=he[k.__cacheKey];Ee!==void 0&&(he[k.__cacheKey].usedTimes--,Ee.usedTimes===0&&U(N)),k.__cacheKey=le,k.__webglTexture=he[le].texture}return Q}function ye(k,N,Q){return Math.floor(Math.floor(k/Q)/N)}function Be(k,N,Q,ae){let le=k.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,N.width,N.height,Q,ae,N.data);else{le.sort((X,ge)=>X.start-ge.start);let Ee=0;for(let X=1;X<le.length;X++){let ge=le[Ee],pe=le[X],ue=ge.start+ge.count,ve=ye(pe.start,N.width,4),we=ye(ge.start,N.width,4);pe.start<=ue+1&&ve===we&&ye(pe.start+pe.count-1,N.width,4)===ve?ge.count=Math.max(ge.count,pe.start+pe.count-ge.start):(++Ee,le[Ee]=pe)}le.length=Ee+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,N.width);for(let X=0,ge=le.length;X<ge;X++){let pe=le[X],ue=Math.floor(pe.start/4),ve=Math.ceil(pe.count/4),we=ue%N.width,Fe=Math.floor(ue/N.width),Je=ve,Se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,we),t.pixelStorei(n.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(n.TEXTURE_2D,0,we,Fe,Je,Se,Q,ae,N.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function ke(k,N,Q){let ae=n.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),N.isData3DTexture&&(ae=n.TEXTURE_3D);let he=Pe(k,N),le=N.source;t.bindTexture(ae,k.__webglTexture,n.TEXTURE0+Q);let Ee=i.get(le);if(le.version!==Ee.__version||he===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let Se=It.getPrimaries(It.workingColorSpace),je=N.colorSpace===ki?null:It.getPrimaries(N.colorSpace),ut=N.colorSpace===ki||Se===je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment);let ie=x(N.image,!1,a.maxTextureSize);ie=De(N,ie);let Ce=o.convert(N.format,N.colorSpace),X=o.convert(N.type),ge=S(N.internalFormat,Ce,X,N.normalized,N.colorSpace,N.isVideoTexture);Ae(ae,N);let pe,ue=N.mipmaps,ve=N.isVideoTexture!==!0,we=Ee.__version===void 0||he===!0,Fe=le.dataReady,Je=E(N,ie);if(N.isDepthTexture)ge=b(N.format===Ea,N.type),we&&(ve?t.texStorage2D(n.TEXTURE_2D,1,ge,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,ge,ie.width,ie.height,0,Ce,X,null));else if(N.isDataTexture)if(ue.length>0){ve&&we&&t.texStorage2D(n.TEXTURE_2D,Je,ge,ue[0].width,ue[0].height);for(let Se=0,je=ue.length;Se<je;Se++)pe=ue[Se],ve?Fe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,pe.width,pe.height,Ce,X,pe.data):t.texImage2D(n.TEXTURE_2D,Se,ge,pe.width,pe.height,0,Ce,X,pe.data);N.generateMipmaps=!1}else ve?(we&&t.texStorage2D(n.TEXTURE_2D,Je,ge,ie.width,ie.height),Fe&&Be(N,ie,Ce,X)):t.texImage2D(n.TEXTURE_2D,0,ge,ie.width,ie.height,0,Ce,X,ie.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){ve&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,ge,ue[0].width,ue[0].height,ie.depth);for(let Se=0,je=ue.length;Se<je;Se++)if(pe=ue[Se],N.format!==Dn)if(Ce!==null)if(ve){if(Fe)if(N.layerUpdates.size>0){let ut=vf(pe.width,pe.height,N.format,N.type);for(let Ne of N.layerUpdates){let wt=pe.data.subarray(Ne*ut/pe.data.BYTES_PER_ELEMENT,(Ne+1)*ut/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,Ne,pe.width,pe.height,1,Ce,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,pe.width,pe.height,ie.depth,Ce,pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,ge,pe.width,pe.height,ie.depth,0,pe.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,pe.width,pe.height,ie.depth,Ce,X,pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,ge,pe.width,pe.height,ie.depth,0,Ce,X,pe.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{ve&&we&&t.texStorage2D(n.TEXTURE_2D,Je,ge,ue[0].width,ue[0].height);for(let Se=0,je=ue.length;Se<je;Se++)pe=ue[Se],N.format!==Dn?Ce!==null?ve?Fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,pe.width,pe.height,Ce,pe.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,ge,pe.width,pe.height,0,pe.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Fe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,pe.width,pe.height,Ce,X,pe.data):t.texImage2D(n.TEXTURE_2D,Se,ge,pe.width,pe.height,0,Ce,X,pe.data)}else if(N.isDataArrayTexture)if(ve){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,ge,ie.width,ie.height,ie.depth),Fe)if(N.layerUpdates.size>0){let Se=vf(ie.width,ie.height,N.format,N.type);for(let je of N.layerUpdates){let ut=ie.data.subarray(je*Se/ie.data.BYTES_PER_ELEMENT,(je+1)*Se/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,je,ie.width,ie.height,1,Ce,X,ut)}N.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ce,X,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ge,ie.width,ie.height,ie.depth,0,Ce,X,ie.data);else if(N.isData3DTexture)ve?(we&&t.texStorage3D(n.TEXTURE_3D,Je,ge,ie.width,ie.height,ie.depth),Fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ce,X,ie.data)):t.texImage3D(n.TEXTURE_3D,0,ge,ie.width,ie.height,ie.depth,0,Ce,X,ie.data);else if(N.isFramebufferTexture){if(we)if(ve)t.texStorage2D(n.TEXTURE_2D,Je,ge,ie.width,ie.height);else{let Se=ie.width,je=ie.height;for(let ut=0;ut<Je;ut++)t.texImage2D(n.TEXTURE_2D,ut,ge,Se,je,0,Ce,X,null),Se>>=1,je>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in n){let Se=n.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),ie.parentNode!==Se){Se.appendChild(ie),d.add(N),Se.onpaint=je=>{let ut=je.changedElements;for(let Ne of d)ut.includes(Ne.image)&&(Ne.needsUpdate=!0)},Se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{let ut=n.RGBA,Ne=n.RGBA,wt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ut,Ne,wt,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ve&&we){let Se=Te(ue[0]);t.texStorage2D(n.TEXTURE_2D,Je,ge,Se.width,Se.height)}for(let Se=0,je=ue.length;Se<je;Se++)pe=ue[Se],ve?Fe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ce,X,pe):t.texImage2D(n.TEXTURE_2D,Se,ge,Ce,X,pe);N.generateMipmaps=!1}else if(ve){if(we){let Se=Te(ie);t.texStorage2D(n.TEXTURE_2D,Je,ge,Se.width,Se.height)}Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,X,ie)}else t.texImage2D(n.TEXTURE_2D,0,ge,Ce,X,ie);_(N)&&N.mipmapsAutoUpdate===!0&&y(ae),Ee.__version=le.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function dt(k,N,Q){if(N.image.length!==6)return;let ae=Pe(k,N),he=N.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+Q);let le=i.get(he);if(he.version!==le.__version||ae===!0){t.activeTexture(n.TEXTURE0+Q);let Ee=It.getPrimaries(It.workingColorSpace),re=N.colorSpace===ki?null:It.getPrimaries(N.colorSpace),ie=N.colorSpace===ki||Ee===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Ce=N.isCompressedTexture||N.image[0].isCompressedTexture,X=N.image[0]&&N.image[0].isDataTexture,ge=[];for(let Ne=0;Ne<6;Ne++)!Ce&&!X?ge[Ne]=x(N.image[Ne],!0,a.maxCubemapSize):ge[Ne]=X?N.image[Ne].image:N.image[Ne],ge[Ne]=De(N,ge[Ne]);let pe=ge[0],ue=o.convert(N.format,N.colorSpace),ve=o.convert(N.type),we=S(N.internalFormat,ue,ve,N.normalized,N.colorSpace),Fe=N.isVideoTexture!==!0,Je=le.__version===void 0||ae===!0,Se=he.dataReady,je=E(N,pe);Ae(n.TEXTURE_CUBE_MAP,N);let ut;if(N.isDepthTexture){if(we=b(N.format===Ea,N.type),Je)if(Fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,we,pe.width,pe.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,pe.width,pe.height,0,ue,ve,null)}else if(Ce){Fe&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,je,we,pe.width,pe.height);for(let Ne=0;Ne<6;Ne++){ut=ge[Ne].mipmaps;for(let wt=0;wt<ut.length;wt++){let at=ut[wt];N.format!==Dn?ue!==null?Fe?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt,0,0,at.width,at.height,ue,at.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt,we,at.width,at.height,0,at.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt,0,0,at.width,at.height,ue,ve,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt,we,at.width,at.height,0,ue,ve,at.data)}}}else{if(ut=N.mipmaps,Fe&&Je){ut.length>0&&je++;let Ne=Te(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,je,we,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(X){Fe?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ge[Ne].width,ge[Ne].height,ue,ve,ge[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,ge[Ne].width,ge[Ne].height,0,ue,ve,ge[Ne].data);for(let wt=0;wt<ut.length;wt++){let gt=ut[wt].image[Ne].image;Fe?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt+1,0,0,gt.width,gt.height,ue,ve,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt+1,we,gt.width,gt.height,0,ue,ve,gt.data)}}else{Fe?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ue,ve,ge[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,ue,ve,ge[Ne]);for(let wt=0;wt<ut.length;wt++){let at=ut[wt];Fe?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt+1,0,0,ue,ve,at.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt+1,we,ue,ve,at.image[Ne])}}}_(N)&&N.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),le.__version=he.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function pt(k,N,Q,ae,he,le){let Ee=o.convert(Q.format,Q.colorSpace),re=o.convert(Q.type),ie=S(Q.internalFormat,Ee,re,Q.normalized,Q.colorSpace),Ce=i.get(N),X=i.get(Q);if(X.__renderTarget=N,!Ce.__hasExternalTextures){let ge=Math.max(1,N.width>>le),pe=Math.max(1,N.height>>le);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,le,ie,ge,pe,N.depth,0,Ee,re,null):t.texImage2D(he,le,ie,ge,pe,0,Ee,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),Z(N)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,he,X.__webglTexture,0,Lt(N)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,he,X.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(k,N,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,k),N.depthBuffer){let ae=N.depthTexture,he=ae&&ae.isDepthTexture?ae.type:null,le=b(N.stencilBuffer,he),Ee=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Z(N)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(N),le,N.width,N.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(N),le,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,le,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,k)}else{let ae=N.textures;for(let he=0;he<ae.length;he++){let le=ae[he],Ee=o.convert(le.format,le.colorSpace),re=o.convert(le.type),ie=S(le.internalFormat,Ee,re,le.normalized,le.colorSpace);Z(N)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(N),ie,N.width,N.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(N),ie,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,ie,N.width,N.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(k,N,Q){let ae=N.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(N.depthTexture);he.__renderTarget=N;let le=ae?N.depthTexture.image[0]:N.depthTexture.image;(!he.__webglTexture||le.width!==N.width||le.height!==N.height)&&(le.width=N.width,le.height=N.height,N.depthTexture.needsUpdate=!0),ae?de(N.depthTexture,0):ee(N.depthTexture,0);let Ee=he.__webglTexture,re=Lt(N),ie=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,Ce=N.depthTexture.format===Ea?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(N.depthTexture.format===ba)Z(N)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,ie,Ee,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,ie,Ee,0);else if(N.depthTexture.format===Ea)Z(N)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,ie,Ee,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,ie,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(k){let N=i.get(k),Q=k.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==k.depthTexture){let ae=k.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),ae){let he=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,ae.removeEventListener("dispose",he)};ae.addEventListener("dispose",he),N.__depthDisposeCallback=he}N.__boundDepthTexture=ae}if(k.depthTexture&&!N.__autoAllocateDepthBuffer)if(Q)for(let ae=0;ae<6;ae++)yt(N.__webglFramebuffer[ae],k,ae);else k.texture.mipmaps.length>0?yt(N.__webglFramebuffer[0],k,0):yt(N.__webglFramebuffer,k,0);else if(Q){N.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[ae]),N.__webglDepthbuffer[ae]===void 0)N.__webglDepthbuffer[ae]=n.createRenderbuffer(),Ht(N.__webglDepthbuffer[ae],k,!1);else{let he=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=N.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,le)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=n.createRenderbuffer(),Ht(N.__webglDepthbuffer,k,!1);else{let he=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=N.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(k,N,Q){let ae=i.get(k);N!==void 0&&pt(ae.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&kt(k)}function Sn(k){let N=k.texture,Q=i.get(k),ae=i.get(N);k.addEventListener("dispose",L),z(k);let he=k.textures,le=k.isWebGLCubeRenderTarget===!0,Ee=he.length>1;if(Ee||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=N.version,r.memory.textures++),le){Q.__webglFramebuffer=[];for(let re=0;re<6;re++)if(N.mipmaps.length>0){Q.__webglFramebuffer[re]=[];for(let ie=0;ie<N.mipmaps.length;ie++)Q.__webglFramebuffer[re][ie]=n.createFramebuffer()}else Q.__webglFramebuffer[re]=n.createFramebuffer()}else{if(N.mipmaps.length>0){Q.__webglFramebuffer=[];for(let re=0;re<N.mipmaps.length;re++)Q.__webglFramebuffer[re]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let re=0,ie=he.length;re<ie;re++){let Ce=i.get(he[re]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),r.memory.textures++)}if(k.samples>0&&Z(k)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let re=0;re<he.length;re++){let ie=he[re];Q.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[re]);let Ce=o.convert(ie.format,ie.colorSpace),X=o.convert(ie.type),ge=S(ie.internalFormat,Ce,X,ie.normalized,ie.colorSpace,k.isXRRenderTarget===!0),pe=Lt(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,ge,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,Q.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(Q.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,N);for(let re=0;re<6;re++)if(N.mipmaps.length>0)for(let ie=0;ie<N.mipmaps.length;ie++)pt(Q.__webglFramebuffer[re][ie],k,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,ie);else pt(Q.__webglFramebuffer[re],k,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);_(N)?y(n.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let re=0,ie=he.length;re<ie;re++){let Ce=he[re],X=i.get(Ce),ge=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ge=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,X.__webglTexture),Ae(ge,Ce),pt(Q.__webglFramebuffer,k,Ce,n.COLOR_ATTACHMENT0+re,ge,0),_(Ce)&&y(ge)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(re=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,ae.__webglTexture),Ae(re,N),N.mipmaps.length>0)for(let ie=0;ie<N.mipmaps.length;ie++)pt(Q.__webglFramebuffer[ie],k,N,n.COLOR_ATTACHMENT0,re,ie);else pt(Q.__webglFramebuffer,k,N,n.COLOR_ATTACHMENT0,re,0);_(N)?y(re):N.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&kt(k)}function $(k){let N=k.textures;for(let Q=0,ae=N.length;Q<ae;Q++){let he=N[Q];if(_(he)&&he.mipmapsAutoUpdate===!0){let le=M(k),Ee=i.get(he).__webglTexture;t.bindTexture(le,Ee),y(le),t.unbindTexture()}}}let Xt=[];function Ft(k){if(k.samples>0){if(Z(k)===!1){let N=k.textures,Q=k.width,ae=k.height,he=n.COLOR_BUFFER_BIT,le=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(k),re=N.length>1;if(re)for(let Ce=0;Ce<N.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ce=0;Ce<N.length;Ce++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let X=i.get(N[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,Q,ae,0,0,Q,ae,he,n.NEAREST),l===!0&&(Xt.length=0,Xt.push(n.COLOR_ATTACHMENT0+Ce),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Xt.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Ce=0;Ce<N.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let X=i.get(N[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let N=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[N])}}}function Lt(k){return Math.min(a.maxSamples,k.samples)}function Z(k){let N=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function ze(k){let N=r.render.frame;u.get(k)!==N&&(u.set(k,N),k.update())}function De(k,N){let Q=k.colorSpace,ae=k.format,he=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Q!==_a&&Q!==ki&&(It.getTransfer(Q)===Wt?(ae!==Dn||he!==pn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",Q)),N}function Te(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=F,this.getTextureUnits=V,this.setTextureUnits=j,this.setTexture2D=ee,this.setTexture2DArray=te,this.setTexture3D=be,this.setTextureCube=de,this.rebindTextures=$e,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Z,this.dispose=A}function n_(n,e){function t(i,a=ki){let o,r=It.getTransfer(a);if(i===pn)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===af)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ef)return n.BYTE;if(i===tf)return n.SHORT;if(i===Fr)return n.UNSIGNED_SHORT;if(i===Pc)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===of)return n.ALPHA;if(i===rf)return n.RGB;if(i===Dn)return n.RGBA;if(i===ba)return n.DEPTH_COMPONENT;if(i===Ea)return n.DEPTH_STENCIL;if(i===Ja)return n.RED;if(i===Dc)return n.RED_INTEGER;if(i===$a)return n.RG;if(i===Nc)return n.RG_INTEGER;if(i===Uc)return n.RGBA_INTEGER;if(i===Us||i===Fs||i===zs||i===Os)if(r===Wt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Us)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Os)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Us)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fs)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zs)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Os)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fc||i===zc||i===Oc||i===Bc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Fc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kc||i===Vc||i===Gc||i===Hc||i===Wc||i===Bs||i===qc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===kc||i===Vc)return r===Wt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Gc)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hc)return o.COMPRESSED_R11_EAC;if(i===Wc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Bs)return o.COMPRESSED_RG11_EAC;if(i===qc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jc||i===Xc||i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===Qc||i===e0||i===t0||i===n0||i===i0||i===a0||i===o0)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===jc)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xc)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yc)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zc)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jc)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$c)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===e0)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===t0)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===n0)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===i0)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===a0)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===o0)return r===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===r0||i===s0||i===l0)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===r0)return r===Wt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===s0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===l0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===c0||i===u0||i===ks||i===f0)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===c0)return o.COMPRESSED_RED_RGTC1_EXT;if(i===u0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ks)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===f0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Io?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,Tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Es(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Et({vertexShader:i_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ef=class extends $i{constructor(e,t){super();let i=this,a=null,o=1,r=null,s="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,h=null,v=typeof XRWebGLBinding<"u",p=new Tf,g={},x=t.getContextAttributes(),_=null,y=null,M=[],S=[],b=new Xe,E=null,z=null,R=new $n;R.viewport=new st;let D=new $n;D.viewport=new st;let L=[R,D],w=new wc,T=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=M[q];return ee===void 0&&(ee=new Tr,M[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=M[q];return ee===void 0&&(ee=new Tr,M[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=M[q];return ee===void 0&&(ee=new Tr,M[q]=ee),ee.getHandSpace()};function C(q){let ee=S.indexOf(q.inputSource);if(ee===-1)return;let te=M[ee];te!==void 0&&(te.update(q.inputSource,q.frame,c||r),te.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){a.removeEventListener("select",C),a.removeEventListener("selectstart",C),a.removeEventListener("selectend",C),a.removeEventListener("squeeze",C),a.removeEventListener("squeezestart",C),a.removeEventListener("squeezeend",C),a.removeEventListener("end",U),a.removeEventListener("inputsourceschange",H);for(let q=0;q<M.length;q++){let ee=S[q];ee!==null&&(S[q]=null,M[q].disconnect(ee))}T=null,A=null,p.reset();for(let q in g)delete g[q];if(e.setRenderTarget(_),m=null,f=null,d=null,a=null,y=null,Y.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),z!==null){let q=z.camera;q.fov=z.fov,q.zoom=z.zoom,q.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,i.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,i.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return h},this.getSession=function(){return a},this.setSession=async function(q){if(a=q,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",C),a.addEventListener("selectstart",C),a.addEventListener("selectend",C),a.addEventListener("squeeze",C),a.addEventListener("squeezestart",C),a.addEventListener("squeezeend",C),a.addEventListener("end",U),a.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,be=null,de=null;x.depth&&(de=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=x.stencil?Ea:ba,be=x.stencil?Io:Bi);let K={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:o};d=this.getBinding(),f=d.createProjectionLayer(K),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Zt(f.textureWidth,f.textureHeight,{format:Dn,type:pn,depthTexture:new Ma(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(a,t,te),a.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Zt(m.framebufferWidth,m.framebufferHeight,{format:Dn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(s),Y.setContext(a),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(q){for(let ee=0;ee<q.removed.length;ee++){let te=q.removed[ee],be=S.indexOf(te);be>=0&&(S[be]=null,M[be].disconnect(te))}for(let ee=0;ee<q.added.length;ee++){let te=q.added[ee],be=S.indexOf(te);if(be===-1){for(let K=0;K<M.length;K++)if(K>=S.length){S.push(te),be=K;break}else if(S[K]===null){S[K]=te,be=K;break}if(be===-1)break}let de=M[be];de&&de.connect(te)}}function P(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(a===null)return;let ee=q.near,te=q.far;p.texture!==null&&(p.depthNear>0&&(ee=p.depthNear),p.depthFar>0&&(te=p.depthFar)),w.near=D.near=R.near=ee,w.far=D.far=R.far=te,(T!==w.near||A!==w.far)&&(a.updateRenderState({depthNear:w.near,depthFar:w.far}),T=w.near,A=w.far),w.layers.mask=q.layers.mask|6,R.layers.mask=w.layers.mask&-5,D.layers.mask=w.layers.mask&-3;let be=q.parent,de=w.cameras;P(w,be);for(let K=0;K<de.length;K++)P(de[K],be);w.projectionMatrix.copy(R.projectionMatrix),w.projectionMatrixInverse.copy(R.projectionMatrixInverse),z===null&&q.isPerspectiveCamera&&(z={camera:q,fov:q.fov,zoom:q.zoom}),F(q,w,be)};function F(q,ee,te){te===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(te.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Mr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(w)},this.getCameraTexture=function(q){return g[q]};let V=null;function j(q,ee){if(u=ee.getViewerPose(c||r),h=ee,u!==null){let te=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let be=!1;te.length!==w.cameras.length&&(w.cameras.length=0,be=!0);for(let Me=0;Me<te.length;Me++){let Ae=te[Me],Pe=null;if(m!==null)Pe=m.getViewport(Ae);else{let Be=d.getViewSubImage(f,Ae);Pe=Be.viewport,Me===0&&(e.setRenderTargetTextures(y,Be.colorTexture,Be.depthStencilTexture),e.setRenderTarget(y))}let ye=L[Me];ye===void 0&&(ye=new $n,ye.layers.enable(Me),ye.viewport=new st,L[Me]=ye),ye.matrix.fromArray(Ae.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ae.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Me===0&&(w.matrix.copy(ye.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),be===!0&&w.cameras.push(ye)}let de=a.enabledFeatures;if(de&&de.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Me=d.getDepthInformation(te[0]);Me&&Me.isValid&&Me.texture&&p.init(Me,a.renderState)}if(de&&de.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let Me=0;Me<te.length;Me++){let Ae=te[Me].camera;if(Ae){let Pe=g[Ae];Pe||(Pe=new Es,g[Ae]=Pe);let ye=d.getCameraImage(Ae);Pe.sourceTexture=ye}}}}for(let te=0;te<M.length;te++){let be=S[te],de=M[te];be!==null&&de!==void 0&&de.update(be,ee,c||r)}V&&V(q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),h=null}let Y=new Mp;Y.setAnimationLoop(j),this.setAnimationLoop=function(q){V=q},this.dispose=function(){}}},o_=new rt,Dp=new vt;Dp.set(-1,0,0,0,1,0,0,0,1);function r_(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,pf(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function a(p,g,x,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(p,g):g.isMeshLambertMaterial?(o(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(p,g),d(p,g)):g.isMeshPhongMaterial?(o(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(p,g),f(p,g),g.isMeshPhysicalMaterial&&m(p,g,y)):g.isMeshMatcapMaterial?(o(p,g),h(p,g)):g.isMeshDepthMaterial?o(p,g):g.isMeshDistanceMaterial?(o(p,g),v(p,g)):g.isMeshNormalMaterial?o(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&s(p,g)):g.isPointsMaterial?l(p,g,x,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===en&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===en&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=e.get(g),_=x.envMap,y=x.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Dp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function s(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=_*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function h(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function s_(n,e,t,i){let a={},o={};function r(x,_){let y=_.program;i.uniformBlockBinding(x,y,a[x.id])}function s(x,_){let y=a[x.id];y===void 0&&(h(x),y=l(x),a[x.id]=y,x.addEventListener("dispose",p));let M=_.program;i.updateUBOMapping(x,M);let S=e.render.frame;o[x.id]!==S&&(c(x),o[x.id]=S)}function l(x){let _=n.createBuffer(),y=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(x){let _=a[x.id],y=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,b=y.length;S<b;S++){let E=y[S];if(Array.isArray(E))for(let z=0,R=E.length;z<R;z++)u(E[z],S,z,M);else u(E,S,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,_,y,M){if(f(x,_,y,M)===!0){let S=x.__offset,b=x.value;if(Array.isArray(b)){let E=0;for(let z=0;z<b.length;z++){let R=b[z],D=v(R,!0);d(R,x.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function d(x,_,y){typeof x=="number"||typeof x=="boolean"?_[y]=x:x.isMatrix3?(_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-y),y):x.toArray(_,y)}function f(x,_,y,M){let S=x.value,b=_+"_"+y;if(Array.isArray(S)){M[b]===void 0&&(M[b]=[]);let E=M[b],z=!1;for(let R=0;R<S.length;R++)m(S[R],E,R)===!0&&(z=!0);return z}return m(S,M,b)}function m(x,_,y){if(_[y]===void 0)return typeof x=="number"||typeof x=="boolean"?_[y]=x:ArrayBuffer.isView(x)?_[y]=x.slice():_[y]=x.clone(),!0;{let M=_[y];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return _[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function h(x){let _=x.uniforms,y=0,M=16;for(let b=0,E=_.length;b<E;b++){let z=Array.isArray(_[b])?_[b]:[_[b]];for(let R=0,D=z.length;R<D;R++){let L=z[R],w=Array.isArray(L.value)?L.value:[L.value],T=Array.isArray(_[b])||Array.isArray(L.value),A=y;for(let U=0,H=w.length;U<H;U++){let P=w[U],F=v(P,T),V=y%M,j=V%F.boundary,Y=V+j;y+=j,Y!==0&&M-Y<F.storage&&(y+=M-Y),U===0&&(A=y),y+=F.storage}let C=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new C((y-A)/Float32Array.BYTES_PER_ELEMENT),L.__offset=A}}let S=y%M;return S>0&&(y+=M-S),x.__size=y,x.__cache={},this}function v(x,_){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){let _=x.target;_.removeEventListener("dispose",p),n.deleteBuffer(a[_.id]),delete a[_.id],delete o[_.id]}function g(){for(let x in a)n.deleteBuffer(a[x]);a={},o={}}return{bind:r,update:s,dispose:g}}var l_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),na=null;function c_(){return na===null&&(na=new An(l_,16,16,$a,qn),na.name="DFG_LUT",na.minFilter=jt,na.magFilter=jt,na.wrapS=Ji,na.wrapT=Ji,na.generateMipmaps=!1,na.needsUpdate=!0),na}var m0=class{constructor(e={}){let{canvas:t=jh(),context:i=null,depth:a=!0,stencil:o=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=pn}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=r;let v=m,p=new Set([Uc,Nc,Dc]),g=new Set([pn,Bi,Fr,Io,Ic,Lc]),x=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,S=null,b=[],E=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,L=null,w=null,T=null,A=null;this._outputColorSpace=nn;let C=0,U=0,H=null,P=-1,F=null,V=new st,j=new st,Y=null,q=new Oe(0),ee=0,te=t.width,be=t.height,de=1,K=null,ce=null,Me=new st(0,0,te,be),Ae=new st(0,0,te,be),Pe=!1,ye=new Ki,Be=new rc,ke=!1,dt=!1,pt=new rt,Ht=new W,yt=new st,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function Sn(){return H===null?de:1}let $=i;function Xt(O,J){return t.getContext(O,J)}let Ft,Lt,Z,ze,De,Te,k,N,Q,ae,he,le,Ee,re,ie,Ce,X,ge,pe,ue,ve,we,Fe;try{let O={alpha:!0,depth:a,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),$===null){let J="webgl2";if($=Xt(J,O),$===null)throw Xt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(O){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),mt("WebGLRenderer: "+O.message),O}function Je(){Ft=new _x($),Ft.init(),ve=new n_($,Ft),Lt=new cx($,Ft,e,ve),Z=new e_($,Ft),Lt.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),w=$.createFramebuffer(),T=$.createFramebuffer(),A=$.createFramebuffer(),ze=new Mx($),De=new kb,Te=new t_($,Ft,Z,De,Lt,ve,ze),k=new bx(R),N=new Ag($),we=new sx($,N),Q=new yx($,N,ze,we),ae=new Ax($,Q,N,we,ze),ge=new wx($,Lt,Te),ie=new ux(De),he=new Bb(R,k,Ft,Lt,we,ie),le=new r_(R,De),Ee=new Gb,re=new Yb(Ft),X=new rx(R,k,Z,ae,h,l),Ce=new Qb(R,ae,Lt),Fe=new s_($,ze,Lt,Z),pe=new lx($,Ft,ze),ue=new Sx($,Ft,ze),ze.programs=he.programs,R.capabilities=Lt,R.extensions=Ft,R.properties=De,R.renderLists=Ee,R.shadowMap=Ce,R.state=Z,R.info=ze}v!==pn&&(z=new Ex(v,t.width,t.height,s,a,o));let Se=new Ef(R,$);this.xr=Se,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let O=Ft.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Ft.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(O){O!==void 0&&(de=O,this.setSize(te,be,!1))},this.getSize=function(O){return O.set(te,be)},this.setSize=function(O,J,fe=!0){if(Se.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}te=O,be=J,t.width=Math.floor(O*de),t.height=Math.floor(J*de),fe===!0&&(t.style.width=O+"px",t.style.height=J+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,O,J)},this.getDrawingBufferSize=function(O){return O.set(te*de,be*de).floor()},this.setDrawingBufferSize=function(O,J,fe){te=O,be=J,de=fe,t.width=Math.floor(O*fe),t.height=Math.floor(J*fe),this.setViewport(0,0,O,J)},this.setEffects=function(O){if(v===pn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let J=0;J<O.length;J++)if(O[J].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(V)},this.getViewport=function(O){return O.copy(Me)},this.setViewport=function(O,J,fe,ne){O.isVector4?Me.set(O.x,O.y,O.z,O.w):Me.set(O,J,fe,ne),Z.viewport(V.copy(Me).multiplyScalar(Sn()).round())},this.getScissor=function(O){return O.copy(Ae)},this.setScissor=function(O,J,fe,ne){O.isVector4?Ae.set(O.x,O.y,O.z,O.w):Ae.set(O,J,fe,ne),Z.scissor(j.copy(Ae).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(O){Z.setScissorTest(Pe=O)},this.setOpaqueSort=function(O){K=O},this.setTransparentSort=function(O){ce=O},this.getClearColor=function(O){return O.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(O=!0,J=!0,fe=!0){let ne=0;if(O){let oe=!1;if(H!==null){let Ge=H.texture.format;oe=p.has(Ge)}if(oe){let Ge=H.texture.type,Qe=g.has(Ge),Ve=X.getClearColor(),Ze=X.getClearAlpha(),ot=Ve.r,bt=Ve.g,Rt=Ve.b;Qe?(x[0]=ot,x[1]=bt,x[2]=Rt,x[3]=Ze,$.clearBufferuiv($.COLOR,0,x)):(_[0]=ot,_[1]=bt,_[2]=Rt,_[3]=Ze,$.clearBufferiv($.COLOR,0,_))}else ne|=$.COLOR_BUFFER_BIT}J&&(ne|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(ne|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&$.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),L=O},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),X.dispose(),Ee.dispose(),re.dispose(),Te.dispose(),De.dispose(),k.dispose(),ae.dispose(),Q.dispose(),we.dispose(),Fe.dispose(),he.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",za),Se.removeEventListener("sessionend",gl),Yi.stop()};function je(O){O.preventDefault(),uf("WebGLRenderer: Context Lost."),D=!0}function ut(){uf("WebGLRenderer: Context Restored."),D=!1;let O=ze.autoReset,J=Ce.enabled,fe=Ce.autoUpdate,ne=Ce.needsUpdate,oe=Ce.type;Je(),ze.autoReset=O,Ce.enabled=J,Ce.autoUpdate=fe,Ce.needsUpdate=ne,Ce.type=oe}function Ne(O){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function wt(O){let J=O.target;J.removeEventListener("dispose",wt),at(J)}function at(O){gt(O),De.remove(O)}function gt(O){let J=De.get(O).programs;J!==void 0&&(J.forEach(function(fe){he.releaseProgram(fe)}),O.isShaderMaterial&&he.releaseShaderCache(O))}this.renderBufferDirect=function(O,J,fe,ne,oe,Ge){J===null&&(J=kt);let Qe=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Ve=v1(O,J,fe,ne,oe);Z.setMaterial(ne,Qe);let Ze=fe.index,ot=1;if(ne.wireframe===!0){if(Ze=Q.getWireframeAttribute(fe),Ze===void 0)return;ot=2}let bt=fe.drawRange,Rt=fe.attributes.position,nt=bt.start*ot,Pt=(bt.start+bt.count)*ot;Ge!==null&&(nt=Math.max(nt,Ge.start*ot),Pt=Math.min(Pt,(Ge.start+Ge.count)*ot)),Ze!==null?(nt=Math.max(nt,0),Pt=Math.min(Pt,Ze.count)):Rt!=null&&(nt=Math.max(nt,0),Pt=Math.min(Pt,Rt.count));let Mn=Pt-nt;if(Mn<0||Mn===1/0)return;we.setup(oe,ne,Ve,fe,Ze);let $t,Yt=pe;if(Ze!==null&&($t=N.get(Ze),Yt=ue,Yt.setIndex($t)),oe.isMesh)ne.wireframe===!0?(Z.setLineWidth(ne.wireframeLinewidth*Sn()),Yt.setMode($.LINES)):Yt.setMode($.TRIANGLES);else if(oe.isLine){let Vn=ne.linewidth;Vn===void 0&&(Vn=1),Z.setLineWidth(Vn*Sn()),oe.isLineSegments?Yt.setMode($.LINES):oe.isLineLoop?Yt.setMode($.LINE_LOOP):Yt.setMode($.LINE_STRIP)}else oe.isPoints?Yt.setMode($.POINTS):oe.isSprite&&Yt.setMode($.TRIANGLES);if(oe.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))Yt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Vn=oe._multiDrawStarts,it=oe._multiDrawCounts,Jn=oe._multiDrawCount,Vt=Ze?N.get(Ze).bytesPerElement:1,vo=De.get(ne).currentProgram.getUniforms();for(let Gn=0;Gn<Jn;Gn++)vo.setValue($,"_gl_DrawID",Gn),Yt.render(Vn[Gn]/Vt,it[Gn])}else if(oe.isInstancedMesh)Yt.renderInstances(nt,Mn,oe.count);else if(fe.isInstancedBufferGeometry){let Vn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,it=Math.min(fe.instanceCount,Vn);Yt.renderInstances(nt,Mn,it)}else Yt.render(nt,Mn)};function xi(O,J,fe,ne){L!==null&&O.isNodeMaterial&&L.setObject(ne,O),ke===!0&&ie.setState(O,fe,!1),O.transparent===!0&&O.side===bn&&O.forceSinglePass===!1?(O.side=en,O.needsUpdate=!0,as(O,J,ne),O.side=ti,O.needsUpdate=!0,as(O,J,ne),O.side=bn):as(O,J,ne)}this.compile=function(O,J,fe=null){fe===null&&(fe=O),L!==null&&L.renderStart(O,J,fe),S=re.get(fe),S.init(J),E.push(S),fe.traverseVisible(function(oe){oe.isLight&&oe.layers.test(J.layers)&&(S.pushLight(oe),oe.castShadow&&S.pushShadow(oe))}),O!==fe&&O.traverseVisible(function(oe){oe.isLight&&oe.layers.test(J.layers)&&(S.pushLight(oe),oe.castShadow&&S.pushShadow(oe))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),dt=this.localClippingEnabled,ke=ie.init(this.clippingPlanes,dt),ke===!0&&ie.setGlobalState(this.clippingPlanes,J),L!==null&&Ce.render(S.state.shadowsArray,fe,J);let ne=new Set;return O.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Ge=oe.material;if(Ge)if(Array.isArray(Ge))for(let Qe=0;Qe<Ge.length;Qe++){let Ve=Ge[Qe];xi(Ve,fe,J,oe),ne.add(Ve)}else xi(Ge,fe,J,oe),ne.add(Ge)}),S=E.pop(),L!==null&&L.renderEnd(),ne},this.compileAsync=function(O,J,fe=null){let ne=this.compile(O,J,fe);return new Promise(oe=>{function Ge(){if(ne.forEach(function(Qe){let Ze=De.get(Qe).currentProgram;(Ze===void 0||Ze.isReady())&&ne.delete(Qe)}),ne.size===0){oe(O);return}setTimeout(Ge,10)}Ft.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let Jt=null;function kn(O){Jt&&Jt(O)}function za(){Yi.stop()}function gl(){Yi.start()}let Yi=new Mp;Yi.setAnimationLoop(kn),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(O){Jt=O,Se.setAnimationLoop(O),O===null?Yi.stop():Yi.start()},Se.addEventListener("sessionstart",za),Se.addEventListener("sessionend",gl),this.render=function(O,J){if(J!==void 0&&J.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(O,J);let fe=Se.enabled===!0&&Se.isPresenting===!0,ne=z!==null&&(H===null||fe)&&z.begin(R,H);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(J),J=Se.getCamera()),O.isScene===!0&&O.onBeforeRender(R,O,J,H),S=re.get(O,E.length),S.init(J),S.state.textureUnits=Te.getTextureUnits(),E.push(S),pt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Be.setFromArrayCamera(J):ye.setFromProjectionMatrix(pt,_i,J.reversedDepth),dt=this.localClippingEnabled,ke=ie.init(this.clippingPlanes,dt),M=Ee.get(O,b.length),M.init(),b.push(M),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let Qe=R.xr.getDepthSensingMesh();Qe!==null&&nr(Qe,J,-1/0,R.sortObjects)}nr(O,J,0,R.sortObjects),M.finish(),L!==null&&L.updateLights(S.state.lightsArray),R.sortObjects===!0&&M.sort(K,ce),$e=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,$e&&X.addToRenderList(M,O),this.info.autoReset===!0&&this.info.reset(),ke===!0&&ie.beginShadows();let oe=S.state.shadowsArray;if(Ce.render(oe,O,J),ke===!0&&ie.endShadows(),(ne&&z.hasRenderPass())===!1){let Qe=M.opaque,Ve=M.transmissive;if(S.setupLights(),J.isArrayCamera){let Ze=J.cameras;if(Ve.length>0)for(let ot=0,bt=Ze.length;ot<bt;ot++){let Rt=Ze[ot];vl(Qe,Ve,O,Rt)}$e&&X.render(O);for(let ot=0,bt=Ze.length;ot<bt;ot++){let Rt=Ze[ot];is(M,O,Rt,Rt.viewport)}}else Ve.length>0&&vl(Qe,Ve,O,J),$e&&X.render(O),is(M,O,J)}H!==null&&U===0&&(Te.updateMultisampleRenderTarget(H),Te.updateRenderTargetMipmap(H)),ne&&z.end(R),O.isScene===!0&&O.onAfterRender(R,O,J),we.resetDefaultState(),P=-1,F=null,E.pop(),E.length>0?(S=E[E.length-1],Te.setTextureUnits(S.state.textureUnits),ke===!0&&ie.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,L!==null&&L.renderEnd()};function nr(O,J,fe,ne){if(O.visible===!1)return;if(O.layers.test(J.layers)){if(O.isGroup)fe=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(J);else if(O.isLight)S.pushLight(O),O.castShadow&&S.pushShadow(O);else if(O.isSprite){let Qe=J.isArrayCamera?Be:ye;if(!O.frustumCulled||O.intersectsFrustum(Qe)){ne&&yt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(pt);let Ve=ae.update(O),Ze=O.material;Ze.visible&&M.push(O,Ve,Ze,fe,yt.z,null,J)}}else if(O.isMesh||O.isLine||O.isPoints){let Qe=J.isArrayCamera?Be:ye;if(!O.frustumCulled||O.intersectsFrustum(Qe)){let Ve=ae.update(O),Ze=O.material;if(ne&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),yt.copy(O.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),yt.copy(Ve.boundingSphere.center)),yt.applyMatrix4(O.matrixWorld).applyMatrix4(pt)),Array.isArray(Ze)){let ot=Ve.groups;for(let bt=0,Rt=ot.length;bt<Rt;bt++){let nt=ot[bt],Pt=Ze[nt.materialIndex];Pt&&Pt.visible&&M.push(O,Ve,Pt,fe,yt.z,nt,J)}}else Ze.visible&&M.push(O,Ve,Ze,fe,yt.z,null,J)}}}let Ge=O.children;for(let Qe=0,Ve=Ge.length;Qe<Ve;Qe++)nr(Ge[Qe],J,fe,ne)}function is(O,J,fe,ne){let{opaque:oe,transmissive:Ge,transparent:Qe}=O;S.setupLightsView(fe),ke===!0&&ie.setGlobalState(R.clippingPlanes,fe),ne&&Z.viewport(V.copy(ne)),oe.length>0&&Pi(oe,J,fe),Ge.length>0&&Pi(Ge,J,fe),Qe.length>0&&Pi(Qe,J,fe),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function vl(O,J,fe,ne){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ne.id]===void 0){let nt=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ne.id]=new Zt(1,1,{generateMipmaps:!0,type:nt?qn:pn,minFilter:qt,samples:Math.max(4,Lt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let Ge=S.state.transmissionRenderTarget[ne.id],Qe=ne.viewport||V;Ge.setSize(Qe.z*R.transmissionResolutionScale,Qe.w*R.transmissionResolutionScale);let Ve=R.getRenderTarget(),Ze=R.getActiveCubeFace(),ot=R.getActiveMipmapLevel();R.setRenderTarget(Ge),R.getClearColor(q),ee=R.getClearAlpha(),ee<1&&R.setClearColor(16777215,.5),R.clear(),$e&&X.render(fe);let bt=R.toneMapping;R.toneMapping=Mi;let Rt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),S.setupLightsView(ne),ke===!0&&ie.setGlobalState(R.clippingPlanes,ne),Pi(O,fe,ne),Te.updateMultisampleRenderTarget(Ge),Te.updateRenderTargetMipmap(Ge),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Pt=0,Mn=J.length;Pt<Mn;Pt++){let $t=J[Pt],{object:Yt,geometry:Vn,material:it,group:Jn}=$t;if(it.side===bn&&Yt.layers.test(ne.layers)){let Vt=it.side;it.side=en,it.needsUpdate=!0,Sd(Yt,fe,ne,Vn,it,Jn),it.side=Vt,it.needsUpdate=!0,nt=!0}}nt===!0&&(Te.updateMultisampleRenderTarget(Ge),Te.updateRenderTargetMipmap(Ge))}R.setRenderTarget(Ve,Ze,ot),R.setClearColor(q,ee),Rt!==void 0&&(ne.viewport=Rt),R.toneMapping=bt}function Pi(O,J,fe){let ne=J.isScene===!0?J.overrideMaterial:null;for(let oe=0,Ge=O.length;oe<Ge;oe++){let Qe=O[oe],{object:Ve,geometry:Ze,group:ot}=Qe,bt=Qe.material;bt.allowOverride===!0&&ne!==null&&(bt=ne),Ve.layers.test(fe.layers)&&Sd(Ve,J,fe,Ze,bt,ot)}}function Sd(O,J,fe,ne,oe,Ge){L!==null&&oe.isNodeMaterial&&L.setObject(O,oe),O.onBeforeRender(R,J,fe,ne,oe,Ge),O.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),oe.onBeforeRender(R,J,fe,ne,O,Ge),oe.transparent===!0&&oe.side===bn&&oe.forceSinglePass===!1?(oe.side=en,oe.needsUpdate=!0,R.renderBufferDirect(fe,J,ne,oe,O,Ge),oe.side=ti,oe.needsUpdate=!0,R.renderBufferDirect(fe,J,ne,oe,O,Ge),oe.side=bn):R.renderBufferDirect(fe,J,ne,oe,O,Ge),O.onAfterRender(R,J,fe,ne,oe,Ge)}function Md(O){let J=0;for(let fe of O)fe.texture!==null&&J++;return J}function as(O,J,fe){J.isScene!==!0&&(J=kt);let ne=De.get(O),oe=S.state.lights,Ge=S.state.shadowsArray,Qe=oe.state.version,Ve=he.getParameters(O,oe.state,Ge,J,fe,S.state.lightProbeGridArray),Ze=he.getProgramCacheKey(Ve),ot=ne.programs;ne.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?J.environment:null,ne.fog=J.fog;let bt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;ne.envMap=k.get(O.envMap||ne.environment,bt),ne.envMapRotation=ne.environment!==null&&O.envMap===null?J.environmentRotation:O.envMapRotation,ot===void 0&&(O.addEventListener("dispose",wt),ot=new Map,ne.programs=ot,ne.programVariants=new Map);let Rt=ot.get(Ze);if(Rt!==void 0){if(ne.currentProgram===Rt&&ne.lightsStateVersion===Qe)return Ad(O,Ve),Rt}else Ve.uniforms=he.getUniforms(O),L!==null&&O.isNodeMaterial&&L.build(O,fe,Ve),O.onBeforeCompile(Ve,R),Rt=he.acquireProgram(Ve,Ze),ot.set(Ze,Rt),ne.uniforms=Ve.uniforms;let nt=ne.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(nt.clippingPlanes=ie.uniform),Ad(O,Ve),ne.needsLights=b1(O),ne.lightsStateVersion=Qe,ne.needsLights&&(nt.ambientLightColor.value=oe.state.ambient,nt.lightProbe.value=oe.state.probe,nt.sunLights.value=oe.state.sun,nt.sunLightShadows.value=oe.state.sunShadow,nt.directionalLights.value=oe.state.directional,nt.directionalLightShadows.value=oe.state.directionalShadow,nt.spotLights.value=oe.state.spot,nt.spotLightShadows.value=oe.state.spotShadow,nt.rectAreaLights.value=oe.state.rectArea,nt.ltc_1.value=oe.state.rectAreaLTC1,nt.ltc_2.value=oe.state.rectAreaLTC2,nt.pointLights.value=oe.state.point,nt.pointLightShadows.value=oe.state.pointShadow,nt.hemisphereLights.value=oe.state.hemi,nt.sunShadowMatrix.value=oe.state.sunShadowMatrix,nt.sunShadowCascade.value=oe.state.sunShadowCascade,nt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,nt.spotLightMatrix.value=oe.state.spotLightMatrix,nt.spotLightMap.value=oe.state.spotLightMap,nt.pointShadowMatrix.value=oe.state.pointShadowMatrix),ne.numLightProbeGrids=Md(S.state.lightProbeGridArray),ne.currentProgram=Rt,ne.uniformsList=null,Rt}function g1(O,J,fe,ne,oe){let Ge=De.get(O),Qe=Ge.currentProgram.id+","+ne+","+oe,Ve=Ge.programVariants.get(Qe);return Ve===void 0?(Ve=as(O,J,fe),Ge.programVariants.set(Qe,Ve)):(Ge.currentProgram=Ve,Ge.uniformsList=null,Ge.outputColorSpace=ne,Ge.toneMapping=oe),Ve}function wd(O){if(O.uniformsList===null){let J=O.currentProgram.getUniforms();O.uniformsList=zr.seqWithValue(J.seq,O.uniforms)}return O.uniformsList}function Ad(O,J){let fe=De.get(O);fe.outputColorSpace=J.outputColorSpace,fe.batching=J.batching,fe.batchingColor=J.batchingColor,fe.instancing=J.instancing,fe.instancingColor=J.instancingColor,fe.instancingMorph=J.instancingMorph,fe.skinning=J.skinning,fe.morphTargets=J.morphTargets,fe.morphNormals=J.morphNormals,fe.morphColors=J.morphColors,fe.morphTargetsCount=J.morphTargetsCount,fe.numClippingPlanes=J.numClippingPlanes,fe.numIntersection=J.numClipIntersection,fe.vertexAlphas=J.vertexAlphas,fe.vertexTangents=J.vertexTangents,fe.toneMapping=J.toneMapping}function v1(O,J,fe,ne,oe){J.isScene!==!0&&(J=kt),Te.resetTextureUnits();let Ge=J.fog,Qe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?J.environment:null,Ve=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:It.workingColorSpace,Ze=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,ot=k.get(ne.envMap||Qe,Ze),bt=ne.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,Rt=!!fe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),nt=!!fe.morphAttributes.position,Pt=!!fe.morphAttributes.normal,Mn=!!fe.morphAttributes.color,$t=Mi;ne.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&($t=R.toneMapping);let Yt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Vn=Yt!==void 0?Yt.length:0,it=De.get(ne),Jn=S.state.lights;if(ke===!0&&(dt===!0||O!==F)){let rn=O===F&&ne.id===P;ie.setState(ne,O,rn)}let Vt=!1,vo=!1;ne.version===it.__version?it.needsLights&&it.lightsStateVersion!==Jn.state.version||oe.isBatchedMesh&&it.batching===!1||!oe.isBatchedMesh&&it.batching===!0||oe.isBatchedMesh&&it.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&it.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&it.instancing===!1||!oe.isInstancedMesh&&it.instancing===!0||oe.isSkinnedMesh&&it.skinning===!1||!oe.isSkinnedMesh&&it.skinning===!0||oe.isInstancedMesh&&it.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&it.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&it.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&it.instancingMorph===!1&&oe.morphTexture!==null||it.envMap!==ot||ne.fog===!0&&it.fog!==Ge||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==ie.numPlanes||it.numIntersection!==ie.numIntersection)||it.vertexAlphas!==bt||it.vertexTangents!==Rt||it.morphTargets!==nt||it.morphNormals!==Pt||it.morphColors!==Mn||it.morphTargetsCount!==Vn||it.numLightProbeGrids!==Md(S.state.lightProbeGridArray)?Vt=!0:(it.outputColorSpace!==Ve||it.toneMapping!==$t)&&(vo=!0):(Vt=!0,it.__version=ne.version);let Gn=it.currentProgram;(Vt===!0||vo===!0)&&(Gn=vo===!0?g1(ne,J,oe,Ve,$t):as(ne,J,oe),L&&ne.isNodeMaterial&&L.onUpdateProgram(ne,Gn,it));let xl=!1,Oa=!1,xo=!1,zt=Gn.getUniforms(),zn=it.uniforms;if(Z.useProgram(Gn.program)&&(xl=!0,Oa=!0,xo=!0),ne.id!==P&&(P=ne.id,Oa=!0),xl||F!==O){Z.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),zt.setValue($,"projectionMatrix",O.projectionMatrix),zt.setValue($,"viewMatrix",O.matrixWorldInverse);let Pn=zt.map.cameraPosition;Pn!==void 0&&Pn.setValue($,Ht.setFromMatrixPosition(O.matrixWorld)),Lt.logarithmicDepthBuffer&&zt.setValue($,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&zt.setValue($,"isOrthographic",O.isOrthographicCamera===!0),F!==O&&(F=O,Oa=!0,xo=!0)}if(it.needsLights&&(Jn.state.sunShadowMap.length>0&&zt.setValue($,"sunShadowMap",Jn.state.sunShadowMap,Te),Jn.state.directionalShadowMap.length>0&&zt.setValue($,"directionalShadowMap",Jn.state.directionalShadowMap,Te),Jn.state.spotShadowMap.length>0&&zt.setValue($,"spotShadowMap",Jn.state.spotShadowMap,Te),Jn.state.pointShadowMap.length>0&&zt.setValue($,"pointShadowMap",Jn.state.pointShadowMap,Te)),oe.isSkinnedMesh){zt.setOptional($,oe,"bindMatrix"),zt.setOptional($,oe,"bindMatrixInverse");let rn=oe.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),zt.setValue($,"boneTexture",rn.boneTexture,Te))}oe.isBatchedMesh&&(zt.setOptional($,oe,"batchingTexture"),zt.setValue($,"batchingTexture",oe._matricesTexture,Te),zt.setOptional($,oe,"batchingIdTexture"),zt.setValue($,"batchingIdTexture",oe._indirectTexture,Te),zt.setOptional($,oe,"batchingColorTexture"),oe._colorsTexture!==null&&zt.setValue($,"batchingColorTexture",oe._colorsTexture,Te));let Ii=fe.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&ge.update(oe,fe,Gn),(Oa||it.receiveShadow!==oe.receiveShadow)&&(it.receiveShadow=oe.receiveShadow,zt.setValue($,"receiveShadow",oe.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&J.environment!==null&&(zn.envMapIntensity.value=J.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=c_()),Oa){if(zt.setValue($,"toneMappingExposure",R.toneMappingExposure),it.needsLights&&x1(zn,xo),Ge&&ne.fog===!0&&le.refreshFogUniforms(zn,Ge),le.refreshMaterialUniforms(zn,ne,de,be,S.state.transmissionRenderTarget[O.id]),it.needsLights&&it.numLightProbeGrids>0){let rn=y,Pn=0;for(let fa of S.state.lightProbeGridArray)fa.texture!==null&&(rn.textures[Pn]=fa.texture,rn.min[Pn]=fa.boundingBox.min,rn.max[Pn]=fa.boundingBox.max,rn.resolution[Pn]=fa.resolution,Pn++);for(let fa in rn)rn[fa].length=Pn;zn.probesSH.value=rn.textures,zn.probesMin.value=rn.min,zn.probesMax.value=rn.max,zn.probesResolution.value=rn.resolution}zr.upload($,wd(it),zn,Te)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(zr.upload($,wd(it),zn,Te),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&zt.setValue($,"center",oe.center),zt.setValue($,"modelViewMatrix",oe.modelViewMatrix),zt.setValue($,"normalMatrix",oe.normalMatrix),zt.setValue($,"modelMatrix",oe.matrixWorld),ne.uniformsGroups!==void 0){let rn=ne.uniformsGroups;for(let Pn=0,fa=rn.length;Pn<fa;Pn++){let Ed=rn[Pn];Fe.update(Ed,Gn),Fe.bind(Ed,Gn)}}return Gn}function x1(O,J){O.ambientLightColor.needsUpdate=J,O.lightProbe.needsUpdate=J,O.sunLights.needsUpdate=J,O.sunLightShadows.needsUpdate=J,O.directionalLights.needsUpdate=J,O.directionalLightShadows.needsUpdate=J,O.pointLights.needsUpdate=J,O.pointLightShadows.needsUpdate=J,O.spotLights.needsUpdate=J,O.spotLightShadows.needsUpdate=J,O.rectAreaLights.needsUpdate=J,O.hemisphereLights.needsUpdate=J}function b1(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(O,J,fe){let ne=De.get(O);ne.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),De.get(O.texture).__webglTexture=J,De.get(O.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:fe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,J){let fe=De.get(O);fe.__webglFramebuffer=J,fe.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(O,J=0,fe=0){H=O,C=J,U=fe;let ne=null,oe=!1,Ge=!1;if(O){let Ve=De.get(O);if(Ve.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer($.FRAMEBUFFER,Ve.__webglFramebuffer),V.copy(O.viewport),j.copy(O.scissor),Y=O.scissorTest,Z.viewport(V),Z.scissor(j),Z.setScissorTest(Y),P=-1;return}else if(Ve.__webglFramebuffer===void 0)Te.setupRenderTarget(O);else if(Ve.__hasExternalTextures)Te.rebindTextures(O,De.get(O.texture).__webglTexture,De.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let bt=O.depthTexture;if(Ve.__boundDepthTexture!==bt){if(bt!==null&&De.has(bt)&&(O.width!==bt.image.width||O.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(O)}}let Ze=O.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ge=!0);let ot=De.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(ot[J])?ne=ot[J][fe]:ne=ot[J],oe=!0):O.samples>0&&Te.useMultisampledRTT(O)===!1?ne=De.get(O).__webglMultisampledFramebuffer:Array.isArray(ot)?ne=ot[fe]:ne=ot,V.copy(O.viewport),j.copy(O.scissor),Y=O.scissorTest}else V.copy(Me).multiplyScalar(de).floor(),j.copy(Ae).multiplyScalar(de).floor(),Y=Pe;if(fe!==0&&(ne=w),Z.bindFramebuffer($.FRAMEBUFFER,ne)&&Z.drawBuffers(O,ne),Z.viewport(V),Z.scissor(j),Z.setScissorTest(Y),oe){let Ve=De.get(O.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ve.__webglTexture,fe)}else if(Ge){let Ve=J;for(let Ze=0;Ze<O.textures.length;Ze++){let ot=De.get(O.textures[Ze]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ze,ot.__webglTexture,fe,Ve)}}else if(O!==null&&fe!==0){let Ve=De.get(O.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ve.__webglTexture,fe)}P=-1};function Td(O){let J=De.get(O);return(J.__readFormat!==O.format||J.__readType!==O.type)&&(J.__readFormat=O.format,J.__readType=O.type,J.__formatReadable=Lt.textureFormatReadable(O.format),J.__typeReadable=Lt.textureTypeReadable(O.type)),J}this.readRenderTargetPixels=function(O,J,fe,ne,oe,Ge,Qe,Ve=0){if(!(O&&O.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=De.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ze=Ze[Qe],Array.isArray(Ze)&&(Ze=Ze[0])),Ze){Z.bindFramebuffer($.FRAMEBUFFER,Ze);try{let ot=O.textures[Ve],bt=ot.format,Rt=ot.type;O.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ve);let nt=Td(ot);if(nt.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=O.width-ne&&fe>=0&&fe<=O.height-oe&&$.readPixels(J,fe,ne,oe,ve.convert(bt),ve.convert(Rt),Ge)}finally{let ot=H!==null?De.get(H).__webglFramebuffer:null;Z.bindFramebuffer($.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(O,J,fe,ne,oe,Ge,Qe,Ve=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=De.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ze=Ze[Qe],Array.isArray(Ze)&&(Ze=Ze[0])),Ze)if(J>=0&&J<=O.width-ne&&fe>=0&&fe<=O.height-oe){Z.bindFramebuffer($.FRAMEBUFFER,Ze);let ot=O.textures[Ve],bt=ot.format,Rt=ot.type;O.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ve);let nt=Td(ot);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Pt),$.bufferData($.PIXEL_PACK_BUFFER,Ge.byteLength,$.STREAM_READ),$.readPixels(J,fe,ne,oe,ve.convert(bt),ve.convert(Rt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Mn=H!==null?De.get(H).__webglFramebuffer:null;Z.bindFramebuffer($.FRAMEBUFFER,Mn);let $t=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Yh($,$t,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Pt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ge),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Pt),$.deleteSync($t),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,J=null,fe=0){let ne=Math.pow(2,-fe),oe=Math.floor(O.image.width*ne),Ge=Math.floor(O.image.height*ne),Qe=J!==null?J.x:0,Ve=J!==null?J.y:0;Te.setTexture2D(O,0),$.copyTexSubImage2D($.TEXTURE_2D,fe,0,0,Qe,Ve,oe,Ge),Z.unbindTexture()},this.copyTextureToTexture=function(O,J,fe=null,ne=null,oe=0,Ge=0){let Qe,Ve,Ze,ot,bt,Rt,nt,Pt,Mn,$t=O.isCompressedTexture?O.mipmaps[Ge]:O.image;if(fe!==null)Qe=fe.max.x-fe.min.x,Ve=fe.max.y-fe.min.y,Ze=fe.isBox3?fe.max.z-fe.min.z:1,ot=fe.min.x,bt=fe.min.y,Rt=fe.isBox3?fe.min.z:0;else{let zt=Math.pow(2,-oe);Qe=Math.floor($t.width*zt),Ve=Math.floor($t.height*zt),O.isDataArrayTexture?Ze=$t.depth:O.isData3DTexture?Ze=Math.floor($t.depth*zt):Ze=1,ot=0,bt=0,Rt=0}ne!==null?(nt=ne.x,Pt=ne.y,Mn=ne.z):(nt=0,Pt=0,Mn=0);let Yt=ve.convert(J.format),Vn=ve.convert(J.type),it;J.isData3DTexture?(Te.setTexture3D(J,0),it=$.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Te.setTexture2DArray(J,0),it=$.TEXTURE_2D_ARRAY):(Te.setTexture2D(J,0),it=$.TEXTURE_2D),Z.activeTexture($.TEXTURE0),Z.pixelStorei($.UNPACK_FLIP_Y_WEBGL,J.flipY),Z.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Z.pixelStorei($.UNPACK_ALIGNMENT,J.unpackAlignment);let Jn=Z.getParameter($.UNPACK_ROW_LENGTH),Vt=Z.getParameter($.UNPACK_IMAGE_HEIGHT),vo=Z.getParameter($.UNPACK_SKIP_PIXELS),Gn=Z.getParameter($.UNPACK_SKIP_ROWS),xl=Z.getParameter($.UNPACK_SKIP_IMAGES);Z.pixelStorei($.UNPACK_ROW_LENGTH,$t.width),Z.pixelStorei($.UNPACK_IMAGE_HEIGHT,$t.height),Z.pixelStorei($.UNPACK_SKIP_PIXELS,ot),Z.pixelStorei($.UNPACK_SKIP_ROWS,bt),Z.pixelStorei($.UNPACK_SKIP_IMAGES,Rt);let Oa=O.isDataArrayTexture||O.isData3DTexture,xo=J.isDataArrayTexture||J.isData3DTexture;if(O.isDepthTexture){let zt=De.get(O),zn=De.get(J),Ii=De.get(zt.__renderTarget),rn=De.get(zn.__renderTarget);Z.bindFramebuffer($.READ_FRAMEBUFFER,Ii.__webglFramebuffer),Z.bindFramebuffer($.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let Pn=0;Pn<Ze;Pn++)Oa&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,De.get(O).__webglTexture,oe,Rt+Pn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,De.get(J).__webglTexture,Ge,Mn+Pn)),$.blitFramebuffer(ot,bt,ot+Qe,bt+Ve,nt,Pt,nt+Qe,Pt+Ve,$.DEPTH_BUFFER_BIT,$.NEAREST);Z.bindFramebuffer($.READ_FRAMEBUFFER,null),Z.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(oe!==0||O.isRenderTargetTexture||De.has(O)){let zt=De.get(O),zn=De.get(J);Z.bindFramebuffer($.READ_FRAMEBUFFER,T),Z.bindFramebuffer($.DRAW_FRAMEBUFFER,A);for(let Ii=0;Ii<Ze;Ii++)Oa?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,zt.__webglTexture,oe,Rt+Ii):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,zt.__webglTexture,oe),xo?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,zn.__webglTexture,Ge,Mn+Ii):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,zn.__webglTexture,Ge),oe!==0?$.blitFramebuffer(ot,bt,ot+Qe,bt+Ve,nt,Pt,nt+Qe,Pt+Ve,$.COLOR_BUFFER_BIT,$.NEAREST):xo?$.copyTexSubImage3D(it,Ge,nt,Pt,Mn+Ii,ot,bt,Qe,Ve):$.copyTexSubImage2D(it,Ge,nt,Pt,ot,bt,Qe,Ve);Z.bindFramebuffer($.READ_FRAMEBUFFER,null),Z.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else xo?O.isDataTexture||O.isData3DTexture?$.texSubImage3D(it,Ge,nt,Pt,Mn,Qe,Ve,Ze,Yt,Vn,$t.data):J.isCompressedArrayTexture?$.compressedTexSubImage3D(it,Ge,nt,Pt,Mn,Qe,Ve,Ze,Yt,$t.data):$.texSubImage3D(it,Ge,nt,Pt,Mn,Qe,Ve,Ze,Yt,Vn,$t):O.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ge,nt,Pt,Qe,Ve,Yt,Vn,$t.data):O.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ge,nt,Pt,$t.width,$t.height,Yt,$t.data):$.texSubImage2D($.TEXTURE_2D,Ge,nt,Pt,Qe,Ve,Yt,Vn,$t);Z.pixelStorei($.UNPACK_ROW_LENGTH,Jn),Z.pixelStorei($.UNPACK_IMAGE_HEIGHT,Vt),Z.pixelStorei($.UNPACK_SKIP_PIXELS,vo),Z.pixelStorei($.UNPACK_SKIP_ROWS,Gn),Z.pixelStorei($.UNPACK_SKIP_IMAGES,xl),Ge===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&$.generateMipmap(it),Z.unbindTexture()},this.initRenderTarget=function(O){De.get(O).__webglFramebuffer===void 0&&Te.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?Te.setTextureCube(O,0):O.isData3DTexture?Te.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?Te.setTexture2DArray(O,0):Te.setTexture2D(O,0),Z.unbindTexture()},this.resetState=function(){C=0,U=0,H=null,Z.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var{sin:I,cos:B,abs:Kt,PI:xe,min:ft,max:Ue,sqrt:At,exp:No,floor:_t,pow:me,hypot:Gt,atan2:PM,acos:IM,asin:LM,round:We,log:DM,ceil:Uo,sign:zp}=Math,_e=xe*2,ct=xe/180,Ke=137.50776*ct,Ie=(n,e=0,t=1)=>ft(t,Ue(e,n)),G=(n,e,t)=>n+(e-n)*t,Ot=(n,e,t)=>(t=Ie((t-n)/(e-n)),t*t*(3-2*t)),Bt=n=>()=>(n=Math.imul(n^n>>>15,2246822519)+2654435769|0,((n^n>>>13)>>>0)/4294967296),Rf=new Map;function Nn(n){return typeof n!="string"?n:(Rf.has(n)||Rf.set(n,new Oe(n).toArray()),Rf.get(n))}var cn=(n,e,t)=>(n=Nn(n),e=Nn(e),[0,1,2].map(i=>G(n[i],e[i],t)));function qe(n,e){if(!Array.isArray(n)||typeof n[0]=="number")return Nn(n);let t=Ie(e)*(n.length-1),i=ft(n.length-2,_t(t));return n.length===1?Nn(n[0]):cn(n[i],n[i+1],t-i)}var Le=(n,e,t=1)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],ln=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Fo=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],_n=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Vi=n=>At(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),lt=n=>{let e=Vi(n)||1;return[n[0]/e,n[1]/e,n[2]/e]};function Op(n,e,t){let i=B(t),a=I(t),o=Fo(e,n)*(1-i),r=_n(e,n);return[0,1,2].map(s=>n[s]*i+r[s]*a+e[s]*o)}var Ka=n=>{let e=Kt(n[1])<.9?[0,1,0]:[1,0,0];return lt(_n(n,e))},Np=new an,Up=new an,Fp=new W(0,1,0),u_=new W;function Re(n,e=[0,1,0],t=0,i=1){return Np.setFromUnitVectors(Fp,u_.set(...lt(e))),Up.setFromAxisAngle(Fp,t),new rt().compose(new W(...n),Np.multiply(Up),typeof i=="number"?new W(i,i,i):new W(...i))}var se={tallo:0,hoja:1,paralela:2,petalo:3,piel:4,aguja:5,polen:6,seco:7,espina:8,abanico:9,mano:10,arco:11},Pf=[0,0,0,1,0,-1,1,0,-1,0,1,1,-1,-1],pi=class{pos=[];nor=[];uv=[];col=[];dat=[];idx=[];ver=[];verticilo=0;m=new rt;get n(){return this.pos.length/3}con(e,t){let i=this.m;return this.m=i.clone().multiply(e),t(this),this.m=i,this}brota(e,t,i,a){let o=this.n,r=this.m.elements,s=e==="flor"?100+_t(t*70):e==="fruto"?180+_t(t*70):10+We(Ie(e)*85),l=[0,1,2].map(c=>r[c]*i[0]+r[c+4]*i[1]+r[c+8]*i[2]+r[c+12]);for(a(this),this.ejes??=[];this.ejes.length<o*3;)this.ejes.push(0);for(let c=o;c<this.n;c++)this.ver[c]=s,this.ejes.push(...l);return this}pega(e,t,i=1){let a=this.m.clone().multiply(t).elements,o=this.n,{pos:r,nor:s,uv:l,col:c,dat:u,ver:d,idx:f}=this,m=e.pos,h=e.nor;for(let v=0;v<m.length;v+=3){let p=m[v],g=m[v+1],x=m[v+2],_=h[v],y=h[v+1],M=h[v+2],S=a[0]*_+a[4]*y+a[8]*M,b=a[1]*_+a[5]*y+a[9]*M,E=a[2]*_+a[6]*y+a[10]*M,z=1/(At(S*S+b*b+E*E)||1);r.push(a[0]*p+a[4]*g+a[8]*x+a[12],a[1]*p+a[5]*g+a[9]*x+a[13],a[2]*p+a[6]*g+a[10]*x+a[14]),s.push(S*z,b*z,E*z)}for(let v=0;v<e.uv.length;v++)l.push(e.uv[v]);for(let v=0;v<e.dat.length;v++)u.push(e.dat[v]);for(let v=0;v<e.ver.length;v++)d.push(e.ver[v]);for(let v=0;v<e.col.length;v++)c.push(e.col[v]*i);for(let v=0;v<e.idx.length;v++)f.push(e.idx[v]+o);return this}parche(e,t,i,{col:a="#ffffff",dat:o=[0,0,.3,.5],uv:r,cierra:s=!1,voltea:l=!1}={}){let c=this.m.elements,u=this.n,d=e+1,f=new Float64Array(d*(t+1)*3),m=typeof a=="function",h=typeof o=="function",v=m?null:Nn(a),p=l?-1:1;for(let x=0,_=0;x<=t;x++)for(let y=0;y<=e;y++,_+=3){let M=y/e,S=x/t,b=i(M,S),E=b[0],z=b[1],R=b[2];f[_]=c[0]*E+c[4]*z+c[8]*R+c[12],f[_+1]=c[1]*E+c[5]*z+c[9]*R+c[13],f[_+2]=c[2]*E+c[6]*z+c[10]*R+c[14];let D=m?a(M,S):v;if(this.col.push(D[0],D[1],D[2]),r){let w=r(M,S);this.uv.push(w[0],w[1])}else this.uv.push(M,S);let L=h?o(M,S):o;this.dat.push(L[0],L[1],L[2],L[3]),this.ver.push(this.verticilo)}let g=x=>s?(x%e+e)%e:x<0?0:x>e?e:x;for(let x=0,_=0;x<=t;x++)for(let y=0;y<=e;y++,_+=3){let M=0,S=0,b=0,E=0;for(let z=0;z<14;z+=2){let R=Ie(x+Pf[z+1],0,t),D=s?y+Pf[z]:Ie(y+Pf[z],0,e),L=g(D),w=(R*d+g(D+1))*3,T=(R*d+g(D-1))*3,A=(ft(t,R+1)*d+L)*3,C=(Ue(0,R-1)*d+L)*3,U=f[w]-f[T],H=f[w+1]-f[T+1],P=f[w+2]-f[T+2],F=f[A]-f[C],V=f[A+1]-f[C+1],j=f[A+2]-f[C+2];if(M=H*j-P*V,S=P*F-U*j,b=U*V-H*F,E=At(M*M+S*S+b*b),E>1e-14)break}E=p/(E||1),this.pos.push(f[_],f[_+1],f[_+2]),this.nor.push(M*E,S*E,b*E)}for(let x=0;x<t;x++)for(let _=0;_<e;_++){let y=u+x*d+_,M=y+d;l?this.idx.push(y,M,y+1,y+1,M,M+1):this.idx.push(y,y+1,M,y+1,M+1,M)}return this}tubo(e,t,i={}){let a=e.length-1,o=[],r=Ka(lt(ln(e[1],e[0])));for(let l=0;l<=a;l++){let c=lt(ln(e[ft(a,l+1)],e[Ue(0,l-1)]));r=lt(ln(r,c.map(u=>u*Fo(r,c)))),o.push([r,_n(c,r)])}let s=e.reduce((l,c,u)=>u?l+Vi(ln(c,e[u-1])):0,0);return this.parche(t,a,(l,c)=>{let u=We(c*a),d=e[u],[f,m]=o[u],h=B(l*_e)*d[3],v=I(l*_e)*d[3];return[d[0]+f[0]*h+m[0]*v,d[1]+f[1]*h+m[1]*v,d[2]+f[2]*h+m[2]*v]},{cierra:!0,uv:(l,c)=>[l,c*s],voltea:!0,...i})}torno(e,t,i,a={}){return this.parche(e,t,(o,r)=>{let[s,l]=i(r,o*_e);return[B(o*_e)*s,l,-I(o*_e)*s]},{cierra:!0,...a})}esfera(e,t=10,i={},a=1){return this.torno(t,Ue(4,We(t*.6)),o=>[I(o*xe)*e,-B(o*xe)*e*a],i)}geometria({verticilos:e=!1,ejes:t=!1}={}){let i=new St;i.setAttribute("position",new Dt(this.pos,3));let a=(r,s,l)=>{let c=new r(s.length/3*4);for(let u=0,d=0;u<s.length;u+=3,d+=4)for(let f=0;f<3;f++)c[d+f]=l(s[u+f]);return new He(c,4,!0)};i.setAttribute("normal",a(Int8Array,this.nor,r=>We(r*127))),i.setAttribute("uv",new Dt(this.uv,2)),i.setAttribute("color",a(Uint8Array,this.col,r=>We(255*At(Ie(r)))));let o=new Uint8Array(this.dat.length);for(let r=0;r<o.length;r++)o[r]=r%4?We(255*Ie(this.dat[r])):this.dat[r];if(i.setAttribute("dato",new He(o,4,!1)),e&&i.setAttribute("verticilo",new He(Uint8Array.from(this.ver),1,!1)),t){let r=new Float32Array(this.pos.length);r.set(this.ejes||[]),i.setAttribute("eje",new He(r,3))}return i.setIndex(this.n>65535?new He(Uint32Array.from(this.idx),1):new He(Uint16Array.from(this.idx),1)),i}};var mi=`
float hz(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 hz2(vec2 p){float n=hz(p);return vec2(n,hz(p+n+17.3));}
float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1,0)),f.x),mix(hz(i+vec2(0,1)),hz(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ru(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
`,Ys=`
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
`,f_=`in vec3 position;in vec3 normal;in vec2 uv;in vec4 color;in vec4 dato;uniform mat4 projectionMatrix,modelViewMatrix;
out vec3 vP,vN,vC;out vec2 vQ;flat out vec4 vD;
void main(){vP=position;vN=normal;vC=color.rgb*color.rgb;vQ=uv;vD=vec4(dato.x,dato.yzw/255.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,kp=`precision highp float;in vec3 vP,vN,vC;in vec2 vQ;flat in vec4 vD;uniform vec2 hondo;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
${mi}${Ys}
void main(){vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.),c=vC;vec2 r=vec2(0.);float tr,br,so;tejido(vQ,vD,c,r,tr,br,so);
 n=relieve(vP,n,vQ,r);if(n.z<0.)n.z=-n.z;n=normalize(n);
 // Lo que queda detr\xE1s recibe menos cielo: ese oscurecimiento da volumen a una carta plana.
 float z=smoothstep(hondo.x,hondo.y,vP.z);c*=mix(.42,1.,z)*so;
 o0=vec4(sqrt(clamp(c,0.,1.)),1.);o1=vec4(n.xy*.5+.5,tr,br);}`,Gi=new Bn(-.5,.5,1,0,.01,8);Gi.position.z=4;var zo=null;function b0(n,e){return(zo?.width!==n||zo.height!==e)&&(zo?.dispose(),zo=new Zt(n,e,{count:2,samples:4,depthBuffer:!0,generateMipmaps:!1,minFilter:mn,magFilter:mn})),zo}function Vp(){zo?.dispose(),zo=null}var x0;function _0(n,e,t){x0??=Xs("precision highp float;in vec2 v;uniform sampler2D a,b;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){ivec2 p=ivec2(gl_FragCoord.xy);o0=texelFetch(a,p,0);o1=texelFetch(b,p,0);}",{a:{value:null},b:{value:null}},If,{depthTest:!1,depthWrite:!1}),x0.uniforms.a.value=e.textures[0],x0.uniforms.b.value=e.textures[1],Js.material=x0,n.setRenderTarget(t),n.render(y0,Gi),n.setRenderTarget(null)}function Zs(n,e,{repite:t=!1,aniso:i=4}={}){let a=new Zt(n,e,{count:2,samples:0,depthBuffer:!1,generateMipmaps:!0,minFilter:qt,magFilter:jt});for(let o of a.textures)o.anisotropy=i,t&&(o.wrapS=o.wrapT=hn);return a}var Bp=new Map;function Xs(n,e={},t=f_){let i=n.length+t+n,a=Bp.get(i);if(!a)Bp.set(i,a=new Qi({glslVersion:Ca,vertexShader:t,fragmentShader:n,uniforms:e,side:bn,blending:di}));else for(let o in e)a.uniforms[o].value=e[o].value;return a}function Gp(n,e,{columnas:t=2,ancho:i=512,alto:a=512,margen:o=.02}={}){let r=Math.ceil(e.length/t),s=Zs(t*i,r*a),l=b0(t*i,r*a),c=Xs(kp,{hondo:{value:new Xe(-.12,.1)}}),u=new sn;n.setRenderTarget(l),n.setClearColor(0,0),n.clear();let d=n.autoClear,f=n.getScissorTest();return n.autoClear=!1,e.forEach((m,h)=>{if(!m)return;let v=new pi;if(m(v),!v.idx.length)return;let p=v.geometria(),g=1e9,x=-1e9;for(let S=2;S<v.pos.length;S+=3)g=Math.min(g,v.pos[S]),x=Math.max(x,v.pos[S]);c.uniforms.hondo.value.set(g-(x-g)*.15,x);let _=new et(p,c);_.frustumCulled=!1,u.add(_);let y=h%t*i,M=Math.floor(h/t)*a;Gi.left=-.5-o,Gi.right=.5+o,Gi.bottom=-o,Gi.top=1+o,Gi.updateProjectionMatrix(),l.viewport.set(y,M,i,a),l.scissor.set(y+1,M+1,i-2,a-2),l.scissorTest=!0,n.setRenderTarget(l),n.render(u,Gi),u.remove(_),p.dispose()}),l.scissorTest=!1,l.viewport.set(0,0,l.width,l.height),n.setScissorTest(f),n.autoClear=d,_0(n,l,s),{color:s.textures[0],normal:s.textures[1],columnas:t,filas:r,libera:()=>s.dispose()}}var If="in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Hp=`precision highp float;in vec2 v;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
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
 vec3 n=normalize(vec3(-hx,-hy,px*22.));o0=vec4(sqrt(clamp(c,0.,1.)),mix(.45,1.,s));o1=vec4(n.xy*.5+.5,h,.5+.4*k);}`,d_=`in vec3 position;in vec3 normal;in vec2 uv;in vec4 color;in vec4 dato;uniform vec2 mueve;
out vec3 vP,vN,vC;out vec2 vQ;flat out vec4 vD;
void main(){vP=position;vN=normal;vC=color.rgb*color.rgb;vQ=uv;vD=vec4(dato.x,dato.yzw/255.);vec2 p=(position.xy+mueve)*2.-1.;gl_Position=vec4(p,.5-position.z*4.,1.);}`;function Wp(n,{base:e,dibuja:t,px:i=1024,hondo:a=[-.004,.03]}){let o=Zs(i,i,{repite:!0,aniso:8}),r=b0(i,i),s=e.col.map(u=>new W(...Nn(u))),l=Xs(Hp,{c1:{value:s[0]},c2:{value:s[1]},c3:{value:s[2]||s[1]},f1:{value:e.celdas??6},f2:{value:e.razon??1},px:{value:1/i},tipo:{value:qp[e.tipo??"tierra"]},musgo:{value:new W(...Nn(e.musgo||"#5b6b32"))},cuanto:{value:e.cubre??0}},If,{depthTest:!1,depthWrite:!1}),c=n.autoClear;if(n.setRenderTarget(r),n.setClearColor(0,0),n.clear(),n.autoClear=!1,Js.material=l,n.render(y0,Gi),t){let u=new pi;t(u);let d=u.geometria(),f=Xs(kp,{hondo:{value:new Xe(...a)},mueve:{value:new Xe}},d_),m=new et(d,f),h=new sn;m.frustumCulled=!1,h.add(m);for(let v of[0,1,-1])for(let p of[0,1,-1])f.uniforms.mueve.value.set(v,p),n.render(h,Gi);d.dispose()}return n.autoClear=c,_0(n,r,o),{color:o.textures[0],normal:o.textures[1],libera:()=>o.dispose()}}var qp={fisurada:0,placas:1,lisa:2,lenticelas:3,fibrosa:4,anillos:5,bases:6,tierra:7},Js=new et(new vn(2,2));Js.frustumCulled=!1;var y0=new sn;y0.add(Js);function jp(n,e,t=512){let i=Zs(t,t,{repite:!0,aniso:8}),a=(e.col||["#3d3227","#7d6a55","#8f8370"]).map(r=>new W(...Nn(r))),o=Xs(Hp,{c1:{value:a[0]},c2:{value:a[1]},c3:{value:a[2]||a[1]},f1:{value:e.celdas??6},f2:{value:e.razon??.6},px:{value:1/t},tipo:{value:qp[e.tipo]??0},musgo:{value:new W(...Nn(e.musgo||"#5b6b32"))},cuanto:{value:e.cubre??0}},If,{depthTest:!1,depthWrite:!1});return Js.material=o,n.setRenderTarget(i),n.render(y0,Gi),n.setRenderTarget(null),{color:i.textures[0],normal:i.textures[1],libera:()=>i.dispose()}}var Xp=(n,e,t)=>new W(n,e,t),Xn={humedad:{value:0},viento:{value:1},tiempo:{value:0},avance:{value:0},noche:{value:0},copa:{value:null},copaP:{value:new st(0,0,0,3)}},S0=Mt;if(!S0.shadowmap_pars_fragment.includes("canopia")){S0.shadowmap_pars_fragment+=`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 uniform sampler2D copa;uniform vec4 copaP;
 float canopia(vec3 c){if(copaP.z<.01)return 1.;vec2 u=c.xy*copaP.w+copaP.xy;float a=texture2D(copa,u,1.6).r,b=texture2D(copa,u*.5+.31,2.4).r;
  return mix(1.,mix(.07,1.22,smoothstep(.30,.72,a*.55+b*.52)),copaP.z);}
 float orillaS(vec3 c){vec2 q=abs(c.xy-.5);return smoothstep(.44,.497,max(q.x,q.y));}
#endif
`;let n="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",e=S0.lights_fragment_begin,t=e;e=e.replace(n,`#if UNROLLED_LOOP_INDEX == 0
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
  }`),S0.lights_fragment_begin=e.slice(0,i)+o+e.slice(a)}var wi=n=>{n.uniforms.copa=Xn.copa,n.uniforms.copaP=Xn.copaP};ci.prototype.onBeforeCompile=wi;function h_(n){return()=>(n=Math.imul(n^n>>>15,2246822519)+2654435769|0,((n^n>>>13)>>>0)/4294967296)}function p_(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=h_(91);t.fillStyle="#fff",t.fillRect(0,0,512,512);for(let o=0;o<54;o++){let r=i()*512,s=i()*512,l=i()*6.3,c=60+i()*90;for(let u=0;u<30;u++){let d=u/30,f=c*.42*Math.sin(Math.PI*(.12+.86*d));for(let m of[-1,1])for(let h of[-512,0,512])for(let v of[-512,0,512]){let p=r+h+Math.cos(l)*c*d,g=s+v+Math.sin(l)*c*d;p<-90||p>602||g<-90||g>602||(t.save(),t.translate(p,g),t.rotate(l+m*1.1),t.fillStyle="rgba(0,0,0,.8)",t.beginPath(),t.ellipse(f/2,0,f/2,2.6,0,0,6.3),t.fill(),t.restore())}}}let a=new ui(e);return a.wrapS=a.wrapT=hn,a.generateMipmaps=!0,a.minFilter=qt,a}Xn.copa.value=p_();var Yp=`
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
`;function M0(){let n={sol:{value:Xp(0,1,0)},luna:{value:Xp(0,1,0)},t:Xn.tiempo,noche:Xn.noche,lluvia:{value:0},era:{value:1},corre:{value:0},inv:{value:new rt},cam:{value:new rt},rel:{value:0},fugaz:{value:new st}},e=new Et({uniforms:n,depthWrite:!1,vertexShader:"varying vec3 d;uniform mat4 inv,cam;void main(){vec4 p=inv*vec4(position.xy,1.,1.);d=mat3(cam)*(p.xyz/p.w);gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec3 d;"+Yp+`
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
  gl_FragColor=vec4(min(c,vec3(40.)),1.);}`}),t=new et(new vn(2,2),e);t.frustumCulled=!1,t.renderOrder=900,t.onBeforeRender=(s,l,c)=>{n.inv.value.copy(c.projectionMatrixInverse),n.cam.value.copy(c.matrixWorld)};let i=new Et({side:en,uniforms:{...n,suelo:{value:new Oe("#4a4330")}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 suelo;"+Yp+`void main(){vec3 r=normalize(d);vec3 c=cielo(vec3(r.x,abs(r.y),r.z));float n=smoothstep(.3,1.,noche);vec3 lz=mix(sol,luna,n);c=min(c,vec3(9.));
  vec3 g=suelo*(horizonte()*.55+vec3(.9,.75,.5)*(1.-n)*(1.-lluvia)*.35);vec3 bosque=mix(vec3(.035,.060,.030),vec3(.010,.018,.022),n)*(1.6-n);c=mix(bosque+c*.10,c,smoothstep(.10,.34,r.y+.10*ns(r.xz*9.)));gl_FragColor=vec4(mix(g,c,smoothstep(-.05,.03,r.y)),1.);}`}),a=new sn;a.add(new et(new On(20,48,32),i));let o,r;return{malla:t,u:n,suelo:i.uniforms.suelo.value,entorno(s){o??=new Or(s);let l=o.fromScene(a,.015,.1,60);return r?.dispose(),r=l,l.texture}}}function Zp(n,e,t,i=new Oe){let a=(s,l,c)=>s.map((u,d)=>u+(l[d]-u)*c),o=(s,l,c)=>(c=Math.min(1,Math.max(0,(c-s)/(l-s))),c*c*(3-2*c)),r=a([.6,.72,.76],[.83,.7,.55],1-o(0,1,n));return r=a(r,[.4,.47,.5],t*.85),r=a(r,[.95,.48,.26],(1-Math.abs(e*2-1))*.55*(1-t)),r=a(r,[.03,.062,.115].map(s=>s*(1-.4*t)),o(.3,1,e)),i.setRGB(...r,_a)}var un={tiempo:{value:0},viento:{value:1},nitido:{value:-.9},sacude:{value:new st(0,0,1,0)},ojo:{value:new W},cieloA:{value:new Oe(1,1,1)},sueloA:{value:new Oe(.4,.4,.3)},muestras:{value:1},lupa:{value:1},granoT:{value:null}},Kp=()=>{},Qp=n=>Kp=n,Lf=`
uniform sampler2D granoT;
float grano(vec2 q){return texture2D(granoT,q/512.,1.35).r;}
`;function m_(n=512){let e=Bt(77),t=[];for(let a=n;a>=1;a>>=1)t.push({width:a,height:a,data:Uint8Array.from({length:a*a},()=>a<4?128:255*e())});let i=new An(t[0].data,n,n,Ja,pn);return Object.assign(i,{mipmaps:t,generateMipmaps:!1,wrapS:hn,wrapT:hn,magFilter:jt,minFilter:qt,needsUpdate:!0}),i}var g_=`
float trama(vec2 p){p=floor(p);return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,Df=`uniform vec4 tramo;uniform vec3 ojo;uniform float lupa;attribute vec4 ind;varying vec3 vTramo;varying vec4 vInd;varying float vPegada;
// Lo que queda pegado a la c\xE1mara se desvanece: nada tapa la vista de golpe.
void midePegada(vec3 p,float a,float b){vPegada=smoothstep(a,b,distance(p,ojo));}
float azV(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void mideTramo(vec3 o,float esc){float d=distance(o,ojo)*lupa/max(esc,.001);// Primero entra el nivel nuevo completo y despu\xE9s sale el viejo: nunca quedan huecos.
 vTramo.x=tramo.y>0.?smoothstep(tramo.x,mix(tramo.x,tramo.y,.5),d):1.;vTramo.y=1.-smoothstep(mix(tramo.z,tramo.w,.5),tramo.w,d);vTramo.z=ind.w;vInd=ind;}
`,kr=`
varying vec3 vTramo;varying vec4 vInd;varying float vPegada;${g_}
// Lo que se desvanece pierde muestras de cada pixel, no pixeles completos: con cuatro muestras se funde sin punteado.
uniform float muestras;float velo=1.;
void cortaTramo(){float f=vTramo.x*vTramo.y*vTramo.z*vPegada;if(f<.999)velo=floor(f*muestras+trama(gl_FragCoord.xy))/muestras;if(velo<=0.)discard;}
void cortaTramoS(){float t=trama(gl_FragCoord.xy);if(t>=vTramo.y||t<1.-vTramo.x)discard;}
`,Nf=`uniform float tiempo,viento;uniform vec2 porte;uniform vec4 sacude;
vec3 mece(vec3 p,vec3 o,float hoja,float az){float h=clamp(p.y/porte.x,0.,1.2),f=dot(o.xz,vec2(.045,.062)),r=.55+.45*sin(tiempo*.31+f*1.7);
 float a=viento*r*porte.y*porte.x*h*h;
 vec3 d=vec3(sin(tiempo*.9+f*9.)+.4*sin(tiempo*2.3+f*21.),0.,.7*sin(tiempo*.7+f*13.+1.))*a;
 d+=hoja*viento*vec3(sin(tiempo*2.6+az*40.+p.x),.7*sin(tiempo*3.1+az*61.+p.z),sin(tiempo*2.2+az*23.+p.y))*(.35+.65*r);
 // Alguien jala las ramas de este \xE1rbol.
 if(sacude.w>0.){vec2 q=o.xz-sacude.xy;float w=sacude.w*step(dot(q,q),sacude.z*sacude.z);d+=w*(hoja*4.+h*.10)*vec3(sin(tiempo*7.+az*9.+p.y),.6*sin(tiempo*8.3+az*21.),cos(tiempo*6.1+az*13.));}
 return d;}
`,Uf=n=>n,v_=["nitido","tiempo","viento","sacude","ojo","cieloA","sueloA","muestras","lupa","granoT"],Oo=`uniform vec3 cieloA,sueloA;
vec3 ambiente(vec3 n){float y=dot(n,viewMatrix[1].xyz)*.5+.5;return mix(sueloA,cieloA,y*y*(3.-2.*y));}
`;function Ai(n,e,t,i,a){return n.onBeforeCompile=o=>{Kp(o),un.granoT.value??=m_();for(let r of v_)o.uniforms[r]=un[r];Object.assign(o.uniforms,t);for(let[r,s]of i)o.vertexShader.includes(r)||console.warn("sin ancla (v\xE9rtice)",e,r),o.vertexShader=o.vertexShader.replace(r,()=>s);for(let[r,s]of a)o.fragmentShader.includes(r)||console.warn("sin ancla (fragmento)",e,r),o.fragmentShader=o.fragmentShader.replace(r,()=>s)},n.customProgramCacheKey=()=>e,n.uniforms=t,n}var Jp=`attribute vec4 fuera;attribute vec4 vida;uniform float tam,crece;uniform vec2 rejilla,pega;uniform vec4 temporada;uniform vec4 cuales;varying vec2 vHoja;varying vec4 vDato;varying vec3 vLado;
${Df}${Nf}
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
`,$p=`
#ifdef USE_INSTANCING
 mat4 mIns=modelMatrix*instanceMatrix;vec3 oIns=mIns[3].xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 mat4 mIns=modelMatrix;vec3 oIns=mIns[3].xyz;float eIns=1.;
#endif
 float cualH,tallaH;vec4 qH=uv4;vec3 transformed=hojaPunto(qH,cualH,tallaH);transformed+=mece(transformed,oIns,.016*tam,vida.z);
 mideTramo(oIns,eIns);midePegada((mIns*vec4(position,1.)).xyz,pega.x*eIns,pega.y*eIns+.1);
 vec2 cH=vec2(mod(cualH,rejilla.x),floor(cualH/rejilla.x));vHoja=(cH+(qH.xy+.02)/1.04)/rejilla;vDato=vec4(qH.z,qH.w,vida.z,max(vida.w,cualH==cuales.y?.8:0.));
`,em=`
 vec3 aP=dFdx(-vViewPosition),bP=dFdy(-vViewPosition);vec2 sU=dFdx(vHoja),tU=dFdy(vHoja);vec3 uP=cross(bP,normal),wP=cross(normal,aP);vec3 tT=uP*sU.x+wP*tU.x,bT=uP*sU.y+wP*tU.y;float mT=max(dot(tT,tT),dot(bT,bT));
 if(mT>1e-20){mT=inversesqrt(mT);normal=normalize(normal+(tT*nCarta.x+bT*nCarta.y)*mT*relieveC);}
`,x_=`
 {vec3 L=directLight.direction,lc=directLight.color*RECIPROCAL_PI;float nl=dot(normal,L),at=clamp(-nl*.75+.35,0.,1.),vl=pow(clamp(dot(-geometryViewDir,L),0.,1.),3.);
 vec3 cT=diffuseColor.rgb*mix(vec3(1.),mix(pasa,vec3(1.16,1.,1.08),esFlor),trH);reflectedLight.directDiffuse+=lc*cT*trH*(at*.42+vl*.60)*PI*.45;
 vec3 H=normalize(L+geometryViewDir);reflectedLight.directDiffuse+=directLight.color*pow(max(dot(normal,H),0.),mix(9.,46.,brH))*brH*.030*step(0.,nl);}
`;function tm({cartas:n,tam:e,porte:t,columnas:i=2,filas:a=1,tramo:o=[0,0,1e9,1e9],cuales:r=[0,-1,-1,-1],plana:s=!1,relieve:l=.7,pasa:c=[1.25,1.35,.42],temporada:u,tinte:d,crece:f,clave:m=""}){let h=Uf({atlas:{value:n.color},atlasN:{value:n.normal},tam:{value:e},pega:{value:m==="m"?new Xe(e*.1,e*.3):new Xe(e*.35,e*1.5+.2)},porte:{value:new Xe(...t)},rejilla:{value:new Xe(i,a)},tramo:{value:new st(...o)},cuales:{value:new st(...r)},temporada:u||{value:new st(1,0,0,0)},tinteA:{value:new W(1,1,1)},tinteB:{value:new W(1,1,1)},crece:f||{value:1},pasa:{value:new W(...c)},relieveC:{value:l},...d||{}}),v=new zi({side:bn,alphaToCoverage:!0}),p=`${Oo}uniform float nitido;uniform sampler2D atlas,atlasN;uniform vec4 temporada;uniform vec3 tinteA,tinteB,pasa;uniform float relieveC;varying vec2 vHoja;varying vec4 vDato;
${kr}
// El promedio de los mapas peque\xF1os adelgaza las hojas; se compensa seg\xFAn qu\xE9 tan lejos se ve.
float nivelH(vec2 q){vec2 t=vec2(textureSize(atlas,0)),a=dFdx(q)*t,b=dFdy(q)*t;return .5*log2(max(max(dot(a,a),dot(b,b)),1e-8));}
${Lf}`;Ai(v,"follaje"+(s?1:0)+m,h,[["#include <common>",`#include <common>
#define uv4 uvH
attribute vec4 uvH;
`+Jp],["#include <begin_vertex>",$p]],[["#include <common>",`#include <common>
`+p],["#include <map_fragment>",`cortaTramo();vec4 cA=texture2D(atlas,vHoja,nitido);float nvH=nivelH(vHoja),aA=cA.a*(1.+max(0.,nvH)*${s?".34":".12"}),gnF=smoothstep(.3,1.7,nvH)*step(vDato.w,.5)*${s?".35":"1."},gnH=.5;if(gnF>.01){gnH=grano(vHoja*vec2(textureSize(atlas,0))+floor(vDato.y*211.)*7.);aA+=(gnH-.52)*.85*gnF*step(.05,cA.a);}aA=(aA-.5)/max(fwidth(aA),.0001)+.5;if(aA<.02)discard;${s?"":"vec3 gC=cross(dFdx(vViewPosition),dFdy(vViewPosition));if(vDato.w<.9)aA=min(aA,1.)*smoothstep(.09,.27,abs(dot(normalize(gC),normalize(vViewPosition))));if(aA<.04)discard;"}diffuseColor.a=clamp(aA,0.,1.)*velo;
 // La muestra n\xEDtida se compara con el promedio de su rama: as\xED cada hoja se separa de la de atr\xE1s.
 vec3 alb=cA.rgb/max(cA.a,.02);alb*=alb;vec4 cM=texture2D(atlas,vHoja,3.);vec3 mM=cM.rgb/max(cM.a,.02);alb=max(alb*.4,mix(mM*mM,alb,1.65));alb*=mix(1.,mix(.42,1.55,smoothstep(.18,.82,gnH)),gnF*.85);float esFlor=step(.5,vDato.w),lumH=dot(alb,vec3(.3,.6,.1));
 vec3 oto=mix(tinteA,tinteB,fract(vDato.y*3.1+vInd.x*2.3))*(.45+lumH*4.2);alb=mix(alb,oto,clamp(temporada.z*1.5-fract(vDato.y*5.7+vInd.x)*.5,0.,1.)*(1.-esFlor));
 alb*=mix(.93,1.07,fract(vDato.y*8.3))*mix(vec3(.93,.98,.90),vec3(1.09,1.03,1.02),vInd.x);// El verde real es m\xE1s apagado de lo que uno recuerda.
 float grH=dot(alb,vec3(.3,.6,.1));alb=mix(mix(vec3(grH),alb,.80)*vec3(1.05,.95,.92),mix(vec3(grH),alb,.92)/(1.+grH*1.15),esFlor);diffuseColor.rgb=alb;`],["#include <normal_fragment_begin>",s?"float faceDirection=gl_FrontFacing?1.:-1.;vec3 normal=normalize(vNormal)*faceDirection;":"float faceDirection=1.;vec3 normal=normalize(vNormal);"],["#include <normal_fragment_maps>","vec4 nA=texture2D(atlasN,vHoja,nitido);nA/=max(cA.a,.02);vec2 nCarta=nA.xy*2.-1.;float trH=nA.z,brH=nA.w;"+em],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
`+x_+"float luzH=vDato.x*vDato.x;reflectedLight.directDiffuse*=mix(.45,1.,luzH)*mix(1.,.74,esFlor);vec3 rbH=mix(diffuseColor.rgb*3.+vec3(.02,.05,.0),vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1)))*1.5+diffuseColor.rgb*.6,esFlor);vec3 amH=ambiente(normal);amH=mix(amH,vec3(dot(amH,vec3(.3,.6,.1)))*vec3(1.04,1.,1.02)*.88,esFlor*.8);irradiance+=amH*mix(.40,1.,luzH)+rbH*directionalLights[0].color*.085*(1.3-luzH);"]]);let g=new ja({side:bn,depthPacking:Vs});return Ai(g,"follajeS"+m,h,[["#include <common>",`#include <common>
#define uv4 uvH
attribute vec4 uvH;
`+Jp],["#include <begin_vertex>",$p]],[["#include <common>",`#include <common>
uniform sampler2D atlas;varying vec2 vHoja;`+kr],["#include <map_fragment>","cortaTramoS();if(texture2D(atlas,vHoja,-.5).a<.42)discard;"]]),{m:v,d:g,uniforms:h}}function nm({corteza:n,porte:e,tramo:t=[0,0,1e9,1e9],crece:i,conEje:a=!1,liquen:o=0,clave:r=""}){let s=Uf({pielC:{value:n.color},pielN:{value:n.normal},porte:{value:new Xe(...e)},tramo:{value:new st(...t)},crece:i||{value:1},liquen:{value:o}}),l=`attribute vec4 vida;${a?"attribute vec3 eje;":""}uniform float crece;varying vec2 vPiel;varying vec4 vMad;varying vec3 vMundo;varying float vAlto;
${Df}${Nf}`,c=`
#ifdef USE_INSTANCING
 vec3 oIns=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 vec3 oIns=modelMatrix[3].xyz;float eIns=1.;
#endif
 vec3 transformed=position;
 ${a?"float cr=crece*ind.y,nace=smoothstep(vida.x-.02,vida.x+.30,cr*1.32)*(.3+.7*cr);transformed=mix(eje,position,nace);":""}
 transformed+=mece(transformed,oIns,0.,0.);mideTramo(oIns,eIns);midePegada(oIns,-1.,0.);vTramo.z=max(ind.w,1.-smoothstep(.1,1.5,(position.y+length(position.xz)*.5)*eIns));// Del \xE1rbol que se aparta queda el pie del tronco, para saber que ah\xED est\xE1.
 vPiel=uv;vMad=vida;${a?"vMad.y=nace;":""}vMundo=(modelMatrix*vec4(transformed,1.)).xyz;vAlto=position.y*eIns;
`,u=Ai(new zi({side:ti,alphaToCoverage:!0}),"madera"+(a?1:0)+r,s,[["#include <common>",`#include <common>
`+l],["#include <begin_vertex>",c]],[["#include <common>",`#include <common>
`+Oo+"uniform sampler2D pielC,pielN;uniform float liquen;varying vec2 vPiel;varying vec4 vMad;varying vec3 vMundo;varying float vAlto;"+kr+mi],["#include <map_fragment>",`${a?"if(vMad.y<.004)discard;":""}cortaTramo();vec4 cA=texture2D(pielC,vPiel);vec3 alb=cA.rgb*cA.rgb;float aoM=cA.a;alb*=mix(.82,1.12,vInd.x);
 // La corteza envejece: manchas grandes, escurrimientos de lluvia y tierra salpicada al pie.
 {float gr=fb(vMundo.xz*.55+vMundo.y*vec2(.21,.17)),es=ru(vec2(atan(vMundo.x*3.1,vMundo.z*3.1)*9.+vMundo.x*2.3,vMundo.y*.35+vMundo.z*2.1));alb*=mix(.62,1.16,smoothstep(.25,.68,gr))*mix(.80,1.05,es);alb=mix(alb,alb*vec3(.62,.60,.46),(1.-smoothstep(.0,.9,vAlto))*.75);}
 float lq=smoothstep(.55,.75,ru(vMundo.xz*1.7+vMundo.y*vec2(1.3,.9)))*liquen;alb=mix(alb,vec3(.115,.150,.060)*(.6+cA.a),lq*.7);diffuseColor=vec4(alb,velo);`],["#include <normal_fragment_maps>","vec4 nA=texture2D(pielN,vPiel);vec2 nCarta=nA.xy*2.-1.;float relieveC=.95;vec2 vHoja=vPiel;"+em],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
float oc=aoM*mix(.45,1.,vMad.w);irradiance+=ambiente(normal);irradiance*=oc;reflectedLight.directDiffuse*=mix(.6,1.,aoM);`]]),d=Ai(new ja({depthPacking:Vs}),"maderaS"+(a?1:0)+r,s,[["#include <common>",`#include <common>
`+l],["#include <begin_vertex>",c]],[["#include <common>",`#include <common>
`+(a?"varying vec4 vMad;":"")+kr],["#include <map_fragment>",(a?"if(vMad.y<.004)discard;":"")+"cortaTramoS();"]]);return{m:u,d,uniforms:s}}var b_=`attribute vec4 dato;attribute float verticilo;uniform float crece;uniform vec4 temporada;
float epoca(float cr){if(verticilo>179.5)return smoothstep(0.,.12,temporada.w-(verticilo-180.)/70.)*smoothstep(.45,.75,cr);if(verticilo>99.5)return smoothstep(0.,.12,temporada.y-(verticilo-100.)/70.)*smoothstep(.4,.7,cr);if(verticilo>9.5)return smoothstep(0.,.22,cr*1.25-(verticilo-10.)/85.);return 1.;}
`;function im({porte:n,tramo:e=[0,0,1e9,1e9],temporada:t,crece:i,conEje:a=!1}){let o=Uf({porte:{value:new Xe(...n)},tramo:{value:new st(...e)},crece:i||{value:1},temporada:t||{value:new st(1,0,0,0)}}),r=`${a?"attribute vec3 eje;":""}varying vec2 vQ;flat varying vec4 vDt;
${b_}${Df}${Nf}`,s=`
#ifdef USE_INSTANCING
 vec3 oIns=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 vec3 oIns=modelMatrix[3].xyz;float eIns=1.;
#endif
 float crS=crece*ind.y,epS=epoca(crS);vec3 transformed=${a?"mix(eje,position,epS)":"position*step(.5,epS)"};transformed*=mix(.04,1.,crS);
 transformed+=mece(transformed,oIns,0.,0.);mideTramo(oIns,eIns);midePegada(oIns,-1.,0.);vQ=uv;vDt=vec4(dato.x,dato.yzw/255.);
`,l=Ai(new zi({side:bn,vertexColors:!0,alphaToCoverage:!0}),"solido"+(a?1:0),o,[["#include <common>",`#include <common>
`+r],["#include <begin_vertex>",s],["#include <color_vertex>",`#include <color_vertex>
vColor.rgb=color.rgb*color.rgb;`]],[["#include <common>",`#include <common>
`+Oo+"varying vec2 vQ;flat varying vec4 vDt;"+kr+mi+Ys],["#include <color_fragment>","cortaTramo();vec3 alb=vColor.rgb;vec2 rel=vec2(0.);float trH,brH,soH;tejido(vQ,vDt,alb,rel,trH,brH,soH);diffuseColor=vec4(alb*mix(.94,1.06,vInd.x),velo);vec3 pasa=vDt.x==3.?vec3(1.25,1.1,1.1):vec3(1.2,1.25,.55);"],["#include <normal_fragment_maps>","normal=relieve(-vViewPosition,normal,vQ,rel*faceDirection);"],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 {vec3 L=directLight.direction,H=normalize(L+geometryViewDir);float nl=dot(normal,L),at=clamp(-nl*.8+.30,0.,1.),vl=pow(clamp(dot(-geometryViewDir,L),0.,1.),4.);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*mix(vec3(1.),pasa,trH)*trH*(at*.40+vl*.5)*.30;
 reflectedLight.directDiffuse+=directLight.color*pow(max(dot(normal,H),0.),mix(12.,70.,brH))*brH*.035*step(0.,nl);}irradiance+=ambiente(normal);irradiance*=soH;`]]),c=Ai(new ja({side:bn,depthPacking:Vs}),"solidoS"+(a?1:0),o,[["#include <common>",`#include <common>
`+r],["#include <begin_vertex>",s]],[["#include <common>",`#include <common>
`+kr],["#include <map_fragment>","cortaTramoS();"]]);return{m:l,d:c,uniforms:o}}var{PI:$s,sin:Bo,cos:ko,sqrt:zf,hypot:om,asin:__,min:w0,max:Ks,exp:y_,random:aa}=Math,Ra=$s*2,Ti={blending:Aa,blendSrc:Oi,blendDst:Oi,blendSrcAlpha:Ac,blendDstAlpha:Oi},am=(n,e)=>new Et({uniforms:e,side:n,transparent:!0,depthWrite:!1,blending:Aa,blendSrc:Oi,blendDst:Ta,vertexShader:"varying vec3 vN,vP,vO;void main(){vO=normalize(position);vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 vN,vP,vO;uniform vec3 tinte,hor,cen;uniform float noche,brillo,aire,estre,piso,t,rp;
float caja(vec2 p,vec2 c,vec2 m,float b){vec2 q=abs(p-c)-m;return (1.-smoothstep(-b,b,q.x))*(1.-smoothstep(-b,b,q.y));}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 v=normalize(-vP),n=normalize(vN);${n===en?"n=-n;":""}
 // \xC1ngulos del punto visto de frente: as\xED el ventanal se curva con la esfera.
 vec3 d=normalize(vec3(n.x-v.x*.5,n.y-v.y*.5,n.z));float nz=clamp(dot(n,v),0.,1.),a=atan(d.x,max(d.z,.001)),e=asin(clamp(d.y,-1.,1.)),luz=1.-.86*noche;
 vec3 c=vec3(0.);float al=0.;
 ${n===en?`if(aire>0.){float y=vO.y-piso,s=smoothstep(-.04,.10,y);vec3 q=vO*vec3(2.3,5.2,2.3)+vec3(t*.012,0.,t*.008);float nu=n3(q)*.55+n3(q*2.3+4.)*.28+n3(q*5.1+9.)*.17;
  vec3 k=mix(hor,cen,smoothstep(.0,.85,y));k+=hor*1.1*smoothstep(.50,.78,nu)*smoothstep(.04,.30,y)*smoothstep(1.35,.7,y);k*=mix(1.,.10,noche);k+=vec3(.014,.030,.066)*noche;float w=aire*s*mix(.80,.34,smoothstep(.1,1.1,y))*smoothstep(.0,.30,nz);c+=k*w;al+=w*.85;}
  if(estre+noche*aire>.01){vec3 g=vO*vec3(34.);for(int i=0;i<2;i++){vec3 o=floor(g),f=fract(g)-.5;float r=h3(o+3.7),b=smoothstep(.965,1.,r);f+=(vec3(h3(o+1.1),h3(o+2.2),h3(o+5.5))-.5)*.5;c+=mix(vec3(1.,.86,.70),vec3(.72,.84,1.),h3(o+8.))*b*exp(-dot(f,f)*mix(150.,60.,b))*1.7*(.72+.28*sin(t*(.5+r*40.-39.)+r*900.))*max(estre*.55,noche)*smoothstep(-.02,.16,vO.y-piso);g=g*1.7+11.;}}
  float w2=caja(vec2(a,e),vec2(.60,-.52),vec2(.15,.11),.05);c+=vec3(1.,.96,.9)*w2*.06*luz;c+=tinte*pow(1.-nz,2.6)*.08;`:`float w=caja(vec2(a,e),vec2(-.62,.66),vec2(.23,.20),.045)*(1.-.9*caja(vec2(a,e),vec2(-.62,.66),vec2(.012,1.),.012))*(1.-.9*caja(vec2(a,e),vec2(-.62,.67),vec2(1.,.012),.012));
 c+=vec3(1.,.97,.92)*w*(.10+.24*smoothstep(.46,.88,e))*luz;
 float q=caja(vec2(a,e),vec2(1.02,.16),vec2(.030,.46),.03);c+=vec3(1.,.93,.82)*q*.17*luz;
 float f=pow(1.-nz,3.4),g=pow(1.-nz,9.);c+=tinte*f*mix(.20,.42,noche)+mix(vec3(.80,.90,1.),tinte,.35)*g*mix(.72,.50,noche);al=f*.20+g*.30;`}
 // La orilla se desvanece en los \xFAltimos dos puntos: as\xED el contorno queda liso.
 float or=smoothstep(.2,2.4,(1.-sqrt(max(0.,1.-nz*nz)))*rp);c*=or;al*=or;
 gl_FragColor=vec4(c*brillo,al*brillo);}`});function Qa(n,e,{hor:t="#000",cen:i="#000",aire:a=0,estrellas:o=0,piso:r=-1}={}){let s={tinte:{value:new Oe(e)},hor:{value:new Oe(t)},cen:{value:new Oe(i)},aire:{value:a},estre:{value:o},piso:{value:r},t:{value:0},noche:{value:0},brillo:{value:1},rp:{value:400}},l=new On(n,128,80),c=new dn,u=new et(l,am(en,s)),d=new et(l,am(ti,s));u.renderOrder=-1,d.renderOrder=50;for(let f of[u,d])f.frustumCulled=!1;return c.add(u,d),c.userData={u:s,frente:d,atras:u},c}var S_=n=>n.map(([e,t])=>new Xe(e,t));function eo(n,{tono:e=1,tapa:t=null}={}){let i=new dn,a=new xn({color:new Oe("#573119").multiplyScalar(e),roughness:.4,metalness:0}),o=new xn({color:"#d2a659",roughness:.26,metalness:1});a.onBeforeCompile=u=>{wi(u),u.uniforms.talla={value:1/n},u.vertexShader=`varying vec3 vO;uniform float talla;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position*talla;`),u.fragmentShader="varying vec3 vO;"+mi+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 {vec3 q=vO;float an=abs(atan(q.x,-q.z)),v=fb(vec2(an*2.6+q.y*3.,q.y*60.+length(q.xz)*34.))*.72+fb(vec2(an*9.,q.y*210.+length(q.xz)*120.))*.28;diffuseColor.rgb*=mix(.55,1.55,smoothstep(.22,.74,v));}`)};let r=S_([[.47,-.8],[.535,-.782],[.553,-.8],[.556,-.838],[.598,-.852],[.618,-.878],[.606,-.912],[.63,-.93],[.688,-.958],[.712,-.992],[.712,-1.03],[.69,-1.045],[.3,-1.045]].map(([u,d])=>[u*n,d*n])),s=new et(new To(r,96),a),l=new et(new wa(.553*n,.0135*n,12,120).rotateX($s/2),o),c=new et(new wa(.7*n,.009*n,10,120).rotateX($s/2),o);if(l.position.y=-.806*n,c.position.y=-1.036*n,a.side=2,i.add(s,l,c),t){let u=new et(new qa(.5*n,72).rotateX(-$s/2),new xn({color:t,roughness:1}));u.position.y=-.8*n,i.add(u)}return i.traverse(u=>u.frustumCulled=!1),i}function A0(n,{R:e,cy:t,capas:i,dibujo:a,pinta:o=1,gajos:r=180,aros:s=96}){let l=e*.985,c=new Float32Array(r+1),u=new Float32Array(r+1);for(let L=0;L<=r;L++){let w=L/r*Ra,T=l*.92,A=0;for(let C=0;C<9;C++)A=n.altura(T*Bo(w),T*ko(w)),T=zf(Ks(1,l*l-(A-t)**2));c[L]=T,u[L]=A}let d=[],f=[],m=[],h=r+1,v=e*.02;for(let L=0;L<=s;L++)for(let w=0;w<=r;w++){let T=w/r*Ra,A=c[w]*(L/s),C=A*Bo(T),U=A*ko(T),H=L===s?u[w]:n.altura(C,U),P=n.altura(C+v,U)-n.altura(C-v,U),F=n.altura(C,U+v)-n.altura(C,U-v),V=1/om(P,2*v,F);if(d.push(C,H,U),f.push(-P*V,2*v*V,-F*V),L<s&&w<r){let j=L*h+w;m.push(j,j+h,j+1,j+1,j+h,j+h+1)}}let p=new St;p.setAttribute("position",new He(new Float32Array(d),3)),p.setAttribute("normal",new He(new Float32Array(f),3)),p.setIndex(m);let g=n.malla;g.geometry.dispose(),g.geometry=p,g.receiveShadow=!0;let x=[],_=[],y=[],M=[],S=40;for(let L=0;L<=S;L++)for(let w=0;w<=r;w++){let T=w/r*Ra,A=__(Ks(-1,w0(1,(u[w]-t)/l))),C=A+(-$s/2-A)*(L/S)**1.15,U=l*ko(C),H=t+l*Bo(C);if(x.push(U*Bo(T),H,U*ko(T)),_.push(u[w]-H),y.push(T,C),L<S&&w<r){let P=L*h+w;M.push(P,P+h,P+1,P+1,P+h,P+h+1)}}let b=new St;b.setAttribute("position",new He(new Float32Array(x),3)),b.setAttribute("hondo",new He(new Float32Array(_),1)),b.setAttribute("gajo",new He(new Float32Array(y),2)),b.setIndex(M);let E=a?new ui(a):null;E&&(E.colorSpace=nn,E.minFilter=qt,E.anisotropy=4);let z={sol:{value:new W},solC:{value:new Oe},cieloA:un.cieloA,sueloA:un.sueloA,R:{value:e},cy:{value:t},dib:{value:E},hay:{value:E?o:0}},R=new Et({uniforms:z,vertexShader:"attribute float hondo;attribute vec2 gajo;varying float vH;varying vec2 vG;varying vec3 vP;void main(){vH=hondo;vG=gajo;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float vH;varying vec2 vG;varying vec3 vP;uniform vec3 sol,solC,cieloA,sueloA;uniform float R,cy,hay;uniform sampler2D dib;${mi}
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
 gl_FragColor=vec4(c,1.);}`}),D=new et(b,R);return D.frustumCulled=!1,{suelo:g,cuerpo:D,u:z,orilla:L=>c[Math.round((L%Ra+Ra)%Ra/Ra*r)],sol(L){z.sol.value.copy(L.dir),z.solC.value.copy(L.sol.color).multiplyScalar(L.sol.intensity)}}}function to({R:n,cy:e,n:t=260,colores:i,talla:a=.03,forma:o=0,piso:r=()=>0}){let s=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t*3),u=new Float32Array(t*2),d=new St,f=new Oe,m=n*.95;for(let x=0;x<t;x++)f.set(i[x%i.length]),c.set([f.r,f.g,f.b],x*3),u[x*2]=aa(),u[x*2+1]=0,s[x*3+1]=e;d.setAttribute("position",new He(s,3).setUsage(d0)),d.setAttribute("color",new He(c,3)),d.setAttribute("dato",new He(u,2).setUsage(d0));let h={px:{value:1},t:{value:0},luz:{value:new Oe(1,1,1)}},v=new Et({uniforms:h,transparent:!0,depthWrite:!1,...o&&Ti,vertexShader:"attribute vec3 color;attribute vec2 dato;uniform float px,t;varying vec3 vC;varying vec2 vD;void main(){vC=color;vD=dato;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(.65+.7*dato.x)*step(.004,dato.y);}",fragmentShader:o?"varying vec3 vC;varying vec2 vD;uniform float t;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float b=exp(-r*5.)*1.5+exp(-r*26.)*4.;gl_FragColor=vec4(vC*b*vD.y*(.6+.4*sin(t*(2.+vD.x*2.)+vD.x*40.)),1.);}":"varying vec3 vC;varying vec2 vD;uniform float t;uniform vec3 luz;void main(){vec2 q=gl_PointCoord*2.-1.;float a=vD.x*40.+t*(.5+vD.x)*(vD.x>.5?1.:-1.);q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;q.y/=.35+.6*abs(sin(t*(.8+vD.x)+vD.x*20.));q.x*=1.25+.55*q.y;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(vC*luz*(.75+.45*q.y),vD.y*smoothstep(1.,.75,r));}"}),p=new Sa(d,v);p.frustumCulled=!1,p.visible=!1,p.renderOrder=20;let g=0;return{o:p,u:h,agita(x=1){g=11,p.visible=!0;for(let _=0;_<t;_++){if(u[_*2+1]<.05){let M=aa()*Ra,S=m*.86*zf(aa());s[_*3]=S*Bo(M),s[_*3+2]=S*ko(M),s[_*3+1]=r(s[_*3],s[_*3+2])+n*.02,u[_*2+1]=.02}let y=n*x*(.35+aa()*.9);l[_*3]+=(aa()-.5)*y*.9,l[_*3+1]+=y,l[_*3+2]+=(aa()-.5)*y*.9}},mueve(x,_){if(!g)return!1;g=Ks(0,g-x),h.t.value=_;let y=w0(1,g/2.5),M=y_(-x*1.1),S=n*.085;for(let b=0;b<t;b++){let E=b*3,z=s[E],R=s[E+1],D=s[E+2],L=u[b*2];l[E]=l[E]*M+(-D*.55+Bo(_*1.3+L*40)*n*.1)*x,l[E+2]=l[E+2]*M+(z*.55+ko(_*1.1+L*60)*n*.1)*x,l[E+1]=l[E+1]*M-S*(1.2+L)*x*1.6;let w=z+l[E]*x,T=R+l[E+1]*x,A=D+l[E+2]*x,C=om(w,T-e,A);if(C>m){let P=m/C;w*=P,A*=P,T=e+(T-e)*P;let F=w/m,V=(T-e)/m,j=A/m,Y=l[E]*F+l[E+1]*V+l[E+2]*j;Y>0&&(l[E]-=1.4*Y*F,l[E+1]-=1.4*Y*V,l[E+2]-=1.4*Y*j)}let U=r(w,A)+n*.008,H=w0(1,u[b*2+1]+x*3);T<U&&(T=U,l[E]*=.1,l[E+2]*=.1,l[E+1]=Ks(0,l[E+1]),H=Ks(0,u[b*2+1]-x*.25)),s[E]=w,s[E+1]=T,s[E+2]=A,u[b*2+1]=w0(H,y)}return d.attributes.position.needsUpdate=d.attributes.dato.needsUpdate=!0,g||(p.visible=!1,l.fill(0)),!0}}}function T0({R:n,n:e=60,piso:t,color:i="#ffe08a",r:a=.8,alto:o=.34}){let r=new Float32Array(e*3),s=new Float32Array(e),l=new St;for(let f=0;f<e;f++){let m=aa()*Ra,h=n*a*zf(aa()),v=h*Bo(m),p=h*ko(m);r.set([v,t(v,p)+n*(.02+o*aa()**2),p],f*3),s[f]=aa()}l.setAttribute("position",new He(r,3)),l.setAttribute("dato",new He(s,1));let c={t:{value:0},noche:{value:0},px:{value:1},R:{value:n},c:{value:new Oe(i)}},u=new Et({uniforms:c,transparent:!0,depthWrite:!1,...Ti,vertexShader:"attribute float dato;uniform float t,px,R,noche;varying float vB;void main(){vec3 q=position+vec3(sin(t*.31+dato*40.),sin(t*.43+dato*70.)*.5,cos(t*.27+dato*90.))*R*.05;vB=noche*pow(max(0.,sin(t*(.55+dato*.5)+dato*50.)),2.);vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=px*step(.01,vB);}",fragmentShader:"varying float vB;uniform vec3 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(c*vB*(exp(-r*7.)*.9+exp(-r*60.)*7.),1.);}"}),d=new Sa(l,u);return d.frustumCulled=!1,d.renderOrder=21,{o:d,u:c}}function E0(n){for(let e of n.sale){let[t,i,a,o]=e.tramo;e.tramo=[i*.985,i,o*.985,o];for(let r of e.mallas)for(let s of[r.material,r.customDepthMaterial])s?.uniforms.tramo.value.set(...e.tramo)}return n}var M_=new Oe("#e2e4f0"),Ff=new Oe("#8f98b8");function C0(n,e,t){if(e<.01)return;n.sol.color.lerp(M_,.7*e),n.sol.intensity*=1+(t-1)*e;let i=un.cieloA.value,a=(i.r+i.g+i.b)/3;i.r+=(Ff.r*a*3.1-i.r)*.65*e,i.g+=(Ff.g*a*3.1-i.g)*.65*e,i.b+=(Ff.b*a*3.1-i.b)*.65*e,i.multiplyScalar(1+(t-1)*e)}var{PI:gi,sin:tn,cos:yn,sqrt:rm,max:tl,min:nl,log:Of,tan:w_,exp:sm,abs:Bf,hypot:$M,atan2:KM}=Math,ni=gi/180,oa=gi*2,lm=[27*ni,13*ni],Pa=.66,cm=[-.534,0],R0=.017,A_=.13,Tn={saturno:{r:.098,a:.665,h:-.035,ladea:.05,fase:-.62,vel:R0,gira:.09,cara:0,eje:[.42,.4],anillo:[1.11,2.328]},jupiter:{r:.112,a:.74,h:.13,ladea:.16,fase:2.35,vel:R0,gira:.1,cara:-1,eje:[.16,-.05]},tierra:{r:.066,a:.74,h:.02,ladea:-.08,fase:.82,vel:R0,gira:.05,cara:.05,eje:[.3,.41]},marte:{r:.044,a:.72,h:.05,ladea:.1,fase:-1.75,vel:R0,gira:.07,cara:-1.9,eje:[.2,.44]},halley:{r:.012,a:.62,h:.405,ladea:.18,fase:-2.75,vel:-.02},voyager:{r:.085,a:.3,h:.56,ladea:.05,fase:1.7,vel:.011}},um=["saturno","jupiter","tierra","marte"],mm=`
uvec3 rev(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
float h13(ivec3 p){uvec3 v=uvec3(p+ivec3(9000));uint n=v.x*1597334677u^v.y*3812015801u^v.z*2798796415u;n=(n^(n>>15u))*2246822519u;n=(n^(n>>13u))*3266489917u;return float(n^(n>>16u))*(1./4294967295.);}
float rd(vec3 x){ivec3 i=ivec3(floor(x));vec3 f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h13(i),h13(i+ivec3(1,0,0)),f.x),mix(h13(i+ivec3(0,1,0)),h13(i+ivec3(1,1,0)),f.x),f.y),mix(mix(h13(i+ivec3(0,0,1)),h13(i+ivec3(1,0,1)),f.x),mix(h13(i+ivec3(0,1,1)),h13(i+ivec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p,int n){float s=0.,a=.5;for(int i=0;i<n;i++){s+=a*rd(p);p=p*2.03+vec3(17.3,9.1,4.7);a*=.5;}return s;}
float cresta(vec3 p,int n){float s=0.,a=.5;for(int i=0;i<n;i++){float r=1.-abs(rd(p)*2.-1.);s+=a*r*r;p=p*2.07+vec3(3.1,11.7,7.3);a*=.5;}return s;}
`,T_=`varying vec2 v;${mm}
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
 gl_FragColor=vec4(sqrt(clamp(col*.42,0.,1.)),clamp(po*al,0.,1.));}`,E_=`varying vec2 v;uniform int tipo,cuantos;uniform sampler2D tira;uniform vec3 forma,claro,oscuro;uniform vec4 rasgo[14],tinte[14];uniform float semilla;${mm}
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
 gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),1.);}`,C_="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";function fm(n,e,t={}){let i=new sn,a=new Bn(-1,1,1,-1,0,1),o=new Et({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:C_,fragmentShader:e}),r=new et(new vn(2,2),o);return r.frustumCulled=!1,i.add(r),{async pinta(s,l,c,u,d=1){let f=new Zt(s,l,{depthBuffer:!1,minFilter:qt,wrapS:hn,anisotropy:4});for(let m in c)t[m].value=c[m];f.scissorTest=!0;for(let m=0;m<d;m++)f.texture.generateMipmaps=m===d-1,f.scissor.set(0,l/d*m,s,l/d),n.setRenderTarget(f),n.render(i,a),n.setRenderTarget(null),await u();return f.texture},acaba(){r.geometry.dispose(),o.dispose()}}}var el=n=>new Oe(n),R_=(n,e,t)=>new st(yn(n*ni)*yn(e*ni),yn(n*ni)*tn(e*ni),tn(n*ni),2*tn(t*ni/2));function Qs(n){let e=[],t=[];for(let i=0;i<14;i++){let[a,o,r,s,l=1]=n[i]??[0,0,1,"#000"];e.push(R_(a,o,r));let c=el(s);t.push(new st(c.r,c.g,c.b,l))}return{rasgo:e,tinte:t,cuantos:n.length}}var gm=(n,e)=>{let t=new An(n,e,1);return t.colorSpace=nn,t.generateMipmaps=!0,t.minFilter=qt,t.magFilter=jt,t.needsUpdate=!0,t},dm=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16));function hm(n){let t=new Uint8Array(1024);for(let i=0,a=0;i<256;i++){let o=i/255*180-90;for(;a<n.length-2&&o>n[a+1][0];)a++;let[r,s]=n[a],[l,c]=n[a+1],u=tl(0,nl(1,(o-r)/(l-r))),d=u*u*(3-2*u),f=dm(s),m=dm(c);for(let h=0;h<3;h++)t[i*4+h]=f[h]+(m[h]-f[h])*d;t[i*4+3]=255}return gm(t,256)}var P_=[[-90,"#7f7a78"],[-53,"#ab9e92"],[-46,"#9d897a"],[-35,"#d8cbb7"],[-30,"#bfa386"],[-27,"#e8dfd0"],[-20.5,"#eae1d1"],[-18,"#ad7650"],[-14,"#925738"],[-7.4,"#a26443"],[-5,"#e6d8bf"],[0,"#f1e7d2"],[5.5,"#e6d2ae"],[7,"#8a5134"],[16.5,"#b28059"],[18.5,"#ede1cb"],[22.5,"#e2cdac"],[24,"#a97650"],[28,"#c9ad8d"],[32,"#ddccb2"],[38,"#b1987f"],[56,"#9d9087"],[90,"#77726f"]],I_=[[-90,"#8d7a4e"],[-60,"#c4ad78"],[-52,"#ab935e"],[-45,"#d6c18c"],[-38,"#bfa56c"],[-30,"#e0cd9a"],[-22,"#c9b079"],[-16,"#e9d9ac"],[-9,"#d8c08a"],[0,"#f6ebc9"],[9,"#d3ba83"],[15,"#eadaac"],[22,"#c4a970"],[29,"#dec996"],[36,"#b99e68"],[44,"#cdb682"],[53,"#a8935f"],[70,"#8f8a68"],[90,"#536f74"]],L_=[[8.4,69.5,13,"#5a3b2c"],[47,-22,17,"#66453a",.8],[-4,0,9,"#5f4032"],[-25,-40,17,"#6b4736"],[-33,145,22,"#6e4937"],[-20,105,17,"#6b4736"],[-28,-90,8,"#6a4635"],[-42.4,70.5,17,"#dba274"],[18.65,-133.8,6,"#d9a376",.8],[-10,-78,5,"#64392a"],[-13.5,-59,5,"#64392a"],[88,0,12,"#f4efe8"],[-87,-45,8,"#f4efe8"]],Hi="#5b5650",D_=[[32.8,-15.6,18.5,Hi],[28,17.5,11,Hi],[8.5,31.4,13,Hi],[17,59.1,8,Hi],[-7.8,51.3,12,Hi],[-15.2,35.5,6,Hi],[-21.3,-16.6,11,Hi],[-24.4,-38.6,7,Hi],[-10,-23.1,7,Hi],[22,-58,18,Hi],[2,-50,17,Hi],[-43.3,-11.4,4,"#e4dfd6",.8],[9.6,-20.1,3.4,"#d8d3ca",.8]];function N_(){let e=new Uint8Array(4096),t=(r,s,l)=>{let c=tl(0,nl(1,(r-s)/(l-s)));return c*c*(3-2*c)},i=7,a=()=>(i=i*16807%2147483647)/2147483647,o=Array.from({length:40},()=>[a()*500+20,a()*6.3,a()]);for(let r=0;r<1024;r++){let s=r/1023,l=66900+73400*s,c=o.reduce((m,[h,v,p])=>m+tn(s*h+v)*p,0)/7,u=0,d=[214,196,164],f=1;l<74500?u=.02:l<91975?(u=.12+.18*t(l,74500,91e3)+c*.13,d=[148,134,114]):l<117570?(u=.8+.18*t(l,92e3,101e3)+c*.16,f=.8+.14*t(l,92e3,108e3)+c*.26,d=[240,216,178]):l<122050?(u=.07+c*.05,d=[150,142,130]):l<136770&&(u=.66-.1*t(l,122100,136e3)+c*.09,f=.9+c*.12,d=[204,188,160],Bf(l-133589)<260&&(u=.02));for(let m=0;m<3;m++)e[r*4+m]=tl(0,nl(255,d[m]*f));e[r*4+3]=tl(0,nl(1,u))*255}return gm(e,1024)}var Vo=1/16.5,pm=[[4.46,18,13,.75],[4.91,23,13.2,1.25],[6.04,24,12.6,.85],[8.87,40,10.6,1.2],[12.24,18,9.4,.6]];function U_(n,e){let t=Bt(20261231),i=()=>rm(-2*Of(1-t()*.999999))*yn(oa*t()),a=[],o=[],r=[],s=h=>{let v=t()*4.65,p=pm[1];for(let y of pm)if((v-=y[3])<0){p=y;break}let g=3+11.2*t()**.8,x=gi-(p[1]-Of(g/p[0])/w_(p[2]*ni)/ni)*ni,_=i()*h*(.5+g*.075);return[(g+_)*yn(x)*Vo,(g+_)*tn(x)*Vo]},l=gi-28*ni,c=(h,v)=>{let p=i()*h,g=i()*v;return[(p*yn(l)-g*tn(l))*Vo,(p*tn(l)+g*yn(l))*Vo]},u=(h,v,p,g,x,_)=>{a.push(h,v,p),o.push(g[0]*x,g[1]*x,g[2]*x),r.push(_)},d=Array.from({length:90},()=>[...s(.1),t()]);for(let h=0;h<n;h++){let v=t(),p,g,x,_,y,M;if(v<.17)[p,g]=c(1.8,.8),x=.75,_=[1,.66+t()*.12,.32+t()*.18],y=.16+t()*.34,M=.8;else if(v<.36){let S=4.4*-Of(1-t()*.96),b=t()*oa;p=S*yn(b)*Vo,g=S*tn(b)*Vo,x=.34,_=[1,.8,.58],y=.1+t()*.26,M=.8}else if(v<.385){let S=d[t()*90|0];p=S[0]+i()*.011,g=S[1]+i()*.011,x=.05,_=[1,.13,.3],y=.1+S[2]*.26,M=2+t()*5}else{[p,g]=s(.3),x=.15;let S=t();_=S<.85?[.34+S*.3,.6+S*.22,1]:[1,.82,.62],y=.12+t()**9*2.6,M=.75+t()**24*2.2}u(p*Pa,i()*x*Vo*Pa*1.7,-g*Pa,_,y,M)}let f=()=>{let h=new St;return h.setAttribute("position",new He(new Float32Array(a),3)),h.setAttribute("color",new He(new Float32Array(o),3)),h.setAttribute("tam",new He(new Float32Array(r),1)),a=[],o=[],r=[],h},m=f();for(let h=0;h<e;h++){let v=t()*2-1,p=t()*oa,g=.94*(.25+.75*t())**.45,x=rm(1-v*v),_=t();Bf(v*g)<.07&&g<Pa||u(g*x*yn(p),v*g,g*x*tn(p),_<.7?[.74,.85,1]:[1,.86,.68],.14+t()**7*2.2,.75+t()**18*1.7)}return[m,f()]}var F_=new W(.6,.6,3);function z_(){let n=new dn,e=new xn({color:"#f3f0e8",emissive:"#4a4c55",roughness:.55,metalness:.05,side:2}),t=new xn({color:"#b9b4aa",roughness:.4,metalness:.8}),i=new xn({color:"#e0a93f",roughness:.28,metalness:1}),a=(r,s,l=[0,0,0],c=[0,0,0])=>{let u=new et(r,s);return u.position.set(...l),u.rotation.set(...c),n.add(u),u};a(new To([[0,0],[.18,.02],[.36,.085],[.48,.16],[.5,.175]].map(([r,s])=>new Xe(r,s)),40),e,[0,0,.1],[gi/2,0,0]),a(new ei(.21,.21,.13,10),i,[0,0,.02],[gi/2,0,0]),a(new ei(.03,.06,.12,12),t,[0,0,.32],[gi/2,0,0]);for(let r=0;r<3;r++){let s=r/3*oa,l=a(new ei(.007,.007,.3,6),t);l.position.set(.11*yn(s),.11*tn(s),.24),l.quaternion.setFromUnitVectors(new W(0,1,0),new W(-.17*yn(s),-.17*tn(s),.22).normalize())}let o=(r,s,l,c=t)=>a(new ei(l,l,s,6),c,[yn(r)*(.18+s/2),tn(r)*(.18+s/2),0],[0,0,r-gi/2]);o(2.75,1.7,.022),o(-.5,.62,.028),o(.75,.6,.026),o(-1.75,1,.016),o(-2.35,1,.016);for(let r of[.42,.58,.74])a(new ei(.05,.05,.13,10),t,[yn(-.5)*r,tn(-.5)*r,0],[0,0,-.5-gi/2]);return a(new ei(.075,.075,.12,12),t,[yn(.75)*.8,tn(.75)*.8,0]),a(new qa(.1,24),i,[yn(-2.05)*.206,tn(-2.05)*.206,.02],[gi/2,-2.05+gi/2,0]),n}function O_(){let e=document.createElement("canvas"),t=512/2;e.width=e.height=512;let i=e.getContext("2d");i.translate(t,t),i.strokeStyle=i.fillStyle="#e3bc74",i.lineCap="round";let a=(r,s,l)=>{i.globalAlpha=l,i.lineWidth=s,i.beginPath(),i.arc(0,0,r,0,oa),i.stroke()};a(236,3,.9),a(214,1.2,.7),a(170,1.6,.8),a(96,1,.5),a(24,1.6,.7);for(let r=0;r<180;r++){let s=r/180*oa,l=r%15?r%5?226:221:214;i.globalAlpha=r%15?.55:.95,i.lineWidth=r%15?1:2,i.beginPath(),i.moveTo(l*yn(s),l*tn(s)),i.lineTo(235*yn(s),235*tn(s)),i.stroke()}i.font="600 25px Fraunces, Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.globalAlpha=.9,[..."EFMAMJJASOND"].forEach((r,s)=>{i.save(),i.rotate((-s-.5)*(oa/12)),i.fillText(r,0,191),i.restore()});for(let r=0;r<8;r++){i.save(),i.rotate(r/8*oa);let s=r%2?92:166;i.globalAlpha=.75,i.lineWidth=1.2,i.beginPath(),i.moveTo(0,-s),i.lineTo(7,-26),i.moveTo(0,-s),i.lineTo(-7,-26),i.stroke(),i.restore()}let o=new ui(e);return o.colorSpace=nn,o.anisotropy=8,o}var B_=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n});async function vm(n,{astros:e,pausa:t,foto:i}){let a=new sn,o=1,r=new dn,s=new dn,l=await B_(i);a.add(new Eo("#8fb0d8",.42));let c=new ea("#fff1dc",4.2);a.add(c);let u=new W(-.8,.4,.46).normalize();c.position.copy(u).multiplyScalar(4);let d=document.createElement("canvas");d.width=512,d.height=256,d.getContext("2d").drawImage(l,0,0,512,256);let f=new gn(d);f.colorSpace=nn,f.wrapS=hn,f.needsUpdate=!0;let m=fm(n,T_),h=await m.pinta(e.disco,e.disco,{},t,e.franjas);m.acaba();let v=fm(n,E_,{tipo:{value:0},cuantos:{value:0},tira:{value:null},forma:{value:new W},claro:{value:new Oe},oscuro:{value:new Oe},rasgo:{value:Qs([]).rasgo},tinte:{value:Qs([]).tinte},semilla:{value:0}}),p=hm(P_),g=hm(I_),x={};x.jupiter=await v.pinta(512,256,{tipo:0,tira:p,forma:new W(2.1,1.15,.36),semilla:2,...Qs([[-22.4,-50,8.5,"#bb4f2c"],[-33,20,3.4,"#efe3d2"]])},t),x.saturno=await v.pinta(256,128,{tira:g,forma:new W(2,.62,.17),semilla:9,cuantos:0},t),x.marte=await v.pinta(512,256,{tipo:1,forma:new W(1.5,.1,.35),claro:el("#d9925c"),oscuro:el("#a65c36"),semilla:7,...Qs(L_)},t),x.luna=await v.pinta(256,128,{forma:new W(1.4,.12,1),claro:el("#b4afa7"),oscuro:el("#8b867f"),semilla:11,...Qs(D_)},t),x.tierra=await v.pinta(512,256,{tipo:2,tira:f,cuantos:0},t);let _=await v.pinta(512,256,{tipo:3},t);v.acaba(),f.dispose(),p.dispose(),g.dispose();let y={disco:{value:h},luz:{value:0},n:{value:e.capas}},M={mapa:{value:_},luz:{value:0}},S=new et(new On(o*.975,64,40),new Et({side:en,transparent:!0,depthWrite:!1,blending:Aa,blendSrc:Oi,blendDst:Ta,uniforms:M,vertexShader:"varying vec2 v;varying vec3 n,p;void main(){v=uv;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying vec3 n,p;uniform sampler2D mapa;uniform float luz;void main(){float z=max(0.,dot(normalize(n),normalize(p))),a=smoothstep(.0,.24,z);vec3 c=texture2D(mapa,v).rgb;gl_FragColor=vec4(c*c*(.35+.65*luz)*a,a*.97);}"}));S.renderOrder=-2;let b=[],E=[],z=[],R=[];for(let ue=0;ue<e.capas;ue++){let ve=ue/(e.capas-1)*2-1,we=Math.sign(ve)*Bf(ve)**1.5*.17;for(let[Je,Se]of[[-1,1],[1,1],[1,-1],[-1,-1]])b.push(Je*Pa,we,Se*Pa),E.push(Je*.5+.5,-Se*.5+.5),z.push(we);let Fe=ue*4;R.push(Fe,Fe+1,Fe+2,Fe,Fe+2,Fe+3)}let D=new St;D.setAttribute("position",new He(new Float32Array(b),3)),D.setAttribute("uv",new He(new Float32Array(E),2)),D.setAttribute("h",new He(new Float32Array(z),1)),D.setIndex(R);let L=ue=>{let ve=0;for(let we=0;we<e.capas;we++)ve+=sm(-((z[we*4]/ue)**2));return 1/ve},w=new et(D,new Et({side:2,transparent:!0,depthWrite:!1,blending:Aa,blendSrc:Oi,blendDst:Ta,uniforms:y,vertexShader:"attribute float h;varying vec2 v;varying float vh;void main(){v=uv;vh=h;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying float vh;uniform sampler2D disco;uniform float luz;void main(){vec2 q=v*2.-1.;float r=length(q);if(r>1.)discard;float a=abs(vh);
 float H=mix(.100,.020,smoothstep(.02,.34,r)),w=exp(-vh*vh/(H*H))*mix(${L(.1).toFixed(4)},${L(.02).toFixed(4)},smoothstep(.02,.34,r));
 vec4 c=texture2D(disco,v,step(.001,a)*.8+a*30.);float o=smoothstep(1.,.80,r),po=c.a*.88*step(a,.001)*o;vec3 e=c.rgb*c.rgb;
 gl_FragColor=vec4(e*w*luz*o*4.7,po*min(1.,luz));}`}));w.renderOrder=5;let T=new et(new vn(1,1),new Et({transparent:!0,depthWrite:!1,...Ti,uniforms:y,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);c.xy+=v*vec2(.46,.34);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 v;uniform float luz;void main(){float r=length(v);if(r>1.)discard;float f=1.-r;f*=f;gl_FragColor=vec4((vec3(1.,.50,.17)*.20*exp(-r*r*5.)+vec3(1.,.70,.36)*.70*exp(-r*r*70.)+vec3(1.,.90,.72)*2.2*exp(-r*r*700.))*f*luz,1.);}"}));T.renderOrder=6,T.frustumCulled=!1;let A={px:{value:1},luz:{value:0}},C=new Et({transparent:!0,depthWrite:!1,...Ti,uniforms:A,vertexShader:"attribute vec3 color;attribute float tam;uniform float px,luz;varying vec3 c;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;float s=tam*px*4.4/-p.z,k=max(s,1.5);gl_PointSize=k;c=color*luz*min(1.,s*s/(k*k));}",fragmentShader:"varying vec3 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(c*(exp(-r*4.2)-.015)*1.5,1.);}"}),[U,H]=U_(e.n,e.fuera).map(ue=>new Sa(ue,C));U.renderOrder=H.renderOrder=7;let P=new dn;P.add(w,T),s.add(S,P,U,H),r.add(s),r.rotation.set(lm[0],0,lm[1]),a.add(r);let F=new On(1,48,32),V=N_(),j={},Y=new W,q=(ue,{mapa:ve,aire:we=[0,0,0],brillo:Fe=1,an:Je=null})=>{let Se={mapa:{value:ve},sol:{value:u},cen:{value:new W},aire:{value:new W(...we)},brillo:{value:Fe},dia:{value:1},polo:{value:Y},an:{value:new Xe(...Je??[0,0])},aro:{value:V}},je=new et(F,new Et({uniforms:Se,vertexShader:"varying vec2 v;varying vec3 n,p,o;void main(){v=uv;vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;o=normalize(mat3(modelMatrix)*position);n=normalize(transpose(inverse(mat3(modelMatrix)))*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 v;varying vec3 n,p,o;uniform sampler2D mapa,aro;uniform vec3 sol,cen,aire,polo;uniform vec2 an;uniform float brillo,dia;
void main(){vec3 N=normalize(n),V=normalize(cameraPosition-p);vec3 a=texture2D(mapa,v).rgb;a*=a;float l=dot(N,sol),mu=max(dot(N,V),0.),d=smoothstep(-.10,.25,l)*max(l+.05,0.);
 // La sombra de los anillos sobre las nubes.
 if(an.y>0.){float k=dot(sol,polo),t=-dot(o,polo)/k;if(t>0.){float r=(length(o+sol*t)-an.x)/(an.y-an.x);if(r>0.&&r<1.)d*=1.-texture2D(aro,vec2(r,.5),1.).a*.80;}}
 // El centro de la galaxia ilumina con luz tibia el lado que no ve al Sol.
 float g=max(dot(N,normalize(-p)),0.);vec3 c=a*brillo*(vec3(1.,.95,.87)*d*2.35*dia+vec3(1.,.66,.36)*g*g*.42+vec3(.10,.15,.28)*.34);
 c+=aire*pow(1.-mu,2.4)*(.08+1.15*smoothstep(-.25,.5,l)*dia);gl_FragColor=vec4(c,1.);}`}));return je.frustumCulled=!1,a.add(je),{m:je,u:Se,id:ue}};j.saturno=q("saturno",{mapa:x.saturno,brillo:1.05,aire:[.3,.25,.14],an:Tn.saturno.anillo}),j.jupiter=q("jupiter",{mapa:x.jupiter,brillo:1.08,aire:[.24,.2,.15]}),j.tierra=q("tierra",{mapa:x.tierra,brillo:1.15,aire:[.18,.46,1.15]}),j.marte=q("marte",{mapa:x.marte,brillo:1.35,aire:[.34,.2,.12]}),j.luna=q("luna",{mapa:x.luna,brillo:1.25});let ee={aro:{value:V},sol:{value:u},polo:{value:Y},an:{value:new Xe(...Tn.saturno.anillo)},dia:{value:1}},te=new et(new Cs(Tn.saturno.anillo[0],Tn.saturno.anillo[1],128,1).rotateX(-gi/2),new Et({side:2,transparent:!0,depthWrite:!1,blending:Aa,blendSrc:Oi,blendDst:Ta,uniforms:ee,vertexShader:"varying vec3 q,p;varying vec2 l;void main(){l=position.xz;q=mat3(modelMatrix)*position/length(modelMatrix[0].xyz);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 q,p;varying vec2 l;uniform sampler2D aro;uniform vec3 sol,polo;uniform vec2 an;uniform float dia;void main(){float r=(length(l)-an.x)/(an.y-an.x);vec4 a=texture2D(aro,vec2(r,.5));float b=dot(q,sol),s=b<0.?smoothstep(.97,1.03,length(q-sol*b)):1.;
 float m=step(0.,dot(sol,polo)*dot(normalize(cameraPosition-p),polo));gl_FragColor=vec4(a.rgb*vec3(1.,.95,.87)*mix(.28,1.18,m)*(s*.97+.03)*dia*a.a,a.a);}`}));te.frustumCulled=!1,a.add(te);let be={px:{value:1},dia:{value:1}},de=new St;de.setAttribute("position",new He(new Float32Array(12),3));let K=new Sa(de,new Et({transparent:!0,depthWrite:!1,...Ti,uniforms:be,vertexShader:"uniform float px;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(2.2,px);}",fragmentShader:"uniform float dia;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(vec3(1.,.93,.80)*exp(-r*4.)*1.5*dia,1.);}"}));K.frustumCulled=!1,K.renderOrder=8,a.add(K);let ce=z_();ce.scale.setScalar(Tn.voyager.r*1.5),a.add(ce),ce.traverse(ue=>ue.frustumCulled=!1);let Me=[],Ae=[];for(let ue of[0,1])for(let ve=0;ve<=18;ve++){let we=Me.length/3;Me.push(ve/18,-1,ue,ve/18,1,ue),ve<18&&Ae.push(we,we+1,we+2,we+2,we+1,we+3)}let Pe=new St;Pe.setAttribute("position",new He(new Float32Array(Me),3)),Pe.setIndex(Ae);let ye={cen:{value:new W},sol:{value:u},va:{value:new W},t:{value:0},luz:{value:1}},Be=new et(Pe,new Et({side:2,transparent:!0,depthWrite:!1,...Ti,uniforms:ye,vertexShader:"uniform vec3 cen,sol,va;varying vec3 d;varying float s;void main(){float k=position.x;d=position;vec3 e=normalize(-sol),p=cen+e*k*mix(.56,.44,position.z)-va*k*k*mix(.02,.17,position.z);vec3 z=normalize(cross(e,cameraPosition-p));p+=z*position.y*mix(.008+.022*k,.012+.085*k,position.z);s=smoothstep(.955,.84,length(p));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec3 d;varying float s;uniform float t,luz;void main(){float l=min(1.,abs(d.y)),k=clamp(d.x,0.,1.),a=exp(-l*l*3.2)*smoothstep(1.,.7,l)*smoothstep(0.,.02,k)*pow(1.-k,1.7);a*=d.z<.5?.72+.28*sin(d.y*9.+k*22.-t*.5)*sin(d.y*4.-k*13.+t*.3):.86+.14*sin(d.y*13.+k*5.);gl_FragColor=vec4((d.z<.5?vec3(.26,.56,1.)*1.15:vec3(1.,.86,.66)*.62)*a*s*luz,1.);}"}));Be.frustumCulled=!1,Be.renderOrder=9,a.add(Be);let ke=new et(new vn(1,1),new Et({transparent:!0,depthWrite:!1,...Ti,uniforms:ye,vertexShader:"uniform vec3 cen;varying vec2 v;void main(){v=uv*2.-1.;vec4 c=viewMatrix*vec4(cen,1.);c.xy+=v*.075;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 v;uniform float luz;void main(){float r=dot(v,v);if(r>1.)discard;gl_FragColor=vec4((vec3(.42,.86,.86)*.42*exp(-r*7.)*(1.-r)+vec3(1.,.98,.92)*2.6*exp(-r*150.))*luz,1.);}"}));ke.frustumCulled=!1,ke.renderOrder=10,a.add(ke);let dt=Object.keys(Tn),pt=[],Ht=[];dt.forEach((ue,ve)=>{for(let Fe=0;Fe<96;Fe++)for(let Je of[0,1]){let Se=$(ue,0,new W,(Fe+Je)/96*oa);pt.push(Se.x,Se.y,Se.z),Ht.push((Fe+Je)/96*oa,ve)}});let yt=new St;yt.setAttribute("position",new He(new Float32Array(pt),3)),yt.setAttribute("dato",new He(new Float32Array(Ht),2));let kt={va:{value:dt.map(()=>0)},luz:{value:0}},$e=new ws(yt,new Et({transparent:!0,depthWrite:!1,...Ti,uniforms:kt,vertexShader:`attribute vec2 dato;uniform float va[${dt.length}];varying float k;void main(){int i=int(dato.y+.5);float s=i==4?-1.:1.;k=mod((va[i]-dato.x)*s,6.2831853)/6.2831853;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying float k;uniform float luz;void main(){gl_FragColor=vec4(vec3(1.,.80,.48)*(.030+.30*pow(1.-k,7.))*luz,1.);}"}));$e.renderOrder=4,s.add($e);let Sn=(ue,ve)=>Tn[ue].fase+Tn[ue].vel*ve+(ue in j?A_*tn(ve*(.011+Tn[ue].r*.06)):0);function $(ue,ve,we,Fe){let Je=Tn[ue],Se=Fe??Sn(ue,ve);return we.set(Je.a*tn(Se),Je.h+Je.ladea*tn(Se-.9),Je.a*yn(Se))}let Xt=eo(o,{tapa:"#080c1c"}),Ft=new et(new qa(.465,64).rotateX(-gi/2),new xn({map:O_(),transparent:!0,roughness:.32,metalness:.75,depthWrite:!1})),Lt=Qa(o,"#ffa63f",{estrellas:1}),Z=to({R:o,cy:0,n:300,colores:["#ffe2a6","#fff6dc","#9fc4ff","#ff9fb4","#ffffff"],forma:1});Ft.position.y=-.796,a.add(Xt,Ft,Lt,Z.o);let ze=new an,De=new an,Te=new W(0,1,0),k=new W,N=new W,Q=new W,ae=new rt,he=new an,le=Object.fromEntries([...dt,"luna"].map(ue=>[ue,new W])),Ee=Object.fromEntries(um.map(ue=>{let[ve,we]=Tn[ue].eje;return[ue,new an().setFromAxisAngle(new W(1,0,0),ve).multiply(new an().setFromAxisAngle(new W(0,0,1),we))]}));Y.copy(Te).applyQuaternion(Ee.saturno);let re=0,ie=0,Ce=0,X=0,ge=ue=>ue.applyQuaternion(De).applyQuaternion(ze),pe={saturno:Tn.saturno.r*1.5,jupiter:Tn.jupiter.r,tierra:Tn.tierra.r,luna:.03,marte:Tn.marte.r,halley:.06,voyager:.11};return{S:a,R:o,cy:0,fija:!0,nev:Z,sitio:le,desvio:{halley:2.05},antes({dt:ue,t:ve,giro:we,noche:Fe,crece:Je,r:Se,dpr:je,quieto:ut}){let Ne=Je*Je*(3-2*Je);ut||(re+=ue*(1+ie*6)),ie*=sm(-ue*.55),ie<.002&&(ie=0),ut||(Ce-=ue*(.012+ie*.9)),X=Ce-(1-Ne)*-1.4,s.rotation.y=-we,P.rotation.y=U.rotation.y=X,P.scale.setScalar(.55+.45*Ne),U.scale.setScalar(.7+.3*Ne),ze.copy(r.quaternion),De.setFromAxisAngle(Te,-we);let wt=Ne*(1+.32*Fe),at=1-.45*Fe;y.luz.value=wt,A.luz.value=Ne*(1+.5*Fe),M.luz.value=Ne,A.px.value=Se*je*.0046,kt.luz.value=Ne*(1+.6*Fe),ye.luz.value=Ne,ye.t.value=ut?0:ve,ee.dia.value=be.dia.value=at,be.px.value=Se*je*.02;for(let Jt of dt)ge($(Jt,re,le[Jt]));ge(k.set(tn(re*.11+2.2)*.125,.03*tn(re*.11+1),yn(re*.11+2.2)*.125)),le.luna.copy(le.tierra).add(k);for(let[Jt,kn]of dt.entries())kt.va.value[Jt]=Sn(kn,re);let gt=.2+.8*Ne;for(let Jt of um){let kn=j[Jt];kn.m.position.copy(le[Jt]),kn.m.quaternion.copy(Ee[Jt]).multiply(he.setFromAxisAngle(Te,re*Tn[Jt].gira+Tn[Jt].cara)),kn.m.scale.setScalar(Tn[Jt].r*gt),Jt==="jupiter"&&(kn.m.scale.y*=.935),Jt==="saturno"&&(kn.m.scale.y*=.9),kn.u.dia.value=at}j.luna.m.position.copy(le.luna),j.luna.m.scale.setScalar(.0185*gt),j.luna.u.dia.value=at,te.position.copy(le.saturno),te.quaternion.copy(Ee.saturno),te.scale.setScalar(Tn.saturno.r*gt),te.renderOrder=N.copy(le.saturno).applyQuaternion(he.copy(ze).invert()).y<0&&le.saturno.z<0?3:11;for(let Jt=0;Jt<4;Jt++){let kn=Tn.jupiter.r*[1.55,1.95,2.5,3.2][Jt],za=re*[.21,.15,.1,.06][Jt]+Jt*1.9;de.attributes.position.setXYZ(Jt,le.jupiter.x+kn*yn(za),le.jupiter.y+kn*.12*tn(za),le.jupiter.z+kn*tn(za))}de.attributes.position.needsUpdate=!0,K.visible=Ne>.6,ce.position.copy(le.voyager),ae.lookAt(k.copy(le.tierra).lerp(F_,.32),le.voyager,Q.set(.35,1,0)),ce.quaternion.setFromRotationMatrix(ae),ye.cen.value.copy(le.halley),ye.va.value.copy(ge($("halley",re+3,N))).sub(le.halley).normalize(),c.intensity=4.2-2.2*Fe,a.environmentIntensity=1.15-.75*Fe;let xi=Lt.userData.u;xi.noche.value=Fe,xi.rp.value=Se*je,xi.t.value=ut?0:ve,Z.u.px.value=Se*.05*je,Z.mueve(ue,ve)},agita(ue=1){ie=nl(1,ie+.8*ue),Z.agita(ue)},mira(){},ancla(ue,ve=N){return ue==="aqui"?ve.set(cm[0]*Pa,0,-cm[1]*Pa).applyAxisAngle(Te,X):le[ue]?ue==="luna"?ve.copy(le.luna).applyQuaternion(he.copy(ze).invert()).applyQuaternion(he.copy(De).invert()):$(ue,re,ve):null},alMundo:ge,tapa(ue,ve,we){let Fe=Q.set(0,4.4*tn(8.5*ni),4.4*yn(8.5*ni)),Je=new an().setFromAxisAngle(Te,-we),Se=N.copy(ve).applyQuaternion(Je).applyQuaternion(ze);if(Se.z<-.3)return!0;let je=k.copy(Se).sub(Fe),ut=je.length();je.divideScalar(ut);for(let Ne of["saturno","jupiter","tierra","marte"]){if(Ne===ue)continue;let wt=$(Ne,re,new W).applyQuaternion(Je).applyQuaternion(ze).sub(Fe),at=wt.dot(je);if(at<ut&&wt.addScaledVector(je,-at).length()<pe[Ne])return!0}return!1},toca(ue,ve){let we=null,Fe=1;for(let Se in le){let je=k.copy(le[Se]).sub(ue.origin),ut=je.dot(ue.direction),Ne=je.addScaledVector(ue.direction,-ut).length()/tl(pe[Se],ve*(Se==="luna"?.45:.8));Ne<Fe&&(Fe=Ne,we=Se)}if(we)return{id:we};N.copy(Te).applyQuaternion(ze);let Je=-ue.origin.dot(N)/ue.direction.dot(N);return Je>0&&k.copy(ue.direction).multiplyScalar(Je).add(ue.origin).length()<Pa?{id:"galaxia"}:null}}}var k_="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Ia=4;function xm(n){let e={type:qn,depthBuffer:!1},t=new Zt(4,4,{type:qn,samples:4}),i=new Zt(2,2,e),a=Array.from({length:5},()=>new Zt(2,2,e)),o=Array.from({length:4},()=>new Zt(2,2,e)),r=new sn,s=new Bn(-1,1,1,-1,0,1),l=new et(new vn(2,2));l.frustumCulled=!1,r.add(l);let c=(L,w)=>new Et({uniforms:w,depthTest:!1,depthWrite:!1,vertexShader:k_,fragmentShader:`varying vec2 v;
`+L}),u={value:Array.from({length:Ia},()=>new st(0,0,1,0))},d={value:Array.from({length:Ia},()=>new Oe(0,0,0))},f={value:new Xe(1,1)},m={value:0},h={value:0},v=c(`uniform vec4 esf[${Ia}];uniform vec3 tin[${Ia}];uniform vec2 tam;uniform float noche;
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
 gl_FragColor=vec4(c,0.);}`,{esf:u,tin:d,tam:f,noche:m}),p=c("uniform sampler2D a;uniform vec2 px;vec4 s(float x,float y){return min(texture2D(a,v+vec2(x,y)*px),vec4(18.));}void main(){gl_FragColor=s(0.,0.)*.25+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125+(s(-2.,0.)+s(2.,0.)+s(0.,-2.)+s(0.,2.))*.0625;}",{a:{value:null},px:{value:new Xe}}),g=c("uniform sampler2D a,b;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<8;i++){float g=float(i)*.7854;c+=texture2D(a,v+vec2(cos(g),sin(g))*px*1.4).rgb;}gl_FragColor=vec4(texture2D(b,v).rgb+(c/8.)*.85,1.);}",{a:{value:null},b:{value:null},px:{value:new Xe}}),x={value:Array.from({length:Ia},()=>new W(1.012,.255,.675))},_={tex:{value:t.texture},luzB:{value:o[0].texture},suave1:{value:a[1].texture},suave0:{value:a[0].texture},fon:{value:i.texture},pie:x,esf:u,tam:f,noche:m,t:h,velo:{value:0},veloC:{value:new Oe}},y=c(`uniform sampler2D tex,luzB,suave0,suave1,fon;uniform vec4 esf[${Ia}];uniform vec3 pie[${Ia}];uniform vec2 tam;uniform float noche,t,velo;uniform vec3 veloC;
vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec2 p=v*tam;vec4 T=texture2D(tex,v);vec3 c=T.rgb+texture2D(fon,v).rgb*(1.-clamp(T.a,0.,1.));
 // Reflejo en la mesa pulida: la imagen de arriba, volteada, cada vez m\xE1s borrosa y tenue.
 for(int i=0;i<${Ia};i++){vec4 e=esf[i];if(e.w<=0.)continue;float x=(p.x-e.x)/e.z;if(abs(x)>1.05)continue;
  // La peana es redonda: su orilla de enfrente toca la mesa m\xE1s abajo que los lados.
  float yc=e.y-e.z*(pie[i].x+pie[i].y*sqrt(max(0.,1.-x*x/(pie[i].z*pie[i].z)))),d=(yc-p.y)/e.z;if(d<0.||d>.9)continue;vec2 w=vec2(p.x,yc+d*e.z)/tam;vec4 r=mix(texture2D(suave0,w),texture2D(suave1,w),smoothstep(.0,.30,d));c+=r.rgb*min(r.a,1.)*.34*exp(-d*3.8)*e.w;}
 c+=texture2D(luzB,v).rgb*mix(.040,.085,noche);c=aces(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c,smoothstep(0.,1.,c),.14);
 c=mix(c,veloC,velo);float gr=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(t)*61.,vec2(.06711056,.00583715))));c=pow(max(c,0.),vec3(1./2.2));c+=(gr-.5)*.014;gl_FragColor=vec4(c,1.);}`,_),M=(L,w)=>{l.material=L,n.setRenderTarget(w),n.render(r,s)},S=0,b=0,E="",z=new Xe,R=L=>Math.max(2,Math.floor(L));function D(){n.getDrawingBufferSize(z),!(z.x===S&&z.y===b)&&(S=z.x,b=z.y,E="",t.setSize(S,b),i.setSize(R(S/2),R(b/2)),a.forEach((L,w)=>L.setSize(R(S/2**(w+1)),R(b/2**(w+1)))),o.forEach((L,w)=>L.setSize(R(S/2**(w+1)),R(b/2**(w+1)))))}return{u:_,pie:x.value,esf:u.value,tin:d.value,tam:f.value,rt:t,muestras(L){un.muestras.value=Math.max(1,L),t.samples!==L&&(t.dispose(),t.samples=L,E="")},empieza(L){D();let w=[m.value,...u.value.flatMap(T=>[T.x,T.y,T.z,T.w]),...d.value.map(T=>T.r)].map(T=>T.toFixed(2)).join(" ");w!==E&&(E=w,M(v,i)),n.setRenderTarget(t),L&&n.clear()},acaba(){for(let L=0;L<5;L++){let w=L?a[L-1]:t;p.uniforms.a.value=w.texture,p.uniforms.px.value.set(1/w.width,1/w.height),M(p,a[L])}for(let L=3;L>=0;L--){let w=L===3?a[4]:o[L+1];g.uniforms.a.value=w.texture,g.uniforms.b.value=a[L].texture,g.uniforms.px.value.set(1/w.width,1/w.height),M(g,o[L])}M(y,null)}}}var{PI:Mm,sin:kf,cos:P0,min:Vf,max:Gf,sqrt:bm,abs:I0,exp:_m,tan:V_}=Math,ym=24,il=4.4,Sm=8.5*Mm/180;function wm(n,{nivel:e=2,calma:t=!1}={}){let i=new m0({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});i.outputColorSpace=_a,i.toneMapping=Mi,i.shadowMap.enabled=!0,i.shadowMap.type=Co,i.autoClear=!1,i.info.autoReset=!1;let a=xm(i),o=new $n(ym,1,.1,100),r=[],s=new W,l=new W,c=new Ls,u=new Xe,d=new W,f=[0,1].map(A=>{let C=M0();return Xn.noche.value=A,C.u.sol.value.set(-.5,A?-.2:.6,.6).normalize(),C.u.luna.value.set(-.45,.62,.5).normalize(),C.entorno(i)});Xn.noche.value=0;let m=bm(il*il-1),h=(A,C)=>{let U=kf(C),H=P0(C),P=j=>(1.045*H+j*U)*m/(il+1.045*U-j*H),F=P(.712),V=P(-.712);A.set((F+V)/2,(F-V)/2,.712*m/(il+1.045*U)*1.006)},v=1,p=1,g=1,x=0,_=0,y=0,M=!1,S=0,b=0,E="",z=[1.5,1.75,2][e];function R(){v=Gf(1,n.clientWidth),p=Gf(1,n.clientHeight),i.setPixelRatio(Vf(devicePixelRatio||1,z)*g),i.setSize(v,p,!1),a.muestras(i.getPixelRatio()>=1.45?2:4),a.tam.set(v,p),o.aspect=v/p,b=0}function D(A,C){let U={el:A,tinte:new Oe(C),m:null,x:0,y:0,r:1,giro:0,vel:0,inc:0,ve:0,veM:1,crece:0,listo:!1};return r.push(U),U}function L(A){let C=A.m,U=il*C.R,H=C.fija?0:A.giro,P=Sm+A.inc;s.set(0,C.cy,0),l.set(kf(H)*P0(P),kf(P),P0(H)*P0(P)),o.position.copy(s).addScaledVector(l,U),o.lookAt(s),o.near=U-C.R*1.5,o.far=U+C.R*1.6,o.zoom=A.r*2*V_(ym*Mm/360)*bm(U*U-C.R*C.R)/(p*C.R),o.setViewOffset(v,p,v/2-A.x,p/2-A.y,v,p),o.updateMatrixWorld(),un.ojo.value.copy(s).addScaledVector(l,Gf(C.R*2.3,1176*C.R/(A.r*1.15)))}function w(A){let C=A.r*1.02,U=A.x<C||A.x+C>v||A.y<C||A.y+C>p?[A.x,A.y,A.r,v,p].map(Math.round).join():"",H=A.vista;return H&&H.corte===U&&I0(A.r/H.r-1)<.03&&I0(A.giro-H.giro)<.05?!1:(A.vista={corte:U,r:A.r,giro:A.giro},!0)}function T(A){x+=A,un.tiempo.value=Xn.tiempo.value=x,Xn.viento.value=.55,Xn.copaP.value.z=0,_+=(y-_)*(1-_m(-A*1.35)),I0(y-_)<.002&&(_=y),a.u.noche.value=_,a.u.t.value=x,r.forEach((F,V)=>{F.ve+=(F.veM-F.ve)*(1-_m(-A*5)),a.esf[V].set(F.x,p-F.y,F.r,F.m?F.ve:0),h(a.pie[V],Sm+F.inc),a.tin[V].copy(F.tinte).multiplyScalar(.35+.65*F.crece)});let C=r.filter(F=>F.m&&F.ve>.01&&F.x+F.r*1.3>0&&F.x-F.r*1.3<v&&F.y+F.r*1.3>0&&F.y-F.r*1.3<p).sort((F,V)=>F.r-V.r),U=C.map(F=>[F.x,F.y,F.r,F.ve].map(V=>V.toFixed(1)).join()).join(" ")+i.getPixelRatio();b=U===E?b+1:0,E=U;let H=C.some((F,V)=>C.some((j,Y)=>Y>V&&I0(F.x-j.x)<(F.r+j.r)*1.02&&F.y-F.r*1.02<j.y+j.r*1.32&&j.y-j.r*1.02<F.y+F.r*1.32)),P=M&&C.length>1&&b>2&&!H;S++,i.info.reset(),a.empieza(!P),C.forEach((F,V)=>{if(F.dt=(F.dt||0)+A,P&&S%C.length!==V)return;let j=Vf(.1,F.dt);if(F.dt=0,F.crece=Vf(1,F.crece+j/(t?.01:1.9)),L(F),F.m.S.environment=f[_>.5?1:0],F.m.antes({dt:j,t:x,C:o,cambia:w(F),ojo:un.ojo.value,giro:F.giro,noche:_,crece:F.crece,r:F.r,dpr:i.getPixelRatio(),quieto:t}),i.setRenderTarget(a.rt),P){a.rt.scissorTest=!0;let Y=i.getPixelRatio();a.rt.scissor.set((F.x-F.r*1.02)*Y,(p-F.y-F.r*1.32)*Y,F.r*2.04*Y,F.r*2.34*Y),i.setRenderTarget(a.rt),i.clear()}else i.clearDepth();i.render(F.m.S,o),P&&(a.rt.scissorTest=!1)}),a.acaba()}return{R:i,L:a,Q:r,C:o,entornos:f,agrega:D,mide:R,cuadro:T,toma:L,get W(){return v},get H(){return p},get t(){return x},get noche(){return _},lampara(A,C){y=A,C&&(_=A)},calidad(A){g=A,R()},set turnos(A){M=A},get turnos(){return M},proyecta(A,C){L(A),d.copy(C).sub(s).divideScalar(A.m.R);let U=d.dot(l);return d.copy(C).project(o),{x:(d.x+1)*.5*v,y:(1-d.y)*.5*p,z:U}},rayo(A,C,U){return L(A),c.setFromCamera(u.set(C/v*2-1,1-U/p*2),o),c.ray}}}var{sin:Nt,cos:L0,abs:Am,PI:qi,min:Vr,max:no,atan2:al,sqrt:qf,acos:Tm,exp:Go,hypot:D0}=Math,Em=qi*2,Ho=ta.clamp,io=ta.lerp,ao=ta.smoothstep,Un=(n=0,e=0,t=0)=>new W(n,e,t);var U0=new Map,Rm=new Map;globalThis.MESO_PAQUETE=(n,e)=>{U0.set(n,e),Rm.get(n)?.(e)};function G_(n){return U0.has(n)?Promise.resolve(U0.get(n)):new Promise((e,t)=>{Rm.set(n,e);let i=document.createElement("script");i.src=n.endsWith("~")?(globalThis.MESO_LIGEROS||"ligeros/")+n.slice(0,-1)+".js":(globalThis.MESO_RAIZ||"modelos/")+n+".js",i.onerror=()=>t(new Error("No se pudo cargar "+n)),document.head.append(i)})}var Pm=async n=>{try{return new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+n)).arrayBuffer())}catch{return Uint8Array.from(atob(n),e=>e.charCodeAt(0))}};async function Hf(n,e,t){let i=new Blob([await Pm(n)],{type:"image/webp"}),a=await createImageBitmap(i,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=new gn(a);return o.flipY=!1,o.colorSpace=e?nn:ki,o.anisotropy=t,o.needsUpdate=!0,o}var Wi;function Cm(){if(Wi)return Wi;let n=256,e=20,t=new Uint8Array(n*n*4),i=99,a=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=Array.from({length:e*e},()=>[.15+.7*a(),.15+.7*a()]),r=l=>(l+e)%e,s=new Float32Array(n*n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){let u=c/n*e,d=l/n*e,f=u|0,m=d|0,h=9,v=9;for(let p=m-1;p<=m+1;p++)for(let g=f-1;g<=f+1;g++){let[x,_]=o[r(g)+r(p)*e],y=(g+x-u)**2+(p+_-d)**2;y<h?(v=h,h=y):y<v&&(v=y)}s[l*n+c]=Vr(1,(qf(v)-qf(h))*2.6)*.8+(1-h)*.25+a()*.05}for(let l=0;l<n;l++)for(let c=0;c<n;c++){let u=(f,m)=>s[(l+m+n)%n*n+(c+f+n)%n],d=(l*n+c)*4;t[d]=128+Ho((u(-1,0)-u(1,0))*95,-127,127),t[d+1]=128+Ho((u(0,-1)-u(0,1))*95,-127,127),t[d+2]=s[l*n+c]*230,t[d+3]=255}return Wi=new An(t,n,n),Wi.wrapS=Wi.wrapT=hn,Wi.magFilter=jt,Wi.minFilter=qt,Wi.generateMipmaps=!0,Wi.anisotropy=4,Wi.needsUpdate=!0,Wi}var Wf=new Map;function H_(n,e){let t=n+e;if(Wf.has(t))return Wf.get(t);let i=new Pr({color:"#fff",roughness:.12,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.25});return i.onBeforeCompile=a=>{wi(a),a.uniforms.iris={value:new Oe(n)},a.uniforms.ran={value:e==="ranura"?1:0},a.vertexShader=`varying vec3 vO;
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
  c=mix(c,vec3(.004),o.x>0.?pup:0.);diffuseColor.rgb=c;`)},Wf.set(t,i),i}var Im=new xn({vertexColors:!0,roughness:.4});Im.onBeforeCompile=n=>{wi(n),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.66,.33,smoothstep(.02,.35,dot(vColor.rgb,vec3(.33))));")};var Lm=new xn({vertexColors:!0,roughness:.92});Lm.onBeforeCompile=n=>{wi(n),n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor*=.12;material.specularF90=.06;`)};var N0=new Map,W_=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());function q_(n,e,t,i,a){let o=new i(t),r=t/a,s=i.BYTES_PER_ELEMENT;for(let l=0;l<a;l++){let c=e+l*r*s,u=0;for(let d=0;d<r;d++){let f=n[c+d];for(let m=1;m<s;m++)f|=n[c+m*r+d]<<8*m;u=u+f|0,o[d*a+l]=u}}return o}async function j_(n,e){let t=await G_(n),i=await Pm(t.bin),a=t.z?await W_(i):i,o=new DataView(a.buffer),r=o.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(a.subarray(4,4+r))),l=4+r,c={uint16:Uint16Array,int8:Int8Array,uint8:Uint8Array,uint32:Uint32Array},u=S=>{let[b,E,z,R]=s.buf[S];return t.z?q_(a,l+b,E,c[z],R):new c[z](a.buffer.slice(l+b,l+b+E*c[z].BYTES_PER_ELEMENT))},d=S=>{let b=u(S),E=b.length/4,z=new Float32Array(E*3);for(let R=0;R<E;R++)for(let D=0;D<3;D++)z[R*3+D]=b[R*4+D]/65535*s.esc+s.min[D];return new He(z,3)},f=new St;f.setAttribute("position",d("pos")),f.setAttribute("normal",new He(u("nor"),4,!0)),f.setAttribute("uv",new He(u("uv"),2,!0)),f.setAttribute("skinIndex",new He(u("hue"),4)),f.setAttribute("skinWeight",new He(u("pes"),4,!0)),f.setIndex(new He(u("idx"),1));let m=new St,h=u("xhue"),v=new Uint8Array(h.length);for(let S=0;S<v.length;S+=4)v[S]=255,h[S+1]=h[S+2]=h[S+3]=0;let p=u("xcol"),g=new Float32Array(p.length/4*3);for(let S=0;S<g.length/3;S++)for(let b=0;b<3;b++)g[S*3+b]=(p[S*4+b]/255)**2.2;m.setAttribute("position",d("xpos")),m.setAttribute("normal",new He(u("xnor"),4,!0)),m.setAttribute("color",new He(g,3)),m.setAttribute("skinIndex",new He(h,4)),m.setAttribute("skinWeight",new He(v,4,!0)),m.setIndex(new He(u("xidx"),1));let[x,_,y]=await Promise.all([Hf(t.color,!0,e),Hf(t.normal,!1,e),Hf(t.orm,!1,4)]),M=[];{let S=f.attributes.position.array,b=f.attributes.skinIndex.array,E=s.huesos.length,z=Array.from({length:E},()=>[]),R=s.huesos.map((A,C)=>s.huesos.findIndex((U,H)=>U[1]===C&&U[0]!=="mandibula")),D=Un(),L=Un(),w=Un(),T=new Ds;for(let A=0;A<S.length/3;A+=n.endsWith("~")?1:5){let C=b[A*4],U=R[C];U<0||(D.set(...s.huesos[C][2]),L.set(...s.huesos[U][2]),w.set(S[A*3],S[A*3+1],S[A*3+2]),(s.huesos[C][0][0]==="p"||s.huesos[C][0][0]==="l")&&(w.y*=.8),T.set(D,L).closestPointToPoint(w,!0,D),z[C].push(D.distanceTo(w)))}s.huesos.forEach(([A],C)=>{let U=R[C];if(A==="cabeza"){M.push({k:C,h:-1,r:s.cabeza.e*.24,nm:A});return}U<0||z[C].length<8||(z[C].sort((H,P)=>H-P),M.push({k:C,h:U,r:z[C][z[C].length*.6|0],nm:A}))})}return{D:s,g:f,x:m,map:x,normalMap:_,orm:y,tramos:M}}async function jf(n,{aniso:e=8}={}){let t=N0.get(n);t||N0.set(n,t={usos:0,p:j_(n,e)}),t.usos++;let i=await t.p.catch(Z=>{throw N0.delete(n),Z}),{D:a,g:o,x:r,map:s,normalMap:l,orm:c}=i,u=a.talla,d=new dn,f=new dn;f.rotation.x=-qi/2,d.add(f);let m=a.huesos.map(([Z])=>{let ze=new Cr;return ze.name=Z,ze}),h={},v={};a.huesos.forEach(([Z,ze,De],Te)=>{h[Z]=m[Te],v[Z]=Un(...De),ze<0?(m[Te].position.set(...De),f.add(m[Te])):(m[Te].position.set(De[0]-a.huesos[ze][2][0],De[1]-a.huesos[ze][2][1],De[2]-a.huesos[ze][2][2]),m[ze].add(m[Te]))}),d.updateMatrixWorld(!0);let p=new Ms(m),g=new xn({map:s,normalMap:l,aoMap:c,roughnessMap:c,roughness:1,metalness:0,aoMapIntensity:1.15,normalScale:new Xe(1.25,1.25)}),x=v.lomo2||v.lomo1||v.pelvis,_={resp:{value:0},voz:{value:0},temblor:{value:Un()},toque:{value:new st(0,0,0,0)}};g.onBeforeCompile=Z=>{wi(Z),Object.assign(Z.uniforms,_,{fina:{value:Cm()},humedad:Xn.humedad,pecho:{value:x},garganta:{value:v.cuello2||v.cabeza},E:{value:u}}),Z.vertexShader=`uniform float resp,voz,E;uniform vec3 pecho,garganta,temblor;uniform vec4 toque;varying float vAlto;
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
  reflectedLight.indirectSpecular*=1.-.95*bocaM;reflectedLight.directSpecular*=1.-.86*bocaM;reflectedLight.indirectDiffuse+=diffuseColor.rgb*bocaM*vec3(.20,.10,.09);`)};let y=new wo(o,g);f.add(y),y.bind(p),y.frustumCulled=!1,y.castShadow=y.receiveShadow=!0;let M=new wo(r,a.extra.plumas?Lm:Im);f.add(M),M.bind(p),M.frustumCulled=!1,M.castShadow=!0;let S=null,b=a.extra.plumas;if(b){if(!i.gp){let k=o.attributes.position.count,N=new Float32Array(k),Q=o.attributes.skinIndex.array,ae=o.attributes.skinWeight.array,he=a.huesos.map(([ie])=>(b.pelonas||[]).some(Ce=>ie.startsWith(Ce))?0:ie==="cabeza"?.34:ie==="mandibula"?.12:/^cuello/.test(ie)?1.12:/^(musloI|musloD|brazo|antebrazo)/.test(ie)?.72:/^cola/.test(ie)?.86:1);for(let ie=0;ie<k;ie++){let Ce=0;for(let X=0;X<4;X++)Ce+=ae[ie*4+X]/255*he[Q[ie*4+X]];N[ie]=Ce}let le=o.attributes.position.array,Ee=a.ojo.p[0];for(let ie=0;ie<k;ie++)le[ie*3]>Ee-.02*u&&(N[ie]*=no(0,1-(le[ie*3]-Ee+.02*u)/(a.cabeza.e*.22)));let re=new Ir;re.index=o.index;for(let ie in o.attributes)re.setAttribute(ie,o.attributes[ie]);re.setAttribute("aPlu",new He(N,1)),i.gp=re}let Z=new Ir;Z.index=i.gp.index;for(let k in i.gp.attributes)Z.setAttribute(k,i.gp.attributes[k]);Z.instanceCount=8;let ze=new xn({map:s,roughness:.92,metalness:0}),De={capas:{value:8},largoP:{value:b.largo},densa:{value:b.densa||1/(b.largo*.12+.0018)},puntaP:{value:new Oe(b.punta||"#fff")}};ze.onBeforeCompile=k=>{wi(k),Object.assign(k.uniforms,_,De,{pecho:{value:x},E:{value:u}}),k.vertexShader=`uniform float capas,largoP,resp,E;uniform vec3 pecho,temblor;attribute float aPlu;varying float vCapa,vPlu;varying vec3 vRep;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vCapa=(float(gl_InstanceID)+1.)/capas;vPlu=aPlu;vRep=position;
   {vec3 a=(position-pecho-vec3(.0,0.,-.35*E))/(vec3(1.15,.95,.95)*E);float w=exp(-dot(a,a));transformed+=objectNormal*w*resp*.030*E+temblor*w;
   vec3 at=vec3(-1.,0.,-.22)-objectNormal*dot(objectNormal,vec3(-1.,0.,-.22));transformed+=(objectNormal*(.62-.22*vCapa)+at*vCapa*1.15)*largoP*aPlu*vCapa;}`),k.fragmentShader=`uniform float densa;uniform vec3 puntaP;varying float vCapa,vPlu;varying vec3 vRep;float hP(vec3 p){p=fract(p*.3183+vec3(.11,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
`+k.fragmentShader.replace("#include <map_fragment>",`
   if(vPlu<.04)discard;vec3 qP=vRep*densa;qP.x*=.24;qP.y+=sin(vRep.x*densa*.11)*.35;vec3 cP=floor(qP),fP=fract(qP)-.5;float hh=hP(cP);
   if(vCapa>.28+.80*hh||length(fP.yz)>.66*(1.-vCapa*.62))discard;
   #include <map_fragment>
   diffuseColor.rgb*=mix(.46,1.18,vCapa)*(.80+.36*hP(cP+7.3));diffuseColor.rgb=mix(diffuseColor.rgb,puntaP,.16*vCapa);`)};let Te=new wo(Z,ze);f.add(Te),Te.bind(p),Te.frustumCulled=!1,Te.receiveShadow=!0,S={o:Te,U:De,gp:Z,mp:ze}}let E=Z=>{!S||S.n===Z||(S.n=Z,S.o.visible=Z>0,S.gp.instanceCount=no(1,Z),S.U.capas.value=no(1,Z))};E(n.endsWith("~")?6:16);let z=[],{ojo:R}=a,D=new xn({color:new Oe().fromArray(R.parpado),roughness:.62});D.onBeforeCompile=Z=>{wi(Z),Z.uniforms.fina={value:Cm()},Z.fragmentShader=`uniform sampler2D fina;
`+Z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 fp=texture2D(fina,vUv*vec2(1.7,.9)).xyz;diffuseColor.rgb*=.45+.9*fp.z;`)},D.defines={USE_UV:""};let L=new On(1,40,28),w=new On(1.075,40,14,0,qi,0,qi);for(let Z of[1,-1]){let ze=new dn;ze.position.set(R.p[0],R.p[1]*Z,R.p[2]).sub(v.cabeza),ze.scale.setScalar(R.r*1.02);let De=Un(R.mira[0],R.mira[1]*Z,R.mira[2]).normalize(),Te=new an().setFromUnitVectors(Un(1,0,0),De);ze.quaternion.copy(Te);let k=new et(L,H_(R.iris,R.pupila)),N=new et(w,D),Q=new et(w,D);N.castShadow=Q.castShadow=!0,ze.add(k,N,Q),h.cabeza.add(ze),z.push({o:ze,globo:k,sup:N,inf:Q,s:Z})}let T=(Z,ze)=>{Z.quaternion.setFromAxisAngle(Un(0,1,0),ze)};for(let Z of z)Z.sup.geometry=Z.sup.geometry;let A=(Z,ze)=>({h:v[Z],k:v[ze]}),C=[],U=(Z,ze,De)=>{let[Te,k,N,Q]=Z.map(Ce=>Ce+ze),ae=[v[Te],v[k],v[N],v[Q]],he=De?a.huesos[a.huesos.findIndex(Ce=>Ce[0]===Te)][1]:0,le=D0(ae[1].x-ae[0].x,ae[1].z-ae[0].z),Ee=D0(ae[2].x-ae[1].x,ae[2].z-ae[1].z),re=(Ce,X)=>al(X.x-Ce.x,-(X.z-Ce.z)),ie=(ae[1].x-ae[0].x)*(ae[2].z-ae[0].z)-(ae[1].z-ae[0].z)*(ae[2].x-ae[0].x);return{b:[h[Te],h[k],h[N],h[Q]],q:ae,l1:le,l2:Ee,t:[re(ae[0],ae[1]),re(ae[1],ae[2]),re(ae[2],ae[3])],dobla:ie<0?1:-1,padre:m[he],delante:De,izq:ze==="I",meta:Un().subVectors(ae[3],ae[2]),lat:al(ae[2].y-ae[0].y,-(ae[2].z-ae[0].z))}},H=["muslo","tibia","meta","dedos"],P=["humero","antebrazo","mano","dedosm"];for(let Z of["I","D"])C.push(U(H,Z,!1));if(a.cuad)for(let Z of["I","D"])C.push(U(P,Z,!0));let F=v.cadera||v.musloI,V=v.musloI.z,j=a.extra.paso||(a.cuad?.4:.46)*V*(a.cuad?1:1.12),Y=a.cuad?.68:.62,q=new rt,ee=new rt,te=Un(),be=new an,de=new an,K=Un(1,0,0),ce=Un(0,1,0),Me=Un(0,0,1),Ae=new yi,Pe=C.map(()=>({pos:Un(),peso:0,antes:0,golpe:!1}));function ye(Z){q.identity();for(let ze=Z;ze&&ze!==f;ze=ze.parent)ze.updateMatrix(),q.premultiply(ze.matrix);return q}function Be(Z,ze,De,Te,k){let N=(De+(Z.izq?0:.5)+(Z.delante?a.extra.desfase??.23:0))%1,Q=N<Y,ae=Q?N/Y:(N-Y)/(1-Y),he=ae*ae*(3-2*ae),le=(Q?io(.5,-.5,ae):io(-.5,.5,he))*j,re=(Q?0:Nt(qi*Vr(1,ae*1.02))**1.2)*V*(a.cuad?.105:.17)*Te,ie=Q?ao(ae,.55,1):1-ao(ae,.35,1),Ce=(Z.delante?.35:a.cuad?.42:.62)*Te,X=ie*Ce+(Q?-(.5-ae)*.12*Te:Nt(qi*Vr(1,ae*1.5))*.3*Te-ao(ae,.6,1)*.06*Te),ge=Z.q[3],pe=ge.z,ue=ge.x+le*Te+(1-Te)*(Z.izq?.05:-.05)*V*.6,ve=ge.y*(1-.1*Te),we=pe+re,Fe=L0(X),Je=Nt(X),Se=Z.meta.x*Fe+Z.meta.z*Je,je=-Z.meta.x*Je+Z.meta.z*Fe;te.set(ue-Se,ve-Z.meta.y,we-je);let ut=ye(Z.b[0].parent),Ne=al(-ut.elements[2],ut.elements[0]);ee.copy(ut).invert(),te.applyMatrix4(ee).sub(Z.b[0].position);let wt=al(te.y,-te.z)-Z.lat,at=D0(te.y,te.z),gt=Ho(D0(te.x,at),Am(Z.l1-Z.l2)*1.02,(Z.l1+Z.l2)*.9985),xi=al(te.x,at),Jt=Tm(Ho((Z.l1**2+gt*gt-Z.l2**2)/(2*Z.l1*gt),-1,1)),kn=Tm(Ho((Z.l2**2+gt*gt-Z.l1**2)/(2*Z.l2*gt),-1,1)),za=xi+Z.dobla*Jt,gl=xi-Z.dobla*kn,Yi=-(za-Z.t[0]),nr=-(gl-Z.t[1]),is=X-Ne,vl=(Q?0:Nt(qi*ae)*.62*Te)-Ne;Z.b[0].quaternion.setFromAxisAngle(K,wt).multiply(de.setFromAxisAngle(ce,Yi)),Z.b[1].quaternion.setFromAxisAngle(ce,nr-Yi),Z.b[2].quaternion.setFromAxisAngle(K,-wt*.8).multiply(de.setFromAxisAngle(ce,is-nr)),Z.b[3].quaternion.setFromAxisAngle(ce,vl*1-is);let Pi=Pe[ze];Pi.pos.set(ue,ve,0),Pi.peso=Q?ao(ae,0,.1)*(1-ao(ae,.88,1)):0,Te<.5&&(Pi.peso=1),Pi.golpe=Te>.3&&Pi.antes>Y&&Q,Pi.antes=N}let ke=i.tramos.map(({k:Z,h:ze,r:De,nm:Te})=>ze<0?{a:m[Z],b:null,punta:Un(a.cabeza.e*.75,0,a.cabeza.e*.1),r:De,nm:Te}:{a:m[Z],b:m[ze],r:De,nm:Te}),dt=a.huesos.filter(Z=>/^cola/.test(Z[0])).map(Z=>h[Z[0]]),pt=[...a.huesos.filter(Z=>/^cuello/.test(Z[0])).map(Z=>h[Z[0]]),h.cabeza],Ht=Z=>Array.from({length:Z},()=>({y:0,p:0,vy:0,vp:0})),yt=Ht(dt.length),kt=Ht(pt.length),$e={t:0,giro:0,mira:null,mx:0,my:0,parp:0,sigue:2,abre:0,azote:0,ta:0,jig:0,vj:0,golpes:[]},Sn=a.extra.cuello0||0;function $(Z,ze,De,Te,k){let N=Math.ceil(ze*Te*2.5)||1;ze/=N;let Q=Z.map((ae,he)=>k(he));for(let ae=0;ae<N;ae++)for(let he=0;he<Z.length;he++){let le=Z[he],Ee=Z[he-1],[re,ie]=Q[he],Ce=De*(1-.45*he/Z.length);le.vy+=((re-le.y)*Ce+(Ee?(Ee.y-le.y)*Ce*.35:0)-le.vy*Te)*ze,le.vp+=((ie-le.p)*Ce+(Ee?(Ee.p-le.p)*Ce*.25:0)-le.vp*Te)*ze,le.y+=le.vy*ze,le.p+=le.vp*ze}}let Xt=1/qf(u);function Ft(Z,{fase:ze=0,mov:De=1,ruge:Te=0,come:k=0,giro:N=0,masca:Q=0}={}){let ae=Vr(Z,.05);$e.t+=ae,$e.giro=io($e.giro,N,1-Go(-ae*3));let he=$e.giro,le=$e.t,Ee=ze*Em,re=(a.cuad?.035:.055)*De,ie=L0(Ee*2+(a.cuad?.4:.9)),Ce=h.pelvis;Ce.position.copy(v.pelvis),Ce.position.z+=(ie*.014-.018)*V*De+Nt(le*1.3)*.0035*V-(k?.05*V*k:0),Ce.position.y+=Nt(Ee+.4)*(a.cuad?.018:.028)*V*De,Ae.set(Nt(Ee+.35)*re*.55,Nt(Ee*2+.4)*.012*De+Te*(a.extra.alza??.05)*-1+k*.13,Nt(Ee-.6)*re*.9-($e.azote?Nt($e.ta*Em)*.1*$e.azote:0),"ZYX"),Ce.quaternion.setFromEuler(Ae);let X=[h.lomo1,h.lomo2].filter(Boolean);for(let at of X)Ae.set(-Nt(Ee+.35)*re*.45,-Nt(Ee*2+.4)*.008*De-Te*.03+k*.09,-Nt(Ee-.6)*re*.95+he*.14,"ZYX"),at.quaternion.setFromEuler(Ae);let ge=$e.mira,pe=Nt(le*.37)*.22+Nt(le*.83+1)*.1,ue=Nt(le*.53+2)*.06;ge&&(pe=Ho(ge.x,-1.05,1.05),ue=Ho(ge.y,-.5,.6)),$e.mx=io($e.mx,pe,1-Go(-ae*2.6)),$e.my=io($e.my,ue,1-Go(-ae*2.6));let ve=pt.length;$(kt,ae,95*Xt,13*Xt,at=>{let gt=at===ve-1?.36:.64/(ve-1);return[$e.mx*gt+he*.55*gt+Nt(Ee-.5-at*.35)*.016*De+Te*Nt(le*17+at)*.01,-$e.my*gt-Te*(a.extra.levanta??.3)*(at===ve-1?-.35:1)/(ve-1)*1.3+k*(a.extra.baja??1)/ve+L0(Ee*2-.8-at*.5)*.013*De+Nt(le*1.15-at*.4)*.006]}),pt.forEach((at,gt)=>{Ae.set(gt===ve-1?Nt(le*.61)*.05+$e.mx*.1+Te*Nt(le*21)*.03:0,kt[gt].p,kt[gt].y,"ZYX"),at.quaternion.setFromEuler(Ae)});let we=dt.length,Fe=a.extra.cola??1;$e.azote&&($e.ta+=ae/1.25,$e.ta>=1&&($e.ta=0,$e.azote=0));let Je=$e.ta,Se=$e.azote?(Je<.34?-.85*ao(Je,0,.34):Je<.56?io(-.85,1.55,ao(Je,.34,.56)):1.55*(1-ao(Je,.6,1)))*$e.azote*.52:0;$(yt,ae,$e.azote?150*Xt:46*Xt,$e.azote?10*Xt:6.2*Xt,at=>{let gt=(at+1)/we;return[(Nt(Ee-.9-at*.52)*(.028+.05*gt)*De+Nt(le*.72-at*.42)*(.012+.035*gt)+Te*Nt(le*3.1-at*.5)*.04)*Fe-he*.62/we+Se*2.6/we*(1.25-gt*.5),(L0(Ee*2-1.2-at*.5)*.012*De+Nt(le*.55-at*.35)*.012+Te*.022)*Fe]}),dt.forEach((at,gt)=>{Ae.set(0,yt[gt].p,yt[gt].y,"ZYX"),at.quaternion.setFromEuler(Ae)});let je=a.extra.jadeo??.1,ut=Te>.02?io(a.abertura*je,a.abertura*(a.extra.ruge??1.75),Vr(1,Te*1.15)):a.abertura*(je+.05*Nt(le*1.9))+(k||Q?no(0,Nt(le*7))*a.abertura*.7*no(k,Q):0);if($e.abre=io($e.abre,ut,1-Go(-ae*9)),h.mandibula.quaternion.setFromAxisAngle(ce,$e.abre-a.abertura),_.resp.value=(.5+.5*Nt(le*(1.25+De*.55)*Xt*1.15))*(1+De*.35)+Te*.9,_.voz.value=Te*(.6+.4*Nt(le*41))+no(0,Nt(le*.9)-.93)*4,!a.cuad&&h.humeroI)for(let[at,gt]of[["I",1],["D",-1]]){let xi=Nt(Ee+(gt>0?qi:0))*.1*De+Nt(le*.9+gt)*.05;h["humero"+at].quaternion.setFromEuler(Ae.set(-gt*.05-gt*Te*.12,.1+xi-Te*.25,0,"ZYX")),h["antebrazo"+at].quaternion.setFromAxisAngle(ce,-.12-xi*.6-Te*.35),h["mano"+at].quaternion.setFromAxisAngle(ce,.18*Nt(le*1.7+gt*2)*(.4+Te))}$e.golpes.length=0,C.forEach((at,gt)=>{Be(at,gt,ze,De,0),Pe[gt].golpe&&($e.golpes.push(Pe[gt].pos),$e.vj-=.9)}),$e.vj+=(-$e.jig*210*Xt-$e.vj*9)*ae,$e.jig+=$e.vj*ae,_.temblor.value.set(0,0,$e.jig*.55*u),_.toque.value.w*=Go(-ae*3.2),le>$e.sigue&&($e.sigue=le+1.8+(Nt(le*91.7)*.5+.5)**2*5,$e.parp=1),$e.parp=no(0,$e.parp-ae*5.2);let Ne=Nt(qi*Vr(1,$e.parp)),wt=((le*.7|0)*37%7-3)*.035+$e.mx*.12;for(let at of z){let gt=no(Ne,Te*.3);T(at.sup,-qi/2+0),at.sup.rotation.set(0,-(.13-.39*gt),0),at.inf.rotation.set(qi,-(.42-.32*gt),0),at.globo.rotation.set(0,ue*.12,wt*at.s*0+wt)}}function Lt(Z,ze=1){te.copy(Z),f.worldToLocal(te),_.toque.value.set(te.x,te.y,te.z,ze);let De=te.y>=0?-1:1;te.x<v.pelvis.x-.3*u?yt.forEach((Te,k)=>{let N=Am(dt[k].getWorldPosition(Un()).distanceTo(Z));Te.vy+=De*3.2*ze*Go(-N*.5),Te.vp+=1.1*ze*Go(-N*.5)}):te.x>v.cuello1.x&&kt.forEach(Te=>{Te.vy+=De*1.6*ze,Te.vp-=.8*ze}),$e.vj-=1.1*ze}return Ft(.016,{fase:.1,mov:0}),Ft(.016,{fase:.1,mov:0}),{id:n,raiz:d,cuerpo:f,capas:E,malla:y,marfil:M,ojos:z,piel:g,D:a,H:h,R0:v,E:u,alto:V,paso:j/Y,pisadas:Pe,est:$e,mueve:Ft,toca:Lt,capsulas:ke,azota(Z=1){$e.azote=Z},mira(Z){$e.mira=Z},cabeza:(Z=Un())=>h.cabeza.getWorldPosition(Z),punto(Z,ze,De=Un()){return De.set(...ze).sub(v[Z]).applyMatrix4(h[Z].matrixWorld)},libera(){if(g.dispose(),D.dispose(),S?.mp.dispose(),!(--t.usos>0)){for(let Z of[o,r,s,l,c])Z.dispose();for(let Z of[s,l,c])Z.image.close?.();N0.delete(n),U0.delete(n)}}}}var{sin:ol,cos:Xf,abs:rl,min:oo,max:Wo,exp:ji,hypot:ro,atan2:so,random:ra,PI:Kf}=Math,lo=ta.clamp,Yf=ta.lerp,z0=()=>new W,F0=z0(),Zf=z0(),Jf=z0(),qo=z0(),$f=Kf*2,sl=(n,e)=>{let t=(e-n)%$f;return t>Kf&&(t-=$f),t<-Kf&&(t+=$f),t},X_=n=>n>13?.44:n>6?.6:.92;async function Qf(n,e,t,i,a,{aniso:o=4,estorbos:r=null}={}){let s=a.length,l=[0];for(let w=0;w<s;w++){let T=a[w],A=a[(w+1)%s];l.push(l[w]+ro(A[0]-T[0],A[1]-T[1]))}let c=l[s],u=Math.ceil(c/.5),d=new Float32Array(u),f=new Float32Array(u);for(let w=0,T=0;w<u;w++){let A=w/u*c;for(;l[T+1]<A;)T++;let C=(A-l[T])/(l[T+1]-l[T]||1),U=a[T%s],H=a[(T+1)%s];d[w]=Yf(U[0],H[0],C),f[w]=Yf(U[1],H[1],C)}let m=Wo(2,Math.round(i.length*.5));for(let w=0;w<3;w++)for(let T of[d,f]){let A=T.slice(),C=0;for(let U=-m;U<=m;U++)C+=A[(U+u)%u];for(let U=0;U<u;U++)T[U]=C/(2*m+1),C+=A[(U+m+1)%u]-A[(U-m+u)%u]}let h=(w,T)=>{let A=(T/c%1+1)%1*u,C=A|0,U=A-C;return w[C%u]*(1-U)+w[(C+1)%u]*U},v=await Promise.all(t.tallas.slice(0,t.n).map(()=>jf(i.id+"~",{aniso:o}))),p=X_(i.length),g=i.length,x=0,_=v.map((w,T)=>{let A=t.tallas[T],C=i.meat;T&&(x+=(A<.7?.42:g>13?1.12:.86)*g);let U=T?(T%2?1:-1)*(g>13?.2:.42)*g*(A<.7?1.25:.8+.4*ra()):0;return w.raiz.scale.setScalar(A),w.raiz.rotation.order="YZX",n.add(w.raiz),{an:w,k:A,i:T,gap:x,s:0,lado:U,ladoA:U,fase:ra(),mov:.8,rumbo:0,x:0,y:0,z:0,meta:null,libre:!1,dx:0,dz:0,prisa:1,alza:0,alzaM:0,masca:0,mascaM:0,atento:null,L:g*A,cad:p/Math.sqrt(A),come:0,comeM:0,ruge:-9,t0:ra()*9,deuda:0,dt:0,manada:null,d:i,vis:!0}}),y=oo(..._.map(w=>w.cad*w.an.paso*w.k))*.8,M={d:i,m:t,ind:_,vel:y,s:ra()*c,estado:"anda",t:0,dura:9+ra()*14,largo:c,region:t.region,alto:0,prisa:1,alParar:null};M.alto=v[0].malla.geometry.boundingBox?.max.z||(v[0].malla.geometry.computeBoundingBox(),v[0].malla.geometry.boundingBox.max.z);for(let w of _)w.manada=M,w.alto=M.alto*w.k,w.s=M.s-w.gap,w.rumbo=null;function S(w,T){let A=h(d,w.s),C=h(f,w.s),U=Wo(1.2,w.L*.22),H=h(d,w.s+U),P=h(f,w.s+U),F=h(d,w.s-U),V=h(f,w.s-U),j=H-F,Y=P-V,q=ro(j,Y)||1;j/=q,Y/=q,w.ladoA+=(w.lado*(1+.25*ol(M.s*.05+w.i*2.1))-w.ladoA)*(T?1-ji(-T*.5):1),w.dx*=T?ji(-T*.9):0,w.dz*=T?ji(-T*.9):0,w.x=A-Y*w.ladoA+w.dx,w.z=C+j*w.ladoA+w.dz;let ee=so(-Y,j);w.rumbo===null&&(w.rumbo=ee);let te=sl(w.rumbo,ee),be=T?1-ji(-T*(1.1+w.mov*1.6)):1;w.rumbo+=te*be;let de=so(-(P-C),H-A),K=so(-(C-V),A-F);w.giro=lo(sl(K,de)*1.1,-.9,.9)*oo(1,w.mov*1.4),b(w,T)}function b(w,T){let A=Wo(1,w.L*.24)*(i.legs===4?1:.5),C=Xf(w.rumbo),U=-ol(w.rumbo),H=e.altura(w.x,w.z),P=e.altura(w.x+C*A,w.z+U*A),F=Wo(H,-1.7),V=lo(so(Wo(P,-1.7)-F,A),-.35,.35)*(i.legs===4?1:.35);w.y+=(F-.02-w.y)*(T?1-ji(-T*9):1),w.pen=Yf(w.pen||0,V,T?1-ji(-T*4):1);let j=w.an.raiz;j.position.set(w.x,w.y,w.z),j.rotation.set(0,w.rumbo,w.pen)}function E(w,T){let A=Wo(1.2,w.L*.22),C=h(d,w.s),U=h(f,w.s),H=h(d,w.s+A)-h(d,w.s-A),P=h(f,w.s+A)-h(f,w.s-A),F=ro(H,P)||1;return H/=F,P/=F,T.x=C-P*w.ladoA,T.z=U+H*w.ladoA,T.rumbo=so(-P,H),T}let z={x:0,z:0,rumbo:0};function R(w,T){let A=w.meta||E(w,z),C=A.x-w.x,U=A.z-w.z,H=ro(C,U),P=w.meta?A.cerca??w.L*.1+.25:w.L*.12+.5;if(!w.meta&&H<P*1.6&&rl(sl(w.rumbo,A.rumbo))<1.1)return w.libre=!1,w.dx=C*-1,w.dz=U*-1,S(w,T);let F=C/(H||1),V=U/(H||1),j=Xf(w.rumbo),Y=-ol(w.rumbo);if(r&&H>P)for(let Ae of r(w.x+j*w.L*.45,w.z+Y*w.L*.45)){let Pe=w.x+j*w.L*.35-Ae.x,ye=w.z+Y*w.L*.35-Ae.z,Be=ro(Pe,ye),ke=Ae.r+w.L*.16+1.1;if(Be<ke&&Be>.01){let dt=(1-Be/ke)*1.7;F+=Pe/Be*dt,V+=ye/Be*dt}}let q=H>P,ee=q?so(-V,F):A.rumbo??w.rumbo,te=sl(w.rumbo,ee),be=w.prisa,de=q?lo(H/(w.L*.4+.6),.42,1)*(rl(te)>1.1?.55:1):rl(te)>.16?.34:0;w.mov+=(de-w.mov)*(1-ji(-T*2.2)),!de&&w.mov<.05&&(w.mov=0);let K=(.2+.62*w.mov*be)*(w.L>13?.62:w.L<4?1.9:1.15);w.rumbo+=lo(te*2.4,-K,K)*T,w.giro=lo(te*.8,-.8,.8)*oo(1,w.mov*1.4);let ce=T*w.cad*be*(w.mov>.01?.4+.6*w.mov:0),Me=q?ce*w.an.paso*oo(1.1,w.mov)*w.k:0;w.fase=(w.fase+ce)%1,w.x+=Xf(w.rumbo)*Me,w.z-=ol(w.rumbo)*Me,b(w,T),w.meta&&!w.meta.ya&&!q&&rl(te)<.2&&(w.meta.ya=!0,w.meta.alLlegar?.(w))}_.forEach(w=>S(w,0));function D(w,T,A,{noche:C=0,atento:U=null}={}){let H=_.some(P=>P.meta||P.libre);H||(M.t+=w),M.t>M.dura&&M.prisa<=1&&(M.t=0,M.estado==="anda"?(M.estado="quieta",M.dura=7+ra()*11,M.alParar?.(M)):(M.estado="anda",M.dura=14+ra()*20)),M.estado==="anda"&&!H&&(M.s+=y*M.prisa*w);for(let P of _){if(P.meta&&!P.libre&&(P.libre=!0),P.libre)R(P,w);else{let ce=M.s-P.gap-P.s,Ae=P.ruge>0?0:M.estado==="anda"?lo(.8+ce/(P.L*.6+1),0,1.2):ce>P.L*.22?.7:0;P.mov+=(Ae-P.mov)*(1-ji(-w*1.5)),!Ae&&P.mov<.05&&(P.mov=0);let Pe=w*P.cad*M.prisa*(P.mov>.01?.4+.6*P.mov:0);P.fase=(P.fase+Pe)%1,P.s+=Pe*P.an.paso*oo(1.1,P.mov)*P.k,S(P,w)}P.libre?P.comeM=P.meta?.ya&&P.meta.come?P.meta.come:0:(P.t0-=w)<0&&(P.t0=3.5+ra()*6,P.comeM=P.mov<.05&&!i.meat&&ra()<.72||i.id==="spinosaurus"&&P.mov<.05&&ra()<.5?1:0),P.mov>.3&&(P.comeM=0),P.alza+=(P.alzaM-P.alza)*(1-ji(-w*1.4)),P.masca+=(P.mascaM-P.masca)*(1-ji(-w*3)),P.come+=(P.comeM-P.come)*(1-ji(-w*1.6)),P.ruge>-5&&(P.ruge-=w);let F=P.x-T.x,V=P.y-T.y,j=P.z-T.z,Y=ro(F,V,j);if(P.D=Y,P.vis=A(P.x,P.y+P.alto*.5,P.z,P.L*.75+P.alto*.6),P.an.raiz.visible=P.vis,!P.vis){P.dt=0;continue}P.dt+=w;let q=Y>P.L*16?.066:Y>P.L*8?.033:0;if(P.dt<q)continue;let ee=2.3-P.ruge,te=P.ruge>0?ta.smoothstep(ee,.12,.55)*(1-ta.smoothstep(ee,1.55,2.25)):0,be=P.atento,de=be?{x:be.x,y:be.y+be.alto*.7,z:be.z}:U;if(P.alza>.05)P.an.mira({x:.12*ol(M.t*.7+P.i),y:.62*P.alza});else if(de&&(be||ro(de.x-P.x,de.z-P.z)<Wo(14,P.L*2.4))&&P.come<.3){P.an.cabeza(qo);let ce=sl(P.rumbo,so(-(de.z-qo.z),de.x-qo.x));P.an.mira(rl(ce)<2?{x:lo(ce,-1,1),y:lo(so(de.y-qo.y,ro(de.x-qo.x,de.z-qo.z))*.8,-.35,.4)}:null)}else P.an.mira(null);P.an.mueve(oo(.05,P.dt),{fase:P.fase,mov:oo(1,P.mov),ruge:te,come:P.come,giro:P.giro,masca:P.masca}),P.dt=0;let K=Y<P.L*3+14;for(let ce of P.an.ojos)ce.o.visible!==K&&(ce.o.visible=K);P.an.capas(Y<P.L*3+10?12:Y<P.L*8+26?6:0),P.an.marfil.visible=Y<P.L*9+20}}function L(w,T){let A=null;for(let C of _)if(C.vis&&(F0.set(C.x,C.y+C.alto*.5,C.z),!(w.distanceSqToPoint(F0)>(C.L*.75+C.alto+T(C.D))**2))){C.an.raiz.updateMatrixWorld(!0);for(let U of C.an.capsulas){F0.setFromMatrixPosition(U.a.matrixWorld),U.b?Zf.setFromMatrixPosition(U.b.matrixWorld):Zf.copy(U.punta).applyMatrix4(U.a.matrixWorld);let H=w.distanceSqToSegment(F0,Zf,Jf,qo),P=U.r*C.k*1.1+T(C.D);if(H<P*P){let F=Jf.distanceTo(w.origin);(!A||F<A.t)&&(A={t:F,q:C,p:Jf.clone()})}}}return A}return Object.assign(M,{actualiza:D,toca:L,lleva(w){M.s=w;for(let T of _)T.meta=null,T.libre=!1,T.atento=null,T.alzaM=T.mascaM=T.dx=T.dz=0,T.prisa=1,T.s=w-T.gap,T.rumbo=null,S(T,0)},async viste(w,T,A){if(!(w.fino===T||w.vistiendo)){w.vistiendo=!0;try{let C=await jf(i.id+(T?"":"~"),{aniso:o});if(A&&await A(C),M.fuera){C.libera();return}C.raiz.scale.setScalar(w.k),C.raiz.rotation.order="YZX",C.est.t=w.an.est.t;for(let U=0;U<24;U++)C.mueve(1/30,{fase:w.fase,mov:oo(1,w.mov),come:w.come,giro:w.giro,masca:w.masca});C.raiz.position.copy(w.an.raiz.position),C.raiz.rotation.copy(w.an.raiz.rotation),C.raiz.visible=w.vis,n.add(C.raiz),w.an.raiz.removeFromParent(),w.an.libera(),w.an=C,w.fino=T}finally{w.vistiendo=!1}}},ruge(w=_[0]){if(w.ruge<=0)return w.ruge=2.3,w.comeM=0,!0},libera(){M.fuera=!0;for(let w of _)w.an.raiz.removeFromParent(),w.an.libera()}})}var B0={};Cd(B0,{SILUETA:()=>uo,foliolo:()=>Gr,hoja:()=>sa,lamina:()=>Tt,nervio:()=>co,palmeada:()=>Hr,ramita:()=>fo});var Y_=([n,e])=>{let t=n/(n+e),i=me(t,n)*me(1-t,e);return a=>a<=0||a>=1?0:me(a,n)*me(1-a,e)/i},ed=n=>1-(n-_t(n));function Tt(n,e,t,{fino:i=1}={}){let a=e.largo*(1+(t()-.5)*(e.varia??.25)),o=e.ancho*a/2,r=Y_(e.beta||[.9,1.2]),[s,l]=e.lobulos||[0,0],[c,u,d=0]=e.dientes||[0,0],f=Ue(3,We((e.pasos??8+s*5)*i)),m=We((e.cara??(i<.6?2:4))*Ue(1,ft(2.5,i))),h=(e.cae??.5)*(.7+.6*t()),v=e.pliegue??.18,p=(e.onda??ft(.03,e.ancho*.12))*a,g=t()*_e,x=t()*_e,_=e.copa||0,y=e.muesca||0,M=t(),S=e.clase??se.hoja,b=e.col||["#4d7a2c","#6b9a3a"],E=e.trans??.8,z=(D,L)=>{let w=r(G(.004,.996,D));return e.vaina&&(w=Ue(w,e.vaina*(1-D*1.5))),s&&(w*=1-l*me(.5+.5*B(_e*(s*me(D,.92)+(L<0?.12:0))),.8)*Ot(.03,.2,D)),c&&(w*=1-u*(1-ed(D*c))*(d?Ot(d,d+.12,D):1)),w},R=[[0,0,0]];for(let D=1;D<=f;D++){let L=h*((D-.5)/f)*xe*.5+(e.alza||0)*ct,[w,T]=R[D-1];R.push([w+B(L)*a/f,T-I(L)*a/f,L])}n.parche(m,f,(D,L)=>{let w=D*2-1,T=We(L*f),[A,C,U]=R[T],H=o*z(L,w),P=w*H,F=Kt(w),V=v*F*H+_*F*F*H+p*I(L*9+g+w*2)*F+p*.6*I(L*17+x)*F*w,j=y?y*a*No(-me(w/.35,2))*Ot(.75,1,L):0;return[P,A-j+I(U)*V,C+B(U)*V]},{dat:[S,E,e.brillo??.45,M],col:e.pinta?(D,L)=>e.pinta(D*2-1,L,M):(D,L)=>qe(b,Ie(L*.8+(M-.5)*.5+.12)),uv:(D,L)=>[D,L]})}var uo={arce:{nervios:["mano",42],contorno:[[0,1],[3,.87],[5.6,.79],[9.5,.75],[14.5,.77],[15.5,.64],[18.5,.46],[24,.53],[28,.63],[30,.71],[34.5,.73],[38.5,.84],[43,1],[46.5,.85],[50,.78],[55,.79],[57,.66],[60,.53],[64,.44],[73,.52],[82,.64],[88,.5],[100,.42],[116,.32],[134,.21],[152,.1],[168,.02]]},liquidambar:{nervios:["mano",62],dientes:[70,.03],contorno:[[0,1],[4,.87],[9,.73],[16,.59],[24,.48],[32,.42],[40,.49],[48,.64],[55,.8],[62,.95],[68,.79],[75,.61],[83,.47],[92,.38],[101,.41],[110,.5],[119,.6],[128,.43],[140,.31],[155,.23],[168,.13],[180,.02]]},ginkgo:{nervios:["abanico",.6],contorno:[[0,.56],[2.4,.8],[5,.95],[11,1],[18,.975],[25,1],[32,.965],[39,.975],[46,.94],[53,.91],[59,.85],[64,.74],[68,.52],[71,.3],[73,.02]]},girasol:{nervios:["mano",38],dientes:[30,.045],contorno:[[0,1],[5,.92],[12,.84],[22,.77],[35,.72],[50,.68],[68,.62],[88,.55],[108,.49],[128,.45],[146,.43],[158,.38],[167,.22],[175,.04]]},calabaza:{nervios:["mano",58],dientes:[40,.05],contorno:[[0,1],[9,.93],[18,.83],[27,.76],[34,.77],[44,.86],[56,.93],[67,.87],[78,.75],[86,.68],[95,.69],[106,.74],[118,.75],[131,.69],[145,.6],[157,.46],[167,.24],[175,.05]]},maracuya:{nervios:["mano",58],dientes:[70,.05],contorno:[[0,1],[7,.9],[15,.72],[22,.57],[29,.5],[36,.55],[44,.71],[52,.86],[58,.93],[64,.84],[73,.63],[84,.43],[98,.31],[116,.23],[138,.15],[158,.07],[172,.02]]},alcatraz:{nervios:["arco"],contorno:[[0,1],[4,.93],[10,.85],[18,.77],[28,.69],[40,.6],[55,.52],[72,.46],[92,.43],[112,.44],[130,.49],[144,.55],[154,.56],[162,.47],[169,.27],[175,.05]]}};function Hr(n,e,t,{fino:i=1}={}){let a=e.largo*(1+(t()-.5)*(e.varia??.2)),o=e.polar,r=t(),s=(o.abre??165)*ct,l=o.contorno&&(i<.6?o.contorno.filter((S,b,E)=>!(b%2)||b===E.length-1):o.contorno),c=l?l.length-1:0,u=l?2*c*Ue(1,We(i*(o.dientes?5:3)/1.6)):We((o.pasos??60)*i),d=i<.6?2:i>=2?9:4,[f,m=0]=o.nervios||[],h=(o.lobulos||[]).map(([S,b,E])=>[S*ct,b,E*ct]),v=e.cae??.4,p=(e.onda??.03)*a,g=t()*_e,x=e.col||["#4d7a2c","#6b9a3a"],_=S=>{if(o.radio)return o.radio(S);let b=o.fondo??.28;for(let[E,z,R]of h){let D=Kt(S-E)/R;if(D<1){let L=z*(1-(o.agudo??.62)*me(D,o.filo??.8));o.dientes&&(L*=1-o.dientes[1]*(1-ed(D*o.dientes[0]))),b=Ue(b,L)}}return b},y=S=>{let b=S*2-1,E=Kt(b)*c,z=ft(c-1,_t(E)),R=E-z,D=G(l[z][0],l[z+1][0],R),L=o.dientes?1-o.dientes[1]*(1-ed(D/180*o.dientes[0]))*Ot(2,9,D):1;return[zp(b)*D*ct,G(l[z][1],l[z+1][1],R)*L]},M=S=>{if(!h.length)return S/s*.5+.5;let b=h[0];for(let E of h)Kt(S-E[0])/E[2]<Kt(S-b[0])/b[2]&&(b=E);return Ie((S-b[0])/b[2],-1,1)*.5+.5};n.parche(u,d,(S,b)=>{let[E,z]=l?y(S):[G(-s,s,S)],R=(l?z:_(E))*a,D=b*R,L=I(E)*D,w=B(E)*D,T=(o.copa||0)*b*b*R*.5-v*.35*a*me(D/a,2)+p*I(E*7+g)*b*b;return[L,w,T]},{voltea:!0,dat:[f?se[f]:e.clase??se.hoja,e.trans??.85,e.brillo??.4,f==="mano"?m/90:f?m:r],col:e.pinta?(S,b)=>e.pinta(S*2-1,b,r):(S,b)=>qe(x,Ie(b*.7+(r-.5)*.5+.15)),uv:f?(S,b)=>{let[E,z]=l?y(S):[G(-s,s,S)],R=b*(l?z:_(E));return[.5+.45*I(E)*R,.5+.45*B(E)*R]}:(S,b)=>[M(G(-s,s,S)),b]})}var O0=!1;function Gr(n,e,t,i,a,o,r,s=se.hoja,l=0){if(O0&&i>0){let m=lt([I(t),B(t),.1+l]),h=r,v=()=>h=(h*7.13+.37)%1;return s===se.aguja?n.tubo([0,.3,.75,1].map(p=>[e[0]+m[0]*i*p,e[1]+m[1]*i*p,e[2]+(m[2]*p-.1*p*p)*i,a*[.5,1,.75,.05][We(p*3.2)>2?3:We(p*3)]]),5,{col:o,dat:[s,.4,.5,r]}):n.con(Re(e,m),()=>Tt(n,{largo:i,ancho:a*2.1/i,beta:[.6,.72],cae:.14,pliegue:.22,pasos:7,cara:4,varia:.04,col:[o,o.map(p=>p*1.25)],trans:.8,brillo:.35},v))}let c=[I(t),B(t)],u=[c[1],-c[0]],d=n.m.elements,f=n.n;for(let[m,h,v,p,g]of[[0,0,0,.5,0],[a,i*.45,l*i,1,.45],[-a,i*.45,l*i,0,.45],[0,i,l*i*.7,.5,1]]){let x=e[0]+u[0]*m+c[0]*h,_=e[1]+u[1]*m+c[1]*h,y=e[2]+v;n.pos.push(d[0]*x+d[4]*_+d[8]*y+d[12],d[1]*x+d[5]*_+d[9]*y+d[13],d[2]*x+d[6]*_+d[10]*y+d[14]);let M=[u[0]*(p-.5)*.7,u[1]*(p-.5)*.7,1],S=d[0]*M[0]+d[4]*M[1]+d[8]*M[2],b=d[1]*M[0]+d[5]*M[1]+d[9]*M[2],E=d[2]*M[0]+d[6]*M[1]+d[10]*M[2],z=1/(Gt(S,b,E)||1);n.nor.push(S*z,b*z,E*z),n.uv.push(p,g),n.col.push(...o),n.dat.push(s,.8,.35,r),n.ver.push(n.verticilo)}n.idx.push(f,f+1,f+2,f+1,f+3,f+2)}var co=(n,e,t,i,a={})=>n.tubo([[0,0,0,t],[0,e*.5,a.arco||0,t*.7],[0,e,(a.arco||0)*.6,t*.25]],a.lados||5,{col:i,dat:[se.tallo,.2,.3,.5]});function sa(n,e,t,i={}){O0=(i.fino??1)>=2,Z_(n,e,t,i),O0=!1}var Dm=(n,e,t,i,a)=>O0&&n.tubo([[...e,i],[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2+(t[2]?-t[2]*.25:0),i*.75],[...t,i*.3]],5,{col:a,dat:[se.tallo,.2,.3,.5]});function Z_(n,e,t,i={}){let a=e.nervio||"#7d9050",o=(e.peciolo??.12)*e.largo,r=(e.tallito||0)*e.largo;o>0&&!e.sinPeciolo&&co(n,(o+r)*1.04,e.largo*(e.grueso??.012),a,{lados:4}),n.con(Re([0,o,0]),()=>{switch(e.tipo){case"propia":return e.dibuja(n,e,t,i);case"palmeada":return Hr(n,e,t,i);case"pinnada":{let s=e.foliolos,l=e.largo,c={...e,tipo:"simple",...e.folio||{},varia:.15};co(n,l*.98,l*.009,a);for(let u=0;u<s;u++)for(let d of[-1,1]){let f=(u+.9+(d>0&&e.alterna||0))/(s+.6),m=(e.silueta?e.silueta(f):.75+.25*I(f*xe))*(e.folio?.largo??.3)*l;n.con(Re([0,f*l,0],[d*I((e.abre??62)*ct),B((e.abre??62)*ct),.05+.1*t()],0,1),()=>Tt(n,{...c,largo:m},t,i))}e.par||n.con(Re([0,l*.97,0]),()=>Tt(n,{...c,largo:(e.folio?.largo??.3)*l*1.05},t,i));return}case"bipinnada":{let s=e.foliolos,l=e.folio?.n??18,c=e.largo,u=e.col||["#4d7a2c","#6b9a3a"];co(n,c,c*.008,a);for(let d=0;d<s;d++)for(let f of[-1,1]){let m=(d+.7)/(s+.2),h=c*(e.folio?.largo??.3)*(.62+.38*I(me(m,.8)*xe)),v=f*G(78,28,m)*ct,p=t();Dm(n,[0,m*c,0],[I(v)*h,m*c+B(v)*h,-.1*h],c*.0042,a);for(let g=0;g<l;g++)for(let x of[-1,1]){let _=(g+.5)/l,y=[I(v)*h*_,m*c+B(v)*h*_,-.1*h*_*_];Gr(n,y,v+x*62*ct,h*(e.folio?.talla??.13)*(1-.45*_*_),h*.024,qe(u,Ie(.2+p*.5+_*.3)),p)}}return}case"digitada":{let s=e.foliolos,l={...e,...e.folio||{},tipo:"simple",varia:.1};for(let c=0;c<s;c++){let u=G(-1,1,s>1?c/(s-1):.5)*(e.abre??125)*ct;n.con(Re([0,u?0:r,0],[I(u),B(u),.1],0,1),()=>Tt(n,{...l,largo:e.largo*G(1,.62,Kt(u)/(130*ct))},t,i))}return}case"fronda":{let s=e.pinnas,l=e.largo,c=e.folio?.n??14,u=e.col||["#41702a","#76a13d"],d=e.silueta||(f=>me(I(xe*me(Ie(f*.93+.07),.62)),.75));co(n,l,l*.008,a,{arco:0});for(let f=0;f<s;f++)for(let m of[-1,1]){let h=(f+.4+(m>0?.25:0))/(s+.4),v=l*e.ancho*.5*d(h),p=m*G(e.abre??84,40,me(h,2.5))*ct,g=t();if(!c){Gr(n,[0,h*l,0],p,v,l/s*(e.folio?.ancho??.42),qe(u,Ie(.15+g*.6+h*.2)),g,se.hoja,.05);continue}Dm(n,[0,h*l,0],[I(p)*v,h*l+B(p)*v,0],l*.0036,a);for(let x=0;x<c;x++)for(let _ of[-1,1]){let y=(x+.35)/c,M=[I(p)*v*y,h*l+B(p)*v*y,.03*v*I(y*3)];Gr(n,M,p+_*G(72,48,y)*ct,(l/s*.62+v*.02)*me(1-y,.55),v/c*.46,qe(u,Ie(.12+g*.5+y*.35)),g)}}return}case"agujas":{let s=e.n,l=e.col||["#2f5a2c","#5f8a3f"],c=e.largo*(e.grueso??.012);if(e.filas){co(n,e.largo,e.largo*.009,a);for(let u=0;u<s;u++)for(let d of[-1,1]){let f=(u+.5)/s,m=e.largo*e.ancho*.5*me(I(xe*Ie(f*.9+.06)),.45)*(.9+.2*t());Gr(n,[0,f*e.largo,0],d*(e.abre??64)*ct,m,c,qe(l,Ie(.2+t()*.6)),t(),se.aguja,t()*.15)}}else for(let u=0;u<s;u++){let d=(t()-.5)*2*(e.abre??70)*ct,f=e.largo*(.8+.3*t());Gr(n,[0,0,0],d,f*G(1,.85,Kt(d)),c,qe(l,Ie(t())),t(),se.aguja,(t()-.3)*.5)}return}default:return Tt(n,e,t,i)}})}function fo(n,e,t,{desnuda:i=!1,extra:a}={}){let o=e.ramita,r=o.hojas??12,s=o.madera||"#6a5a41",l=o.zig??.03,c=o.eje??.86,u=[],d=(t()-.5)*(o.arco??.12);for(let p=0;p<=6;p++){let g=p/6;u.push([d*I(g*xe*.5)+l*(p%2?1:-1)*g,g*c,0,G(o.grueso??.011,.003,g)])}let f=p=>{let g=Ie(p)*6,x=ft(5,_t(g)),_=g-x;return[0,1,2].map(y=>G(u[x][y],u[x+1][y],_))};o.sinEje||n.tubo(u,5,{col:(p,g)=>cn(s,e.hoja.nervio||"#7d9050",g*.6),dat:[se.tallo,0,.25,.5]});let m=o.laterales??4,h=[[f,c,0]];for(let p=0;p<m;p++){let g=G(.12,.72,(p+t()*.5)/m),x=p%2?1:-1,_=x*G(58,38,g)*ct,y=G(.42,.2,g)*(o.lateral??1)*(.85+.3*t()),M=f(g),S=[0,.33,.66,1].map(E=>[M[0]+I(_*(1-E*.3))*y*E,M[1]+B(_*(1-E*.3))*y*E,(t()-.5)*.05*E,G(.006,.0022,E)]);n.tubo(S,4,{col:s,dat:[se.tallo,0,.25,.5]});let b=E=>{let z=Ie(E)*3,R=ft(2,_t(z));return[0,1,2].map(D=>G(S[R][D],S[R+1][D],z-R))};h.push([b,y,_]);for(let E=0;E<(o.sub??2);E++){let z=G(.3,.8,(E+t()*.6)/(o.sub??2)),R=_+(E%2?1:-1)*G(30,48,t())*ct,D=y*G(.5,.34,z)*(.8+.4*t()),L=b(z),w=(t()-.4)*.12,T=[L[0]+I(R)*D,L[1]+B(R)*D,L[2]+w];n.tubo([[...L,.0032],[...T,.0014]],3,{col:s,dat:[se.tallo,0,.25,.5]}),h.push([A=>[0,1,2].map(C=>G(L[C],T[C],A)),D,R])}}if(a&&a(n,h,t),i)return n;let v=h.reduce((p,g)=>p+g[1],0);for(let[p,g,x]of h){let _=Ue(2,We(r*g/v));for(let y=0;y<_;y++){let M=o.punta?G(o.punta,1,(y+.5)/_):(y+.6)/(_+.1),S=p(M),b=o.filo==="opuesta"?[-1,1]:[y%2?1:-1];for(let E of b){let z=y===_-1&&o.filo!=="opuesta",R=x+(z?0:E*G(o.angulo??62,30,M*M)*ct)+(t()-.5)*.45,D=(o.talla??.3)*G(1,.72,M)*(.85+.3*t());n.con(Re([S[0],S[1],S[2]+(t()-.3)*.03],[I(R),B(R),(t()-.25)*(o.fondo??.7)],(t()-.5)*(o.tuerce??.9),D/e.hoja.largo),()=>sa(n,e.hoja,t,{fino:o.fino??(r>60?.5:.7)}))}}}return n}var La={abedul:[.57,.6,.72,.07],aguacate:[.64,.62,.82,.07],ahuehuete:[.64,.68,.87,.54],aile:[.65,.7,.77,.31],amaranto:[.75,.75,.86,.6],araucaria:[.61,.67,.81,.17],araucarioxilon:[.63,.69,.85,.13],"arbol-del-viajero":[.96,1.04,1.31,.53],arborescente:[.49,.5,.4,.4],arbustoseco:[.62,.63,.72,.07],arce:[.72,.7,.94,.26],baiera:[.68,.75,.88,.07],bambu:[.62,.62,.77,.16],baobab:[.69,.78,.78,.15],braquifilum:[.59,.65,.78,.07],bugambilia:[.6,.6,.75,.07],cacao:[.47,.49,.63,.07],cafe:[.69,.62,.8,.6],calabaza:[.99,.97,1.07,.6],camelia:[.74,.65,.83,.26],cana:[.51,.51,.69,.58],cazahuate:[.64,.66,.75,.16],"cedro-blanco":[.66,.7,.86,.13],"cedro-del-libano":[.84,.86,1.01,.14],ceiba:[.59,.61,.77,.28],cerezo:[.65,.64,.82,.07],chicozapote:[.79,.85,.99,.07],cicada:[.27,.3,.4,.41],cicadeoidea:[.31,.34,.4,.6],cirio:[.61,.7,.71,.31],cladophlebis:[.51,.5,.4,.58],colorin:[.64,.62,.82,.07],conifera:[.71,.72,.9,.11],coniopteris:[.53,.51,.4,.54],czekanowskia:[.68,.7,.84,.07],dicroidium:[.82,.82,1.03,.07],drago:[.59,.52,.64,.6],driofilum:[.72,.71,.92,.07],efedra:[.89,.85,.97,.6],eloxochitl:[.68,.71,.88,.26],encino:[.62,.63,.78,.14],"eucalipto-arcoiris":[.68,.7,.87,.07],framboyan:[.71,.73,.88,.07],fresno:[.68,.72,.89,.1],ginkgo:[.68,.69,.92,.17],girasol:[.66,.67,.82,.6],helechito:[.5,.48,.4,.51],helecho:[.48,.48,.4,.41],hibisco:[.59,.53,.71,.23],"higuera-de-bengala":[.78,.74,1.04,.36],hortensia:[.78,.7,.86,.6],hule:[.81,.73,.97,.38],jacaranda:[.8,.81,.96,.14],lavanda:[.99,.99,1.01,.6],lepidopteris:[.49,.49,.4,.51],liquidambar:[.67,.7,.89,.29],lobelia:[.93,.94,1.03,.6],madrono:[.61,.7,.85,.28],magnolia:[.72,.69,.94,.07],maguey:[1.64,1.49,1.75,.6],maiz:[.41,.41,.4,.6],mangle:[.64,.62,.8,.07],mango:[.67,.67,.85,.41],manzano:[.65,.65,.81,.07],metasequoia:[.58,.6,.78,.28],mezquite:[.69,.71,.86,.07],mirasol:[.84,.83,.93,.46],monstera:[.74,.7,.95,.59],naranjo:[.61,.59,.75,.07],neocalamites:[.52,.55,.65,.15],nilsonia:[.53,.51,.4,.6],nochebuena:[.65,.61,.76,.37],nopal:[.7,.78,.81,.6],ocotillo:[.54,.61,.58,.25],olivo:[.69,.73,.85,.07],oyamel:[.73,.73,.92,.54],palma:[.49,.48,.4,.46],"palma-china":[.23,.25,.4,.4],"palo-mulato":[.77,.76,.95,.32],papaya:[1.89,2.3,2.2,.29],pasiflora:[.56,.56,.69,.5],pelourdea:[.59,.56,.4,.6],pina:[.35,.33,.4,.6],pino:[.53,.61,.75,.07],platano:[.52,.55,.4,.6],platanoide:[.63,.64,.85,.11],plumeria:[.65,.68,.74,.41],pterophyllum:[.35,.37,.4,.6],rosa:[.65,.61,.75,.13],sabalites:[.39,.39,.4,.53],sabila:[1.48,1.36,1.69,.6],sagenopteris:[.63,.63,.82,.07],saguaro:[1.49,1.37,1.55,.55],sanmiguelia:[.51,.49,.4,.6],sauce:[.61,.61,.72,.11],secuoya:[.66,.67,.89,.5],tejocote:[.68,.7,.84,.13],tempskya:[.58,.65,.7,.07],tepozan:[.69,.72,.83,.12],tigridia:[1.08,1.09,1.15,.6],titan:[.65,.71,.82,.6],tule:[.82,.82,.95,.6],tulipan:[.87,.9,.93,.6],vainilla:[.76,.75,.9,.26],velvichia:[.86,.84,.92,.45],vid:[.81,.74,.97,.6],viejito:[.47,.46,.42,.6],weichselia:[.43,.44,.4,.45],wielandiella:[.51,.54,.4,.54],williamsonia:[.4,.4,.4,.6]};var ho={encino:{alto:14,semilla:3,tronco:{radio:.42,punta:.012,curva:.05,raiz:{sube:1,fuera:.5,lobulos:5}},corteza:{tipo:"fisurada",col:["#3b342c","#8d8273","#a59c8b"],celdas:11,talla:1.2,liquen:.6},copa:{perfil:"domo",radio:7.2,base:.24,lobulos:20,lobulo:.9,puntos:1700,finura:44,horqueta:{n:4,desde:.75,abre:48}},hoja:{tipo:"simple",largo:.11,ancho:.62,beta:[.92,.46],dientes:[11,.13,.42],pasos:22,cae:.3,pliegue:-.12,onda:.035,col:["#33481f","#61763a"],brillo:.5,trans:.7,nervio:"#7f8f4a"},ramita:{hojas:105,talla:.135,laterales:8,madera:"#5d5143"},follaje:{carta:1.3,cada:.4,madera:.1,max:2300},caduca:!0,otono:["#b0702a","#8a4a20"]},ceiba:{alto:32,semilla:5,tronco:{radio:1.15,punta:.02,curva:.02,raiz:{sube:1.9,fuera:1.5,lobulos:6,filo:3}},corteza:{tipo:"lisa",col:["#5e5a4e","#8f8c7e","#a7a595"],talla:2.2,liquen:.35},copa:{perfil:"parasol",radio:15,base:.56,lobulos:16,chato:.5,puntos:1500,finura:34,horqueta:{n:5,desde:.86,abre:62}},hoja:{tipo:"digitada",largo:.2,ancho:.27,foliolos:7,beta:[1,1.15],peciolo:.9,col:["#33611f","#6b9a37"],brillo:.45,trans:.85},ramita:{hojas:60,talla:.143,laterales:7,madera:"#7a7666",punta:.3},follaje:{carta:2,cada:.6,madera:.24,max:2300},caduca:!0,otono:["#b99a35","#8f7a2a"]},pino:{alto:26,semilla:7,tronco:{radio:.42,conicidad:.8,curva:.03,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"placas",col:["#2c2019","#8a5c3e","#a77c58"],celdas:6,razon:.55,talla:1.3},eje:{ramas:88,verticilo:5,base:.3,junta:.95,angulo:[88,34],largo:n=>.2*Math.pow(1-n,.62)*Math.min(1,.55+n*3),cae:.18,alza:.55,ramillas:9,ancho:.34,abre:48,falta:.25,desnuda:.38,fofo:.5},hoja:{tipo:"agujas",largo:.24,n:26,abre:74,grueso:.011,col:["#2c5228","#6d9446"],peciolo:0},ramita:{hojas:22,talla:.3,laterales:6,sub:1,madera:"#6d4c33",punta:.45,angulo:46},follaje:{carta:1.35,cada:.62,max:1900,sombra:.36,pasa:[1.1,1.15,.5]}},ahuehuete:{alto:24,semilla:9,tronco:{radio:1.5,punta:.012,curva:.03,acanala:.5,raiz:{sube:1.3,fuera:.62,lobulos:9,filo:1.4}},corteza:{tipo:"fibrosa",col:["#33241b","#7a5b45","#978472"],celdas:9,talla:1.5,liquen:.4},copa:{perfil:"domo",radio:11,base:.2,lobulos:18,chato:.8,puntos:1900,finura:46,horqueta:{n:6,desde:.72,abre:42},sube:.2},hoja:{tipo:"agujas",filas:!0,largo:.12,ancho:.34,n:26,abre:62,grueso:.028,col:["#3a6326","#7ba043"],peciolo:0},ramita:{hojas:130,talla:.17,laterales:10,sub:3,madera:"#6b4c36",angulo:42},follaje:{carta:1.36,cada:.27,madera:.1,max:5200,cuelga:.6,sube:-.5},caduca:!0,otono:["#a8652b","#7f4420"]},jacaranda:{alto:12,semilla:12,tronco:{radio:.27,punta:.012,curva:.12,raiz:{sube:.8,fuera:.4,lobulos:5}},corteza:{tipo:"fisurada",col:["#4a4137","#9a8d7b","#b0a794"],celdas:13,talla:.9,liquen:.3},copa:{perfil:"domo",radio:6,base:.34,lobulos:12,chato:.6,puntos:1100,finura:40,horqueta:{n:3,desde:.72,abre:46}},hoja:{tipo:"bipinnada",largo:.38,foliolos:9,folio:{n:11,largo:.3,talla:.15},col:["#3d6b25","#79a843"],peciolo:.06},ramita:{hojas:13,talla:.46,laterales:4,sub:0,madera:"#6f6555",angulo:58,fondo:.5},follaje:{carta:1.25,cada:.45,madera:.07,max:1900},caduca:!0,otono:["#c7a53a","#a8862c"]},palma:{alto:13,semilla:14,tronco:{alto:9.5,radio:.19,punta:.72,curva:.16,raiz:{sube:1.1,fuera:.55,lobulos:1}},corteza:{tipo:"anillos",col:["#4f4639","#8b7f6c","#a0957f"],celdas:6,talla:.75},roseta:{hojas:30,angulo:[4,122],largo:4.8,ancho:.34,arco:1.1,pliegue:.5,corona:.05,vence:.9,angosta:.5,secas:.1},hoja:{tipo:"pinnada",largo:1,foliolos:44,folio:{largo:.2,ancho:.075,beta:[.5,.75],cara:2,pasos:4,pliegue:.3},abre:58,silueta:n=>Math.pow(Math.sin(Math.PI*Math.pow(n*.94+.05,.75)),.55),clase:se.paralela,col:["#46702a","#93b04a"],nervio:"#a8a45c",trans:.8,brillo:.6}},helecho:{alto:6,semilla:16,tronco:{alto:4,radio:.13,punta:.9,curva:.08,raiz:{sube:1.4,fuera:.9,lobulos:1}},corteza:{tipo:"bases",col:["#2a2018","#6d5641","#7d6a50"],celdas:5,razon:.8,talla:.5},roseta:{hojas:24,angulo:[14,100],largo:2.9,ancho:.42,arco:1,pliegue:.12,corona:.1,vence:.3,angosta:.62,secas:.12},hoja:{tipo:"fronda",largo:1,ancho:.42,pinnas:26,folio:{n:15},col:["#35642a","#7fae42"],nervio:"#5d5a2c"}},secuoya:{alto:62,semilla:18,tronco:{radio:2.6,conicidad:.72,curva:.01,acanala:.25,raiz:{sube:1.2,fuera:.45,lobulos:8,filo:1.3}},corteza:{tipo:"fibrosa",col:["#33170f","#9c5533","#b67a52"],celdas:7,talla:3},eje:{ramas:130,base:.36,junta:1,angulo:[98,40],largo:n=>.125*Math.pow(1-n,.42)*Math.min(1,.5+n*3),cae:.3,alza:.7,ramillas:12,ancho:.45,abre:50,falta:.15,desnuda:.35,fofo:.8,robusta:.028},hoja:{tipo:"agujas",filas:!0,largo:.1,ancho:.24,n:30,abre:40,grueso:.05,col:["#2f5a34","#6a8f4c"],peciolo:0},ramita:{hojas:130,talla:.17,laterales:9,sub:3,madera:"#7b4a32",angulo:40},follaje:{carta:2.7,cada:1.25,max:1900,sombra:.34}},sauce:{alto:13,semilla:20,tronco:{radio:.45,punta:.012,curva:.12,raiz:{sube:.9,fuera:.45,lobulos:5}},corteza:{tipo:"fisurada",col:["#3f3629","#8c7d64","#a2957c"],celdas:9,talla:1.1,liquen:.4},copa:{perfil:"domo",radio:6.4,base:.34,lobulos:12,puntos:1e3,finura:38,horqueta:{n:4,desde:.75,abre:42}},hoja:{tipo:"simple",largo:.13,ancho:.13,beta:[.9,1.2],cae:.7,col:["#5a7d34","#9dba5b"],brillo:.35,trans:.85},ramita:{hojas:90,talla:.12,laterales:7,lateral:1.25,sub:1,madera:"#a3924e",angulo:34,eje:.95},follaje:{carta:2.6,proporcion:.55,cada:.36,madera:.08,max:1900,sube:-2.6,afuera:.5,revuelto:.35,cuelga:.2,mete:.02},caduca:!0,otono:["#d6bd3f","#b89a34"]},araucaria:{alto:30,semilla:22,tronco:{radio:.6,conicidad:.42,curva:.01,raiz:{sube:.9,fuera:.4,lobulos:6}},corteza:{tipo:"placas",col:["#2b2622","#7b6f62","#90877a"],celdas:7,razon:.8,talla:1.4,liquen:.5},eje:{ramas:66,verticilo:6,base:.5,junta:.9,angulo:[100,30],largo:n=>.25*Math.pow(1-n,.38),cae:.35,alza:1.1,ramillas:9,ancho:.26,abre:42,desnuda:.42,fofo:.7},hoja:{tipo:"agujas",filas:!0,largo:.1,ancho:.42,n:18,abre:48,grueso:.12,col:["#24482a","#517a3a"],peciolo:0},ramita:{hojas:60,talla:.26,laterales:7,madera:"#4c5a34",angulo:40,grueso:.02},follaje:{carta:1.7,cada:.6,max:1700,sombra:.36,pasa:[1.05,1.1,.5]}},helechito:{alto:.7,semilla:31,rigidez:.05,roseta:{hojas:15,angulo:[16,84],largo:.85,ancho:.4,arco:.75,pliegue:.12,vence:.3,angosta:.6,pasos:[5,3,2]},hoja:{tipo:"fronda",largo:1,ancho:.4,pinnas:22,folio:{n:11},col:["#37622a","#86ad48"],nervio:"#6d6a34"}},cola:{alto:1.3,semilla:33,rigidez:.05,mata:{n:11,radio:.55,alto:1.3,ancho:.26,abre:8,dibujos:2,cruce:2,dibuja(n,e,t){let a=["#3f6a35","#7fa351"];n.tubo([0,.25,.5,.75,1].map(o=>[.012*I(o*4+t),o*.98,0,G(.013,.003,o)]),6,{col:(o,r)=>qe(["#6f8a45","#8fae5b"],r),dat:[se.tallo,.2,.4,.5]});for(let o=1;o<13;o++){let r=me(o/13,.9)*.95,s=.125*me(I(xe*ft(1,o/13+.12)),.6)*(t?.8:1);n.torno(6,3,l=>[.0135*(1-r*.7)*(1+.35*I(l*xe)),r-.006+l*.016],{col:"#4d4a2c",dat:[se.tallo,0,.3,.5]});for(let l=0;l<13;l++){let c=l/13*_e+o,u=s*(.8+.4*e());n.tubo([[0,r,0,.0028],[B(c)*u*.6,r+u*.3,I(c)*u*.6,.0022],[B(c)*u,r+u*.75,I(c)*u,8e-4]],3,{col:qe(a,e()),dat:[se.aguja,.5,.35,e()]})}}}},hoja:{}},hierba:{alto:.42,semilla:35,rigidez:.12,mata:{n:9,radio:.3,alto:.42,ancho:.7,abre:26,dibujos:2,cruce:1,sombra:.35,dibuja(n,e){for(let t=0;t<34;t++){let i=(e()-.5)*.36,a=(e()-.5)*1.1;n.con(Re([i,0,(e()-.5)*.1],[I(a)*.6,1,(e()-.5)*.4],(e()-.5)*2),()=>Tt(n,{largo:G(.45,.95,e()),ancho:.03,beta:[.25,.8],cae:.55,col:["#3f5a22","#8ba04a"],clase:se.paralela,trans:.8,pasos:5,cara:1,varia:0},e))}}},hoja:{}}};for(let n in La)ho[n]&&(ho[n].lejos=La[n]);var ad={};Cd(ad,{ESPECIAL:()=>zm,FLORES:()=>Fm,carta:()=>G0,dibujaFlor:()=>V0});var Nm=new W,td=new W,nd=new W;function id(n,e,t=0,i=0,a=1,o=0){let r=B(n),s=I(n),l=B(e),c=I(e);td.set(r*c,l,s*c),nd.set(-r*l,c,-s*l),Nm.crossVectors(td,nd);let u=new rt().makeBasis(Nm,td,nd);return o&&u.multiply(new rt().makeRotationY(o)),u.scale(new W(a,a,a)).setPosition(r*t,i,s*t)}var tt=({base:n,punta:e,garganta:t,veta:i,pecas:a,orilla:o})=>{let[r,s]=[n,e||n].map(Nn),l=t&&Nn(t),c=o&&Nn(o),u=a&&Nn(a);return(d,f,m)=>{let h=k0(r,s,Ot(.05,.95,f));return l&&(h=k0(l,h,Ot(.06,.38,f+.1*Math.abs(d)))),c&&(h=k0(h,c,Ot(.72,1,Ue(Math.abs(d),f*.98)))),i&&(h=h.map(v=>v*(1-i*me(.5+.5*B(d*22),3)*(1-f)))),u&&Math.sin(d*31+m*9)*Math.sin(f*37+m*5)>.72&&f<.7&&(h=k0(h,u,.8)),h.map(v=>v*(.93+.14*m))}},k0=(n,e,t)=>[0,1,2].map(i=>G(n[i],e[i],t));function Um(n,e,t,{abre:i=1,fino:a=1,sinPie:o=!1}={}){let r=(u,d)=>{let f=n.verticilo;n.verticilo=u,d(),n.verticilo=f},s=a<=.32,l=e.pie;if(l&&!o&&r(0,()=>n.tubo([[0,-l.largo,0,l.grueso??.02],[0,-l.largo*.3,0,(l.grueso??.02)*.9],[0,0,0,(l.grueso??.02)*1.5]],7,{col:l.col||"#6f8a45",dat:[se.tallo,.2,.35,.5]})),e.receptaculo){let u=e.receptaculo;r(u.v??0,()=>n.torno(14,6,d=>[u.r*I(xe*G(.08,.94,d))*(1+(u.panza||0)*(1-d)),(u.y??-.02)+u.alto*d],{col:u.col||"#7d9a4e",dat:[se.tallo,.2,.35,.5]}))}let c=(u,d,f)=>{a<=.6&&u.espiral&&u.n>24&&(u={...u,n:Math.round(u.n*.5),ancho:u.ancho*1.28});let m=u.n*(u.vueltas??1);r(d,()=>{for(let h=0;h<m;h++){let v=m>1?h/(m-1):1,p=Math.floor(h/u.n),g=u.espiral?h*Ke:h/u.n*_e+p*xe/u.n+(u.giro||0)*ct+(t()-.5)*(u.suelto??.06),x=Array.isArray(u.abre)?G(u.abre[0],u.abre[1],u.espiral?v:(u.vueltas??1)>1?p/(u.vueltas-1):1):u.abre,_=G(u.cierra??4,x,i)*ct+(t()-.5)*.08,y=Array.isArray(u.talla)?G(u.talla[0],u.talla[1],u.espiral?v:(u.vueltas??1)>1?p/(u.vueltas-1):1):u.talla??1,M=Array.isArray(u.radio)?G(u.radio[0],u.radio[1],v):u.radio??.02,S=(u.sube??0)+(u.escalon??0)*(1-v),b=u.colores?u.colores[h%u.colores.length]:null;n.con(id(g,_,M,S,y,(u.tuerce??0)*ct+(t()-.5)*(u.baila??.12)),()=>(u.forma||Tt)(n,{clase:u.clase??se.petalo,trans:u.trans??.75,brillo:u.brillo??.25,varia:u.varia??.06,pliegue:.05,...u,...s?{cara:ft(2,u.cara??2),pasos:ft(8,u.pasos??8)}:0,cae:G(u.caeCerrada??-.35,u.cae??.3,i),pinta:b?tt(b):u.pinta,abre:void 0,radio:void 0,talla:void 0},t,{fino:a}))}})};if(e.sepalos&&c({clase:se.hoja,trans:.4,brillo:.3,cara:3,pasos:5,...e.sepalos},1),e.tubo){let u=e.tubo;r(2,()=>n.torno(u.lados??20,u.pasos??9,d=>[G(u.radio,u.boca,me(d,u.curva??2))*G(.75,1,i)*(u.panza?me(I(xe*G(.05,u.panza,d)),.6):1),u.largo*d],{col:u.pinta?(d,f)=>u.pinta(d*2-1,f,.5):u.col,dat:[se.petalo,.75,.25,.5]}))}for(let u of[].concat(e.petalos||[]))c(u,2);if(e.disco){let u=e.disco,d=Math.round(u.n*(s?.24:a<.6?.45:1));r(u.v??3,()=>{n.torno(24,5,f=>[u.radio*I(f*xe*.5)*1,(u.sube??0)+u.alto*B(f*xe*.5)-.012],{col:u.fondo||u.col[0],dat:[se.tallo,0,.2,.5],voltea:!0});for(let f=0;f<d;f++){let m=At((f+.5)/d),h=f*Ke,v=(u.sube??0)+u.alto*At(Ue(0,1-m*m)),p=qe(u.col,Ie(m+(t()-.5)*.12)),g=(u.talla??.03)*G(.75,1.1,m),x=[B(h)*m*u.radio,v,I(h)*m*u.radio],_=[x[0]*.4,g*1.6,x[2]*.4];n.tubo([[...x,g*.42],[x[0]+_[0]*.5,x[1]+_[1]*.6,x[2]+_[2]*.5,g*.5],[x[0]+_[0]*.8,x[1]+_[1],x[2]+_[2]*.8,g*.12]],s?3:a<.6?4:5,{col:p,dat:[se.polen,.2,.2,t()]})}})}if(e.columna&&r(3,()=>n.torno(16,8,u=>[G(e.columna.r,e.columna.boca,u*u),e.columna.alto*u],{col:e.columna.col,dat:[se.petalo,.5,.3,.5]})),e.estambres){let u={...e.estambres,n:Math.ceil(e.estambres.n*(s?.16:a<=.6?.34:a<.85?.62:1))},d=u.antera||{};r(3,()=>{for(let f=0;f<u.n;f++){let m=u.n>1?f/(u.n-1):.5,h=u.espiral?f*Ke:f/u.n*_e+(u.giro||0)*ct,v=G(3,Array.isArray(u.abre)?G(u.abre[0],u.abre[1],t()):u.abre??25,G(.35,1,i))*ct,p=u.largo*G(.85,1.1,t()),g=u.espiral?(u.radio??.03)*At(m):u.radio??.02,x=(u.sube??0)+(u.escalon??0)*(1-m),_=u.curva??.15,y=z=>[B(h)*(g+I(v)*p*z+_*p*z*z),x+B(v)*p*z-_*p*.4*z*z,I(h)*(g+I(v)*p*z+_*p*z*z)];n.tubo((s?[0,1]:[0,.5,1]).map(z=>[...y(z),(u.grueso??.007)*(s?1.5:1)*G(1,.7,z)]),s?3:4,{col:u.col||"#f3ecc9",dat:[se.petalo,.5,.2,.5]});let M=y(1),S=d.largo??.05,b=d.grueso??.013,E=d.cruza?[-I(h),.15,B(h)]:lt([B(h)*I(v),B(v),I(h)*I(v)]);n.tubo((s?[-.6,0,.6]:[-.5,-.3,.3,.5]).map((z,R)=>[M[0]+E[0]*S*z,M[1]+E[1]*S*z,M[2]+E[2]*S*z,b*(s?R%2?1.9:.3:R%3?1:.35)]),s?3:5,{col:d.col||"#e3b23a",dat:[se.polen,.1,.2,t()]})}})}if(e.pistilo){let u=e.pistilo;r(4,()=>{if(u.cono){let v=Math.ceil(u.cono.n*(a<=.6?.4:1));for(let p=0;p<v;p++){let g=p/v,x=p*Ke,_=(u.sube??0)+u.cono.alto*g,y=u.cono.r*I(xe*G(.5,.97,g)),M=[B(x)*y,_,I(x)*y],S=[B(x)*.8,.8,I(x)*.8],b=u.cono.talla*(a<=.6?1.5:1);n.tubo([[...M,b*.5],[M[0]+S[0]*b*.8,M[1]+S[1]*b*.6,M[2]+S[2]*b*.8,b*.42],[M[0]+S[0]*b*1.5,M[1]+S[1]*b*1.8,M[2]+S[2]*b*1.5,b*.1]],5,{col:u.col||"#a8b05a",dat:[se.piel,.3,.4,t()]})}return}let d=u.sube??0,f=u.ovario;f&&n.torno(12,7,v=>[f.r*I(xe*G(.04,.93,v)),d+f.alto*v],{col:f.col||"#8fae55",dat:[se.piel,.25,.45,.5]});let m=d+(f?f.alto*.9:0);u.largo&&n.tubo([[0,m,0,u.grueso??.012],[0,m+u.largo*.6,0,(u.grueso??.012)*.9],[0,m+u.largo,0,u.grueso??.012]],7,{col:u.col||"#c9d58a",dat:[se.piel,.3,.4,.5]});let h=u.estigma;if(h){let v=h.n??1,p=m+(u.largo||0);if(v===1)n.con(new rt().makeTranslation(0,p,0),()=>n.esfera(h.talla,9,{col:h.col||"#d9c65a",dat:[se.polen,.1,.5,.5]}));else for(let g=0;g<v;g++){let x=g/v*_e,_=h.largo??.04;n.tubo([[0,p-.004,0,h.talla*.8],[B(x)*_*.6,p+_*.4,I(x)*_*.6,h.talla*.8],[B(x)*_,p+_*.35,I(x)*_,h.talla*1.3],[B(x)*_*1.15,p+_*.3,I(x)*_*1.15,h.talla*.4]],5,{col:h.col||"#b6364f",dat:[se.polen,.2,.4,.5]})}}})}return n}var ii=["#5b7d33","#8bab52"],jo=(n,e,t={})=>({pie:{largo:.9,grueso:.022,col:"#6b8a3f"},receptaculo:{r:.15,alto:.1,y:-.09,panza:.2,v:1},sepalos:{n:10,vueltas:2,largo:.17,ancho:.38,beta:[.7,1],col:ii,abre:[70,84],radio:.1,sube:-.05,cae:.1},petalos:n,disco:e,...t}),Fm={magnolia:{pie:{largo:.3,grueso:.03,col:"#7d7449"},petalos:[{n:3,vueltas:2,largo:.56,ancho:.62,beta:[1.15,.75],abre:[62,38],cae:-.25,copa:.5,pinta:tt({base:"#f3e6cf",punta:"#fffaf0",veta:.05}),radio:.04},{n:3,largo:.5,ancho:.58,beta:[1.1,.8],abre:76,cae:.12,copa:.45,giro:60,pinta:tt({base:"#e9dcc0",punta:"#fffbf4",veta:.05}),radio:.05,sube:-.02}],estambres:{n:70,espiral:!0,radio:.075,largo:.06,abre:[35,75],sube:0,escalon:.06,col:"#d9b7a5",grueso:.008,antera:{largo:.05,grueso:.009,col:"#e8cfae"}},pistilo:{sube:.05,col:"#a9b45c",cono:{n:46,alto:.17,r:.05,talla:.022}}},nenufar:{petalos:[{n:26,espiral:!0,largo:.46,ancho:.3,beta:[1,1.05],abre:[30,82],talla:[.72,1.02],radio:[.05,.075],escalon:.03,cae:-.18,copa:.55,pinta:tt({base:"#f7dfe6",punta:"#fffdfb"})}],sepalos:{n:4,largo:.47,ancho:.36,beta:[.9,.95],col:["#5d7434","#a4a769"],abre:88,radio:.07,sube:-.02,cae:-.1,copa:.3},estambres:{n:60,espiral:!0,radio:.1,largo:.12,abre:[8,48],col:"#f0b52c",grueso:.011,curva:-.25,antera:{largo:.075,grueso:.01,col:"#f5c33a"},sube:.02},pistilo:{sube:0,ovario:{r:.075,alto:.07,col:"#e6b33a"}}},williamsonia:{petalos:[{n:14,espiral:!0,largo:.5,ancho:.27,beta:[.8,1.1],abre:[36,82],talla:[.72,1],radio:.06,clase:se.petalo,trans:.4,brillo:.2,cae:.05,copa:.4,pinta:tt({base:"#8f4d38",punta:"#e3b88c",veta:.12,orilla:"#f0d2a6"})}],pistilo:{sube:-.01,col:"#c98f4e",cono:{n:110,alto:.17,r:.12,talla:.02}}},jacaranda:{pie:{largo:.25,grueso:.02,col:"#7d6a5c"},sepalos:{n:5,largo:.09,ancho:.6,beta:[.6,1],col:["#5d3f6b","#7a568c"],abre:14,radio:.05,sube:-.03},tubo:{largo:.62,radio:.05,boca:.21,curva:1.5,pinta:(n,e)=>qe(["#7d63b0","#8f7cc2","#8674bd"],e)},petalos:{n:5,largo:.27,ancho:.95,beta:[.7,.6],abre:66,radio:.2,sube:.6,cae:.55,onda:.09,pinta:tt({base:"#8472bd",punta:"#a99ad8",veta:.1})},estambres:{n:4,largo:.5,abre:7,sube:.12,col:"#efe9ff",antera:{largo:.07,col:"#f3e6b8"}},pistilo:{sube:.05,largo:.55,col:"#e9dcf5",estigma:{talla:.018}}},cempasuchil:jo({n:170,espiral:!0,largo:.3,ancho:.62,beta:[1.5,.35],abre:[8,104],talla:[.5,1.08],radio:[0,.17],escalon:.2,cae:.45,onda:.13,pliegue:.35,muesca:.1,pasos:5,cara:4,pinta:tt({base:"#cf5c02",punta:"#f08205",garganta:"#a94402"})},null,{receptaculo:{r:.17,alto:.24,y:-.25,panza:.1,v:1,col:"#6f8f3f"},sepalos:null,pie:{largo:1.1,grueso:.03,col:"#718c41"}}),dalia:jo({n:120,espiral:!0,largo:.4,ancho:.42,beta:[1.1,.8],abre:[6,100],talla:[.32,1.08],radio:[0,.1],escalon:.16,cae:-.15,copa:.9,pliegue:.1,pasos:6,cara:4,pinta:tt({base:"#7d0f3c",punta:"#d3245f",orilla:"#ea5c86"})},null),daliaSilvestre:jo({n:8,largo:.42,ancho:.6,beta:[1.1,.6],abre:84,radio:.09,cae:.12,onda:.05,copa:.2,pinta:tt({base:"#9d1530",punta:"#d3283d",veta:.1})},{n:90,radio:.105,alto:.05,col:["#8d5a10","#e2a41c","#f4c13a"],talla:.018}),girasol:jo({n:17,vueltas:2,largo:.27,ancho:.36,beta:[.8,1],abre:[76,90],radio:.24,cae:.18,onda:.05,pinta:tt({base:"#e08a07",punta:"#ffc31f",veta:.12})},{n:620,radio:.26,alto:.035,col:["#4b2d12","#5a3413","#8a5316","#d39a22"],talla:.013,fondo:"#3a2411"},{sepalos:{n:14,vueltas:2,largo:.17,ancho:.5,beta:[.6,1.1],col:ii,abre:[88,100],radio:.22,sube:-.03,cae:.2},receptaculo:{r:.26,alto:.09,y:-.075,v:1},pie:{largo:1.4,grueso:.035,col:"#7d9448"}}),margarita:jo({n:21,largo:.33,ancho:.24,beta:[.7,.5],abre:86,radio:.13,cae:.15,pinta:tt({base:"#f0ecd8",punta:"#ffffff"})},{n:190,radio:.14,alto:.06,col:["#c8860e","#f2b61d","#f8cf4c"],talla:.014}),rosa:{pie:{largo:1,grueso:.03,col:"#6b8240"},receptaculo:{r:.07,alto:.12,y:-.12,col:"#7a9447",v:1},sepalos:{n:5,largo:.34,ancho:.26,beta:[.6,1.4],col:ii,abre:112,radio:.05,sube:-.02,cae:.5},petalos:[{n:34,espiral:!0,largo:.4,ancho:.98,beta:[.95,.42],abre:[2,74],talla:[.6,1.06],radio:[0,.05],escalon:.02,cae:.3,copa:1.15,onda:.05,pasos:9,cara:7,pinta:tt({base:"#b31438",punta:"#e23a5c",veta:.05})}],estambres:{n:26,espiral:!0,radio:.03,largo:.12,abre:[5,40],col:"#e8cf7a",antera:{largo:.02,col:"#d99e22"}}},tulipan:{pie:{largo:1.5,grueso:.045,col:"#8aa65b"},petalos:[{n:3,vueltas:2,largo:.78,ancho:.62,beta:[.75,.62],abre:[13,17],radio:.07,cae:-.62,caeCerrada:-.8,copa:.85,pasos:10,cara:6,pinta:tt({base:"#f3c338",punta:"#e23a2e",veta:.08,orilla:"#f2703f"})}],estambres:{n:6,largo:.24,abre:12,radio:.04,col:"#3a2540",grueso:.016,antera:{largo:.13,grueso:.018,col:"#2a1a33"}},pistilo:{ovario:{r:.05,alto:.24,col:"#a9bd63"},estigma:{n:3,talla:.018,largo:.05,col:"#e3d38a"}}},hibisco:{pie:{largo:.4,grueso:.025},sepalos:{n:5,largo:.24,ancho:.42,beta:[.6,1.1],col:ii,abre:78,radio:.03,copa:.4,sube:-.05},petalos:{n:5,largo:.52,ancho:.95,beta:[1.25,.5],abre:64,radio:.03,cae:.42,onda:.07,tuerce:14,pasos:10,cara:7,pinta:tt({base:"#8a0d24",garganta:"#4d0616",punta:"#ea2f3d",veta:.16})},columna:{r:.034,boca:.021,alto:.47,col:"#e58d97"},estambres:{n:54,espiral:!0,radio:.026,largo:.062,abre:[58,96],sube:.45,escalon:-.22,curva:0,col:"#f7d9d0",grueso:.0038,antera:{largo:.02,grueso:.0095,col:"#f2c531"}},pistilo:{largo:.56,grueso:.011,col:"#f0b7b0",estigma:{n:5,talla:.012,largo:.05,col:"#c01e35"}}},pasiflora:{pie:{largo:.4,grueso:.018},sepalos:{n:5,largo:.45,ancho:.36,beta:[.8,.8],abre:88,radio:.04,giro:36,sube:-.012,pinta:tt({base:"#dfe8c8",punta:"#eef0e0"}),clase:se.petalo,copa:.3},petalos:{n:5,largo:.44,ancho:.34,beta:[.8,.75],abre:86,radio:.04,copa:.3,pinta:tt({base:"#f1e9f3",punta:"#ffffff"})},corona:{n:84,vueltas:2,largo:.36,col:["#3d1550","#5b2a86","#f4eefc","#6f55c9","#5144b8"]},estambres:{n:5,largo:.13,abre:72,sube:.12,curva:.05,grueso:.013,col:"#a9b86a",antera:{largo:.11,grueso:.017,col:"#d9cf6c",cruza:!0}},pistilo:{sube:.02,largo:.1,grueso:.02,col:"#a4b765",ovario:{r:.034,alto:.09,col:"#8fa858"},estigma:{n:3,talla:.014,largo:.13,col:"#7d2a4d"}}},amapola:{pie:{largo:1.2,grueso:.018,col:"#7f9350"},petalos:[{n:2,vueltas:2,largo:.48,ancho:1.35,beta:[.75,.38],abre:[56,70],radio:.02,cae:.1,copa:.5,onda:.1,pasos:9,cara:8,trans:.95,pinta:tt({base:"#c51d12",garganta:"#2a0a14",punta:"#f0381c",veta:.12})}],estambres:{n:60,espiral:!0,radio:.05,largo:.12,abre:[18,62],col:"#3b2440",antera:{largo:.03,grueso:.009,col:"#2d1c3a"}},pistilo:{ovario:{r:.055,alto:.1,col:"#9bab62"},estigma:{talla:.05,col:"#6f5a52"}}},lirio:{pie:{largo:.6,grueso:.022,col:"#7d9a4a"},petalos:[{n:3,vueltas:2,largo:.6,ancho:.32,beta:[.95,.95],abre:[58,50],radio:.025,cae:.85,copa:.25,onda:.04,pasos:11,cara:5,pinta:tt({base:"#f5b9c9",garganta:"#d8e0a0",punta:"#fbeff1",pecas:"#9b1f48",veta:.05})}],estambres:{n:6,largo:.46,abre:27,radio:.02,curva:.3,col:"#cfe0a3",grueso:.009,antera:{largo:.1,grueso:.014,col:"#a8481b",cruza:!0}},pistilo:{largo:.54,grueso:.013,col:"#bcd08a",estigma:{talla:.024,col:"#7a3b52"}}},cerezo:{pie:{largo:.7,grueso:.015,col:"#7f8f4a"},sepalos:{n:5,largo:.2,ancho:.45,beta:[.6,1],col:["#8a4a4a","#a8685c"],abre:82,radio:.03,giro:36,sube:-.025},petalos:{n:5,largo:.45,ancho:.86,beta:[1,.45],abre:72,radio:.03,cae:-.12,copa:.45,muesca:.16,onda:.04,pinta:tt({base:"#ea7ba3",punta:"#fbd5e2",garganta:"#c93f6e"})},estambres:{n:26,largo:.25,abre:[12,52],col:"#f9dbe3",grueso:.006,antera:{largo:.028,grueso:.011,col:"#e8b440"}},pistilo:{largo:.22,grueso:.009,col:"#d5dc98",estigma:{talla:.014}}},manzano:{pie:{largo:.5,grueso:.016},sepalos:{n:5,largo:.2,ancho:.4,beta:[.6,1.1],col:ii,abre:74,radio:.03,giro:36},petalos:{n:5,largo:.45,ancho:.78,beta:[1.05,.5],abre:72,radio:.035,cae:-.1,copa:.5,onda:.05,pinta:tt({base:"#fff9f7",punta:"#fbe2e8",orilla:"#f3b9c9"})},estambres:{n:20,largo:.2,abre:[14,44],col:"#fbf7e2",grueso:.007,antera:{largo:.035,grueso:.013,col:"#efc64a"}},pistilo:{largo:.17,col:"#d5dc98",estigma:{n:5,talla:.008,largo:.03,col:"#cbd488"}}},azahar:{pie:{largo:.35,grueso:.02},sepalos:{n:5,largo:.1,ancho:.8,beta:[.6,.8],col:ii,abre:92,radio:.04,sube:-.03,cae:-.5},petalos:{n:5,largo:.5,ancho:.36,beta:[.75,.85],abre:76,radio:.045,cae:.4,copa:.4,brillo:.5,pinta:tt({base:"#fbf8ea",punta:"#ffffff"})},estambres:{n:20,largo:.22,abre:14,radio:.05,col:"#ffffff",grueso:.013,curva:0,antera:{largo:.055,grueso:.016,col:"#f0b92c"}},pistilo:{ovario:{r:.045,alto:.08,col:"#9cb95a"},largo:.16,grueso:.02,col:"#e6e9b5",estigma:{talla:.036,col:"#e8c63c"}}},framboyan:{pie:{largo:.5,grueso:.02,col:"#a4453a"},sepalos:{n:5,largo:.3,ancho:.34,beta:[.7,1],abre:96,radio:.03,giro:36,cae:.4,col:["#b3372c","#8f2a26"]},petalos:{n:5,largo:.5,ancho:.72,beta:[2.4,.45],abre:76,radio:.03,cae:.2,onda:.11,colores:[{base:"#f0a56a",punta:"#f7cfa2",veta:.4,pecas:"#c8230f"},{base:"#cc1d08",punta:"#ea3b17"},{base:"#cc1d08",punta:"#ea3b17"},{base:"#c01605",punta:"#e23110"},{base:"#cc1d08",punta:"#ea3b17"}]},estambres:{n:10,largo:.42,abre:[24,42],curva:.35,col:"#d6402e",grueso:.009,antera:{largo:.04,col:"#5a2a20"}},pistilo:{largo:.4,grueso:.012,col:"#b8c26a",estigma:{talla:.012}}},bugambilia:{petalos:{n:3,largo:.52,ancho:.78,beta:[.62,.85],abre:38,radio:.02,cae:.2,copa:.35,clase:se.hoja,trans:.95,brillo:.15,pinta:tt({base:"#c21a78",punta:"#ea4bb0",veta:.04})},florecitas:{n:3,largo:.34,radio:.014,boca:.052,col:["#d98aa8","#fdf6e3"]}},nochebuena:{petalos:[{n:7,vueltas:2,largo:.52,ancho:.44,beta:[.95,1.15],abre:[70,88],talla:[.66,1],radio:.05,cae:.24,clase:se.hoja,trans:.6,brillo:.3,onda:.05,pinta:tt({base:"#b30c1c",punta:"#e01f2b"})}],disco:{n:14,radio:.09,alto:.03,col:["#f0c030","#a4b33a","#c9a62c"],talla:.036,fondo:"#6f8f3a"}},alcatraz:{especial:"alcatraz"},paraiso:{especial:"paraiso"},orquidea:{especial:"orquidea"},frijol:{especial:"papilionada",caliz:"#7f9a4e",bandera:{largo:.5,ancho:1.1,base:"#c9a6dc",punta:"#f1e6f6",veta:.18,abre:62},alas:{largo:.42,ancho:.62,base:"#b58ad0",punta:"#dcc3ea"},quilla:"#e8dcef"},colorin:{especial:"papilionada",caliz:"#7a3b2c",bandera:{largo:1.05,ancho:.24,base:"#b8140f",punta:"#e8341f",veta:.1,abre:12,copa:1.5},alas:{largo:.16,ancho:.5,base:"#c9584a",punta:"#e08a78"},quilla:"#d98a7c",corta:.42},cactus:{receptaculo:{r:.11,alto:.2,y:-.18,col:"#6f8a4a",v:1},petalos:[{n:30,espiral:!0,largo:.44,ancho:.32,beta:[1.2,.6],abre:[26,74],talla:[.75,1.05],radio:.05,escalon:.03,cae:.12,copa:.4,brillo:.5,pinta:tt({base:"#f0a01e",punta:"#ffd53a",garganta:"#d9661a"})}],estambres:{n:80,espiral:!0,radio:.07,largo:.16,abre:[4,40],col:"#f8e7a0",grueso:.005,antera:{largo:.022,grueso:.009,col:"#f3cf45"}},pistilo:{largo:.24,grueso:.016,col:"#d8dc8a",estigma:{n:7,talla:.013,largo:.05,col:"#8fb24a"}}},saguaro:{receptaculo:{r:.12,alto:.34,y:-.3,col:"#7f9455",v:1},petalos:[{n:34,espiral:!0,largo:.36,ancho:.42,beta:[1.1,.5],abre:[50,98],talla:[.85,1.05],radio:.12,escalon:.02,cae:.3,copa:.25,brillo:.4,pinta:tt({base:"#f1edd0",punta:"#ffffff"})}],estambres:{n:120,espiral:!0,radio:.13,largo:.11,abre:[2,30],col:"#fbf3c6",grueso:.005,antera:{largo:.02,grueso:.009,col:"#f0cf52"}},pistilo:{largo:.2,grueso:.018,col:"#dfe0a0",estigma:{n:9,talla:.012,largo:.05,col:"#c8d489"}}},calabaza:{pie:{largo:.4,grueso:.035},sepalos:{n:5,largo:.28,ancho:.16,beta:[.6,1.4],col:ii,abre:38,radio:.05},petalos:{n:5,largo:.62,ancho:.8,beta:[.55,.85],abre:34,radio:.05,cae:.7,copa:.55,onda:.07,pasos:10,cara:6,pinta:tt({base:"#e9a21a",punta:"#ffc52c",veta:.15,garganta:"#b9b53a"})},estambres:{n:3,largo:.2,abre:3,col:"#f2d27a",grueso:.026,antera:{largo:.13,grueso:.036,col:"#f0a71c"}}},jitomate:{pie:{largo:.5,grueso:.022},sepalos:{n:5,largo:.4,ancho:.18,beta:[.6,1.3],col:ii,abre:97,radio:.03,giro:36,cae:.2,sube:-.025},petalos:{n:5,largo:.48,ancho:.34,beta:[.6,1.2],abre:92,radio:.03,cae:.5,pinta:tt({base:"#f0c01c",punta:"#ffdd3c"})},estambres:{n:6,largo:.05,abre:2,radio:.028,col:"#f5cf30",grueso:.02,antera:{largo:.28,grueso:.026,col:"#f3b71c"},sube:.08,curva:0},pistilo:{largo:.3,grueso:.008,col:"#a7bf58",estigma:{talla:.014,col:"#7f9d3a"}}},papa:{pie:{largo:.5,grueso:.022},sepalos:{n:5,largo:.26,ancho:.2,beta:[.6,1.3],col:ii,abre:92,radio:.03,giro:36,sube:-.03},petalos:{n:5,largo:.44,ancho:1,beta:[.6,.7],abre:84,radio:.02,cae:.12,pliegue:.2,pinta:tt({base:"#cfc6ea",punta:"#a892d6",garganta:"#e9e6c2"})},estambres:{n:5,largo:.05,abre:3,radio:.03,col:"#e9b41c",grueso:.02,antera:{largo:.2,grueso:.034,col:"#f0a91a"},sube:.06,curva:0},pistilo:{largo:.27,grueso:.01,col:"#a7bf58",estigma:{talla:.016,col:"#6f9133"}}},fresa:{pie:{largo:.6,grueso:.018},sepalos:{n:10,largo:.3,ancho:.34,beta:[.6,1.1],col:ii,abre:86,radio:.05},petalos:{n:5,largo:.36,ancho:.98,beta:[.95,.4],abre:82,radio:.12,copa:.35,pinta:tt({base:"#f6f3dc",punta:"#ffffff"})},estambres:{n:22,largo:.09,abre:[30,60],radio:.11,col:"#f3e39a",antera:{largo:.035,grueso:.014,col:"#e9b22c"}},pistilo:{col:"#d9d35a",cono:{n:90,alto:.1,r:.09,talla:.012}}},ceiba:{pie:{largo:.35,grueso:.03,col:"#7d7a45"},sepalos:{n:5,largo:.2,ancho:.72,beta:[.5,.6],col:["#6f7a3c","#9aa35c"],abre:20,radio:.055,copa:.5},petalos:{n:5,largo:.54,ancho:.36,beta:[1.1,.7],abre:68,radio:.04,cae:.4,copa:.35,brillo:.15,pinta:tt({base:"#f3e2bd",punta:"#eab0b4",veta:.08})},estambres:{n:5,largo:.46,abre:[22,28],col:"#f3e9cf",grueso:.014,curva:.08,antera:{largo:.08,grueso:.022,col:"#d99f3a",cruza:!0}},pistilo:{ovario:{r:.04,alto:.07},largo:.44,grueso:.012,col:"#ead9a8",estigma:{talla:.022,col:"#e08a9a"}}},cacao:{pie:{largo:.55,grueso:.018,col:"#c98f7d"},sepalos:{n:5,giro:36,largo:.5,ancho:.3,beta:[.7,1.2],col:["#f3d9d2","#e9b7b4"],clase:se.petalo,trans:.8,abre:88,radio:.04,cae:.12},petalos:{n:5,largo:.3,ancho:.42,beta:[.9,.5],abre:44,radio:.06,cae:1,copa:1.1,pinta:tt({base:"#8d2f45",punta:"#f2d98a",garganta:"#b5405a"})},estambres:{n:5,giro:36,largo:.32,abre:7,radio:.05,col:"#8d1d3a",grueso:.014,antera:{largo:.03,grueso:.006,col:"#7d1c34"}},pistilo:{ovario:{r:.035,alto:.07,col:"#e9e0b8"},largo:.1,grueso:.01,estigma:{n:5,talla:.007,largo:.03,col:"#f4efd8"}}},palma:{petalos:[{n:3,largo:.15,ancho:.85,beta:[.6,.6],abre:46,radio:.06,brillo:.5,copa:.4,pinta:tt({base:"#cfc489",punta:"#e8dfae"})},{n:3,giro:60,largo:.5,ancho:.46,beta:[.7,.8],abre:58,radio:.05,brillo:.6,cae:-.1,copa:.35,pinta:tt({base:"#dccf8b",punta:"#f6efc9"})}],estambres:{n:6,largo:.2,abre:26,col:"#f3ecc9",grueso:.014,antera:{largo:.16,grueso:.022,col:"#e7c257"}},pistilo:{ovario:{r:.03,alto:.05},largo:.04,estigma:{n:3,talla:.008,largo:.03,col:"#cfd08a"}}},mangle:{pie:{largo:.5,grueso:.03,col:"#8a9a55"},sepalos:{n:4,largo:.46,ancho:.36,beta:[.6,1.2],col:["#d2c97e","#efe6a9"],abre:72,radio:.06,cae:.1,brillo:.6},petalos:{n:4,giro:45,largo:.34,ancho:.2,beta:[.7,1],abre:62,radio:.05,cae:.5,copa:.6,onda:.08,pinta:tt({base:"#f4efdb",punta:"#e9ddc0"})},estambres:{n:8,largo:.1,abre:26,radio:.05,col:"#f2ebc8",antera:{largo:.13,grueso:.02,col:"#e6c25a"}},pistilo:{ovario:{r:.055,alto:.08,col:"#b9bf6a"},largo:.12,estigma:{n:2,talla:.01,largo:.03,col:"#8f9a4a"}}},platano:{receptaculo:{r:.06,alto:.44,y:-.42,col:"#a9bf66",v:4},petalos:[{n:5,largo:.46,ancho:.32,beta:[.35,.5],abre:9,radio:.055,cae:.5,copa:.5,pinta:tt({base:"#f3ecc6",punta:"#f0a83a"})},{n:1,giro:180,largo:.32,ancho:.72,beta:[.6,.6],abre:24,radio:.09,copa:.5,trans:1,brillo:.6,pinta:tt({base:"#fbf7ea",punta:"#ffffff"})}],estambres:{n:5,largo:.4,abre:6,radio:.035,col:"#f5eed2",antera:{largo:.14,grueso:.014,col:"#c99a6a"}},pistilo:{largo:.46,grueso:.022,col:"#f6efcf",estigma:{talla:.045,col:"#e9c95a"}}},pina:{receptaculo:{r:.13,alto:.24,y:-.2,col:"#b5693f",v:4},sepalos:{n:3,largo:.24,ancho:.8,beta:[.6,.9],col:["#b84a3c","#e08a6a"],abre:24,radio:.09,copa:.5},petalos:{n:3,giro:60,largo:.64,ancho:.34,beta:[.6,.7],abre:20,radio:.045,cae:.6,copa:.7,pinta:tt({base:"#f3eef6",punta:"#6a3fa8"})},estambres:{n:6,largo:.4,abre:7,col:"#f0e9f2",antera:{largo:.07,grueso:.013,col:"#e9d08a"}},pistilo:{largo:.46,grueso:.012,col:"#efe8f3",estigma:{n:3,talla:.008,largo:.04,col:"#b9a2da"}}},maguey:{receptaculo:{r:.075,alto:.48,y:-.46,col:"#8fa35a",v:4},petalos:{n:6,largo:.34,ancho:.3,beta:[.5,.7],abre:16,radio:.055,copa:.6,cae:.1,pinta:tt({base:"#b9bf5a",punta:"#efcf4a"})},estambres:{n:6,largo:.78,abre:15,radio:.04,col:"#e9d77a",grueso:.013,curva:.06,antera:{largo:.2,grueso:.018,col:"#e6b02c",cruza:!0}},pistilo:{largo:.7,grueso:.016,col:"#cfd07a",estigma:{talla:.022,col:"#e3d99a"}}},arce:{pie:{largo:.9,grueso:.011,col:"#b9b56a"},sepalos:{n:5,largo:.3,ancho:.62,beta:[.6,.7],col:["#c9c45e","#e6df8a"],clase:se.petalo,trans:.8,abre:26,radio:.06,copa:.4},estambres:{n:8,largo:.42,abre:[10,26],col:"#e9e4a9",grueso:.009,antera:{largo:.07,grueso:.018,col:"#d9a92c"}},pistilo:{ovario:{r:.05,alto:.07,col:"#a3ae55"},largo:.16,grueso:.01,estigma:{n:2,talla:.008,largo:.1,col:"#d8d08a"}}},baobab:{pie:{largo:.6,grueso:.035,col:"#7f8a55"},sepalos:{n:5,largo:.46,ancho:.44,beta:[.6,.8],col:["#6f7f4a","#cdbf95"],abre:122,radio:.06,cae:.5,copa:.2},petalos:{n:5,giro:36,largo:.52,ancho:.88,beta:[.9,.5],abre:98,radio:.05,cae:.35,copa:.3,onda:.07,pinta:tt({base:"#efe8d0",punta:"#fffdf4"})},columna:{r:.05,boca:.075,alto:.26,col:"#f4eed6"},estambres:{n:170,espiral:!0,radio:.075,sube:.24,largo:.2,abre:[4,98],col:"#fbf6e2",grueso:.005,antera:{largo:.022,grueso:.009,col:"#e3b95a"}},pistilo:{largo:.66,grueso:.012,col:"#f0ead0",estigma:{n:7,talla:.009,largo:.05,col:"#e9dfb6"}}},chile:{pie:{largo:.5,grueso:.026},sepalos:{n:5,largo:.14,ancho:.7,beta:[.5,.8],col:ii,abre:98,radio:.045,giro:36,sube:-.035,cae:.7},petalos:{n:5,largo:.48,ancho:.46,beta:[.55,1],abre:84,radio:.03,cae:.25,pliegue:.12,pinta:tt({base:"#f6f5e2",punta:"#ffffff",garganta:"#dfe6b0"})},estambres:{n:5,largo:.1,abre:22,radio:.04,col:"#eee9dc",grueso:.012,antera:{largo:.13,grueso:.028,col:"#6f7fb0"}},pistilo:{ovario:{r:.05,alto:.09},largo:.16,grueso:.012,col:"#dfe3ae",estigma:{talla:.02,col:"#9cab4a"}}},aguacate:{pie:{largo:.35,grueso:.026,col:"#a3b06a"},petalos:{n:3,vueltas:2,largo:.46,ancho:.42,beta:[.7,.85],abre:72,radio:.05,cae:.12,copa:.3,pinta:tt({base:"#b9c46a",punta:"#e6e8a9"})},estambres:{n:9,largo:.24,abre:[14,44],radio:.05,col:"#e3e3a4",grueso:.012,antera:{largo:.075,grueso:.02,col:"#e0b03a"}},pistilo:{ovario:{r:.055,alto:.1,col:"#a9bd5e"},largo:.15,grueso:.012,estigma:{talla:.02,col:"#f1ecc2"}}},mango:{pie:{largo:.4,grueso:.022,col:"#c08a6a"},sepalos:{n:5,giro:36,largo:.24,ancho:.6,beta:[.6,.9],col:["#a9b05a","#d8d08a"],abre:78,radio:.05},petalos:{n:5,largo:.46,ancho:.42,beta:[.9,.8],abre:74,radio:.05,cae:.45,copa:.25,pinta:tt({base:"#e9b04a",punta:"#fbf0d8",veta:.3,garganta:"#d9793a"})},estambres:{n:1,giro:20,largo:.26,abre:22,col:"#f0d9d0",grueso:.014,antera:{largo:.07,grueso:.03,col:"#b03a5a"}},pistilo:{ovario:{r:.085,alto:.12,col:"#c9cf5e"},largo:.17,grueso:.012,estigma:{talla:.012,col:"#efe9b0"}}},lobelia:{pie:{largo:.3,grueso:.018,col:"#7a4a3a"},receptaculo:{r:.075,alto:.14,y:-.12,col:"#7f8f4a",v:1},sepalos:{n:5,largo:.3,ancho:.14,beta:[.5,1.3],col:["#6d7f3c","#a8604a"],abre:34,radio:.06},tubo:{largo:.44,radio:.05,boca:.085,curva:1.6,pinta:(n,e)=>qe(["#9d0f18","#cf1620","#e0202a"],e)},petalos:[[0,.44,.44,72],[46,.42,.42,74],[-46,.42,.42,74],[138,.4,.17,84],[222,.4,.17,84]].map(([n,e,t,i])=>({n:1,suelto:0,giro:n,largo:e,ancho:t,beta:[.8,.9],abre:i,radio:.07,sube:.4,cae:.35,copa:.2,pinta:tt({base:"#b80f1c",punta:"#ee2430",veta:.08})})),columna:{r:.022,boca:.024,alto:.84,col:"#c81420"},estambres:{n:5,largo:.05,abre:12,radio:.02,sube:.82,curva:-.2,col:"#8d939c",grueso:.014,antera:{largo:.09,grueso:.02,col:"#7d858f"}},pistilo:{largo:.93,grueso:.01,col:"#e0626a",estigma:{n:2,talla:.014,largo:.03,col:"#f0a9a4"}}},madrono:{pie:{largo:.4,grueso:.035,col:"#b5654a"},sepalos:{n:5,largo:.18,ancho:.7,beta:[.6,.8],col:["#b98a6a","#d9c2a0"],abre:60,radio:.08,sube:-.02},tubo:{largo:.72,radio:.31,boca:.13,curva:3,panza:.62,pasos:14,pinta:(n,e)=>qe(["#e3c3b0","#efe0d0","#f1e4d6","#e6b8ac"],e)},petalos:{n:5,largo:.17,ancho:.85,beta:[.8,.5],abre:84,radio:.12,sube:.71,cae:.7,pinta:tt({base:"#e6b8ac",punta:"#f1ddd2"})},estambres:{n:10,largo:.3,abre:14,radio:.09,col:"#f4ecd8",grueso:.018,antera:{largo:.09,grueso:.028,col:"#a8452c"}},pistilo:{ovario:{r:.09,alto:.16,col:"#9db35a"},largo:.42,grueso:.018,estigma:{talla:.03,col:"#c9c06a"}}},cafe:{pie:{largo:.2,grueso:.024},receptaculo:{r:.05,alto:.1,y:-.08,col:"#7d9a4a",v:4},sepalos:{n:5,largo:.06,ancho:.8,beta:[.6,.8],col:ii,abre:60,radio:.04},tubo:{largo:.36,radio:.032,boca:.055,curva:2,col:"#fbf9f0"},petalos:{n:5,largo:.46,ancho:.32,beta:[.8,.9],abre:80,radio:.045,sube:.35,cae:.35,copa:.25,tuerce:12,brillo:.4,pinta:tt({base:"#ece9da",punta:"#f6f4ec"})},estambres:{n:5,giro:36,largo:.1,abre:40,radio:.05,sube:.36,col:"#ffffff",grueso:.01,antera:{largo:.17,grueso:.013,col:"#e3cf9a"}},pistilo:{largo:.62,grueso:.012,col:"#f6f2dc",estigma:{n:2,talla:.01,largo:.07,col:"#f4efd2"}}},vainilla:{especial:"orquidea",angosta:.62,tinte:{base:"#b9cc78",punta:"#e3eab0",veta:.08},labelo:{base:"#e6cf4e",garganta:"#f0b92c",punta:"#f0eec0",veta:.12,orilla:"#f7f4d0"}},ocotillo:{pie:{largo:.2,grueso:.022,col:"#a84a32"},sepalos:{n:5,largo:.24,ancho:.8,beta:[.7,.6],col:["#a8382a","#d9705a"],abre:10,radio:.08,copa:.6},tubo:{largo:.72,radio:.09,boca:.13,curva:1.4,pinta:(n,e)=>qe(["#d9381a","#e8421c","#f05a24"],e)},petalos:{n:5,largo:.2,ancho:.8,beta:[.8,.6],abre:112,radio:.12,sube:.7,cae:.7,pinta:tt({base:"#e8421c",punta:"#f5713a"})},estambres:{n:14,largo:.9,abre:[4,12],radio:.06,sube:.2,curva:.03,col:"#e8563a",grueso:.009,antera:{largo:.08,grueso:.02,col:"#efc23c"}},pistilo:{largo:1,grueso:.009,col:"#e9a08a",estigma:{n:3,talla:.01,largo:.06,col:"#e9c9a0"}}},sabila:{pie:{largo:.2,grueso:.026,col:"#a9a95a"},petalos:{n:3,vueltas:2,largo:.82,ancho:.2,beta:[.5,.7],abre:[5,8],radio:.09,copa:.7,cae:.12,pinta:tt({base:"#f0b52c",punta:"#f6dc5c",veta:.14,orilla:"#dfe08a"})},estambres:{n:6,largo:.92,abre:4,radio:.035,curva:.02,col:"#f3e9a8",grueso:.012,antera:{largo:.08,grueso:.024,col:"#d9791f"}},pistilo:{ovario:{r:.05,alto:.2,col:"#a9b85a"},largo:.78,grueso:.012,col:"#f0e6a0",estigma:{talla:.018,col:"#f4e9a0"}}},cazahuate:{pie:{largo:.3,grueso:.024,col:"#9aa06a"},sepalos:{n:5,largo:.2,ancho:.7,beta:[.7,.6],col:["#7d8a4e","#b5b98a"],abre:16,radio:.05,copa:.5},tubo:{largo:.42,radio:.05,boca:.2,curva:2.4,pinta:(n,e)=>qe(["#c9c694","#dcd9bc","#e6e3d2"],e)},petalos:{n:5,largo:.36,ancho:1.28,beta:[.55,.42],abre:72,radio:.18,sube:.4,cae:.3,onda:.05,muesca:.06,pinta:tt({base:"#dfdcc8",punta:"#f1efe6",veta:.08})},estambres:{n:5,largo:.36,abre:12,radio:.03,col:"#f6f2e2",grueso:.011,antera:{largo:.08,grueso:.018,col:"#efe3b0"}},pistilo:{largo:.46,grueso:.011,col:"#f3efd8",estigma:{n:2,talla:.024,largo:.02,col:"#f0ead0"}}},plumeria:{pie:{largo:.35,grueso:.024,col:"#b5705a"},sepalos:{n:5,largo:.06,ancho:.8,beta:[.6,.8],col:["#a8604a","#c98a6a"],abre:40,radio:.04},tubo:{largo:.24,radio:.032,boca:.055,curva:1.4,pinta:(n,e)=>qe(["#e9a08a","#f3c9a0"],e)},petalos:{n:5,suelto:0,largo:.5,ancho:.62,beta:[.9,.62],abre:70,radio:.04,sube:.22,cae:.3,copa:.18,tuerce:24,brillo:.35,pasos:10,cara:6,pinta:tt({base:"#f7b91e",garganta:"#f0940f",punta:"#fdf6f2",orilla:"#f08fae"})}},camelia:{sepalos:{n:6,largo:.17,ancho:.95,beta:[.9,.5],col:["#6f8a3c","#a5ab6a"],abre:60,radio:.05,sube:-.04,copa:.5},petalos:{n:6,largo:.52,ancho:.98,beta:[.85,.42],abre:58,radio:.05,cae:.12,copa:.55,muesca:.1,onda:.04,pasos:10,cara:7,brillo:.4,pinta:tt({base:"#a80f24",punta:"#dc2440",veta:.08})},columna:{r:.09,boca:.105,alto:.2,col:"#f6ead0"},estambres:{n:90,espiral:!0,radio:.1,sube:.19,largo:.1,abre:[0,26],curva:0,col:"#f9f0d6",grueso:.007,antera:{largo:.035,grueso:.014,col:"#f0b41c"}},pistilo:{ovario:{r:.05,alto:.1},largo:.22,grueso:.014,estigma:{n:3,talla:.01,largo:.05,col:"#e3e0a0"}}},mirasol:jo({n:8,largo:.42,ancho:.72,beta:[.8,.32],abre:84,radio:.08,cae:.12,muesca:.1,pliegue:.16,onda:.04,pasos:9,cara:6,pinta:tt({base:"#c2328a",punta:"#ee86c4",veta:.2,garganta:"#96206a"})},{n:90,radio:.1,alto:.05,col:["#b5760e","#eab020","#f8cf3c"],talla:.018},{pie:{largo:1.3,grueso:.014,col:"#7d9a4a"},receptaculo:{r:.09,alto:.07,y:-.06,panza:.2,v:1}}),mirasolBlanco:jo({n:8,largo:.42,ancho:.72,beta:[.8,.32],abre:84,radio:.08,cae:.12,muesca:.1,pliegue:.16,onda:.04,pasos:9,cara:6,pinta:tt({base:"#f3e3ee",punta:"#ffffff",veta:.08})},{n:90,radio:.1,alto:.05,col:["#b5760e","#eab020","#f8cf3c"],talla:.018}),tigridia:{pie:{largo:.5,grueso:.026,col:"#7f9a4a"},petalos:[{n:3,suelto:0,largo:.54,ancho:.86,beta:[.5,.55],abre:74,radio:.03,cae:.55,copa:.45,pasos:12,cara:8,pinta:tt({base:"#f0a83e",garganta:"#f3e6a8",punta:"#de1c16",pecas:"#9c0f1a"})},{n:3,suelto:0,giro:60,largo:.27,ancho:.8,beta:[.6,.7],abre:60,radio:.03,cae:.7,copa:.5,pasos:8,cara:6,pinta:tt({base:"#f6e6a4",punta:"#f0b93a",pecas:"#9d1220"})}],columna:{r:.02,boca:.022,alto:.4,col:"#e8705a"},estambres:{n:3,largo:.05,abre:24,radio:.02,sube:.38,col:"#e8705a",grueso:.014,antera:{largo:.16,grueso:.018,col:"#f0c22c"}},pistilo:{largo:.44,grueso:.01,col:"#e9a08a",estigma:{n:6,talla:.008,largo:.07,col:"#e8563a"}}},tejocote:{pie:{largo:.45,grueso:.02},sepalos:{n:5,giro:36,largo:.2,ancho:.42,beta:[.6,1.1],col:ii,abre:80,radio:.06},petalos:{n:5,largo:.42,ancho:1,beta:[.95,.42],abre:76,radio:.06,cae:-.08,copa:.5,onda:.05,pinta:tt({base:"#f6f2e2",punta:"#ffffff"})},estambres:{n:18,largo:.26,abre:[22,52],radio:.06,col:"#fbf7e6",grueso:.009,antera:{largo:.045,grueso:.018,col:"#d97a8a"}},pistilo:{ovario:{r:.08,alto:.07},largo:.14,grueso:.014,estigma:{n:4,talla:.012,largo:.04,col:"#cbd488"}}},sauce:{especial:"amento",largo:.86,n:120,radio:.05,bractea:["#6d6a4a","#d9dcc0"],pelo:!0,filamento:.13,anteras:2,antera:"#f0c52e",hembra:2,sube:!0},encino:{especial:"amento",largo:1.05,n:34,radio:.02,bractea:["#8f8a4a","#c9c06a"],filamento:.05,anteras:6,antera:"#e3c04a",hembra:3},abedul:{especial:"amento",largo:.95,n:130,radio:.05,bractea:["#8a6a3a","#c9a85a"],filamento:.05,anteras:3,antera:"#edc93e",hembra:2},liquidambar:{especial:"amento",sube:!0,largo:.62,n:90,radio:.075,bractea:["#8a9a4a","#c9c86a"],filamento:.035,anteras:2,antera:"#d9b23a",hembra:14},amaranto:{especial:"amento",sube:!0,largo:.95,n:170,radio:.1,bractea:["#8d1248","#d62f74"],filamento:.03,anteras:1,antera:"#ecc84a",hembra:3},tule:{especial:"tule"},lavanda:{especial:"labiada"},maiz:{especial:"espiguilla"},zanahoria:{especial:"umbela",rayos:24,flores:19}},zm={amento(n,e,t,i){let a=i.sube?1:-1,o=i.sube?-.4:.5,r=-.2,s=u=>[r+.05*I(u*3),o+a*i.largo*u,.04*I(u*2.2)];n.verticilo=0,n.tubo([-.14,0,.3,.65,1].map(u=>[...s(u),G(.016,.006,Ue(0,u))]),6,{col:"#8a8a4e",dat:[se.tallo,.2,.3,.5]});for(let u=0;u<i.n;u++){let d=(u+.5)/i.n,f=u*Ke,m=s(d),h=I(xe*G(.12,.94,d)),v=i.radio*(.7+.3*h),p=[B(f),a*.35,I(f)],g=[m[0]+p[0]*v*.4,m[1],m[2]+p[2]*v*.4];n.verticilo=1;for(let x=0;x<(i.n<60?5:1);x++){let _=f+(i.n<60?x/5*_e:0),y=i.n<60?[p[0]+B(_)*.7,p[1]+.4,p[2]+I(_)*.7]:p;n.con(Re(g,y,0,1),()=>Tt(n,{largo:i.n<60?.045:.062+i.radio*.3,ancho:.8,beta:[.6,.7],cae:.2,copa:.5,pasos:4,cara:2,clase:se.seco,trans:.3,col:i.bractea},e))}if(i.pelo)for(let x=0;x<3;x++){let _=[(e()-.5)*.5,(e()-.5)*.5,(e()-.5)*.5];n.tubo([[...g,.0016],[g[0]+(p[0]+_[0])*.1,g[1]+(p[1]+_[1])*.1,g[2]+(p[2]+_[2])*.1,7e-4]],3,{col:"#f4f3e6",dat:[se.petalo,.9,.2,e()]})}n.verticilo=3;for(let x=0;x<i.anteras;x++){let _=((x+.5)/i.anteras-.5)*(i.anteras>3?_e:.9),y=[p[0]*B(_*.6)-p[2]*I(_),p[1]+I(_*1.7)*.4,p[2]*B(_*.6)+p[0]*I(_)],M=i.filamento*G(.25,1,t)*G(.8,1.1,e()),S=[g[0]+y[0]*(M+v*.6),g[1]+y[1]*M,g[2]+y[2]*(M+v*.6)];n.tubo([[...g,.0028],[...S,.002]],3,{col:"#f1ecc0",dat:[se.petalo,.5,.2,.5]}),n.con(Re(S,y,0,[.011,.015,.011]),()=>n.esfera(1,5,{col:i.antera,dat:[se.polen,.1,.2,e()]}))}}let l=.32,c=-.12;n.verticilo=0,n.tubo([[l,c-.34,0,.018],[l,c-.08,0,.022]],7,{col:"#8a9a55",dat:[se.tallo,.2,.4,.5]}),n.verticilo=1;for(let u=0;u<9;u++){let d=u*Ke;n.con(Re([l+B(d)*.03,c-.1+u*.006,I(d)*.03],[B(d)*.6,1,I(d)*.6],0,1),()=>Tt(n,{largo:.15,ancho:.7,beta:[.6,.8],cae:-.2,copa:.5,pasos:6,cara:3,col:["#7d8a44","#b9b872"]},e))}n.verticilo=4,n.con(Re([l,c-.08,0]),()=>n.torno(14,8,u=>[.062*me(I(xe*G(.06,.96,u)),.8),u*.2],{col:"#9db35a",dat:[se.piel,.3,.45,.5]}));for(let u=0;u<i.hembra;u++){let d=u/i.hembra*_e+.4;n.tubo([[l,c+.1,0,.012],[l+B(d)*.04,c+.17,I(d)*.04,.012],[l+B(d)*.1,c+.2,I(d)*.1,.007]],6,{col:"#b8455a",dat:[se.polen,.2,.4,.5]})}},tule(n,e,t){let i=a=>[.02*I(a*3),a,0];n.verticilo=0,n.tubo([-.9,-.5,0,.5,.98].map(a=>[...i(a),G(.026,.01,(a+.9)/1.9)]),8,{col:"#8a9a52",dat:[se.tallo,.2,.4,.5]});for(let[a,o,r,s,l,c]of[[4,-.55,.12,.085,420,["#6f4a22","#9a6a34","#b98a4c"]],[3,.26,.92,.05,260,["#c98f1c","#ecbc34","#f6d862"]]]){n.verticilo=a,n.torno(14,8,u=>[s*.8*me(I(xe*G(.03,.97,u)),.25),G(o,r,u)],{col:c[0],dat:[se.polen,.1,.2,.5]});for(let u=0;u<l;u++){let d=(u+.5)/l,f=u*Ke,m=i(G(o,r,d)),h=s*me(I(xe*G(.03,.97,d)),.25),v=a===3?.05*t:.016;n.tubo([[m[0]+B(f)*h*.7,m[1],I(f)*h*.7,.004],[m[0]+B(f)*(h+v*.7),m[1]+.006,I(f)*(h+v*.7),a===3?.007:.005],[m[0]+B(f)*(h+v),m[1]+.01,I(f)*(h+v),.002]],3,{col:qe(c,e()),dat:[se.polen,.15,.2,e()]})}}},labiada(n,e,t){n.verticilo=0,n.tubo([[0,-.62,0,.02],[0,-.42,0,.026]],7,{col:"#8d9a72",dat:[se.tallo,.2,.3,.5]}),n.verticilo=1,n.torno(26,9,(a,o)=>[G(.045,.115,me(I(xe*G(.1,.8,a)),.8))*(1+.07*B(o*13)),-.44+a*.46+.02*me(a,6)*B(o*5)],{col:(a,o)=>qe(["#8d9a86","#7d6f9c","#6a4f96"],o),dat:[se.hoja,.3,.2,.5]}),n.verticilo=2,n.torno(18,8,a=>[G(.05,.11,me(a,2))*G(.8,1,t),-.1+a*.36],{col:["#8a74c4","#a592dc"][0],dat:[se.petalo,.8,.25,.5]});let i=tt({base:"#8468c2",punta:"#b7a4ea",garganta:"#6a4aa8"});for(let[a,o,r]of[[62,.27,.8],[118,.27,.8],[206,.2,.8],[270,.22,.86],[334,.2,.8]])n.con(id(a*ct,G(6,a<180?52:76,t)*ct,.09,.25,1),()=>Tt(n,{largo:o,ancho:r,beta:[.7,.45],cae:.3,copa:.2,onda:.05,pasos:9,cara:6,clase:se.petalo,trans:.8,varia:.02,pinta:i},e));n.verticilo=3;for(let[a,o]of[[230,.17],[310,.17],[215,.12],[325,.12]]){let r=a*ct;n.tubo([[B(r)*.05,.02,I(r)*.05,.006],[B(r)*.05,o,I(r)*.05,.005],[B(r)*.02,o+.09,I(r)*.03,.005]],5,{col:"#e9e2f4",dat:[se.petalo,.5,.2,.5]}),n.con(Re([B(r)*.02,o+.1,I(r)*.03]),()=>n.esfera(.018,7,{col:"#e6b84a",dat:[se.polen,.1,.2,e()]}))}n.verticilo=4;for(let a=0;a<4;a++){let o=a/4*_e+.78;n.con(Re([B(o)*.026,-.36,I(o)*.026],[0,1,0],0,[.022,.036,.022]),()=>n.esfera(1,8,{col:"#7f9a4a",dat:[se.piel,.2,.4,.5]}))}n.tubo([[0,-.36,0,.007],[0,.05,0,.006],[0,.2,-.01,.008]],6,{col:"#d9cfe9",dat:[se.piel,.3,.4,.5]})},espiguilla(n,e,t){n.verticilo=0,n.tubo([[-.26-.02,-.62,0,.018],[-.26,-.18,0,.02]],6,{col:"#9aa860",dat:[se.tallo,.2,.3,.5]}),n.verticilo=1;for(let o of[-1,1])for(let[r,s,l,c]of[[.62,.36,24,0],[.5,.34,12,.04]])n.con(Re([-.26+o*(.02+c),-.18,0],[o*I(G(4,l,t)*ct),B(l*ct),0],o*xe*.5,1),()=>Tt(n,{largo:r,ancho:s,beta:[.6,.9],cae:.06,copa:.8,pasos:14,cara:6,clase:se.paralela,trans:.6,varia:.02,col:c?["#d6d59a","#efe9c0"]:["#8a9a52","#a8705a"]},e));n.verticilo=3;for(let o=0;o<6;o++){let r=o/6*_e+.3,s=G(.1,.44,t)*G(.85,1.1,e()),l=[-.26+B(r)*.26*t,.24-s*.55,I(r)*.2*t+.05];n.tubo([[-.26,.05,0,.004],[-.26+B(r)*.09,.27+.04*t,I(r)*.08,.004],[...l,.003]],4,{col:"#f3efd8",dat:[se.petalo,.5,.2,.5]}),n.tubo([[l[0],l[1],l[2],.008],[l[0],l[1]-.05,l[2],.024],[l[0],l[1]-.2,l[2],.024],[l[0],l[1]-.24,l[2],.007]],7,{col:["#e6c04a","#c98a5a"][o%2],dat:[se.polen,.1,.25,e()]})}let a=.34;n.verticilo=1;for(let o=0;o<5;o++){let r=o/5*_e;n.con(Re([a+B(r)*.05,-.42,I(r)*.05],[B(r)*.7,1,I(r)*.7],0,1),()=>Tt(n,{largo:.2,ancho:.8,beta:[.6,.6],cae:-.1,copa:.6,pasos:6,cara:3,clase:se.paralela,trans:.8,col:["#e6e3b4","#f6f2d4"]},e))}n.verticilo=4,n.con(Re([a,-.3,0],[0,1,0],0,[.13,.16,.12]),()=>n.esfera(1,18,{col:(o,r)=>qe(["#d7dc8a","#f3eeb4","#f7f2cc"],r),dat:[se.piel,.4,.6,.5]})),n.tubo([0,.12,.3,.5,.7,.88,1].map(o=>[a+.1*I(o*4.4),-.18+.86*o-.16*o*o*o,.1*I(o*3),G(.012,.005,o)]),6,{col:(o,r)=>qe(["#e3e6a0","#e9c9a0","#b3543a"],r),dat:[se.petalo,.7,.4,.5]});for(let o=0;o<46;o++){let r=G(.35,1,o/46),s=o*Ke,l=[a+.1*I(r*4.4),-.18+.86*r-.16*r*r*r,.1*I(r*3)];n.tubo([[...l,.0018],[l[0]+B(s)*.035,l[1]+.012,l[2]+I(s)*.035,7e-4]],3,{col:"#d99a72",dat:[se.petalo,.8,.3,e()]})}},umbela(n,e,t,i){n.verticilo=0,n.tubo([[0,-.72,0,.026],[0,-.3,0,.022],[0,-.05,0,.026]],8,{col:"#7f9a4e",dat:[se.tallo,.2,.3,.5]}),n.verticilo=1;for(let a=0;a<9;a++){let o=a/9*_e;for(let r of[-.5,0,.5])n.con(Re([0,-.05,0],[B(o+r*.5)*1.2,.1,I(o+r*.5)*1.2],0,1),()=>Tt(n,{largo:r?.2:.3,ancho:.06,beta:[.5,1],cae:.5,pasos:6,cara:2,col:ii},e))}for(let a=0;a<i.rayos;a++){let o=(a+.5)/i.rayos,r=a*Ke,s=G(.16,.62,t)*me(o,.55),l=G(.4,.5,o),c=[B(r)*s,.9-s*.45,I(r)*s],u=c.map((d,f)=>d*l/Math.hypot(...c)*1.12+(f===1?-.05:0));n.verticilo=0,n.tubo([[0,-.05,0,.007],[u[0]*.55,u[1]*.45,u[2]*.55,.0055],[...u,.006]],4,{col:"#8fa85a",dat:[se.tallo,.3,.3,.5]});for(let d=0;d<i.flores;d++){let f=Math.sqrt((d+.5)/i.flores),m=d*Ke,h=[u[0]+B(m)*f*.085*G(.6,1,t),u[1]+.055-f*f*.02,u[2]+I(m)*f*.085*G(.6,1,t)];n.verticilo=0,n.tubo([[...u,.0022],[h[0],h[1]-.004,h[2],.0022]],3,{col:"#a9bb72",dat:[se.tallo,.3,.2,.5]}),n.verticilo=2;let v=a===0&&d===0;for(let p=0;p<5;p++){let g=p/5*_e+m;n.con(Re(h,[B(g)+c[0]*.5,.35,I(g)+c[2]*.5],0,1),()=>Tt(n,{largo:.024*G(.5,1,t),ancho:.95,beta:[.9,.4],cae:.2,pasos:3,cara:2,clase:se.petalo,trans:.8,varia:.2,col:v?["#5a1030","#7d1c48"]:["#f3f1df","#ffffff"]},e))}n.verticilo=3,n.con(Re([h[0],h[1]+.01,h[2]]),()=>n.esfera(.006,4,{col:"#e3dc9a",dat:[se.polen,.1,.2,e()]}))}}},alcatraz(n,e,t){n.verticilo=0,n.tubo([[0,-1.2,0,.045],[0,-.5,0,.044],[0,-.05,0,.05]],9,{col:"#7f9f52",dat:[se.tallo,.3,.5,.5]}),n.verticilo=2,n.parche(40,16,(i,a)=>{let o=(i-.5)*_e*1.12,r=me(B((i-.5)*xe),2),s=G(.045,G(.16,.44,t)*(.72+.35*r),me(a,1.35))*(1-.1*Math.abs(i-.5)),l=-.05+a*(.62+.34*r)-me(a,5)*(.3-.06*r)*t,c=me(a,7)*me(r,12)*.2;return[I(o)*s,l+c*.35,-B(o)*(s+c)].map((u,d)=>d===2?-u:u)},{dat:[se.petalo,.7,.45,.4],col:(i,a)=>qe(["#a9c07a","#eef0dc","#fffdf6","#fffefa"],me(a,.7))}),n.verticilo=3,n.torno(12,16,i=>[.042*me(I(xe*G(.1,.97,i)),.4),.02+i*.58],{col:"#f0b51c",dat:[se.polen,.1,.25,.5]})},paraiso(n,e,t){n.verticilo=0,n.tubo([[0,-1.3,0,.04],[0,-.3,0,.036],[.02,-.02,0,.034]],8,{col:"#76954c",dat:[se.tallo,.2,.4,.5]}),n.verticilo=1,n.parche(10,16,(i,a)=>{let o=(i-.5)*xe*1.35,r=.07*me(I(xe*G(.12,1,a)),.55);return[a*.95-.06,-.01+I(a*1.9)*.1-r*B(o)*.9,I(o)*r]},{dat:[se.paralela,.3,.55,.4],col:(i,a)=>qe(["#6f8f4b","#7f9150","#a5524b","#8d3f55"],Ie(a*.8+Math.abs(i-.5)*.7))});for(let i=0;i<4;i++){let a=.08+i*.09,o=G(8,58,i/3)*t;for(let r of[-1,0,1])n.verticilo=2,n.con(Re([a,.07,0],[I((o+(r?0:16))*ct)*-.7+.25,B(o*ct),r*.26],0,1),()=>Tt(n,{largo:.62,ancho:.17,beta:[.7,1.1],cae:.12,copa:.5,clase:se.petalo,trans:.8,varia:.1,pinta:tt({base:"#f06a10",punta:"#ffab1c"})},e));n.verticilo=3,n.con(Re([a+.02,.08,0],[I((o+34)*ct)+.15,B((o+34)*ct),0],xe/2,1),()=>Tt(n,{largo:.44,ancho:.24,beta:[.45,1.6],cae:.05,clase:se.petalo,brillo:.5,trans:.3,pinta:tt({base:"#2b2f9c",punta:"#4a63e0"})},e))}},papilionada(n,e,t,i){let a=i.bandera,o=i.corta??1,r=c=>G(14,c,t)*ct;n.verticilo=0,n.tubo([[0,-.62,-.2,.016],[0,-.3,-.1,.017],[0,-.05,-.04,.026]],7,{col:"#7d9350",dat:[se.tallo,.2,.4,.5]}),n.verticilo=1,n.con(Re([0,-.04,-.06],[0,.35,1]),()=>n.torno(20,7,(c,u)=>[.025+.085*me(c,.55),c*(.17+.05*me(.5+.5*B(u*5),2))],{col:i.caliz,dat:[se.hoja,.3,.35,.5]}));let s=(c,u,d,f,m={})=>n.con(Re([0,0,.05],c,m.g||0),()=>Tt(n,{largo:u,ancho:d,beta:[.8,.6],cae:.18,copa:.3,clase:se.petalo,trans:.8,varia:.03,pasos:12,cara:8,pinta:tt(f),...m},e));n.verticilo=2,s([0,B(r(30))*.6+I(r(a.abre))*.7,B(r(a.abre))],a.largo,a.ancho,a,{muesca:.1,copa:a.copa??.25,cae:-.3});for(let c of[-1,1])s([c*G(.1,.5,t),.02,1],i.alas.largo,i.alas.ancho,i.alas,{g:c*1.1,beta:[1.1,.5],cae:.1});n.tubo([[0,-.03,.07,.02],[0,-.075,.17*o+.03,.05*o+.012],[0,-.05,.29*o+.03,.055*o+.01],[0,.03,.37*o+.03,.032*o+.006],[0,.1*o,.39*o+.03,.006]],12,{col:i.quilla,dat:[se.petalo,.8,.3,.5]}),n.verticilo=3;for(let c=0;c<10;c++){let u=c/10*_e,d=c?.014:.03,f=B(u)*d,m=c?I(u)*d:.032,h=i.corta?.62:.33;n.tubo([[f,m-.03,.06,.006],[f,m-.04,h*.55,.005],[f*1.4,m+.02+e()*.03,h,.004]],5,{col:"#f4eed2",dat:[se.petalo,.5,.2,.5]}),n.tubo([[f*1.4,m+.02,h-.01,.004],[f*1.4,m+.04,h+.02,.011],[f*1.4,m+.05,h+.045,.003]],5,{col:"#e0a92e",dat:[se.polen,.1,.2,e()]})}n.verticilo=4;let l=i.corta?.7:.36;n.tubo([[0,-.03,.06,.008],[0,-.035,l*.3,.017],[0,-.03,l*.62,.013],[0,0,l*.85,.006],[0,.07,l,.005]],7,{col:"#8fae55",dat:[se.piel,.3,.4,.5]}),n.con(Re([0,.075,l]),()=>n.esfera(.012,8,{col:"#e8dd9a",dat:[se.polen,.1,.5,.5]}))},orquidea(n,e,t,i){let a=c=>G(10,c,t)*ct,o=i.angosta??1,r=tt(i.tinte||{base:"#e9c2ea",punta:"#c986d6",veta:.16});n.verticilo=0,n.tubo([[0,-.1,-.5,.014],[0,-.04,-.2,.016],[0,0,0,.026]],7,{col:"#8a9a5a",dat:[se.tallo,.2,.4,.5]});let s=(c,u,d,f={})=>n.con(Re([0,0,0],[I(c*ct)*I(a(86)),B(c*ct)*I(a(86)),B(a(86))],0,1).multiply(Re([0,0,0],[0,1,0],f.g||0)),()=>Tt(n,{largo:u,ancho:d*o,beta:[.95,.85],cae:.12,copa:.2,clase:se.petalo,trans:.8,varia:.03,pinta:r,pasos:9,cara:6,...f},e));n.verticilo=1,s(0,.5,.36),s(126,.48,.38),s(-126,.48,.38),n.verticilo=2,s(68,.5,.78,{beta:[.9,.55],onda:.06}),s(-68,.5,.78,{beta:[.9,.55],onda:.06});let l=tt(i.labelo||{base:"#f2b434",garganta:"#f6d25c",punta:"#8d1c78",veta:.25,orilla:"#b13a96"});n.con(Re([0,-.02,.05],[0,-.75,.62],0,1),()=>Tt(n,{largo:.4,ancho:.95,beta:[.9,.5],cae:.6,copa:.9,onda:.12,muesca:.12,clase:se.petalo,trans:.7,varia:.02,pinta:l,pasos:10,cara:8},e)),n.verticilo=4,n.tubo([[0,0,.01,.03],[0,.03,.09,.036],[0,.02,.15,.03],[0,0,.17,.01]],9,{col:"#f7eef4",dat:[se.petalo,.5,.4,.5]})}};function V0(n,e,t,i={}){let a=typeof e=="string"?Fm[e]:e;if(a.especial)return zm[a.especial](n,t,i.abre??1,a),n.verticilo=0,n;if(Um(n,a,t,i),a.corona){let o=a.corona;n.verticilo=2;for(let r=0;r<o.vueltas;r++)for(let s=0;s<o.n/(i.fino<.6?2:1);s++){let l=s/(o.n/(i.fino<.6?2:1))*_e+r*.03,c=o.largo*(r?.62:1)*G(.92,1.05,t())*G(.4,1,i.abre??1),u=t()*.05,d=[0,.3,.55,.8,1].map(f=>[B(l+u*f)*(.06+c*f),.015+r*.02+I(f*xe*.8)*.045,I(l+u*f)*(.06+c*f),G(.0062,.003,f)]);n.tubo(d,4,{col:(f,m)=>qe(o.col,m),dat:[se.petalo,.4,.2,.5]})}n.verticilo=0}if(a.florecitas){let o=a.florecitas;n.verticilo=3;for(let r=0;r<o.n;r++){let s=r/o.n*_e+.3;n.con(Re([B(s)*.05,.02,I(s)*.05],[B(s)*.2,1,I(s)*.2]),()=>{n.torno(8,6,l=>[l<.9?G(o.radio,o.radio*1.5,l):o.boca,l*o.largo],{col:(l,c)=>qe(o.col,me(c,2)),dat:[se.petalo,.5,.2,.5]})})}n.verticilo=0}return n}var G0=(n,e=.94,t={})=>(i,a)=>i.con(Re([0,0,0],[0,1,0],0,e),()=>V0(i,n,a,{sinPie:!0,fino:.8,...t}));var{araucaria:J_,helecho:$_,helechito:od,cola:Om}=ho;var K_=(n=15,e=9)=>({tipo:"fronda",largo:1,pinnas:n,folio:{n:e},abre:70,silueta:t=>me(Ie(1-t),.8)*Ot(-.05,.12,t)});var Da={araucaria:{...J_},braquifilum:{alto:17,semilla:57,tronco:{radio:.34,conicidad:.7,curva:.04,raiz:{sube:.8,fuera:.4,lobulos:6}},corteza:{tipo:"fibrosa",col:["#37271d","#85644c","#9c8068"],celdas:7,talla:1.1},eje:{ramas:92,base:.14,junta:.95,angulo:[66,22],largo:n=>.2*me(I(xe*G(.24,.98,n)),.8),cae:.05,alza:.9,ramillas:9,ancho:.5,abre:40,desnuda:.18,fofo:1},hoja:{tipo:"agujas",filas:!0,largo:.12,ancho:.13,n:16,abre:22,grueso:.085,col:["#2f5538","#6f9150"],peciolo:0},ramita:{hojas:90,talla:.17,laterales:9,sub:3,madera:"#59693a",angulo:32,grueso:.016},follaje:{carta:1.15,cada:.46,max:2e3,sombra:.34}},ginkgo:{alto:17,semilla:59,tronco:{radio:.36,punta:.014,curva:.04,raiz:{sube:.8,fuera:.42,lobulos:6}},corteza:{tipo:"fisurada",col:["#40382e","#928672","#aca18d"],celdas:9,talla:1.1,liquen:.4},copa:{perfil:"huevo",radio:5,base:.2,lobulos:16,puntos:1150,finura:40,sube:.28},hoja:{tipo:"palmeada",largo:.085,col:["#3a6726","#769c40"],trans:.85,brillo:.35,peciolo:.75,cae:.3,polar:uo.ginkgo},ramita:{hojas:130,talla:.113,laterales:8,sub:2,madera:"#857863"},follaje:{carta:.95,cada:.34,madera:.08,max:2900,revuelto:1.1},caduca:!0,otono:["#f0c630","#e3ab1e"]},williamsonia:{alto:2.6,semilla:61,rigidez:.02,tronco:{alto:1,radio:.13,punta:.8,curva:.08,raiz:{sube:.8,fuera:.35,lobulos:1}},corteza:{tipo:"bases",col:["#2e261c","#7a684e","#93805f"],celdas:4,razon:.8,talla:.42},roseta:{hojas:13,angulo:[16,92],largo:1.05,ancho:.24,arco:.7,pliegue:.2,corona:.12,vence:.3,angosta:.42,secas:.08,pasos:[6,4,2],brazos:{n:3,veces:1,largo:.55,abre:46,acorta:.8,talla:.95}},hoja:{tipo:"pinnada",largo:1,foliolos:34,folio:{largo:.12,ancho:.24,beta:[.45,.5],cara:2,pasos:3,cae:.1,pliegue:.05},abre:72,silueta:n=>me(I(xe*me(n*.94+.05,.75)),.5),clase:se.paralela,col:["#355c2e","#7a9c48"],nervio:"#8d8450",trans:.55,brillo:.55},flores:{siempre:.9,n:4,talla:.34,copa:.5,sube:.12,radio:.2,dibuja:G0("williamsonia")}},cicadeoidea:{alto:1.7,semilla:62,rigidez:.015,tronco:{alto:.66,radio:.36,punta:.82,curva:.02,panza:.24,raiz:{sube:.4,fuera:.12,lobulos:1}},corteza:{tipo:"bases",col:["#2b241b","#6f5d47","#8a765c"],celdas:7,razon:.8,talla:.8},roseta:{hojas:30,angulo:[8,98],largo:1.2,ancho:.24,arco:.7,pliegue:.3,corona:.2,vence:.3,angosta:.42,secas:.1,pasos:[6,4,2]},hoja:{tipo:"pinnada",largo:1,foliolos:40,folio:{largo:.125,ancho:.13,beta:[.4,.55],cara:2,pasos:3,pliegue:.1},abre:68,silueta:n=>me(I(xe*me(n*.94+.05,.72)),.5),clase:se.paralela,col:["#38592f","#7f9b4d"],nervio:"#968d54",trans:.5,brillo:.6}},arborescente:{...$_,alto:6.4,semilla:63},nilsonia:{alto:1.1,semilla:65,rigidez:.03,roseta:{hojas:13,angulo:[14,78],largo:1.05,ancho:.22,arco:.6,pliegue:.22,vence:.3,angosta:.4,pasos:[6,3,2]},hoja:{tipo:"propia",largo:1,col:["#3b6a2b","#8db24c"],nervio:"#97964f",trans:.7,brillo:.5,dibuja(n,e,t){co(n,.98,.012,e.nervio);let i=.08;for(;i<.96;){let a=G(.03,.1,t());for(let o of[-1,1]){let r=.105*me(I(xe*Ie(.1+i*.86)),.55),s=qe(e.col,t());n.parche(3,2,(l,c)=>[o*l*r*(1-.1*c),i+c*a*.94+l*.03,.012*l],{dat:[se.paralela,.7,.5,t()],col:s,uv:(l,c)=>[c,l],voltea:o<0})}i+=a}}}},equisetites:{...Om,alto:1.7,semilla:67,mata:{...Om.mata,alto:1.7,ancho:.22,n:12,radio:.7}},coniopteris:{...od,alto:.95,semilla:69,roseta:{hojas:12,angulo:[20,80],largo:1.05,ancho:.62,arco:.8,pliegue:.1,vence:.3,angosta:.72,pasos:[5,3,2]},hoja:{...K_(13,9),ancho:.62,col:["#3d6b2b","#94b84f"],nervio:"#77703a"}},cladophlebis:{...od,semilla:71,hoja:{...od.hoja,col:["#365f2a","#7ea245"]}},nenufar:{alto:.25,semilla:87,rigidez:0,flores:{siempre:1,flota:2.2,n:16,talla:.7,copa:.06,sube:.015,dibuja(n,e){let t=(i,a,o,r)=>n.con(Re([i,0,a],[B(r),0,I(r)],0,o),()=>Hr(n,{largo:1,polar:{abre:168,pasos:40,nervios:["abanico",.35],radio:s=>1-.02*B(s*8)},cae:0,col:["#3b6a2c","#7da548"],brillo:.8,trans:.4,onda:.02},e));t(-.13,-.1,.32,1),t(.22,.2,.22,3.4),t(.26,-.24,.17,5),n.con(Re([-.2,.03,.27],[0,1,0],0,.34),()=>G0("nenufar",1)(n,e))}},hoja:{}},roca:{alto:1.2,semilla:91,rigidez:0,roca:{talla:1,chata:.66},corteza:{tipo:"lisa",col:["#38342d","#6c665a","#8a8272"],celdas:7,talla:.7,liquen:.85}},arenisca:{alto:1.2,semilla:93,rigidez:0,roca:{talla:1,chata:.55},corteza:{tipo:"lisa",col:["#553a2a","#8f664a","#ac8362"],celdas:6,talla:.7,liquen:.2}},leno:{alto:1.4,semilla:95,rigidez:0,tronco:{radio:.45},leno:{largo:9,radio:.44,ramas:5},corteza:{tipo:"fibrosa",col:["#3a2f25","#857461","#9c8d77"],celdas:6,talla:1,liquen:.45}}};for(let n in La)Da[n]&&(Da[n].lejos=La[n]);function Q_(n=128){let e=Bt(77),t=Array.from({length:26},()=>[We((e()-.5)*14),We((e()-.5)*14),e()*_e,.3+e()]).filter(o=>o[0]||o[1]),i=new Uint8Array(n*n*4);for(let o=0;o<n;o++)for(let r=0;r<n;r++){let s=0,l=0;for(let[c,u,d,f]of t){let m=B((c*r+u*o)/n*_e+d)*f/Math.hypot(c,u);s+=m*c,l+=m*u}i.set([128+s*13,128+l*13,0,255],(o*n+r)*4)}let a=new An(i,n,n,Dn,pn);return a.wrapS=a.wrapT=hn,a.minFilter=qt,a.magFilter=jt,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var Bm;function H0(n,e,{fondo:t="#2c3a24",nivel:i=0,corre:a=[.05,.02],claro:o=[.085,.125,.068]}={}){Bm??=Q_();let r=Array.from({length:6},()=>new st(0,0,-99,0)),s=0,l={gotas:{value:r},ola:{value:Bm},alturas:{value:n.alturas},ladoT:{value:n.lado},solD:{value:e.astro||e.dir},solC:{value:e.sol.color},solI:{value:1},corre:{value:new Xe(...a)},claroA:{value:new W(...o)}},c=Ai(new Er({transparent:!0}),"agua",l,[["#include <common>",`#include <common>
varying vec3 vMu;`],["#include <begin_vertex>","vec3 transformed=position;vMu=(modelMatrix*vec4(position,1.)).xyz;"]],[["#include <common>",`#include <common>
uniform sampler2D ola,alturas;uniform vec4 gotas[6];uniform float ladoT,tiempo,solI;uniform vec3 solD,solC,cieloA,sueloA,ojo,claroA;uniform vec2 corre;varying vec3 vMu;`+mi],["#include <map_fragment>",`vec2 pA=vMu.xz;float hA=texture2D(alturas,pA/ladoT+.5).r,pr=vMu.y-hA;if(pr<-.05)discard;vec3 ve=normalize(ojo-vMu);float dA=distance(ojo,vMu);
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
 diffuseColor=vec4(co,mix(.18,.96,smoothstep(.0,1.15,pr)));diffuseColor.a=max(diffuseColor.a*step(0.,pr),es*step(0.,pr));`]]),u=new et(new vn(n.lado,n.lado).rotateX(-xe/2),c);return u.position.y=i,u.renderOrder=5,u.frustumCulled=!1,u.userData.uniforms=l,u.userData.gota=(d,f,m=1)=>r[s=(s+1)%6].set(d,f,un.tiempo.value,m),u.userData.libera=()=>(u.geometry.dispose(),c.dispose()),u}var ey={esfera:n=>At(Ue(0,1-me(2*n-1,2))),domo:n=>me(Ue(0,1-me(n,2.4)),.5)*Ot(-.02,.1,n+.04),huevo:n=>me(I(xe*me(Ie(n),.72)),.7),parasol:n=>me(Ie(n),.55)*At(Ue(0,1-me(n,5))),abanico:n=>(.25+.75*me(n,.8))*At(Ue(0,1-me(n,7))),columna:n=>me(I(xe*Ie(n*.94+.05)),.35)};function ty(n,e){let t=n.copa,i=n.alto,a=t.radio,o=t.base*i,r=i-o,s=i/(t.finura||40),l=ey[t.perfil||"esfera"],c=P=>a*l(Ie((P-o)/r)),u=[],d=[];for(let P=0,F=0;P<(t.lobulos??9)&&F<400;F++){let V=G(.12,.9,me(e(),.8)),j=P*Ke+e()*.8,Y=G(.42,.72,e())*(V>.8?.4:1),q=o+V*r,ee=[B(j)*c(q)*Y,q,I(j)*c(q)*Y],te=a*G(.36,.54,e())*(t.lobulo??1);d.some(be=>Vi(ln(be.p,ee))<(be.k+te)*.46)||(d.push({p:ee,k:te}),P++)}let f=n.semilla||1,m=(P,F)=>.55*I(3*P+f+F*4)+.45*I(5*P+f*1.7-F*7)-.25,h=t.puntos||900;for(let P=0,F=0;P<h&&F<h*40;F++){let V;if(d.length){let j=d[_t(e()*d.length)],Y=e()*2-1,q=e()*_e,ee=At(1-Y*Y),te=j.k*me(G(t.hueco??.28,1,e()),1/3);if(V=[j.p[0]+B(q)*ee*te,j.p[1]+Y*te*(t.chato??.72),j.p[2]+I(q)*ee*te],V[1]<o*.96||V[1]>i||Gt(V[0],V[2])>c(V[1])*(1.06+(t.rota?t.rota*m(Math.atan2(V[2],V[0]),(V[1]-o)/r):0)))continue}else{let j=o+e()*r,Y=e()*_e,q=c(j)*At(G(t.hueco??.15,1,e()));if(e()>me(c(j)/a,2)+.05)continue;V=[B(Y)*q,j,I(Y)*q]}u.push(V),P++}let v=[],p=[],g=(P,F)=>(v.push(P),p.push(F),v.length-1),x=(e()-.5)*(n.tronco.curva??.08)*i,_=(e()-.5)*(n.tronco.curva??.08)*i,y=e()*_e,M=t.horqueta?o*t.horqueta.desde:o,S=g([0,0,0],-1),b=P=>{let F=P/i;return[x*F*(1+.6*I(F*5+y)),P,_*F*(1+.6*B(F*4+y))]},E=Ue(3,We(M/s));for(let P=1;P<=E;P++)S=g(b(M*P/E),S);let z=[];if(t.horqueta){let{n:P,abre:F}=t.horqueta,V=e()*_e;for(let j=0;j<P;j++){let Y=V+j*_e/P+(e()-.5)*.6,q=F*ct*G(.7,1.15,e()),ee=(o-M)*G(.95,1.35,e())+s*2,te=Ue(3,We(ee/s)),be=t.horqueta.pie?g(Le(v[S],[B(Y),0,I(Y)],t.horqueta.pie*G(.6,1.2,e())),S):S;for(let de=1;de<=te;de++){let K=de/te,ce=q*(1-.45*K);be=g(Le(v[be],[B(Y)*I(ce),B(ce),I(Y)*I(ce)],ee/te),be)}z.push(be)}}else z.push(S);let R=u.length,D=new Int32Array(R).fill(-1),L=new Float64Array(R).fill(1e18),w=new Uint8Array(R).fill(1),T=me((t.alcance??9)*s,2),A=me((t.llega??1.9)*s,2),C=0,U=()=>{for(let P=0;P<R;P++){if(!w[P])continue;let[F,V,j]=u[P];for(let Y=C;Y<v.length;Y++){if(Y<E*.6)continue;let q=v[Y],ee=(q[0]-F)**2+(q[1]-V)**2+(q[2]-j)**2;ee<L[P]&&(L[P]=ee,D[P]=Y)}L[P]<A&&(w[P]=0)}C=v.length};U();let H=new Map;for(let P=0;P<220&&v.length<(t.tope||4200);P++){let F=new Map,V=P<30?1e18:T;for(let Y=0;Y<R;Y++){if(!w[Y]||L[Y]>V)continue;let q=D[Y],ee=lt(ln(u[Y],v[q])),te=F.get(q);te?(te[0]+=ee[0],te[1]+=ee[1],te[2]+=ee[2]):F.set(q,ee)}if(!F.size)break;let j=0;for(let[Y,q]of F){let ee=p[Y]<0?[0,1,0]:lt(ln(v[Y],v[p[Y]])),te=lt(q);te=lt([te[0]+ee[0]*(t.inercia??.35)+(e()-.5)*.3,te[1]+ee[1]*(t.inercia??.35)+(t.sube??.12)+(e()-.5)*.3,te[2]+ee[2]*(t.inercia??.35)+(e()-.5)*.3]);let be=Le(v[Y],te,s),de=H.get(Y)||[];de.some(K=>Vi(ln(v[K],be))<s*.45)||(de.push(g(be,Y)),H.set(Y,de),j++)}if(!j)break;U()}return ny(v,p,n,e)}function ny(n,e,t,i){let a=n.length,o=n.map(()=>[]);for(let m=1;m<a;m++)o[e[m]].push(m);for(let m=0;m<2;m++)for(let h=a-1;h>0;h--){if(!o[h].length||e[h]<0)continue;let v=n[e[h]],p=n[o[h][0]];for(let g of[0,1,2])n[h][g]=G(n[h][g],(v[g]+p[g])/2,.4)}let r=new Float64Array(a);for(let m=a-1;m>=0;m--)r[m]=o[m].length?o[m].reduce((h,v)=>h+r[v],0):1;let s=t.tronco.radio,l=t.tronco.punta??.012,c=t.copa.reparto??2.15,u=m=>s*me(r[m]/r[0],1/c),d=[],f=[[0,-1,0,0]];for(;f.length;){let[m,h,v,p]=f.pop(),g={p:[],s:[],nivel:p},x=v,_=m;for(h>=0&&(g.p.push([...n[h],ft(u(m)*1.25,u(h))]),g.s.push(x),x+=Vi(ln(n[m],n[h])));g.p.push([...n[_],u(_)]),g.s.push(x),!!o[_].length;){let M=[...o[_]].sort((S,b)=>r[b]-r[S]);for(let S of M.slice(1))f.push([S,_,x,p+1]);x+=Vi(ln(n[M[0]],n[_])),_=M[0]}let y=g.s[g.s.length-1]-v||1;for(let M=0;M<g.p.length;M++){let S=(g.s[M]-v)/y;g.p[M][3]=G(g.p[M][3],ft(l,g.p[M][3]),me(S,p?1.6:3)),M&&(g.p[M][3]=Ue(g.p[M][3],g.p[M-1][3]-(p?.1:.16)*(g.s[M]-g.s[M-1])))}if(!p&&t.tronco.panza){let M=ft(g.p[g.p.length-1][1],t.copa.base*t.alto);for(let S of g.p)S[3]*=1+t.tronco.panza*I(xe*Ie(S[1]/M))}d.push(g)}return{tallos:d,brotes:km(d,t,i)}}function km(n,e,t){let i=[],a=e.follaje?.madera??.05,o=e.follaje?.cada??.5;for(let{p:r,s}of n){let l=t()*o;for(let c=1;c<r.length;c++){let u=c===r.length-1;if(r[c][3]>a&&!u)continue;let d=lt(ln(r[c],r[c-1])),f=Vi(ln(r[c],r[c-1]));for(l-=f;l<0;){let m=Ie(1+l/f);i.push({p:[0,1,2].map(h=>G(r[c-1][h],r[c][h],m)),d,s:G(s[c-1],s[c],m),fin:!1}),l+=o*(.7+.6*t())}u&&i.push({p:r[c].slice(0,3),d,s:s[c],fin:!0})}}return i}function iy(n,e){let t=n.eje,i=n.alto,a=n.tronco.radio,o=[],r=[],s=26,l=(e()-.5)*(n.tronco.curva??.03)*i,c=(e()-.5)*(n.tronco.curva??.03)*i,u=e()*_e,d=g=>[l*g*g+.004*i*I(g*9+u),g*i,c*g*g+.004*i*B(g*8+u)],f=g=>Ue(a*me(1-g,n.tronco.conicidad??.85),.012),m={p:[],s:[],nivel:0};for(let g=0;g<=s;g++){let x=me(g/s,.92);m.p.push([...d(x),f(x)]),m.s.push(x*i)}o.push(m);let h=t.ramas,v=t.verticilo||0,p=t.base??.12;for(let g=0;g<h;g++){let x=v?_t(g/v)/Uo(h/v):g/h,_=G(p,.985,me(x,t.junta??.9))+(e()-.5)*(v?.006:.012),y=v?g%v/v*_e+_t(g/v)*1.1+(e()-.5)*.35:g*Ke+(e()-.5)*.4,M=(_-p)/(1-p),S=i*t.largo(M)*G(.82,1.12,e());if(S<.08||t.falta&&e()<t.falta*(1-M))continue;let b=G(t.angulo[0],t.angulo[1],M)*ct+(e()-.5)*.14,E=d(_),z=[B(y),0,I(y)],R=[],D=[],L=7,w=ft(f(_)*.62,S*(t.robusta??.014)+.008),T=E,A=_*i;for(let j=0;j<=L;j++){let Y=j/L,q=b+(t.cae??.25)*I(Y*xe*.62)-(t.alza??.35)*Y*Y;if(j){let ee=[z[0]*I(q),B(q),z[2]*I(q)];T=Le(T,ee,S/L),A+=S/L}R.push([...T,Ue(w*(1-Y*.86),.005)]),D.push(A)}o.push({p:R,s:D,nivel:1});let C=j=>{let Y=Ie(j)*L,q=ft(L-1,_t(Y)),ee=R[q],te=R[q+1];return[[0,1,2].map(be=>G(ee[be],te[be],Y-q)),lt(ln(te,ee)),G(D[q],D[q+1],Y-q)]},U=Ue(2,We((t.ramillas??10)*me(S/(i*.2),.7))),H=t.ancho??.42;for(let j=0;j<U;j++){let Y=G(t.desnuda??.2,.97,(j+.5)/U),[q,ee,te]=C(Y),be=j%2?1:-1,de=S*H*me(1-Y*.8,.8)*G(.75,1.15,e()),K=lt(_n([0,1,0],ee)),ce=(t.abre??55)*ct,Me=lt(Le(Le(ee.map(Pe=>Pe*B(ce)),K,be*I(ce)),[0,1,0],(e()-.5)*(t.fofo??.25)-(t.pende??.05)));if(de>.5&&!t.sinRamillas){let Pe=[0,.5,1].map(ye=>[...Le(Le(q,Me,de*ye),[0,1,0],-(t.pende??.05)*de*ye*ye),G(ft(.018,w*.5),.004,ye)]);o.push({p:Pe,s:[te,te+de*.5,te+de],nivel:2})}let Ae=Ue(1,We(de/(n.follaje.cada??.6)));for(let Pe=0;Pe<Ae;Pe++)r.push({p:Le(Le(q,Me,de*Pe/Ae),[0,1,0],-(t.pende??.05)*de*me(Pe/Ae,2)),d:Me,s:te+de*Pe/Ae,fin:Pe===Ae-1,plano:t.plano})}let[P,F,V]=C(.94);r.push({p:P,d:F,s:V,fin:!0,plano:t.plano})}return r.push({p:d(.97),d:[0,1,0],s:i*.97,fin:!0},{p:d(.9),d:[.1,1,.1],s:i*.9,fin:!0}),{tallos:o,brotes:r}}function ay(n,e){let t=n.roseta,i=n.tronco?.alto??0,a=[],o=[],r=(e()-.5)*2*(n.tronco?.curva??.1)*i,s=(e()-.5)*2*(n.tronco?.curva??.1)*i,l=d=>[r*me(d,1.7),d*i,s*me(d,1.7)],c=[[l(1),lt([r*.8,i||1,s*.8]),1,i]];if(i>.05){let d=[],f=[];for(let m=0;m<=14;m++){let h=m/14;d.push([...l(h),n.tronco.radio*G(1,n.tronco.punta??.72,h)*(1+(n.tronco.panza??0)*I(h*xe))]),f.push(h*i)}a.push({p:d,s:f,nivel:0})}if(t.brazos){c.length=0;let d=(f,m,h,v,p,g)=>{let x=g?t.brazos.n:0,_=Le(f,m,h);a.push({p:[0,.35,.7,1].map(S=>[...Le(Le(f,m,h*S),[0,1,0],.12*h*S*S),v*G(1,.8,S)]),s:[0,.35,.7,1].map(S=>p+h*S),nivel:t.brazos.veces-g+1});let y=Le(_,[0,1,0],.12*h);if(!x)return c.push([y,lt(Le(m,[0,1,0],.5)),t.brazos.talla??1,p+h]);let M=e()*_e;for(let S=0;S<x;S++){let b=M+S*_e/x+(e()-.5)*.5,E=(t.brazos.abre??38)*ct*G(.75,1.2,e()),z=Ka(m),R=_n(m,z);d(y,lt(Le(Le(m.map(D=>D*B(E)),z,I(E)*B(b)),R,I(E)*I(b))),h*(t.brazos.acorta??.72),v*.78,p+h,g-1)}};d(l(1),[0,1,0],t.brazos.largo,n.tronco.radio*(n.tronco.punta??.72),i,t.brazos.veces)}let u=t.brazos?0:.8*(n.tronco?.radio??0);for(let[d,f,m,h]of c){let v=t.hojas,p=Ka(f),g=_n(f,p);for(let x=0;x<v;x++){let _=x/Ue(1,v-1),y=x*(t.giro?t.giro*ct:Ke)+(e()-.5)*.2,M=G(t.angulo[0],t.angulo[1],me(_,t.reparto??.9))*ct+(e()-.5)*.12,S=Le(p.map(z=>z*B(y)),g,I(y)),b=t.largo*m*(t.crece?t.crece(_):G(.8,1,I(xe*ft(1,_+.25))))*G(.9,1.08,e()),E=Le(Le(d,f,-(t.corona??.12)*_*(n.tronco?.radio??.1)*6-u),S,(n.tronco?.radio??.03)*.6);o.push({b:E,fuera:lt(S),dir:f,inc:M,L:b,W:b*t.ancho,arco:(t.arco??1)*G(.8,1.2,e()),t:_,s:h,seca:t.secas&&_>1-t.secas})}}return{tallos:a,brotes:[],frondas:o}}function oy(n,e){let t=n.varas,i=n.tronco.radio,a=[];for(let o=0;o<t.n;o++){let r=At((o+.5)/t.n),s=o*Ke+(e()-.5)*.5,l=(t.abre??20)*ct*G(.35,1.1,r)+(e()-.5)*.08,c=n.alto*G(t.corta??.75,1,e()),u=t.tramos??9,d=[],f=[],m=[B(s)*(t.radio??.1)*r,0,I(s)*(t.radio??.1)*r],h=s;for(let v=0;v<=u;v++){let p=v/u;if(v){let g=l+(t.arco??0)*p*p;h+=(e()-.5)*(t.tuerce??.25),m=Le(m,[B(h)*I(g),B(g),I(h)*I(g)],c/u)}d.push([...m,i*G(1,t.punta??.4,p)*G(.85,1.1,o*.37%1)]),f.push(c*p)}a.push({p:d,s:f,nivel:0});for(let v=0;v<(t.ramas??0);v++){let p=G(t.desde??.3,.97,(v+e()*.7)/t.ramas),g=ft(u-.001,p*u),x=d[_t(g)],_=d[_t(g)+1],y=[0,1,2].map(z=>G(x[z],_[z],g%1)),M=v*Ke+s,S=(t.lado??50)*ct,b=n.alto*(t.largo??.16)*G(1,.45,(p-(t.desde??.3))/.7)*G(.8,1.2,e()),E=z=>[...Le(Le(y,[B(M)*I(S),B(S),I(M)*I(S)],b*z),[0,1,0],-(t.pende??0)*b*z*z),G(x[3]*.4,.003,z)];a.push({p:[0,.33,.66,1].map(E),s:[0,.33,.66,1].map(z=>c*p+b*z),nivel:1})}}return{tallos:a,brotes:km(a,n,e)}}function ry(n,e){let t=n.mata,i=[];for(let a=0;a<t.n;a++){let o=a*Ke+e()*.7,r=(t.radio??.3)*At((a+.3*e())/t.n),s=(t.abre??12)*ct*(r/(t.radio||1))+(e()-.5)*.12,l=t.alto*G(.72,1.1,e()),c=_t(e()*(t.dibujos??2));i.push({p:[B(o)*r,0,I(o)*r],d:lt([B(o)*I(s),B(s),I(o)*I(s)]),giro:e()*xe,h:l,w:l*t.ancho,cual:c,az:e()})}return{tallos:[],brotes:[],pies:i}}function sy(n,e){let{largo:t,radio:i,ramas:a=4}=n.leno,o=[],r=[],s=e()*_e,l=[];for(let c=0;c<=12;c++){let u=c/12,d=ft(1,ft(u,1-u)*16+.12);o.push([(u-.5)*t,i*.62+I(u*4+s)*i*.12,I(u*3+s)*t*.02,i*G(1,.66,u)*d]),r.push(u*t)}l.push({p:o,s:r,nivel:1});for(let c=0;c<a;c++){let u=G(.3,.9,e()),d=G(.2,xe-.2,e()),f=i*G(.8,3,e()),m=o[We(u*12)],h=lt([.7,I(d),B(d)]);l.push({p:[0,.5,1].map(v=>[...Le(m.slice(0,3),h,f*v),i*.24*G(1,.5,v)]),s:[0,f/2,f],nivel:2})}return{tallos:l,brotes:[]}}function ly(n,e,t){let i=e.flores,a=[],o=(r,s,l,c=1,u=t())=>a.push({p:r,n:lt(s),t:i.talla*c*G(.8,1.15,t()),s:l,az:u});if(i.flota)for(let r=0;r<i.n;r++){let s=r*Ke,l=i.flota*At((r+.4*t())/i.n);o([B(s)*l,(i.sube??.03)+.012*t(),I(s)*l],[(t()-.5)*.12,1,(t()-.5)*.12],0)}else if(n.pies)for(let r of n.pies)t()<(i.n??1)&&o(Le(r.p,r.d,r.h*(i.alto??.97)),Le(Le(r.d,[B(r.giro),0,I(r.giro)],i.lado??.3),[0,1,0],i.arriba??.2),0,1,r.az);else if(n.frondas){let r=n.frondas[0];for(let s=0;s<i.n;s++){let l=s*Ke,c=[B(l),0,I(l)];o(Le(Le(r.b,r.dir,i.sube??.1),c,s?i.radio??.12:0),Le([0,1,0],c,s?.7:0),0)}}else{let r=n.brotes.filter(l=>l.fin),s=[0,1,2].map(l=>r.reduce((c,u)=>c+u.p[l],0)/Ue(1,r.length));for(let l=0;l<i.n&&r.length;l++){let c=r[_t(t()*r.length)],u=lt(ln(c.p,s));o(Le(c.p,lt(Le(c.d,u,.6)),(e.follaje?.carta??1)*(i.lejos??.62)),Le(Le(u,[0,1,0],i.arriba??.75),c.d,.4),c.s)}}n.flores=a}var Vm=(n,e=1)=>{let t=Bt(e*7919+(n.semilla||1)),i=n.mata?ry(n,t):n.copa?ty(n,t):n.eje?iy(n,t):n.roseta?ay(n,t):n.varas?oy(n,t):n.leno?sy(n,t):{tallos:[],brotes:[]};return n.flores&&ly(i,n,t),i},Gm=[{lados:1,minimo:0,cartas:1,crece:1,cruce:2},{lados:.62,minimo:.022,cartas:.42,crece:1.5,cruce:1},{lados:.4,minimo:.05,cartas:.13,crece:2.5,cruce:1}];function Hm(n,e,t=0){let i=Gm[t],a=[],o=[],r=[],s=[],l=[],c=[],u=Ue(...n.tallos.map(m=>m.s[m.s.length-1]),.01),d=e.tronco?.raiz??{sube:1.1,fuera:.55,lobulos:5};for(let[m,{p:h,s:v,nivel:p}]of n.tallos.entries()){if(h[0][3]<i.minimo&&p)continue;let g=[0];for(let z=1;z<h.length-1;z++){let R=h[g[g.length-1]],D=lt(ln(h[z],R)),L=lt(ln(h[z+1],h[z])),w=Vi(ln(h[z],R));(Fo(D,L)<1-.006*(1+t*3)||Kt(h[z][3]-R[3])>R[3]*(.16+t*.12)||w>(p?14+t*12:5)*h[z][3]*2||!p&&h[z][1]<h[0][3]*6)&&g.push(z)}g.push(h.length-1);let x=h[0][3],_=Ue(3,We((p?Ie(4+x*34,4,10):Ie(12+x*10+(d.lobulos||0)*1.6,10,x>1.4?46:30))*i.lados)),y=a.length/3,M=Ue(1,We(_e*x/(e.corteza?.talla??.9))),S=p?0:.25+x*.3,b=Ka(lt(ln(h[g[1]],h[0]))),E=0;for(let z=0;z<g.length;z++){let R=g[z],D=h[R],L=lt(ln(h[g[ft(g.length-1,z+1)]],h[g[Ue(0,z-1)]]));b=lt(ln(b,L.map(T=>T*Fo(b,L))));let w=_n(L,b);z&&(E+=Gt(Vi(ln(D,h[g[z-1]])),D[3]-h[g[z-1]][3]));for(let T=0;T<=_;T++){let A=T/_*_e,C=D[3],U=0;if(!p&&t<3){let F=D[1]/(x*d.sube*2.2),V=me(.5+.5*B(A*(d.lobulos||5)+1.7*I(A*2+m)),d.filo??1.3);U=No(-F)*d.fuera*(.35+.95*V),C*=1+U+(e.tronco.acanala||0)*(V-.5)*No(-F*.12)}let H=Le(b.map(F=>F*B(A)),w,I(A));a.push(D[0]+H[0]*C,D[1]+H[1]*C-(z?0:S),D[2]+H[2]*C);let P=lt([H[0],H[1]+U*.35,H[2]]);o.push(We(P[0]*127),We(P[1]*127),We(P[2]*127),0),r.push(T/_*M,(E-(z?0:S))/(e.corteza?.talla??.9)),s.push(We(255*v[R]/u),We(255*Ie(D[3]/(e.tronco?.radio||.1))),We(255*(m*.37%1)),p?We(255*Ot(0,.35,z/(g.length-1))*.5+127):255),l.push(D[0],D[1],D[2])}}for(let z=0;z<g.length-1;z++)for(let R=0;R<_;R++){let D=y+z*(_+1)+R,L=D+_+1;c.push(D,D+1,L,D+1,L+1,L)}}if(!a.length)return null;let f=new St;return f.setAttribute("position",new He(Float32Array.from(a),3)),f.setAttribute("normal",new He(Int8Array.from(o),4,!0)),f.setAttribute("uv",new He(Float32Array.from(r),2)),f.setAttribute("vida",new He(Uint8Array.from(s),4,!0)),t||f.setAttribute("eje",new He(Float32Array.from(l),3)),f.setIndex(new He(a.length/3>65535?Uint32Array.from(c):Uint16Array.from(c),1)),f}function Wm(n,e,t=0,i=1,a=0,o=0){let r=Gm[t],s=Bt(i*31+5+t),l=e.follaje||{},c=Ue(...n.tallos.map(D=>D.s[D.s.length-1]),.01),u=[],d=[],f=[],m=[],h=[],v=[],p=n.brotes,g=[],x=p.length?p.map(D=>D.p):(n.frondas||n.pies||n.flores||[]).map(D=>D.L?Le(D.b,D.fuera,D.L*.5):D.p),_=[0,1,2].map(D=>x.reduce((L,w)=>L+w[D],0)/Ue(1,x.length)),y=[0,1,2].map(D=>Ue(.1,At(x.reduce((L,w)=>L+(w[D]-_[D])**2,0)/Ue(1,x.length))*1.9));_[1]-=y[1]*.35;let M=Ue(.05,p.length?(l.carta??1)*r.crece*1.6:0,...(n.frondas||[]).map(D=>Ue(D.L,D.W*1.6)*1.15),...(n.pies||[]).map(D=>Ue(D.h,D.w*2)*1.2),...(n.flores||[]).map(D=>D.t*1.3)),S=(D,L,w,T,A,C,U,H,P)=>(u.push(...D),d.push(We(L[0]/M*32767),We(L[1]/M*32767),We(L[2]/M*32767),0),f.push(We(w[0]*127),We(w[1]*127),We(w[2]*127),0),m.push(We(T*255),We(A*255),We(C*255),We(U*255)),h.push(We(255*Ie(H/c)),P,We(s()*255),0),u.length/3-1),b=(D,L)=>D.map(w=>w.az).sort((w,T)=>w-T)[Ue(Math.min(2,D.length),Math.ceil(L*D.length))-1]??0;if(n.pies&&t>=(e.mata.desde||0)){let D=n.pies.length<6,L=t&&b(n.pies,D?[1,1,.62][t]:[1,.62,.36][t]);for(let w of n.pies){if(t&&w.az>L)continue;let T=t?n.pies.length<4||D&&t<2?2:1:e.mata.cruce??1,A=t>1?1:2;for(let C=0;C<T;C++){let U=w.giro+C*xe/T,H=w.w/2*(D?[1,1.1,1.35]:[1,1.25,1.6])[t],P=[B(U),0,I(U)];P=lt(ln(P,w.d.map(j=>j*Fo(P,w.d))));let F=_n(P,w.d),V;for(let j=0;j<=A;j++){let Y=j/A,q=Le(w.d.map(te=>te*Y*w.h),F,(e.mata.dobla??.12)*w.h*Y*Y),ee=[-1,1].map(te=>S(w.p,Le(q,P,te*H),lt(Le(Le([0,1,0],F,.35),P,te*.3)),.5+te*.5,Y,G(e.mata.sombra??.5,1,Y),w.az,0,w.cual));V&&v.push(V[0],V[1],ee[0],V[1],ee[1],ee[0]),V=ee}}}}if(n.frondas)for(let[D,L]of n.frondas.entries()){if(t&&n.frondas.length>9&&(t>1?D%2:D%4===3))continue;let w=(e.roseta.pasos||[9,5,3])[t],T=n.frondas.length>9?[1,1.16,1.42][t]:1,A=s(),C=lt(_n(L.dir,L.fuera)),U=e.roseta.pliegue??.3,H=L.seca?1:0,P=[0,0,0],F=[];for(let V=0;V<=w;V++){let j=V/w,Y=L.inc+L.arco*me(j,e.roseta.dobla??1.5)*(L.inc>1.9?.25:1),q=Le(L.dir.map(K=>K*B(Y)),L.fuera,I(Y)),ee=lt(Le(L.dir.map(K=>K*I(Y)),L.fuera,-B(Y)));V&&(P=Le(P,q,L.L/w));let te=L.W/2*T,be=t<2?[-1,0,1]:[-1,1],de=be.map(K=>{let ce=Le(Le(P,C,K*te*(1-U*.35)),ee,Kt(K)*te*U*(e.roseta.pliega??1)*(1-1.6*j*(e.roseta.vence??.4)));return S(L.b,ce,lt(Le(ee,C,-K*U*.9)),.5+K*.5,j,G(.55,1,j)*(L.seca?.6:1),A,L.s,H)});if(V)for(let K=0;K<be.length-1;K++)v.push(F[K],F[K+1],de[K],F[K+1],de[K+1],de[K]);F=de}}if(p.length){let D=(l.max??1700)*r.cartas,L=p.length*(l.dobles??1),w=ft(1,D/L),T=(l.carta??1)*(l.justo?ft(r.crece,1.12*At(ft(1,(l.max??1700)/L)/w)):r.crece);for(let A of p)for(let C=0;C<(l.dobles??1);C++)s()>w*(A.fin?1.25:.9)||g.push([A,T*G(.78,1.16,s())*(A.fin?1:.88)]);for(let[A,C]of g){let U=[0,1,2].map(q=>(A.p[q]-_[q])/y[q]),H=lt(U.map((q,ee)=>q/y[ee])),P=Vi(U),F=lt(Le(Le(A.d,H,l.afuera??.35),[0,1,0],l.sube??.1).map(q=>q+(s()-.5)*(l.revuelto??.7))),V=G(l.sombra??.42,1,Ot(.3,1.25,P))*G(.78,1,Ot(-1,.7,U[1])),j=s(),Y=A.plano?1:r.cruce;for(let q=0;q<Y;q++){let ee=lt(_n(F,A.plano?[0,1,0]:[s()-.5,s()-.5,s()-.5]));A.plano&&(ee=Op(ee,F,(s()-.5)*.7)),q&&(ee=lt(_n(F,ee)));let te=_n(ee,F),be=Fo(te,Le(H,[0,1,0],.4))<0?te.map(ye=>-ye):te,de=C*(l.proporcion??1)/2,K=(l.cuelga??.16)*C,ce=t?1:2,Me=(ye,Be)=>lt(Le(Le(Le(H,be,l.plana??.55),ee,ye*.35),F,(Be-.5)*.35)),Ae=-(l.mete??.12)*C,Pe;for(let ye=0;ye<=ce;ye++){let Be=ye/ce,ke=Le(Le(F.map(pt=>pt*(Be*C+Ae)),[0,1,0],-K*Be*Be),be,-.1*C*Be*(1-Be)),dt=[-1,1].map(pt=>S(A.p,Le(ke,ee,pt*de),Me(pt,Be),.5+pt*.5,Be,V,j,A.s,t>1?o:0));Pe&&v.push(Pe[0],Pe[1],dt[0],Pe[1],dt[1],dt[0]),Pe=dt}}}}let E=n.pies||e.flores?.flota,z=t&&n.flores?b(n.flores,(e.flores.flota?[1,.8,.5]:n.pies?n.pies.length<6?[1,1,.62]:[1,.62,.36]:[1,.5,.22])[t]):1;for(let D of n.flores||[]){if(t<(e.flores.desde||0)||t&&D.az>z)continue;let L=[4,2,1][t],w=D.t/2*(E?[1,1.12,1.35]:[1,1.35,1.9])[t],T=Ka(D.n),A=_n(D.n,T),C=D.az*_e,U=Le(T.map(F=>F*B(C)),A,I(C)),H=_n(D.n,U),P=u.length/3;for(let F=0;F<=L;F++)for(let V=0;V<=L;V++){let j=V/L*2-1,Y=F/L*2-1,q=j*j+Y*Y,ee=S(D.p,Le(Le(Le([0,0,0],U,j*w),H,Y*w),D.n,(e.flores.copa??.25)*w*(q-.5)),lt(Le(Le(D.n,U,j*.35),H,Y*.35)),V/L,F/L,1,D.az,D.s,a);h[ee*4+3]=255}for(let F=0;F<L;F++)for(let V=0;V<L;V++){let j=P+F*(L+1)+V;v.push(j,j+1,j+L+1,j+1,j+L+2,j+L+1)}}if(!v.length)return null;let R=new St;return R.setAttribute("position",new He(Float32Array.from(u),3)),R.setAttribute("fuera",new He(Int16Array.from(d),4,!0)),R.setAttribute("normal",new He(Int8Array.from(f),4,!0)),R.setAttribute("uvH",new He(Uint8Array.from(m),4,!0)),R.setAttribute("vida",new He(Uint8Array.from(h),4,!0)),R.setIndex(new He(u.length/3>65535?Uint32Array.from(v):Uint16Array.from(v),1)),R.userData.tam=M,R}function qm(n,e,t){let{talla:i,chata:a=.62,filo:o=.5}=n.roca,r=Bt((n.semilla||1)*31+t*977),s=[34,18,9][e],l=[20,11,6][e],c=Array.from({length:15},()=>{let y=r()*_e,M=r()*1.6-.6,S=Math.sqrt(Ue(0,1-M*M));return[B(y)*S,M,I(y)*S,G(.5,.86,r())]}),u=[r()*9,r()*9,r()*9],d=[],f=[],m=[],h=[],v=[],p=[];for(let y=0;y<=l;y++)for(let M=0;M<=s;M++){let S=M%s/s*_e,b=y/l*xe,E=[B(S)*I(b),B(b),I(S)*I(b)],z=1,R=null;for(let[L,w,T,A]of c){let C=E[0]*L+E[1]*w+E[2]*T;C>A&&A/C<z&&(z=A/C,R=[L,w/a,T])}z*=1+.045*I(E[0]*5+u[0])*B(E[2]*6+u[1])+.022*I(E[1]*13+E[0]*11+u[2]),v.push(R);let D=[E[0]*z*i,(E[1]*z*a+a*.42)*i,E[2]*z*i*.84];d.push(...D),f.push(M/s*Ue(1,We(i*2.2)),y/l*Ue(1,We(i*1.4))),m.push(0,255,We(255*r()),We(255*G(.45,1,Ue(0,Math.min(1,D[1]/(i*.4)))))),h.push(0,0,0)}for(let y=0;y<l;y++)for(let M=0;M<s;M++){let S=y*(s+1)+M,b=S+s+1;p.push(S,S+1,b,S+1,b+1,b)}let g=new St;g.setAttribute("position",new He(Float32Array.from(d),3)),g.setIndex(new He(Uint16Array.from(p),1)),g.computeVertexNormals();let x=g.attributes.normal.array,_=new Int8Array(x.length/3*4);for(let y=0;y<=l;y++){let M=y*(s+1)*3,S=M+s*3;for(let b=0;b<3;b++)x[M+b]=x[S+b]=x[M+b]+x[S+b]}for(let y=0;y<x.length/3;y++){let M=Gt(x[y*3],x[y*3+1],x[y*3+2])||1,S=v[y],b=S?Gt(...S):1,E=[0,1,2].map(R=>x[y*3+R]/M*(S?.35:1)+(S?S[R]/b*.65:0)),z=Gt(...E)||1;for(let R=0;R<3;R++)_[y*4+R]=We(E[R]/z*127)}return g.setAttribute("normal",new He(_,4,!0)),g.setAttribute("uv",new He(Float32Array.from(f),2)),g.setAttribute("vida",new He(Uint8Array.from(m),4,!0)),e||g.setAttribute("eje",new He(Float32Array.from(h),3)),g}var Xm=["madera","follaje","solido"];function cy(n,e,t,i){let a=new pi;return n.cuerpo(a,Bt((n.semilla||1)*53+i*7),t,e),a.idx.length?a.geometria({verticilos:!0,ejes:!t}):null}var jm={lejos:1},uy=(n,e=1)=>{let t=Ue(2,n)*e,i=Math.min(t*6*(n<5?1.7:1)*jm.lejos,112+(jm.lejos-1)*56),a=Math.min(t*3.2,i*.86);return[[0,0,t*1.15,t*1.25],[t*1.15,t*1.25,a*.94,a],[a*.94,a,i*.93,i]]};function W0(n,e,{px:t=512,corte:i=512,variantes:a=2,niveles:o=[0,1,2],detalle:r=1,crece:s}={}){let l=Bt((e.semilla||1)*101+7),c=e.follaje||{},u=!!e.roseta,d=!!e.mata,f=[],m=[0,-1,-1,-1],h=(L,w)=>L.con(new rt().makeScale(1/e.roseta.ancho,1,1/e.roseta.ancho),()=>sa(L,{...w,largo:.96,sinPeciolo:!0,cae:0,varia:0},l));if(d){let L=e.mata,w=T=>A=>A.con(new rt().makeScale(1/L.ancho,1,1/L.ancho),()=>T(A,l));for(let T=0;T<(L.dibujos??2);T++)f.push(w((A,C)=>L.dibuja(A,C,T,!1)));e.florece&&(m[1]=f.length,f.push(w((T,A)=>L.dibuja(T,A,0,!0)))),e.fructifica&&(m[3]=f.length,f.push(w((T,A)=>L.dibuja(T,A,0,!1,!0))))}else u?(f.push(L=>h(L,e.hoja)),f.push(L=>h(L,{...e.hoja,col:["#5d4526","#8a6b3c"],nervio:"#6d5330",trans:.2,clase:7}))):e.ramita&&(f.push(L=>fo(L,e,l)),f.push(L=>fo(L,e,l)),e.florece&&(m[1]=f.length,f.push(L=>fo(L,e,l,{desnuda:!e.florece.conHoja,extra:e.florece.dibuja}))),e.caduca&&(m[2]=f.length,f.push(L=>fo(L,e,l,{desnuda:!0}))),e.fructifica&&(m[3]=f.length,f.push(L=>fo(L,e,l,{extra:e.fructifica.dibuja}))));let v=0;e.ramita&&o.includes(2)&&(v=f.length,f.push(L=>{let w=[0,1].map(()=>{let A=new pi;return fo(A,e,l),A}),T=9;L.tubo([0,.4,.8].map(A=>[.015*Math.sin(A*5),A,0,.009-A*.007]),4,{col:e.ramita.madera||"#6a5a41",dat:[0,0,.25,.5]});for(let A=0;A<T;A++){let C=A/(T-1),U=A%2?1:-1,H=A===T-1?.05:U*(78-50*C+14*(l()-.5))*.01745,P=A%3/2,F=.4*(.72+.42*l()),V=A===T-1?0:.1+.05*l(),j=[Math.sin(H)*V,.02+C*.6+Math.cos(H)*V,.05-P*.14];L.tubo([[0,.02+C*.6,0,.004],[...j,.003]],3,{col:e.ramita.madera||"#6a5a41",dat:[0,0,.25,.5]}),L.pega(w[A%2],Re(j,[Math.sin(H),Math.cos(H),(l()-.5)*.4],(l()-.5)*1.1,F),1.08-P*.26)}}));let p=0;e.flores&&(p=f.length,f.push(L=>L.con(Re([0,.5,0],[0,0,1],0,1),()=>e.flores.dibuja(L,l))));let g=2,x=Math.ceil(f.length/2),_=Math.round(t*(e.angosta??e.roseta?.angosta??(u?.5:d?Ie(e.mata.ancho,.25,1):1))),y=f.length?Gp(n,f,{columnas:g,ancho:_,alto:t}):null,M=e.corteza?jp(n,e.corteza,i):null,S=[e.alto,e.rigidez??.012],b=uy(e.alto,r*(e.detalle??1)),E={value:new st(1,e.flores?.siempre??0,0,0)},z={tinteA:{value:new W(...Nn(e.otono?.[0]||"#c8892c"))},tinteB:{value:new W(...Nn(e.otono?.[1]||"#a3411f"))}},R=[],D=[];for(let L=0;L<a;L++){let w=Vm(e,L+1);for(let T of o){let A=e.roca?qm(e,T,L):M&&w.tallos.length?Hm(w,e,T):null,C=y?Wm(w,e,T,L+1,p,v):null,U=e.cuerpo?cy(e,w,T,L):null,H=[...b[T]];T===o[0]&&(H[0]=H[1]=0),T===o[o.length-1]&&(H[2]=1e8,H[3]=1e9);let P={v:L,l:T,tramo:H};A&&(P.madera={g:A,...nm({corteza:M,porte:S,tramo:H,crece:s,conEje:T===0,liquen:e.corteza.liquen??0})}),U&&(P.solido={g:U,...im({porte:S,tramo:H,crece:s,temporada:E,conEje:T===0})}),C&&(P.follaje={g:C,...tm({cartas:y,tam:C.userData.tam,porte:S,columnas:g,filas:x,tramo:H,cuales:m,plana:u,clave:d?"m":"",relieve:e.relieve??.7,pasa:c.pasa,temporada:E,tinte:z,crece:s})}),D[T]=((A?.index.count||0)+(C?.index.count||0)+(U?.index.count||0))/3,R.push(P)}}return{sp:e,partes:R,temporada:E,tinte:z,tri:D,cartas:y,piel:M,tramos:b,libera(){y?.libera(),M?.libera();for(let L of R)for(let w of Xm)L[w]&&(L[w].g.dispose(),L[w].m.dispose(),L[w].d.dispose())}}}function Ym(n,e,t=!0){let i=[];for(let a of n.partes)for(let o of Xm){let r=a[o];if(!r)continue;let s=new ya(new Float32Array(e*4),4),l=r.g.clone();l.setAttribute("ind",s);let c=new Ao(l,r.m,e);c.customDepthMaterial=r.d,c.castShadow=t,c.receiveShadow=!0,c.frustumCulled=!1,c.count=0,c.userData={v:a.v,l:a.l,tramo:a.tramo,ind:s,parte:o},i.push(c)}return i}var Kn=6,fy=(n,e)=>{let t=n*2-1,i=e*2-1,a=(t+i)/2,o=(t-i)/2;return new W(a,1-Math.abs(a)-Math.abs(o),o).normalize()},Zm="uniform mat4 projectionMatrix,modelViewMatrix;out vec2 vU;out vec3 vN;out vec4 vD;",dy=`in vec3 position;in vec4 fuera,normal,uvH,vida;uniform float tam;uniform vec2 rejilla;uniform vec4 temporada,cuales;${Zm}
void main(){float cual=floor(vida.y*255.+.5),r=fract(uvH.w*11.01),t=1.;
 if(vida.w>.5)t=step(r,temporada.y);else if(cuales.y>=0.&&r<temporada.y)cual=cuales.y;else if(cuales.w>=0.&&fract(r*9.7+.3)<temporada.w)cual=cuales.w;else if(fract(r*5.3+.17)>temporada.x){if(cuales.z>=0.)cual=cuales.z;else t=0.;}
 vec3 p=position+fuera.xyz*tam*t;vU=(vec2(mod(cual,rejilla.x),floor(cual/rejilla.x))+(uvH.xy+.02)/1.04)/rejilla;vN=normal.xyz;vD=vec4(uvH.z,uvH.w,vida.z,max(vida.w,cual==cuales.y?1.:0.));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,hy=`precision highp float;in vec2 vU;in vec3 vN;in vec4 vD;uniform sampler2D atlas,atlasN;uniform vec4 temporada;uniform vec3 tinteA,tinteB;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
// El follaje fino se retrata por trama: conserva la densidad real de la copa aunque cada hoja mida menos de un pixel.
void main(){vec4 c=texture(atlas,vU);float uT=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy)+floor(vD.y*197.)*vec2(5.,3.),vec2(.06711056,.00583715))));if(c.a<.08+.62*uT)discard;vec3 a=c.rgb/c.a;a*=a;float l=dot(a,vec3(.3,.6,.1));
 vec3 oto=mix(tinteA,tinteB,fract(vD.y*3.1))*(.45+l*4.2);a=mix(a,oto,clamp(temporada.z*1.5-fract(vD.y*5.7)*.5,0.,1.)*(1.-vD.w));a*=mix(.86,1.14,fract(vD.y*8.3));float g=dot(a,vec3(.3,.6,.1));a=mix(mix(vec3(g),a,.80)*vec3(1.05,.95,.92),mix(vec3(g),a,.92)/(1.+g*1.15),vD.w);
 vec4 n=texture(atlasN,vU)/c.a;float h=vD.x*vD.x;o0=vec4(sqrt(a*mix(.5,1.,h)),1.);o1=vec4(normalize(vN)*.5+.5,n.z);}`,py=`in vec3 position;in vec4 normal,vida;in vec2 uv;${Zm}
void main(){vU=uv;vN=normal.xyz;vD=vida;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,my=`precision highp float;in vec2 vU;in vec3 vN;in vec4 vD;uniform sampler2D pielC;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
void main(){vec4 c=texture(pielC,vU);o0=vec4(c.rgb*sqrt(mix(.45,1.,vD.w)*.74),1.);o1=vec4(normalize(vN)*.5+.5,0.);}`,gy=`in vec3 position;in vec4 normal,color,dato;in vec2 uv;in float verticilo;uniform vec4 temporada;out vec2 vU;out vec3 vN,vC;flat out vec4 vD;uniform mat4 projectionMatrix,modelViewMatrix;
void main(){float t=verticilo>179.5?step((verticilo-180.)/70.+.06,temporada.w):verticilo>99.5?step((verticilo-100.)/70.+.06,temporada.y):1.;vU=uv;vN=normal.xyz;vC=color.rgb*color.rgb;vD=vec4(dato.x,dato.yzw/255.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position*t,1.);}`,vy=`precision highp float;in vec2 vU;in vec3 vN,vC;flat in vec4 vD;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;${mi}${Ys}
void main(){vec3 c=vC,n=normalize(vN);vec2 r=vec2(0.);float t,b,s;tejido(vU,vD,c,r,t,b,s);o0=vec4(sqrt(clamp(c*s,0.,1.)),1.);o1=vec4(n*.5+.5,t*.4);}`,Xo=new Bn;function Jm(n,e,{px:t=128,variante:i=0}={}){let a=e.partes.filter(g=>g.v===i),o=a[Math.min(1,a.length-1)],r=new sn,s=[],l=1,c=1;if(o.follaje){let g=o.follaje,x=new Qi({glslVersion:Ca,vertexShader:dy,fragmentShader:hy,side:bn,blending:di,uniforms:g.uniforms}),_=new et(g.g,x);_.frustumCulled=!1,r.add(_),s.push(x),g.g.computeBoundingBox()}if(o.madera){let g=new Qi({glslVersion:Ca,vertexShader:py,fragmentShader:my,side:ti,blending:di,uniforms:o.madera.uniforms}),x=new et(o.madera.g,g);x.frustumCulled=!1,r.add(x),s.push(g),o.madera.g.computeBoundingBox()}if(o.solido){let g=new Qi({glslVersion:Ca,vertexShader:gy,fragmentShader:vy,side:bn,blending:di,uniforms:o.solido.uniforms}),x=new et(o.solido.g,g);x.frustumCulled=!1,r.add(x),s.push(g),o.solido.g.computeBoundingBox()}let u=[o.follaje,o.madera,o.solido].filter(Boolean).map(g=>g.g.boundingBox),d=o.follaje?o.follaje.uniforms.tam.value*.55:0,f=Math.max(...u.map(g=>Math.max(-g.min.x,g.max.x,-g.min.z,g.max.z)))+d,m=Math.max(...u.map(g=>g.max.y))+d,h=Math.min(0,...u.map(g=>g.min.y));c=(h+m)/2,l=Math.hypot(f,(m-h)/2)*.96;let v=Zs(Kn*t,Kn*t),p=()=>{let g=n.autoClear,x=b0(Kn*t,Kn*t);n.setRenderTarget(x),n.setClearColor(0,0),n.clear(),n.autoClear=!1;for(let _=0;_<Kn;_++)for(let y=0;y<Kn;y++){let M=fy((y+.5)/Kn,(_+.5)/Kn);Object.assign(Xo,{left:-l,right:l,top:l,bottom:-l,near:.1,far:l*4}),Xo.updateProjectionMatrix(),Xo.up.set(0,1,0),Xo.position.set(0,c,0).addScaledVector(M,l*2),Xo.lookAt(0,c,0),Xo.updateMatrixWorld(),x.viewport.set(y*t,_*t,t,t),x.scissor.set(y*t+1,_*t+1,t-2,t-2),x.scissorTest=!0,n.setRenderTarget(x),n.render(r,Xo)}x.scissorTest=!1,x.viewport.set(0,0,x.width,x.height),n.autoClear=g,_0(n,x,v)};return p(),{t:v,radio:l,cy:c,dibuja:p,libera:()=>(v.dispose(),s.forEach(g=>g.dispose()))}}var xy=new vn(2,2);function $m(n,e,t,i){let a={foto:{value:e.t.textures[0]},fotoN:{value:e.t.textures[1]},medida:{value:new Xe(e.radio,e.cy)},tramo:{value:new st(...i)},cal:{value:new st(...n.sp.lejos||[1,1,1,.37])},alSol:{value:n.sp.roseta&&n.sp.tronco?1:0},temporada:n.temporada},o=new zi({alphaToCoverage:!0,side:bn});Ai(o,"lejano",a,[["#include <common>",`#include <common>
attribute vec4 ind;uniform vec2 medida;uniform vec4 tramo;uniform vec3 ojo;uniform float lupa;varying vec3 vPl,vEj;varying vec2 vPs;varying vec2 vOct;varying float vFun;varying vec4 vInd;varying mat3 vGiro;`],["#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);"],["#include <begin_vertex>",`mat4 mI=modelMatrix*instanceMatrix;float eI=length(mI[1].xyz);vec3 oI=mI[3].xyz;vec3 cI=oI+vec3(0.,medida.y*eI,0.);vec3 ve=normalize(ojo-cI);ve.y=max(ve.y,.03);ve=normalize(ve);
 vec3 rI=normalize(cross(vec3(0.,1.,0.),ve)),uI=cross(ve,rI);vec3 pI=(rI*position.x+uI*position.y)*medida.x;vPs=position.xy;
 mat3 gI=mat3(mI[0].xyz/eI,mI[1].xyz/eI,mI[2].xyz/eI);vGiro=gI;vPl=transpose(gI)*pI/medida.x;vec3 dO=transpose(gI)*ve;vEj=dO;dO/=abs(dO.x)+dO.y+abs(dO.z);vOct=vec2(dO.x+dO.z,dO.x-dO.z)*.5+.5;
 float dI=distance(oI,ojo)*lupa/eI;vFun=smoothstep(tramo.x,mix(tramo.x,tramo.y,.5),dI);vInd=ind;vec3 transformed=transpose(gI)*(pI+vec3(0.,medida.y,0.))+transpose(gI)*ve*medida.x*.35;`]],[["#include <common>",`#include <common>
${Oo}${Lf}uniform sampler2D foto,fotoN;uniform vec2 medida;uniform vec4 cal,temporada;uniform float muestras,alSol;varying vec3 vPl,vEj;varying vec2 vPs;varying vec2 vOct;varying float vFun;varying vec4 vInd;varying mat3 vGiro;
float trama(vec2 p){p=floor(p);return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 desdeOct(vec2 q){q=q*2.-1.;float a=(q.x+q.y)*.5,b=(q.x-q.y)*.5;return normalize(vec3(a,1.-abs(a)-abs(b),b));}`],["#include <map_fragment>",`float veL=vFun*vInd.w;if(veL<.999)veL=floor(veL*muestras+trama(gl_FragCoord.xy))/muestras;if(veL<=0.)discard;vec2 gL=clamp(vOct*${Kn}.-.5,vec2(0.),vec2(${Kn-1}.)),iL=min(floor(gL),vec2(${Kn-2}.)),fL=smoothstep(.35,.65,gL-iL);
 vec2 gx=dFdx(vPl.xy+vPl.zz)/${Kn*2}.,gy=dFdy(vPl.xy+vPl.zz)/${Kn*2}.;vec4 cA=vec4(0.);vec2 qL=vec2(0.);float mejor=-1.;
 // Mezcla de las cuatro vistas vecinas: la copa gira sin saltos ni punteado.
 for(int k=0;k<4;k++){vec2 e=vec2(float(k&1),float(k>>1)),i=iL+e;float w=mix(1.-fL.x,fL.x,e.x)*mix(1.-fL.y,fL.y,e.y);if(w<.02)continue;
  vec3 dL=desdeOct((i+.5)/${Kn}.),rL=normalize(cross(vec3(0.,1.,0.),dL)),uL=cross(dL,rL);vec2 pL=vec2(dot(vPl,rL),dot(vPl,uL))*.5+.5;if(any(lessThan(pL,vec2(.01)))||any(greaterThan(pL,vec2(.99))))continue;
  vec2 q=(i+pL)/${Kn}.;cA+=textureGrad(foto,q,gx,gy)*w;if(w>mejor){mejor=w;qL=q;}}
 if(mejor<0.)discard;// El grano sigue a la pantalla en octavas: de dos a cinco pixeles por mancha, del tama\xF1o de un manojo de hojas.
 vec2 qG=vPs*medida.x*40.+vInd.x*97.;float gnL=grano(qG),gnA=1.-clamp(1.-temporada.x-temporada.y,0.,1.);cA.a+=(gnL-.5)*.5*gnA*smoothstep(.02,.2,cA.a)*(1.-smoothstep(.9,1.,cA.a)*.5);float aA=(cA.a-cal.w)/min(max(fwidth(vPl.y)*2.2,.18),cal.w*1.9)+.5;// Sin hojas, las varas finas se ven como una bruma de ramas y no como puntos.
 float dS=clamp(1.-temporada.x-temporada.y,0.,1.);aA=mix(aA,cA.a*cA.a*1.05,dS*.95);if(aA<.04)discard;diffuseColor.a=clamp(aA,0.,1.)*veL;
 vec3 alb=cA.rgb/max(cA.a,.02);alb*=alb*mix(vec3(.93,.98,.90),vec3(1.09,1.03,1.02),vInd.x);diffuseColor.rgb=alb*cal.rgb*mix(1.,mix(.48,1.5,smoothstep(.2,.8,gnL)),gnA*.8);// Donde la mejor vista no tiene copa, la normal sale de una copa redonda.
 float aN=textureGrad(foto,qL,gx,gy).a;vec3 pS=normalize(vPl+vEj*sqrt(max(0.,1.-dot(vPl,vPl)))+vec3(0.,.55,0.));vec4 nA=mix(vec4(pS*.5+.5,.4),textureGrad(fotoN,qL,gx,gy)/max(aN,.02),smoothstep(.04,.30,aN));nA=mix(nA,vec4(pS*.5+.5,0.),dS*.88);diffuseColor.rgb*=1.-.16*dS;float leS=alSol*(1.-smoothstep(.02,.12,nA.w));diffuseColor.rgb*=1.+1.5*leS;`],["#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(mat3(viewMatrix)*(vGiro*(nA.xyz*2.-1.)));"],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 {float nl=dot(normal,directLight.direction);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(1.2,1.3,.5)*nA.w*clamp(-nl*.75+.35,0.,1.)*.19;
  // La copa se da sombra a s\xED misma: el lado contrario al sol queda m\xE1s oscuro.
  float lS=smoothstep(-.35,.75,dot(normalize(mat3(viewMatrix)*(vGiro*pS)),directLight.direction));lS=mix(lS,max(lS,smoothstep(-.3,.6,dot(normal,directLight.direction))),leS);
  reflectedLight.directDiffuse*=mix(.22,1.28,lS);}irradiance+=ambiente(normal)*.86;`]]);let r=xy.clone(),s=new ya(new Float32Array(t*4),4);r.setAttribute("ind",s);let l=new Ao(r,o,t);return l.frustumCulled=!1,l.receiveShadow=!1,l.count=0,l.userData={ind:s,uniforms:a},l}var by=new rt,rd=new Ki,Wr=new Qn;function q0(n,e,{px:t=128}={}){let i=[];function a(h,v,{lejos:p=!0,alcance:g=1e9,sombra:x=!0,celda:_=36,foto:y=1,ligera:M=!1,presta:S=null,fino:b=1}={}){let E=T=>_t(T.x/_)*4096+_t(T.z/_);v=[...v].sort((T,A)=>E(T)-E(A));let z=1+Ue(...h.partes.map(T=>T.v)),R=v.length,D={E:h,n:R,V:z,alcance:g,x:new Float32Array(R),y:new Float32Array(R),z:new Float32Array(R),c:new Float32Array(R),s:new Float32Array(R),t:new Float32Array(R),a:new Float32Array(R),v:new Uint8Array(R),nivel:new Uint8Array(R),crece:new Float32Array(R).fill(1),ve:new Float32Array(R).fill(1),radio:1,alto:h.sp.alto,sale:[],lista:v,presta:S};v.forEach((T,A)=>{D.x[A]=T.x,D.y[A]=T.y,D.z[A]=T.z,D.t[A]=T.talla,D.c[A]=B(T.giro)*T.talla,D.s[A]=I(T.giro)*T.talla,D.a[A]=T.azar,D.v[A]=T.v%z});let L=Array.from({length:z},(T,A)=>D.v.reduce((C,U)=>C+(U===A),0));for(let T of Ym(h,Ue(1,...L),x)){let{v:A,l:C}=T.userData,U=D.sale.find(H=>H.v===A&&H.l===C);U?(T.instanceMatrix=U.mat,T.geometry.setAttribute("ind",U.ind)):D.sale.push(U={v:A,l:C,tramo:T.userData.tramo,mallas:[],ind:T.userData.ind,mat:T.instanceMatrix,n:0}),T.renderOrder=C,U.mallas.push(T),n.add(T)}if(p){let T=h.tramos[2];D.retratos=[];for(let A=0;A<z;A++){let C=S?.retratos?.[A]||Jm(e,h,{px:Math.max(32,Math.round(t*y/16)*16),variante:A}),U=$m(h,C,Ue(1,L[A]),[T[2],T[3],0,0]);D.retratos.push(C),U.renderOrder=3,D.sale.push({v:A,l:3,tramo:[T[2],T[3],1e8,1e9],mallas:[U],ind:U.userData.ind,mat:U.instanceMatrix,n:0}),n.add(U)}for(let A of D.sale)if(A.l===2)for(let C of A.mallas)for(let U of[C.material,C.customDepthMaterial])U.uniforms.tramo.value.set(A.tramo[0],A.tramo[1],T[2],T[3]);for(let A of D.sale)A.l===2&&(A.tramo=[A.tramo[0],A.tramo[1],T[2],T[3]])}if(g<1e8){let T=Ue(...D.sale.map(A=>A.l));for(let A of D.sale)if(A.l===T){A.tramo=[A.tramo[0],A.tramo[1],g*.78,g];for(let C of A.mallas)for(let U of[C.material,C.customDepthMaterial])U.uniforms.tramo.value.set(...A.tramo)}}if(M)for(let T of D.sale){let A=h.tramos[0][3];if(T.l===0){T.tramo=[0,0,A*.985,A];for(let C of T.mallas)C.castShadow=!1,C.material.uniforms.tramo.value.set(...T.tramo)}if(T.l===1){for(let C of T.mallas)C.material.uniforms.tramo.value.set(A*.97,A*.985,T.tramo[2],T.tramo[3]);T.tramo=[0,0,T.tramo[2],T.tramo[3]];for(let C of T.mallas)C.customDepthMaterial.uniforms.tramo.value.set(...T.tramo)}}if(b!==1)for(let T of D.sale){let A=C=>C.map(U=>U<1e7?U*b:U);T.tramo=A(T.tramo);for(let C of T.mallas)for(let U of[C.material,C.customDepthMaterial])U?.uniforms?.tramo&&U.uniforms.tramo.value.fromArray(A(U.uniforms.tramo.value.toArray()))}let w=h.partes[0];for(let T of[w.madera,w.follaje,w.solido])T&&(T.g.computeBoundingSphere(),D.radio=Ue(D.radio,T.g.boundingSphere.radius+Gt(T.g.boundingSphere.center.x,T.g.boundingSphere.center.z)+(T===w.follaje?T.uniforms.tam.value*.5:0)));D.celdas=[];for(let T=0;T<R;){let A=E(v[T]),C=T,U=1e9,H=-1e9,P=1e9,F=-1e9,V=1e9,j=-1e9;for(;T<R&&E(v[T])===A;T++){let Y=v[T];U=ft(U,Y.x),H=Ue(H,Y.x),P=ft(P,Y.z),F=Ue(F,Y.z),V=ft(V,Y.y),j=Ue(j,Y.y)}D.celdas.push({ini:C,fin:T,x:(U+H)/2,y:(V+j)/2+D.alto/2,z:(P+F)/2,r:Gt(H-U,j-V,F-P)/2+D.radio*1.3})}return i.push(D),D}let o=0;function r(h,v,p,g=0){let x=v.n++,_=v.mat.array,y=x*16;_[y]=_[y+10]=h.c[p],_[y+1]=_[y+3]=_[y+4]=_[y+6]=_[y+7]=_[y+9]=_[y+11]=0,_[y+2]=-h.s[p],_[y+5]=h.t[p],_[y+8]=h.s[p],_[y+12]=h.x[p]+g,_[y+13]=h.y[p],_[y+14]=h.z[p],_[y+15]=1;let M=v.ind.array;M[x*4]=h.a[p],M[x*4+1]=h.crece[p],M[x*4+2]=p,M[x*4+3]=h.ve[p]}function s(h){for(let v of h.sale){for(let p of v.mallas)p.count=v.n,p.visible=v.n>0;v.n&&(v.mat.clearUpdateRanges(),v.mat.addUpdateRange(0,v.n*16),v.mat.needsUpdate=!0,v.ind.clearUpdateRanges(),v.ind.addUpdateRange(0,v.n*4),v.ind.needsUpdate=!0)}}function l(h,v,p){h.updateMatrixWorld(),rd.setFromProjectionMatrix(by.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));let{x:g,y:x,z:_}=un.ojo.value;o=0;let y=p?p.x-g:0,M=p?p.y-x:0,S=p?p.z-_:0,b=y*y+M*M+S*S||1,E=p?ft(1,p.dt*1.7):1,z=un.lupa.value;for(let R of i){for(let A of R.sale)A.n=0;let D=R.alto*.5,L=v?v.x*R.alto:0,w=v?v.z*R.alto:0,T=Gt(L,w);for(let A of R.celdas)A.d=Gt(A.x+(A.dx||0)-g,A.y-x,A.z-_)-A.r;R.celdas.sort((A,C)=>A.d-C.d);for(let A of R.celdas){if(A.d*z>R.alcance)break;let C=A.dx||0;if(Wr.center.set(A.x+C+L*.5,A.y,A.z+w*.5),Wr.radius=A.r+T*.5,!!rd.intersectsSphere(Wr))for(let U=A.ini;U<A.fin;U++){let H=R.t[U],P=R.x[U]+C,F=R.y[U],V=R.z[U],j=Gt(P-g,F-x,V-_);if(j*z>R.alcance||(Wr.center.set(P+L*H*.5,F+D*H,V+w*H*.5),Wr.radius=R.radio*H+T*H*.5,!rd.intersectsSphere(Wr)))continue;if(o++,R.alto*H>(p?.alto??1.8)){let q=1;if(p&&p.r>0&&!(p.g===R&&p.i===U)){let te=F+R.alto*H*.62,be=((P-g)*y+(te-x)*M+(V-_)*S)/b,de=Ue(0,ft(.97,be));q=Gt(P-g-y*de,(te-x-M*de)*.8,V-_-S*de)<p.r+R.radio*H*(R.ve[U]<.5?.72:.62)&&be*At(b)<At(b)-R.radio*H*(R.ve[U]<.5?.25:.4)?0:1}let ee=R.ve[U];ee!==q&&(R.ve[U]=q>ee?ft(q,ee+E):Ue(q,ee-E))}let Y=j*z/H;for(let q of R.sale)q.v!==R.v[U]||Y<q.tramo[0]||Y>q.tramo[3]||r(R,q,U,C)}}s(R)}return o}function c(h,v){for(let p of i)for(let g of p.celdas)g.dx=v*_t((h-g.x)/v+.5)-h}function u(){for(let h of i){for(let p of h.sale)p.n=0;if(h.alcance<1e8){for(let p of h.sale)for(let g of p.mallas)g.visible=!1;continue}let v=Ue(...h.sale.filter(p=>p.l<3).map(p=>p.l));for(let p=0;p<h.n;p++)for(let g of h.sale)g.v===h.v[p]&&g.l===v&&r(h,g,p);for(let p of h.sale){let g=p.mallas.flatMap(x=>x.customDepthMaterial?[x.customDepthMaterial.uniforms.tramo.value]:[]);p.guarda=g.map(x=>x.toArray()),g.forEach(x=>x.set(0,0,1e8,1e9))}s(h)}}let d=()=>{for(let h of i)for(let v of h.sale)v.guarda&&(v.mallas.filter(p=>p.customDepthMaterial).forEach((p,g)=>p.customDepthMaterial.uniforms.tramo.value.set(...v.guarda[g])),v.guarda=null)};function f(h,v,{chicas:p=!0,vale:g}={}){let x=h.origin,_=h.direction,y=v?Gt(v.x-x.x,v.y-x.y,v.z-x.z):1e9,M=null,S=null;for(let R of i){if(g&&!g(R))continue;let D=R.alto>1.7,L=R.radio*.66,w=R.alto*.44;if(!(!D&&(!p||!v)))for(let T of R.celdas){let A=T.x-x.x,C=T.y-x.y,U=T.z-x.z;if(D){let H=A*_.x+C*_.y+U*_.z;if(A*A+C*C+U*U-H*H>T.r*T.r)continue}else if(Gt(T.x-v.x,T.z-v.z)>T.r+1)continue;for(let H=T.ini;H<T.fin;H++){let P=R.t[H];if(R.crece[H]<.15)continue;if(!D){let Be=Gt(R.x[H]-v.x,R.z[H]-v.z)/(R.radio*P*.8+.12);Be<1&&(!S||Be<S.e)&&(S={g:R,i:H,e:Be,t:y});continue}if(R.ve[H]<.5)continue;let F=(x.x-R.x[H])/(L*P),V=(x.y-R.y[H]-R.alto*P*.6)/(w*P),j=(x.z-R.z[H])/(L*P),Y=_.x/(L*P),q=_.y/(w*P),ee=_.z/(L*P),te=Y*Y+q*q+ee*ee,be=F*Y+V*q+j*ee,de=be*be-te*(F*F+V*V+j*j-1),K=1e9;de>0&&(K=(-be-Math.sqrt(de))/te,K<0&&(K=1e9));let ce=R.x[H]-x.x,Me=R.z[H]-x.z,Ae=_.x*_.x+_.z*_.z||1e-9,Pe=(ce*_.x+Me*_.z)/Ae,ye=x.y+_.y*Pe-R.y[H];Pe>0&&ye>0&&ye<R.alto*P*.6&&Gt(x.x+_.x*Pe-R.x[H],x.z+_.z*Pe-R.z[H])<Ue(.5,R.alto*P*.03)&&(K=ft(K,Pe)),K<y+1&&(!M||K<M.t)&&(M={g:R,i:H,t:K})}}}let b=S&&(!M||M.t>y-.5)?S:M;if(!b)return null;let{g:E,i:z}=b;return{g:E,i:z,t:b.t,x:E.x[z],y:E.y[z],z:E.z[z],talla:E.t[z],alto:E.alto*E.t[z],radio:E.radio*E.t[z]}}function m(){for(let h of i){for(let v of h.sale)for(let p of v.mallas)n.remove(p),p.geometry.dispose(),p.dispose(),v.l===3&&(p.material.dispose(),p.customDepthMaterial?.dispose());h.presta||(h.retratos?.forEach(v=>v.libera()),h.E.libera())}i.length=0}return{grupos:i,limpia:Vp,toca:f,libera:m,siembra:a,reparte:l,corre:c,todas:u,vuelve:d,get visibles(){return o},retrata:h=>h.retratos?.forEach(v=>v.dibuja())}}Qp(wi);var sd=new Oe,ld=new Oe,Yo=new W,j0=new W,qr=new W,cd=new W,Km=[-.45,.62,.5];function X0(n,e,{era:t=1,sombra:i=2048,neblina:a=[90,420],reflejos:o=!0}={}){let r=M0(),s=new ea("#fff",6);r.u.era.value=t,n.add(r.malla,s,s.target);let l=n.fog=new bs("#fff",...a);s.castShadow=!0,s.shadow.mapSize.set(i,i),s.shadow.radius=1.6,s.shadow.autoUpdate=!1;let c=null;un.tiempo=Xn.tiempo;let u={hora:10.5,agua:0,calor:.6,azimut:-38,era:t,relleno:1},d=new W(.4,.7,.3),f=new W(.4,.7,.3),m=0,h=-9,v=!1;function p(){let M=u.hora,S=Math.sin((M-6)/12*Math.PI),b=1-Ot(-.16,.14,S),E=Ue(1-Ot(.05,.55,S),u.dorado||0),z=u.azimut*ct+(M-12)/12*.9,R=Ue(.16,S)*1.05;Xn.noche.value=b,Yo.set(I(z)*B(R),I(R),B(z)*B(R)).normalize(),r.u.sol.value.set(I(z)*B(R),S<0?-.15:I(R),B(z)*B(R)).normalize(),r.u.luna.value.set(...u.luna||Km).normalize(),d.copy(b>.5?j0.set(...Km).normalize():Yo),f.copy(b>.5?r.u.luna.value:Yo),r.u.lluvia.value=u.agua,r.u.era.value=u.era,s.color.set("#fff1dc").lerp(sd.set("#ffb067"),E*.75).lerp(ld.set("#8fb0ea"),b),s.intensity=G(7.2,3.7,b)*(1-.8*u.agua)*(1-.35*E*(1-b));let D=G(u.relleno,.4,b)*(1-.25*u.agua);un.cieloA.value.set("#9fc4f2").lerp(sd.set("#cfd6da"),u.agua*.8).lerp(ld.set("#f3b98d"),E*.35*(1-b)).lerp(ld.set("#4f6fae"),b).multiplyScalar(2.5*D),un.sueloA.value.set("#8f8656").lerp(sd.set("#3a4a5e"),b).multiplyScalar(1.05*D),Zp(u.era,b,u.agua,l.color),o&&Math.abs(h-M-u.agua*3)>.35&&(h=M+u.agua*3,n.environment=r.entorno(e),n.environmentIntensity=.75),v=!0}function g(M,S){let E=Math.pow(1.22,Math.ceil(Math.log(Ue(6,S))/Math.log(1.22)));if(E!==m){m=E;let w=s.shadow.camera;Object.assign(w,{left:-E,right:E,top:E,bottom:-E,near:1,far:420}),w.updateProjectionMatrix(),s.shadow.bias=-4e-4,s.shadow.normalBias=E/i*3.2}let z=2*E/i;qr.copy(d),Yo.set(0,1,0).cross(qr).normalize(),j0.crossVectors(qr,Yo);let R=We(M.dot(Yo)/z)*z,D=We(M.dot(j0)/z)*z,L=M.dot(qr);cd.set(0,0,0).addScaledVector(Yo,R).addScaledVector(j0,D).addScaledVector(qr,L),s.target.position.copy(cd),s.position.copy(cd).addScaledVector(qr,200),s.updateMatrixWorld(),s.target.updateMatrixWorld(),s.shadow.needsUpdate=!0}let x=new Bn(-1,1,1,-1,0,1),_=new Zt(1,1);x.layers.set(5);function y(M,S,b=2048){c||(c=new ea("#000",0),c.castShadow=!0,c.shadow.mapSize.set(b,b),c.shadow.autoUpdate=!1,c.shadow.radius=1.4,c.shadow.camera.layers.enableAll(),s.layers.enable(5),c.layers.enable(5),n.add(c,c.target));let E=M*1.12;Object.assign(c.shadow.camera,{left:-E,right:E,top:E,bottom:-E,near:1,far:1400}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-.001,c.shadow.normalBias=E/b*2.5,c.target.position.set(0,0,0),c.position.copy(d).multiplyScalar(700),c.updateMatrixWorld(),c.target.updateMatrixWorld(),S(),c.shadow.needsUpdate=!0;let z=s.shadow.needsUpdate;s.shadow.needsUpdate=!1;let R=n.environment;e.setRenderTarget(_),e.render(n,x),e.setRenderTarget(null),n.environment=R,s.shadow.needsUpdate=z}return{sol:s,bov:r,sombraLejana:y,dir:d,astro:f,e:u,pon(M){Object.assign(u,M),p()},sigue:g,set lejana(M){c&&(c.shadow.intensity=M)},get lista(){return v},get radio(){return m}}}var ai=1/4;function Xi(n,e,t,i){for(let a=0;a<t;a++)i(e(),e(),e()*_e,a/t)}var ud=(n,e,t,i,a,o)=>n.con(Re([t,i,0],[(e()-.5)*.6,(e()-.5)*.6,1],e()*_e,[a,a*G(.3,.6,e()),a*G(.6,1,e())]),()=>{let r=e()*9;n.torno(9,5,(s,l)=>[I(s*xe)*(1+.16*I(l*2+r)+.1*I(l*3+r*2)),-B(s*xe)],{col:cn(o[0],o[1],e()),dat:[se.tallo,0,.3,e()]})}),fd=(n,e,t,i,a,o,r,s=.35)=>{let l=e()*_e,c=[B(l),I(l)],u=[-c[1],c[0]],d=qe(r,e()),f=a*G(.4,1,e()),m=(e()-.5)*a*.7,h=n.n,v=e();for(let[p,g]of[[0,1],[0,-1],[.5,.8],[.5,-.8],[1,0]]){let x=o*g/2,_=p*a*s+p*p*a*(1-s);n.pos.push(t+c[0]*_+u[0]*(x+m*p*p),i+c[1]*_+u[1]*(x+m*p*p),.002+f*I(p*xe*.62)*.55),n.nor.push(c[0]*.35+u[0]*g*.4,c[1]*.35+u[1]*g*.4,.85),n.uv.push(g*.5+.5,p),n.col.push(...d.map(y=>y*G(.42,1.12,p))),n.dat.push(se.paralela,.7,.35,v),n.ver.push(0)}n.idx.push(h,h+1,h+2,h+1,h+3,h+2,h+2,h+3,h+4)},_y={hojarasca:(n={})=>({base:{col:n.tierra||["#2a231a","#51432f","#645640"]},hondo:[-.003,.026],dibuja(e){let t=Bt(n.semilla||11),i=n.hojas||[{tipo:"simple",largo:.09,ancho:.5,beta:[.85,1]}],a=n.col||["#5b4a31","#8b744d","#6b5535","#a08d62","#574a34","#5f6238"],o=n.n||1500;Xi(e,t,90,(r,s,l)=>{let c=G(.06,.32,t())*ai*2.4;e.tubo([0,.5,1].map(u=>[r+B(l+u*.3)*c*u,s+I(l+u*.3)*c*u,.006+.004*t(),G(.0022,.001,u)]),5,{col:cn("#4b3a2a","#83705a",t()),dat:[se.tallo,0,.3,t()]})}),Xi(e,t,o,(r,s,l,c)=>{let u=i[_t(t()*i.length)],d=qe(a,t()),f=G(.75,1.25,t());e.con(Re([r,s,.004+c*.018],[B(l),I(l),(t()-.35)*.5],(t()-.5)*1.2,ai*f*(n.talla||1)),()=>sa(e,{...u,col:[d.map(m=>m*.7),d],nervio:"#6b5234",trans:.15,brillo:.25,clase:se.seco,sinPeciolo:!0,cae:t()*.9-.2,onda:.07},t,{fino:.4}))}),Xi(e,t,n.verde??260,(r,s)=>fd(e,t,r,s,.05*ai*G(1,2.4,t()),.007*ai*2,["#3c4d1f","#6f7d38"]))}}),pasto:(n={})=>({base:{col:["#1f2412","#39401f","#4c4a2a"]},hondo:[-.004,.03],dibuja(e){let t=Bt(n.semilla||21);Xi(e,t,n.n||9500,(i,a)=>fd(e,t,i,a,G(.09,.2,t())*ai,.0085*ai*1.5,t()<(n.seco??.12)?["#8d8148","#a99a5c"]:n.col||["#34481a","#56702a","#7b8f3f"])),Xi(e,t,n.trebol??260,(i,a,o)=>{for(let r=0;r<3;r++)e.con(Re([i,a,.016],[B(o+r*_e/3),I(o+r*_e/3),.15],0,.028*ai),()=>sa(e,{tipo:"simple",largo:1,ancho:.95,beta:[1.1,.35],col:["#3f5a24","#5f7f36"],sinPeciolo:!0,cae:.2},t,{fino:.4}))})}}),musgo:(n={})=>({base:{col:["#1c2110","#38401e","#4d4a2b"],tipo:"tierra",cubre:.7,musgo:"#4c5a26"},hondo:[-.004,.022],dibuja(e){let t=Bt(n.semilla||31),i=n.col||["#33451c","#52672a","#77863c"];Xi(e,t,5200,(a,o)=>fd(e,t,a,o,G(.02,.055,t())*ai,.011*ai,i,.8)),Xi(e,t,210,(a,o,r)=>e.con(Re([a,o,.008+t()*.01],[B(r),I(r),.12],(t()-.5)*.5,ai*G(.16,.34,t())),()=>sa(e,{tipo:"fronda",largo:1,ancho:.4,pinnas:11,folio:{n:0,ancho:.4},col:i,sinPeciolo:!0},t))),Xi(e,t,160,(a,o)=>ud(e,t,a,o,G(.006,.02,t())*ai*2,["#4d483c","#7a7362"]))}}),barro:(n={})=>({base:{col:n.col||["#3a2c1e","#6d5840","#84705a"],celdas:4},hondo:[-.006,.012],dibuja(e){let t=Bt(n.semilla||41);Xi(e,t,n.piedras??620,(i,a)=>ud(e,t,i,a,G(.004,.034,me(t(),4))*ai*2.4,n.piedra||["#5d5142","#93856f"])),Xi(e,t,n.varas??70,(i,a,o)=>{let r=G(.03,.14,t())*ai*2;e.tubo([[i,a,.002,.0012],[i+B(o)*r,a+I(o)*r,.003,7e-4]],4,{col:"#5b4a36",dat:[se.tallo,0,.3,t()]})})}}),grava:(n={})=>({base:{col:n.base||["#3b352b","#6e6453","#857b69"],celdas:5},hondo:[-.006,.02],dibuja(e){let t=Bt(n.semilla||51);Xi(e,t,n.n||1500,(i,a)=>ud(e,t,i,a,G(.007,.036,me(t(),2.2))*ai*2,n.col||["#5f574a","#a39a88"]))}})},Y0=(n,e,t,i)=>Wp(n,{..._y[e](t),px:i});function yy(n){let e=Bt(n),t=Float32Array.from({length:4096},e),i=(o,r)=>t[(o&63)<<6|r&63],a=(o,r)=>{let s=_t(o),l=_t(r),c=o-s,u=r-l,d=c*c*(3-2*c),f=u*u*(3-2*u);return G(G(i(s,l),i(s+1,l),d),G(i(s,l+1),i(s+1,l+1),d),f)};return(o,r,s=4)=>{let l=0,c=.5;for(let u=0;u<s;u++){l+=c*a(o,r);let d=o*1.62+r*1.18+7.3;r=r*1.62-o*1.18+3.1,o=d,c*=.5}return l}}function Qm(n,e=10,t=!1){let i=[],a=n.length,o=r=>t?n[(r%a+a)%a]:n[Ie(r,0,a-1)];for(let r=0;r<(t?a:a-1);r++){let[s,l,c,u]=[o(r-1),o(r),o(r+1),o(r+2)];for(let d=0;d<e;d++){let f=d/e,m=l.map((h,v)=>.5*(2*l[v]+((c[v]??0)-(s[v]??0))*f+(2*(s[v]??0)-5*l[v]+4*(c[v]??0)-(u[v]??0))*f*f+(3*l[v]-(s[v]??0)-3*(c[v]??0)+(u[v]??0))*f*f*f));i.push(m)}}return t||i.push([...n[a-1]]),i}var Sy=(n,e)=>e?[...n,n[0]]:n;function Z0(n,e,{malla:t=256,mapa:i=512,suelos:a}){let o=e.lado,r=t+1,s=new Float32Array(r*r),l=yy(e.semilla||1),c=i,u=new Float32Array(c*c).fill(99),d=new Float32Array(c*c).fill(99),f=new Float32Array(c*c).fill(0),m=(K,ce,Me,Ae)=>{for(let Pe=0;Pe<ce.length-1;Pe++){let[ye,Be,ke=Me]=ce[Pe],[dt,pt,Ht=Me]=ce[Pe+1],yt=((ft(ye,dt)-Ae)/o+.5)*c,kt=((Ue(ye,dt)+Ae)/o+.5)*c,$e=((ft(Be,pt)-Ae)/o+.5)*c,Sn=((Ue(Be,pt)+Ae)/o+.5)*c,$=dt-ye,Xt=pt-Be,Ft=$*$+Xt*Xt||1;for(let Lt=Ue(0,_t($e));Lt<=ft(c-1,Uo(Sn));Lt++)for(let Z=Ue(0,_t(yt));Z<=ft(c-1,Uo(kt));Z++){let ze=((Z+.5)/c-.5)*o,De=((Lt+.5)/c-.5)*o,Te=Ie(((ze-ye)*$+(De-Be)*Xt)/Ft),k=Gt(ze-ye-$*Te,De-Be-Xt*Te)-G(ke,Ht,Te);k<K[Lt*c+Z]&&(K[Lt*c+Z]=k)}}},h=(e.rios||[]).map(K=>Qm(K.puntos,12));h.forEach((K,ce)=>m(u,K,e.rios[ce].ancho||5,46));for(let K of e.lagos||[]){let ce=Bt(We(K.x*7+K.z*13+K.r)),Me=K.n??7;for(let Ae=0;Ae<Me;Ae++){let Pe=Ae*2.4+ce(),ye=Ae?K.r*G(.35,.72,ce()):0,Be=K.r*(Ae?G(.24,.46,ce()):.62),ke=[K.x+B(Pe)*ye*(K.e||1),K.z+I(Pe)*ye,Be];m(u,[ke,[ke[0]+.1,ke[1],Be]],Be,46)}}let v=e.bulto??1,p=(K,ce,Me)=>{let Ae=ce+(l(ce*.042+3,Me*.042+8,3)-.44)*17*v,Pe=Me+(l(ce*.042+40,Me*.042+21,3)-.44)*17*v;ce=Ae,Me=Pe;let ye=Ie((ce/o+.5)*c-.5,0,c-1.001),Be=Ie((Me/o+.5)*c-.5,0,c-1.001),ke=_t(ye),dt=_t(Be),pt=ye-ke,Ht=Be-dt;return G(G(K[dt*c+ke],K[dt*c+ke+1],pt),G(K[(dt+1)*c+ke],K[(dt+1)*c+ke+1],pt),Ht)},g=typeof e.veredas=="function"?e.veredas({rio:(K,ce)=>p(u,K,ce),ruido:l}):e.veredas||[],x=g.map(K=>Qm(K.puntos,10,K.cierra));x.forEach((K,ce)=>m(d,Sy(K,g[ce].cierra),g[ce].ancho||1.6,12));for(let K of e.claros||[])for(let ce=0;ce<c;ce++)for(let Me=0;Me<c;Me++){let Ae=((Me+.5)/c-.5)*o,Pe=((ce+.5)/c-.5)*o,ye=Gt(Ae-K.x,Pe-K.z)/(K.r*(.42+1.25*l(Ae*.035+3,Pe*.035+K.r,4)));f[ce*c+Me]=Ue(f[ce*c+Me],1-Ot(.7,1.1,ye))}let _=e.plano||[];function y(K,ce){let Me=Gt(K,ce)/(o*.5),Ae=p(u,K,ce),Pe=l(K*.011+5,ce*.011+9,4)-.47,ye=l(K*.034+1,ce*.034+2,3)-.44,Be=1.5+(e.ondula??9)*Pe+(e.menudo??2)*ye+(e.borde??34)*me(Ot(.5,1.02,Me),1.6)*(.55+1.1*l(K*.016+11,ce*.016+4,4));for(let ke of _)Be=G(Be,ke.y??1.2,1-Ot(ke.r*.7,ke.r*1.25,Gt(K-ke.x,ce-ke.z)));return Be=Ue(Be,.55+.5*ye),Be=G(.42+.35*ye,Be,Ot(.5,e.vega??34,Ae)),Ae<3&&(Be=G(-(e.hondo??1.9),Be,Ot(-6,2.2,Ae))),Be}for(let K=0;K<r;K++)for(let ce=0;ce<r;ce++)s[K*r+ce]=y((ce/t-.5)*o,(K/t-.5)*o);let M=(K,ce)=>{let Me=Ie((K/o+.5)*t,0,t-.001),Ae=Ie((ce/o+.5)*t,0,t-.001),Pe=_t(Me),ye=_t(Ae),Be=Me-Pe,ke=Ae-ye,dt=s[ye*r+Pe],pt=s[ye*r+Pe+1],Ht=s[(ye+1)*r+Pe],yt=s[(ye+1)*r+Pe+1];return Be+ke<1?dt+(pt-dt)*Be+(Ht-dt)*ke:yt+(Ht-yt)*(1-Be)+(pt-yt)*(1-ke)},S=(K,ce)=>Gt(M(K+1.5,ce)-M(K-1.5,ce),M(K,ce+1.5)-M(K,ce-1.5))/3,b=new Float32Array(r*r*3),E=new Int8Array(r*r*4),z=new Uint32Array(t*t*6),R=o/t;for(let K=0;K<r;K++)for(let ce=0;ce<r;ce++){let Me=K*r+ce,Ae=s[K*r+ft(t,ce+1)]-s[K*r+Ue(0,ce-1)],Pe=s[ft(t,K+1)*r+ce]-s[Ue(0,K-1)*r+ce],ye=1/Gt(Ae,2*R,Pe);b.set([(ce/t-.5)*o,s[Me],(K/t-.5)*o],Me*3),E.set([We(-Ae*ye*127),We(2*R*ye*127),We(-Pe*ye*127)],Me*4)}let D=0;for(let K=0;K<t;K++)for(let ce=0;ce<t;ce++){let Me=K*r+ce;z[D++]=Me,z[D++]=Me+r,z[D++]=Me+1,z[D++]=Me+1,z[D++]=Me+r,z[D++]=Me+r+1}let L=new St;L.setAttribute("position",new He(b,3)),L.setAttribute("normal",new He(E,4,!0)),L.setIndex(new He(z,1));let w=new Uint8Array(c*c*4),T=new Uint16Array(c*c);for(let K=0;K<c;K++)for(let ce=0;ce<c;ce++){let Me=K*c+ce,Ae=((ce+.5)/c-.5)*o,Pe=((K+.5)/c-.5)*o,ye=l(Ae*.12,Pe*.12,3)-.45;w[Me*4]=255*(1-Ot(-1,9,p(u,Ae,Pe)+ye*9)),w[Me*4+1]=255*Ie(1-Ot(-.7,1.5,p(d,Ae,Pe)+ye*2.4)),w[Me*4+2]=255*Ie(p(f,Ae,Pe)+ye*.3),w[Me*4+3]=255*Ot(.45,.85,S(Ae,Pe)+ye*.25),T[Me]=_s.toHalfFloat(M(Ae,Pe))}let A=64,C=new Uint8Array(A*A*4);for(let K=0;K<A;K++)for(let ce=0;ce<A;ce++){let Me=((ce+.5)/A-.5)*o,Ae=((K+.5)/A-.5)*o,Pe=[1,1,1],ye=1,Be=0;for(let ke of e.tintes||[]){let dt=Gt(ke.x,ke.z)||1,pt=(Me*ke.x+Ae*ke.z)/dt,Ht=ke.seca&&pt>dt?ft(Gt(Me-ke.x,Ae-ke.z),Kt(Me*ke.z-Ae*ke.x)/dt):Gt(Me-ke.x,Ae-ke.z),yt=1.6*(1-Ot(ke.r*.6,ke.r*1.5,Ht+(l(Me*.03,Ae*.03,3)-.45)*ke.r*.9));ye+=yt,Be=Ue(Be,yt/1.6*(ke.seca||0));for(let kt=0;kt<3;kt++)Pe[kt]+=yt*ke.c[kt]}C.set([...Pe.map(ke=>Ie(ke/ye*127.5,0,255)),Ie(Be)*255],(K*A+ce)*4)}let U=new An(C,A,A,Dn,pn);U.minFilter=U.magFilter=jt,U.needsUpdate=!0;let H=new An(w,c,c,Dn,pn),P=new An(T,c,c,Ja,qn);for(let K of[H,P])K.minFilter=K.magFilter=jt,K.needsUpdate=!0;let F=512,V=new An(new Uint8Array(F*F*4),F,F,Dn,pn);V.minFilter=V.magFilter=jt,V.needsUpdate=!0;function j(K,ce,Me){let Ae=new Float32Array(F*F*4);for(let ye of K)for(let Be of ye.lista){let ke=Ue(.75,ye.radio*Be.talla*F/o),dt=(Be.x/o+.5)*F-.5,pt=(Be.z/o+.5)*F-.5;for(let Ht=Ue(0,Uo(pt-ke));Ht<=ft(F-1,_t(pt+ke));Ht++)for(let yt=Ue(0,Uo(dt-ke));yt<=ft(F-1,_t(dt+ke));yt++){let kt=(Ht*F+yt)*4,$e=(1-Gt(yt-dt,Ht-pt)/(ke*1.25))*(ye.fuerza??.8),Sn=.8+.4*Be.azar;if(!($e<=0)){for(let $=0;$<3;$++)Ae[kt+$]+=$e*ye.col[$]*Sn;Ae[kt+3]+=$e}}}let Pe=V.image.data;for(let ye=0;ye<Ae.length;ye+=4){let Be=Ae[ye+3];if(Be>0)for(let ke=0;ke<3;ke++)Pe[ye+ke]=255*At(Ie(Ae[ye+ke]/Be));Pe[ye+3]=255*(1-No(-Be*1.15))}V.needsUpdate=!0,q.rangoM.value.set(ce,Me)}let Y=null;e.dibujo&&(Y=new ui(e.dibujo),Y.flipY=!1,Y.minFilter=qt,Y.anisotropy=4);let q={dibT:{value:Y},mataT:{value:V},rangoM:{value:new Xe(80,120)},mapaT:{value:H},ladoT:{value:o},escala:{value:new st(...e.escala||[4,4,4,5])},tinteT:{value:new Oe(...e.tinte||[1,1,1])},sombraT:{value:e.sotobosque??1},regionT:{value:U},verdorT:{value:new st(...e.verdor||[.05,.075,.025,0])},cespedT:{value:new Oe(...e.cesped?.sube||[1,1,1])},cespedC:{value:new Oe(...e.cesped?.col||[.05,.09,.02])},pradoT:{value:e.cesped?.prado??0},bosqueT2:{value:new Oe(...e.cesped?.hojarasca||[1,1,1])},marca:{value:new st(0,0,1,0)},marcaC:{value:new Oe("#ffd185")}};["bosqueT","claroT","pisadoT","rocaT"].forEach((K,ce)=>{q[K]={value:a[ce].color},q[K+"N"]={value:a[ce].normal}});let ee=Ai(new zi,Y?"terreno-plano":"terreno",q,[["#include <common>",`#include <common>
varying vec3 vMu;varying vec3 vNo;`],["#include <begin_vertex>","vec3 transformed=position;vMu=position;vNo=normal.xyz;"]],[["#include <common>",`#include <common>
${Oo}${mi}uniform vec3 ojo;uniform float lupa;uniform sampler2D mapaT,bosqueT,claroT,pisadoT,rocaT,bosqueTN,claroTN,pisadoTN,rocaTN;uniform sampler2D regionT,mataT${Y?",dibT":""};uniform vec2 rangoM;uniform float ladoT,sombraT;uniform vec4 escala,marca;uniform vec3 tinteT,marcaC;uniform vec4 verdorT;uniform vec3 cespedT,cespedC,bosqueT2;uniform float pradoT;varying vec3 vMu,vNo;
// Dos lecturas a distinta escala y giro: el tapete no se nota repetido desde el aire.
void lee(sampler2D c,sampler2D n,vec2 p,float e,float k,float lejos,out vec3 a,out vec3 r){vec2 u=p/e,w=mat2(.8,.6,-.6,.8)*p/(e*2.7)+.37;vec4 x=texture2D(c,u),y=texture2D(c,w);float q=mix(k,.62,lejos);a=mix(x.rgb*x.rgb,y.rgb*y.rgb,q);r=vec3(mix(texture2D(n,u).xy,texture2D(n,w).xy,q)*2.-1.,mix(dot(x.rgb,vec3(.33)),dot(y.rgb,vec3(.33)),q));}`],["#include <map_fragment>",`vec2 pT=vMu.xz;vec4 mT=texture2D(mapaT,pT/ladoT+.5);float dT=length(vViewPosition),lj=smoothstep(14.,70.,dT),nT=ru(pT*.21),nG=fb(pT*.035+3.),k1=smoothstep(.3,.7,ru(pT*.13+9.));
 vec3 a0,a1,a2,a3,r0,r1,r2,r3;lee(bosqueT,bosqueTN,pT,escala.x,k1,lj,a0,r0);lee(claroT,claroTN,pT,escala.y,k1,lj,a1,r1);lee(pisadoT,pisadoTN,pT,escala.z,k1,lj,a2,r2);lee(rocaT,rocaTN,pT,escala.w,k1,lj,a3,r3);
 // La mezcla respeta el relieve de cada tapete: las piedras asoman antes que la tierra.
 float cl=smoothstep(.28,.62,mT.b+(nG-.47)*1.1+(r1.z-r0.z)*.35),pi=smoothstep(.34,.80,mT.g*(.30+1.05*smoothstep(.30,.66,fb(pT*.16+31.)))+(r2.z-.4)*.45)*mix(.5,.26,lj),ro=smoothstep(.35,.65,mT.a+(r3.z-.4)*.6),hu=mT.r,sqT=0.;
 ${Y?"":`// Los desiertos muestran su arena: casi sin musgo ni hojarasca. Sus piedritas siguen a la vista.
 {sqT=texture2D(regionT,pT/ladoT+.5).a;cl*=1.-.85*sqT;pi=max(pi,sqT*(.72+.28*k1));if(sqT>.02){vec3 mA=textureLod(pisadoT,pT*.01,9.).rgb;mA*=mA;float oA=fb(pT*.05+70.),on=sin((pT.x*.55+pT.y*.84)*9.+fb(pT*.22)*16.);vec3 ar=mA*vec3(1.75,1.62,1.45)*mix(.88,1.10,smoothstep(.25,.75,oA))*(.94+.12*ru(pT*3.))*(1.+on*.07*(1.-smoothstep(12.,60.,dT)));{vec2 uA=pT/escala.z*1.7+.13,uB=mat2(.8,.6,-.6,.8)*pT/escala.z*.9;vec3 wL=vec3(.33);float f1=dot(texture2D(pisadoT,uA).rgb,wL)/max(dot(textureLod(pisadoT,uA,5.5).rgb,wL),.05),f2=dot(texture2D(pisadoT,uB).rgb,wL)/max(dot(textureLod(pisadoT,uB,5.5).rgb,wL),.05);float fA=clamp(f1*f2,.45,1.7);ar*=mix(1.,fA*fA,.9);float pG=ru(pT*9.)*ru(pT*23.+5.);ar*=1.-.42*smoothstep(.52,.66,pG)*(1.-lj)+.10*smoothstep(.3,.1,pG);}float qA=sqT*(.62+.3*smoothstep(.35,.6,oA));a2=mix(a2,ar,qA);r2.xy=mix(r2.xy,vec2(.55,.84)*cos((pT.x*.55+pT.y*.84)*9.+fb(pT*.22)*16.)*.22*(1.-lj),qA);}}`}${Y?"vec3 dj=texture2D(dibT,pT/ladoT+.5).rgb;float bo=(ru(pT*2.3)-.5)*mix(.34,.12,lj);cl=smoothstep(.36,.64,dj.g+bo+(r1.z-r0.z)*.2);pi=smoothstep(.40,.60,dj.r+bo*.5);ro=smoothstep(.36,.64,dj.b+bo*.7);float ce=(1.-cl)*(1.-pi)*(1.-ro),bp=smoothstep(.10,.42,dj.r+bo*.35)*(1.-pi);":""}
 float gv=smoothstep(.55,.95,hu+(r3.z-.4)*.5+(nT-.5)*.35);
 vec3 aT=mix(a0,a1,cl),rT=mix(r0,r1,cl);aT=mix(aT,a2,pi);rT=mix(rT,r2,pi);aT=mix(aT,a3*mix(.85,.42,gv),max(ro,gv*.85));rT=mix(rT,r3,max(ro,gv*.85));
 ${Y?`// El c\xE9sped se aclara hasta igualar a las briznas que crecen encima; la grava se asienta y su orilla es de tierra.
 aT=mix(aT,mix(aT*cespedT,cespedC*(.55+rT.z*1.5),.55),ce);aT*=mix(vec3(1.),bosqueT2,cl*(1.-pi)*(1.-ro));aT=mix(aT,a3*1.15,bp*.75);aT*=mix(1.,mix(.58,.86,smoothstep(.50,.80,dj.r)),pi);
 {// Flores silvestres en manchones: de lejos son motas de color, no manchas.
  float pr=smoothstep(.46,.66,fb(pT*.055+40.)),e1=ru(pT*2.1+7.),e2=ru(pT*.9+19.);vec3 cP=mix(vec3(.50,.40,.07),mix(vec3(.55,.54,.47),vec3(.40,.22,.42),step(.62,ru(pT*.06+11.))),step(.48,ru(pT*.045+3.)));aT=mix(aT,cP,ce*pr*smoothstep(.55,.95,e1*.65+e2*.35)*.34*lj*pradoT);}
 `:""}${Y?"aT*=mix(.90,1.12,smoothstep(.22,.74,nG))*mix(.95,1.05,nT)*(1.+.055*(1.-cl)*(1.-pi)*(1.-ro)*smoothstep(-.25,.25,sin(pT.x*.78+pT.y*.46))*(1.-smoothstep(50.,120.,dT)));":"aT*=mix(.74,1.30,smoothstep(.22,.74,nG))*mix(.88,1.12,nT);"}float gT=dot(aT,vec3(.3,.6,.1));aT=mix(vec3(gT),aT,.78);aT=mix(aT,aT*vec3(1.10,.98,.80),smoothstep(.4,.8,fb(pT*.013+20.))*.6);aT*=tinteT*texture2D(regionT,pT/ladoT+.5).rgb*2.;
 float mj=smoothstep(.30,.95,hu);aT*=mix(1.,.46,mj);
 vec4 ma=texture2D(mataT,pT/ladoT+.5);float lM=smoothstep(rangoM.x,rangoM.y,distance(vMu,ojo)*lupa),nM=ru(pT*1.9+ru(pT*.7)*1.4),nM2=ru(pT*4.7+5.);
 // Musgos y brotes que tapizan la tierra h\xFAmeda.
 {float vd=smoothstep(.40,.66,fb(pT*.075+11.)+(nM-.5)*.22)*verdorT.w*(1.-.9*sqT)*(1.-pi)*(1.-gv)*(1.-cl);aT=mix(aT,aT*.30+verdorT.rgb*mix(.55,1.25,nM*.5+nM2*.5)*mix(.35,1.75,smoothstep(.12,.62,rT.z)),vd);}
 // Bajo cada mata hay penumbra; de lejos la mata misma es color y volumen del suelo.
 aT*=1.-.42*ma.a*(1.-lM);float cM=lM*smoothstep(.18,.72,ma.a*1.15+(nM*.6+nM2*.4-.5)*.75);{vec3 vM=ma.rgb*ma.rgb;vM=mix(vec3(dot(vM,vec3(.3,.6,.1))),vM,.70);aT=mix(aT,vM*mix(.20,.66,nM*.55+nM2*.45)*mix(.55,1.6,smoothstep(.12,.62,rT.z)),cM*.9);}
 ${Y?"":`// Laderas secas: capas de roca de colores que siguen la altura, como en los ca\xF1ones.
 {float la=smoothstep(.10,.34,1.-vNo.y/length(vNo))*smoothstep(.15,.55,sqT);if(la>.01){float yE=vMu.y*.62+fb(pT*.045)*2.6,e1=ru(vec2(yE,7.)),e2=ru(vec2(yE*3.1,19.)),e3=ru(vec2(yE*.37,41.)),gE=dot(aT,vec3(.3,.6,.1));
  vec3 cE=mix(vec3(1.22,.80,.60),vec3(1.16,1.04,.86),smoothstep(.35,.65,e1));cE=mix(cE,vec3(1.02,.66,.54),smoothstep(.62,.8,e3));aT=mix(aT,mix(gE,.17,.55)*cE*mix(.72,1.25,e2)*mix(.86,1.12,ru(pT*.9)),la*.86);}}`}
 diffuseColor.rgb=aT;`],["#include <normal_fragment_begin>","float faceDirection=1.;vec3 nW=normalize(vNo);nW=normalize(nW+vec3(rT.x,0.,-rT.y)*mix(.95,.4,lj)+vec3(nM-.5,0.,nM2-.5)*cM*1.1);vec3 normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 irradiance+=ambiente(normal)*mix(1.,.72,(1.-cl)*(1.-pi)*sombraT);{vec3 HT=normalize(directLight.direction+geometryViewDir);reflectedLight.directDiffuse+=directLight.color*pow(max(dot(normal,HT),0.),60.)*mj*.05;}
 if(marca.w>.001){float dM=distance(vMu.xz,marca.xy)/marca.z;totalEmissiveRadiance+=marcaC*marca.w*(exp(-pow((dM-1.)*marca.z/max(.10,distance(vMu,ojo)*.010),2.)));}`]]),te=new et(L,ee);te.renderOrder=800,te.receiveShadow=!0,te.frustumCulled=!1,te.matrixAutoUpdate=!1;let be=K=>(ce,Me)=>p(K,ce,Me);return{malla:te,libera:()=>{L.dispose(),ee.dispose();for(let K of[H,P,U,V,Y])K?.dispose()},mata:j,altura:M,pendiente:S,rio:be(u),vereda:be(d),claro:be(f),rios:h,veredas:x,alturas:P,lado:o,ruido:l,uniforms:q}}var{PI:Yr,sin:Na,cos:ll,hypot:dd,sqrt:My,max:J0,min:e1,abs:wy}=Math,Xr=Yr*2,vi=26,po=8.4,jr=17.2,Ay={araucaria:[[-5.5,-4.5,.8],[2.5,-9.5,.64],[-11.5,1.5,.56],[21,-7,.4]],ginkgo:[[-1.5,-.5,.78],[10,-8,.6],[-20.5,-8.5,.52]],braquifilum:[[-8.5,-10,.62],[6.5,-3,.55],[-3,-21.3,.6],[12.5,-18,.5]],arborescente:[[-6.5,5,.95],[-10.5,7,.7],[1.5,3.4,.62],[12.2,.5,.8],[-12,-5.5,.85],[6.5,21.8,.4]]};function Ty(){let n=document.createElement("canvas");n.width=1024,n.height=512;let e=n.getContext("2d"),t=Bt(5),i=(o,r,s,l,c)=>{let u=dd(s-o,l-r),d=Math.atan2(l-r,s-o);e.save(),e.translate(o,r),e.rotate(d),e.beginPath(),e.moveTo(0,-c),e.bezierCurveTo(u*.2,-c*.35,u*.8,-c*.35,u,-c),e.bezierCurveTo(u+c,-c,u+c,c,u,c),e.bezierCurveTo(u*.8,c*.35,u*.2,c*.35,0,c),e.bezierCurveTo(-c,c,-c,-c,0,-c),e.fill(),e.stroke(),e.restore()};e.shadowColor="rgba(24,12,8,.9)",e.shadowBlur=12,e.fillStyle="#d2c199",e.strokeStyle="rgba(48,28,18,.7)",e.lineWidth=2.4,e.lineCap="round";let a=[];for(let o=0;o<=46;o++){let r=o/46;a.push([250+545*r,300-120*Na(Yr*e1(1,J0(0,(.3-r)/.3))*.5)-34*Na(Yr*r)+66*J0(0,r-.62)**1.3])}for(let o=5;o<25;o++){let[r,s]=a[o],l=(o-5)/20,c=74*Na(Yr*(.16+.74*l));e.lineWidth=7,e.strokeStyle="rgba(48,28,18,.8)";for(let u of[0,1])e.beginPath(),e.moveTo(r,s),e.quadraticCurveTo(r+13,s+c*.55,r-8+t()*5,s+c),u&&(e.lineWidth=4.4,e.strokeStyle="#cdbb92"),e.stroke()}e.strokeStyle="rgba(48,28,18,.85)",e.lineWidth=2,a.forEach(([o,r],s)=>{let l=s/46,c=10.5*Na(Yr*(.1+.62*(1-l)+.1))+1.5,u=a[e1(46,s+1)],d=Math.atan2(u[1]-r,u[0]-o);e.save(),e.translate(o,r),e.rotate(d),e.beginPath(),e.roundRect(-5,-c*.6,9.5,c*1.2,3),e.fill(),e.stroke(),s>3&&s<36&&(e.beginPath(),e.moveTo(-2,-c*.6),e.lineTo(5,-c*1.75),e.lineTo(8,-c*1.6),e.lineTo(4,-c*.5),e.fill(),e.stroke()),e.restore()}),i(a[24][0],a[24][1]+10,556,372,9),i(556,372,520,432,7),i(520,432,566,446,5),i(a[26][0]-14,a[26][1]+4,590,356,8),i(a[7][0],a[7][1]+26,318,372,6),i(318,372,352,414,5),e.save(),e.translate(a[0][0]-6,a[0][1]-4),e.rotate(-.35),e.beginPath(),e.moveTo(6,-17),e.bezierCurveTo(-22,-30,-58,-20,-84,-2),e.bezierCurveTo(-88,6,-78,9,-70,8),e.lineTo(-20,10),e.bezierCurveTo(-4,14,10,6,6,-17),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-6,17),e.bezierCurveTo(-34,22,-60,20,-78,14),e.lineTo(-76,21),e.bezierCurveTo(-50,30,-18,30,2,24),e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(48,28,18,.9)";for(let[o,r,s,l]of[[-18,-9,7,8],[-40,-6,8,6],[-64,-3,4,3]])e.beginPath(),e.ellipse(o,r,s,l,0,0,Xr),e.fill();e.fillStyle="#e9ddc0";for(let o=0;o<9;o++)e.beginPath(),e.moveTo(-72+o*6,8),e.lineTo(-69+o*6,15),e.lineTo(-67+o*6,8),e.fill();return e.restore(),n}var Ey=`float o=(rp(vec2(w*9.,3.),9.)-.5)*2.4+(rp(vec2(w*43.,9.),43.)-.5)*.7,y=vH+o,ma=fp(vec2(w*72.,y*1.25),72.),mi=fp(vec2(w*230.,h*3.1),230.),gr=rp(vec2(w*620.,h*9.),620.),li=rp(vec2(w*26.,y*7.),26.);
 // Suelo vivo, arcilla roja, limo verdoso, arenisca, grava de un r\xEDo antiguo y lodo oscuro.
 vec3 q=vec3(.052,.036,.024);q=mix(q,vec3(.150,.074,.046),smoothstep(.9,1.9,y));q=mix(q,vec3(.124,.122,.092),smoothstep(3.9,4.25,y));q=mix(q,vec3(.160,.070,.052),smoothstep(5.6,5.95,y));q=mix(q,vec3(.300,.220,.135),smoothstep(8.4,8.75,y));q=mix(q,vec3(.108,.068,.060),smoothstep(11.2,11.6,y));q=mix(q,vec3(.060,.046,.044),smoothstep(13.4,16.,y));
 float ar=smoothstep(8.4,8.8,y)*smoothstep(11.4,11.,y);
 alb=q*mix(.58,1.44,ma)*mix(.70,1.30,mi)*mix(.84,1.16,gr)*mix(1.,mix(.80,1.16,li),.35+.65*ar);
 // Grietas del lodo que se sec\xF3 al sol hace millones de a\xF1os.
 float gi=abs(fp(vec2(w*96.,h*.85),96.)-.47);alb*=1.-.45*smoothstep(.012,.0,gi)*(1.-ar)*smoothstep(1.6,2.6,y);
 vec4 pi=piedras(vec2(w*150.,h*.92),150.);float en=smoothstep(11.1,11.7,y)*smoothstep(13.4,12.8,y);alb=mix(alb,vec3(.25,.19,.145)*mix(.55,1.35,pi.y)*(1.+.35*pi.w)*mix(.75,1.2,mi),smoothstep(1.,.86,pi.x)*step(mix(.90,.25,en),pi.z)*smoothstep(1.2,2.2,y));`;async function t1(n,{q:e,pausa:t,ligeros:i}){globalThis.MESO_LIGEROS=i;let a=new sn,o=X0(a,n,{sombra:e.sombra,reflejos:!1,neblina:[1e6,2e6]}),r=[];o.bov.malla.visible=!1,o.pon({hora:10,azimut:-52,era:1,agua:0,dorado:.18});for(let[P,F]of[["hojarasca",{tierra:["#2b2219","#55422f","#6a543c"],n:900,verde:0}],["musgo",{}],["barro",{}],["grava",{}]])r.push(Y0(n,P,F,e.suelo)),await t();let s=Array.from({length:28},(P,F)=>{let V=F/28*Xr;return[jr*Na(V),jr*ll(V)]}),l=Z0(n,{lado:58,semilla:23,ondula:0,menudo:5,borde:0,bulto:.22,vega:7,hondo:1.4,lagos:[{x:6.4,z:5.6,r:5.4,n:6}],plano:[{x:-4,z:-5,r:9,y:2.3}],veredas:[{puntos:s,cierra:!0,ancho:1.5}],claros:[{x:-14,z:12,r:15},{x:16,z:-8,r:15},{x:3,z:15,r:9},{x:-12,z:-12,r:12}],verdor:[.045,.075,.022,.85],sotobosque:.6,escala:[3.6,3.4,3.2,3.6]},{suelos:r,malla:160,mapa:256});await t();let c=A0(l,{R:vi,cy:po,capas:Ey,dibujo:Ty()}),u=H0(l,o,{fondo:"#2c3a24"});a.add(c.suelo,c.cuerpo,u);let d=q0(a,n,{px:64}),f=Bt(41),m=[],h=(P,F,V=1)=>{let j=W0(n,P,{px:e.px,corte:e.px,variantes:V}),Y=d.siembra(j,F,{lejos:!1,alcance:4e3,celda:60});return Y.crece.fill(1),E0(Y)},v=(P,F,V,j={})=>({x:P,z:F,y:l.altura(P,F)-.05,giro:f()*Xr,talla:V,azar:f(),v:Math.floor(f()*4),...j});for(let[P,F]of Object.entries(Ay)){h(Da[P],F.map(([V,j,Y])=>v(V,j,Y)),e.variantes).id=P;for(let[V,j]of F)m.push([V,j,1.1]);await t()}let p=(P,F,V,j)=>{let Y=[];for(let q=0;q<P*14&&Y.length<P;q++){let ee=f()*Xr,te=23.2*My(f()),be=te*Na(ee),de=te*ll(ee),K=wy(te-jr);l.altura(be,de)<.12||!j(be,de,te,K)||m.some(([ce,Me,Ae])=>dd(ce-be,Me-de)<Ae*F)||Y.some(ce=>dd(ce.x-be,ce.z-de)<F*.8)||Y.push(v(be,de,V[0]+(V[1]-V[0])*f()))}return Y},g=e.hierba;for(let[P,F,V,j,Y]of[["williamsonia",9,2.6,[.7,1.05],(q,ee,te,be)=>be>2.5],["cicadeoidea",10,1.9,[.7,1.15],(q,ee,te,be)=>be>2.2],["nilsonia",44*g,1.05,[.8,1.3],(q,ee,te,be)=>be>1.7],["coniopteris",190*g,.7,[.8,1.5],(q,ee,te,be)=>be>1.5],["cladophlebis",330*g,.5,[.8,1.4],(q,ee,te,be)=>be>1.1],["equisetites",34,.8,[.7,1.1],(q,ee)=>l.altura(q,ee)<.62]]){let q=p(Math.round(F),V,j,Y);q.length&&(h(Da[P],q).id=P),await t()}h(Da.leno,[v(9.5,11.6,1.1,{giro:.5}),v(-15,13.5,.9,{giro:2.2})]).id="leno",h(Da.roca,[[12.5,7,.9],[2.4,11.8,.6],[13.2,9.2,.55],[-1.5,8.2,.7],[-14,-13.5,1.1],[.6,12.6,.35]].map(([P,F,V])=>v(P,F,V))).id="roca",d.limpia(),await t();let x=eo(vi,{tono:.4}),_=Qa(vi,"#e3a552",{hor:"#f2d3a0",cen:"#6f9fb4",aire:.78,piso:-po/vi}),y=to({R:vi,cy:po,n:280,colores:["#8fae4a","#c9a24a","#a8572e","#d9c06a"],piso:l.altura}),M=T0({R:vi,n:70,piso:(P,F)=>J0(0,l.altura(P,F))});x.position.y=_.position.y=po,a.add(x,_,y.o,M.o);let S={},b=jr*Xr,E=async()=>{let P=q=>Array.from({length:q},(ee,te)=>{let be=-te/q*Xr;return[jr*Na(be),jr*ll(be)]}),F=(q,ee)=>{q.s=ee;for(let te of q.ind)te.s=ee-te.gap,te.rumbo=null},V=await Qf(a,l,{n:1,tallas:[1.04]},{id:"brachiosaurus",length:22,legs:4},P(40),{aniso:4});F(V,b*.885),S.brachiosaurus=V,await t();let j=await Qf(a,l,{n:2,tallas:[1,.52]},{id:"stegosaurus",length:9,legs:4},P(40),{aniso:4}),Y=j.ind[1];Y.gap=6.4,Y.lado=Y.ladoA=1.7,F(j,b*1.125),S.stegosaurus=j};function z(){let P=S.brachiosaurus,F=S.stegosaurus;if(!(!P||!F))for(let[V,j,Y]of[[P,F,17],[F,P,13]])((j.s-V.s)%b+b)%b<Y+3&&(V.estado="quieta",V.t=0,V.dura=4)}let R=new W,D=new W(0,po*.4,0),L=new W,w=new W,T=new Si,A=9,C=0,U=0,H=9;return{S:a,R:vi,cy:po,nev:y,M:S,B:d,G:l,animales:E,antes({dt:P,t:F,C:V,cambia:j,ojo:Y,giro:q,noche:ee,r:te,dpr:be,quieto:de}){let K=10+10.4*ee;o.pon({hora:K,azimut:-52+q*180/Yr-48*ee,dorado:.18}),C0(o,ee,1.7),R.set(-o.dir.x/o.dir.y,0,-o.dir.z/o.dir.y),c.sol(o),a.environmentIntensity=3.2+ee*3.6,j&&(A=q,d.reparte(V,R,null)),U=J0(0,U-P),L.copy(V.position).sub(D).setLength(vi*.98).add(D),z();for(let ce of Object.values(S))ce.actualiza?.(de&&C++>9?0:P,Y,()=>!0,{atento:U>0?L:null});(H+=P)>(te>200?0:.09)&&(H=0,o.sigue(D,vi*.95)),_.userData.u.noche.value=ee,_.userData.u.rp.value=te*be,_.userData.u.t.value=de?0:F,x.rotation.y=q,y.u.px.value=te*.05*be,y.u.luz.value.setScalar(1.5-1.15*ee),y.mueve(P,F),M.u.t.value=F,M.u.noche.value=ee,M.u.px.value=te*.05*be},paso(){let P=S.brachiosaurus?.ind[0];return P?Math.atan2(P.x,P.z):null},mira:(P=3)=>U=P,llama(P){let F=S[P];F?.ind&&F.ruge(F.ind[0])},agita:P=>y.agita(P),ancla(P,F=w){let V=S[P];if(V?.ind){let Y=V.ind[0];return P==="stegosaurus"?F.set(Y.x,Y.y+Y.alto*.86,Y.z):(Y.an.cabeza(F),F)}let j=d.grupos.find(Y=>Y.id===P);return j?F.set(j.x[0],j.y[0]+j.alto*j.t[0]*.8,j.z[0]):P==="fosil"?F.set(vi*.75*Na(A+.1),po-vi*.62,vi*.75*ll(A+.1)):null},tapa(P,F,V){let j=4.4*vi;T.origin.set(j*.98*Na(V),po+j*.2,j*.98*ll(V)),T.direction.copy(F).sub(T.origin);let Y=T.direction.length();T.direction.divideScalar(Y);let q=d.toca(T,null,{chicas:!1,vale:ee=>ee.id!==P});return!!q&&q.t<Y-1},toca(P,F){let V=null;for(let[Y,q]of Object.entries(S)){let ee=q.toca?.(P,()=>F);ee&&(!V||ee.t<V.t)&&(V={t:ee.t,id:Y,q:ee.q,m:q})}let j=d.toca(P,null,{chicas:!1});return j&&(!V||j.t<V.t-6)?{id:j.g.id,planta:!0}:(V&&V.m.ruge(V.q),V&&{id:V.id,animal:!0})}}}var{PI:K0,sin:Zo,cos:cl,sqrt:Cy,max:pd,min:hd,acos:Ry,exp:gA,abs:vA}=Math,Ua=K0/180,$0=(n,e,t=1)=>new W(t*cl(n*Ua)*Zo(e*Ua),t*Zo(n*Ua),t*cl(n*Ua)*cl(e*Ua)),n1=[19.4,-99.1,10,20.7,-103.3,5,25.7,-100.3,5,40.7,-74,10,34,-118.2,9,41.9,-87.6,7,29.8,-95.4,6,32.8,-96.8,6,33.7,-84.4,5,25.8,-80.2,5,43.7,-79.4,6,45.5,-73.6,4,37.8,-122.4,6,47.6,-122.3,4,49.3,-123.1,3,39.7,-105,4,33.4,-112.1,4,42.4,-71.1,5,38.9,-77,5,14.6,-90.5,3,9.9,-84.1,2,9,-79.5,2,23.1,-82.4,3,18.5,-69.9,3,4.7,-74.1,6,6.2,-75.6,3,10.5,-66.9,4,-.2,-78.5,3,-2.2,-79.9,3,-12,-77,6,-16.5,-68.1,2,-23.6,-46.6,10,-22.9,-43.2,8,-19.9,-43.9,4,-15.8,-47.9,4,-12.9,-38.5,3,-8,-34.9,3,-3.7,-38.5,3,-30,-51.2,3,-34.6,-58.4,8,-34.9,-56.2,2,-33.4,-70.7,5,-31.4,-64.2,2,51.5,-.1,8,53.5,-2.2,4,48.9,2.4,8,45.8,4.8,3,43.3,5.4,3,40.4,-3.7,6,41.4,2.2,5,38.7,-9.1,3,52.4,4.9,5,50.9,4.4,4,51.2,6.8,6,52.5,13.4,5,48.1,11.6,4,53.6,10,3,45.5,9.2,5,41.9,12.5,5,40.9,14.3,4,48.2,16.4,4,47.5,19,3,50.1,14.4,3,52.2,21,4,59.3,18.1,3,59.9,10.8,2,55.7,12.6,3,60.2,24.9,2,59.9,30.3,5,55.8,37.6,9,56.3,44,2,56.8,60.6,3,55,82.9,3,50.5,30.5,4,44.4,26.1,3,38,23.7,4,41,29,8,39.9,32.9,4,30,31.2,9,31.2,29.9,4,36.8,3.1,3,33.6,-7.6,4,36.8,10.2,2,14.7,-17.4,3,5.6,-.2,3,6.5,3.4,8,9.1,7.4,3,12,8.5,3,-4.3,15.3,5,-8.8,13.2,4,9,38.7,4,-1.3,36.8,4,-6.8,39.3,3,-26.2,28,6,-33.9,18.4,4,-29.9,31,3,15.6,32.5,3,24.7,46.7,5,21.5,39.2,4,25.2,55.3,5,33.3,44.4,5,35.7,51.4,7,32.1,34.8,3,33.9,35.5,2,41.3,69.3,3,43.2,76.9,2,34.5,69.2,3,31.5,74.3,6,24.9,67,8,28.6,77.2,10,19.1,72.9,10,22.6,88.4,8,13.1,80.3,6,13,77.6,6,17.4,78.5,6,23,72.6,5,23.8,90.4,8,6.9,79.9,2,16.8,96.2,3,13.8,100.5,7,10.8,106.7,6,21,105.9,5,3.1,101.7,5,1.3,103.8,6,-6.2,106.8,10,-7.3,112.7,4,14.6,121,9,25,121.5,5,22.3,114.2,8,23.1,113.3,9,31.2,121.5,10,30.3,120.2,5,32.1,118.8,5,39.9,116.4,10,39.1,117.2,6,30.6,114.3,6,29.6,106.6,6,30.7,104.1,6,34.3,108.9,5,41.8,123.4,5,45.8,126.5,4,36.1,120.4,5,43.8,87.6,2,37.6,127,9,35.2,129.1,4,39,125.8,2,35.7,139.7,11,34.7,135.5,8,35.2,136.9,6,33.6,130.4,4,43.1,141.3,3,43.1,131.9,2,-33.9,151.2,5,-37.8,145,5,-27.5,153,3,-32,115.9,3,-34.9,138.6,2,-36.8,174.8,2,21.3,-157.9,1],Py=[[19.2,-96.1,51.9,4.5],[19.1,-104.3,34,-118.2],[-24,-46.3,31.2,121.5],[26.5,50.2,1.3,103.8],[31.2,121.5,34,-118.2],[1.3,103.8,51.9,4.5],[-23.6,-70.4,31.2,121.5],[40.7,-74,51.5,-.1],[-33.9,151.2,35.7,139.7],[6.5,3.4,41.4,2.2],[-34.6,-58.4,19.2,-96.1],[19.4,-99.1,40.4,-3.7]];function Iy(){let t=document.createElement("canvas");t.width=1024,t.height=512;let i=t.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,1024,512),i.globalCompositeOperation="lighter";let a=7,o=()=>(a=a*16807%2147483647)/2147483647,r=(l,c,u,d)=>{let f=(c+180)/360*1024,m=(90-l)/180*512,h=1/pd(.3,cl(l*Ua));i.save(),i.translate(f,m),i.scale(h,1);let v=i.createRadialGradient(0,0,0,0,0,u);v.addColorStop(0,`rgba(255,236,205,${d})`),v.addColorStop(.35,`rgba(255,196,120,${d*.42})`),v.addColorStop(1,"rgba(255,170,90,0)"),i.fillStyle=v,i.fillRect(-u,-u,u*2,u*2),i.restore()};for(let l=0;l<n1.length;l+=3){let[c,u,d]=n1.slice(l,l+3);r(c,u,1.5+d*.42,.95);for(let f=0;f<d*5;f++){let m=o()*K0*2,h=(.5+d*.42)*o()**.7*1.5;r(c+Zo(m)*h,u+cl(m)*h,.7+o()*.7,.16+.4*o())}}let s=new ui(t);return s.colorSpace=nn,s.wrapS=hn,s.minFilter=qt,s.anisotropy=4,s}var i1=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n});function a1(n,e){let t=new gn(n);return e&&(t.colorSpace=nn),t.wrapS=hn,t.minFilter=qt,t.anisotropy=8,t.needsUpdate=!0,t}var Ly=`varying vec2 v;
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
 gl_FragColor=vec4(vec3(a),1.);}`;function Dy(n,e){let t=new Zt(e,e/2,{depthBuffer:!1,generateMipmaps:!0,minFilter:qt,wrapS:hn,anisotropy:8}),i=new sn,a=new et(new vn(2,2),new Et({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ly}));return a.frustumCulled=!1,i.add(a),n.setRenderTarget(t),n.render(i,new Bn(-1,1,1,-1,0,1)),n.setRenderTarget(null),a.geometry.dispose(),a.material.dispose(),t.texture}async function o1(n,e,{nubesPx:t=2048}={}){let[i,a]=await Promise.all([i1(e.tierra),i1(e.relieve)]),o=new sn,r=1,s=.745,l=new dn,c=new dn;o.add(new Eo("#8fb0d8",.5));let u=new ea("#fff1dc",4.2);u.position.set(-2.2,2.6,2.6),o.add(u);let d={dia:{value:a1(i,!0)},rel:{value:a1(a)},luz:{value:Iy()},nub:{value:Dy(n,t)},sol:{value:new W},noche:{value:0},t:{value:0},sale:{value:0},giroN:{value:0}},f=new Et({uniforms:d,vertexShader:"varying vec3 vL,vW,vV;varying vec2 vU;void main(){vL=normalize(position);vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=normalize(mat3(modelMatrix)*vL);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vL,vW,vV;varying vec2 vU;uniform sampler2D dia,rel,luz,nub;uniform vec3 sol;uniform float noche,t,sale;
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
 float f=pow(1.-max(dot(n,v),0.),2.6);c+=vec3(.16,.42,1.)*f*mix(.12,1.25,d);gl_FragColor=vec4(c*sale,1.);}`}),m=new et(new On(s,128,96).rotateY(-K0/2),f),h=new et(new On(s*1.075,96,64),new Et({side:en,transparent:!0,depthWrite:!1,...Ti,uniforms:d,vertexShader:"varying vec3 vW,vV;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 vW,vV;uniform vec3 sol;uniform float sale;void main(){float k=max(0.,-dot(normalize(vW),normalize(vV)));float a=pow(smoothstep(0.,.37,k),2.4);float d=smoothstep(-.35,.45,dot(normalize(vW),sol));gl_FragColor=vec4(mix(vec3(.10,.22,.62),vec3(.24,.56,1.),d)*a*mix(.16,1.1,d)*sale,1.);}"})),v=[],p=[],g=[],x=[],_=0;Py.forEach(([P,F,V,j],Y)=>{let q=$0(P,F),ee=$0(V,j),te=Ry(pd(-1,hd(1,q.dot(ee)))),be=56,de=new W,K=new W,ce=new W,Me=(Ae,Pe)=>{let ye=Zo(te),Be=Zo((1-Ae)*te)/ye,ke=Zo(Ae*te)/ye;return Pe.copy(q).multiplyScalar(Be).addScaledVector(ee,ke).normalize().multiplyScalar(s*(1.004+.075*Zo(K0*Ae)*hd(1,te*.9)))};for(let Ae=0;Ae<=be;Ae++){let Pe=Ae/be;Me(Pe,de),Me(hd(1,Pe+.01),K),ce.copy(K).sub(Me(pd(0,Pe-.01),new W)).normalize();for(let ye of[-1,1])v.push(de.x,de.y,de.z),p.push(ce.x,ce.y,ce.z),g.push(Pe,ye,Y*.377,te);if(Ae<be){let ye=_+Ae*2;x.push(ye,ye+1,ye+2,ye+2,ye+1,ye+3)}}_+=(be+1)*2});let y=new St;y.setAttribute("position",new He(new Float32Array(v),3)),y.setAttribute("lado",new He(new Float32Array(p),3)),y.setAttribute("dato",new He(new Float32Array(g),4)),y.setIndex(x);let M=new et(y,new Et({side:2,transparent:!0,depthWrite:!1,...Ti,uniforms:d,vertexShader:"attribute vec3 lado;attribute vec4 dato;varying vec4 vD;varying float vF;void main(){vD=dato;vec4 w=modelMatrix*vec4(position,1.);vec3 z=normalize(cross(normalize(mat3(modelMatrix)*lado),normalize(w.xyz-cameraPosition)));w.xyz+=z*dato.y*.0040;vF=smoothstep(-.02,.22,dot(normalize(mat3(modelMatrix)*position),normalize(cameraPosition)));gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec4 vD;varying float vF;uniform float t,sale,noche;void main(){float v=.075/max(.5,vD.w),k=fract(vD.x-t*v-vD.z),c=pow(k,9.),o=1.-vD.y*vD.y;float b=(.055+c*1.25)*o*o;b*=smoothstep(0.,.03,vD.x)*smoothstep(1.,.97,vD.x);gl_FragColor=vec4(mix(vec3(1.,.66,.26),vec3(1.,.84,.50),c)*b*vF*sale*mix(.55,1.25,noche),1.);}"}));M.frustumCulled=!1,l.add(m,M),c.add(l),c.rotation.z=-23.4*Ua;let S=new xn({color:"#d7ac60",roughness:.24,metalness:1}),b=new et(new wa(s*1.115,.0125,14,200),S),E=new et(new wa(s*1.115,.0195,6,200),S);E.scale.z=.35;let z=P=>{let F=new et(new ei(.011,.011,s*.13,12),S);F.position.y=P*s*1.055;let V=new et(new On(.021,20,14),S);V.position.y=P*s*1.142,c.add(F,V)};z(1),z(-1),c.add(b,E);let R=new et(new ei(.02,.034,.05,24),S);R.position.y=-s*1.115+.01;let D=new et(new ei(.115,.15,.03,64),S);D.position.y=-.785;let L=eo(r,{tapa:"#0d1a33"}),w=Qa(r,"#4f9dff",{estrellas:1}),T=to({R:r,cy:0,n:300,colores:["#ffd98a","#fff3cf","#ffc55c","#bfe0ff"],forma:1});o.add(c,R,D,L,w,T.o),l.add(h);let A=new W(-.62,.46,.64).normalize(),C=new W(.8,.3,-.62).normalize(),U=new W,H=new W;return{S:o,R:r,cy:0,fija:!0,nev:T,antes({dt:P,t:F,giro:V,noche:j,crece:Y,r:q,dpr:ee,quieto:te}){l.rotation.y=-V,d.t.value=te?0:F,d.noche.value=j,d.sale.value=Y*Y*(3-2*Y),d.sol.value.copy(A).lerp(C,j).normalize(),u.position.copy(d.sol.value).multiplyScalar(4),u.intensity=4.2-2.4*j,o.environmentIntensity=1.15-.75*j,w.userData.u.noche.value=j,w.userData.u.rp.value=q*ee,w.userData.u.t.value=d.t.value,T.u.px.value=q*.05*ee,T.mueve(P,F)},agita:P=>T.agita(P),lugar(P,F,V){return c.updateMatrixWorld(!0),l.localToWorld(V.copy($0(P,F,s*1.01)))},frente(P,F,V){return U.copy($0(P,F)).transformDirection(l.matrixWorld).dot(H.copy(V.position).normalize())},toca(P){let F=P.origin,V=P.direction,j=F.dot(V),Y=j*j-F.dot(F)+s*s;if(Y<0)return null;let q=l.worldToLocal(U.copy(V).multiplyScalar(-j-Cy(Y)).add(F)).normalize();return{la:Math.asin(q.y)/Ua,lo:Math.atan2(q.x,q.z)/Ua}}}}var Fn=[se.piel,.1,.75,.5],Ct=[se.piel,.05,.35,.5],Zr=[se.piel,.5,.65,.4],Ut=[se.tallo,0,.25,.5],Ny=({w:n=.9,e=1,hunde:t=0,punta:i=0,hombro:a=0,n:o=0,hondo:r=.1,cintura:s=0})=>(l,c)=>{let u=I(xe*Ie(l)),d=n*.5*me(Ue(0,u),e)*(1+a*(l-.5)*2)*(1-s*me(I(xe*Ie(l*1.5-.55)),2))*(o?1-r*(1-me(Kt(I(c*o/2)),.7)):1);return[d,-.5*B(xe*l)-(l>.5?t:-i)*Math.exp(-me(d/(n*.17),2))]},Uy=(n,e,t=.5)=>(i,a)=>cn(n,e,Ie(t+.42*I(i*_e+.6)+(a-.5)*.7));function oi(n,e,t,i,a){return{tipo:"C\xE1psula",talla:e,n,hondo:.26,piel:(o,r)=>cn(qe(t,Ie(r*.8+.1)),"#3d3320",.55*me(1-Kt(I(o*xe*n)),6)),dat:Ct,corte:"ancho",gajos:n,capas:[["Pericarpio",1,t[1]],[n+" c\xE1maras con semillas",.86,["#e3dcb0","#f0e9c6"]]],pared:t[2],centro:.1,ancha:.12,semillas:{n:a.pocas?3:a.fino?220:42,r:a.pocas?[.45,.45]:[.22,.74],a:a.pocas?.12:a.fino?.008:.034,b:a.pocas?.12:a.fino?.011:.028,col:i},...a}}var Fy={mango:{tipo:"Drupa",talla:.12,w:.72,e:.86,hombro:.12,chata:.8,piel:Uy("#e0a526","#c4452c",.42),dat:Fn,corte:"largo",capas:[["Exocarpo",1,"#c9632b"],["Mesocarpo",.95,["#f6a21d","#ffb93b"]],["Endocarpo (hueso)",{x:0,y:-.01,a:.15,b:.36},"#d9bd86"],["Semilla",{x:0,y:0,a:.085,b:.26},"#efe3c6"]]},aguacate:{tipo:"Baya de una semilla",talla:.12,w:.66,e:.8,hombro:-.34,piel:["#1d2a15","#33401f"],dat:Ct,corte:"largo",capas:[["Exocarpo",1,"#243017"],["Mesocarpo",.95,["#ecdf7c","#b9c653"]],["Semilla",{x:0,y:-.16,a:.185,b:.205,sale:.17},"#7a4a2b"]]},manzana:{tipo:"Pomo",talla:.08,w:1.08,e:.72,hunde:.17,punta:.09,hombro:.1,piel:(n,e)=>cn("#a8121a","#dfae48",Ie(.62*me(.5+.5*I(n*_e+.6),3)+.16*me(.5+.5*I(n*90),2))),dat:Fn,corte:"largo",capas:[["Exocarpo",1,"#b8222a"],["Hipantio (lo que se come)",.965,["#fbf3d9","#f3e6b8"]],["Mesocarpo",.4,"#efe0ae"],["Endocarpo (coraz\xF3n)",.3,"#dfcb90"]],semillas:{en:[[-.075,0],[.075,0]],a:.036,b:.07,col:"#4c2817"}},naranja:{tipo:"Hesperidio",talla:.08,w:1,e:1,hunde:.03,piel:["#ec7a12","#f79a24"],dat:[se.piel,.1,.55,.9],corte:"ancho",gajos:10,capas:[["Exocarpo (flavedo)",1,"#ef8a1c"],["Mesocarpo (albedo)",.94,"#fbf3df"],["Endocarpo: gajos con jugo",.84,["#f58a17","#ffb443"]]],pared:"#fdeecb",centro:.11},jitomate:{tipo:"Baya",talla:.07,w:1.12,e:.8,hunde:.1,punta:.03,n:5,hondo:.05,piel:["#c4160f","#e8391f"],dat:Fn,corte:"ancho",gajos:5,capas:[["Exocarpo",1,"#c4190f"],["Mesocarpo",.965,["#e2442a","#ec6a45"]],["L\xF3culos con semillas",.76,["#d9531f","#e88a35"]]],pared:"#ee7853",ancha:.17,centro:.3,semillas:{gajo:3,r:[.44,.62],a:.028,b:.042,col:"#f0d9a0"},caliz:5},chile:{tipo:"Baya hueca",talla:.1,w:.36,e:.62,hombro:.5,punta:-.02,piel:["#2f6a22","#3f8a2c","#b3231a"],dat:Fn,corte:"largo",capas:[["Exocarpo",1,"#3c7d2a"],["Mesocarpo",.93,"#8fbf58"],["Cavidad",.7,"#dfe8b4"]],placenta:!0,caliz:5},calabaza:{tipo:"Pep\xF3nide",talla:.28,w:1.36,e:.72,hunde:.12,punta:.06,n:12,hondo:.15,piel:["#c26a1c","#e08a2a","#d6812a"],dat:Ct,corte:"ancho",capas:[["Exocarpo (c\xE1scara)",1,"#d17a22"],["Mesocarpo",.95,["#f2a02c","#f8b94c"]],["Endocarpo fibroso",.6,["#e98f22","#f3ad45"]]],semillas:{n:26,r:[.3,.5],a:.032,b:.06,col:"#f7ecc9"},rabo:.05},cereza:{tipo:"Drupa",talla:.022,w:1.06,e:.9,hunde:.12,piel:["#8d0f1f","#c21d30"],dat:Fn,corte:"largo",capas:[["Exocarpo",1,"#8f1020"],["Mesocarpo",.95,["#c8243a","#d94a54"]],["Endocarpo (hueso)",{x:0,y:0,a:.23,b:.25},"#c9a475"],["Semilla",{x:0,y:0,a:.15,b:.17},"#efe0c0"]],rabo:.03,colgante:1.6},cacao:{tipo:"Baya le\xF1osa (mazorca)",talla:.2,w:.5,e:.82,hombro:.1,n:10,hondo:.13,piel:["#a53a1c","#d2752a","#e09a34"],dat:Ct,corte:"largo",capas:[["Pericarpio",1,"#a9572a"],["Mesocarpo",.9,"#e7c98d"],["Pulpa blanca",.68,"#f6efe0"]],semillas:{en:[-3,-2,-1,0,1,2,3].flatMap(n=>[[-.062,n*.095],[.062,n*.095+.04]]),a:.056,b:.043,sale:.04,col:"#efe3d3"},rabo:.03},coco:{tipo:"Drupa fibrosa",talla:.28,w:.86,e:.92,n:3,hondo:.06,piel:["#6f8a35","#8ea245","#a08a45"],dat:Ct,corte:"largo",capas:[["Exocarpo",1,"#84893c"],["Mesocarpo (fibra)",.96,["#b98d58","#a37443"]],["Endocarpo (c\xE1scara dura)",{x:0,y:-.04,a:.275,b:.3},"#4a2f1c"],["Endospermo (pulpa)",{x:0,y:-.04,a:.25,b:.275},"#fdfbf4"],["Agua de coco",{x:0,y:-.04,a:.185,b:.21},"#cfd9cf"]]},tuna:{tipo:"Baya",talla:.075,w:.72,e:.62,hunde:.13,piel:["#a3123f","#c8375a"],dat:[se.piel,.1,.4,.5],corte:"largo",capas:[["C\xE1scara",1,"#b5314f"],["Mesocarpo",.93,"#d9728a"],["Pulpa con semillas",.76,["#b3123f","#cf2a54"]]],semillas:{n:34,r:[0,.62],a:.02,b:.02,col:"#3a231c"},ahuates:!0},maracuya:{tipo:"Baya",talla:.07,w:.96,e:.92,piel:["#4b1f3f","#6d2f52"],dat:Fn,corte:"ancho",capas:[["Pericarpio",1,"#5a2646"],["Mesocarpo",.95,"#f3e3e3"],["Arilos con jugo",.78,["#e79a16","#f7b92c"]]],semillas:{n:30,r:[0,.62],a:.032,b:.05,col:"#2a211c"}},amapola:{tipo:"C\xE1psula",talla:.03,w:.8,e:.72,n:9,hondo:.05,piel:["#8f9a63","#b5ab78"],dat:Ct,corte:"ancho",gajos:9,capas:[["Pericarpio",1,"#a49b6c"],["L\xF3culos",.9,["#d8cd9c","#cbbd86"]]],pared:"#8f8555",semillas:{n:44,r:[.25,.8],a:.017,b:.017,col:"#4a4650"},corona:!0},bellota:{especial:"bellota",tipo:"Nuez",talla:.03},frijol:{especial:"vaina",tipo:"Legumbre",talla:.13,w:.1,n:7,col:["#5c7f35","#8aa650"],grano:["#1f1a22","#3a3038"],curva:.05},framboyan:{especial:"vaina",tipo:"Legumbre",talla:.5,w:.11,n:18,col:["#33211a","#5a3a28"],grano:["#7a5a3a","#b59a70"],curva:.04,lena:!0},colorin:{especial:"vaina",tipo:"Legumbre",talla:.16,w:.1,n:7,col:["#3b2a22","#6a4a35"],grano:["#b3120f","#e0291c"],curva:.09,ce\u00F1ida:.55,lena:!0},arce:{especial:"samara",tipo:"S\xE1mara doble",talla:.035},maiz:{especial:"mazorca",tipo:"Mazorca de cari\xF3psides",talla:.2},fresa:{especial:"fresa",tipo:"Eterio: cada \xABsemillita\xBB es un fruto",talla:.035},pina:{especial:"pina",tipo:"Sorosis: muchas flores en un solo fruto",talla:.2},platano:{especial:"platano",tipo:"Baya sin semillas",talla:.17},cono:{especial:"cono",tipo:"Cono (no es fruto)",talla:.09},tulipan:oi(3,.035,["#8f9a5a","#b8b878","#c9bd8a"],"#a5703a",{w:.52,e:.6}),lirio:oi(3,.05,["#7f8f4a","#a9b06a","#b5a873"],"#b98a4c",{w:.46,e:.55}),orquidea:oi(3,.045,["#6f8a45","#93a85c","#a5a765"],"#efe3b8",{w:.42,e:.7,fino:1}),paraiso:oi(3,.04,["#5f7a40","#86984f","#8a7a48"],"#1d1a18",{w:.6,e:.6,mechon:"#f0831c"}),maguey:oi(3,.05,["#6b5a3c","#8d7a52","#a48f62"],"#17140f",{w:.5,e:.6}),nochebuena:oi(3,.015,["#6f8f45","#93a955","#a8a35a"],"#7d5a3a",{w:.95,e:.75,pocas:3}),hibisco:oi(5,.025,["#8a7a4a","#ab9a66","#b9a878"],"#4a382a",{w:.7,e:.62}),baobab:{tipo:"C\xE1psula le\xF1osa",talla:.2,w:.56,e:.72,piel:["#6f7248","#8e8c5c","#a39c6e"],dat:Ct,corte:"largo",capas:[["C\xE1scara de madera",1,"#7c7a4c"],["Fibras rojas",.88,"#b5583a"],["Pulpa seca y \xE1cida",.8,["#f3e9cf","#fbf5e3"]]],semillas:{en:[-3,-2,-1,0,1,2].flatMap(n=>[-1,0,1].map(e=>[e*.1+n%2*.04,n*.105+.05+e*.02])),a:.032,b:.042,col:"#4a2c1c"},colgante:.4},nenufar:{tipo:"Baya acu\xE1tica",talla:.03,w:.96,e:.8,piel:["#5f7a3a","#7f9450","#9a8a4a"],dat:Ct,corte:"ancho",gajos:11,capas:[["Pared esponjosa",1,"#8a9a5c"],["C\xE1maras con semillas",.84,["#dfe0b4","#f0ecc9"]]],pared:"#b9bd84",centro:.12,semillas:{n:60,r:[.25,.92],a:.018,b:.024,col:"#6d7a3c"}},saguaro:{tipo:"Baya",talla:.06,w:.62,e:.66,piel:["#7d8a45","#a8604a","#b8443f"],dat:Ct,corte:"largo",capas:[["C\xE1scara",1,"#a34a42"],["Mesocarpo",.92,"#e58a86"],["Pulpa roja y dulce",.8,["#c3172c","#dc3040"]]],semillas:{n:90,r:[0,.68],a:.011,b:.013,col:"#17120f"}},biznaga:{tipo:"Baya seca",talla:.03,w:.56,e:.55,piel:["#efe6c9","#d9c893","#b8a35e"],dat:Ct,corte:"largo",capas:[["Pared con lana",1,"#e6dab2"],["Cavidad seca",.84,["#f3ecd2","#e3d5a6"]]],semillas:{n:60,r:[0,.72],a:.02,b:.024,col:"#1f1712"}},alcatraz:{tipo:"Baya",talla:.01,w:.94,e:.86,piel:["#7a9a3c","#d9a52f","#ee8a1e"],dat:Fn,corte:"largo",capas:[["Exocarpo",1,"#e59222"],["Mesocarpo",.93,["#f3b84c","#f7cd78"]]],semillas:{en:[[-.14,-.05],[.13,-.08],[0,.12]],a:.07,b:.09,col:"#a8905a"}},papa:{tipo:"Baya (venenosa)",talla:.02,w:1,e:.95,piel:["#3f6a28","#6d8f3c","#8aa64a"],dat:Fn,corte:"ancho",gajos:2,capas:[["Exocarpo",1,"#5c8234"],["Mesocarpo",.95,["#a9c06a","#c4d487"]],["L\xF3culos con semillas",.72,["#c3cf7a","#dbe2a4"]]],pared:"#b7ca78",centro:.1,semillas:{n:34,r:[.2,.62],a:.03,b:.034,col:"#efe6b8"}},rosa:{tipo:"Escaramujo",talla:.018,w:.82,e:.66,piel:["#b3230f","#d9401a","#e55a22"],dat:Fn,corte:"largo",capas:[["Recept\xE1culo carnoso",1,"#d2401c"],["Pulpa con vitamina C",.94,["#ec7a34","#f29a4e"]],["Cavidad",.66,"#f4d9a8"]],semillas:{en:[[-.1,-.12],[.02,-.16],[.12,-.08],[-.08,.02],[.05,.02],[.13,.08],[-.02,.14],[-.12,.12]],a:.038,b:.06,col:"#c9a468"},caliz:5,corona:!1},ginkgo:{tipo:"Semilla desnuda (no es fruto)",talla:.026,w:.88,e:.94,piel:["#c98f2c","#e3b352","#ecc878"],dat:Ct,corte:"largo",capas:[["Sarcotesta: la capa que huele",1,"#dda63f"],["Pulpa de la cubierta",.96,["#ebbf62","#f3d48a"]],["Esclerotesta: c\xE1scara dura",{x:0,y:-.02,a:.235,b:.31},"#f3ecd6"],["Reserva de alimento",{x:0,y:-.02,a:.195,b:.265},["#b9c95e","#d8dc8a"]]],colgante:.5},girasol:{tipo:"Aquenio",talla:.012,w:.56,e:.62,hombro:.42,chata:.55,piel:(n,e)=>cn("#1f1c1c","#efe8d8",me(Kt(I(n*_e*4.5)),9)),dat:Ct,corte:"largo",capas:[["Pericarpio: la c\xE1scara",1,"#4a4038"],["Semilla: la pepita",.8,["#e9dcc0","#f6eeda"]]],rabo:0},lobelia:oi(2,.009,["#7d8a4a","#a3a566","#b09a66"],"#8a5a34",{w:.8,e:.7,fino:1}),ocotillo:oi(3,.018,["#8a7a4a","#a8905a","#b8a070"],"#e9dcc0",{w:.46,e:.7,semillas:{n:9,r:[.3,.55],a:.055,b:.075,col:"#e6d6b2"}}),sabila:oi(3,.022,["#7f8f4a","#a5a566","#b09a62"],"#3a3028",{w:.44,e:.6}),cazahuate:oi(4,.02,["#8a7048","#a88a5a","#b89a6a"],"#3a2a1e",{w:.72,e:.7,semillas:{n:4,r:[.45,.45],a:.11,b:.13,col:"#3a2a1e"}}),camelia:oi(3,.035,["#7d7a3a","#a08a48","#a8704a"],"#4a2f20",{w:.96,e:.86,pocas:3}),tigridia:oi(3,.045,["#6f8a45","#98a65a","#b0a068"],"#8a4a2c",{w:.34,e:.55}),vainilla:{...oi(3,.18,["#5f7a34","#86a04a","#a5a85a"],"#17110d",{w:.13,e:.24,hondo:.1,fino:1}),colgante:.12},madrono:{tipo:"Baya",talla:.01,w:1,e:.96,n:26,hondo:.05,piel:["#a8121a","#d3271c","#e2502a"],dat:Ct,corte:"ancho",gajos:5,capas:[["Piel rugosa",1,"#c9241c"],["Pulpa con semillas",.92,["#ecb04a","#f3cf7a"]]],pared:"#e9a03c",centro:.14,semillas:{n:26,r:[.26,.62],a:.036,b:.05,col:"#7a5230"}},cafe:{tipo:"Drupa con dos semillas",talla:.015,w:.84,e:.86,hunde:.05,punta:.05,piel:["#8d0f14","#c41c1c","#d8382a"],dat:Fn,corte:"largo",capas:[["C\xE1scara",1,"#b3181a"],["Pulpa dulce",.93,["#d9584a","#eb9a78"]],["Pergamino",{x:0,y:0,a:.32,b:.37},["#e3cf98","#efe2b8"]]],semillas:{en:[[-.145,0],[.145,0]],gira:0,a:.135,b:.31,col:"#aeb088"}},tejocote:{tipo:"Pomo",talla:.025,w:1.02,e:.84,hunde:.08,punta:.07,piel:(n,e)=>cn("#d98a1c","#f2b63a",Ie(.5+.5*I(n*_e*2+e*4))),dat:[se.piel,.05,.45,.9],corte:"largo",capas:[["Piel",1,"#e09a28"],["Pulpa harinosa",.95,["#f6d98a","#f9e8b4"]],["Coraz\xF3n",.42,"#efcf84"]],semillas:{en:[[-.13,-.03],[.13,-.05],[0,.07]],a:.075,b:.12,col:"#7a4a28"},caliz:5},bambu:{tipo:"Cari\xF3pside",talla:.022,w:.17,e:.62,piel:["#7a5a34","#a8824e","#c4a068"],dat:Ct,corte:"largo",capas:[["Pared pegada a la semilla",1,"#8a6438"],["Reserva de almid\xF3n",.84,["#efe4c6","#f8f1dc"]]],rabo:0},amaranto:{tipo:"Pixidio: se abre como una tapa",talla:.002,w:.86,e:.72,punta:-.1,piel:["#a03a62","#c9708a","#dba48a"],dat:Ct,corte:"largo",capas:[["Pared delgada",1,"#b85a78"],["Hueco",.93,"#a8707a"],["Una sola semilla",{x:0,y:-.08,a:.3,b:.27},["#efe3c0","#faf4e0"]]]},ceiba:{especial:"algodon",tipo:"C\xE1psula con kapok",talla:.14,valvas:5,piel:["#5c4430","#8a6a48","#a5845a"],dentro:"#d9c49a",grano:"#2a1f18"},sauce:{especial:"algodon",tipo:"C\xE1psula con pelusa",talla:.007,valvas:2,piel:["#6f7f42","#93a05a","#a89a60"],dentro:"#d5cf9a",grano:"#5a5a34"},jacaranda:{especial:"castanuela",tipo:"C\xE1psula plana",talla:.06},magnolia:{especial:"foliculos",tipo:"Polifol\xEDculo",talla:.09},mangle:{especial:"propagulo",tipo:"Prop\xE1gulo: una planta lista para sembrarse",talla:.28},bugambilia:{especial:"bractea",tipo:"Aquenio con br\xE1ctea",talla:.035},abedul:{especial:"alitas",tipo:"S\xE1mara",talla:.003},mirasol:{especial:"aguja",tipo:"Aquenio",talla:.012,col:["#2a211c","#5a4638"],pincel:0,w:.07},tule:{especial:"aguja",tipo:"Fruto con pelos",talla:.008,col:["#7a5a34","#a8824e"],pincel:"#efe9d6",w:.04,n1:"Fruto diminuto, con una semilla",n2:"Pelos: se lo lleva el viento"},plumeria:{especial:"vaina",tipo:"Dos fol\xEDculos con semillas aladas",talla:.25,w:.09,n:14,ce\u00F1ida:0,col:["#4a3524","#7a5a3c"],grano:["#b08a5a","#cda87a"],curva:.06,lena:!0},liquidambar:{especial:"globo",tipo:"Bola de c\xE1psulas",talla:.03,w:.94,alto:.94,n:46,forma:[.1,.085,.07],col:["#3f2c1c","#6f5234","#8d6d46"],punta:.16,n1:"Cada c\xE1psula acaba en dos picos",n2:"Por estos huecos salen las semillas"},cempasuchil:{especial:"aguja",tipo:"Aquenio",talla:.012,col:["#141212","#2c2624"],pincel:"#e9d9a4",w:.055},dalia:{especial:"aguja",tipo:"Aquenio",talla:.009,col:["#3a3028","#6b5a46"],pincel:0,w:.13},lavanda:{especial:"nuculas",tipo:"Cuatro n\xFAculas",talla:.003},zanahoria:{especial:"ganchos",tipo:"Esquizocarpo",talla:.003},soros:{especial:"soros",tipo:"Esporas (no es fruto)",talla:.03},osmunda:{especial:"racimo",tipo:"Esporas (no es fruto)",talla:.12},cola:{especial:"globo",tipo:"Estr\xF3bilo con esporas",talla:.02,w:.42,alto:1,n:96,forma:[.058,.052,.02],col:["#4a3a2c","#8d7a52","#b5a06a"],pie:"#7f9a5a",n1:"Escamas en forma de hex\xE1gono",n2:"Debajo guardan las esporas"},ahuehuete:{especial:"globo",tipo:"Cono (no es fruto)",talla:.022,w:.94,alto:.96,n:28,forma:[.19,.16,.05],col:["#5f7a5c","#8a9a78","#a8ab86"],punta:.04,n1:"Escama",n2:"Al madurar se deshace"},secuoya:{especial:"globo",tipo:"Cono (no es fruto)",talla:.06,w:.76,alto:1,n:40,forma:[.17,.1,.055],col:["#4a3a24","#7d6238","#94804a"],arruga:!0,n1:"Escama cerrada",n2:"Adentro: unas 200 semillas"},oyamel:{especial:"globo",tipo:"Cono (no es fruto)",talla:.13,w:.36,alto:1,n:210,forma:[.045,.02,.022],col:["#352a4c","#5a4a72","#7a6a86"],punta:.03,de:"#c9b27a",n1:"Escama con dos semillas",n2:"Br\xE1ctea que asoma"},araucaria:{especial:"globo",tipo:"Cono (no es fruto)",talla:.17,w:.98,alto:.98,n:230,forma:[.068,.056,.03],col:["#4f5a2c","#7f8440","#a39a55"],punta:.08,n1:"Escama: un pi\xF1\xF3n en cada una",n2:"P\xFAa"},cicada:{especial:"globo",tipo:"Cono de semillas (no es fruto)",talla:.28,w:.72,alto:1,n:96,forma:[.096,.076,.04],col:["#a89468","#d3c194","#e8dcb8"],punta:.02,lana:!0,n1:"Escama lanuda",n2:"Debajo hay dos semillas grandes"}},zy=(n,e)=>[n.x+n.a*I(e*_e),n.y+n.b*B(e*_e)],r1=(n,e)=>Array.isArray(n)?qe(n,e):cn(n,n,0);function md(n,e,t,i,a,o,r,s=0,l=1){n.con(Re(e,[I(s),B(s),0],0,[t,i,a]),()=>n.esfera(1,l<.6?5:8,{col:cn(o,"#ffffff",r()*.12),dat:[se.piel,.1,.7,r()]}))}function s1(n,e,t,{corte:i=!1,fino:a=1,rabo:o=!0}={}){let r=typeof e=="string"?Fy[e]:e,s=[];if(r.especial)return Oy[r.especial](n,r,t,i,a,s),s;let l=Ny(r),c=Ue(3,We((r.n?Ue(18,r.n*5):22)*a)),u=Ue(2,We(16*a)),d=r.chata||1,f=r.corte==="ancho",m=typeof r.piel=="function"?r.piel:(h,v)=>qe(r.piel,Ie(v*.75+.14*I(h*_e*3)+.1));if(n.parche(i&&!f?c>>1:c,i&&f?u>>1:u,(h,v)=>{let p=i&&!f?xe+h*xe:h*_e,[g,x]=l(i&&f?v*.5:v,p);return[B(p)*g,x,I(p)*g*d]},{cierra:!(i&&!f),voltea:!0,col:m,dat:r.dat||Fn,uv:(h,v)=>[h,v]}),i){let h=r.capas.length,v=f?r.gajos?r.gajos*14:64:56,p=(_,y)=>{let M=r.capas[_][1];if(typeof M=="object")return zy(M,y);if(f){let z=y*_e,R=l(.5,z)[0]*M;return[B(z)*R,I(z)*R]}let S=y<.5,[b,E]=l(S?1-y*2:y*2-1,S?0:xe);return[(S?b:-b)*M,E*(1-(1-M)*.75)]},g=([_,y],M=0)=>f?[_,M,-y]:[_,y,M+5e-4];for(let _=0;_<h;_++){let[y,M,S]=r.capas[_],b=r.gajos&&_===h-1,E=typeof M=="object"&&M.sale,z=w=>_<h-1?p(_+1,w):typeof M=="object"?[M.x,M.y]:[0,0];E?n.con(Re(g([M.x,M.y]),[0,1,0],0,[M.a,M.b,E]),()=>n.esfera(1,18,{col:(w,T)=>cn(S,"#b98a5c",.25+.2*I(w*25+T*9)),dat:Fn})):n.parche(v,b?14:4,(w,T)=>{let A=p(_,w),C=z(w);return g([G(A[0],C[0],T),G(A[1],C[1],T)],b?-.012*I(xe*Ie(T*1.3)):0)},{cierra:!0,voltea:!0,dat:Zr,uv:(w,T)=>[w*6,T],col:b?(w,T)=>{let A=Kt(w*r.gajos%1-.5)*2,C=Ot(1-(r.ancha??.09)/Ue(.25,1-T),1,A)+Ot(1-r.centro,1-r.centro*.6,T);return cn(r1(S,Ie(.5+.5*I(w*r.gajos*44+T*3))),r.pared,Ie(C))}:(w,T)=>r1(S,Ie(T*.8+.2*I(w*60)*I(T*5)))});let R=[.12,.2,.3,.38,.46][_]??.4,[D,L]=[p(_,R),_<h-1||typeof M=="object"?z(R):p(_,R).map(w=>w*.6)];s.push({n:y,p:g([(D[0]+L[0])/2,(D[1]+L[1])/2],E||0)})}let x=r.semillas;if(x){let _=(y,M,S)=>md(n,g([y,M],.006),x.a,f?x.sale||x.a*.6:x.b,f?x.b:x.sale||x.a*.6,x.col,t,f?0:S,a);if(x.en)x.en.forEach(([y,M])=>_(y,M,y*(x.gira??3)));else if(x.gajo)for(let y=0;y<r.gajos;y++)for(let M=0;M<x.gajo*2;M++){let S=(y+.5+(M%2?.16:-.16))/r.gajos*_e,b=l(.5,0)[0]*G(x.r[0],x.r[1],_t(M/2)/Ue(1,x.gajo-1));_(B(S)*b,I(S)*b,S)}else for(let y=0;y<x.n;y++){let M=y*Ke,S=G(x.r[0],x.r[1],At((y+.5)/x.n)),b=l(.5,0)[0]*S;_(B(M)*b,I(M)*b*(f?1:1.35),M)}s.push({n:"Semillas",p:g(x.en?x.en[1]:[l(.5,0)[0]*G(x.r?.[0]??.4,x.r?.[1]??.4,.75)*B(3.7),l(.5,0)[0]*G(x.r?.[0]??.4,x.r?.[1]??.4,.75)*I(3.7)],.02)})}if(r.placenta){n.con(Re([0,.2,.004],[0,1,0],0,[.075,.2,.03]),()=>n.esfera(1,10,{col:"#eef0cf",dat:Zr}));for(let _=0;_<26;_++)md(n,[(t()-.5)*.17,.2+(t()-.62)*.46,.026],.013,.013,.007,"#f4dd9a",t,0,.5);s.push({n:"Placenta (lo que m\xE1s pica)",p:[.02,.27,.03]},{n:"Semillas",p:[-.05,.02,.03]})}}else{let[,h]=l(.999,0);if(r.caliz)for(let v=0;v<r.caliz;v++){let p=v/r.caliz*_e;n.con(Re([0,h+.02,0],[B(p),.12,I(p)],0,1),()=>Tt(n,{largo:r.w*.36,ancho:.32,beta:[.6,1.3],cae:-.5,col:["#4c6b2c","#7a9a48"],pasos:4,cara:2},t))}if(r.ahuates&&a>.65)for(let v=0;v<60*a;v++){let p=.1+.8*t(),g=t()*_e,[x,_]=l(p,g);n.con(Re([B(g)*x,_,I(g)*x],[B(g),.1,I(g)],0,.014),()=>n.esfera(1,5,{col:"#d9c48c",dat:Ct}))}if(r.lana&&a>.65)for(let v=0;v<r.lana*a;v++){let p=t()*_e,g=.02+.96*t(),x=t()*_e,_=[];for(let y=0;y<5;y++){let[M,S]=l(Ie(g,.01,.99),p),b=M+.012+.05*t()*I(xe*y/4);_.push([B(p)*b,S+.02*(t()-.5),I(p)*b,.0026]),x+=(t()-.5)*2.6,p+=B(x)*.13,g+=I(x)*.035}n.tubo(_,3,{col:t()<.6?"#ffffff":"#f3eddd",dat:Ct})}if(r.corona&&n.con(Re([0,.47,0],[0,1,0]),()=>n.torno(18,3,(v,p)=>[.36*I(v*xe*.5)*(.86+.14*B(p*9)),.07-.04*v],{col:"#9b8f62",dat:Ct})),o&&r.rabo!==0){let v=r.rabo||.022,p=r.colgante||.18;n.tubo([[0,h-.02,0,v*1.25],[.01,h+p*.5,0,v],[.02,h+p,0,v*1.1]],6,{col:"#6f7a40",dat:Ut})}}return s}var Jo=(n,e,t,i,a=Ct,o=[0,1,0],r=8)=>n.con(Re(e,o,0,t),()=>n.esfera(1,r,{col:i,dat:a})),Oy={globo(n,e,t,i,a,o){let r=We(e.n*(a<.6?.6:1)),s=e.alto/2,[l,c,u]=e.forma.map(d=>d*At(e.n/r));Jo(n,[0,0,0],[e.w*.44,s*.92,e.w*.44],e.col[0],Ct,[0,1,0],16);for(let d=0;d<r;d++){let f=(d+.5)/r,m=1-2*f,h=me(1-m*m,.42),v=d*Ke,p=G(.62,1.05,h),g=[B(v)*h*e.w*.47,m*s,I(v)*h*e.w*.47],x=[B(v)*h,m*.8,I(v)*h],_=cn(qe(e.col,Ie(.25+.5*t()+.3*f)),"#000000",.04);n.con(Re(g,x,0,1),()=>{if(n.con(Re([0,0,0],[0,1,0],0,[l*p,u*p*1.3,c*p*1.25]),()=>n.esfera(1,a<.6?6:9,{col:(y,M)=>cn(_,e.col[2],Ie(M*.8-.1+(e.arruga?.25*I(y*60):0))),dat:Ut})),e.punta&&n.tubo([[0,u*p,0,.012*p],[.01,u*p+e.punta*p,-e.punta*.4*p,.002]],4,{col:e.de||e.col[1],dat:Ut}),e.lana&&a>.6)for(let y=0;y<5;y++)n.tubo([[0,u,0,.002],[(t()-.5)*.09,u+.045,(t()-.5)*.09,8e-4]],3,{col:"#f4ecd2",dat:Ct})})}if(n.tubo([[0,e.pie?-.9:-.48,0,e.pie?.05:.035],[0,e.pie?-.5:-.66,0,e.pie?.045:.04]],8,{col:e.pie||"#6b5538",dat:Ut}),e.pie)for(let d=0;d<12;d++){let f=d/12*_e;n.con(Re([B(f)*.05,-.82,I(f)*.05],[B(f)*.25,1,I(f)*.25],0,1),()=>Tt(n,{largo:.19,ancho:.2,beta:[.4,1],cae:-.1,pasos:4,cara:2,clase:se.seco,col:["#8a9a5a","#3a3024"]},t))}o.push({n:e.n1,p:[e.w*.36,.12,e.w*.36]},{n:e.n2,p:[-e.w*.44,-.14,e.w*.24]})},algodon(n,e,t,i,a,o){for(let u=0;u<e.valvas;u++){let d=u/e.valvas*_e+.4,f=1.9/e.valvas;n.parche(8,14,(m,h)=>{let v=(m-.5)*f*xe*.94,p=.2*me(I(xe*G(.1,.97,h)),.6),g=.16*h*h+.02,x=p*B(v*.5)+g;return[B(d)*x-I(d)*I(v*.5)*p,-.46+h*.92,I(d)*x+B(d)*I(v*.5)*p]},{voltea:!0,col:(m,h)=>qe(e.piel,Ie(.2+h*.6+.2*I(m*30))),dat:Ut}),n.parche(8,14,(m,h)=>{let v=(m-.5)*f*xe*.9,p=.185*me(I(xe*G(.1,.97,h)),.6),g=.16*h*h+.012,x=p*B(v*.5)+g;return[B(d)*x-I(d)*I(v*.5)*p,-.455+h*.905,I(d)*x+B(d)*I(v*.5)*p]},{col:e.dentro,dat:Ut})}let r=80,s=[],l=e.valvas===2?4:e.valvas,c=(u,d,f,m=1)=>{let h=u/l*_e+.4,v=d*_e,p=G(.03,.985,f),g=.15*me(I(xe*me(p,.8)),.55)*m*(1+.1*I(v*3+u*2+f*5)+.05*I(v*7-f*6+u)+.03*I(v*23+f*4)),x=.075+.1*f*f;return[B(h)*x+B(v)*g,-.4+p*.9+.04*I(u*3),I(h)*x+I(v)*g]};for(let u=0;u<l;u++)n.parche(a<.6?10:64,a<.6?7:20,(d,f)=>c(u,d,f),{cierra:!0,voltea:!0,col:(d,f)=>qe(["#d8cdb2","#efe8d6","#fffcf2"],Ie(.42+.16*I(d*97+f*6+u)+.14*I(d*41-f*4)+.3*f)),dat:[se.piel,.2,0,.5]});for(let u=0;u<r;u++)s.push(c(u%l,t(),.14+.8*(u/r),.96));if(a>.6)for(let u=0;u<2600;u++){let d=_t(t()*l),f=t(),m=me(t(),.7),h=c(d,f,m,.98),v=c(d,f,m,1.5),p=G(.3,1.2,t()),g=[(v[0]-h[0])*p,.05+.09*t(),(v[2]-h[2])*p],x=(t()-.5)*.07;n.tubo([[...h,.0026],[h[0]+g[0]*.6+x,h[1]+g[1]*.4,h[2]+g[2]*.6-x,.0021],[h[0]+g[0],h[1]+g[1]*1.3,h[2]+g[2],7e-4]],3,{col:qe(["#e9dfc8","#fffdf4"],t()),dat:[se.seco,.6,.05,t()]})}for(let u=2;u<r;u+=5){let d=s[u];Jo(n,[d[0]*1.1,d[1],d[2]*1.1],[.022,.026,.02],e.grano,Fn)}n.tubo([[0,-.44,0,.03],[0,-.64,0,.024]],6,{col:e.piel[1],dat:Ut}),o.push({n:"Valva: la c\xE1psula se abre",p:[.24,-.2,.1]},{n:"Pelusa para volar",p:[-.05,.36,.2]},{n:"Semilla",p:(s.filter((u,d)=>d%5===2).sort((u,d)=>d[2]-u[2])[0]||s[0]).map((u,d)=>d===1?u:u*1.1)})},castanuela(n,e,t,i,a,o){let r=(s,l,c,u)=>n.con(Re([s,0,l],[0,1,0],c,1),()=>{for(let d of[-1,1])n.parche(44,6,(f,m)=>{let h=f*_e,v=.42*m*(1+.035*I(h*2+1)+.05*m*I(h*7)*.3),p=.075*At(Ue(0,1-m*m));return[B(h)*v,I(h)*v,d*(d>0&&u?p*.35:p)+.03*m*m*I(h*3)]},{cierra:!0,voltea:d<0,col:(f,m)=>qe(d>0&&u?["#e6d3a4","#d5bb84","#8a6238"]:["#6d4526","#8f6238","#5a3a22"],Ie(m+.1*I(f*40))),dat:Ut})});r(-.47,0,.35,!1),r(.47,-.02,-.25,!0),n.tubo([[-.47,.4,0,.02],[-.47,.62,0,.018]],6,{col:"#6b4a2c",dat:Ut});for(let s=0;s<7;s++){let l=s*Ke,c=.24*At((s+.4)/7),u=[.46+B(l)*c,I(l)*c,.05+s*.006];n.con(Re(u,[B(l*3),I(l*3),.1],0,1),()=>{n.parche(18,3,(d,f)=>{let m=d*_e;return[B(m)*.09*f,I(m)*.062*f,.004*I(m*5)*f]},{cierra:!0,voltea:!0,col:"#f2ead2",dat:[se.petalo,.95,.5,t()]}),Jo(n,[0,0,.003],[.026,.022,.006],"#6a4a2a")})}o.push({n:"Dos tapas de madera",p:[-.59,.1,.06]},{n:"Semilla con ala transparente",p:[.46,.02,.09]})},foliculos(n,e,t,i,a,o){let r=We(a<.6?34:58);Jo(n,[0,-.04,0],[.19,.4,.19],"#8a6a48",Ut,[0,1,0],14);for(let s=0;s<r;s++){let l=(s+.5)/r,c=1-2*l,u=me(1-c*c,.45),d=s*Ke,f=[B(d)*u*.2,c*.4-.04,I(d)*u*.2],m=[B(d),.35,I(d)];if(n.con(Re(f,m,0,1),()=>{n.con(Re([0,0,0],[0,1,0],0,[.052,.085,.05]),()=>n.esfera(1,8,{col:qe(["#7a5a3c","#a88560","#b9a07a"],t()),dat:Ct})),n.tubo([[0,.07,0,.012],[.005,.12,-.02,.002]],4,{col:"#5a4028",dat:Ut})}),s%3===1){let h=[f[0]+m[0]*.13,f[1]-0-.07*t(),f[2]+m[2]*.13];Jo(n,h,[.034,.042,.03],qe(["#a80f12","#d8261c","#e8442a"],t()),Fn,[m[0],-.6,m[2]]),n.tubo([[f[0]+m[0]*.05,f[1]+.02,f[2]+m[2]*.05,.002],[h[0],h[1]+.03,h[2],.002]],3,{col:"#f3efe0",dat:Ct})}}n.tubo([[0,-.42,0,.045],[.02,-.64,0,.04]],8,{col:"#7d6a48",dat:Ut}),o.push({n:"Fol\xEDculo: se abre como bolsita",p:[.2,.12,.14]},{n:"Semilla roja que cuelga de un hilo",p:[-.27,-.03,.16]})},propagulo(n,e,t,i,a,o){n.torno(18,9,r=>[.075*me(I(xe*G(.08,.96,r)),.7)*G(1.15,.7,r),.24+r*.22],{col:(r,s)=>qe(["#8a6238","#7a5230","#6b7a3a"],s),dat:Ct});for(let r=0;r<4;r++){let s=r/4*_e;n.con(Re([0,.44,0],[B(s)*1.1,.5,I(s)*1.1],0,1),()=>Tt(n,{largo:.13,ancho:.4,beta:[.6,1],cae:-.3,pasos:5,cara:3,col:["#b9b56a","#d9cf8a"]},t))}n.tubo([[0,.26,0,.02],[.004,.1,0,.03],[.012,-.15,0,.037],[.012,-.38,0,.033],[0,-.5,0,.012],[-.004,-.53,0,.002]],14,{col:(r,s)=>qe(["#7f9a45","#6b8a3a","#5f7a34","#7a5a34"],me(s,1.4)),dat:[se.piel,.1,.5,.9]}),n.tubo([[0,.45,0,.012],[0,.6,0,.012]],6,{col:"#7a8a4a",dat:Ut}),o.push({n:"Fruto",p:[.06,.34,.03]},{n:"Ra\xEDz que ya naci\xF3 en el \xE1rbol",p:[-.02,-.12,.03]},{n:"Punta: se clava en el lodo",p:[0,-.5,.01]})},bractea(n,e,t,i,a,o){n.con(Re([0,-.46,0],[0,1,.12],0,1),()=>Tt(n,{largo:.98,ancho:.78,beta:[.62,.95],cae:.18,copa:.18,onda:.05,clase:se.petalo,trans:.95,brillo:.15,varia:0,pasos:18,cara:8,pinta:(r,s)=>cn("#a8487a","#e39ab8",Ie(s*.8+.25*Kt(r)))},t)),n.tubo([[0,-.46,.02,.008],[0,-.2,.05,.01],[0,-.06,.06,.018]],6,{col:"#a8607a",dat:Ct}),n.tubo([[0,-.1,.06,.012],[0,-.02,.07,.034],[0,.1,.075,.03],[0,.17,.08,.014]],10,{col:(r,s)=>qe(["#8a6a44","#a98a58","#7a5a3a"],Ie(.5+.5*I(r*_e*5))),dat:Ut}),n.tubo([[0,-.62,-.02,.012],[0,-.44,.01,.012]],6,{col:"#7a8a4a",dat:Ut}),o.push({n:"Br\xE1ctea: hoja de color que hace de ala",p:[.24,.12,.04]},{n:"Aquenio: el fruto",p:[0,.06,.11]})},alitas(n,e,t,i,a,o){for(let r of[-1,1])n.parche(12,10,(s,l)=>{let c=G(.03,.97,l),u=.13*me(I(xe*c),.7),d=.37*me(I(xe*me(c,.86)),.5);return[r*(u+s*d),.4-c*.78+s*.1*(.62-c)*2,.012*I(s*9+l*6)*s]},{voltea:r>0,col:(s,l)=>qe(["#cdb27c","#ecdcae","#e2cd97"],Ie(s+.1*I(l*46+s*3))),dat:[se.petalo,.95,.35,.5]});n.parche(24,14,(r,s)=>{let l=r*_e,c=me(I(xe*Ie(s)),.7);return[B(l)*c*.16,.4-s*.78,I(l)*c*.05]},{cierra:!0,col:(r,s)=>qe(["#8a6a3c","#a8854c","#7a5a30"],s),dat:Ct});for(let r of[-1,1])n.tubo([[r*.01,.38,0,.012],[r*.05,.5,.01,.008],[r*.1,.56,.02,.003]],5,{col:"#6a3f34",dat:Ct});o.push({n:"Dos alas delgadas",p:[.36,.1,.02]},{n:"Semilla",p:[-.02,-.05,.06]},{n:"Restos del pistilo",p:[-.07,.52,.02]})},aguja(n,e,t,i,a,o){for(let[r,s]of[[-.12,.06],[.14,-.1]])n.con(Re([r,0,0],[s,1,0],r*5,1),()=>{if(!e.pincel){n.parche(40,30,(l,c)=>{let u=l*_e,d=e.w*me(I(xe*me(G(.02,.985,c),1.55)),.62)*(1+.035*B(u*14));return[B(u)*d,-.5+c*.86,I(u)*d*.42]},{cierra:!0,col:(l,c)=>qe(["#2c231c","#54443a","#8a755e"],Ie(.32+.3*B(l*_e*14)+.22*I(c*21+l*9))),dat:Ct});for(let l of[-1,1])n.tubo([[l*e.w*.22,.34,0,.012],[l*e.w*.4,.44,0,.003]],5,{col:"#54443a",dat:Ct});return}if(n.tubo([[0,-.5,0,.006],[0,-.3,0,e.w*.62],[0,0,0,e.w],[0,.22,0,e.w*.8],[0,.26,0,e.w*.5]],8,{col:(l,c)=>qe(e.col,Ie(.5+.5*I(l*_e*4))),dat:Ut}),e.pincel)for(let l=0;l<11;l++){let c=l*Ke;n.tubo([[B(c)*.02,.24,I(c)*.02,.009],[B(c)*.05,.4,I(c)*.05,.008],[B(c)*.075,.5+.06*t(),I(c)*.075,.002]],4,{col:e.pincel,dat:[se.seco,.5,.2,t()]})}});o.push({n:e.n1||"Aquenio: fruto de una sola semilla",p:[-.12,-.05,.05]}),e.pincel&&o.push({n:e.n2||"Vilano: el pincel",p:[.1,.42,.05]})},nuculas(n,e,t,i,a,o){for(let r=0;r<4;r++){let s=r/4*_e+.5;n.con(Re([B(s)*.17,-.06,I(s)*.17],[B(s)*.12,1,I(s)*.12],0,[.16,.27,.15]),()=>n.esfera(1,18,{col:(l,c)=>qe(["#4a3626","#6d5238","#8a6a48"],Ie(c+.15*I(l*50)*I(c*40))),dat:Fn}))}for(let r of[0,1])n.parche(110,16,(s,l)=>{let c=xe*.93+s*xe*1.14,u=G(.13,.4,me(I(xe*.5*me(l,.72)),.9))*(1+.035*B(c*13))-r*.014,d=.86+.05*B(c*5);return[B(c)*u,-.42+l*d,I(c)*u]},{voltea:!r,col:(s,l)=>cn(qe(["#93a088","#8d84a6","#6f5a9a"],l),"#54447a",.35*me(.5-.5*B((xe*.93+s*xe*1.14)*13),2)),dat:[se.piel,.15,.2,.5]});n.tubo([[0,-.42,0,.05],[0,-.58,0,.045]],10,{col:"#8a9a7a",dat:Ct}),o.push({n:"Cada n\xFAcula guarda una semilla",p:[.15,.05,.28]},{n:"C\xE1liz que las protege",p:[-.37,.26,-.05]})},ganchos(n,e,t,i,a,o){for(let r of[-1,1])n.con(Re([r*.2,0,0],[r*.16,1,0],0,1),()=>{n.parche(28,16,(s,l)=>{let c=s*_e,u=me(I(xe*Ie(l)),.66)*(1+.07*B(c*9));return[B(c)*u*.15,.42-l*.84,I(c)*u*.13]},{cierra:!0,col:(s,l)=>qe(["#8a7a4a","#b5a46a","#c9bb84"],Ie(.5+.5*B(s*_e*9))),dat:Ut});for(let s=0;s<5;s++)for(let l=0;l<9;l++){let c=s/5*_e+r,u=G(.12,.88,l/8),d=me(I(xe*u),.66),f=[B(c)*d*.15,.42-u*.84,I(c)*d*.13];n.tubo([[...f,.009],[f[0]+B(c)*.09,f[1]+.012,f[2]+I(c)*.09,.005],[f[0]+B(c)*.105,f[1]+.034,f[2]+I(c)*.105,.0015]],4,{col:"#d9cb94",dat:Ut})}});o.push({n:"Dos mitades, una semilla en cada una",p:[.2,-.02,.14]},{n:"Ganchos: viajan en el pelo de los animales",p:[-.42,.12,.05]})},racimo(n,e,t,i,a,o){n.tubo([[0,-.62,0,.016],[.01,0,0,.012],[0,.5,0,.004]],6,{col:"#a8854a",dat:Ut});for(let r of[-1,1])for(let s=0;s<2;s++)n.con(Re([0,-.5+s*.13,0],[r,.4,.1],0,1),()=>{for(let l=0;l<5;l++)for(let c of[-1,1])n.con(Re([0,.05+l*.075,0],[c,.55,0],0,1),()=>Tt(n,{largo:.15-l*.014,ancho:.42,beta:[.4,.5],cae:.1,pasos:8,cara:3,col:["#4f8a3a","#8fb95c"],trans:.85},t));n.tubo([[0,0,0,.007],[0,.42,0,.003]],5,{col:"#8a8a4a",dat:Ut})});for(let r=0;r<11;r++)for(let s of[-1,1]){let l=(r+.4)/11,c=-.2+l*.7,u=.26*me(1-l,.6)+.03,d=[s*.8,.62,(t()-.5)*.4],f=We((a<.6?9:26)*(u/.29))+3;n.tubo([[0,c,0,.005],[d[0]*u,c+d[1]*u,d[2]*u,.002]],4,{col:"#9a7440",dat:Ut});for(let m=0;m<f;m++){let h=(m+.5)/f,v=m*Ke,p=.016*(1.1-h*.5);Jo(n,[d[0]*u*h+B(v)*p,c+d[1]*u*h+I(v)*p*.6,d[2]*u*h+I(v)*p],.0125,qe(["#7a4a1e","#b0713a","#c9924e","#8a8a3a"],t()),Ut,[0,1,0],a<.6?4:6)}}o.push({n:"C\xE1psulas llenas de esporas",p:[.14,.12,.03]},{n:"Hojitas que no llevan esporas",p:[-.26,-.38,.02]})},soros(n,e,t,i,a,o){n.tubo([[0,-.62,0,.018],[0,0,.01,.014],[0,.56,0,.004]],6,{col:"#8a7a45",dat:Ut});for(let s=0;s<9;s++)for(let l of[-1,1]){let c=(s+.5)/9,u=-.5+c,d=.44*me(I(xe*G(.24,.97,c)),.7);n.con(Re([0,u,0],[l,.42,0],0,1),()=>{Tt(n,{largo:d,ancho:.115/d*1,beta:[.28,.6],dientes:[7,.1],cae:.05,varia:0,pasos:16,cara:4,col:["#6d8f45","#8fae5c"],trans:.8,brillo:.15},t);for(let f=0;f<7;f++)for(let m of[-1,1]){let h=(f+.7)/7.6,v=.03*me(1-h,.4);for(let p=0;p<(a<.6?2:6);p++){let g=p*Ke,x=p?.0085:0;Jo(n,[m*v+B(g)*x,h*d*.92+I(g)*x,.008+.004*t()],.0075,qe(["#6a3f1c","#a5662c","#c98a44"],t()),Ut,[0,0,1],5)}}})}o.push({n:"Soro: mont\xF3n de c\xE1psulas con esporas",p:[.17,.05,.02]},{n:"P\xEDnula vista por debajo",p:[-.3,-.12,.01]},{n:"Raquis",p:[0,-.52,.02]})},bellota(n,e,t,i,a,o){let r=We(20*a),s=c=>[.31*me(I(xe*Ie(c)),.62),G(-.5,.36,c)-(c<.08?(.08-c)*.9:0)];n.parche(i?r>>1:r,12,(c,u)=>{let d=i?xe+c*xe:c*_e,[f,m]=s(u);return[B(d)*f,m,I(d)*f]},{cierra:!i,voltea:!0,col:(c,u)=>qe(["#7b4c22","#b67f3d","#c99c5a"],u),dat:Fn});for(let c=0;c<7;c++)for(let u=0;u<18;u++){let d=(u+c%2*.5)/18*_e,f=c/7,m=.35*B(f*xe*.46);i&&I(d)>.02||n.con(Re([B(d)*m,.17+f*.27,I(d)*m],[B(d)*.6,1,I(d)*.6],0,[.075,.075,.03]),()=>n.esfera(1,5,{col:qe(["#7d6a4c","#a8926c"],t()),dat:Ut}))}if(n.tubo([[0,.42,0,.035],[.02,.6,0,.03]],6,{col:"#6d5b3f",dat:Ut}),!i)return;let l=(c,u,d,f,m,h)=>n.parche(30,3,(v,p)=>{let g=v*_e;return[I(g)*c*(1-p),G(d,f,.5)+B(g)*((f-d)/2)*(1-p),h]},{cierra:!0,voltea:!0,col:m,dat:Zr});l(.31,0,-.5,.36,"#a8743a",.001),l(.285,0,-.45,.32,"#efdcae",.003),l(.05,0,-.44,-.26,"#d9b767",.006),o.push({n:"C\xFApula",p:[.3,.3,0]},{n:"Pericarpio",p:[.296,0,0]},{n:"Cotiledones (reserva)",p:[.1,.05,.01]},{n:"Embri\xF3n",p:[0,-.35,.01]})},vaina(n,e,t,i,a,o){let r=e.n,s=e.w,l=e.curva||0,c=e.ce\u00F1ida??.16,u=We(r*5*a)+6,d=v=>{let p=me(I(xe*Ie(v*.96+.02)),.32),g=.5+.5*B(_e*(Ie((v-.06)/.88)*r-.5));return[l*I(xe*v)*2,.5-v,s*p*(1-c*(1-g)),s*.38*p*(c?.45+.55*g:1)]};n.parche(i?6:12,u,(v,p)=>{let[g,x,_,y]=d(p),M=i?xe+v*xe:v*_e;return[g+B(M)*_,x,I(M)*y]},{cierra:!i,voltea:!1,col:(v,p)=>qe(e.col,Ie(.5+.4*I(p*40+v*9))),dat:e.lena?Ut:Ct});let f=d(0);if(n.tubo([[f[0],.49,0,.012],[f[0]+.01,.6,0,.012]],5,{col:e.col[0],dat:Ut}),!i)return;for(let v=0;v<r;v++){let[p,g]=d(.06+.88*(v+.5)/r);md(n,[p,g,-s*.05],s*.42,.33/r*1.1,s*.3,e.grano[v%2],t)}let[m,h]=d(.06+.88*1.5/r);o.push({n:"Vaina (pericarpio)",p:[d(.3)[0]+s*.9,.2,0]},{n:"Semillas",p:[m,h,.02]},{n:"Sutura: por aqu\xED se abre",p:[d(.8)[0]-s*.85,-.3,0]})},samara(n,e,t,i,a,o){for(let r of[-1,1])n.con(Re([r*.1,.3,0],[r*.72,-.7,0],0,1),()=>Tt(n,{largo:.86,ancho:.32,beta:[.55,.42],cae:.12,clase:se.paralela,trans:.9,col:["#a4894f","#d6b877"],varia:.02,pasos:9},t)),n.con(Re([r*.13,.27,.005],[r*.72,-.7,0],0,[.075,.1,.05]),()=>n.esfera(1,9,{col:"#8a6a3a",dat:Ct}));n.tubo([[0,.31,0,.012],[0,.55,0,.01]],5,{col:"#8d7a4d",dat:Ut}),o.push({n:"Ala: la hace girar al caer",p:[.42,-.02,.01]},{n:"Semilla",p:[-.14,.25,.05]})},mazorca(n,e,t,i,a,o){let s=We(34*(a<.6?.6:1)),l=c=>.135*me(I(xe*Ie(.13+c*.8)),.5);n.torno(12,6,c=>[l(c)*.82,-.44+c*.9],{col:"#d9c58c",dat:Ct});for(let c=0;c<s;c++)for(let u=0;u<14;u++){let d=(c+.5)/s,f=(u+c%2*0)/14*_e+(t()-.5)*.05,m=l(1-d);n.con(Re([B(f)*m,.46-d*.9,I(f)*m],[0,1,0],-f,[.034,.45/s*1.12,xe*m/14]),()=>n.esfera(1,6,{col:qe(["#d98f12","#f2bd33","#f9d768"],t()),dat:[se.piel,.25,.8,t()]}))}for(let c=0;c<7;c++){let u=c/7*_e;n.con(Re([B(u)*.06,-.47,I(u)*.06],[B(u)*.9,.8,I(u)*.9],0,1),()=>Tt(n,{largo:.92,ancho:.24,beta:[.45,.9],cae:.6,clase:se.paralela,col:["#9fae5e","#c6cc88"],trans:.7,pasos:8},t))}for(let c=0;c<26*a;c++){let u=t()*_e,d=.12+.12*t();n.tubo([[0,.44,0,.0025],[B(u)*d*.4,.5+d*.6,I(u)*d*.4,.0022],[B(u)*d,.5+d*.3,I(u)*d,.0015]],3,{col:qe(["#8a4a22","#d8a94c"],t()),dat:Ut})}o.push({n:"Cada grano es un fruto (cari\xF3pside)",p:[.14,.1,.05]},{n:"Totomoxtle (br\xE1cteas)",p:[.45,.05,.1]},{n:"Cabellos (estilos)",p:[.06,.58,.05]})},fresa(n,e,t,i,a,o){let r=u=>[.42*me(I(xe*Ie(u*.94+.02)),.72)*G(.5,1.12,me(u,.8)),-.5+u*.86],s=We(20*a);n.parche(i?s>>1:s,14,(u,d)=>{let f=i?xe+u*xe:u*_e,[m,h]=r(d);return[B(f)*m,h,I(f)*m]},{cierra:!i,voltea:!0,col:(u,d)=>qe(["#a50d12","#d3201c","#e2452e"],d),dat:Fn});let l=130*a*(a<.5?.7:1),c=a<.5?3:5;for(let u=0;u<l;u++){let d=G(.06,.9,(u+.5)/l),f=u*Ke,[m,h]=r(d);i&&I(f)>-.05||n.con(Re([B(f)*m,h,I(f)*m],[B(f)*.3,1,I(f)*.3],0,[.012,.021,.01]),()=>n.esfera(1,c,{col:"#e8c65a",dat:Ct}))}for(let u=0;u<9;u++){let d=u/9*_e;i&&I(d)>.3||n.con(Re([0,.35,0],[B(d),.25,I(d)],0,1),()=>Tt(n,{largo:.36,ancho:.36,beta:[.6,1.2],cae:-.4,col:["#4b7a2b","#7fa84a"],pasos:4,cara:2},t))}if(n.tubo([[0,.33,0,.022],[.02,.62,0,.018]],6,{col:"#7d9a4a",dat:Ut}),i){let u=(d,f,m)=>n.parche(2,16,(h,v)=>{let[p,g]=r(v);return[(h*2-1)*p*d,g*d+(d-1)*.05,m]},{voltea:!0,col:f,dat:Zr});u(1,"#cf231c",.001),u(.86,"#ee6a52",.003),u(.55,"#f9c4ae",.005),u(.25,"#fdf0e6",.007),o.push({n:"Recept\xE1culo de la flor: la parte roja",p:[.1,-.05,.02]})}o.push({n:"Aquenio: el verdadero fruto",p:[-.3,.05,i?.02:.24]},{n:"C\xE1liz",p:[.24,.42,.05]})},pina(n,e,t,i,a,o){let r=l=>.3*me(I(xe*Ie(l*.9+.05)),.42),s=We(120*(a<.6?.55:1));n.parche(i?9:16,8,(l,c)=>{let u=i?xe+l*xe:l*_e;return[B(u)*r(c)*.96,-.5+c*.66,I(u)*r(c)*.96]},{cierra:!i,voltea:!0,col:"#8a5a1c",dat:Ct});for(let l=0;l<s;l++){let c=(l+.5)/s,u=l*Ke,d=r(c),f=.62/At(s);i&&I(u)>.02||n.con(Re([B(u)*d,-.5+c*.66,I(u)*d],[B(u),.15,I(u)],0,[f,.03,f]),()=>{n.esfera(1,6,{col:qe(["#a86a1a","#d99a2b","#8c8a35"],Ie(c*.8+t()*.3)),dat:Ct}),n.tubo([[0,.5,0,.2],[.1,1.9,0,.03]],3,{col:"#b58a4a",dat:Ut})})}for(let l=0;l<34*a;l++){let c=l/(34*a),u=l*Ke;n.con(Re([B(u)*.05,.14+.05*(1-c),I(u)*.05],[B(u)*G(.9,.08,c),1,I(u)*G(.9,.08,c)],0,1),()=>Tt(n,{largo:G(.2,.36,c),ancho:.14,beta:[.3,1],cae:.5*(1-c),clase:se.paralela,col:["#4c7040","#86a565"],pasos:5,cara:2,pliegue:.4},t))}i&&(n.parche(24,24,(l,c)=>[(l*2-1)*r(c)*.99,-.5+c*.66,.004],{voltea:!0,dat:Zr,col:(l,c)=>{let u=Kt(l*2-1);return u<.2?cn("#f6dc7a","#f0d064",u*5):cn("#f7c52f","#eaa91c",.5+.5*I(c*60)*I(u*20))}}),o.push({n:"Eje: el tallo de la inflorescencia",p:[0,-.2,.01]},{n:"Pulpa: ovarios unidos",p:[.17,-.1,.01]})),o.push({n:"Cada \xABojo\xBB fue una flor",p:[-.28,-.05,i?0:.1]},{n:"Corona: hojas que pueden dar otra planta",p:[.1,.36,.05]})},platano(n,e,t,i,a,o){let r=c=>{let u=(c-.5)*1.5;return[B(u)*.72-.62,.5-c*1,0,.098*me(I(xe*Ie(c*.9+.05)),.4)*(c<.1?.45+c*5.5:1)]},s=i?.5:1,l=We(16*a);if(n.parche(15,l,(c,u)=>{let[d,f,,m]=r(u*s),h=c*_e,v=m*(1+.07*B(h*5));return[d+B(h)*v,f,I(h)*v]},{cierra:!0,col:(c,u)=>cn(qe(["#8a9a35","#f0c52e","#f6d13c","#5a4420"],i?u*.55:u),"#6b4a1c",.12*me(Kt(B(c*xe*5)),9)),dat:Fn}),i){let[c,u,,d]=r(.5);for(let[f,m,h]of[[1,.86,"#f3dc7a"],[.86,.36,"#fdf3cf"],[.36,0,"#f1dfa4"]])n.parche(30,3,(v,p)=>{let g=v*_e,x=d*G(f,m,p)*(1+.07*f*B(g*5));return[c+B(g)*x,u-.001,I(g)*x]},{cierra:!0,voltea:!0,col:h,dat:Zr});for(let f=0;f<12;f++){let m=_t(f/4)*(_e/3)+.3+f%2*.25,h=d*(.14+.05*(f%4));n.con(Re([c+B(m)*h,u-.004,I(m)*h],[0,1,0],0,.0045),()=>n.esfera(1,5,{col:"#5a3a20",dat:Ct}))}o.push({n:"Exocarpo (c\xE1scara)",p:[c+d*.93,u,.02]},{n:"Pulpa",p:[c+d*.6,u,d*.3]},{n:"Semillas que no se desarrollan",p:[c,u,.02]})}},cono(n,e,t,i,a,o){let r=We(90*a);n.torno(10,6,s=>[.2*me(I(xe*Ie(s*.9+.06)),.6),-.5+s*.95],{col:"#4a3222",dat:Ut});for(let s=0;s<r;s++){let l=(s+.5)/r,c=s*Ke,u=.22*me(I(xe*Ie(l*.86+.08)),.7),d=.45-l*.95;n.con(Re([B(c)*u*.7,d,I(c)*u*.7],[B(c),-.35,I(c)],0,1),()=>Tt(n,{largo:.2*G(.7,1,I(xe*l)),ancho:.85,beta:[.8,.35],cae:-.5,copa:.3,clase:se.seco,trans:0,col:["#5c3d26","#a87b4e"],pasos:4,cara:3,varia:.05},t))}n.tubo([[0,.4,0,.05],[.02,.6,0,.045]],6,{col:"#5a432d",dat:Ut}),o.push({n:"Escamas con dos semillas cada una",p:[.3,0,.1]})}};var ul={fino:1},{foliolo:wA,nervio:AA}=B0,{carta:Jr}=ad,fl=n=>(e,t,i,a)=>n(e,t,i,{...a,fino:(a?.fino??1)*ul.fino}),Q0=fl(sa),Ei=fl(Tt),vd=fl(Hr),ri=fl(V0),$r=fl(s1),Yn=(n=.5)=>[se.tallo,.15,.35,n],xd={sepalos:{n:5,largo:.16,ancho:.5,beta:[.6,1.1],col:["#5b7d33","#8bab52"],abre:70,radio:.04},petalos:{n:5,largo:.44,ancho:.52,beta:[.7,.95],abre:80,radio:.05,cae:.2,pinta:tt({base:"#f1efdc",punta:"#ffffff"})},estambres:{n:5,largo:.1,abre:14,col:"#e9ead0",antera:{largo:.09,grueso:.02,col:"#5f6d9a"}},pistilo:{largo:.16,grueso:.014,col:"#a7bf58",estigma:{talla:.018}}},gd=new Map,Kr=(n,e,t)=>{let i=n+e+JSON.stringify(t||0)+ul.fino;return gd.has(i)||gd.set(i,ri(new pi,n==="chile"?xd:n,Bt(e*17+5),{sinPie:!0,fino:.4,...t})),gd.get(i)},eu=({id:n,n:e=40,talla:t=.12,desde:i=.2,junta:a=1,fondo:o=.7,cuelga:r=0,abre:s=78})=>(l,c,u)=>{let d=c.reduce((f,m)=>f+m[1],0);for(let[f,m,h]of c){let v=Ue(1,We(e*m/d));for(let p=0;p<v;p++){let g=G(i,1,me((p+u())/v,1/a)),x=f(Ie(g)),_=h+(u()-.5)*2*s*ct,y=t*G(.8,1.15,u()),M=[I(_),B(_)-r,(u()-.2)*o*2];l.pega(Kr(n,p%3),Re([x[0]+M[0]*y*.35,x[1]+M[1]*y*.35,x[2]+(u()-.3)*.08],M,u()*_e,y),G(.8,1.1,u()))}}},l1=({id:n,n:e=5,flores:t=16,largo:i=.4,talla:a=.1,forma:o=l=>I(xe*(.2+.75*l)),ancho:r=.12,col:s="#8d7a5c"})=>(l,c,u)=>{for(let d=0;d<e;d++){let[f,,m]=c[d%c.length],h=f(.98-.3*_t(d/c.length)),v=m+(u()-.5)*.5,p=i*G(.8,1.15,u());l.tubo([[...h,.005],[h[0]+I(v)*p,h[1]+B(v)*p,h[2]+.04,.002]],4,{col:s,dat:Yn()});for(let g=0;g<t;g++){let x=(g+.5)/t,_=g*Ke,y=r*o(x),M=[h[0]+I(v)*p*x+B(_)*y,h[1]+B(v)*p*x+(u()-.5)*.02,h[2]+I(_)*y*.8+.03];l.pega(Kr(n,g%3),Re(M,[B(_),.1+(u()-.5)*.7,I(_)*.8+.25],u()*_e,a*G(.8,1.1,u())),G(.82,1.08,u()))}}};var dl=({id:n,n:e=60,talla:t,racimo:i=1,baja:a=1.4,fuera:o=.55})=>(r,s,l,c)=>{let u=c.brotes.filter(h=>h.p[1]>.6&&h.fin),d=[0,1,2].map(h=>u.reduce((v,p)=>v+p.p[h],0)/Ue(1,u.length)),f=new pi;$r(f,n,s,{fino:[.55,.36,.28][l],rabo:!l});let m=[e,e,e*.6][l];for(let h=0;h<m&&u.length;h++){let v=u[_t(s()*u.length)];for(let p=0;p<i;p++){let g=Le(v.p,lt([v.p[0]-d[0],(v.p[1]-d[1])*.4,v.p[2]-d[2]]),o*(.6+.6*s())),x=[g[0]+(s()-.5)*2.4*t*(i-1),g[1]-t*a-s()*.1,g[2]+(s()-.5)*2.4*t*(i-1)];r.brota("fruto",s(),Le(x,[0,1,0],t*.6),()=>r.pega(f,Re(x,[(s()-.5)*.3,1,(s()-.5)*.3],s()*_e,t*G(.85,1.1,s())),G(.9,1.06,s())))}}},Qr=(n,e={})=>(t,i,a,o)=>{if(a)return;let r=[0,1].map(s=>ri(new pi,n,Bt(s*31+3),{fino:e.fino??.7,sinPie:e.sinPie??!0}));o.flores.forEach((s,l)=>t.brota("flor",s.az,s.p,()=>t.pega(r[l%2],Re(s.p,s.n,s.az*_e,s.t*(e.talla??.94)))))},c1=(n,e,t)=>{let o=(r,s)=>n.tubo([[...r,.018],[...s,.018]],t?3:5,{col:(l,c)=>qe(["#7d6748","#a58c66","#8a7352"],Ie(.5+.5*I(c*23+l*9))),dat:[se.tallo,0,.15,.5]});for(let r of[-.5,.5])o([r,0,0],[r,2.35,0]);for(let r=1;r<5;r++)o([-.5*1.12,r*.55,.02],[.5*1.12,r*.55,.02])},bd=(...n)=>(e,t,i,a)=>n.forEach(o=>o(e,t,i,a)),Rn=(n,e,t,i,a,o)=>t.vivo?n.brota(i,e()*.94,a,o):t[i]&&o(),on=(n,e,t,i,a={})=>({alto:n,semilla:e,rigidez:.05,detalle:2,hoja:{},florece:!0,mata:{n:5,radio:.4,alto:n,ancho:.8,abre:10,dibujos:2,cruce:1,sombra:.55,dobla:.04,desde:1,...t,dibuja:(o,r,s,l,c)=>i(o,r,{flor:l,fruto:c,i:s})},cuerpo:(o,r,s,l)=>{if(!s)for(let c of l.pies)o.con(Re(c.p,c.d,c.giro,c.h),()=>i(o,r,{vivo:!0}))},...a});function fn(n,e,{alto:t=1,grueso:i=.012,col:a="#6b8a3f",o=[0,0,0],d:r=[0,1,0],comba:s=.12,lados:l=6,punta:c=.55}){let u=e()*_e,d=f=>Le(Le(o,lt(r),t*f),[B(u),0,I(u)],s*t*f*f);return n.tubo([0,.25,.5,.75,1].map(f=>[...d(f),i*G(1,c,f)]),l,{col:a,dat:Yn()}),d}function Ci(n,e,t,i,{n:a=10,desde:o=.08,hasta:r=.9,talla:s=.2,forma:l=()=>1,abre:c=[78,40],giro:u=Ke,fino:d=.7,opuestas:f=!1}){for(let m=0;m<a;m++){let h=G(o,r,a>1?m/(a-1):.5),v=t(h),p=f?_t(m/2)*(xe/2)+m%2*xe:m*u+e()*.4,g=G(c[0],c[1],h)*ct+(e()-.5)*.25,x=s*l(h)*G(.85,1.12,e()),_=[B(p)*I(g),B(g),I(p)*I(g)];n.con(Zn(v,_,x/(i.largo||1)),()=>Q0(n,i,e,{fino:d}))}}function Zn(n,e,t){let i=lt(e),a=lt(_n(i,[0,1,1e-4])),o=_n(a,i),r=Re([0,0,0]);return r.set(a[0]*t,i[0]*t,o[0]*t,n[0],a[1]*t,i[1]*t,o[1]*t,n[1],a[2]*t,i[2]*t,o[2]*t,n[2],0,0,0,1),r}var la=(n,e,t,i,a,o,r,s={})=>Rn(n,e,t,"flor",a,()=>n.con(Re(a,o,e()*_e,r),()=>ri(n,i,e,{sinPie:!0,fino:t.vivo?.75:.5,...s}))),es=(n,e,t,i,a,o,r,s={})=>Rn(n,e,t,"fruto",Le(a,o,r*.5),()=>n.con(Re(a,o,e()*_e,r),()=>$r(n,i,e,{fino:t.vivo?.7:.4,...s})));function tu(n,e,t,i,{col:a=["#46663a","#7c9a5b"],hondo:o=.2,areola:r=.09}={}){let s=t*[5,3,2][i],l=Ka(lt([0,1,0])),c=0,u=e.map((m,h)=>(h&&(c+=At([0,1,2].reduce((v,p)=>v+(m[p]-e[h-1][p])**2,0))),c)),d=[],f=l;e.forEach((m,h)=>{let v=e[Ue(0,h-1)],p=e[ft(e.length-1,h+1)],g=lt([p[0]-v[0],p[1]-v[1],p[2]-v[2]]);f=lt(Le(f,g,-(f[0]*g[0]+f[1]*g[1]+f[2]*g[2]))),d.push([f,_n(g,f)])}),n.parche(s,e.length-1,(m,h)=>{let v=We(h*(e.length-1)),p=e[v],[g,x]=d[v],_=m*_e,y=p[3]*(1-o*me(Kt(B(_*t/2)),1.4));return[0,1,2].map(M=>p[M]+(g[M]*B(_)+x[M]*I(_))*y)},{cierra:!0,voltea:!0,col:(m,h)=>qe(a,Ie(.25+.6*Kt(I(m*_e*t/2))+.15*h)),dat:[se.espina,0,.35,.5],uv:(m,h)=>[m*t+1e-4,u[We(h*(e.length-1))]/r]})}var _d=n=>{let[e,t,i,a]=n[n.length-1],o=n[n.length-2],r=lt([e-o[0],t-o[1],i-o[2]]);for(let s of[.35,.65,.88,1])n.push([e+r[0]*a*s,t+r[1]*a*s,i+r[2]*a*s,a*At(Ue(4e-4,1-s*s))]);return n},nu=(n,e=9)=>({tipo:"lisa",col:n,celdas:e,talla:1,liquen:.4}),mo=(n,e,t,i)=>({n,desde:e,abre:t,pie:i}),go=n=>({tronco:{radio:.045,punta:.006,curva:.05,raiz:{sube:.6,fuera:.2,lobulos:3}},corteza:nu(["#5a4d3c","#8d7c64","#a2937a"]),detalle:1.5,rigidez:.03,...n}),Fa={tipo:"simple",largo:1,ancho:.1,beta:[.4,.9],clase:se.paralela,trans:.7,brillo:.5,pasos:9,cara:3};var ky={alto:9,semilla:201,rigidez:.001,hoja:{},raiz:"extendida",cuerpo(n,e,t){let a=[22,12,7][t],o=[];for(let l=0;l<=a;l++){let c=l/a;o.push([.1*I(c*2),c*8.6,.08*I(c*3),.27*G(.82,1,I(xe*Ie(c*.85+.12)))])}tu(n,_d(o),16,t);let r=4,s=[o[o.length-1]];for(let l=0;l<r;l++){let c=l*Ke+e(),u=G(2.9,4.9,e()),d=G(1.6,3.6,e()),f=G(.62,.9,e()),m=[],h=[16,9,6][t],v=G(.15,.2,e());for(let p=0;p<=h;p++){let g=p/h,x=ft(1,g*2.6),_=I(x*xe*.5)*f,y=(1-B(x*xe*.5))*f*.8+Ue(0,g-.385)*d*1.6;m.push([B(c)*_,u+y,I(c)*_,v*G(.7,1,ft(1,g*3))])}n.brota(.34+l*.12,0,[0,u,0],()=>tu(n,_d(m),12,t)),s.push(m[m.length-1])}for(let[l,c,u]of s)for(let d=0;d<(t>1?4:9);d++){let f=d*Ke,m=.06+.1*At(d/9),h=[l+B(f)*m,c-m*.5,u+I(f)*m];n.brota("flor",e()*.9,h,()=>t?n.con(Re(h,[B(f)*.6,1,I(f)*.6],0,.06),()=>n.esfera(1,5,{col:"#f4f1dc",dat:[se.petalo,.6,.2,.5]})):n.pega(Kr("saguaro",d%3),Re(h,[B(f)*.6,1,I(f)*.6],f,.13))),d%2&&n.brota("fruto",e()*.9,h,()=>n.con(Re(h,[B(f)*.7,1,I(f)*.7],0,.05),()=>n.esfera(1,6,{col:"#b3302f",dat:[se.piel,.1,.5,.5]},1.5)))}}},Vy={alto:2.8,semilla:203,rigidez:.003,detalle:1.6,hoja:{},cuerpo(n,e,t){let i=[14,9,6][t],a=[9,6,4][t],o=[],r=(s,l,c,u,d,f)=>{let m=lt(l),h=lt(Le(c,m,-(c[0]*m[0]+c[1]*m[1]+c[2]*m[2]))),v=_n(h,m),p=u*.36;if(n.brota(f,0,s,()=>n.parche(i,a,(x,_)=>{let y=x*_e,M=me(I(xe*Ie(_*.985+.008)),.62)*G(.62,1.08,me(_,.7)),S=B(y)*p*M,b=I(y)*u*.062*me(Ue(M,.02),.6);return[0,1,2].map(E=>s[E]+h[E]*S+m[E]*_*u+v[E]*b)},{cierra:!0,voltea:!0,col:(x,_)=>qe(d<1?["#6d6a44","#7f8450"]:["#4f7440","#86a75c","#9abf6a"],Ie(d*.22+_*.35)),dat:[se.espina,1,.4,.5],uv:(x,_)=>[.5+(B(x*_e)*.5+.5)*5,_*7]})),o.push({o:s,x:h,y:m,z:v,L:u,W:p,nivel:d,nace:f}),d>3)return;let g=d===0?3:e()<.6?2:1;for(let x=0;x<g;x++){let _=g===1?(e()-.5)*.9:(x/(g-1)-.5)*1.5,y=[0,1,2].map(S=>s[S]+h[S]*I(_)*p*.92+m[S]*u*(.55+.42*B(_))),M=(e()-.5)*1.5;r(y,Le(Le(m,h,I(_)*.95),v,(e()-.5)*.7),Le(h.map(S=>S*B(M)),v,I(M)),u*G(.76,.92,e()),d+1,ft(.9,f+.16))}};for(let s=0;s<3;s++){let l=s*Ke+e();r([B(l)*.22,-.05,I(l)*.22],[B(l)*.35,1,I(l)*.35],[I(l),0,-B(l)],.78,0,.01)}for(let s of o)if(s.nivel>1)for(let l=0;l<4;l++){let c=(l/3-.5)*1.7,u=[0,1,2].map(f=>s.o[f]+s.x[f]*I(c)*s.W*.94+s.y[f]*s.L*(.52+.47*B(c))),d=Le(s.y,s.x,I(c));e()<.3?n.brota("flor",e()*.9,u,()=>t?n.con(Re(Le(u,d,.05),d,0,.045),()=>n.esfera(1,5,{col:"#f2c12c",dat:[se.petalo,.6,.2,.5]})):n.pega(Kr("cactus",l%3),Re(Le(u,d,.05),d,e()*6,.1))):e()<.8&&n.brota("fruto",e()*.9,u,()=>n.con(Re(Le(u,d,.035),d,0,.085),()=>$r(n,"tuna",e,{fino:t?.35:.6,rabo:!1})))}}},Gy={alto:1.1,semilla:205,rigidez:0,detalle:2,hoja:{},cuerpo(n,e,t){let a=[16,9,6][t],o=[];for(let r=0;r<=a;r++){let s=r/a;o.push([0,1.02*(.5-.5*B(xe*G(.1,.985,s)))-.03,0,.44*me(I(xe*G(.1,.985,s)),.62)])}if(tu(n,o,26,t,{col:["#3f6136","#6f9455"],hondo:.2,areola:.075}),!t)for(let r=0;r<26;r++)for(let s=1;s<15;s++){let l=(r+.5)/26*_e+(s%2,0),c=G(.12,.96,s/15),u=o[We(c*a)],d=u[3],f=[-B(l)*d,u[1],I(l)*d],m=[-B(l),.35+(c-.5),I(l)];for(let h=0;h<3;h++){let v=Le(m,[(e()-.5)*1.3,(e()-.5)*1.3,(e()-.5)*1.3]);n.tubo([[...f,.0035],[...Le(f,lt(v),.055+.03*e()),6e-4]],3,{col:qe(["#d9b45a","#f1dfa4"],e()),dat:Yn(e())})}}n.torno(12,3,r=>[.13*I(r*xe*.5),1-.03*r],{col:"#d9cc9b",dat:[se.polen,0,.1,.5]});for(let r=0;r<12;r++){let s=r*Ke,l=.05+.1*At(r/12),c=[B(s)*l,1-l*.2,I(s)*l];n.brota("flor",e()*.9,c,()=>t?n.con(Re(c,[B(s)*.4,1,I(s)*.4],0,.035),()=>n.esfera(1,5,{col:"#f4cf35",dat:[se.petalo,.6,.2,.5]})):n.pega(Kr("cactus",r%3),Re(Le(c,[0,1,0],.03),[B(s)*.4,1,I(s)*.4],s,.085)))}}},Hy={alto:1.9,semilla:207,rigidez:.002,detalle:1.8,hoja:{},cuerpo(n,e,t){let a=[11,6,4][t],o=[8,6,4][t];for(let r=0;r<32;r++){let s=r/31,l=r*Ke,c=G(4,84,me(s,.8))*ct,u=G(1.3,1.65,I(xe*ft(1,s+.2)))*G(.92,1.06,e()),d=.25*G(.7,1.1,s),f=[B(l),I(l)],m=[-I(l),0,B(l)],h=v=>{let p=c+.2*I(xe*v)-.2*v*v,g=u*v;return[f[0]*(.09+I(p)*g),.04+.22*(1-s)+B(p)*g,f[1]*(.09+I(p)*g),p]};if(n.brota(.02+.5*(1-s)*.9,0,[0,.05,0],()=>n.parche(o,a,(v,p)=>{let[g,x,_,y]=h(p),M=v*_e,S=me(Ie(1-p),.62)*G(.72,1.08,I(xe*ft(1,p*1.5)))+.004,b=B(M)*d*S,E=(I(M)>0?.16:.5)*I(M)*d*S*.8+me(B(M),2)*d*S*.42,z=[-B(y)*f[0],I(y),-B(y)*f[1]];return[g+m[0]*b+z[0]*E,x+z[1]*E,_+m[2]*b+z[2]*E]},{cierra:!0,col:(v,p)=>p>.96?[.03,.02,.015]:qe(["#4c6d62","#7f9f8f","#a3bba8"],Ie(.2+.5*p+.25*I(v*_e))),dat:[se.paralela,.1,.35,e()]})),!t)for(let v=1;v<13;v++)for(let p of[-1,1]){let g=v/14,[x,_,y,M]=h(g),S=me(1-g,.62)*G(.72,1.08,I(xe*ft(1,g*1.5)))*d,b=[-B(M)*f[0],I(M),-B(M)*f[1]],E=[x+m[0]*p*S+b[0]*S*.42,_+b[1]*S*.42,y+m[2]*p*S+b[2]*S*.42];n.tubo([[...E,.006],[E[0]+m[0]*p*.02,E[1]+.006,E[2]+m[2]*p*.02,8e-4]],3,{col:"#4a2f22",dat:Yn()})}}for(let r of["flor","fruto"])n.brota(r,.05,[0,.4,0],()=>{let l=r==="fruto";n.tubo([0,.3,.6,1].map(c=>[.04*I(c*4),.3+5.4*c,0,G(.075,.02,c)*(l?1.03:1)]),t?5:9,{col:l?"#9c9565":["#7f9a5c","#a5ab6c"][t?1:0],dat:Yn()});for(let c=0;c<18;c++){let u=G(.5,.98,c/17),d=c*Ke,f=G(.85,.2,(u-.5)*2),m=.3+5.4*u,h=[B(d)*f,m+f*.35,I(d)*f];n.tubo([[0,m,0,.018],[h[0]*.6,m+f*.12,h[2]*.6,.014],[...h,.01]],4,{col:"#8f9c5a",dat:Yn()});let v=[34,13,5][t],p=.2*G(1.1,.75,u);for(let g=0;g<(l?v*.55:v);g++){let x=g*Ke,_=At((g+.5)/v)*p,y=Le(h,[B(x)*_,.05-_*_*.9+e()*.025,I(x)*_]),M=[1,1.9,3.4][t];n.con(Re(y,[B(x)*_*3.2,1,I(x)*_*3.2],0,l?[.014*M,.03*G(1,M,.5),.014*M]:[.0115*M,.043*G(1,M,.25),.0115*M]),()=>n.esfera(1,t?4:5,{col:(S,b)=>qe(l?["#6f6a40","#57472f"]:["#8fa04a","#d2c14c","#e8d263"],Ie(b*.8+e()*.25)),dat:[l?se.piel:se.petalo,.4,.2,e()]}))}}})}},{jacaranda:Wy,encino:qy,pino:OA,ahuehuete:jy,ceiba:Xy,palma:BA,secuoya:Yy,araucaria:Zy,helecho:Jy,helechito:$y,cola:Ky,sauce:Qy}=ho,{ginkgo:e3,magnolia:t3,cicada:kA,nenufar:n3}=Da;var Ri={ahuehuete:jy,encino:qy,ceiba:Xy,helecho:Jy,araucaria:Zy,helechito:$y,cola:Ky,magnolia:t3,nenufar:n3,sauce:Qy,ginkgo:{...e3},secuoya:Yy,jacaranda:{...Wy,florece:{dibuja:l1({id:"jacaranda",n:8,flores:19,largo:.34,talla:.1,ancho:.12})}},cerezo:{alto:8,semilla:109,tronco:{radio:.21,punta:.01,curva:.08,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"lenticelas",col:["#3b2a24","#7a5c4c","#8f7262"],celdas:6,talla:.7,liquen:.2},copa:{perfil:"abanico",radio:4.8,base:.26,lobulos:15,puntos:1150,finura:38,horqueta:mo(4,.62,42)},hoja:{tipo:"simple",largo:.1,ancho:.52,beta:[.95,1.15],dientes:[14,.12],col:["#38642a","#77a047"],brillo:.45,trans:.8},ramita:{hojas:80,talla:.135,laterales:7,sub:1,madera:"#5d463a"},follaje:{carta:1.1,cada:.38,madera:.06,max:2e3},caduca:!0,otono:["#d0602a","#a83a24"],florece:{dibuja:eu({id:"cerezo",n:150,talla:.085,desde:.08,abre:90})},cuerpo:dl({id:"cereza",n:100,talla:.032,racimo:2,baja:2,fuera:.5})},bugambilia:go({alto:3.6,semilla:127,copa:{rota:.34,perfil:"esfera",radio:2.3,base:.04,lobulos:9,puntos:520,finura:26,chato:.8},hoja:{tipo:"simple",largo:.06,ancho:.66,beta:[.7,1.05],col:["#33642a","#76a044"],trans:.85,brillo:.4},ramita:{hojas:62,talla:.14,laterales:6,sub:1,madera:"#7a6248"},follaje:{carta:.85,cada:.27,madera:.03,max:1500,cuelga:.35},florece:{conHoja:!0,dibuja:eu({id:"bugambilia",n:130,talla:.105,desde:.25,junta:1.7})}}),hibisco:go({alto:2.6,semilla:129,copa:{rota:.3,perfil:"huevo",radio:1.25,base:.05,lobulos:12,puntos:520,finura:28,horqueta:mo(4,.1,32,.12)},hoja:{tipo:"simple",largo:.09,ancho:.66,beta:[.62,1.1],dientes:[7,.16],col:["#24531f","#5f8f34"],brillo:.85,trans:.6},ramita:{hojas:34,talla:.21,laterales:5,sub:1,madera:"#7a6a50"},follaje:{justo:!0,carta:.6,cada:.2,madera:.03,max:1100},flores:{n:72,talla:.22,copa:.3,lejos:.5,arriba:.4,desde:1,dibuja:Jr("hibisco")},cuerpo:Qr("hibisco",{fino:.45})}),nochebuena:go({alto:2.6,semilla:131,tronco:{radio:.04,punta:.006,curva:.05,raiz:{sube:.5,fuera:.2,lobulos:3}},copa:{rota:.24,perfil:"abanico",radio:1.25,base:.08,lobulos:10,puntos:500,finura:28,horqueta:mo(5,.1,38,.15)},hoja:{tipo:"simple",largo:.14,ancho:.52,beta:[.95,1.1],lobulos:[2,.3],col:["#24522a","#5b8c3e"],brillo:.35,trans:.7,peciolo:.4},ramita:{hojas:26,talla:.28,laterales:4,sub:1,madera:"#7d7a58"},follaje:{justo:!0,carta:.6,cada:.2,madera:.03,max:1e3},flores:{n:88,talla:.38,copa:-.12,lejos:.55,arriba:1.1,desde:1,dibuja:Jr("nochebuena")},cuerpo:Qr("nochebuena",{fino:.5})}),rosa:go({alto:1.5,semilla:133,detalle:2,tronco:{radio:.024,punta:.004,curva:.05,raiz:{sube:.4,fuera:.2,lobulos:3}},corteza:nu(["#4c5a30","#6f7d44","#8a8f58"]),copa:{rota:.3,perfil:"abanico",radio:.74,base:.07,lobulos:10,puntos:460,finura:26,horqueta:mo(5,.1,40,.09)},hoja:{tipo:"pinnada",largo:.11,foliolos:2,folio:{largo:.46,ancho:.64,beta:[.8,1],dientes:[9,.14],pasos:6,cara:2},abre:66,col:["#1f4622","#557f38"],brillo:.6,trans:.6},ramita:{hojas:18,talla:.27,laterales:4,sub:1,madera:"#6b7a44"},follaje:{justo:!0,carta:.4,cada:.15,madera:.02,max:700},flores:{n:64,talla:.17,copa:.3,lejos:.55,arriba:.9,desde:1,dibuja:Jr("rosa")},cuerpo:Qr("rosa",{fino:.42})}),pasiflora:go({alto:2.6,semilla:135,tronco:{radio:.02,punta:.006,curva:.03,raiz:{sube:.4,fuera:.2,lobulos:3}},copa:{perfil:"columna",radio:.72,base:.04,lobulos:16,puntos:520,finura:30,chato:.8,horqueta:mo(3,.3,12)},hoja:{tipo:"palmeada",largo:.1,col:["#2c5c26","#6f9d40"],trans:.8,brillo:.6,peciolo:.4,polar:uo.maracuya},ramita:{hojas:34,talla:.22,laterales:5,sub:1,madera:"#7d8a4c"},follaje:{justo:!0,carta:.5,cada:.19,madera:.03,max:1100,cuelga:.3},flores:{n:70,talla:.19,copa:.2,lejos:.55,arriba:.1,desde:1,dibuja:Jr("pasiflora")},cuerpo:bd(Qr("pasiflora",{fino:.4}),dl({id:"maracuya",n:44,talla:.1,fuera:.1,baja:.9}),c1)}),saguaro:ky,nopal:Vy,biznaga:Gy,maguey:Hy};Object.assign(Ri,{tulipan:on(.48,151,{n:9,radio:.32,ancho:.7,abre:7},(n,e,t)=>{for(let i=0;i<3;i++){let a=i*Ke+e();n.con(Zn([0,0,0],[B(a)*G(.25,.6,e()),1,I(a)*G(.25,.6,e())],G(.6,.85,e())),()=>Ei(n,{...Fa,ancho:.24,beta:[.42,.85],cae:.5,pliegue:.5,col:["#4f7d58","#8cb07c"]},e))}Rn(n,e,t,"flor",[0,.1,0],()=>{let i=fn(n,e,{alto:.82,grueso:.014,col:"#8aa968",comba:.03});n.con(Re(i(.99),[0,1,0],e()*6,.24),()=>ri(n,"tulipan",e,{sinPie:!0,fino:t.vivo?.8:.6}))})}),amapola:on(.62,153,{n:8,radio:.45,ancho:.8},(n,e,t)=>{let i={tipo:"simple",largo:1,ancho:.46,beta:[.9,1],lobulos:[6,.72],dientes:[16,.2],col:["#3f6f3a","#7ba25a"],trans:.7,brillo:.2};for(let a=0;a<9;a++){let o=a*Ke;n.con(Zn([0,.02,0],[B(o),G(.4,1.2,e()),I(o)],G(.3,.46,e())),()=>Ei(n,i,e,{fino:.7}))}for(let a=0;a<3;a++)Rn(n,e,t,a<2?"flor":"fruto",[0,.1,0],()=>{let o=a*2.2+e(),r=fn(n,e,{alto:G(.8,1,e())*.94,grueso:.007,d:[B(o)*.2,1,I(o)*.2],comba:.08,col:"#6f8f4c"}),s=r(1);a<2?n.con(Re(s,[B(o)*.3,1,I(o)*.3],e()*6,.15),()=>ri(n,"amapola",e,{sinPie:!0,fino:t.vivo?.75:.55})):n.con(Re(s,[0,1,0],0,.06),()=>$r(n,"amapola",e,{fino:.7,rabo:!1}))})}),lirio:on(1.05,155,{n:5,radio:.4,ancho:.62},(n,e,t)=>{let i=fn(n,e,{alto:.86,grueso:.011,col:"#6d8f44",comba:.05});Ci(n,e,i,{...Fa,ancho:.17,beta:[.5,1],col:["#3c6d2e","#7fa848"],cae:.55},{n:26,desde:.08,hasta:.88,talla:.29,forma:a=>G(1,.45,a),abre:[84,52]});for(let a=0;a<4;a++){let o=a*1.7+e(),r=i(.9+a*.03),s=Le(r,[B(o)*.09,.06,I(o)*.09]);Rn(n,e,t,"flor",r,()=>{n.tubo([[...r,.006],[...s,.005]],5,{col:"#7f9a4c",dat:Yn()}),n.con(Re(s,[B(o),.45,I(o)],e()*6,.17),()=>ri(n,"lirio",e,{sinPie:!0,fino:t.vivo?.75:.55}))})}}),girasol:on(2.3,157,{n:3,radio:.42,ancho:.62,abre:4},(n,e,t)=>{let i=fn(n,e,{alto:.93,grueso:.0095,col:"#6f8c42",comba:.03,punta:.8,lados:8});Ci(n,e,i,{tipo:"palmeada",largo:1,polar:uo.girasol,col:["#2f5f24","#6d9a3c"],trans:.7,brillo:.2,peciolo:.42,cae:.7,onda:.05,nervio:"#8fa85a"},{n:14,desde:.1,hasta:.92,talla:.18,forma:a=>G(1.1,.5,a*a),abre:[70,56]}),Rn(n,e,t,"flor",i(.96),()=>n.con(Re(Le(i(1),[.02,.012,.02]),t.vivo?[.45*B(e()*_e),.55,.8]:[.1,.4,1],0,.2),()=>ri(n,"girasol",e,{sinPie:!0,fino:t.vivo?.8:.55})))}),cempasuchil:on(.82,159,{n:6,radio:.4,ancho:.8,abre:12},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*Ke+e(),o=fn(n,e,{alto:G(.76,.95,e()),grueso:.011,d:[B(a)*.34,1,I(a)*.34],comba:-.1,col:"#66843c"});Ci(n,e,o,{tipo:"pinnada",largo:1,foliolos:5,folio:{largo:.34,ancho:.32,beta:[.8,1],pasos:4,cara:2},abre:58,col:["#2c5a26","#6a9640"],trans:.8,brillo:.3,peciolo:.05},{n:9,desde:.12,hasta:.93,talla:.3,forma:r=>G(1,.62,r),giro:Ke,abre:[68,48]}),la(n,e,t,"cempasuchil",Le(o(1),[0,.03,0]),[B(a)*.35,1,I(a)*.35],.15,{fino:.45})}}),dalia:on(1.15,161,{n:5,radio:.45,ancho:.8},(n,e,t)=>{for(let i=0;i<5;i++){let a=i*Ke+e(),o=fn(n,e,{alto:G(.72,.95,e()),grueso:.011,d:[B(a)*.36,1,I(a)*.36],comba:-.08,col:"#5f6f3c"});Ci(n,e,o,{tipo:"pinnada",largo:1,foliolos:2,folio:{largo:.46,ancho:.56,beta:[.85,1],dientes:[8,.14],pasos:6,cara:3},abre:62,col:["#2b5426","#64903c"],trans:.75,brillo:.35,peciolo:.2},{n:8,desde:.12,hasta:.82,talla:.24,forma:r=>G(1.05,.65,r),opuestas:!0}),la(n,e,t,i%3===2?"daliaSilvestre":"dalia",Le(o(1),[0,.02,0]),[B(a)*.5,.9,I(a)*.5+(t.vivo?0:.4)],.17,{fino:t.vivo?.7:.5})}}),lavanda:on(.62,163,{n:7,radio:.34,ancho:.95,abre:14},(n,e,t)=>{for(let i=0;i<30;i++){let a=i*Ke,o=At(i/30)*.12,r=[B(a)*G(.1,.62,o*8),1,I(a)*G(.1,.62,o*8)];n.con(Zn([B(a)*o,0,I(a)*o],r,G(.3,.52,e())),()=>Ei(n,{...Fa,ancho:.05,col:["#5d7a62","#a0b397"],pasos:4,cara:2,cae:.2},e))}Rn(n,e,t,"flor",[0,.2,0],()=>{for(let i=0;i<22;i++){let a=i*Ke,o=At(i/22),r=fn(n,e,{alto:G(.76,.98,e()),grueso:.0042,d:[B(a)*o*.42,1,I(a)*o*.42],comba:.04,col:"#7f9a78",lados:3});for(let s=0;s<8;s++)for(let l=0;l<4;l++){let c=r(G(.76,1,s/7)),u=l/4*_e+s,d=.02*I(xe*G(.25,.95,s/7))+.004,f=[c[0]+B(u)*d,c[1]+.012,c[2]+I(u)*d];n.tubo([[c[0],c[1],c[2],.003],[...f,.0105],[f[0]+B(u)*.005,f[1]+.016,f[2]+I(u)*.005,.002]],4,{col:qe(["#4b3a8f","#7a62c4","#a591e0"],e()),dat:[se.petalo,.5,.2,e()]})}}})},{otono:["#9aa58f","#8d9a80"]}),alcatraz:on(.95,165,{n:4,radio:.4,ancho:.95},(n,e,t)=>{for(let i=0;i<7;i++){let a=i*Ke+e()*.4,o=G(.16,.62,i/6),r=fn(n,e,{alto:G(.5,.72,e()),grueso:.014,d:[B(a)*o,1,I(a)*o],comba:.1,col:"#6f9a48"});n.con(Zn(r(1),[B(a)*.8,.7,I(a)*.8],.3),()=>vd(n,{largo:1,polar:uo.alcatraz,cae:.7,onda:.05,col:["#24571f","#5f9636"],brillo:.9,trans:.7},e))}for(let i=0;i<3;i++){let a=i*2.3+1;Rn(n,e,t,"flor",[0,.1,0],()=>{let o=fn(n,e,{alto:G(.66,.84,e()),grueso:.015,d:[B(a)*.24,1,I(a)*.24],comba:.06,col:"#7fa351"});n.con(Re(o(.98),[B(a)*.3,1,I(a)*.3],t.vivo?e()*6:e()-.5,.2),()=>ri(n,"alcatraz",e))})}}),paraiso:on(1.3,167,{n:5,radio:.5,ancho:.8},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*Ke+e()*.4,o=G(.08,.42,i/5),r=fn(n,e,{alto:G(.42,.56,e()),grueso:.012,d:[B(a)*o,1,I(a)*o],comba:.05,col:"#7f9a5c"});n.con(Zn(r(1),[B(a)*o,.95,I(a)*o],.42),()=>Ei(n,{largo:1,ancho:.38,beta:[.62,.75],cae:.18,pliegue:.5,col:["#3c6a4a","#7fa27a"],clase:se.hoja,brillo:.5,trans:.45,pasos:10,cara:4},e))}for(let i=0;i<2;i++){let a=i*2.6+.4;Rn(n,e,t,"flor",[0,.1,0],()=>{let o=fn(n,e,{alto:G(.8,.94,e()),grueso:.011,d:[B(a)*.12,1,I(a)*.12],comba:.04,col:"#6f9250"});n.con(Re(o(1),[0,1,0],t.vivo?e()*6:i*xe,.22),()=>ri(n,"paraiso",e))})}}),orquidea:on(.42,169,{n:4,radio:.22,ancho:.95},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*Ke,o=.05+.13*At(i/6),r=B(a)*o,s=I(a)*o;n.con(Re([r,.09,s],[B(a)*.2,1,I(a)*.2],0,[.062,.12,.062]),()=>n.esfera(1,10,{col:"#8aa35c",dat:[se.paralela,.1,.5,e()]})),n.con(Zn([r,.2,s],[B(a)*.7,1,I(a)*.7],.42),()=>Ei(n,{...Fa,ancho:.17,beta:[.5,.7],col:["#43702f","#84a94e"],cae:.35,pliegue:.35},e))}for(let i=0;i<3;i++){let a=i*2.1+e();Rn(n,e,t,"flor",[0,.2,0],()=>{let o=fn(n,e,{alto:.72,grueso:.007,d:[B(a)*.35,1,I(a)*.35],comba:.1,col:"#7f8f4c"});n.con(Re(o(1),t.vivo?[0,1,0]:[0,1,0],t.vivo?-a+xe/2:e()-.5,.34),()=>ri(n,"orquidea",e))})}}),jitomate:on(1.35,171,{n:3,radio:.35,ancho:.66},(n,e,t)=>{let i={tipo:"pinnada",largo:1,foliolos:3,folio:{largo:.4,ancho:.52,beta:[.8,1.1],lobulos:[3,.4],pasos:7,cara:3},abre:66,col:["#2f5c26","#6f9a42"],trans:.75,brillo:.2,peciolo:.15,cae:.5};for(let a=0;a<3;a++){let o=a*Ke+e(),r=fn(n,e,{alto:G(.78,.96,e()),grueso:.01,d:[B(o)*.2,1,I(o)*.2],col:"#6f9048"});Ci(n,e,r,i,{n:9,desde:.14,hasta:.97,talla:.27,abre:[80,44]});for(let s=0;s<3;s++){let l=r(.3+s*.22),c=o+s*2.2,u=Le(l,[B(c)*.06,-.03,I(c)*.06]);for(let d=0;d<3;d++)es(n,e,t,"jitomate",Le(u,[B(d*2.1)*.035,-.02*d,I(d*2.1)*.035]),[0,1,0],.062);la(n,e,t,"jitomate",Le(l,[B(c+1)*.07,.02,I(c+1)*.07]),[B(c),-.3,I(c)],.035)}}},{fructifica:!0}),chile:on(.8,173,{n:4,radio:.3,ancho:.85},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*Ke+e(),o=fn(n,e,{alto:G(.76,.95,e()),grueso:.011,d:[B(a)*.5,1,I(a)*.5],comba:-.12,col:"#5f8a3c"});Ci(n,e,o,{tipo:"simple",largo:1,ancho:.46,beta:[.8,1.2],col:["#2a5d22","#64973a"],brillo:.6,trans:.75,peciolo:.3,pasos:6},{n:11,desde:.2,hasta:.98,talla:.145});for(let r=0;r<3;r++){let s=o(.45+r*.2),l=e()*_e;es(n,e,t,"chile",Le(s,[B(l)*.03,-.07,I(l)*.03]),[(e()-.5)*.4,1,(e()-.5)*.4],.12),la(n,e,t,xd,Le(s,[B(l)*.04,-.01,I(l)*.04]),[B(l),-.4,I(l)],.035,{fino:.4})}}},{fructifica:!0}),calabaza:on(.62,175,{n:9,radio:1.25,ancho:1.5,abre:4},(n,e,t)=>{{let o=e()*_e;n.tubo([0,.35,.7,1].map(r=>[B(o+r*.9)*1.25*r,.05+.05*I(r*7),I(o+r*.9)*1.25*r,.02-.012*r]),5,{col:"#86a04e",dat:Yn()})}for(let o=0;o<7;o++){let r=o*Ke+e(),s=G(.5,1.1,e()),l=fn(n,e,{alto:G(.55,.9,e()),grueso:.016,d:[B(r)*s,.8,I(r)*s],comba:0,col:"#7f9a4c"});n.con(Zn(l(1),[B(r),.35,I(r)],.36),()=>vd(n,{largo:1,polar:uo.calabaza,cae:.35,onda:.05,col:["#2f5f27","#6c9a42"],trans:.75,brillo:.15},e))}let i=e()*_e,a=[B(i)*.3,0,I(i)*.3];la(n,e,t,"calabaza",Le(a,[0,.42,0]),[B(i)*.4,1,I(i)*.4],.32),e()<.75&&es(n,e,t,"calabaza",[-a[0]*1.1,.2,-a[2]*1.1],[.1,1,.1],.42)},{fructifica:!0}),frijol:on(.6,177,{n:6,radio:.34,ancho:.9},(n,e,t)=>{for(let i=0;i<4;i++){let a=i*Ke+e(),o=fn(n,e,{alto:G(.7,.95,e()),grueso:.008,d:[B(a)*.4,1,I(a)*.4],col:"#6d9143"});Ci(n,e,o,{tipo:"digitada",foliolos:3,tallito:.3,abre:100,largo:1,ancho:.8,beta:[.62,1.05],peciolo:.55,col:["#33682a","#77a848"],trans:.85,brillo:.2},{n:7,desde:.2,hasta:.98,talla:.2});for(let r=0;r<3;r++){let s=o(.4+r*.2),l=e()*_e;es(n,e,t,"frijol",Le(s,[B(l)*.05,-.11,I(l)*.05]),[B(l)*-.2,1,I(l)*-.2],.2),Rn(n,e,t,"flor",s,()=>{for(let c=0;c<4;c++){let u=Le(s,[B(l)*.05,.03+c*.02,I(l)*.05]);for(let d of[-1,0,1])n.con(Re(u,[d*.7,.8,.4],0,1),()=>Ei(n,{largo:.034,ancho:1,beta:[.8,.5],clase:se.petalo,col:["#e9d3f0","#fbf4fb"],pasos:3,cara:2},e))}})}}},{fructifica:!0}),zanahoria:on(.42,179,{n:8,radio:.3,ancho:.95,abre:14},(n,e)=>{for(let t=0;t<9;t++){let i=t*Ke+e()*.3,a=G(.1,.75,t/8);n.con(Zn([0,0,0],[B(i)*a,1,I(i)*a],G(.75,1.02,e())),()=>Q0(n,{tipo:"fronda",largo:1,ancho:.5,pinnas:9,folio:{n:7,ancho:.3},abre:58,silueta:o=>o<.32?0:me(I(xe*Ie((o-.3)/.72)),.7),col:["#3b7530","#86b850"],nervio:"#8fae5c",sinPeciolo:!0},e))}},{florece:!1}),papa:on(.6,181,{n:6,radio:.34,ancho:.95},(n,e,t)=>{for(let i=0;i<5;i++){let a=i*Ke+e(),o=fn(n,e,{alto:G(.7,.92,e()),grueso:.013,d:[B(a)*.4,1,I(a)*.4],col:"#6b8a48"});Ci(n,e,o,{tipo:"pinnada",largo:1,foliolos:3,folio:{largo:.42,ancho:.66,beta:[.75,.95],pasos:5,cara:3},abre:66,col:["#2f5f28","#6f9b45"],trans:.75,brillo:.25,peciolo:.12},{n:8,desde:.16,hasta:.95,talla:.3});for(let r=0;r<3;r++){let s=r*2.1;la(n,e,t,"papa",Le(o(1),[B(s)*.05,.05,I(s)*.05]),[B(s)*.7,1,I(s)*.7],.07)}}}),fresa:on(.24,183,{n:7,radio:.3,ancho:1.5,abre:6},(n,e,t)=>{for(let i=0;i<8;i++){let a=i*Ke+e()*.3,o=G(.2,1.1,i/7),r=fn(n,e,{alto:G(.6,.85,e()),grueso:.014,d:[B(a)*o,.9,I(a)*o],comba:.05,col:"#8fa35c"});n.con(Zn(r(1),[B(a),.3,I(a)],.42),()=>Q0(n,{tipo:"digitada",foliolos:3,abre:88,largo:1,ancho:.82,beta:[.85,.6],dientes:[7,.16],sinPeciolo:!0,col:["#2c6326","#69a043"],trans:.7,brillo:.5},e))}for(let i=0;i<5;i++){let a=i*1.9+e(),o=[B(a)*.5,.26,I(a)*.5];Rn(n,e,t,"fruto",[0,.2,0],()=>{n.tubo([[0,.1,0,.012],[o[0]*.6,.52,o[2]*.6,.01],[o[0],.42,o[2],.008]],5,{col:"#8fa35c",dat:Yn()}),n.con(Re(o,[0,1,0],0,.2),()=>$r(n,"fresa",e,{fino:.45}))}),la(n,e,t,"fresa",[B(a+.8)*.42,.72,I(a+.8)*.42],[B(a+.8)*.3,1,I(a+.8)*.3],.2)}},{fructifica:!0})});Object.assign(Ri,{tule:on(2.5,211,{n:9,radio:.5,ancho:.46,abre:9,cruce:2},(n,e,t)=>{for(let i=0;i<13;i++){let a=i*Ke+e(),o=G(.02,.17,i/12);n.con(Zn([B(a)*.012,0,I(a)*.012],[B(a)*o,1,I(a)*o],G(.62,1,e())),()=>Ei(n,{...Fa,ancho:.019,beta:[.25,.5],cae:.26*e(),pliegue:.3,col:["#55773c","#9ab560"],pasos:7,cara:2},e))}for(let i=0;i<2;i++){let a=i*2.6+e(),o=G(.84,.98,e()),r=l=>[B(a)*(.02+.05*l),o*l,I(a)*(.02+.05*l)],s=(l,c,u,d,f=se.polen)=>n.tubo([0,.06,.5,.94,1].map(m=>[...r(G(l,c,m)),u*[.35,1,1,.95,.3][We(m*4)]]),t.vivo?8:6,{col:(m,h)=>qe(d,Ie(.3+.5*h+.25*I(m*_e*2))),dat:[f,.1,.15,e()]});n.tubo([0,.4,.8].map(l=>[...r(l),.0042]),5,{col:"#8aa352",dat:Yn()}),Rn(n,e,t,"flor",r(.6),()=>{s(.66,.8,.0086,["#7d8a3c","#a89a4a"]),s(.83,1,.007,["#d9a826","#f3d25a"])}),Rn(n,e,t,"fruto",r(.6),()=>{s(.64,.81,.0125,["#4f2f18","#7a4c28","#8f6238"]),n.tubo([[...r(.81),.0022],[...r(.97),8e-4]],4,{col:"#a08a5a",dat:Yn()})})}},{fructifica:!0,rigidez:.09}),lobelia:on(1.1,213,{n:5,radio:.28,ancho:.5,abre:7},(n,e,t)=>{let i=fn(n,e,{alto:.93,grueso:.0085,col:"#7a5a3c",comba:.04});Ci(n,e,i,{tipo:"simple",largo:1,ancho:.27,beta:[.7,1.1],dientes:[14,.08],col:["#2f5f2a","#74a046"],brillo:.4,trans:.75,pasos:7,cae:.35},{n:15,desde:.05,hasta:.6,talla:.2,forma:a=>G(1.1,.6,a),abre:[80,50]});for(let a=0;a<24;a++){let o=G(.58,.99,a/23),r=a*Ke,s=[B(r),.5,I(r)];la(n,e,t,"lobelia",Le(i(o),s,.012),s,G(.105,.045,me(a/23,3)),{fino:.3})}}),cafe:go({alto:3,semilla:219,tronco:{radio:.05,punta:.007,curva:.03,raiz:{sube:.6,fuera:.2,lobulos:3}},copa:{rota:.24,perfil:"columna",radio:1.05,base:.09,lobulos:14,lobulo:.8,puntos:560,finura:28,chato:.6,sube:-.04,horqueta:mo(3,.4,16)},hoja:{tipo:"simple",largo:.17,ancho:.4,beta:[.85,1.2],onda:.06,col:["#1f4a1c","#56893a"],brillo:1,trans:.5,cae:.4,nervio:"#7fa05a"},ramita:{hojas:24,talla:.27,laterales:4,sub:1,madera:"#7a6a4c",filo:"opuesta",angulo:56},follaje:{justo:!0,carta:.74,cada:.2,madera:.03,max:1100,cuelga:.35,sube:0},florece:{conHoja:!0,dibuja:eu({id:"cafe",n:90,talla:.075,desde:.1,junta:.8,abre:60})},cuerpo:dl({id:"cafe",n:130,talla:.036,racimo:6,baja:.7,fuera:.12})}),vainilla:on(2.4,221,{n:1,radio:0,ancho:.5,abre:0,cruce:2},(n,e,t)=>{n.tubo([0,.3,.65,.97].map(i=>[.012*I(i*5),i,.01*B(i*4),G(.024,.017,i)]),t.vivo?9:7,{col:(i,a)=>qe(["#4a4032","#73674f","#66683f"],Ie(.5+.4*I(i*19+a*30))),dat:[se.tallo,0,.15,.5]});for(let i=0;i<3;i++)n.con(Zn([0,.95,0],[B(i*2.1),.9,I(i*2.1)],.13),()=>Ei(n,{...Fa,ancho:.4,col:["#4f7a34","#8fb052"]},e));for(let i of[0,2.1,4.2]){let a=o=>{let r=i+o*9.5,s=.032+.016*I(o*17+i);return[B(r)*s,.02+o*.9,I(r)*s]};n.tubo(Array.from({length:19},(o,r)=>[...a(r/18),.0064]),6,{col:"#6f9a42",dat:Yn()});for(let o=0;o<17;o++){let r=(o+.6)/17.5,s=a(r),l=i+r*9.5+(o%2?.9:-.9),c=[B(l),G(-.1,.5,e()),I(l)];if(n.con(Zn(s,c,G(.115,.15,e())),()=>Ei(n,{tipo:"simple",largo:1,ancho:.4,beta:[.8,.95],clase:se.paralela,col:["#3f7a2c","#86b54c"],brillo:.9,trans:.45,cae:.4,pasos:7,cara:3},e)),t.vivo&&o%2&&n.tubo([[...s,.0018],[s[0]*.55,s[1]-.02,s[2]*.55,8e-4]],3,{col:"#cfcfa0",dat:Yn()}),o%3!==1||o<3)continue;let u=Le(s,c,.02);for(let d=0;d<3;d++){let f=l+(d-1)*.75,m=[B(f),.25+.2*d,I(f)];Rn(n,e,t,"flor",u,()=>n.con(Re(Le(u,m,.022),[0,1,0],xe/2-f,.062),()=>ri(n,"vainilla",e)))}for(let d=0;d<4;d++){let f=l+(d-1.5)*.5;es(n,e,t,"vainilla",Le(u,[B(f)*.02,-.045,I(f)*.02]),[B(f)*-.22,1,I(f)*-.22],.082)}}}},{fructifica:!0,rigidez:.004}),camelia:go({alto:4,semilla:231,detalle:1.3,copa:{rota:.3,perfil:"huevo",radio:1.6,base:.05,lobulos:10,puntos:900,finura:30,horqueta:mo(4,.2,24)},tronco:{radio:.07,punta:.007,curva:.05,raiz:{sube:.6,fuera:.2,lobulos:3}},corteza:nu(["#4f4538","#7f7360","#968a74"]),hoja:{tipo:"simple",largo:.085,ancho:.52,beta:[.8,1.05],dientes:[16,.05],col:["#16401a","#4a7f34"],brillo:1,trans:.4},ramita:{hojas:42,talla:.17,laterales:6,sub:1,madera:"#7d7058"},follaje:{justo:!0,carta:.68,cada:.22,madera:.03,max:1700,sombra:.32},flores:{n:120,talla:.19,copa:.55,lejos:.66,arriba:.25,desde:1,dibuja:Jr("camelia")},cuerpo:bd(Qr("camelia",{fino:.32}),dl({id:"camelia",n:26,talla:.045,fuera:.24}))}),mirasol:on(1.25,235,{n:6,radio:.42,ancho:.72,abre:11},(n,e,t)=>{for(let i=0;i<5;i++){let a=i*Ke+e(),o=fn(n,e,{alto:G(.74,.97,e()),grueso:.0058,d:[B(a)*.3,1,I(a)*.3],comba:-.06,col:"#6f9244"});if(Ci(n,e,o,{tipo:"propia",largo:1,dibuja(r){for(let s=0;s<6;s++)for(let l of[-1,1]){let c=.16+s*.13,u=.36*I(xe*(.25+s*.12));r.tubo([[0,c,0,.009],[l*u*.6,c+u*.55,.02,.008],[l*u,c+u*1.05,0,.003]],3,{col:s%2?"#7fae4c":"#5f9238",dat:[se.hoja,.6,.2,.5]})}r.tubo([[0,0,0,.016],[0,.5,.02,.013],[0,1,0,.004]],3,{col:"#6f9a40",dat:Yn()})}},{n:10,desde:.06,hasta:.74,talla:.17,forma:r=>G(1.15,.6,r),opuestas:!0,abre:[60,36]}),la(n,e,t,i%5===3?"mirasolBlanco":"mirasol",Le(o(1),[0,.012,0]),[B(a)*.55,.95,I(a)*.55+(t.vivo?0:.5)],.165,{fino:t.vivo?.6:.5}),i%2){let r=o(.72),s=[B(a+2)*.7,1,I(a+2)*.7],l=Le(r,s,.12);Rn(n,e,t,"flor",r,()=>{n.tubo([[...r,.004],[...l,.0035]],4,{col:"#6f9244",dat:Yn()}),n.con(Re(l,s,e()*6,.15),()=>ri(n,"mirasol",e,{sinPie:!0,fino:.45}))})}}}),tigridia:on(.62,237,{n:7,radio:.3,ancho:.72,abre:6},(n,e,t)=>{for(let a=0;a<4;a++){let o=a*xe+(e()-.5)*.7,r=G(.1,.42,a/3);n.con(Zn([0,0,0],[B(o)*r,1,I(o)*r],G(.62,.92,e())),()=>Ei(n,{...Fa,ancho:.085,beta:[.6,.9],pliegue:.6,cae:.14,col:["#4a7a34","#93b85a"],pasos:8,cara:4},e))}let i=fn(n,e,{alto:.9,grueso:.011,col:"#7a9a48",comba:.04});n.con(Zn(i(.62),[.3,1,.1],.3),()=>Ei(n,{...Fa,ancho:.13,pliegue:.6,col:["#5a8a3c","#9cc060"]},e)),Rn(n,e,t,"flor",i(.95),()=>n.con(Re(i(1),t.vivo?[.55*B(e()*_e),.8,.45]:[0,.6,.8],e()*6,.27),()=>ri(n,"tigridia",e,{sinPie:!0,fino:t.vivo?.7:.6})))}),amaranto:on(1.9,239,{n:4,radio:.34,ancho:.5,abre:5},(n,e,t)=>{let i=fn(n,e,{alto:.7,grueso:.0085,col:"#a8476a",comba:.03,punta:.7,lados:8});Ci(n,e,i,{tipo:"simple",largo:1,ancho:.44,beta:[.72,1.1],col:["#3f6f2c","#8aa84a"],nervio:"#c77a92",brillo:.3,trans:.8,peciolo:.4,pasos:7,cara:3,cae:.45},{n:30,desde:.08,hasta:1.02,talla:.2,forma:a=>G(1.1,.5,a),abre:[72,52]});for(let[a,o]of[["flor",["#8d1048","#cf2468","#ea5a92"]],["fruto",["#8a2a4a","#b8546a","#d99a80"]]])Rn(n,e,t,a,i(.95),()=>{let r=i(.97),s=a==="fruto"?.1:.03,l=c=>[r[0]+s*c*c,r[1]+.3*c-s*.4*c*c,r[2]];for(let c=0;c<(t.vivo?34:26);c++){let u=c/34,d=c*Ke,f=l(u*.8),m=G(.12,.05,u),h=c?lt([B(d),G(.75,2.2,u)-s*5,I(d)]):[0,1,0],v=Le(f,h,m),p=G(.0135,.009,u);n.tubo([[...f,p*.5],[...Le(f,h,m*.35),p],[...Le(v,h,-m*.25),p*.85],[v[0],v[1]-s*.1,v[2],p*.2]],t.vivo?6:5,{col:(g,x)=>qe(o,Ie(.45+.35*x+.35*I(g*25+x*31))),dat:[se.polen,.45,.12,e()]})}n.tubo([0,.4,.8,1].map(c=>[...l(c),G(.017,.004,c*c)]),7,{col:(c,u)=>qe(o,Ie(.5+.4*I(c*25+u*40))),dat:[se.polen,.45,.12,.5]})})},{fructifica:!0})});for(let n in La)Ri[n]&&(Ri[n].lejos=La[n]);var{PI:au,sin:Ko,cos:Qo,hypot:ts,sqrt:i3,max:u1}=Math,ou=au*2,ca=9,$o=3,ns=20,a3=new Oe(1.12,.97,.76),yd=[["tulipan",-3.7,4.2,1.9,.75,.55,.23,.9,1.2],["lavanda",.2,6.6,1.7,.55,-.05,.42,.85,1.15],["amapola",6,-.8,.95,1.5,.25,.3,.85,1.2],["alcatraz",.95,2.1,.75,.45,.8,.42,.7,.95],["tulipan",2.6,-6.4,1.7,.6,.35,.25,.9,1.15],["amapola",-4.6,-5.6,1.5,.7,-.6,.32,.85,1.2]],er=[-1,-1.25,.72],iu=[3,3.1],hl=[[-7.6,5.2],[-5.6,2.4],[-3.4,1.2],[-1,.9],[.6,-.6],[2.2,-1.7],[4.6,-1.9],[7.6,-3.4],[9,-4]],o3=([,n,e,t,i,a],o,r,s=1)=>{let l=Qo(a),c=Ko(a),u=(o-n)*l+(r-e)*c,d=-(o-n)*c+(r-e)*l;return ts(u/t,d/i)<s};function r3(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=a=>(a/ns+.5)*512;t.fillStyle="#000",t.fillRect(0,0,512,512),t.filter="blur(2px)",t.fillStyle="rgb(0,0,255)";for(let[,a,o,r,s,l]of yd)t.save(),t.translate(i(a),i(o)),t.rotate(l),t.beginPath(),t.ellipse(0,0,r*1.12*512/ns,s*1.2*512/ns,0,0,ou),t.fill(),t.restore();return t.fillStyle="rgb(0,150,0)",t.beginPath(),t.arc(i(er[0]),i(er[1]),1*512/ns,0,ou),t.fill(),t.strokeStyle="rgb(255,0,0)",t.lineWidth=.95*512/ns,t.lineCap=t.lineJoin="round",t.beginPath(),hl.forEach(([a,o],r)=>{let s=hl[r+1];r?s?t.quadraticCurveTo(i(a),i(o),i((a+s[0])/2),i((o+s[1])/2)):t.lineTo(i(a),i(o)):t.moveTo(i(a),i(o))}),t.stroke(),e}function s3(){let n=document.createElement("canvas");n.width=1024,n.height=512;let e=n.getContext("2d"),t=Bt(19);e.lineCap="round";let i=(a,o,r,s,l)=>{if(s<.7||l>9)return;let c=a,u=o,d=r,f=5+(t()*9|0);for(let h=0;h<f;h++){d+=(t()-.5)*.42+(au/2-d)*.035;let v=c+Qo(d)*11,p=u+Ko(d)*11,g=s*(1-h/f*.32);e.strokeStyle="rgba(28,17,10,.55)",e.lineWidth=g+2.4,e.beginPath(),e.moveTo(c,u+1.5),e.lineTo(v,p+1.5),e.stroke(),e.strokeStyle=`rgb(${150-l*5},${112-l*5},${74-l*4})`,e.lineWidth=g,e.beginPath(),e.moveTo(c,u),e.lineTo(v,p),e.stroke(),c=v,u=p}let m=s*.68;i(c,u,d-.32-t()*.4,m,l+1),i(c,u,d+.32+t()*.4,m,l+1),t()<.4&&i(c,u,d+(t()-.5)*.3,m*.7,l+1)};for(let[a,o]of[[300,15],[345,10],[262,9],[520,5],[640,6],[700,4.4],[430,4],[160,4.4],[800,5],[90,3],[900,3.4]])i(a,-6,au/2+(t()-.5)*.9,o,o>8?0:4);return e.strokeStyle="rgba(30,14,12,.6)",e.lineWidth=15,e.beginPath(),e.moveTo(560,190),e.bezierCurveTo(600,160,622,226,664,196),e.stroke(),e.strokeStyle="#b06a62",e.lineWidth=9,e.beginPath(),e.moveTo(562,188),e.bezierCurveTo(600,162,622,224,662,195),e.stroke(),e.strokeStyle="rgba(226,160,146,.75)",e.lineWidth=2.6,e.beginPath(),e.moveTo(564,185),e.bezierCurveTo(600,159,622,221,660,192),e.stroke(),n}var l3=`float y=vH/.35+(rp(vec2(w*11.,3.),11.)-.5)*3.,f=fp(vec2(w*46.,h*2.6),46.),mi=fp(vec2(w*190.,h*11.),190.),gr=rp(vec2(w*900.,h*42.),900.);
 // Tierra negra con migaj\xF3n, tierra caf\xE9 y, al fondo, la roca que se va deshaciendo.
 vec3 q=vec3(.036,.024,.016);q=mix(q,vec3(.072,.044,.028),smoothstep(1.,3.4,y));q=mix(q,vec3(.135,.084,.050),smoothstep(5.,7.8,y));q=mix(q,vec3(.165,.132,.094),smoothstep(10.,13.,y));
 alb=q*mix(.55,1.5,f)*mix(.62,1.36,mi)*mix(.80,1.18,gr);
 vec4 pi=piedras(vec2(w*210.,h*3.7),210.),pj=piedras(vec2(w*76.,h*1.35),76.);
 alb=mix(alb,vec3(.17,.145,.115)*mix(.55,1.4,pi.y)*(1.+.4*pi.w),smoothstep(1.,.84,pi.x)*step(.80,pi.z)*smoothstep(1.4,3.,y));
 alb=mix(alb,vec3(.20,.175,.145)*mix(.6,1.3,pj.y)*(1.+.4*pj.w)*mix(.7,1.2,mi),smoothstep(1.,.90,pj.x)*step(mix(.95,.42,smoothstep(7.,12.,y)),pj.z)*smoothstep(5.,8.,y));`;async function f1(n,{q:e,pausa:t}){ul.fino=e.fino;let i=new sn,a=X0(i,n,{sombra:e.sombra,reflejos:!1,neblina:[1e6,2e6]}),o=[];a.bov.malla.visible=!1,a.pon({hora:10,azimut:-52,era:1,agua:0,dorado:.12});for(let[R,D]of[["pasto",{seco:.03,col:["#43602a","#6a8b3c","#93ad54"]}],["hojarasca",{}],["grava",{col:["#8f8064","#cdbd9c"],base:["#6e604a","#a08e70","#bcab8a"]}],["barro",{col:["#2b1f16","#4c382a","#634d3a"],piedras:160}]])o.push(Y0(n,R,D,e.suelo)),await t();let r=Z0(n,{lado:ns,semilla:9,ondula:0,menudo:1.6,borde:0,bulto:.03,vega:2.6,hondo:1.5,lagos:[{x:iu[0],z:iu[1],r:2.9,n:5}],plano:[{x:0,z:0,r:20,y:.75}],dibujo:r3(),sotobosque:.12,verdor:[.05,.075,.025,0],escala:[2.6,3,2.2,2.8]},{suelos:o,malla:128,mapa:256});await t();let s=A0(r,{R:ca,cy:$o,capas:l3,dibujo:s3()}),l=H0(r,a);i.add(s.suelo,s.cuerpo,l);let c=q0(i,n,{px:64}),u=Bt(77),d=[],f=(R,D,{n:L=1,detalle:w=e.detalle,t:T=[1,1,0,0],sombra:A=!0}={})=>{let C=W0(n,R,{px:e.px,corte:e.px,variantes:L,detalle:w});C.temporada?.value.set(...T);let U=c.siembra(C,D,{lejos:!1,alcance:4e3,celda:60,sombra:A});return U.crece.fill(1),E0(U)},m=(R,D,L,w={})=>({x:R,z:D,y:r.altura(R,D)-.02,giro:u()*ou,talla:L,azar:u(),v:Math.floor(u()*4),...w});f(Ri.jacaranda,[m(...er,{giro:.6})],{t:[.1,1,0,0]}).id="jacaranda",d.push([er[0],er[1],.6]),await t(),f(Ri.cerezo,[m(4.3,-4.2,.5),m(-6.1,-1.6,.35)],{t:[.05,1,0,0]}).id="cerezo",d.push([4.3,-4.2,.4],[-6.1,-1.6,.3]),await t(),f(Ri.bugambilia,[m(-1.2,-5.9,.54),m(6.5,2,.4)],{t:[1,1,0,0]}).id="bugambilia",d.push([-1.2,-5.9,.9],[6.5,2,.6]),await t(),f(Ri.rosa,[[-5.5,3.5,.8],[-2.2,2.35,.72],[2,-3.1,.75],[-.6,4.6,.7],[6.3,-4.6,.7]].map(([R,D,L])=>(d.push([R,D,.5]),m(R,D,L)))).id="rosa",await t(),f(Ri.girasol,[[-6.6,1.7],[-7,1],[-6.4,.9],[-7.2,.2],[-6.7,2.4],[-7,2.7],[-6.2,.2]].map(([R,D],L)=>(d.push([R,D,.25]),m(R,D,.62+L%3*.08,{giro:.7+u()*.8})))).id="girasol",await t();let h=new Map;for(let R of yd){let[D,L,w,T,A,C,U,H,P]=R,F=h.get(D)||h.set(D,[]).get(D);for(let V=-T;V<=T;V+=U)for(let j=-A;j<=A;j+=U){let Y=V+(u()-.5)*U*.7,q=j+(u()-.5)*U*.7;ts(Y/T,q/A)>1||u()>e.cama||F.push(m(L+Y*Qo(C)-q*Ko(C),w+Y*Ko(C)+q*Qo(C),H+(P-H)*u()))}}for(let[R,D]of h){let L=Ri[R],w=D.filter(T=>r.altura(T.x,T.z)>.05);f({...L,mata:{...L.mata,n:u1(1,Math.round((L.mata.n||2)*.55))}},w,{detalle:e.detalle*.7}).id=R,await t()}{let R=[];for(let D=0;D<300&&R.length<11;D++){let L=iu[0]+(u()-.5)*4.6,w=iu[1]+(u()-.5)*4.6;r.altura(L,w)>-.28||R.some(T=>ts(T.x-L,T.z-w)<.62)||R.push(m(L,w,.62+u()*.3,{y:.02}))}R.length&&(f(Ri.nenufar,R).id="nenufar"),await t()}let v=(R,D)=>{let L=9;for(let w=0;w<hl.length-1;w++){let[T,A]=hl[w],[C,U]=hl[w+1],H=Math.max(0,Math.min(1,((R-T)*(C-T)+(D-A)*(U-A))/((C-T)**2+(U-A)**2)));L=Math.min(L,ts(R-T-(C-T)*H,D-A-(U-A)*H))}return L};{let R=[],D=Math.round(1500*e.hierba);for(let L=0;L<D*3&&R.length<D;L++){let w=u()*ou,T=8.25*i3(u()),A=T*Ko(w),C=T*Qo(w);r.altura(A,C)<.1||v(A,C)<.62||yd.some(U=>o3(U,A,C,1.1))||ts(A-er[0],C-er[1])<.8||R.push(m(A,C,.42+.34*u()))}f(ho.hierba,R,{sombra:!1}).id="hierba",await t()}c.limpia(),await t();let p=eo(ca,{tono:.52}),g=Qa(ca,"#8fdc9a",{hor:"#f3e3cb",cen:"#69a6d0",aire:.78,piso:-$o/ca}),x=to({R:ca,cy:$o,n:320,colores:["#8d6be0","#a98bf0","#7a55cf","#f3b9cc","#ffd9e4"],piso:r.altura}),_=T0({R:ca,n:64,piso:(R,D)=>u1(0,r.altura(R,D))});p.position.y=g.position.y=$o,i.add(p,g,x.o,_.o);let y=new W,M=new W(0,$o*.5,0),S=new W,b=new Si,E=9,z=9;return{S:i,R:ca,cy:$o,nev:x,B:c,G:r,antes({dt:R,t:D,C:L,cambia:w,giro:T,noche:A,r:C,dpr:U}){a.pon({hora:10+10.4*A,azimut:-52+T*180/au-48*A,dorado:.12}),y.set(-a.dir.x/a.dir.y,0,-a.dir.z/a.dir.y),un.cieloA.value.multiply(a3),C0(a,A,1.35),s.sol(a),i.environmentIntensity=1.9+A*2,w&&(E=T,c.reparte(L,y,null)),(z+=R)>(C>200?.03:.12)&&(z=0,a.sigue(M,ca*.95)),g.userData.u.noche.value=A,g.userData.u.rp.value=C*U,g.userData.u.t.value=D,p.rotation.y=T,x.u.px.value=C*.042*U,x.u.luz.value.setScalar(1.7-1.3*A),x.mueve(R,D),_.u.t.value=D,_.u.noche.value=A,_.u.px.value=C*.05*U},mira(){},agita:R=>x.agita(R),ancla(R,D=S){let L=c.grupos.find(A=>A.id===R);if(!L)return null;let w=0,T=1e9;for(let A=0;A<L.n;A++){let C=-L.z[A]*Qo(E)-L.x[A]*Ko(E);C<T&&(T=C,w=A)}return D.set(L.x[w],L.y[w]+L.alto*L.t[w]*.78,L.z[w])},tapa(R,D,L){let w=4.4*ca;b.origin.set(w*.98*Ko(L),$o+w*.2,w*.98*Qo(L)),b.direction.copy(D).sub(b.origin);let T=b.direction.length();b.direction.divideScalar(T);let A=c.toca(b,null,{chicas:!1,vale:C=>C.id!==R&&C.id!=="hierba"});return!!A&&A.t<T-.4},toca(R){let D=null;for(let w=0;w<ca*8;w+=.12)if(S.copy(R.direction).multiplyScalar(w).add(R.origin),ts(S.x,S.z)<8.3&&S.y<Math.max(0,r.altura(S.x,S.z))){D=S.clone();break}let L=c.toca(R,D,{vale:w=>w.id!=="hierba"});return L&&{id:L.g.id,planta:!0}}}}var{max:d1,min:c3,sqrt:u3}=Math;function h1(n,e,{minimo:t=.6,lento:i=.0245}={}){let a=0,o=0,r=0,s=i,l=null,c=!0,u=globalThis.requestAnimationFrame?[]:null,d=0,f={pr:n,ligero:!1,cuadro:g},m=x=>{u&&(d&&u.push((x-d)/1e3),d=x,u.length<90&&requestAnimationFrame(m))};u&&requestAnimationFrame(m);let h=()=>{c=!0,r=0,e(f)},v=()=>f.ligero?t*.7:t,p=x=>{f.pr=d1(v(),f.pr*(x<.036?.86:d1(.6,u3(.019/x)))),h()};function g(x){if(u){let y=u.sort((M,S)=>M-S)[1];u.length>5&&y>.029&&y<.037&&(s=.045),u=null}if(!(x>0)||(a+=c3(x,.3),++o<5||o<45&&a<.9))return;let _=a/o;if(a=o=0,c){c=!1;return}if(_<=s){r=0,l=null;return}if(!(!l&&++r<2&&_<.09)){if(l&&_>l.m*.93){if(l.pr&&++l.pasos<3&&f.pr>v()+.01)return p(_);if(l.pr){if(f.pr=l.pr,!f.ligero)return f.ligero=!0,l={m:_},h()}else if(_>.045){l=null;return}else f.ligero=!1;return l=null,s=_*1.3,h()}f.pr>v()+.01?(l={m:_,pr:f.pr,pasos:0},p(_)):f.ligero?(l=null,s=_*1.3):(l={m:_},f.ligero=!0,h())}}return f}var{PI:ru,abs:tr,atan2:f3,exp:pl,hypot:d3,max:ua,min:ml,sin:h3}=Math,p1=ru*2,p3=ru/180,m1=n=>(n=(n+ru)%p1,(n<0?n+p1:n)-ru),m3=[{sombra:1024,suelo:256,px:224,hierba:.35,variantes:1,fino:.45,detalle:.62,cama:.55,nubes:1024,astros:{n:2600,fuera:420,capas:5,disco:512,franjas:4}},{sombra:1024,suelo:256,px:288,hierba:.6,variantes:1,fino:.7,detalle:.8,cama:.8,nubes:1024,astros:{n:5200,fuera:700,capas:7,disco:768,franjas:4}},{sombra:2048,suelo:512,px:384,hierba:1,variantes:2,fino:1,detalle:1,cama:1,nubes:2048,astros:{n:11e3,fuera:1300,capas:9,disco:1024,franjas:2}}],g3={meridiano:(n,e,t,i)=>o1(n,i.tierra,{nubesPx:e.nubes}),mesozoico:(n,e,t,i)=>t1(n,{q:e,pausa:t,ligeros:i.ligeros}),botanica:(n,e,t)=>f1(n,{q:e,pausa:t}),espacio:(n,e,t,i)=>vm(n,{astros:e.astros,pausa:t,foto:i.tierra.tierra})};async function v3({lienzo:n,mundos:e,nivel:t=2,calma:i=!1,rutas:a,al:o}){let r=m3[t],s=wm(n,{nivel:t,calma:i}),l={},c=s.Q,u=new W,d={},f=!1,m=null,h=0,v=!1,p=0,g=0,x=0,_=0,y=(A=2.5)=>h=ua(h,s.t+A),M=h1(1,A=>{s.calidad(A.pr),s.turnos=A.ligero||!t});for(let[A,C]of e.entries()){let U=s.agrega(C.el,C.tinte);Object.assign(U,{id:C.id,mano:C.giro||0,meta:null,incM:0,ve:0,veM:0,fase:A*1.9,vaiven:1,quieta:0,espera:0,vuelta:0}),l[C.id]=U,S(U)}function S(A){let C=null,U=!1,H=A.el;H.addEventListener("pointerdown",F=>{F.button||C||(U=!1,C={id:F.pointerId,x:F.clientX,y:F.clientY,x0:F.clientX,y0:F.clientY,t:F.timeStamp,v:0,anda:!1})}),H.addEventListener("pointermove",F=>{if(!C||F.pointerId!==C.id)return;let V=F.clientX-C.x,j=F.clientY-C.y,Y=ua(4,F.timeStamp-C.t)/1e3;if(!C.anda){if(d3(F.clientX-C.x0,F.clientY-C.y0)<7)return;C.anda=!0,H.setPointerCapture(C.id),H.classList.add("girando"),A.meta=null,A.vel=0}let q=1.15/A.r;A.mano-=V*q,A.vuelta+=tr(V*q),(F.pointerType==="mouse"||m)&&(A.incM=ua(-.06,ml(.42,A.incM+j*q*.5))),A.inc=A.incM,C.v+=(-V*q/Y-C.v)*.4,C.x=F.clientX,C.y=F.clientY,C.t=F.timeStamp,A.vaiven=0,A.espera=14,y()});let P=F=>{!C||F.pointerId!==C.id||(C.anda&&(U=F.type==="pointerup",A.vel=i||F.timeStamp-C.t>90?0:ua(-3.6,ml(3.6,C.v*.8)),H.classList.remove("girando"),y(4)),C=null)};H.addEventListener("pointerup",P),H.addEventListener("pointercancel",P),H.addEventListener("click",F=>{U&&(F.stopImmediatePropagation(),F.preventDefault(),U=!1)},!0),H.addEventListener("keydown",F=>{let V={ArrowLeft:-1,ArrowRight:1}[F.key];V&&(F.preventDefault(),A.meta=null,A.vaiven=0,A.espera=14,A.vuelta+=.3,i?A.mano+=V*.3:A.vel+=V*1.3,y(4))})}function b(){let A=n.getBoundingClientRect();for(let C of c){let U=C.el.getBoundingClientRect(),H=(U.left+U.right)/2-A.left,P=(U.top+U.bottom)/2-A.top,F=U.width/2;tr(H-C.x)+tr(P-C.y)+tr(F-C.r)>.05&&y(.3),C.x=H,C.y=P,C.r=ua(2,F)}}function E(A){for(let C of c){if(C.vel*=pl(-A*1.7),tr(C.vel)<.004&&(C.vel=0),C.mano+=C.vel*A,C.meta!==null){let H=m1(C.meta()-C.mano);C.mano+=i?H:H*(1-pl(-A*2.6)),C.quieta=1}else C.quieta=ua(0,C.quieta-A*.6);!i&&C.id==="meridiano"&&(C.mano+=A*-.045*(1-C.quieta)),C.espera=ua(0,C.espera-A);let U=i||C.meta!==null||C.espera?null:C.m?.paso?.()??null;if(U!==null){let H=m1(U+.72-C.mano)*(1-pl(-A*.6));C.mano+=ua(-.24*A,ml(.24*A,H))}C.vaiven=C.meta===null?ml(1,C.vaiven+A*.12):ua(0,C.vaiven-A),C.inc+=(C.incM-C.inc)*(1-pl(-A*3)),C.giro=C.mano+(i||C.id==="meridiano"?0:h3(s.t*.21+C.fase)*.17*C.vaiven)}x+=(_-x)*(1-pl(-A*7)),s.L.u.velo.value=x}function z(A){g=requestAnimationFrame(z);let C=(A-p)/1e3,U=s.t<h;if(C<(U?.007:.022))return;U&&f&&M.cuadro(C),p=A,b();let H=ml(.05,ua(.001,C));E(H),s.cuadro(H),o.cambia?.()}let R=A=>{A!==v&&(v=A,cancelAnimationFrame(g),A&&(p=performance.now(),g=requestAnimationFrame(z)))};new ResizeObserver(()=>{s.mide(),y()}).observe(n),s.mide(),b();let D=()=>new Promise(A=>setTimeout(A));n.addEventListener("webglcontextlost",A=>{A.preventDefault(),R(!1),o.falla?.()});async function L(){for(let A of c){A.haciendo=!0;try{let C=await g3[A.id](s.R,r,D,a);await D(),s.toma(Object.assign(A,{m:C})),A.m=null,C.S.environment=s.entornos[0],await s.R.compileAsync(C.S,s.C),A.m=C,A.listo=!0,A.veM=1,y(1.5),o.listo(A.id)}catch(C){console.warn("No se pudo armar la esfera "+A.id,C),A.m=null}finally{A.haciendo=!1}await new Promise(C=>setTimeout(C,60))}try{await l.mesozoico?.m?.animales()}catch(A){console.warn("El bosque se queda sin dinosaurios por ahora",A.message)}f=!0,t||(s.turnos=!0),o.completo?.()}function w(A,C,U,H,P){let F=0,V=1e9;for(let j of[0,.22,-.22,.45,-.45,.7,-.7,.95,-.95,1.2,-1.2]){let Y=(A.m.tapa(C,U,H+j)?3:0)+tr(j)*.7+tr(j-P)*.5;Y<V&&(V=Y,F=j)}return F}return{G:s,Q:l,anda:R,construye:L,foco(A){m=A;for(let C of c)C.incM=C.id===A?.055:0,C.id!==A&&(C.meta=null);y(2)},lampara(A,C){s.lampara(A?1:0,C),y(4)},agita(A,C=1){l[A]?.m?.agita(C),y(9)},mira(A,C){let U=l[A];if(!U?.m)return;if(y(4),U.vel=0,Array.isArray(C)){let F=C[1]*p3;U.meta=()=>F;return}let H=0,P=0;U.meta=()=>{let F=U.m.ancla(C,u);if(!F)return U.mano;let V=f3(F.x,F.z);return s.t>=P&&(P=s.t+1.2,H=w(U,C,F,V+(U.m.desvio?.[C]??0),H)),V+H+(U.m.desvio?.[C]??0)},U.m.mira?.(6),U.m.llama?.(C)},vuelta:A=>l[A]?.vuelta??0,suelta(A){let C=l[A];C&&(C.meta=null)},punto(A,C){let U=l[A];if(!U?.m)return null;if(Array.isArray(C)){let V=U.m.lugar(...C,u),j=s.proyecta(U,V),Y=U.m.frente(...C,s.C);return{x:j.x,y:j.y,fuera:Y<.22}}let H=U.m.ancla(C,u);if(!H)return null;let P=d[C]||={t:-1,si:!1};s.t>P.t&&(P.t=s.t+.35,P.si=U.m.tapa(C,H,U.giro)),U.m.alMundo?.(H);let F=s.proyecta(U,H);return{x:F.x,y:F.y,fuera:P.si}},toca(A,C,U){let H=l[A];return H?.m?(y(3),b(),H.m.toca(s.rayo(H,C,U),24/H.r*H.m.R*.6)):null},entra(A,C){s.L.u.veloC.value.set(C),y(3),setTimeout(()=>_=1,i?0:420)},vuelve(){_=x=0,y()}}}globalThis.VITRINA=v3;})();
