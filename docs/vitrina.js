(()=>{var Mm=Object.defineProperty;var qh=(n,e)=>{for(var t in e)Mm(n,t,{get:e[t],enumerable:!0})};var Rf=0,r0=1,If=2;var ja=1,Pf=2,Zr=3,jn=0,Kt=1,tn=2,Kn=0,Jr=1,o0=2,s0=3,l0=4,os=5;var Xa=100,Lf=101,Df=102,Nf=103,Uf=104,jl=200,Ya=201,Ff=202,zf=203,c0=204,ss=205,Of=206,Bf=207,kf=208,Vf=209,Gf=210,Hf=211,Wf=212,qf=213,jf=214,bl=0,_l=1,yl=2,Ur=3,Sl=4,Ml=5,wl=6,Al=7,Xl=0,Xf=1,Yf=2,oi=0,u0=1,h0=2,f0=3,d0=4,p0=5,m0=6,g0=7,Zu="attached",Zf="detached",v0=300,Za=301,$r=302,Yl=303,Zl=304,Un=1e3,Li=1001,Tl=1002,en=1003,Jf=1004;var ls=1005;var qt=1006,Jl=1007;var Yt=1008;var un=1009,x0=1010,b0=1011,Kr=1012,$l=1013,_i=1014,Qn=1015,zn=1016,Kl=1017,Ql=1018,Ja=1020,_0=35902,y0=35899,S0=1021,M0=1022,xn=1023,ia=1026,la=1027,Qr=1028,ec=1029,Ra=1030,tc=1031;var nc=1033,cs=33776,us=33777,hs=33778,fs=33779,ic=35840,ac=35841,rc=35842,oc=35843,sc=36196,lc=37492,cc=37496,uc=37488,hc=37489,ds=37490,fc=37491,dc=37808,pc=37809,mc=37810,gc=37811,vc=37812,xc=37813,bc=37814,_c=37815,yc=37816,Sc=37817,Mc=37818,wc=37819,Ac=37820,Tc=37821,Ec=36492,Cc=36494,Rc=36495,Ic=36283,Pc=36284,ps=36285,Lc=36286;var ko=2300,El=2301,vl=2302,Ju=2303,$u=2400,Ku=2401,Qu=2402;var $f=3200,ms=3201;var gs=0,Kf=1,yi="",ln="srgb",aa="srgb-linear",Vo="linear",zt="srgb";var xl=7680;var Qf=519,ed=512,td=513,nd=514,w0=515,id=516,ad=517,A0=518,T0=519,rd=35044,Dc=35048;var ca="300 es",ii=2e3,Fr=2001;function wm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Am(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function od(){let n=Go("canvas");return n.style.display="block",n}var jh={},zr=null;function E0(...n){let e="THREE."+n.shift();zr?zr("log",e,...n):console.log(e,...n)}function sd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=sd(n);let e="THREE."+n.shift();if(zr)zr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=sd(n);let e="THREE."+n.shift();if(zr)zr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ha(...n){let e=n.join(" ");e in jh||(jh[e]=!0,lt(...n))}function ld(n,e,t){return new Promise(function(i,a){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var cd={[bl]:bl,[yl]:wl,[Sl]:Sl,[Ur]:Ml,[_l]:_l,[wl]:yl,[Al]:Al,[Ml]:Ur},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let r=0,o=a.length;r<o;r++)a[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Oo=Math.PI/180,Or=180/Math.PI;function $a(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function C0(n,e){return(n%e+e)%e}function Tm(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function Em(n,e,t){return n!==e?(t-n)/(e-n):0}function Bo(n,e,t){return(1-t)*n+t*e}function Cm(n,e,t,i){return Bo(n,e,1-Math.exp(-t*i))}function Rm(n,e=1){return e-Math.abs(C0(n,e*2)-e)}function Im(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Pm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Lm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Dm(n,e){return n+Math.random()*(e-n)}function Nm(n){return n*(.5-Math.random())}function Um(n){n!==void 0&&(Xh=n);let e=Xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fm(n){return n*Oo}function zm(n){return n*Or}function Om(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Bm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function R0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function km(n,e,t,i,a){let r=Math.cos,o=Math.sin,s=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),f=r((e-i)/2),h=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(a){case"XYX":n.set(s*u,l*f,l*h,s*c);break;case"YZY":n.set(l*h,s*u,l*f,s*c);break;case"ZXZ":n.set(l*f,l*h,s*u,s*c);break;case"XZX":n.set(s*u,l*p,l*d,s*c);break;case"YXY":n.set(l*d,s*u,l*p,s*c);break;case"ZYZ":n.set(l*p,l*d,s*u,s*c);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function I0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ud(n,e){if(e.constructor===Float32Array)return n;let t=I0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function hd(n,e){if(e.constructor===Float32Array)return n;let t=I0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Fi={DEG2RAD:Oo,RAD2DEG:Or,generateUUID:$a,clamp:gt,euclideanModulo:C0,mapLinear:Tm,inverseLerp:Em,lerp:Bo,damp:Cm,pingpong:Rm,smoothstep:Im,smootherstep:Pm,randInt:Lm,randFloat:Dm,randFloatSpread:Nm,seededRandom:Um,degToRad:Fm,radToDeg:zm,isPowerOfTwo:Om,ceilPowerOfTwo:Bm,floorPowerOfTwo:R0,setQuaternionFromProperEuler:km,normalize:hd,denormalize:ud},Ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*a+e.x,this.y=r*a+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,o,s){let l=i[a+0],c=i[a+1],u=i[a+2],f=i[a+3],h=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==h||c!==d||u!==p){let g=l*h+c*d+u*p+f*v;g<0&&(h=-h,d=-d,p=-p,v=-v,g=-g);let m=1-s;if(g<.9995){let b=Math.acos(g),S=Math.sin(b);m=Math.sin(m*b)/S,s=Math.sin(s*b)/S,l=l*m+h*s,c=c*m+d*s,u=u*m+p*s,f=f*m+v*s}else{l=l*m+h*s,c=c*m+d*s,u=u*m+p*s,f=f*m+v*s;let b=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=b,c*=b,u*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,a,r,o){let s=i[a],l=i[a+1],c=i[a+2],u=i[a+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=s*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-s*d,e[t+2]=c*p+u*d+s*h-l*f,e[t+3]=u*p-s*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,o=e._order,s=Math.cos,l=Math.sin,c=s(i/2),u=s(a/2),f=s(r/2),h=l(i/2),d=l(a/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],o=t[1],s=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+s+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-a)*d}else if(i>s&&i>f){let d=2*Math.sqrt(1+i-s-f);this._w=(u-l)/d,this._x=.25*d,this._y=(a+o)/d,this._z=(r+c)/d}else if(s>f){let d=2*Math.sqrt(1+s-i-f);this._w=(r-c)/d,this._x=(a+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-s);this._w=(o-a)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,o=e._w,s=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*s+a*c-r*l,this._y=a*u+o*l+r*s-i*c,this._z=r*u+o*c+i*l-a*s,this._w=o*u-i*s-a*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,r=e._z,o=e._w,s=this.dot(e);s<0&&(i=-i,a=-a,r=-r,o=-o,s=-s);let l=1-t;if(s<.9995){let c=Math.acos(s),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,o=e.y,s=e.z,l=e.w,c=2*(o*a-s*i),u=2*(s*t-r*a),f=2*(r*i-o*t);return this.x=t+l*c+o*f-s*u,this.y=i+l*u+s*c-r*f,this.z=a+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,o=t.x,s=t.y,l=t.z;return this.x=a*l-r*s,this.y=r*o-i*l,this.z=i*s-a*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tu.copy(this).projectOnVector(e),this.sub(Tu)}reflect(e){return this.sub(Tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tu=new W,Yh=new An,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,a,r,o,s,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,o,s,l,c)}set(e,t,i,a,r,o,s,l,c){let u=this.elements;return u[0]=e,u[1]=a,u[2]=s,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,o=i[0],s=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],v=a[0],g=a[3],m=a[6],b=a[1],S=a[4],y=a[7],M=a[2],w=a[5],_=a[8];return r[0]=o*v+s*b+l*M,r[3]=o*g+s*S+l*w,r[6]=o*m+s*y+l*_,r[1]=c*v+u*b+f*M,r[4]=c*g+u*S+f*w,r[7]=c*m+u*y+f*_,r[2]=h*v+d*b+p*M,r[5]=h*g+d*S+p*w,r[8]=h*m+d*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*s*c-i*r*u+i*s*l+a*r*c-a*o*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],f=u*o-s*c,h=s*l-u*r,d=c*r-o*l,p=t*f+i*h+a*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(a*c-u*i)*v,e[2]=(s*i-a*o)*v,e[3]=h*v,e[4]=(u*t-a*l)*v,e[5]=(a*r-s*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,o,s){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*s)+o+e,-a*c,a*l,-a*(-c*o+l*s)+s+t,0,0,1),this}scale(e,t){return Ha("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eu.makeScale(e,t)),this}rotate(e){return Ha("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eu.makeRotation(-e)),this}translate(e,t){return Ha("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eu=new mt,Zh=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vm(){let n={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(a,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(a.r=na(a.r),a.g=na(a.g),a.b=na(a.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(a.r=Nr(a.r),a.g=Nr(a.g),a.b=Nr(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===yi?Vo:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,o){return a.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[aa]:{primaries:e,whitePoint:i,transfer:Vo,toXYZ:Zh,fromXYZ:Jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:Zh,fromXYZ:Jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var Tt=Vm();function na(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xr,Cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xr===void 0&&(xr=Go("canvas")),xr.width=e.width,xr.height=e.height;let a=xr.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=xr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Go("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let o=0;o<r.length;o++)r[o]=na(r[o]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(na(t[i]/255)*255):t[i]=na(t[i]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=$a(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let o=0,s=a.length;o<s;o++)a[o].isDataTexture?r.push(Cu(a[o].image)):r.push(Cu(a[o]))}else r=Cu(a);i.url=r}return t||(e.images[this.uuid]=i),i}};function Cu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var Hm=0,Ru=new W,fn=class n extends Di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Li,a=Li,r=qt,o=Yt,s=xn,l=un,c=n.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=$a(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ru).x}get height(){return this.source.getSize(Ru).y}get depth(){return this.source.getSize(Ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==v0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=v0;fn.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*a+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*a+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*a+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*a+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,M=(m+1)/2,w=(u+h)/4,_=(f+v)/4,x=(p+g)/4;return S>y&&S>M?S<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(S),a=w/i,r=_/i):y>M?y<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(y),i=w/a,r=x/a):M<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(M),i=_/r,a=x/r),this.set(i,a,r,t),this}let b=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-v)/b,this.z=(h-u)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends Di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let a=i.count;for(let r=0;r<a;r++)this.textures[r]=new fn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends Rl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ho=class extends fn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=en,this.minFilter=en,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends fn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=en,this.minFilter=en,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,a,r,o,s,l,c,u,f,h,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,o,s,l,c,u,f,h,d,p,v,g)}set(e,t,i,a,r,o,s,l,c,u,f,h,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=a,m[1]=r,m[5]=o,m[9]=s,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,r=e.z,o=Math.cos(i),s=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=s*u,v=s*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-v*c,t[9]=-s*l,t[2]=v-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h+v*s,t[4]=p*s-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-s,t[2]=d*s-p,t[6]=v+h*s,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h-v*s,t[4]=-o*f,t[8]=p+d*s,t[1]=d+p*s,t[5]=o*u,t[9]=v-h*s,t[2]=-o*c,t[6]=s,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=s*u,v=s*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-p,t[2]=-c,t[6]=s*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=s*l,v=s*c;t[0]=l*u,t[4]=v-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-s*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-v*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=s*l,v=s*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=s*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,qm)}lookAt(e,t,i){let a=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),xa.crossVectors(i,Yn),xa.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),xa.crossVectors(i,Yn)),xa.normalize(),js.crossVectors(Yn,xa),a[0]=xa.x,a[4]=js.x,a[8]=Yn.x,a[1]=xa.y,a[5]=js.y,a[9]=Yn.y,a[2]=xa.z,a[6]=js.z,a[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,o=i[0],s=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],b=i[3],S=i[7],y=i[11],M=i[15],w=a[0],_=a[4],x=a[8],T=a[12],L=a[1],C=a[5],A=a[9],I=a[13],P=a[2],R=a[6],D=a[10],F=a[14],G=a[3],k=a[7],U=a[11],V=a[15];return r[0]=o*w+s*L+l*P+c*G,r[4]=o*_+s*C+l*R+c*k,r[8]=o*x+s*A+l*D+c*U,r[12]=o*T+s*I+l*F+c*V,r[1]=u*w+f*L+h*P+d*G,r[5]=u*_+f*C+h*R+d*k,r[9]=u*x+f*A+h*D+d*U,r[13]=u*T+f*I+h*F+d*V,r[2]=p*w+v*L+g*P+m*G,r[6]=p*_+v*C+g*R+m*k,r[10]=p*x+v*A+g*D+m*U,r[14]=p*T+v*I+g*F+m*V,r[3]=b*w+S*L+y*P+M*G,r[7]=b*_+S*C+y*R+M*k,r[11]=b*x+S*A+y*D+M*U,r[15]=b*T+S*I+y*F+M*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[12],o=e[1],s=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15],b=l*d-c*h,S=s*d-c*f,y=s*h-l*f,M=o*d-c*u,w=o*h-l*u,_=o*f-s*u;return t*(v*b-g*S+m*y)-i*(p*b-g*M+m*w)+a*(p*S-v*M+m*_)-r*(p*y-v*w+g*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[1],o=e[5],s=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-s*c)-i*(r*u-s*l)+a*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],b=t*s-i*o,S=t*l-a*o,y=t*c-r*o,M=i*l-a*s,w=i*c-r*s,_=a*c-r*l,x=u*v-f*p,T=u*g-h*p,L=u*m-d*p,C=f*g-h*v,A=f*m-d*v,I=h*m-d*g,P=b*I-S*A+y*C+M*L-w*T+_*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/P;return e[0]=(s*I-l*A+c*C)*R,e[1]=(a*A-i*I-r*C)*R,e[2]=(v*_-g*w+m*M)*R,e[3]=(h*w-f*_-d*M)*R,e[4]=(l*L-o*I-c*T)*R,e[5]=(t*I-a*L+r*T)*R,e[6]=(g*y-p*_-m*S)*R,e[7]=(u*_-h*y+d*S)*R,e[8]=(o*A-s*L+c*x)*R,e[9]=(i*L-t*A-r*x)*R,e[10]=(p*w-v*y+m*b)*R,e[11]=(f*y-u*w-d*b)*R,e[12]=(s*T-o*C-l*x)*R,e[13]=(t*C-i*T+a*x)*R,e[14]=(v*S-p*M-g*b)*R,e[15]=(u*M-f*S+h*b)*R,this}scale(e){let t=this.elements,i=e.x,a=e.y,r=e.z;return t[0]*=i,t[4]*=a,t[8]*=r,t[1]*=i,t[5]*=a,t[9]*=r,t[2]*=i,t[6]*=a,t[10]*=r,t[3]*=i,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),r=1-i,o=e.x,s=e.y,l=e.z,c=r*o,u=r*s;return this.set(c*o+i,c*s-a*l,c*l+a*s,0,c*s+a*l,u*s+i,u*l-a*o,0,c*l-a*s,u*l+a*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,r,o){return this.set(1,i,r,0,e,1,o,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,r=t._x,o=t._y,s=t._z,l=t._w,c=r+r,u=o+o,f=s+s,h=r*c,d=r*u,p=r*f,v=o*u,g=o*f,m=s*f,b=l*c,S=l*u,y=l*f,M=i.x,w=i.y,_=i.z;return a[0]=(1-(v+m))*M,a[1]=(d+y)*M,a[2]=(p-S)*M,a[3]=0,a[4]=(d-y)*w,a[5]=(1-(h+m))*w,a[6]=(g+b)*w,a[7]=0,a[8]=(p+S)*_,a[9]=(g-b)*_,a[10]=(1-(h+v))*_,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=br.set(a[0],a[1],a[2]).length(),s=br.set(a[4],a[5],a[6]).length(),l=br.set(a[8],a[9],a[10]).length();r<0&&(o=-o),fi.copy(this);let c=1/o,u=1/s,f=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,t.setFromRotationMatrix(fi),i.x=o,i.y=s,i.z=l,this}makePerspective(e,t,i,a,r,o,s=ii,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-a),h=(t+e)/(t-e),d=(i+a)/(i-a),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(s===ii)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(s===Fr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,r,o,s=ii,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-a),h=-(t+e)/(t-e),d=-(i+a)/(i-a),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(s===ii)p=-2/(o-r),v=-(o+r)/(o-r);else if(s===Fr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},br=new W,fi=new st,Wm=new W(0,0,0),qm=new W(1,1,1),xa=new W,js=new W,Yn=new W,$h=new st,Kh=new An,ai=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,r=a[0],o=a[4],s=a[8],l=a[1],c=a[5],u=a[9],f=a[2],h=a[6],d=a[10];switch(t){case"XYZ":this._y=Math.asin(gt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(s,d));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jm=0,Qh=new W,_r=new An,Ji=new st,Xs=new W,Po=new W,Xm=new W,Ym=new An,ef=new W(1,0,0),tf=new W(0,1,0),nf=new W(0,0,1),af={type:"added"},Zm={type:"removed"},yr={type:"childadded",child:null},Iu={type:"childremoved",child:null},Tn=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=$a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new ai,i=new An,a=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new st},normalMatrix:{value:new mt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(ef,e)}rotateY(e){return this.rotateOnAxis(tf,e)}rotateZ(e){return this.rotateOnAxis(nf,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ef,e)}translateY(e){return this.translateOnAxis(tf,e)}translateZ(e){return this.translateOnAxis(nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xs.copy(e):Xs.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Po,Xs,this.up):Ji.lookAt(Xs,Po,this.up),this.quaternion.setFromRotationMatrix(Ji),a&&(Ji.extractRotation(a.matrixWorld),_r.setFromRotationMatrix(Ji),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(af),yr.child=e,this.dispatchEvent(yr),yr.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),Iu.child=e,this.dispatchEvent(Iu),Iu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(af),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,a=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*a,r[13]+=i-r[1]*t-r[5]*i-r[9]*a,r[14]+=a-r[2]*t-r[6]*i-r[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(s=>({...s})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(r(e.materials,this.material[l]));a.material=s}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];a.animations.push(r(e.animations,l))}}if(t){let s=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=a,i;function o(s){let l=[];for(let c in s){let u=s[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Tn.DEFAULT_UP=new W(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,o=null,s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return s!==null&&(s.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ba={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function Pu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=Tt.workingColorSpace){if(e=C0(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Pu(o,r,e+1/3),this.g=Pu(o,r,e),this.b=Pu(o,r,e-1/3)}return Tt.colorSpaceToWorking(this,a),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=a[1],s=a[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=fd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Tt.workingToColorSpace(Nn.copy(this),e),Math.round(gt(Nn.r*255,0,255))*65536+Math.round(gt(Nn.g*255,0,255))*256+Math.round(gt(Nn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Nn.copy(this),t);let i=Nn.r,a=Nn.g,r=Nn.b,o=Math.max(i,a,r),s=Math.min(i,a,r),l,c,u=(s+o)/2;if(s===o)l=0,c=0;else{let f=o-s;switch(c=u<=.5?f/(o+s):f/(2-o-s),o){case i:l=(a-r)/f+(a<r?6:0);break;case a:l=(r-i)/f+2;break;case r:l=(i-a)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=ln){Tt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,a=Nn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(ba),this.setHSL(ba.h+e,ba.s+t,ba.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ba),e.getHSL(Ys);let i=Bo(ba.h,Ys.h,t),a=Bo(ba.s,Ys.s,t),r=Bo(ba.l,Ys.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Ve;Ve.NAMES=fd;var Wo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cn=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new W,$i=new W,Lu=new W,Ki=new W,Sr=new W,Mr=new W,rf=new W,Du=new W,Nu=new W,Uu=new W,Fu=new ht,zu=new ht,Ou=new ht,Ma=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),di.subVectors(e,t),a.cross(di);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,i,a,r){di.subVectors(a,t),$i.subVectors(i,t),Lu.subVectors(e,t);let o=di.dot(di),s=di.dot($i),l=di.dot(Lu),c=$i.dot($i),u=$i.dot(Lu),f=o*c-s*s;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-s*u)*h,p=(o*u-s*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,a,r,o,s,l){return this.getBarycoord(e,t,i,a,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(s,Ki.z),l)}static getInterpolatedAttribute(e,t,i,a,r,o){return Fu.setScalar(0),zu.setScalar(0),Ou.setScalar(0),Fu.fromBufferAttribute(e,t),zu.fromBufferAttribute(e,i),Ou.fromBufferAttribute(e,a),o.setScalar(0),o.addScaledVector(Fu,r.x),o.addScaledVector(zu,r.y),o.addScaledVector(Ou,r.z),o}static isFrontFacing(e,t,i,a){return di.subVectors(i,t),$i.subVectors(e,t),di.cross($i).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),di.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,r=this.c,o,s;Sr.subVectors(a,i),Mr.subVectors(r,i),Du.subVectors(e,i);let l=Sr.dot(Du),c=Mr.dot(Du);if(l<=0&&c<=0)return t.copy(i);Nu.subVectors(e,a);let u=Sr.dot(Nu),f=Mr.dot(Nu);if(u>=0&&f<=u)return t.copy(a);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Sr,o);Uu.subVectors(e,r);let d=Sr.dot(Uu),p=Mr.dot(Uu);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return s=c/(c-p),t.copy(i).addScaledVector(Mr,s);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return rf.subVectors(r,a),s=(f-u)/(f-u+(d-p)),t.copy(a).addScaledVector(rf,s);let m=1/(g+v+h);return o=v*m,s=h*m,t.copy(i).addScaledVector(Sr,o).addScaledVector(Mr,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,s=r.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zs.copy(i.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}let a=e.children;for(let r=0,o=a.length;r<o;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),Js.subVectors(this.max,Lo),wr.subVectors(e.a,Lo),Ar.subVectors(e.b,Lo),Tr.subVectors(e.c,Lo),_a.subVectors(Ar,wr),ya.subVectors(Tr,Ar),Ba.subVectors(wr,Tr);let t=[0,-_a.z,_a.y,0,-ya.z,ya.y,0,-Ba.z,Ba.y,_a.z,0,-_a.x,ya.z,0,-ya.x,Ba.z,0,-Ba.x,-_a.y,_a.x,0,-ya.y,ya.x,0,-Ba.y,Ba.x,0];return!Bu(t,wr,Ar,Tr,Js)||(t=[1,0,0,0,1,0,0,0,1],!Bu(t,wr,Ar,Tr,Js))?!1:($s.crossVectors(_a,ya),t=[$s.x,$s.y,$s.z],Bu(t,wr,Ar,Tr,Js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new W,new W,new W,new W,new W,new W,new W,new W],pi=new W,Zs=new gi,wr=new W,Ar=new W,Tr=new W,_a=new W,ya=new W,Ba=new W,Lo=new W,Js=new W,$s=new W,ka=new W;function Bu(n,e,t,i,a){for(let r=0,o=n.length-3;r<=o;r+=3){ka.fromArray(n,r);let s=a.x*Math.abs(ka.x)+a.y*Math.abs(ka.y)+a.z*Math.abs(ka.z),l=e.dot(ka),c=t.dot(ka),u=i.dot(ka);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>s)return!1}return!0}var ta=$m();function $m(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,a[l]=24,a[l|256]=24):(i[l]=31744,i[l|256]=64512,a[l]=13,a[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(s[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:a,mantissaTable:r,exponentTable:o,offsetTable:s}}function Km(n){Math.abs(n)>65504&&lt("DataUtils.toHalfFloat(): Value out of range."),n=gt(n,-65504,65504),ta.floatView[0]=n;let e=ta.uint32View[0],t=e>>23&511;return ta.baseTable[t]+((e&8388607)>>ta.shiftTable[t])}function Qm(n){let e=n>>10;return ta.uint32View[0]=ta.mantissaTable[ta.offsetTable[e]+(n&1023)]+ta.exponentTable[e],ta.floatView[0]}var qo=class{static toHalfFloat(e){return Km(e)}static fromHalfFloat(e){return Qm(e)}},sn=new W,Ks=new Ze,eg=0,Je=class extends Di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rd,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?I0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ks.fromBufferAttribute(this,t),Ks.applyMatrix3(e),this.setXY(t,Ks.x,Ks.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ud(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hd(e,this.array)}};var jo=class extends Je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xo=class extends Je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ot=class extends Je{constructor(e,t,i){super(new Float32Array(e),t,i)}},tg=new gi,Do=new W,ku=new W,Jn=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tg.setFromPoints(e).getCenter(i);let a=0;for(let r=0,o=e.length;r<o;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Do,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(ku)),this.expandByPoint(Do.copy(e.center).sub(ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ng=0,ni=new st,Vu=new Tn,Er=new W,Zn=new gi,No=new gi,vn=new W,It=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=$a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wm(e)?Xo:jo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return Vu.lookAt(e),Vu.updateMatrix(),this.applyMatrix4(Vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,r=e.length;a<r;a++){let o=e[a];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let r=t[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let s=t[r];No.setFromBufferAttribute(s),this.morphTargetsRelative?(vn.addVectors(Zn.min,No.min),Zn.expandByPoint(vn),vn.addVectors(Zn.max,No.max),Zn.expandByPoint(vn)):(Zn.expandByPoint(No.min),Zn.expandByPoint(No.max))}Zn.getCenter(i);let a=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),a=Math.max(a,i.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let s=t[r],l=this.morphTargetsRelative;for(let c=0,u=s.count;c<u;c++)vn.fromBufferAttribute(s,c),l&&(Er.fromBufferAttribute(e,c),vn.add(Er)),a=Math.max(a,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Je(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let s=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)s[T]=new W,l[T]=new W;let u=new W,f=new W,h=new W,d=new Ze,p=new Ze,v=new Ze,g=new W,m=new W;function b(T,L,C){c[T]=c[L]=c[C]=1,u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,L),h.fromBufferAttribute(i,C),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,L),v.fromBufferAttribute(r,C),f.sub(u),h.sub(u),p.sub(d),v.sub(d);let A=1/(p.x*v.y-v.x*p.y);isFinite(A)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(A),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(A),s[T].add(g),s[L].add(g),s[C].add(g),l[T].add(m),l[L].add(m),l[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,L=S.length;T<L;++T){let C=S[T],A=C.start,I=C.count;for(let P=A,R=A+I;P<R;P+=3)b(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new W,M=new W,w=new W,_=new W;function x(T){w.fromBufferAttribute(a,T),_.copy(w);let L=s[T];y.copy(L),y.sub(w.multiplyScalar(w.dot(L))).normalize(),M.crossVectors(_,L);let A=M.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,L=i.count;T<L;++T)c[T]&&x(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let a=new W,r=new W,o=new W,s=new W,l=new W,c=new W,u=new W,f=new W;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);a.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(a,r),u.cross(f),s.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),s.add(u),l.add(u),c.add(u),i.setXYZ(p,s.x,s.y,s.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)a.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(a,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(s,l){let c=s.array,u=s.itemSize,f=s.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let v=0,g=l.length;v<g;v++){s.isInterleavedBufferAttribute?d=l[v]*s.data.stride+s.offset:d=l[v]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new Je(h,u,f)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let s in a){let l=a[s],c=e(l,i);t.setAttribute(s,c)}let r=this.morphAttributes;for(let s in r){let l=[],c=r[s];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let c=o[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(a[l]=u,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gu=new W,ig=new W,ag=new mt,mi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=Gu.subVectors(i,t).cross(ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(Gu),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(a,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ag.getNormalMatrix(e),a=this.coplanarPoint(Gu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rg=0,ri=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=$a(),this.name="",this.type="Material",this.blending=Jr,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=c0,this.blendDst=ss,this.blendEquation=Xa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let o=[];for(let s in r){let l=r[s];delete l.metadata,o.push(l)}return o}if(t){let r=a(e.textures),o=a(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ea=new W,Hu=new W,Qs=new W,el=new W,vi=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ea)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ea.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ea.copy(this.origin).addScaledVector(this.direction,t),ea.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){Hu.copy(e).add(t).multiplyScalar(.5),Qs.copy(t).sub(e).normalize(),el.copy(this.origin).sub(Hu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qs),s=el.dot(this.direction),l=-el.dot(Qs),c=el.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-s,h=o*s-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let v=1/u;f*=v,h*=v,d=f*(f+o*h+2*s)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+s)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+s)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+s)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+s)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+s)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(Hu).addScaledVector(Qs,h),d}intersectSphere(e,t){if(e.radius<0)return null;ea.subVectors(e.center,this.origin);let i=ea.dot(this.direction),a=ea.dot(ea)-i*i,r=e.radius*e.radius;if(a>r)return null;let o=Math.sqrt(r-a),s=i-o,l=i+o;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,o,s,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,a=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,a=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>a||((r>i||isNaN(i))&&(i=r),(o<a||isNaN(a))&&(a=o),f>=0?(s=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(s=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||s>a)||((s>i||i!==i)&&(i=s),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,ea)!==null}intersectTriangle(e,t,i,a,r){let o=this.origin,s=this.direction,l=s.x,c=s.y,u=s.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,g=t.z-o.z,m=i.x-o.x,b=i.y-o.y,S=i.z-o.z,y=Math.abs(l),M=Math.abs(c),w=Math.abs(u),_,x,T,L,C,A,I,P,R,D,F,G;if(y>=M&&y>=w?(T=l,A=f,R=p,G=m,l>=0?(_=c,x=u,L=h,C=d,I=v,P=g,D=b,F=S):(_=u,x=c,L=d,C=h,I=g,P=v,D=S,F=b)):M>=w?(T=c,A=h,R=v,G=b,c>=0?(_=u,x=l,L=d,C=f,I=g,P=p,D=S,F=m):(_=l,x=u,L=f,C=d,I=p,P=g,D=m,F=S)):(T=u,A=d,R=g,G=S,u>=0?(_=l,x=c,L=f,C=h,I=p,P=v,D=m,F=b):(_=c,x=l,L=h,C=f,I=v,P=p,D=b,F=m)),T===0)return null;let k=_/T,U=x/T,V=1/T,X=L-k*A,J=C-U*A,j=I-k*R,K=P-U*R,le=D-k*G,ye=F-U*G,xe=le*K-ye*j,ne=X*ye-J*le,fe=j*J-K*X;if(a){if(xe<0||ne<0||fe<0)return null}else if((xe<0||ne<0||fe<0)&&(xe>0||ne>0||fe>0))return null;let ve=xe+ne+fe;if(ve===0)return null;let _e=V*(xe*A+ne*R+fe*G);return(ve>0?_e<0:_e>0)?null:this.at(_e/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gr=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},of=new st,Va=new vi,tl=new Jn,sf=new W,nl=new W,il=new W,al=new W,Wu=new W,rl=new W,lf=new W,ol=new W,ut=class extends Tn{constructor(e=new It,t=new Gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=a.length;r<o;r++){let s=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let s=this.morphTargetInfluences;if(r&&s){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=s[l],f=r[l];u!==0&&(Wu.fromBufferAttribute(f,e),o?rl.addScaledVector(Wu,u):rl.addScaledVector(Wu.sub(t),u))}t.add(rl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(r),Va.copy(e.ray).recast(e.near),!(tl.containsPoint(Va.origin)===!1&&(Va.intersectSphere(tl,sf)===null||Va.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(of.copy(r).invert(),Va.copy(e.ray).applyMatrix4(of),!(i.boundingBox!==null&&Va.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Va)))}_computeIntersections(e,t,i){let a,r=this.geometry,o=this.material,s=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(s!==null)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(s.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,M=S;y<M;y+=3){let w=s.getX(y),_=s.getX(y+1),x=s.getX(y+2);a=sl(this,m,e,i,c,u,f,w,_,x),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let p=Math.max(0,d.start),v=Math.min(s.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=s.getX(g),S=s.getX(g+1),y=s.getX(g+2);a=sl(this,o,e,i,c,u,f,b,S,y),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,M=S;y<M;y+=3){let w=y,_=y+1,x=y+2;a=sl(this,m,e,i,c,u,f,w,_,x),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=g,S=g+1,y=g+2;a=sl(this,o,e,i,c,u,f,b,S,y),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function og(n,e,t,i,a,r,o,s){let l;if(e.side===Kt?l=i.intersectTriangle(o,r,a,!0,s):l=i.intersectTriangle(a,r,o,e.side===jn,s),l===null)return null;ol.copy(s),ol.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:n}}function sl(n,e,t,i,a,r,o,s,l,c){n.getVertexPosition(s,nl),n.getVertexPosition(l,il),n.getVertexPosition(c,al);let u=og(n,e,t,i,nl,il,al,lf);if(u){let f=new W;Ma.getBarycoord(lf,nl,il,al,f),a&&(u.uv=Ma.getInterpolatedAttribute(a,s,l,c,f,new Ze)),r&&(u.uv1=Ma.getInterpolatedAttribute(r,s,l,c,f,new Ze)),o&&(u.normal=Ma.getInterpolatedAttribute(o,s,l,c,f,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:s,b:l,c,normal:new W,materialIndex:0};Ma.getNormal(nl,il,al,h.normal),u.face=h,u.barycoord=f}return u}var Uo=new ht,cf=new ht,uf=new ht,sg=new ht,hf=new st,ll=new W,qu=new Jn,ff=new st,ju=new vi,Hr=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zu,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ll),this.boundingBox.expandByPoint(ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ll),this.boundingSphere.expandByPoint(ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,a=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qu.copy(this.boundingSphere),qu.applyMatrix4(a),e.ray.intersectsSphere(qu)!==!1&&(ff.copy(a).invert(),ju.copy(e.ray).applyMatrix4(ff),!(this.boundingBox!==null&&ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ju)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,a=t.count;i<a;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():lt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,a=this.geometry;cf.fromBufferAttribute(a.attributes.skinIndex,e),uf.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(Uo.copy(t),t.set(0,0,0,0)):(Uo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Uo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=uf.getComponent(r);if(o!==0){let s=cf.getComponent(r);hf.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(sg.copy(Uo).applyMatrix4(hf),o)}}return t.isVector4&&(t.w=Uo.w),t.applyMatrix4(this.bindMatrixInverse)}},Wr=class extends Tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fn=class extends fn{constructor(e=null,t=1,i=1,a,r,o,s,l,c=en,u=en,f,h){super(null,o,s,l,c,u,a,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},df=new st,lg=new st,Yo=class n{constructor(e=[],t=[]){this.uuid=$a(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){lt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,a=this.bones.length;i<a;i++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new st;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,a=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let s=e[r]?e[r].matrixWorld:lg;df.multiplyMatrices(s,t[r]),df.toArray(i,r*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Fn(t,e,e,xn,Qn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,a=e.bones.length;i<a;i++){let r=e.bones[i],o=t[r];o===void 0&&(lt("Skeleton: No bone found with UUID:",r),o=new Wr),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let a=0,r=t.length;a<r;a++){let o=t[a];e.bones.push(o.uuid);let s=i[a];e.boneInverses.push(s.toArray())}return e}},ra=class extends Je{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new st,pf=new st,cl=[],mf=new gi,cg=new st,Fo=new ut,zo=new Jn,Wa=class extends ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,cg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),mf.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(mf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),zo.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let s=0;s<i.length;s++)i[s]=a[o+s]}raycast(e,t){let i=this.matrixWorld,a=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(i),e.ray.intersectsSphere(zo)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,Cr),pf.multiplyMatrices(i,Cr),Fo.matrixWorld=pf,Fo.raycast(e,cl);for(let o=0,s=cl.length;o<s;o++){let l=cl[o];l.instanceId=r,l.object=this,t.push(l)}cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fn(new Float32Array(a*this.count),a,this.count,Qr,Qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let s=this.geometry.morphTargetsRelative?1:1-o,l=a*e;return r[l]=s,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ga=new Jn,ug=new Ze(.5,.5),ul=new W,Ni=class{constructor(e=new mi,t=new mi,i=new mi,a=new mi,r=new mi,o=new mi){this.planes=[e,t,i,a,r,o]}set(e,t,i,a,r,o){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(a),s[4].copy(r),s[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii,i=!1){let a=this.planes,r=e.elements,o=r[0],s=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],b=r[12],S=r[13],y=r[14],M=r[15];if(a[0].setComponents(c-o,d-u,m-p,M-b).normalize(),a[1].setComponents(c+o,d+u,m+p,M+b).normalize(),a[2].setComponents(c+s,d+f,m+v,M+S).normalize(),a[3].setComponents(c-s,d-f,m-v,M-S).normalize(),i)a[4].setComponents(l,h,g,y).normalize(),a[5].setComponents(c-l,d-h,m-g,M-y).normalize();else if(a[4].setComponents(c-l,d-h,m-g,M-y).normalize(),t===ii)a[5].setComponents(c+l,d+h,m+g,M+y).normalize();else if(t===Fr)a[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ga.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ga.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ga)}intersectsSprite(e){Ga.center.set(0,0,0);let t=ug.distanceTo(e.center);return Ga.radius=.7071067811865476+t,Ga.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ga)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(ul.x=a.normal.x>0?e.max.x:e.min.x,ul.y=a.normal.y>0?e.max.y:e.min.y,ul.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gf=new st,Pl=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let r=t[a];gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[a]===void 0&&(i[a]=new Ni),i[a].setFromProjectionMatrix(gf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new Ni),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ll=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vf=new st,e0=new vi,hl=new Jn,fl=new W,qr=class extends Tn{constructor(e=new It,t=new Ll){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(a),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;vf.copy(a).invert(),e0.copy(e.ray).applyMatrix4(vf);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,v=d;p<v;p++){let g=c.getX(p);fl.fromBufferAttribute(f,g),xf(fl,g,l,a,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,v=d;p<v;p++)fl.fromBufferAttribute(f,p),xf(fl,p,l,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=a.length;r<o;r++){let s=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function xf(n,e,t,i,a,r,o){let s=e0.distanceSqToPoint(n);if(s<t){let l=new W;e0.closestPointToPoint(n,l),l.applyMatrix4(i);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;r.push({distance:c,distanceToRay:Math.sqrt(s),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends fn{constructor(e=[],t=Za,i,a,r,o,s,l,c,u){super(e,t,i,a,r,o,s,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xi=class extends fn{constructor(e,t,i,a,r,o,s,l,c){super(e,t,i,a,r,o,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oa=class extends fn{constructor(e,t,i=_i,a,r,o,s=en,l=en,c,u=ia,f=1){if(u!==ia&&u!==la)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,a,r,o,s,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jo=class extends oa{constructor(e,t=_i,i=Za,a,r,o=en,s=en,l,c=ia){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,a,r,o,s,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$o=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jr=class n extends It{constructor(e=1,t=1,i=1,a=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:r,depthSegments:o};let s=this;a=Math.floor(a),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,a,o,2),p("x","z","y",1,-1,e,i,-t,a,o,3),p("x","y","z",1,-1,e,t,i,a,r,4),p("x","y","z",-1,-1,e,t,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(f,2));function p(v,g,m,b,S,y,M,w,_,x,T){let L=y/_,C=M/x,A=y/2,I=M/2,P=w/2,R=_+1,D=x+1,F=0,G=0,k=new W;for(let U=0;U<D;U++){let V=U*C-I;for(let X=0;X<R;X++){let J=X*L-A;k[v]=J*b,k[g]=V*S,k[m]=P,c.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[m]=w>0?1:-1,u.push(k.x,k.y,k.z),f.push(X/_),f.push(1-U/x),F+=1}}for(let U=0;U<x;U++)for(let V=0;V<_;V++){let X=h+V+R*U,J=h+V+R*(U+1),j=h+(V+1)+R*(U+1),K=h+(V+1)+R*U;l.push(X,J,K),l.push(J,j,K),G+=6}s.addGroup(d,G,T),d+=G,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ko=class n extends It{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);let r=[],o=[],s=[],l=[],c=new W,u=new Ze;o.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=i+f/t*a;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),s.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(s,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qa=class n extends It{constructor(e=1,t=1,i=1,a=32,r=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:l};let c=this;a=Math.floor(a),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,v=[],g=i/2,m=0;b(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(d,2));function b(){let y=new W,M=new W,w=0,_=(t-e)/i;for(let x=0;x<=r;x++){let T=[],L=x/r,C=L*(t-e)+e;for(let A=0;A<=a;A++){let I=A/a,P=I*l+s,R=Math.sin(P),D=Math.cos(P);M.x=C*R,M.y=-L*i+g,M.z=C*D,f.push(M.x,M.y,M.z),y.set(R,_,D).normalize(),h.push(y.x,y.y,y.z),d.push(I,1-L),T.push(p++)}v.push(T)}for(let x=0;x<a;x++)for(let T=0;T<r;T++){let L=v[T][x],C=v[T+1][x],A=v[T+1][x+1],I=v[T][x+1];(e>0||T!==0)&&(u.push(L,C,I),w+=3),(t>0||T!==r-1)&&(u.push(C,A,I),w+=3)}c.addGroup(m,w,0),m+=w}function S(y){let M=p,w=new Ze,_=new W,x=0,T=y===!0?e:t,L=y===!0?1:-1;for(let A=1;A<=a;A++)f.push(0,g*L,0),h.push(0,L,0),d.push(.5,.5),p++;let C=p;for(let A=0;A<=a;A++){let P=A/a*l+s,R=Math.cos(P),D=Math.sin(P);_.x=T*D,_.y=g*L,_.z=T*R,f.push(_.x,_.y,_.z),h.push(0,L,0),w.x=R*.5+.5,w.y=D*.5*L+.5,d.push(w.x,w.y),p++}for(let A=0;A<a;A++){let I=M+A,P=C+A;y===!0?u.push(P,P+1,I):u.push(P+1,P,I),x+=3}c.addGroup(m,x,y===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qo=class n extends It{constructor(e=[new Ze(0,-.5),new Ze(.5,0),new Ze(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=gt(a,0,Math.PI*2);let r=[],o=[],s=[],l=[],c=[],u=1/t,f=new W,h=new Ze,d=new W,p=new W,v=new W,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let b=0;b<=t;b++){let S=i+b*u*a,y=Math.sin(S),M=Math.cos(S);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*y,f.y=e[w].y,f.z=e[w].x*M,o.push(f.x,f.y,f.z),h.x=b/t,h.y=w/(e.length-1),s.push(h.x,h.y);let _=l[3*w+0]*y,x=l[3*w+1],T=l[3*w+0]*M;c.push(_,x,T)}}for(let b=0;b<t;b++)for(let S=0;S<e.length-1;S++){let y=S+b*e.length,M=y,w=y+e.length,_=y+e.length+1,x=y+1;r.push(M,w,x),r.push(_,x,w)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(s,2)),this.setAttribute("normal",new Ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var En=class n extends It{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let r=e/2,o=t/2,s=Math.floor(i),l=Math.floor(a),c=s+1,u=l+1,f=e/s,h=t/l,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let b=m*h-o;for(let S=0;S<c;S++){let y=S*f-r;p.push(y,-b,0),v.push(0,0,1),g.push(S/s),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<s;b++){let S=b+c*m,y=b+c*(m+1),M=b+1+c*(m+1),w=b+1+c*m;d.push(S,y,w),d.push(y,M,w)}this.setIndex(d),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wn=class n extends It{constructor(e=1,t=32,i=16,a=0,r=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:r,thetaStart:o,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+s,Math.PI),c=0,u=[],f=new W,h=new W,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let b=[],S=m/i,y=o+S*s,M=e*Math.cos(y),w=Math.sqrt(e*e-M*M),_=0;m===0&&o===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let x=0;x<=t;x++){let T=x/t,L=a+T*r;f.x=-w*Math.cos(L),f.y=M,f.z=w*Math.sin(L),p.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),g.push(T+_,1-S),b.push(c++)}u.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let S=u[m][b+1],y=u[m][b],M=u[m+1][b],w=u[m+1][b+1];(m!==0||o>0)&&d.push(S,y,w),(m!==i-1||l<Math.PI)&&d.push(y,M,w)}this.setIndex(d),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sa=class n extends It{constructor(e=1,t=.4,i=12,a=48,r=Math.PI*2,o=0,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:r,thetaStart:o,thetaLength:s},i=Math.floor(i),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=new W,d=new W,p=new W;for(let v=0;v<=i;v++){let g=o+v/i*s;for(let m=0;m<=a;m++){let b=m/a*r;d.x=(e+t*Math.cos(g))*Math.cos(b),d.y=(e+t*Math.cos(g))*Math.sin(b),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/a),f.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=a;g++){let m=(a+1)*v+g-1,b=(a+1)*(v-1)+g-1,S=(a+1)*(v-1)+g,y=(a+1)*v+g;l.push(m,b,y),l.push(b,S,y)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ka(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];if(bf(a))a.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(bf(a[0])){let r=[];for(let o=0,s=a.length;o<s;o++)r[o]=a[o].clone();e[t][i]=r}else e[t][i]=a.slice();else e[t][i]=a}}return e}function On(n){let e={};for(let t=0;t<n.length;t++){let i=Ka(n[t]);for(let a in i)e[a]=i[a]}return e}function bf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function P0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var dd={clone:Ka,merge:On},fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ka(e.uniforms),this.uniformsGroups=hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let o=this.uniforms[a].value;o&&o.isTexture?t.uniforms[a]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[a]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[a]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[a]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[a]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[a]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[a]={type:"m4",value:o.toArray()}:t.uniforms[a]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(a.value);break;case"v2":this.uniforms[i].value=new Ze().fromArray(a.value);break;case"v3":this.uniforms[i].value=new W().fromArray(a.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(a.value);break;case"m3":this.uniforms[i].value=new mt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new st().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ui=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qn=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xr=class extends qn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ha('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ha('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var bi=class extends ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wa=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dl=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function dl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Aa=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<a)){for(let s=i+2;;){if(a===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(r=a,a=t[++i],e<a)break e}o=t.length;break t}if(!(e>=r)){let s=t[1];e<s&&(i=2,r=s);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let s=i+o>>>1;e<t[s]?o=s:i=s+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let o=0;o!==a;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends Aa{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,o=e+1,s=a[r],l=a[o];if(s===void 0)switch(this.getSettings_().endingStart){case Ku:r=e,s=2*t-i;break;case Qu:r=a.length-2,s=t+a[r]-a[r+1];break;default:r=e,s=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ku:o=e,l=2*i-t;break;case Qu:o=1,l=i+a[1]-a[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,a){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(a-t),v=p*p,g=v*p,m=-h*g+2*h*v-h*p,b=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*p+1,S=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let M=0;M!==s;++M)r[M]=m*o[u+M]+b*o[c+M]+S*o[l+M]+y*o[f+M];return r}},Ul=class extends Aa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=(i-t)/(a-t),f=1-u;for(let h=0;h!==s;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Fl=class extends Aa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},zl=class extends Aa{interpolate_(e,t,i,a){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(a-t),v=1-p;for(let g=0;g!==s;++g)r[g]=o[c+g]*v+o[l+g]*p;return r}let h=s*2,d=e-1;for(let p=0;p!==s;++p){let v=o[c+p],g=o[l+p],m=d*h+p*2,b=f[m],S=f[m+1],y=e*h+p*2,M=u[y],w=u[y+1],_=mg(i,t,b,M,a);r[p]=pd(_,v,S,w,g)}return r}};function pd(n,e,t,i,a){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*a}function pg(n,e,t,i,a){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(a-i)}function mg(n,e,t,i,a){let r=(n-e)/(a-e);for(let o=0;o<8;o++){let s=pd(r,e,t,i,a)-n;if(Math.abs(s)<1e-10)break;let l=pg(r,e,t,i,a);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-s/l))}return r}var $n=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),dl(e.settings)&&(i.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ko:t=this.InterpolantFactoryMethodDiscrete;break;case El:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case Ju:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return lt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return Ju}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;dl(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;dl(this.settings)&&(yf(this.settings.inTangents,e),yf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,r=0,o=a-1;for(;r!==a&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==a){r>=o&&(o=Math.max(o,1),r=o-1);let s=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*s,o*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let s=0;s!==r;s++){let l=i[s];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(o!==null&&o>l){dt("KeyframeTrack: Out of order keys.",this,s,l,o),e=!1;break}o=l}if(a!==void 0&&Am(a))for(let s=0,l=a.length;s!==l;++s){let c=a[s];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===vl,r=e.length-1,o=1;for(let s=1;s<r;++s){let l=!1,c=e[s],u=e[s+1];if(c!==u&&(s!==1||c!==e[0]))if(a)l=!0;else{let f=s*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let v=t[f+p];if(v!==t[h+p]||v!==t[d+p]){l=!0;break}}}if(l){if(s!==o){e[o]=e[s];let f=s*i,h=o*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let s=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[s+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,dl(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function _f(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function yf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=El;var Ta=class extends $n{constructor(e,t,i){super(e,t,i)}};Ta.prototype.ValueTypeName="bool";Ta.prototype.ValueBufferType=Array;Ta.prototype.DefaultInterpolation=ko;Ta.prototype.InterpolantFactoryMethodLinear=void 0;Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends $n{constructor(e,t,i,a){super(e,t,i,a)}};Ol.prototype.ValueTypeName="color";var Bl=class extends $n{constructor(e,t,i,a){super(e,t,i,a)}};Bl.prototype.ValueTypeName="number";var kl=class extends Aa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=(i-t)/(a-t),c=e*s;for(let u=c+s;c!==u;c+=4)An.slerpFlat(r,0,o,c-s,o,c,l);return r}},es=class extends $n{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};es.prototype.ValueTypeName="quaternion";es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends $n{constructor(e,t,i){super(e,t,i)}};Ea.prototype.ValueTypeName="string";Ea.prototype.ValueBufferType=Array;Ea.prototype.DefaultInterpolation=ko;Ea.prototype.InterpolantFactoryMethodLinear=void 0;Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends $n{constructor(e,t,i,a){super(e,t,i,a)}};Vl.prototype.ValueTypeName="vector";var Gl=class{constructor(e,t,i){let a=this,r=!1,o=0,s=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){s++,r===!1&&a.onStart!==void 0&&a.onStart(u,o,s),r=!0},this.itemEnd=function(u){o++,a.onProgress!==void 0&&a.onProgress(u,o,s),o===s&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},md=new Gl,Hl=class{constructor(e){this.manager=e!==void 0?e:md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,r){i.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Xu=new st,Sf=new W,Mf=new W,Wl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),Mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){Xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Xu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=a?a.z/r.x:1,s=a?a.w/r.y:1,l=a?a.x/r.x:0,c=a?a.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*s,0,.5*s+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*s,0,.5*s+c,0,0,.5,.5,0,0,0,1),t.multiply(Xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=new W,ml=new An,Pi=new W,ns=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pl,ml,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(pl,ml,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sa=new W,wf=new Ze,Af=new Ze,Vn=class extends ns{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Sa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sa.x,Sa.y).multiplyScalar(-e/Sa.z),Sa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sa.x,Sa.y).multiplyScalar(-e/Sa.z)}getViewSize(e,t){return this.getViewBounds(e,wf,Af),t.subVectors(Af,wf)}setViewOffset(e,t,i,a,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oo*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*a/l,t-=o.offsetY*i/c,a*=o.width/l,i*=o.height/c}let s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Gn=class extends ns{constructor(e=-1,t=1,i=1,a=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-e,o=i+e,s=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},t0=class extends Wl{constructor(){super(new Gn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new t0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},is=class extends ts{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ir=-90,Pr=1,Yr=class extends Tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Vn(Ir,Pr,e,t);a.layers=this.layers,this.add(a);let r=new Vn(Ir,Pr,e,t);r.layers=this.layers,this.add(r);let o=new Vn(Ir,Pr,e,t);o.layers=this.layers,this.add(o);let s=new Vn(Ir,Pr,e,t);s.layers=this.layers,this.add(s);let l=new Vn(Ir,Pr,e,t);l.layers=this.layers,this.add(l);let c=new Vn(Ir,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,r,o,s,l]=t;for(let c of t)this.remove(c);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,s,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ql=class extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var L0="\\[\\]\\.:\\/",gg=new RegExp("["+L0+"]","g"),D0="[^"+L0+"]",vg="[^"+L0.replace("\\.","")+"]",xg=/((?:WC+[\/:])*)/.source.replace("WC",D0),bg=/(WCOD+)?/.source.replace("WCOD",vg),_g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",D0),yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",D0),Sg=new RegExp("^"+xg+bg+_g+yg+"$"),Mg=["material","materials","bones","map"],n0=class{constructor(e,t,i){let a=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(e){let t=Sg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=i.nodeName.substring(a+1);Mg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let s=r[o];if(s.name===t||s.uuid===t)return s;let l=i(s.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[a];if(o===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=n0;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var Tf=new st,as=class{constructor(e,t,i=0,a=1/0){this.ray=new vi(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tf),this}intersectObject(e,t=!0,i=[]){return i0(e,this,i,t),i.sort(Ef),i}intersectObjects(e,t=!0,i=[]){for(let a=0,r=e.length;a<r;a++)i0(e[a],this,i,t);return i.sort(Ef),i}};function Ef(n,e){return n.distance-e.distance}function i0(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){let r=n.children;for(let o=0,s=r.length;o<s;o++)i0(r[o],e,t,!0)}}var a0=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=a,this}};var Cf=new W,gl=new W,Lr=new W,Dr=new W,Yu=new W,wg=new W,Ag=new W,rs=class{constructor(e=new W,t=new W){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Cf.subVectors(e,this.start),gl.subVectors(this.end,this.start);let i=gl.dot(gl);if(i===0)return 0;let r=gl.dot(Cf)/i;return t&&(r=gt(r,0,1)),r}closestPointToPoint(e,t,i){let a=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(a).add(this.start)}distanceSqToLine3(e,t=wg,i=Ag){let a=10000000000000001e-32,r,o,s=this.start,l=e.start,c=this.end,u=e.end;Lr.subVectors(c,s),Dr.subVectors(u,l),Yu.subVectors(s,l);let f=Lr.dot(Lr),h=Dr.dot(Dr),d=Dr.dot(Yu);if(f<=a&&h<=a)return t.copy(s),i.copy(l),t.distanceToSquared(i);if(f<=a)r=0,o=d/h,o=gt(o,0,1);else{let p=Lr.dot(Yu);if(h<=a)o=0,r=gt(-p/f,0,1);else{let v=Lr.dot(Dr),g=f*h-v*v;g!==0?r=gt((v*d-p*h)/g,0,1):r=0,o=(v*r+d)/h,o<0?(o=0,r=gt(-p/f,0,1)):o>1&&(o=1,r=gt((v-p)/f,0,1))}}return t.copy(s).addScaledVector(Lr,r),i.copy(l).addScaledVector(Dr,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function N0(n,e,t,i){let a=Tg(i);switch(t){case S0:return n*e;case Qr:return n*e/a.components*a.byteLength;case ec:return n*e/a.components*a.byteLength;case Ra:return n*e*2/a.components*a.byteLength;case tc:return n*e*2/a.components*a.byteLength;case M0:return n*e*3/a.components*a.byteLength;case xn:return n*e*4/a.components*a.byteLength;case nc:return n*e*4/a.components*a.byteLength;case cs:case us:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hs:case fs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:case oc:return Math.max(n,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(n,8)*Math.max(e,8)/2;case sc:case lc:case uc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:case ds:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Cc:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ic:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ps:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tg(n){switch(n){case un:case x0:return{byteLength:1,components:1};case Kr:case b0:case zn:return{byteLength:2,components:1};case Kl:case Ql:return{byteLength:2,components:4};case _i:case $l:case Qn:return{byteLength:4,components:1};case _0:case y0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zd(){let n=null,e=!1,t=null,i=null;function a(r,o){i=n.requestAnimationFrame(a),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Cg(n){let e=new WeakMap;function t(s,l){let c=s.array,u=s.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),s.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:f}}function i(s,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,s),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=e.get(s);l&&(n.deleteBuffer(l.buffer),e.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:a,remove:r,update:o}}var Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ug=`#ifdef USE_AOMAP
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
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
#endif`,Og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kg=`#define PI 3.141592653589793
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
} // validated`,Qg=`vec3 transformedNormal = objectNormal;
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
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a1="gl_FragColor = linearToOutputTexel( gl_FragColor );",r1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m1=`#ifdef USE_GRADIENTMAP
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
}`,g1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_1=`#ifdef USE_ENVMAP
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
#endif`,y1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A1=`PhysicalMaterial material;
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
#endif`,T1=`uniform sampler2D dfgLUT;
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
}`,E1=`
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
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
#endif`,R1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O1=`#if defined( USE_POINTS_UV )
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
#endif`,B1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G1=`#if defined( USE_MORPHCOLORS )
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
#endif`,H1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`#ifdef USE_MORPHTARGETS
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
#endif`,q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$1=`#ifdef USE_NORMALMAP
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
#endif`,K1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dv=`float getShadowMask() {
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
}`,pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rv=`uniform sampler2D t2D;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform float backgroundBlurriness;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,Fv=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Wv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
}`,jv=`#define MATCAP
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
}`,Xv=`#define MATCAP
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
}`,Yv=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,$v=`#define PHONG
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
}`,Kv=`#define STANDARD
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
}`,Qv=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,tx=`#define TOON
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
}`,nx=`uniform float size;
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
}`,ix=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,rx=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Rg,alphahash_pars_fragment:Ig,alphamap_fragment:Pg,alphamap_pars_fragment:Lg,alphatest_fragment:Dg,alphatest_pars_fragment:Ng,aomap_fragment:Ug,aomap_pars_fragment:Fg,batching_pars_vertex:zg,batching_vertex:Og,begin_vertex:Bg,beginnormal_vertex:kg,bsdfs:Vg,iridescence_fragment:Gg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:qg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Xg,color_fragment:Yg,color_pars_fragment:Zg,color_pars_vertex:Jg,color_vertex:$g,common:Kg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:e1,displacementmap_vertex:t1,emissivemap_fragment:n1,emissivemap_pars_fragment:i1,colorspace_fragment:a1,colorspace_pars_fragment:r1,envmap_fragment:o1,envmap_common_pars_fragment:s1,envmap_pars_fragment:l1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:_1,envmap_vertex:u1,fog_vertex:h1,fog_pars_vertex:f1,fog_fragment:d1,fog_pars_fragment:p1,gradientmap_pars_fragment:m1,lightmap_pars_fragment:g1,lights_lambert_fragment:v1,lights_lambert_pars_fragment:x1,lights_pars_begin:b1,lights_toon_fragment:y1,lights_toon_pars_fragment:S1,lights_phong_fragment:M1,lights_phong_pars_fragment:w1,lights_physical_fragment:A1,lights_physical_pars_fragment:T1,lights_fragment_begin:E1,lights_fragment_maps:C1,lights_fragment_end:R1,lightprobes_pars_fragment:I1,logdepthbuf_fragment:P1,logdepthbuf_pars_fragment:L1,logdepthbuf_pars_vertex:D1,logdepthbuf_vertex:N1,map_fragment:U1,map_pars_fragment:F1,map_particle_fragment:z1,map_particle_pars_fragment:O1,metalnessmap_fragment:B1,metalnessmap_pars_fragment:k1,morphinstance_vertex:V1,morphcolor_vertex:G1,morphnormal_vertex:H1,morphtarget_pars_vertex:W1,morphtarget_vertex:q1,normal_fragment_begin:j1,normal_fragment_maps:X1,normal_pars_fragment:Y1,normal_pars_vertex:Z1,normal_vertex:J1,normalmap_pars_fragment:$1,clearcoat_normal_fragment_begin:K1,clearcoat_normal_fragment_maps:Q1,clearcoat_pars_fragment:ev,iridescence_pars_fragment:tv,opaque_fragment:nv,packing:iv,premultiplied_alpha_fragment:av,project_vertex:rv,dithering_fragment:ov,dithering_pars_fragment:sv,roughnessmap_fragment:lv,roughnessmap_pars_fragment:cv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:hv,shadowmap_vertex:fv,shadowmask_pars_fragment:dv,skinbase_vertex:pv,skinning_pars_vertex:mv,skinning_vertex:gv,skinnormal_vertex:vv,specularmap_fragment:xv,specularmap_pars_fragment:bv,tonemapping_fragment:_v,tonemapping_pars_fragment:yv,transmission_fragment:Sv,transmission_pars_fragment:Mv,uv_pars_fragment:wv,uv_pars_vertex:Av,uv_vertex:Tv,worldpos_vertex:Ev,background_vert:Cv,background_frag:Rv,backgroundCube_vert:Iv,backgroundCube_frag:Pv,cube_vert:Lv,cube_frag:Dv,depth_vert:Nv,depth_frag:Uv,distance_vert:Fv,distance_frag:zv,equirect_vert:Ov,equirect_frag:Bv,linedashed_vert:kv,linedashed_frag:Vv,meshbasic_vert:Gv,meshbasic_frag:Hv,meshlambert_vert:Wv,meshlambert_frag:qv,meshmatcap_vert:jv,meshmatcap_frag:Xv,meshnormal_vert:Yv,meshnormal_frag:Zv,meshphong_vert:Jv,meshphong_frag:$v,meshphysical_vert:Kv,meshphysical_frag:Qv,meshtoon_vert:ex,meshtoon_frag:tx,points_vert:nx,points_frag:ix,shadow_vert:ax,shadow_frag:rx,sprite_vert:ox,sprite_frag:sx},He={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Oi={basic:{uniforms:On([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:On([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:On([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:On([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:On([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ve(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:On([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:On([He.points,He.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:On([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:On([He.common,He.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:On([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:On([He.sprite,He.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:On([He.common,He.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:On([He.lights,He.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Oi.physical={uniforms:On([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var Nc={r:0,b:0,g:0},lx=new st,Od=new mt;Od.set(-1,0,0,0,1,0,0,0,1);function cx(n,e,t,i,a,r){let o=new Ve(0),s=a===!0?0:1,l,c,u=null,f=0,h=null;function d(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let y=b.backgroundBlurriness>0;S=e.get(S,y)}return S}function p(b){let S=!1,y=d(b);y===null?g(o,s):y&&y.isColor&&(g(y,1),S=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new ut(new jr(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Ka(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Od),c.material.toneMapped=Tt.getTransfer(y.colorSpace)!==zt,(u!==y||f!==y.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ut(new En(2,2),new Xt({name:"BackgroundMaterial",uniforms:Ka(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(y.colorSpace)!==zt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,S){b.getRGB(Nc,P0(n)),t.buffers.color.setClear(Nc.r,Nc.g,Nc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),s=S,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(b){s=b,g(o,s)},render:p,addToRenderList:v,dispose:m}}function ux(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=h(null),r=a,o=!1;function s(C,A,I,P,R){let D=!1,F=f(C,P,I,A);r!==F&&(r=F,c(r.object)),D=d(C,P,I,R),D&&p(C,P,I,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(C,A,I,P),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function f(C,A,I,P){let R=P.wireframe===!0,D=i[A.id];D===void 0&&(D={},i[A.id]=D);let F=C.isInstancedMesh===!0?C.id:0,G=D[F];G===void 0&&(G={},D[F]=G);let k=G[I.id];k===void 0&&(k={},G[I.id]=k);let U=k[R];return U===void 0&&(U=h(l()),k[R]=U),U}function h(C){let A=[],I=[],P=[];for(let R=0;R<t;R++)A[R]=0,I[R]=0,P[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:P,object:C,attributes:{},index:null}}function d(C,A,I,P){let R=r.attributes,D=A.attributes,F=0,G=I.getAttributes();for(let k in G)if(G[k].location>=0){let V=R[k],X=D[k];if(X===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function p(C,A,I,P){let R={},D=A.attributes,F=0,G=I.getAttributes();for(let k in G)if(G[k].location>=0){let V=D[k];V===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(V=C.instanceColor));let X={};X.attribute=V,V&&V.data&&(X.data=V.data),R[k]=X,F++}r.attributes=R,r.attributesNum=F,r.index=P}function v(){let C=r.newAttributes;for(let A=0,I=C.length;A<I;A++)C[A]=0}function g(C){m(C,0)}function m(C,A){let I=r.newAttributes,P=r.enabledAttributes,R=r.attributeDivisors;I[C]=1,P[C]===0&&(n.enableVertexAttribArray(C),P[C]=1),R[C]!==A&&(n.vertexAttribDivisor(C,A),R[C]=A)}function b(){let C=r.newAttributes,A=r.enabledAttributes;for(let I=0,P=A.length;I<P;I++)A[I]!==C[I]&&(n.disableVertexAttribArray(I),A[I]=0)}function S(C,A,I,P,R,D,F){F===!0?n.vertexAttribIPointer(C,A,I,R,D):n.vertexAttribPointer(C,A,I,P,R,D)}function y(C,A,I,P){v();let R=P.attributes,D=I.getAttributes(),F=A.defaultAttributeValues;for(let G in D){let k=D[G];if(k.location>=0){let U=R[G];if(U===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(U=C.instanceColor)),U!==void 0){let V=U.normalized,X=U.itemSize,J=e.get(U);if(J===void 0)continue;let j=J.buffer,K=J.type,le=J.bytesPerElement,ye=K===n.INT||K===n.UNSIGNED_INT||U.gpuType===$l;if(U.isInterleavedBufferAttribute){let xe=U.data,ne=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,fe=U.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let ve=0;ve<k.locationSize;ve++)m(k.location+ve,xe.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let ve=0;ve<k.locationSize;ve++)g(k.location+ve);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ve=0;ve<k.locationSize;ve++)S(k.location+ve,X/k.locationSize,K,V,ne*le,(fe+X/k.locationSize*ve)*le,ye)}else{if(U.isInstancedBufferAttribute){for(let xe=0;xe<k.locationSize;xe++)m(k.location+xe,U.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let xe=0;xe<k.locationSize;xe++)g(k.location+xe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let xe=0;xe<k.locationSize;xe++)S(k.location+xe,X/k.locationSize,K,V,X*le,X/k.locationSize*xe*le,ye)}}else if(F!==void 0){let V=F[G];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(k.location,V);break;case 3:n.vertexAttrib3fv(k.location,V);break;case 4:n.vertexAttrib4fv(k.location,V);break;default:n.vertexAttrib1fv(k.location,V)}}}}b()}function M(){T();for(let C in i){let A=i[C];for(let I in A){let P=A[I];for(let R in P){let D=P[R];for(let F in D)u(D[F].object),delete D[F];delete P[R]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let A=i[C.id];for(let I in A){let P=A[I];for(let R in P){let D=P[R];for(let F in D)u(D[F].object),delete D[F];delete P[R]}}delete i[C.id]}function _(C){for(let A in i){let I=i[A];for(let P in I){let R=I[P];if(R[C.id]===void 0)continue;let D=R[C.id];for(let F in D)u(D[F].object),delete D[F];delete R[C.id]}}}function x(C){for(let A in i){let I=i[A],P=C.isInstancedMesh===!0?C.id:0,R=I[P];if(R!==void 0){for(let D in R){let F=R[D];for(let G in F)u(F[G].object),delete F[G];delete R[D]}delete I[P],Object.keys(I).length===0&&delete i[A]}}}function T(){L(),o=!0,r!==a&&(r=a,c(r.object))}function L(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:T,resetDefaultState:L,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function hx(n,e,t){let i;function a(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function s(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=s}function fx(n,e,t,i){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(_){return!(_!==xn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(_){let x=_===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==un&&_!==Qn&&!x&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(lt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:y,maxSamples:M,samples:w}}function dx(n){let e=this,t=null,i=0,a=!1,r=!1,o=new mi,s=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||a;return a=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!a||p===null||p.length===0||r&&!g)r?u(null):c();else{let b=r?0:i,S=b*4,y=m.clippingState||null;l.value=y,y=u(p,h,S,d);for(let M=0;M!==S;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,b=h.matrixWorldInverse;s.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=d;S!==v;++S,y+=4)o.copy(f[S]).applyMatrix4(b,s),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var bs=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Zo(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new jr(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:Ka(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Kn});r.uniforms.tEquirect.value=t;let o=new ut(a,r),s=t.minFilter;return t.minFilter===Yt&&(t.minFilter=qt),new Yr(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,a);e.setRenderTarget(r)}},gd=256,px=3,mx=20,Bd=256,kd=16,gx=3,vx=new W,xx=new Ve,to=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new ut(new jr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,r={}){let{size:o=256,position:s=vx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(xx));let g=new Yr(i,a,u);return g.position.copy(s),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,R0(e))}_fromTexture(e,t){e.mapping===Za||e.mapping===$r?this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=vd(e,!1,!1),i=Math.log2(e)-px;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let a=this._boxMesh,r=this._cubeCamera;a.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Za||e.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bx(),this._integrationMaterial=_x());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kd);for(let o=0;o<=i;o++){let s=n.lodToRoughness(o,i);if(o>i-gx)r.roughness.value=s,this._renderCube(e,o,this._integrationMaterial);else{let l=s>0?Math.log2(t)+.5*Math.log2(6/(Bd*Math.pow(s,4)))+.5:0;a.roughness.value=s,a.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yx());let i=this._blurMaterial,a=i.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(r,0,i)}};function vd(n,e,t){return new bs(n,{minFilter:Yt,generateMipmaps:e,type:zn,colorSpace:aa,depthBuffer:t})}function _s(n,e,t){return new Xt({name:n,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:Kt,blending:Kn,depthTest:!1,depthWrite:!1})}function bx(){return _s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bd}u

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
	`)}function _x(){return _s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kd}},`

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
	`)}function yx(){return _s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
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
	`)}function xd(){return _s("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bd(){return _s("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sx(n){let e=new WeakMap,t=new WeakMap,i=null;function a(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Yl||d===Zl)if(e.has(h)){let p=e.get(h).texture;return s(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new bs(p.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),s(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Yl||d===Zl,v=d===Za||d===$r;if(p||v){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new to(n)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let b=h.image;return p&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new to(n)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function s(h,d){return d===Yl?h.mapping=Za:d===Zl&&(h.mapping=$r),h}function l(h){let d=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function Mx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&Ha("WebGLRenderer: "+i+" extension not supported."),a}}}function wx(n,e,t,i){let a={},r=new WeakMap,o=new FinalizationRegistry(p=>delete a[p]);function s(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",s),delete a[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return a[v.id]!==void 0||(v.addEventListener("dispose",s),a[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function f(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=v!==null?v.array.length:g.array.length/3-1,S=g.count>=65535?Xo:jo,y=new S(Math.ceil(b/3)*6,1),M=y.array;if(v!==null){let _=v.array;m=v.version;for(let x=0,T=0;x<b;x+=3){let L=_[x+0],C=_[x+1],A=_[x+2];M[T++]=L,M[T++]=C,M[T++]=C,M[T++]=A,M[T++]=A,M[T++]=L}}else{m=g.version;for(let _=0,x=0;_<b;_+=3){let T=_+0,L=_+1,C=_+2;M[x++]=T,M[x++]=L,M[x++]=L,M[x++]=C,M[x++]=C,M[x++]=T}}y.version=m;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function h(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in a){let v=a[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Ax(n,e,t){let i;function a(f){i=f}let r,o;function s(f){r=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*o),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*o,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g];t.update(v,i,1)}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Tx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,s){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=s*(r/3);break;case n.LINES:t.lines+=s*(r/2);break;case n.LINE_STRIP:t.lines+=s*(r-1);break;case n.LINE_LOOP:t.lines+=s*r;break;case n.POINTS:t.points+=s*r;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Ex(n,e,t){let i=new WeakMap,a=new ht;function r(o,s,l){let c=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(s);if(h===void 0||h.count!==f){let T=function(){_.dispose(),i.delete(s),s.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],b=s.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let y=s.attributes.position.count*S,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*M*4*f),_=new Ho(w,y,M,f);_.type=Qn,_.needsUpdate=!0;let x=S*4;for(let L=0;L<f;L++){let C=g[L],A=m[L],I=b[L],P=y*M*4*L;for(let R=0;R<C.count;R++){let D=R*x;d===!0&&(a.fromBufferAttribute(C,R),w[P+D+0]=a.x,w[P+D+1]=a.y,w[P+D+2]=a.z,w[P+D+3]=0),p===!0&&(a.fromBufferAttribute(A,R),w[P+D+4]=a.x,w[P+D+5]=a.y,w[P+D+6]=a.z,w[P+D+7]=0),v===!0&&(a.fromBufferAttribute(I,R),w[P+D+8]=a.x,w[P+D+9]=a.y,w[P+D+10]=a.z,w[P+D+11]=I.itemSize===4?a.w:1)}}h={count:f,texture:_,size:new Ze(y,M)},i.set(s,h),s.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=s.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Cx(n,e,t,i,a){let r=new WeakMap;function o(c){let u=a.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function s(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:s}}var Rx={[u0]:"LINEAR_TONE_MAPPING",[h0]:"REINHARD_TONE_MAPPING",[f0]:"CINEON_TONE_MAPPING",[d0]:"ACES_FILMIC_TONE_MAPPING",[m0]:"AGX_TONE_MAPPING",[g0]:"NEUTRAL_TONE_MAPPING",[p0]:"CUSTOM_TONE_MAPPING"};function Ix(n,e,t,i,a,r){let o=new jt(e,t,{type:n,depthBuffer:a,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,c=null,u=new It;u.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let f=new Ui({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ut(u,f),d=new Gn(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,b=null,S=[],y=!1;this.setSize=function(M,w){o.setSize(M,w),s!==null&&s.setSize(M,w),l!==null&&l.setSize(M,w);for(let _=0;_<S.length;_++){let x=S[_];x.setSize&&x.setSize(M,w)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let w=o.width,_=o.height;S.length>0&&s===null&&(s=new jt(w,_,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new jt(w,_,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let x=a===!0&&S.some(T=>T.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&c===null&&(c=new oa(w,_),r===!0&&(c.format=la,c.type=Ja)),o.dispose(),o.depthTexture=x?c:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let T=0;T<S.length;T++){let L=S[T];L.setSize&&L.setSize(w,_),x&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,w){if(g||M.toneMapping===oi&&S.length===0)return!1;if(b=w,w!==null){let _=w.width,x=w.height;(o.width!==_||o.height!==x)&&this.setSize(_,x)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=oi,!0},this.hasRenderPass=function(){return y},this.end=function(M,w){M.toneMapping=m,g=!0;let _=o,x=s;for(let T=0;T<S.length;T++){let L=S[T];L.enabled!==!1&&(L.render(M,x,_,w),L.needsSwap!==!1&&(_=x,x=x===s?l:s))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,f.defines={},Tt.getTransfer(p)===zt&&(f.defines.SRGB_TRANSFER="");let T=Rx[v];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(b),M.render(h,d),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Vd=new fn,Gd=new oa(1,1),Hd=new Jo(1),Wd=new Ho,qd=new Il,jd=new Zo,_d=[],yd=[],Sd=new Float32Array(16),Md=new Float32Array(9),wd=new Float32Array(4);function no(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,r=_d[a];if(r===void 0&&(r=new Float32Array(a),_d[a]=r),e!==0){i.toArray(r,0);for(let o=1,s=0;o!==e;++o)s+=t,n[o].toArray(r,s)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zc(n,e){let t=yd[e];t===void 0&&(t=new Int32Array(e),yd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Px(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function Dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function Nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function Ux(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;wd.set(i),n.uniformMatrix2fv(this.addr,!1,wd),pn(t,i)}}function Fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;Md.set(i),n.uniformMatrix3fv(this.addr,!1,Md),pn(t,i)}}function zx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;Sd.set(i),n.uniformMatrix4fv(this.addr,!1,Sd),pn(t,i)}}function Ox(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function Gx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function Oc(n){return n.version===0&&(n.compareFunction=T0,n.needsUpdate=!0),n}function jx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_2D_SHADOW?r=Oc(Gd):r=Vd,t.setTexture2D(e||r,a)}function Xx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||qd,a)}function Yx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Oc(Hd):r=jd,t.setTextureCube(e||r,a)}function Zx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Wd,a)}function Jx(n){switch(n){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return zx;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return kx;case 35669:case 35673:return Vx;case 5125:return Gx;case 36294:return Hx;case 36295:return Wx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Zx}}function $x(n,e){n.uniform1fv(this.addr,e)}function Kx(n,e){let t=no(e,this.size,2);n.uniform2fv(this.addr,t)}function Qx(n,e){let t=no(e,this.size,3);n.uniform3fv(this.addr,t)}function e2(n,e){let t=no(e,this.size,4);n.uniform4fv(this.addr,t)}function t2(n,e){let t=no(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function n2(n,e){let t=no(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function i2(n,e){let t=no(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function a2(n,e){n.uniform1iv(this.addr,e)}function r2(n,e){n.uniform2iv(this.addr,e)}function o2(n,e){n.uniform3iv(this.addr,e)}function s2(n,e){n.uniform4iv(this.addr,e)}function l2(n,e){n.uniform1uiv(this.addr,e)}function c2(n,e){n.uniform2uiv(this.addr,e)}function u2(n,e){n.uniform3uiv(this.addr,e)}function h2(n,e){n.uniform4uiv(this.addr,e)}function f2(n,e,t){let i=this.cache,a=e.length,r=zc(t,a);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Oc(Gd):o=Vd;for(let s=0;s!==a;++s)t.setTexture2D(e[s]||o,r[s])}function d2(n,e,t){let i=this.cache,a=e.length,r=zc(t,a);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==a;++o)t.setTexture3D(e[o]||qd,r[o])}function p2(n,e,t){let i=this.cache,a=e.length,r=zc(t,a);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Oc(Hd):o=jd;for(let s=0;s!==a;++s)t.setTextureCube(e[s]||o,r[s])}function m2(n,e,t){let i=this.cache,a=e.length,r=zc(t,a);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(e[o]||Wd,r[o])}function g2(n){switch(n){case 5126:return $x;case 35664:return Kx;case 35665:return Qx;case 35666:return e2;case 35674:return t2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return a2;case 35667:case 35671:return r2;case 35668:case 35672:return o2;case 35669:case 35673:return s2;case 5125:return l2;case 36294:return c2;case 36295:return u2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}var z0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jx(t.type)}},O0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g2(t.type)}},B0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let r=0,o=a.length;r!==o;++r){let s=a[r];s.setValue(e,t[s.id],i)}}},U0=/(\w+)(\])?(\[|\.)?/g;function Ad(n,e){n.seq.push(e),n.map[e.id]=e}function v2(n,e,t){let i=n.name,a=i.length;for(U0.lastIndex=0;;){let r=U0.exec(i),o=U0.lastIndex,s=r[1],l=r[2]==="]",c=r[3];if(l&&(s=s|0),c===void 0||c==="["&&o+2===a){Ad(t,c===void 0?new z0(s,n,e):new O0(s,n,e));break}else{let f=t.map[s];f===void 0&&(f=new B0(s),Ad(t,f)),t=f}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let s=e.getActiveUniform(t,o),l=e.getUniformLocation(t,s.name);v2(s,l,this)}let a=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(e,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,o=t.length;r!==o;++r){let s=t[r],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,r=e.length;a!==r;++a){let o=e[a];o.id in t&&i.push(o)}return i}};function Td(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var x2=37297,b2=0;function _2(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=a;o<r;o++){let s=o+1;i.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}var Ed=new mt;function y2(n){Tt._getMatrix(Ed,Tt.workingColorSpace,n);let e=`mat3( ${Ed.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(n)){case Vo:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let s=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_2(n.getShaderSource(e),s)}else return r}function S2(n,e){let t=y2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M2={[u0]:"Linear",[h0]:"Reinhard",[f0]:"Cineon",[d0]:"ACESFilmic",[m0]:"AgX",[g0]:"Neutral",[p0]:"Custom"};function w2(n,e){let t=M2[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uc=new W;function A2(){Tt.getLuminanceCoefficients(Uc);let n=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function E2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function C2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let r=n.getActiveAttrib(e,a),o=r.name,s=1;r.type===n.FLOAT_MAT2&&(s=2),r.type===n.FLOAT_MAT3&&(s=3),r.type===n.FLOAT_MAT4&&(s=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:s}}return t}function xs(n){return n!==""}function Rd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Id(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R2=/^[ \t]*#include +<([\w\d./]+)>/gm;function k0(n){return n.replace(R2,I2)}function I2(n,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return k0(t)}var P2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(n){return n.replace(P2,L2)}function L2(n,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Ld(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var D2={[ja]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function N2(n){return D2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U2={[$r]:"ENVMAP_MODE_REFRACTION"};function F2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":U2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z2={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[Xf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function O2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":z2[n.combine]||"ENVMAP_BLENDING_NONE"}function B2(n,e,t,i){let a=n.getContext(),r=t.defines,o=t.vertexShader,s=t.fragmentShader,l=N2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=F2(t),f=O2(t),h=T2(t),d=E2(r),p=a.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xs).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xs).join(`
`),g.length>0&&(g+=`
`)):(v=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),g=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?St.tonemapping_pars_fragment:"",t.toneMapping!==oi?w2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,S2("linearToOutputTexel",t.outputColorSpace),A2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),o=k0(o),o=Rd(o,t),o=Id(o,t),s=k0(s),s=Rd(s,t),s=Id(s,t),o=Pd(o),s=Pd(s),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===ca?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ca?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+v+o,S=m+g+s,y=Td(a,a.VERTEX_SHADER,b),M=Td(a,a.FRAGMENT_SHADER,S);a.attachShader(p,y),a.attachShader(p,M),t.index0AttributeName!==void 0?a.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(p,0,"position"),a.linkProgram(p);function w(L){if(n.debug.checkShaderErrors){let C=a.getProgramInfoLog(p)||"",A=a.getShaderInfoLog(y)||"",I=a.getShaderInfoLog(M)||"",P=C.trim(),R=A.trim(),D=I.trim(),F=!0,G=!0;if(a.getProgramParameter(p,a.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,p,y,M);else{let k=Cd(a,y,"vertex"),U=Cd(a,M,"fragment");dt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(p,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+k+`
`+U)}else P!==""?lt("WebGLProgram: Program Info Log:",P):(R===""||D==="")&&(G=!1);G&&(L.diagnostics={runnable:F,programLog:P,vertexShader:{log:R,prefix:v},fragmentShader:{log:D,prefix:g}})}a.deleteShader(y),a.deleteShader(M),_=new eo(a,p),x=C2(a,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=a.getProgramParameter(p,x2)),T},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var k2=0,V0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new G0(e),t.set(e,i)),i}},G0=class{constructor(e){this.id=k2++,this.code=e,this.usedTimes=0}};function V2(n){return n===Ra||n===ds||n===ps}function G2(n,e,t,i,a,r){let o=new kr,s=new V0,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,x,T,L,C,A){let I=L.fog,P=C.geometry,R=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||R,D),G=h[_.type],k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&lt("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));let U=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,V=U!==void 0?U.length:0,X=0;P.morphAttributes.position!==void 0&&(X=1),P.morphAttributes.normal!==void 0&&(X=2),P.morphAttributes.color!==void 0&&(X=3);let J,j,K,le;if(G){let Fe=Oi[G];J=Fe.vertexShader,j=Fe.fragmentShader}else{J=_.vertexShader,j=_.fragmentShader;let Fe=s.getVertexShaderStage(_),Dt=s.getFragmentShaderStage(_);s.update(_,Fe,Dt),K=Fe.id,le=Dt.id}let ye=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),ne=C.isInstancedMesh===!0,fe=C.isBatchedMesh===!0,ve=!!_.map,_e=!!_.matcap,Le=!!F,be=Le&&F.isPMREMTexture===!0,qe=!!_.aoMap,it=!!_.lightMap,_t=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,Xe=!!_.displacementMap,Ft=!!_.emissiveMap,nn=!!_.metalnessMap,kt=!!_.roughnessMap,an=_.anisotropy>0,Z=_.clearcoat>0,me=_.diffuseRoughness>0,Be=_.dispersion>0,$e=_.retroreflectivity>0,se=_.iridescence>0,Mt=_.sheen>0,ke=_.transmission>0,Ie=an&&!!_.anisotropyMap,B=Z&&!!_.clearcoatMap,N=Z&&!!_.clearcoatNormalMap,$=Z&&!!_.clearcoatRoughnessMap,Se=me&&!!_.diffuseRoughnessMap,pe=se&&!!_.iridescenceMap,Te=se&&!!_.iridescenceThicknessMap,Ce=Mt&&!!_.sheenColorMap,re=Mt&&!!_.sheenRoughnessMap,ue=!!_.specularMap,De=!!_.specularColorMap,q=!!_.specularIntensityMap,he=ke&&!!_.transmissionMap,oe=ke&&!!_.thicknessMap,Re=!!_.gradientMap,Ee=!!_.alphaMap,Ne=_.alphaTest>0,tt=!!_.alphaHash,pt=!!_.extensions,Ae=oi;_.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Ae=n.toneMapping);let Ue=be?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ye={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:J,fragmentShader:j,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:fe,batchingColor:fe&&C._colorsTexture!==null,instancing:ne,instancingColor:ne&&C.instanceColor!==null,instancingMorph:ne&&C.morphTexture!==null,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ve,matcap:_e,envMap:Le,envMapMode:Le&&F.mapping,envMapPMREM:be,envMapMaxLod:be?Ue.length-1:null,envMapSize:be?Ue[0].width:null,aoMap:qe,lightMap:it,bumpMap:_t,normalMap:yt,displacementMap:Xe,emissiveMap:Ft,normalMapObjectSpace:yt&&_.normalMapType===Kf,normalMapTangentSpace:yt&&_.normalMapType===gs,packedNormalMap:yt&&_.normalMapType===gs&&V2(_.normalMap.format),metalnessMap:nn,roughnessMap:kt,anisotropy:an,anisotropyMap:Ie,clearcoat:Z,clearcoatMap:B,clearcoatNormalMap:N,clearcoatRoughnessMap:$,diffuseRoughness:me,diffuseRoughnessMap:Se,dispersion:Be,retroreflection:$e,iridescence:se,iridescenceMap:pe,iridescenceThicknessMap:Te,sheen:Mt,sheenColorMap:Ce,sheenRoughnessMap:re,specularMap:ue,specularColorMap:De,specularIntensityMap:q,transmission:ke,transmissionMap:he,thicknessMap:oe,gradientMap:Re,opaque:_.transparent===!1&&_.blending===Jr&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ne,alphaHash:tt,combine:_.combine,mapUv:ve&&d(_.map.channel),aoMapUv:qe&&d(_.aoMap.channel),lightMapUv:it&&d(_.lightMap.channel),bumpMapUv:_t&&d(_.bumpMap.channel),normalMapUv:yt&&d(_.normalMap.channel),displacementMapUv:Xe&&d(_.displacementMap.channel),emissiveMapUv:Ft&&d(_.emissiveMap.channel),metalnessMapUv:nn&&d(_.metalnessMap.channel),roughnessMapUv:kt&&d(_.roughnessMap.channel),anisotropyMapUv:Ie&&d(_.anisotropyMap.channel),clearcoatMapUv:B&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:N&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&d(_.sheenRoughnessMap.channel),specularMapUv:ue&&d(_.specularMap.channel),specularColorMapUv:De&&d(_.specularColorMap.channel),specularIntensityMapUv:q&&d(_.specularIntensityMap.channel),transmissionMapUv:he&&d(_.transmissionMap.channel),thicknessMapUv:oe&&d(_.thicknessMap.channel),alphaMapUv:Ee&&d(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(yt||an),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(ve||Ee),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:X,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:A.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:ve&&_.map.isVideoTexture===!0&&Tt.getTransfer(_.map.colorSpace)===zt,decodeVideoTextureEmissive:Ft&&_.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(_.emissiveMap.colorSpace)===zt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===tn,flipSided:_.side===Kt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&_.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function v(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)x.push(T),x.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(g(x,_),m(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function g(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function m(_,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function b(_){let x=h[_.type],T;if(x){let L=Oi[x];T=dd.clone(L.uniforms)}else T=_.uniforms;return T}function S(_,x){let T=u.get(x);return T!==void 0?++T.usedTimes:(T=new B2(n,x,_,a),c.push(T),u.set(x,T)),T}function y(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function M(_){s.remove(_)}function w(){s.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:b,acquireProgram:S,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:w}}function H2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let s=n.get(o);return s===void 0&&(s={},n.set(o,s)),s}function i(o){n.delete(o)}function a(o,s,l){n.get(o)[s]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:r}}function W2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Dd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nd(){let n=[],e=0,t=[],i=[],a=[];function r(){e=0,t.length=0,i.length=0,a.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function s(h,d,p,v,g,m){let b=n[e];return b===void 0?(b={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},n[e]=b):(b.id=h.id,b.object=h,b.geometry=d,b.material=p,b.materialVariant=o(h),b.groupOrder=v,b.renderOrder=h.renderOrder,b.z=g,b.group=m),e++,b}function l(h,d,p,v,g,m,b){b.reversedDepth===!0&&(g=-g);let S=s(h,d,p,v,g,m);p.transmission>0?i.push(S):p.transparent===!0?a.push(S):t.push(S)}function c(h,d,p,v,g,m){let b=s(h,d,p,v,g,m);p.transmission>0?i.unshift(b):p.transparent===!0?a.unshift(b):t.unshift(b)}function u(h,d){t.length>1&&t.sort(h||W2),i.length>1&&i.sort(d||Dd),a.length>1&&a.sort(d||Dd)}function f(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:l,unshift:c,finish:f,sort:u}}function q2(){let n=new WeakMap;function e(i,a){let r=n.get(i),o;return r===void 0?(o=new Nd,n.set(i,[o])):a>=r.length?(o=new Nd,r.push(o)):o=r[a],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function j2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ve};break;case"SpotLight":t={position:new W,direction:new W,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function X2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Y2=0;function Z2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function J2(n){let e=new j2,t=X2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let a=new W,r=new st,o=new st;function s(c){let u=0,f=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,b=0,S=0,y=0,M=0,w=0,_=0,x=0,T=0,L=0;c.sort(Z2);for(let A=0,I=c.length;A<I;A++){let P=c[A],R=P.color,D=P.intensity,F=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ra?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=R.r*D,f+=R.g*D,h+=R.b*D;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],D);L++}else if(P.isSunLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let U=P.shadow,V=t.get(P);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[p]=V,i.sunShadowMap[p]=G;let X=U.getViewportCount();for(let J=0;J<X;J++)i.sunShadowMatrix[v+J]=U.getMatrix(J),i.sunShadowCascade[v+J]=U._cascadeData[J];v+=X,p++}i.sun[d]=k,d++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let U=P.shadow,V=t.get(P);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=P.shadow.matrix,M++}i.directional[g]=k,g++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(R).multiplyScalar(D),k.distance=F,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[b]=k;let U=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,U.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[b]=U.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,i.spotShadow[b]=V,i.spotShadowMap[b]=G,_++}b++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(R).multiplyScalar(D),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=k,S++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let U=P.shadow,V=t.get(P);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,V.shadowCameraNear=U.camera.near,V.shadowCameraFar=U.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=P.shadow.matrix,w++}i.point[m]=k,m++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(D),k.groundColor.copy(P.groundColor).multiplyScalar(D),i.hemi[y]=k,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let C=i.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==b||C.rectAreaLength!==S||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==M||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==x||C.numLightProbes!==L)&&(i.sun.length=d,i.directional.length=g,i.spot.length=b,i.rectArea.length=S,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=L,C.sunLength=d,C.directionalLength=g,C.pointLength=m,C.spotLength=b,C.rectAreaLength=S,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=M,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=x,C.numLightProbes=L,i.version=Y2++)}function l(c,u){let f=0,h=0,d=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let b=0,S=c.length;b<S;b++){let y=c[b];if(y.isSunLight){let M=i.sun[f];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),h++}else if(y.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let M=i.rectArea[v];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:s,setupView:l,state:i}}function Ud(n){let e=new J2(n),t=[],i=[],a=[];function r(f){u.camera=f,t.length=0,i.length=0,a.length=0}function o(f){f.isLightProbeGrid?a.push(f):t.push(f)}function s(f){i.push(f)}function l(){e.setup(t),a.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:s}}function $2(n){let e=new WeakMap;function t(a,r=0){let o=e.get(a),s;return o===void 0?(s=new Ud(n),e.set(a,[s])):r>=o.length?(s=new Ud(n),o.push(s)):s=o[r],s}function i(){e=new WeakMap}return{get:t,dispose:i}}var K2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q2=`uniform sampler2D shadow_pass;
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
}`,eb=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],tb=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Fd=new st,vs=new W,F0=new W;function nb(n,e,t){let i=new Ni,a=new Ze,r=new Ze,o=new ht,s=new wa,l=new Dl,c={},u=t.maxTextureSize,f={[jn]:Kt,[Kt]:jn,[tn]:tn},h=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:K2,fragmentShader:Q2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new It;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ut(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let m=this.type;this.render=function(w,_,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Pf&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ja);let T=n.getRenderTarget(),L=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),A=n.state;A.setBlending(Kn),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let I=m!==this.type;I&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(R=>R.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,R=w.length;P<R;P++){let D=w[P],F=D.shadow;if(F===void 0){lt("WebGLShadowMap:",D,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;a.copy(F.mapSize);let G=F.getFrameExtents();a.multiply(G),r.copy(F.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(r.x=Math.floor(u/G.x),a.x=r.x*G.x,F.mapSize.x=r.x),a.y>u&&(r.y=Math.floor(u/G.y),a.y=r.y*G.y,F.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Zr){if(D.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new jt(a.x,a.y,{format:Ra,type:zn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),F.map.texture.name=D.name+".shadowMap",F.map.depthTexture=new oa(a.x,a.y,Qn),F.map.depthTexture.name=D.name+".shadowMapDepth",F.map.depthTexture.format=ia,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=en,F.map.depthTexture.magFilter=en}else D.isPointLight?(F.map=new bs(a.x),F.map.depthTexture=new Jo(a.x,_i)):(F.map=new jt(a.x,a.y),F.map.depthTexture=new oa(a.x,a.y,_i)),F.map.depthTexture.name=D.name+".shadowMap",F.map.depthTexture.format=ia,this.type===ja?(F.map.depthTexture.compareFunction=k?A0:w0,F.map.depthTexture.minFilter=qt,F.map.depthTexture.magFilter=qt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=en,F.map.depthTexture.magFilter=en);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==a.x||F.map.height!==a.y)&&F.map.setSize(a.x,a.y);let U=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();D.isPointLight!==!0&&F.updateMatrices(D,x);let V=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:x.layers;for(let X=0;X<U;X++){let J=F.getCamera(X);if(D.isPointLight){let j=F.camera,K=F.matrix,le=D.distance||j.far;le!==j.far&&(j.far=le,j.updateProjectionMatrix()),vs.setFromMatrixPosition(D.matrixWorld),j.position.copy(vs),F0.copy(j.position),F0.add(eb[X]),j.up.copy(tb[X]),j.lookAt(F0),j.updateMatrixWorld(),K.makeTranslation(-vs.x,-vs.y,-vs.z),Fd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Fd,j.coordinateSystem,j.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,X),n.clear();else{X===0&&(n.setRenderTarget(F.map),n.clear());let j=F.getViewport(X);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),A.viewport(o)}i=F.getFrustum(X),y(_,x,J,D,V,this.type)}F.isPointLightShadow!==!0&&this.type===Zr&&b(F,x),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(T,L,C)};function b(w,_){let x=e.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new jt(a.x,a.y,{format:Ra,type:zn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,x,h,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,x,d,v,null)}function S(w,_,x,T){let L=null,C=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)L=C;else if(L=x.isPointLight===!0?l:s,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let A=L.uuid,I=_.uuid,P=c[A];P===void 0&&(P={},c[A]=P);let R=P[I];R===void 0&&(R=L.clone(),P[I]=R,_.addEventListener("dispose",M)),L=R}if(L.visible=_.visible,L.wireframe=_.wireframe,T===Zr?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:f[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,x.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let A=n.properties.get(L);A.light=x}return L}function y(w,_,x,T,L,C){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Zr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let P=e.update(w),R=w.material;if(Array.isArray(R)){let D=P.groups;for(let F=0,G=D.length;F<G;F++){let k=D[F],U=R[k.materialIndex];if(U&&U.visible){let V=S(w,U,T,C);w.onBeforeShadow(n,w,_,x,P,V,k),n.renderBufferDirect(x,null,P,V,w,k),w.onAfterShadow(n,w,_,x,P,V,k)}}}else if(R.visible){let D=S(w,R,T,C);w.onBeforeShadow(n,w,_,x,P,D,null),n.renderBufferDirect(x,null,P,D,w,null),w.onAfterShadow(n,w,_,x,P,D,null)}}let I=w.children;for(let P=0,R=I.length;P<R;P++)y(I[P],_,x,T,L,C)}function M(w){w.target.removeEventListener("dispose",M);for(let x in c){let T=c[x],L=w.target.uuid;L in T&&(T[L].dispose(),delete T[L])}}}function ib(n,e){function t(){let q=!1,he=new ht,oe=null,Re=new ht(0,0,0,0);return{setMask:function(Ee){oe!==Ee&&!q&&(n.colorMask(Ee,Ee,Ee,Ee),oe=Ee)},setLocked:function(Ee){q=Ee},setClear:function(Ee,Ne,tt,pt,Ae){Ae===!0&&(Ee*=pt,Ne*=pt,tt*=pt),he.set(Ee,Ne,tt,pt),Re.equals(he)===!1&&(n.clearColor(Ee,Ne,tt,pt),Re.copy(he))},reset:function(){q=!1,oe=null,Re.set(-1,0,0,0)}}}function i(){let q=!1,he=!1,oe=null,Re=null,Ee=null;return{setReversed:function(Ne){if(he!==Ne){let tt=e.get("EXT_clip_control");Ne?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),he=Ne;let pt=Ee;Ee=null,this.setClear(pt)}},getReversed:function(){return he},setTest:function(Ne){Ne?xe(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(Ne){oe!==Ne&&!q&&(n.depthMask(Ne),oe=Ne)},setFunc:function(Ne){if(he&&(Ne=cd[Ne]),Re!==Ne){switch(Ne){case bl:n.depthFunc(n.NEVER);break;case _l:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case Sl:n.depthFunc(n.EQUAL);break;case Ml:n.depthFunc(n.GEQUAL);break;case wl:n.depthFunc(n.GREATER);break;case Al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=Ne}},setLocked:function(Ne){q=Ne},setClear:function(Ne){Ee!==Ne&&(Ee=Ne,he&&(Ne=1-Ne),n.clearDepth(Ne))},reset:function(){q=!1,oe=null,Re=null,Ee=null,he=!1}}}function a(){let q=!1,he=null,oe=null,Re=null,Ee=null,Ne=null,tt=null,pt=null,Ae=null;return{setTest:function(Ue){q||(Ue?xe(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(Ue){he!==Ue&&!q&&(n.stencilMask(Ue),he=Ue)},setFunc:function(Ue,Ye,Fe){(oe!==Ue||Re!==Ye||Ee!==Fe)&&(n.stencilFunc(Ue,Ye,Fe),oe=Ue,Re=Ye,Ee=Fe)},setOp:function(Ue,Ye,Fe){(Ne!==Ue||tt!==Ye||pt!==Fe)&&(n.stencilOp(Ue,Ye,Fe),Ne=Ue,tt=Ye,pt=Fe)},setLocked:function(Ue){q=Ue},setClear:function(Ue){Ae!==Ue&&(n.clearStencil(Ue),Ae=Ue)},reset:function(){q=!1,he=null,oe=null,Re=null,Ee=null,Ne=null,tt=null,pt=null,Ae=null}}}let r=new t,o=new i,s=new a,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],v=null,g=!1,m=null,b=null,S=null,y=null,M=null,w=null,_=null,x=new Ve(0,0,0),T=0,L=!1,C=null,A=null,I=null,P=null,R=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=G>=2);let U=null,V={},X=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),j=new ht().fromArray(X),K=new ht().fromArray(J);function le(q,he,oe,Re){let Ee=new Uint8Array(4),Ne=n.createTexture();n.bindTexture(q,Ne),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<oe;tt++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(he+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Ne}let ye={};ye[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),s.setClear(0),xe(n.DEPTH_TEST),o.setFunc(Ur),_t(!1),yt(r0),xe(n.CULL_FACE),qe(Kn);function xe(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function ne(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function fe(q,he){return h[q]!==he?(n.bindFramebuffer(q,he),h[q]=he,q===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=he),q===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=he),!0):!1}function ve(q,he){let oe=p,Re=!1;if(q){oe=d.get(he),oe===void 0&&(oe=[],d.set(he,oe));let Ee=q.textures;if(oe.length!==Ee.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Ne=0,tt=Ee.length;Ne<tt;Ne++)oe[Ne]=n.COLOR_ATTACHMENT0+Ne;oe.length=Ee.length,Re=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,Re=!0);Re&&n.drawBuffers(oe)}function _e(q){return v!==q?(n.useProgram(q),v=q,!0):!1}let Le={[Xa]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[Df]:n.FUNC_REVERSE_SUBTRACT};Le[Nf]=n.MIN,Le[Uf]=n.MAX;let be={[jl]:n.ZERO,[Ya]:n.ONE,[Ff]:n.SRC_COLOR,[c0]:n.SRC_ALPHA,[Gf]:n.SRC_ALPHA_SATURATE,[kf]:n.DST_COLOR,[Of]:n.DST_ALPHA,[zf]:n.ONE_MINUS_SRC_COLOR,[ss]:n.ONE_MINUS_SRC_ALPHA,[Vf]:n.ONE_MINUS_DST_COLOR,[Bf]:n.ONE_MINUS_DST_ALPHA,[Hf]:n.CONSTANT_COLOR,[Wf]:n.ONE_MINUS_CONSTANT_COLOR,[qf]:n.CONSTANT_ALPHA,[jf]:n.ONE_MINUS_CONSTANT_ALPHA};function qe(q,he,oe,Re,Ee,Ne,tt,pt,Ae,Ue){if(q===Kn){g===!0&&(ne(n.BLEND),g=!1);return}if(g===!1&&(xe(n.BLEND),g=!0),q!==os){if(q!==m||Ue!==L){if((b!==Xa||M!==Xa)&&(n.blendEquation(n.FUNC_ADD),b=Xa,M=Xa),Ue)switch(q){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case o0:n.blendFunc(n.ONE,n.ONE);break;case s0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case l0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",q);break}else switch(q){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case o0:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case s0:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case l0:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",q);break}S=null,y=null,w=null,_=null,x.set(0,0,0),T=0,m=q,L=Ue}return}Ee=Ee||he,Ne=Ne||oe,tt=tt||Re,(he!==b||Ee!==M)&&(n.blendEquationSeparate(Le[he],Le[Ee]),b=he,M=Ee),(oe!==S||Re!==y||Ne!==w||tt!==_)&&(n.blendFuncSeparate(be[oe],be[Re],be[Ne],be[tt]),S=oe,y=Re,w=Ne,_=tt),(pt.equals(x)===!1||Ae!==T)&&(n.blendColor(pt.r,pt.g,pt.b,Ae),x.copy(pt),T=Ae),m=q,L=!1}function it(q,he){q.side===tn?ne(n.CULL_FACE):xe(n.CULL_FACE);let oe=q.side===Kt;he&&(oe=!oe),_t(oe),q.blending===Jr&&q.transparent===!1?qe(Kn):qe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Re=q.stencilWrite;s.setTest(Re),Re&&(s.setMask(q.stencilWriteMask),s.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),s.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ft(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function _t(q){C!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),C=q)}function yt(q){q!==Rf?(xe(n.CULL_FACE),q!==A&&(q===r0?n.cullFace(n.BACK):q===If?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),A=q}function Xe(q){q!==I&&(F&&n.lineWidth(q),I=q)}function Ft(q,he,oe){q?(xe(n.POLYGON_OFFSET_FILL),(P!==he||R!==oe)&&(P=he,R=oe,o.getReversed()&&(he=-he,oe=-oe),n.polygonOffset(he,oe))):ne(n.POLYGON_OFFSET_FILL)}function nn(q){q?xe(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function kt(q){q===void 0&&(q=n.TEXTURE0+D-1),U!==q&&(n.activeTexture(q),U=q)}function an(q,he,oe){oe===void 0&&(U===null?oe=n.TEXTURE0+D-1:oe=U);let Re=V[oe];Re===void 0&&(Re={type:void 0,texture:void 0},V[oe]=Re),(Re.type!==q||Re.texture!==he)&&(U!==oe&&(n.activeTexture(oe),U=oe),n.bindTexture(q,he||ye[q]),Re.type=q,Re.texture=he)}function Z(){let q=V[U];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function me(){try{n.compressedTexImage2D(...arguments)}catch(q){dt("WebGLState:",q)}}function Be(){try{n.compressedTexImage3D(...arguments)}catch(q){dt("WebGLState:",q)}}function $e(){try{n.texSubImage2D(...arguments)}catch(q){dt("WebGLState:",q)}}function se(){try{n.texSubImage3D(...arguments)}catch(q){dt("WebGLState:",q)}}function Mt(){try{n.compressedTexSubImage2D(...arguments)}catch(q){dt("WebGLState:",q)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(q){dt("WebGLState:",q)}}function Ie(){try{n.texStorage2D(...arguments)}catch(q){dt("WebGLState:",q)}}function B(){try{n.texStorage3D(...arguments)}catch(q){dt("WebGLState:",q)}}function N(){try{n.texImage2D(...arguments)}catch(q){dt("WebGLState:",q)}}function $(){try{n.texImage3D(...arguments)}catch(q){dt("WebGLState:",q)}}function Se(q){return f[q]!==void 0?f[q]:n.getParameter(q)}function pe(q,he){f[q]!==he&&(n.pixelStorei(q,he),f[q]=he)}function Te(q){j.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),j.copy(q))}function Ce(q){K.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),K.copy(q))}function re(q,he){let oe=c.get(he);oe===void 0&&(oe=new WeakMap,c.set(he,oe));let Re=oe.get(q);Re===void 0&&(Re=n.getUniformBlockIndex(he,q.name),n.uniformBlockBinding(he,Re,Re),oe.set(q,Re))}function ue(q,he,oe){let Ee=c.get(he).get(q);l[Ee]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,oe),l[Ee]=oe)}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},U=null,V={},h={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,b=null,S=null,y=null,M=null,w=null,_=null,x=new Ve(0,0,0),T=0,L=!1,C=null,A=null,I=null,P=null,R=null,j.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),s.reset()}return{buffers:{color:r,depth:o,stencil:s},enable:xe,disable:ne,bindFramebuffer:fe,drawBuffers:ve,useProgram:_e,setBlending:qe,setMaterial:it,setFlipSided:_t,setCullFace:yt,setLineWidth:Xe,setPolygonOffset:Ft,setScissorTest:nn,activeTexture:kt,bindTexture:an,unbindTexture:Z,compressedTexImage2D:me,compressedTexImage3D:Be,texImage2D:N,texImage3D:$,pixelStorei:pe,getParameter:Se,updateUBOMapping:re,uniformBlockBinding:ue,texStorage2D:Ie,texStorage3D:B,texSubImage2D:$e,texSubImage3D:se,compressedTexSubImage2D:Mt,compressedTexSubImage3D:ke,scissor:Te,viewport:Ce,reset:De}}function ab(n,e,t,i,a,r,o){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,v=new FinalizationRegistry(B=>p.delete(B)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,N){return g?new OffscreenCanvas(B,N):Go("canvas")}function b(B,N,$){let Se=1,pe=Ie(B);if((pe.width>$||pe.height>$)&&(Se=$/Math.max(pe.width,pe.height)),Se<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Te=Math.floor(Se*pe.width),Ce=Math.floor(Se*pe.height);h===void 0&&(h=m(Te,Ce));let re=N?m(Te,Ce):h;return re.width=Te,re.height=Ce,re.getContext("2d").drawImage(B,0,0,Te,Ce),lt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Te+"x"+Ce+")."),re}else return"data"in B&&lt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),B;return B}function S(B){return B.generateMipmaps}function y(B){n.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(B,N,$,Se,pe,Te=!1){if(B!==null){if(n[B]!==void 0)return n[B];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ce;Se&&(Ce=e.get("EXT_texture_norm16"),Ce||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=N;if(N===n.RED&&($===n.FLOAT&&(re=n.R32F),$===n.HALF_FLOAT&&(re=n.R16F),$===n.UNSIGNED_BYTE&&(re=n.R8),$===n.UNSIGNED_SHORT&&Ce&&(re=Ce.R16_EXT),$===n.SHORT&&Ce&&(re=Ce.R16_SNORM_EXT)),N===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.R8UI),$===n.UNSIGNED_SHORT&&(re=n.R16UI),$===n.UNSIGNED_INT&&(re=n.R32UI),$===n.BYTE&&(re=n.R8I),$===n.SHORT&&(re=n.R16I),$===n.INT&&(re=n.R32I)),N===n.RG&&($===n.FLOAT&&(re=n.RG32F),$===n.HALF_FLOAT&&(re=n.RG16F),$===n.UNSIGNED_BYTE&&(re=n.RG8),$===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RG16_EXT),$===n.SHORT&&Ce&&(re=Ce.RG16_SNORM_EXT)),N===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RG8UI),$===n.UNSIGNED_SHORT&&(re=n.RG16UI),$===n.UNSIGNED_INT&&(re=n.RG32UI),$===n.BYTE&&(re=n.RG8I),$===n.SHORT&&(re=n.RG16I),$===n.INT&&(re=n.RG32I)),N===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RGB8UI),$===n.UNSIGNED_SHORT&&(re=n.RGB16UI),$===n.UNSIGNED_INT&&(re=n.RGB32UI),$===n.BYTE&&(re=n.RGB8I),$===n.SHORT&&(re=n.RGB16I),$===n.INT&&(re=n.RGB32I)),N===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),$===n.UNSIGNED_INT&&(re=n.RGBA32UI),$===n.BYTE&&(re=n.RGBA8I),$===n.SHORT&&(re=n.RGBA16I),$===n.INT&&(re=n.RGBA32I)),N===n.RGB&&($===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RGB16_EXT),$===n.SHORT&&Ce&&(re=Ce.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),N===n.RGBA){let ue=Te?Vo:Tt.getTransfer(pe);$===n.FLOAT&&(re=n.RGBA32F),$===n.HALF_FLOAT&&(re=n.RGBA16F),$===n.UNSIGNED_BYTE&&(re=ue===zt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RGBA16_EXT),$===n.SHORT&&Ce&&(re=Ce.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(B,N){let $;return B?N===null||N===_i||N===Ja?$=n.DEPTH24_STENCIL8:N===Qn?$=n.DEPTH32F_STENCIL8:N===Kr&&($=n.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===_i||N===Ja?$=n.DEPTH_COMPONENT24:N===Qn?$=n.DEPTH_COMPONENT32F:N===Kr&&($=n.DEPTH_COMPONENT16),$}function x(B,N){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==en&&B.minFilter!==qt?Math.log2(Math.max(N.width,N.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?N.mipmaps.length:1}function T(B){let N=new WeakRef(B);i.get(B).__ref=N,p.add(N),v.register(B,N,N)}function L(B){let N=i.get(B).__ref;N!==void 0&&(p.delete(N),v.unregister(N))}function C(B){I(B.target)}function A(B){P(B.target)}function I(B){B.removeEventListener("dispose",C),L(B),D(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&f.delete(B)}function P(B){B.removeEventListener("dispose",A),L(B),G(B)}function R(){for(let B of p){let N=B.deref();N!==void 0&&(N.isRenderTarget===!0?P(N):I(N))}p.clear(),f.clear()}function D(B){let N=i.get(B);if(N.__webglInit===void 0)return;let $=B.source,Se=d.get($);if(Se){let pe=Se[N.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&F(B),Object.keys(Se).length===0&&d.delete($)}i.remove(B)}function F(B){let N=i.get(B);n.deleteTexture(N.__webglTexture);let $=B.source,Se=d.get($);delete Se[N.__cacheKey],o.memory.textures--}function G(B){let N=i.get(B);N.__depthDisposeCallback&&N.__depthDisposeCallback();let $=B.depthTexture;if($&&$.renderTarget===B&&I($),B.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(N.__webglFramebuffer[pe]))for(let Te=0;Te<N.__webglFramebuffer[pe].length;Te++)n.deleteFramebuffer(N.__webglFramebuffer[pe][Te]);else n.deleteFramebuffer(N.__webglFramebuffer[pe]);N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer[pe])}else{if(Array.isArray(N.__webglFramebuffer))for(let pe=0;pe<N.__webglFramebuffer.length;pe++)n.deleteFramebuffer(N.__webglFramebuffer[pe]);else n.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&n.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let pe=0;pe<N.__webglColorRenderbuffer.length;pe++)N.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(N.__webglColorRenderbuffer[pe]);N.__webglDepthRenderbuffer&&n.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let Se=B.textures;for(let pe=0,Te=Se.length;pe<Te;pe++){let Ce=i.get(Se[pe]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),o.memory.textures--),i.remove(Se[pe])}i.remove(B)}let k=0;function U(){k=0}function V(){return k}function X(B){k=B}function J(){let B=k;return B>=a.maxTextures&&lt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+a.maxTextures),k+=1,B}function j(B){let N=[];return N.push(B.wrapS),N.push(B.wrapT),N.push(B.wrapR||0),N.push(B.magFilter),N.push(B.minFilter),N.push(B.anisotropy),N.push(B.internalFormat),N.push(B.format),N.push(B.type),N.push(B.generateMipmaps),N.push(B.mipmapsAutoUpdate),N.push(B.premultiplyAlpha),N.push(B.flipY),N.push(B.unpackAlignment),N.push(B.colorSpace),N.join()}function K(B,N){let $=i.get(B);if(B.isVideoTexture&&Mt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&$.__version!==B.version){let Se=B.image;if(Se===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{it($,B,N);return}}else B.isExternalTexture&&($.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+N)}function le(B,N){let $=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){it($,B,N);return}else B.isExternalTexture&&($.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+N)}function ye(B,N){let $=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){it($,B,N);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+N)}function xe(B,N){let $=i.get(B);if(B.version>0&&$.__version!==B.version){_t($,B,N);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+N)}let ne={[Un]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[Tl]:n.MIRRORED_REPEAT},fe={[en]:n.NEAREST,[Jf]:n.NEAREST_MIPMAP_NEAREST,[ls]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[Jl]:n.LINEAR_MIPMAP_NEAREST,[Yt]:n.LINEAR_MIPMAP_LINEAR},ve={[ed]:n.NEVER,[T0]:n.ALWAYS,[td]:n.LESS,[w0]:n.LEQUAL,[nd]:n.EQUAL,[A0]:n.GEQUAL,[id]:n.GREATER,[ad]:n.NOTEQUAL};function _e(B,N){if(N.type===Qn&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===qt||N.magFilter===Jl||N.magFilter===ls||N.magFilter===Yt||N.minFilter===qt||N.minFilter===Jl||N.minFilter===ls||N.minFilter===Yt)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,ne[N.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,ne[N.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,ne[N.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,fe[N.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,fe[N.minFilter]),N.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,ve[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===en||N.minFilter!==ls&&N.minFilter!==Yt||N.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||i.get(N).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,a.getMaxAnisotropy())),i.get(N).__currentAnisotropy=N.anisotropy}}}function Le(B,N){let $=!1;B.__webglInit===void 0&&(B.__webglInit=!0,N.addEventListener("dispose",C),T(N));let Se=N.source,pe=d.get(Se);pe===void 0&&(pe={},d.set(Se,pe));let Te=j(N);if(Te!==B.__cacheKey){pe[Te]===void 0&&(pe[Te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),pe[Te].usedTimes++;let Ce=pe[B.__cacheKey];Ce!==void 0&&(pe[B.__cacheKey].usedTimes--,Ce.usedTimes===0&&F(N)),B.__cacheKey=Te,B.__webglTexture=pe[Te].texture}return $}function be(B,N,$){return Math.floor(Math.floor(B/$)/N)}function qe(B,N,$,Se){let Te=B.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,N.width,N.height,$,Se,N.data);else{Te.sort((q,he)=>q.start-he.start);let Ce=0;for(let q=1;q<Te.length;q++){let he=Te[Ce],oe=Te[q],Re=he.start+he.count,Ee=be(oe.start,N.width,4),Ne=be(he.start,N.width,4);oe.start<=Re+1&&Ee===Ne&&be(oe.start+oe.count-1,N.width,4)===Ee?he.count=Math.max(he.count,oe.start+oe.count-he.start):(++Ce,Te[Ce]=oe)}Te.length=Ce+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),De=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,N.width);for(let q=0,he=Te.length;q<he;q++){let oe=Te[q],Re=Math.floor(oe.start/4),Ee=Math.ceil(oe.count/4),Ne=Re%N.width,tt=Math.floor(Re/N.width),pt=Ee,Ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,tt),t.texSubImage2D(n.TEXTURE_2D,0,Ne,tt,pt,Ae,$,Se,N.data)}B.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function it(B,N,$){let Se=n.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),N.isData3DTexture&&(Se=n.TEXTURE_3D);let pe=Le(B,N),Te=N.source;t.bindTexture(Se,B.__webglTexture,n.TEXTURE0+$);let Ce=i.get(Te);if(Te.version!==Ce.__version||pe===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let Ae=Tt.getPrimaries(Tt.workingColorSpace),Ue=N.colorSpace===yi?null:Tt.getPrimaries(N.colorSpace),Ye=N.colorSpace===yi||Ae===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment);let ue=b(N.image,!1,a.maxTextureSize);ue=ke(N,ue);let De=r.convert(N.format,N.colorSpace),q=r.convert(N.type),he=w(N.internalFormat,De,q,N.normalized,N.colorSpace,N.isVideoTexture);_e(Se,N);let oe,Re=N.mipmaps,Ee=N.isVideoTexture!==!0,Ne=Ce.__version===void 0||pe===!0,tt=Te.dataReady,pt=x(N,ue);if(N.isDepthTexture)he=_(N.format===la,N.type),Ne&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,he,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,he,ue.width,ue.height,0,De,q,null));else if(N.isDataTexture)if(Re.length>0){Ee&&Ne&&t.texStorage2D(n.TEXTURE_2D,pt,he,Re[0].width,Re[0].height);for(let Ae=0,Ue=Re.length;Ae<Ue;Ae++)oe=Re[Ae],Ee?tt&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,oe.width,oe.height,De,q,oe.data):t.texImage2D(n.TEXTURE_2D,Ae,he,oe.width,oe.height,0,De,q,oe.data);N.generateMipmaps=!1}else Ee?(Ne&&t.texStorage2D(n.TEXTURE_2D,pt,he,ue.width,ue.height),tt&&qe(N,ue,De,q)):t.texImage2D(n.TEXTURE_2D,0,he,ue.width,ue.height,0,De,q,ue.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){Ee&&Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,he,Re[0].width,Re[0].height,ue.depth);for(let Ae=0,Ue=Re.length;Ae<Ue;Ae++)if(oe=Re[Ae],N.format!==xn)if(De!==null)if(Ee){if(tt)if(N.layerUpdates.size>0){let Ye=N0(oe.width,oe.height,N.format,N.type);for(let Fe of N.layerUpdates){let Dt=oe.data.subarray(Fe*Ye/oe.data.BYTES_PER_ELEMENT,(Fe+1)*Ye/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,Fe,oe.width,oe.height,1,De,Dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,oe.width,oe.height,ue.depth,De,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ae,he,oe.width,oe.height,ue.depth,0,oe.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?tt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,oe.width,oe.height,ue.depth,De,q,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ae,he,oe.width,oe.height,ue.depth,0,De,q,oe.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{Ee&&Ne&&t.texStorage2D(n.TEXTURE_2D,pt,he,Re[0].width,Re[0].height);for(let Ae=0,Ue=Re.length;Ae<Ue;Ae++)oe=Re[Ae],N.format!==xn?De!==null?Ee?tt&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ae,0,0,oe.width,oe.height,De,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,Ae,he,oe.width,oe.height,0,oe.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?tt&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,oe.width,oe.height,De,q,oe.data):t.texImage2D(n.TEXTURE_2D,Ae,he,oe.width,oe.height,0,De,q,oe.data)}else if(N.isDataArrayTexture)if(Ee){if(Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,he,ue.width,ue.height,ue.depth),tt)if(N.layerUpdates.size>0){let Ae=N0(ue.width,ue.height,N.format,N.type);for(let Ue of N.layerUpdates){let Ye=ue.data.subarray(Ue*Ae/ue.data.BYTES_PER_ELEMENT,(Ue+1)*Ae/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,ue.width,ue.height,1,De,q,Ye)}N.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,De,q,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,he,ue.width,ue.height,ue.depth,0,De,q,ue.data);else if(N.isData3DTexture)Ee?(Ne&&t.texStorage3D(n.TEXTURE_3D,pt,he,ue.width,ue.height,ue.depth),tt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,De,q,ue.data)):t.texImage3D(n.TEXTURE_3D,0,he,ue.width,ue.height,ue.depth,0,De,q,ue.data);else if(N.isFramebufferTexture){if(Ne)if(Ee)t.texStorage2D(n.TEXTURE_2D,pt,he,ue.width,ue.height);else{let Ae=ue.width,Ue=ue.height;for(let Ye=0;Ye<pt;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,he,Ae,Ue,0,De,q,null),Ae>>=1,Ue>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in n){let Ae=n.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),ue.parentNode!==Ae){Ae.appendChild(ue),f.add(N),Ae.onpaint=Ue=>{let Ye=Ue.changedElements;for(let Fe of f)Ye.includes(Fe.image)&&(Fe.needsUpdate=!0)},Ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ue);else{let Ye=n.RGBA,Fe=n.RGBA,Dt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,Fe,Dt,ue)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Ee&&Ne){let Ae=Ie(Re[0]);t.texStorage2D(n.TEXTURE_2D,pt,he,Ae.width,Ae.height)}for(let Ae=0,Ue=Re.length;Ae<Ue;Ae++)oe=Re[Ae],Ee?tt&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,De,q,oe):t.texImage2D(n.TEXTURE_2D,Ae,he,De,q,oe);N.generateMipmaps=!1}else if(Ee){if(Ne){let Ae=Ie(ue);t.texStorage2D(n.TEXTURE_2D,pt,he,Ae.width,Ae.height)}tt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De,q,ue)}else t.texImage2D(n.TEXTURE_2D,0,he,De,q,ue);S(N)&&N.mipmapsAutoUpdate===!0&&y(Se),Ce.__version=Te.version,N.onUpdate&&N.onUpdate(N)}B.__version=N.version}function _t(B,N,$){if(N.image.length!==6)return;let Se=Le(B,N),pe=N.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+$);let Te=i.get(pe);if(pe.version!==Te.__version||Se===!0){t.activeTexture(n.TEXTURE0+$);let Ce=Tt.getPrimaries(Tt.workingColorSpace),re=N.colorSpace===yi?null:Tt.getPrimaries(N.colorSpace),ue=N.colorSpace===yi||Ce===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let De=N.isCompressedTexture||N.image[0].isCompressedTexture,q=N.image[0]&&N.image[0].isDataTexture,he=[];for(let Fe=0;Fe<6;Fe++)!De&&!q?he[Fe]=b(N.image[Fe],!0,a.maxCubemapSize):he[Fe]=q?N.image[Fe].image:N.image[Fe],he[Fe]=ke(N,he[Fe]);let oe=he[0],Re=r.convert(N.format,N.colorSpace),Ee=r.convert(N.type),Ne=w(N.internalFormat,Re,Ee,N.normalized,N.colorSpace),tt=N.isVideoTexture!==!0,pt=Te.__version===void 0||Se===!0,Ae=pe.dataReady,Ue=x(N,oe);_e(n.TEXTURE_CUBE_MAP,N);let Ye;if(N.isDepthTexture){if(Ne=_(N.format===la,N.type),pt)if(tt)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ne,oe.width,oe.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ne,oe.width,oe.height,0,Re,Ee,null)}else if(De){tt&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Ne,oe.width,oe.height);for(let Fe=0;Fe<6;Fe++){Ye=he[Fe].mipmaps;for(let Dt=0;Dt<Ye.length;Dt++){let rn=Ye[Dt];N.format!==xn?Re!==null?tt?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Dt,0,0,rn.width,rn.height,Re,rn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Dt,Ne,rn.width,rn.height,0,rn.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Dt,0,0,rn.width,rn.height,Re,Ee,rn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Dt,Ne,rn.width,rn.height,0,Re,Ee,rn.data)}}}else{if(Ye=N.mipmaps,tt&&pt){Ye.length>0&&Ue++;let Fe=Ie(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Ne,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(q){tt?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,he[Fe].width,he[Fe].height,Re,Ee,he[Fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ne,he[Fe].width,he[Fe].height,0,Re,Ee,he[Fe].data);for(let Dt=0;Dt<Ye.length;Dt++){let Ri=Ye[Dt].image[Fe].image;tt?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Dt+1,0,0,Ri.width,Ri.height,Re,Ee,Ri.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Dt+1,Ne,Ri.width,Ri.height,0,Re,Ee,Ri.data)}}else{tt?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Re,Ee,he[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ne,Re,Ee,he[Fe]);for(let Dt=0;Dt<Ye.length;Dt++){let rn=Ye[Dt];tt?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Dt+1,0,0,Re,Ee,rn.image[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Dt+1,Ne,Re,Ee,rn.image[Fe])}}}S(N)&&N.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Te.__version=pe.version,N.onUpdate&&N.onUpdate(N)}B.__version=N.version}function yt(B,N,$,Se,pe,Te){let Ce=r.convert($.format,$.colorSpace),re=r.convert($.type),ue=w($.internalFormat,Ce,re,$.normalized,$.colorSpace),De=i.get(N),q=i.get($);if(q.__renderTarget=N,!De.__hasExternalTextures){let he=Math.max(1,N.width>>Te),oe=Math.max(1,N.height>>Te);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,Te,ue,he,oe,N.depth,0,Ce,re,null):t.texImage2D(pe,Te,ue,he,oe,0,Ce,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),se(N)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,pe,q.__webglTexture,0,$e(N)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,pe,q.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(B,N,$){if(n.bindRenderbuffer(n.RENDERBUFFER,B),N.depthBuffer){let Se=N.depthTexture,pe=Se&&Se.isDepthTexture?Se.type:null,Te=_(N.stencilBuffer,pe),Ce=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;se(N)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(N),Te,N.width,N.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(N),Te,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,Te,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,B)}else{let Se=N.textures;for(let pe=0;pe<Se.length;pe++){let Te=Se[pe],Ce=r.convert(Te.format,Te.colorSpace),re=r.convert(Te.type),ue=w(Te.internalFormat,Ce,re,Te.normalized,Te.colorSpace);se(N)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(N),ue,N.width,N.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(N),ue,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,ue,N.width,N.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(B,N,$){let Se=N.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=i.get(N.depthTexture);pe.__renderTarget=N;let Te=Se?N.depthTexture.image[0]:N.depthTexture.image;(!pe.__webglTexture||Te.width!==N.width||Te.height!==N.height)&&(Te.width=N.width,Te.height=N.height,N.depthTexture.needsUpdate=!0),Se?xe(N.depthTexture,0):K(N.depthTexture,0);let Ce=pe.__webglTexture,re=$e(N),ue=Se?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,De=N.depthTexture.format===la?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(N.depthTexture.format===ia)se(N)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,ue,Ce,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,De,ue,Ce,0);else if(N.depthTexture.format===la)se(N)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,ue,Ce,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,De,ue,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(B){let N=i.get(B),$=B.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==B.depthTexture){let Se=B.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),Se){let pe=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,Se.removeEventListener("dispose",pe)};Se.addEventListener("dispose",pe),N.__depthDisposeCallback=pe}N.__boundDepthTexture=Se}if(B.depthTexture&&!N.__autoAllocateDepthBuffer)if($)for(let Se=0;Se<6;Se++)Ft(N.__webglFramebuffer[Se],B,Se);else B.texture.mipmaps.length>0?Ft(N.__webglFramebuffer[0],B,0):Ft(N.__webglFramebuffer,B,0);else if($){N.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[Se]),N.__webglDepthbuffer[Se]===void 0)N.__webglDepthbuffer[Se]=n.createRenderbuffer(),Xe(N.__webglDepthbuffer[Se],B,!1);else{let pe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=N.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Te)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=n.createRenderbuffer(),Xe(N.__webglDepthbuffer,B,!1);else{let pe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=N.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(B,N,$){let Se=i.get(B);N!==void 0&&yt(Se.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&nn(B)}function an(B){let N=B.texture,$=i.get(B),Se=i.get(N);B.addEventListener("dispose",A),T(B);let pe=B.textures,Te=B.isWebGLCubeRenderTarget===!0,Ce=pe.length>1;if(Ce||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=N.version,o.memory.textures++),Te){$.__webglFramebuffer=[];for(let re=0;re<6;re++)if(N.mipmaps.length>0){$.__webglFramebuffer[re]=[];for(let ue=0;ue<N.mipmaps.length;ue++)$.__webglFramebuffer[re][ue]=n.createFramebuffer()}else $.__webglFramebuffer[re]=n.createFramebuffer()}else{if(N.mipmaps.length>0){$.__webglFramebuffer=[];for(let re=0;re<N.mipmaps.length;re++)$.__webglFramebuffer[re]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let re=0,ue=pe.length;re<ue;re++){let De=i.get(pe[re]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&se(B)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let re=0;re<pe.length;re++){let ue=pe[re];$.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[re]);let De=r.convert(ue.format,ue.colorSpace),q=r.convert(ue.type),he=w(ue.internalFormat,De,q,ue.normalized,ue.colorSpace,B.isXRRenderTarget===!0),oe=$e(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,he,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,$.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Xe($.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),_e(n.TEXTURE_CUBE_MAP,N);for(let re=0;re<6;re++)if(N.mipmaps.length>0)for(let ue=0;ue<N.mipmaps.length;ue++)yt($.__webglFramebuffer[re][ue],B,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,ue);else yt($.__webglFramebuffer[re],B,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);S(N)?y(n.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let re=0,ue=pe.length;re<ue;re++){let De=pe[re],q=i.get(De),he=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(he=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,q.__webglTexture),_e(he,De),yt($.__webglFramebuffer,B,De,n.COLOR_ATTACHMENT0+re,he,0),S(De)&&y(he)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(re=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,Se.__webglTexture),_e(re,N),N.mipmaps.length>0)for(let ue=0;ue<N.mipmaps.length;ue++)yt($.__webglFramebuffer[ue],B,N,n.COLOR_ATTACHMENT0,re,ue);else yt($.__webglFramebuffer,B,N,n.COLOR_ATTACHMENT0,re,0);S(N)?y(re):N.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&nn(B)}function Z(B){let N=B.textures;for(let $=0,Se=N.length;$<Se;$++){let pe=N[$];if(S(pe)&&pe.mipmapsAutoUpdate===!0){let Te=M(B),Ce=i.get(pe).__webglTexture;t.bindTexture(Te,Ce),y(Te),t.unbindTexture()}}}let me=[];function Be(B){if(B.samples>0){if(se(B)===!1){let N=B.textures,$=B.width,Se=B.height,pe=n.COLOR_BUFFER_BIT,Te=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(B),re=N.length>1;if(re)for(let De=0;De<N.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let De=0;De<N.length;De++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[De]);let q=i.get(N[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,q,0)}n.blitFramebuffer(0,0,$,Se,0,0,$,Se,pe,n.NEAREST),l===!0&&(me.length=0,me.push(n.COLOR_ATTACHMENT0+De),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&me.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let De=0;De<N.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[De]);let q=i.get(N[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,q,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let N=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[N])}}}function $e(B){return Math.min(a.maxSamples,B.samples)}function se(B){let N=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Mt(B){let N=o.render.frame;u.get(B)!==N&&(u.set(B,N),B.update())}function ke(B,N){let $=B.colorSpace,Se=B.format,pe=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||$!==aa&&$!==yi&&(Tt.getTransfer($)===zt?(Se!==xn||pe!==un)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",$)),N}function Ie(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=U,this.getTextureUnits=V,this.setTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=le,this.setTexture3D=ye,this.setTextureCube=xe,this.rebindTextures=kt,this.setupRenderTarget=an,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=se,this.dispose=R}function rb(n,e){function t(i,a=yi){let r,o=Tt.getTransfer(a);if(i===un)return n.UNSIGNED_BYTE;if(i===Kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===y0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===x0)return n.BYTE;if(i===b0)return n.SHORT;if(i===Kr)return n.UNSIGNED_SHORT;if(i===$l)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===S0)return n.ALPHA;if(i===M0)return n.RGB;if(i===xn)return n.RGBA;if(i===ia)return n.DEPTH_COMPONENT;if(i===la)return n.DEPTH_STENCIL;if(i===Qr)return n.RED;if(i===ec)return n.RED_INTEGER;if(i===Ra)return n.RG;if(i===tc)return n.RG_INTEGER;if(i===nc)return n.RGBA_INTEGER;if(i===cs||i===us||i===hs||i===fs)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===us)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ic||i===ac||i===rc||i===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sc||i===lc||i===cc||i===uc||i===hc||i===ds||i===fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sc||i===lc)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uc)return r.COMPRESSED_R11_EAC;if(i===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ds)return r.COMPRESSED_RG11_EAC;if(i===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dc||i===pc||i===mc||i===gc||i===vc||i===xc||i===bc||i===_c||i===yc||i===Sc||i===Mc||i===wc||i===Ac||i===Tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_c)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ac)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ec||i===Cc||i===Rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ec)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ic||i===Pc||i===ps||i===Lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ps)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ja?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sb=`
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

}`,H0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xt({vertexShader:ob,fragmentShader:sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},W0=class extends Di{constructor(e,t){super();let i=this,a=null,r=1,o=null,s="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new H0,m={},b=t.getContextAttributes(),S=null,y=null,M=[],w=[],_=new Ze,x=null,T=null,L=new Vn;L.viewport=new ht;let C=new Vn;C.viewport=new ht;let A=[L,C],I=new ql,P=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let K=M[j];return K===void 0&&(K=new Vr,M[j]=K),K.getTargetRaySpace()},this.getControllerGrip=function(j){let K=M[j];return K===void 0&&(K=new Vr,M[j]=K),K.getGripSpace()},this.getHand=function(j){let K=M[j];return K===void 0&&(K=new Vr,M[j]=K),K.getHandSpace()};function D(j){let K=w.indexOf(j.inputSource);if(K===-1)return;let le=M[K];le!==void 0&&(le.update(j.inputSource,j.frame,c||o),le.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){a.removeEventListener("select",D),a.removeEventListener("selectstart",D),a.removeEventListener("selectend",D),a.removeEventListener("squeeze",D),a.removeEventListener("squeezestart",D),a.removeEventListener("squeezeend",D),a.removeEventListener("end",F),a.removeEventListener("inputsourceschange",G);for(let j=0;j<M.length;j++){let K=w[j];K!==null&&(w[j]=null,M[j].disconnect(K))}P=null,R=null,g.reset();for(let j in m)delete m[j];if(e.setRenderTarget(S),d=null,h=null,f=null,a=null,y=null,J.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(_.width,_.height,!1),T!==null){let j=T.camera;j.fov=T.fov,j.zoom=T.zoom,j.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){s=j,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(a,t)),f},this.getFrame=function(){return p},this.getSession=function(){return a},this.setSession=async function(j){if(a=j,a!==null){if(S=e.getRenderTarget(),a.addEventListener("select",D),a.addEventListener("selectstart",D),a.addEventListener("selectend",D),a.addEventListener("squeeze",D),a.addEventListener("squeezestart",D),a.addEventListener("squeezeend",D),a.addEventListener("end",F),a.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ye=null,xe=null;b.depth&&(xe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=b.stencil?la:ia,ye=b.stencil?Ja:_i);let ne={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(ne),a.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new jt(h.textureWidth,h.textureHeight,{format:xn,type:un,depthTexture:new oa(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let le={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(a,t,le),a.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new jt(d.framebufferWidth,d.framebufferHeight,{format:xn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await a.requestReferenceSpace(s),J.setContext(a),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(j){for(let K=0;K<j.removed.length;K++){let le=j.removed[K],ye=w.indexOf(le);ye>=0&&(w[ye]=null,M[ye].disconnect(le))}for(let K=0;K<j.added.length;K++){let le=j.added[K],ye=w.indexOf(le);if(ye===-1){for(let ne=0;ne<M.length;ne++)if(ne>=w.length){w.push(le),ye=ne;break}else if(w[ne]===null){w[ne]=le,ye=ne;break}if(ye===-1)break}let xe=M[ye];xe&&xe.connect(le)}}function k(j,K){K===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(K.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(a===null)return;let K=j.near,le=j.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(le=g.depthFar)),I.near=C.near=L.near=K,I.far=C.far=L.far=le,(P!==I.near||R!==I.far)&&(a.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,R=I.far),I.layers.mask=j.layers.mask|6,L.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let ye=j.parent,xe=I.cameras;k(I,ye);for(let ne=0;ne<xe.length;ne++)k(xe[ne],ye);I.projectionMatrix.copy(L.projectionMatrix),I.projectionMatrixInverse.copy(L.projectionMatrixInverse),T===null&&j.isPerspectiveCamera&&(T={camera:j,fov:j.fov,zoom:j.zoom}),U(j,I,ye)};function U(j,K,le){le===null?j.matrix.copy(K.matrixWorld):(j.matrix.copy(le.matrixWorld),j.matrix.invert(),j.matrix.multiply(K.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(K.projectionMatrix),j.projectionMatrixInverse.copy(K.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Or*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(j){return m[j]};let V=null;function X(j,K){if(u=K.getViewerPose(c||o),p=K,u!==null){let le=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ye=!1;le.length!==I.cameras.length&&(I.cameras.length=0,ye=!0);for(let ve=0;ve<le.length;ve++){let _e=le[ve],Le=null;if(d!==null)Le=d.getViewport(_e);else{let qe=f.getViewSubImage(h,_e);Le=qe.viewport,ve===0&&(e.setRenderTargetTextures(y,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(y))}let be=A[ve];be===void 0&&(be=new Vn,be.layers.enable(ve),be.viewport=new ht,A[ve]=be),be.matrix.fromArray(_e.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(_e.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Le.x,Le.y,Le.width,Le.height),ve===0&&(I.matrix.copy(be.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ye===!0&&I.cameras.push(be)}let xe=a.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let ve=f.getDepthInformation(le[0]);ve&&ve.isValid&&ve.texture&&g.init(ve,a.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let ve=0;ve<le.length;ve++){let _e=le[ve].camera;if(_e){let Le=m[_e];Le||(Le=new $o,m[_e]=Le);let be=f.getCameraImage(_e);Le.sourceTexture=be}}}}for(let le=0;le<M.length;le++){let ye=w[le],xe=M[le];ye!==null&&xe!==void 0&&xe.update(ye,K,c||o)}V&&V(j,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),p=null}let J=new zd;J.setAnimationLoop(X),this.setAnimationLoop=function(j){V=j},this.dispose=function(){}}},lb=new st,Xd=new mt;Xd.set(-1,0,0,0,1,0,0,0,1);function cb(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,P0(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,b,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&s(g,m)):m.isPointsMaterial?l(g,m,b,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Kt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Kt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),S=b.envMap,y=b.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(lb.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function s(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function ub(n,e,t,i){let a={},r={};function o(b,S){let y=S.program;i.uniformBlockBinding(b,y,a[b.id])}function s(b,S){let y=a[b.id];y===void 0&&(p(b),y=l(b),a[b.id]=y,b.addEventListener("dispose",g));let M=S.program;i.updateUBOMapping(b,M);let w=e.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let S=n.createBuffer(),y=b.__size,M=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(b){let S=a[b.id],y=b.uniforms,M=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,_=y.length;w<_;w++){let x=y[w];if(Array.isArray(x))for(let T=0,L=x.length;T<L;T++)u(x[T],w,T,M);else u(x,w,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,S,y,M){if(h(b,S,y,M)===!0){let w=b.__offset,_=b.value;if(Array.isArray(_)){let x=0;for(let T=0;T<_.length;T++){let L=_[T],C=v(L,!0);f(L,b.__data,x),x+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,b.__data)}}function f(b,S,y){typeof b=="number"||typeof b=="boolean"?S[y]=b:b.isMatrix3?(S[y]=b.elements[0],S[y+1]=b.elements[1],S[y+2]=b.elements[2],S[y+3]=0,S[y+4]=b.elements[3],S[y+5]=b.elements[4],S[y+6]=b.elements[5],S[y+7]=0,S[y+8]=b.elements[6],S[y+9]=b.elements[7],S[y+10]=b.elements[8],S[y+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-y),y):b.toArray(S,y)}function h(b,S,y,M){let w=b.value,_=S+"_"+y;if(Array.isArray(w)){M[_]===void 0&&(M[_]=[]);let x=M[_],T=!1;for(let L=0;L<w.length;L++)d(w[L],x,L)===!0&&(T=!0);return T}return d(w,M,_)}function d(b,S,y){if(S[y]===void 0)return typeof b=="number"||typeof b=="boolean"?S[y]=b:ArrayBuffer.isView(b)?S[y]=b.slice():S[y]=b.clone(),!0;{let M=S[y];if(typeof b=="number"||typeof b=="boolean"){if(M!==b)return S[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(M.equals(b)===!1)return M.copy(b),!0}}return!1}function p(b){let S=b.uniforms,y=0,M=16;for(let _=0,x=S.length;_<x;_++){let T=Array.isArray(S[_])?S[_]:[S[_]];for(let L=0,C=T.length;L<C;L++){let A=T[L],I=Array.isArray(A.value)?A.value:[A.value],P=Array.isArray(S[_])||Array.isArray(A.value),R=y;for(let F=0,G=I.length;F<G;F++){let k=I[F],U=v(k,P),V=y%M,X=V%U.boundary,J=V+X;y+=X,J!==0&&M-J<U.storage&&(y+=M-J),F===0&&(R=y),y+=U.storage}let D=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new D((y-R)/Float32Array.BYTES_PER_ELEMENT),A.__offset=R}}let w=y%M;return w>0&&(y+=M-w),b.__size=y,b.__cache={},this}function v(b,S){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(b){let S=b.target;S.removeEventListener("dispose",g),n.deleteBuffer(a[S.id]),delete a[S.id],delete r[S.id]}function m(){for(let b in a)n.deleteBuffer(a[b]);a={},r={}}return{bind:o,update:s,dispose:m}}var hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function fb(){return zi===null&&(zi=new Fn(hb,16,16,Ra,zn),zi.name="DFG_LUT",zi.minFilter=qt,zi.magFilter=qt,zi.wrapS=Li,zi.wrapT=Li,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Fc=class{constructor(e={}){let{canvas:t=od(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=un}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=d,g=new Set([nc,tc,ec]),m=new Set([un,_i,Kr,Ja,Kl,Ql]),b=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,w=null,_=[],x=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,C=!1,A=null,I=null,P=null,R=null;this._outputColorSpace=ln;let D=0,F=0,G=null,k=-1,U=null,V=new ht,X=new ht,J=null,j=new Ve(0),K=0,le=t.width,ye=t.height,xe=1,ne=null,fe=null,ve=new ht(0,0,le,ye),_e=new ht(0,0,le,ye),Le=!1,be=new Ni,qe=new Pl,it=!1,_t=!1,yt=new st,Xe=new W,Ft=new ht,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function an(){return G===null?xe:1}let Z=i;function me(z,Y){return t.getContext(z,Y)}let Be,$e,se,Mt,ke,Ie,B,N,$,Se,pe,Te,Ce,re,ue,De,q,he,oe,Re,Ee,Ne,tt;try{let z={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),Z===null){let Y="webgl2";if(Z=me(Y,z),Z===null)throw me(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(z){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),dt("WebGLRenderer: "+z.message),z}function pt(){Be=new Mx(Z),Be.init(),Ee=new rb(Z,Be),$e=new fx(Z,Be,e,Ee),se=new ib(Z,Be),$e.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),I=Z.createFramebuffer(),P=Z.createFramebuffer(),R=Z.createFramebuffer(),Mt=new Tx(Z),ke=new H2,Ie=new ab(Z,Be,se,ke,$e,Ee,Mt),B=new Sx(L),N=new Cg(Z),Ne=new ux(Z,N),$=new wx(Z,N,Mt,Ne),Se=new Cx(Z,$,N,Ne,Mt),he=new Ex(Z,$e,Ie),ue=new dx(ke),pe=new G2(L,B,Be,$e,Ne,ue),Te=new cb(L,ke),Ce=new q2,re=new $2(Be),q=new cx(L,B,se,Se,p,l),De=new nb(L,Se,$e),tt=new ub(Z,Mt,$e,se),oe=new hx(Z,Be,Mt),Re=new Ax(Z,Be,Mt),Mt.programs=pe.programs,L.capabilities=$e,L.extensions=Be,L.properties=ke,L.renderLists=Ce,L.shadowMap=De,L.state=se,L.info=Mt}v!==un&&(T=new Ix(v,t.width,t.height,s,a,r));let Ae=new W0(L,Z);this.xr=Ae,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let z=Be.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Be.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(z){z!==void 0&&(xe=z,this.setSize(le,ye,!1))},this.getSize=function(z){return z.set(le,ye)},this.setSize=function(z,Y,ae=!0){if(Ae.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}le=z,ye=Y,t.width=Math.floor(z*xe),t.height=Math.floor(Y*xe),ae===!0&&(t.style.width=z+"px",t.style.height=Y+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,z,Y)},this.getDrawingBufferSize=function(z){return z.set(le*xe,ye*xe).floor()},this.setDrawingBufferSize=function(z,Y,ae){le=z,ye=Y,xe=ae,t.width=Math.floor(z*ae),t.height=Math.floor(Y*ae),this.setViewport(0,0,z,Y)},this.setEffects=function(z){if(v===un){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let Y=0;Y<z.length;Y++)if(z[Y].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(V)},this.getViewport=function(z){return z.copy(ve)},this.setViewport=function(z,Y,ae,Q){z.isVector4?ve.set(z.x,z.y,z.z,z.w):ve.set(z,Y,ae,Q),se.viewport(V.copy(ve).multiplyScalar(an()).round())},this.getScissor=function(z){return z.copy(_e)},this.setScissor=function(z,Y,ae,Q){z.isVector4?_e.set(z.x,z.y,z.z,z.w):_e.set(z,Y,ae,Q),se.scissor(X.copy(_e).multiplyScalar(an()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(z){se.setScissorTest(Le=z)},this.setOpaqueSort=function(z){ne=z},this.setTransparentSort=function(z){fe=z},this.getClearColor=function(z){return z.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(z=!0,Y=!0,ae=!0){let Q=0;if(z){let ee=!1;if(G!==null){let Oe=G.texture.format;ee=g.has(Oe)}if(ee){let Oe=G.texture.type,Ke=m.has(Oe),ze=q.getClearColor(),je=q.getClearAlpha(),at=ze.r,vt=ze.g,wt=ze.b;Ke?(b[0]=at,b[1]=vt,b[2]=wt,b[3]=je,Z.clearBufferuiv(Z.COLOR,0,b)):(S[0]=at,S[1]=vt,S[2]=wt,S[3]=je,Z.clearBufferiv(Z.COLOR,0,S))}else Q|=Z.COLOR_BUFFER_BIT}Y&&(Q|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(Q|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),A=z},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),q.dispose(),Ce.dispose(),re.dispose(),Ie.dispose(),ke.dispose(),B.dispose(),Se.dispose(),$.dispose(),Ne.dispose(),tt.dispose(),pe.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Co),Ae.removeEventListener("sessionend",Ro),Yi.stop()};function Ue(z){z.preventDefault(),E0("WebGLRenderer: Context Lost."),C=!0}function Ye(){E0("WebGLRenderer: Context Restored."),C=!1;let z=Mt.autoReset,Y=De.enabled,ae=De.autoUpdate,Q=De.needsUpdate,ee=De.type;pt(),Mt.autoReset=z,De.enabled=Y,De.autoUpdate=ae,De.needsUpdate=Q,De.type=ee}function Fe(z){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Dt(z){let Y=z.target;Y.removeEventListener("dispose",Dt),rn(Y)}function rn(z){Ri(z),ke.remove(z)}function Ri(z){let Y=ke.get(z).programs;Y!==void 0&&(Y.forEach(function(ae){pe.releaseProgram(ae)}),z.isShaderMaterial&&pe.releaseShaderCache(z))}this.renderBufferDirect=function(z,Y,ae,Q,ee,Oe){Y===null&&(Y=nn);let Ke=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,ze=_m(z,Y,ae,Q,ee);se.setMaterial(Q,Ke);let je=ae.index,at=1;if(Q.wireframe===!0){if(je=$.getWireframeAttribute(ae),je===void 0)return;at=2}let vt=ae.drawRange,wt=ae.attributes.position,Qe=vt.start*at,At=(vt.start+vt.count)*at;Oe!==null&&(Qe=Math.max(Qe,Oe.start*at),At=Math.min(At,(Oe.start+Oe.count)*at)),je!==null?(Qe=Math.max(Qe,0),At=Math.min(At,je.count)):wt!=null&&(Qe=Math.max(Qe,0),At=Math.min(At,wt.count));let on=At-Qe;if(on<0||on===1/0)return;Ne.setup(ee,Q,ze,ae,je);let Ht,Vt=oe;if(je!==null&&(Ht=N.get(je),Vt=Re,Vt.setIndex(Ht)),ee.isMesh)Q.wireframe===!0?(se.setLineWidth(Q.wireframeLinewidth*an()),Vt.setMode(Z.LINES)):Vt.setMode(Z.TRIANGLES);else if(ee.isLine){let Pn=Q.linewidth;Pn===void 0&&(Pn=1),se.setLineWidth(Pn*an()),ee.isLineSegments?Vt.setMode(Z.LINES):ee.isLineLoop?Vt.setMode(Z.LINE_LOOP):Vt.setMode(Z.LINE_STRIP)}else ee.isPoints?Vt.setMode(Z.POINTS):ee.isSprite&&Vt.setMode(Z.TRIANGLES);if(ee.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Vt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Pn=ee._multiDrawStarts,et=ee._multiDrawCounts,kn=ee._multiDrawCount,Ut=je?N.get(je).bytesPerElement:1,za=ke.get(Q).currentProgram.getUniforms();for(let Ln=0;Ln<kn;Ln++)za.setValue(Z,"_gl_DrawID",Ln),Vt.render(Pn[Ln]/Ut,et[Ln])}else if(ee.isInstancedMesh)Vt.renderInstances(Qe,on,ee.count);else if(ae.isInstancedBufferGeometry){let Pn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,et=Math.min(ae.instanceCount,Pn);Vt.renderInstances(Qe,on,et)}else Vt.render(Qe,on)};function Gs(z,Y,ae,Q){A!==null&&z.isNodeMaterial&&A.setObject(Q,z),it===!0&&ue.setState(z,ae,!1),z.transparent===!0&&z.side===tn&&z.forceSinglePass===!1?(z.side=Kt,z.needsUpdate=!0,Io(z,Y,Q),z.side=jn,z.needsUpdate=!0,Io(z,Y,Q),z.side=tn):Io(z,Y,Q)}this.compile=function(z,Y,ae=null){ae===null&&(ae=z),A!==null&&A.renderStart(z,Y,ae),w=re.get(ae),w.init(Y),x.push(w),ae.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Y.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),z!==ae&&z.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Y.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),A!==null&&A.updateLights(w.state.lightsArray),_t=this.localClippingEnabled,it=ue.init(this.clippingPlanes,_t),it===!0&&ue.setGlobalState(this.clippingPlanes,Y),A!==null&&De.render(w.state.shadowsArray,ae,Y);let Q=new Set;return z.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Oe=ee.material;if(Oe)if(Array.isArray(Oe))for(let Ke=0;Ke<Oe.length;Ke++){let ze=Oe[Ke];Gs(ze,ae,Y,ee),Q.add(ze)}else Gs(Oe,ae,Y,ee),Q.add(Oe)}),w=x.pop(),A!==null&&A.renderEnd(),Q},this.compileAsync=function(z,Y,ae=null){let Q=this.compile(z,Y,ae);return new Promise(ee=>{function Oe(){if(Q.forEach(function(Ke){let je=ke.get(Ke).currentProgram;(je===void 0||je.isReady())&&Q.delete(Ke)}),Q.size===0){ee(z);return}setTimeout(Oe,10)}Be.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Eo=null;function Hs(z){Eo&&Eo(z)}function Co(){Yi.stop()}function Ro(){Yi.start()}let Yi=new zd;Yi.setAnimationLoop(Hs),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(z){Eo=z,Ae.setAnimationLoop(z),z===null?Yi.stop():Yi.start()},Ae.addEventListener("sessionstart",Co),Ae.addEventListener("sessionend",Ro),this.render=function(z,Y){if(Y!==void 0&&Y.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;A!==null&&A.renderStart(z,Y);let ae=Ae.enabled===!0&&Ae.isPresenting===!0,Q=T!==null&&(G===null||ae)&&T.begin(L,G);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(Y),Y=Ae.getCamera()),z.isScene===!0&&z.onBeforeRender(L,z,Y,G),w=re.get(z,x.length),w.init(Y),w.state.textureUnits=Ie.getTextureUnits(),x.push(w),yt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?qe.setFromArrayCamera(Y):be.setFromProjectionMatrix(yt,ii,Y.reversedDepth),_t=this.localClippingEnabled,it=ue.init(this.clippingPlanes,_t),M=Ce.get(z,_.length),M.init(),_.push(M),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Ke=L.xr.getDepthSensingMesh();Ke!==null&&Ii(Ke,Y,-1/0,L.sortObjects)}Ii(z,Y,0,L.sortObjects),M.finish(),A!==null&&A.updateLights(w.state.lightsArray),L.sortObjects===!0&&M.sort(ne,fe),kt=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,kt&&q.addToRenderList(M,z),this.info.autoReset===!0&&this.info.reset(),it===!0&&ue.beginShadows();let ee=w.state.shadowsArray;if(De.render(ee,z,Y),it===!0&&ue.endShadows(),(Q&&T.hasRenderPass())===!1){let Ke=M.opaque,ze=M.transmissive;if(w.setupLights(),Y.isArrayCamera){let je=Y.cameras;if(ze.length>0)for(let at=0,vt=je.length;at<vt;at++){let wt=je[at];Oh(Ke,ze,z,wt)}kt&&q.render(z);for(let at=0,vt=je.length;at<vt;at++){let wt=je[at];zh(M,z,wt,wt.viewport)}}else ze.length>0&&Oh(Ke,ze,z,Y),kt&&q.render(z),zh(M,z,Y)}G!==null&&F===0&&(Ie.updateMultisampleRenderTarget(G),Ie.updateRenderTargetMipmap(G)),Q&&T.end(L),z.isScene===!0&&z.onAfterRender(L,z,Y),Ne.resetDefaultState(),k=-1,U=null,x.pop(),x.length>0?(w=x[x.length-1],Ie.setTextureUnits(w.state.textureUnits),it===!0&&ue.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,A!==null&&A.renderEnd()};function Ii(z,Y,ae,Q){if(z.visible===!1)return;if(z.layers.test(Y.layers)){if(z.isGroup)ae=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(Y);else if(z.isLight)w.pushLight(z),z.castShadow&&w.pushShadow(z);else if(z.isSprite){let Ke=Y.isArrayCamera?qe:be;if(!z.frustumCulled||z.intersectsFrustum(Ke)){Q&&Ft.setFromMatrixPosition(z.matrixWorld).applyMatrix4(yt);let ze=Se.update(z),je=z.material;je.visible&&M.push(z,ze,je,ae,Ft.z,null,Y)}}else if(z.isMesh||z.isLine||z.isPoints){let Ke=Y.isArrayCamera?qe:be;if(!z.frustumCulled||z.intersectsFrustum(Ke)){let ze=Se.update(z),je=z.material;if(Q&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Ft.copy(z.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Ft.copy(ze.boundingSphere.center)),Ft.applyMatrix4(z.matrixWorld).applyMatrix4(yt)),Array.isArray(je)){let at=ze.groups;for(let vt=0,wt=at.length;vt<wt;vt++){let Qe=at[vt],At=je[Qe.materialIndex];At&&At.visible&&M.push(z,ze,At,ae,Ft.z,Qe,Y)}}else je.visible&&M.push(z,ze,je,ae,Ft.z,null,Y)}}}let Oe=z.children;for(let Ke=0,ze=Oe.length;Ke<ze;Ke++)Ii(Oe[Ke],Y,ae,Q)}function zh(z,Y,ae,Q){let{opaque:ee,transmissive:Oe,transparent:Ke}=z;w.setupLightsView(ae),it===!0&&ue.setGlobalState(L.clippingPlanes,ae),Q&&se.viewport(V.copy(Q)),ee.length>0&&Ws(ee,Y,ae),Oe.length>0&&Ws(Oe,Y,ae),Ke.length>0&&Ws(Ke,Y,ae),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Oh(z,Y,ae,Q){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let Qe=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new jt(1,1,{generateMipmaps:!0,type:Qe?zn:un,minFilter:Yt,samples:Math.max(4,$e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let Oe=w.state.transmissionRenderTarget[Q.id],Ke=Q.viewport||V;Oe.setSize(Ke.z*L.transmissionResolutionScale,Ke.w*L.transmissionResolutionScale);let ze=L.getRenderTarget(),je=L.getActiveCubeFace(),at=L.getActiveMipmapLevel();L.setRenderTarget(Oe),L.getClearColor(j),K=L.getClearAlpha(),K<1&&L.setClearColor(16777215,.5),L.clear(),kt&&q.render(ae);let vt=L.toneMapping;L.toneMapping=oi;let wt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),it===!0&&ue.setGlobalState(L.clippingPlanes,Q),Ws(z,ae,Q),Ie.updateMultisampleRenderTarget(Oe),Ie.updateRenderTargetMipmap(Oe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let At=0,on=Y.length;At<on;At++){let Ht=Y[At],{object:Vt,geometry:Pn,material:et,group:kn}=Ht;if(et.side===tn&&Vt.layers.test(Q.layers)){let Ut=et.side;et.side=Kt,et.needsUpdate=!0,Bh(Vt,ae,Q,Pn,et,kn),et.side=Ut,et.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ie.updateMultisampleRenderTarget(Oe),Ie.updateRenderTargetMipmap(Oe))}L.setRenderTarget(ze,je,at),L.setClearColor(j,K),wt!==void 0&&(Q.viewport=wt),L.toneMapping=vt}function Ws(z,Y,ae){let Q=Y.isScene===!0?Y.overrideMaterial:null;for(let ee=0,Oe=z.length;ee<Oe;ee++){let Ke=z[ee],{object:ze,geometry:je,group:at}=Ke,vt=Ke.material;vt.allowOverride===!0&&Q!==null&&(vt=Q),ze.layers.test(ae.layers)&&Bh(ze,Y,ae,je,vt,at)}}function Bh(z,Y,ae,Q,ee,Oe){A!==null&&ee.isNodeMaterial&&A.setObject(z,ee),z.onBeforeRender(L,Y,ae,Q,ee,Oe),z.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ee.onBeforeRender(L,Y,ae,Q,z,Oe),ee.transparent===!0&&ee.side===tn&&ee.forceSinglePass===!1?(ee.side=Kt,ee.needsUpdate=!0,L.renderBufferDirect(ae,Y,Q,ee,z,Oe),ee.side=jn,ee.needsUpdate=!0,L.renderBufferDirect(ae,Y,Q,ee,z,Oe),ee.side=tn):L.renderBufferDirect(ae,Y,Q,ee,z,Oe),z.onAfterRender(L,Y,ae,Q,ee,Oe)}function kh(z){let Y=0;for(let ae of z)ae.texture!==null&&Y++;return Y}function Io(z,Y,ae){Y.isScene!==!0&&(Y=nn);let Q=ke.get(z),ee=w.state.lights,Oe=w.state.shadowsArray,Ke=ee.state.version,ze=pe.getParameters(z,ee.state,Oe,Y,ae,w.state.lightProbeGridArray),je=pe.getProgramCacheKey(ze),at=Q.programs;Q.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?Y.environment:null,Q.fog=Y.fog;let vt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;Q.envMap=B.get(z.envMap||Q.environment,vt),Q.envMapRotation=Q.environment!==null&&z.envMap===null?Y.environmentRotation:z.envMapRotation,at===void 0&&(z.addEventListener("dispose",Dt),at=new Map,Q.programs=at,Q.programVariants=new Map);let wt=at.get(je);if(wt!==void 0){if(Q.currentProgram===wt&&Q.lightsStateVersion===Ke)return Gh(z,ze),wt}else ze.uniforms=pe.getUniforms(z),A!==null&&z.isNodeMaterial&&A.build(z,ae,ze),z.onBeforeCompile(ze,L),wt=pe.acquireProgram(ze,je),at.set(je,wt),Q.uniforms=ze.uniforms;let Qe=Q.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Qe.clippingPlanes=ue.uniform),Gh(z,ze),Q.needsLights=Sm(z),Q.lightsStateVersion=Ke,Q.needsLights&&(Qe.ambientLightColor.value=ee.state.ambient,Qe.lightProbe.value=ee.state.probe,Qe.sunLights.value=ee.state.sun,Qe.sunLightShadows.value=ee.state.sunShadow,Qe.directionalLights.value=ee.state.directional,Qe.directionalLightShadows.value=ee.state.directionalShadow,Qe.spotLights.value=ee.state.spot,Qe.spotLightShadows.value=ee.state.spotShadow,Qe.rectAreaLights.value=ee.state.rectArea,Qe.ltc_1.value=ee.state.rectAreaLTC1,Qe.ltc_2.value=ee.state.rectAreaLTC2,Qe.pointLights.value=ee.state.point,Qe.pointLightShadows.value=ee.state.pointShadow,Qe.hemisphereLights.value=ee.state.hemi,Qe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Qe.sunShadowCascade.value=ee.state.sunShadowCascade,Qe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Qe.spotLightMatrix.value=ee.state.spotLightMatrix,Qe.spotLightMap.value=ee.state.spotLightMap,Qe.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=kh(w.state.lightProbeGridArray),Q.currentProgram=wt,Q.uniformsList=null,wt}function bm(z,Y,ae,Q,ee){let Oe=ke.get(z),Ke=Oe.currentProgram.id+","+Q+","+ee,ze=Oe.programVariants.get(Ke);return ze===void 0?(ze=Io(z,Y,ae),Oe.programVariants.set(Ke,ze)):(Oe.currentProgram=ze,Oe.uniformsList=null,Oe.outputColorSpace=Q,Oe.toneMapping=ee),ze}function Vh(z){if(z.uniformsList===null){let Y=z.currentProgram.getUniforms();z.uniformsList=eo.seqWithValue(Y.seq,z.uniforms)}return z.uniformsList}function Gh(z,Y){let ae=ke.get(z);ae.outputColorSpace=Y.outputColorSpace,ae.batching=Y.batching,ae.batchingColor=Y.batchingColor,ae.instancing=Y.instancing,ae.instancingColor=Y.instancingColor,ae.instancingMorph=Y.instancingMorph,ae.skinning=Y.skinning,ae.morphTargets=Y.morphTargets,ae.morphNormals=Y.morphNormals,ae.morphColors=Y.morphColors,ae.morphTargetsCount=Y.morphTargetsCount,ae.numClippingPlanes=Y.numClippingPlanes,ae.numIntersection=Y.numClipIntersection,ae.vertexAlphas=Y.vertexAlphas,ae.vertexTangents=Y.vertexTangents,ae.toneMapping=Y.toneMapping}function _m(z,Y,ae,Q,ee){Y.isScene!==!0&&(Y=nn),Ie.resetTextureUnits();let Oe=Y.fog,Ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Y.environment:null,ze=G===null?L.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Tt.workingColorSpace,je=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,at=B.get(Q.envMap||Ke,je),vt=Q.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,wt=!!ae.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Qe=!!ae.morphAttributes.position,At=!!ae.morphAttributes.normal,on=!!ae.morphAttributes.color,Ht=oi;Q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ht=L.toneMapping);let Vt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Pn=Vt!==void 0?Vt.length:0,et=ke.get(Q),kn=w.state.lights;if(it===!0&&(_t===!0||z!==U)){let $t=z===U&&Q.id===k;ue.setState(Q,z,$t)}let Ut=!1,za=!1;Q.version===et.__version?et.needsLights&&et.lightsStateVersion!==kn.state.version||ee.isBatchedMesh&&et.batching===!1||!ee.isBatchedMesh&&et.batching===!0||ee.isBatchedMesh&&et.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&et.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&et.instancing===!1||!ee.isInstancedMesh&&et.instancing===!0||ee.isSkinnedMesh&&et.skinning===!1||!ee.isSkinnedMesh&&et.skinning===!0||ee.isInstancedMesh&&et.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&et.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&et.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&et.instancingMorph===!1&&ee.morphTexture!==null||et.envMap!==at||Q.fog===!0&&et.fog!==Oe||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==ue.numPlanes||et.numIntersection!==ue.numIntersection)||et.vertexAlphas!==vt||et.vertexTangents!==wt||et.morphTargets!==Qe||et.morphNormals!==At||et.morphColors!==on||et.morphTargetsCount!==Pn||et.numLightProbeGrids!==kh(w.state.lightProbeGridArray)?Ut=!0:(et.outputColorSpace!==ze||et.toneMapping!==Ht)&&(za=!0):(Ut=!0,et.__version=Q.version);let Ln=et.currentProgram;(Ut===!0||za===!0)&&(Ln=za===!0?bm(Q,Y,ee,ze,Ht):Io(Q,Y,ee),A&&Q.isNodeMaterial&&A.onUpdateProgram(Q,Ln,et));let qs=!1,va=!1,Oa=!1,Rt=Ln.getUniforms(),Mn=et.uniforms;if(se.useProgram(Ln.program)&&(qs=!0,va=!0,Oa=!0),Q.id!==k&&(k=Q.id,va=!0),qs||U!==z){se.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Rt.setValue(Z,"projectionMatrix",z.projectionMatrix),Rt.setValue(Z,"viewMatrix",z.matrixWorldInverse);let gn=Rt.map.cameraPosition;gn!==void 0&&gn.setValue(Z,Xe.setFromMatrixPosition(z.matrixWorld)),$e.logarithmicDepthBuffer&&Rt.setValue(Z,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Rt.setValue(Z,"isOrthographic",z.isOrthographicCamera===!0),U!==z&&(U=z,va=!0,Oa=!0)}if(et.needsLights&&(kn.state.sunShadowMap.length>0&&Rt.setValue(Z,"sunShadowMap",kn.state.sunShadowMap,Ie),kn.state.directionalShadowMap.length>0&&Rt.setValue(Z,"directionalShadowMap",kn.state.directionalShadowMap,Ie),kn.state.spotShadowMap.length>0&&Rt.setValue(Z,"spotShadowMap",kn.state.spotShadowMap,Ie),kn.state.pointShadowMap.length>0&&Rt.setValue(Z,"pointShadowMap",kn.state.pointShadowMap,Ie)),ee.isSkinnedMesh){Rt.setOptional(Z,ee,"bindMatrix"),Rt.setOptional(Z,ee,"bindMatrixInverse");let $t=ee.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Rt.setValue(Z,"boneTexture",$t.boneTexture,Ie))}ee.isBatchedMesh&&(Rt.setOptional(Z,ee,"batchingTexture"),Rt.setValue(Z,"batchingTexture",ee._matricesTexture,Ie),Rt.setOptional(Z,ee,"batchingIdTexture"),Rt.setValue(Z,"batchingIdTexture",ee._indirectTexture,Ie),Rt.setOptional(Z,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Rt.setValue(Z,"batchingColorTexture",ee._colorsTexture,Ie));let hi=ae.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&he.update(ee,ae,Ln),(va||et.receiveShadow!==ee.receiveShadow)&&(et.receiveShadow=ee.receiveShadow,Rt.setValue(Z,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Y.environment!==null&&(Mn.envMapIntensity.value=Y.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=fb()),va){if(Rt.setValue(Z,"toneMappingExposure",L.toneMappingExposure),et.needsLights&&ym(Mn,Oa),Oe&&Q.fog===!0&&Te.refreshFogUniforms(Mn,Oe),Te.refreshMaterialUniforms(Mn,Q,xe,ye,w.state.transmissionRenderTarget[z.id]),et.needsLights&&et.numLightProbeGrids>0){let $t=y,gn=0;for(let Zi of w.state.lightProbeGridArray)Zi.texture!==null&&($t.textures[gn]=Zi.texture,$t.min[gn]=Zi.boundingBox.min,$t.max[gn]=Zi.boundingBox.max,$t.resolution[gn]=Zi.resolution,gn++);for(let Zi in $t)$t[Zi].length=gn;Mn.probesSH.value=$t.textures,Mn.probesMin.value=$t.min,Mn.probesMax.value=$t.max,Mn.probesResolution.value=$t.resolution}eo.upload(Z,Vh(et),Mn,Ie)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(eo.upload(Z,Vh(et),Mn,Ie),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Rt.setValue(Z,"center",ee.center),Rt.setValue(Z,"modelViewMatrix",ee.modelViewMatrix),Rt.setValue(Z,"normalMatrix",ee.normalMatrix),Rt.setValue(Z,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let $t=Q.uniformsGroups;for(let gn=0,Zi=$t.length;gn<Zi;gn++){let Wh=$t[gn];tt.update(Wh,Ln),tt.bind(Wh,Ln)}}return Ln}function ym(z,Y){z.ambientLightColor.needsUpdate=Y,z.lightProbe.needsUpdate=Y,z.sunLights.needsUpdate=Y,z.sunLightShadows.needsUpdate=Y,z.directionalLights.needsUpdate=Y,z.directionalLightShadows.needsUpdate=Y,z.pointLights.needsUpdate=Y,z.pointLightShadows.needsUpdate=Y,z.spotLights.needsUpdate=Y,z.spotLightShadows.needsUpdate=Y,z.rectAreaLights.needsUpdate=Y,z.hemisphereLights.needsUpdate=Y}function Sm(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(z,Y,ae){let Q=ke.get(z);Q.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ke.get(z.texture).__webglTexture=Y,ke.get(z.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ae,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,Y){let ae=ke.get(z);ae.__webglFramebuffer=Y,ae.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(z,Y=0,ae=0){G=z,D=Y,F=ae;let Q=null,ee=!1,Oe=!1;if(z){let ze=ke.get(z);if(ze.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(Z.FRAMEBUFFER,ze.__webglFramebuffer),V.copy(z.viewport),X.copy(z.scissor),J=z.scissorTest,se.viewport(V),se.scissor(X),se.setScissorTest(J),k=-1;return}else if(ze.__webglFramebuffer===void 0)Ie.setupRenderTarget(z);else if(ze.__hasExternalTextures)Ie.rebindTextures(z,ke.get(z.texture).__webglTexture,ke.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let vt=z.depthTexture;if(ze.__boundDepthTexture!==vt){if(vt!==null&&ke.has(vt)&&(z.width!==vt.image.width||z.height!==vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(z)}}let je=z.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Oe=!0);let at=ke.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(at[Y])?Q=at[Y][ae]:Q=at[Y],ee=!0):z.samples>0&&Ie.useMultisampledRTT(z)===!1?Q=ke.get(z).__webglMultisampledFramebuffer:Array.isArray(at)?Q=at[ae]:Q=at,V.copy(z.viewport),X.copy(z.scissor),J=z.scissorTest}else V.copy(ve).multiplyScalar(xe).floor(),X.copy(_e).multiplyScalar(xe).floor(),J=Le;if(ae!==0&&(Q=I),se.bindFramebuffer(Z.FRAMEBUFFER,Q)&&se.drawBuffers(z,Q),se.viewport(V),se.scissor(X),se.setScissorTest(J),ee){let ze=ke.get(z.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ze.__webglTexture,ae)}else if(Oe){let ze=Y;for(let je=0;je<z.textures.length;je++){let at=ke.get(z.textures[je]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+je,at.__webglTexture,ae,ze)}}else if(z!==null&&ae!==0){let ze=ke.get(z.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ze.__webglTexture,ae)}k=-1};function Hh(z){let Y=ke.get(z);return(Y.__readFormat!==z.format||Y.__readType!==z.type)&&(Y.__readFormat=z.format,Y.__readType=z.type,Y.__formatReadable=$e.textureFormatReadable(z.format),Y.__typeReadable=$e.textureTypeReadable(z.type)),Y}this.readRenderTargetPixels=function(z,Y,ae,Q,ee,Oe,Ke,ze=0){if(!(z&&z.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=ke.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ke!==void 0&&(je=je[Ke],Array.isArray(je)&&(je=je[0])),je){se.bindFramebuffer(Z.FRAMEBUFFER,je);try{let at=z.textures[ze],vt=at.format,wt=at.type;z.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ze);let Qe=Hh(at);if(Qe.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=z.width-Q&&ae>=0&&ae<=z.height-ee&&Z.readPixels(Y,ae,Q,ee,Ee.convert(vt),Ee.convert(wt),Oe)}finally{let at=G!==null?ke.get(G).__webglFramebuffer:null;se.bindFramebuffer(Z.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(z,Y,ae,Q,ee,Oe,Ke,ze=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=ke.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ke!==void 0&&(je=je[Ke],Array.isArray(je)&&(je=je[0])),je)if(Y>=0&&Y<=z.width-Q&&ae>=0&&ae<=z.height-ee){se.bindFramebuffer(Z.FRAMEBUFFER,je);let at=z.textures[ze],vt=at.format,wt=at.type;z.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ze);let Qe=Hh(at);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,At),Z.bufferData(Z.PIXEL_PACK_BUFFER,Oe.byteLength,Z.STREAM_READ),Z.readPixels(Y,ae,Q,ee,Ee.convert(vt),Ee.convert(wt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let on=G!==null?ke.get(G).__webglFramebuffer:null;se.bindFramebuffer(Z.FRAMEBUFFER,on);let Ht=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await ld(Z,Ht,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,At),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Oe),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(At),Z.deleteSync(Ht),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,Y=null,ae=0){let Q=Math.pow(2,-ae),ee=Math.floor(z.image.width*Q),Oe=Math.floor(z.image.height*Q),Ke=Y!==null?Y.x:0,ze=Y!==null?Y.y:0;Ie.setTexture2D(z,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ae,0,0,Ke,ze,ee,Oe),se.unbindTexture()},this.copyTextureToTexture=function(z,Y,ae=null,Q=null,ee=0,Oe=0){let Ke,ze,je,at,vt,wt,Qe,At,on,Ht=z.isCompressedTexture?z.mipmaps[Oe]:z.image;if(ae!==null)Ke=ae.max.x-ae.min.x,ze=ae.max.y-ae.min.y,je=ae.isBox3?ae.max.z-ae.min.z:1,at=ae.min.x,vt=ae.min.y,wt=ae.isBox3?ae.min.z:0;else{let Rt=Math.pow(2,-ee);Ke=Math.floor(Ht.width*Rt),ze=Math.floor(Ht.height*Rt),z.isDataArrayTexture?je=Ht.depth:z.isData3DTexture?je=Math.floor(Ht.depth*Rt):je=1,at=0,vt=0,wt=0}Q!==null?(Qe=Q.x,At=Q.y,on=Q.z):(Qe=0,At=0,on=0);let Vt=Ee.convert(Y.format),Pn=Ee.convert(Y.type),et;Y.isData3DTexture?(Ie.setTexture3D(Y,0),et=Z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ie.setTexture2DArray(Y,0),et=Z.TEXTURE_2D_ARRAY):(Ie.setTexture2D(Y,0),et=Z.TEXTURE_2D),se.activeTexture(Z.TEXTURE0),se.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,Y.flipY),se.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),se.pixelStorei(Z.UNPACK_ALIGNMENT,Y.unpackAlignment);let kn=se.getParameter(Z.UNPACK_ROW_LENGTH),Ut=se.getParameter(Z.UNPACK_IMAGE_HEIGHT),za=se.getParameter(Z.UNPACK_SKIP_PIXELS),Ln=se.getParameter(Z.UNPACK_SKIP_ROWS),qs=se.getParameter(Z.UNPACK_SKIP_IMAGES);se.pixelStorei(Z.UNPACK_ROW_LENGTH,Ht.width),se.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ht.height),se.pixelStorei(Z.UNPACK_SKIP_PIXELS,at),se.pixelStorei(Z.UNPACK_SKIP_ROWS,vt),se.pixelStorei(Z.UNPACK_SKIP_IMAGES,wt);let va=z.isDataArrayTexture||z.isData3DTexture,Oa=Y.isDataArrayTexture||Y.isData3DTexture;if(z.isDepthTexture){let Rt=ke.get(z),Mn=ke.get(Y),hi=ke.get(Rt.__renderTarget),$t=ke.get(Mn.__renderTarget);se.bindFramebuffer(Z.READ_FRAMEBUFFER,hi.__webglFramebuffer),se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let gn=0;gn<je;gn++)va&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ke.get(z).__webglTexture,ee,wt+gn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ke.get(Y).__webglTexture,Oe,on+gn)),Z.blitFramebuffer(at,vt,at+Ke,vt+ze,Qe,At,Qe+Ke,At+ze,Z.DEPTH_BUFFER_BIT,Z.NEAREST);se.bindFramebuffer(Z.READ_FRAMEBUFFER,null),se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ee!==0||z.isRenderTargetTexture||ke.has(z)){let Rt=ke.get(z),Mn=ke.get(Y);se.bindFramebuffer(Z.READ_FRAMEBUFFER,P),se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,R);for(let hi=0;hi<je;hi++)va?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Rt.__webglTexture,ee,wt+hi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Rt.__webglTexture,ee),Oa?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Mn.__webglTexture,Oe,on+hi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Mn.__webglTexture,Oe),ee!==0?Z.blitFramebuffer(at,vt,at+Ke,vt+ze,Qe,At,Qe+Ke,At+ze,Z.COLOR_BUFFER_BIT,Z.NEAREST):Oa?Z.copyTexSubImage3D(et,Oe,Qe,At,on+hi,at,vt,Ke,ze):Z.copyTexSubImage2D(et,Oe,Qe,At,at,vt,Ke,ze);se.bindFramebuffer(Z.READ_FRAMEBUFFER,null),se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Oa?z.isDataTexture||z.isData3DTexture?Z.texSubImage3D(et,Oe,Qe,At,on,Ke,ze,je,Vt,Pn,Ht.data):Y.isCompressedArrayTexture?Z.compressedTexSubImage3D(et,Oe,Qe,At,on,Ke,ze,je,Vt,Ht.data):Z.texSubImage3D(et,Oe,Qe,At,on,Ke,ze,je,Vt,Pn,Ht):z.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Oe,Qe,At,Ke,ze,Vt,Pn,Ht.data):z.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Oe,Qe,At,Ht.width,Ht.height,Vt,Ht.data):Z.texSubImage2D(Z.TEXTURE_2D,Oe,Qe,At,Ke,ze,Vt,Pn,Ht);se.pixelStorei(Z.UNPACK_ROW_LENGTH,kn),se.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ut),se.pixelStorei(Z.UNPACK_SKIP_PIXELS,za),se.pixelStorei(Z.UNPACK_SKIP_ROWS,Ln),se.pixelStorei(Z.UNPACK_SKIP_IMAGES,qs),Oe===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&Z.generateMipmap(et),se.unbindTexture()},this.initRenderTarget=function(z){ke.get(z).__webglFramebuffer===void 0&&Ie.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Ie.setTextureCube(z,0):z.isData3DTexture?Ie.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Ie.setTexture2DArray(z,0):Ie.setTexture2D(z,0),se.unbindTexture()},this.resetState=function(){D=0,F=0,G=null,se.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var Yd=(n,e,t)=>new W(n,e,t),Bn={humedad:{value:0},viento:{value:1},tiempo:{value:0},avance:{value:0},noche:{value:0},copa:{value:null},copaP:{value:new ht(0,0,0,3)}},Bc=St;if(!Bc.shadowmap_pars_fragment.includes("canopia")){Bc.shadowmap_pars_fragment+=`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 uniform sampler2D copa;uniform vec4 copaP;
 float canopia(vec3 c){if(copaP.z<.01)return 1.;vec2 u=c.xy*copaP.w+copaP.xy;float a=texture2D(copa,u,1.6).r,b=texture2D(copa,u*.5+.31,2.4).r;
  return mix(1.,mix(.07,1.22,smoothstep(.30,.72,a*.55+b*.52)),copaP.z);}
 float orillaS(vec3 c){vec2 q=abs(c.xy-.5);return smoothstep(.44,.497,max(q.x,q.y));}
#endif
`;let n="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",e=Bc.lights_fragment_begin,t=e;e=e.replace(n,`#if UNROLLED_LOOP_INDEX == 0
  if(directLight.visible&&receiveShadow){float sC=1.;vec3 cS=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;
   #if NUM_DIR_LIGHT_SHADOWS > 1
    float oS=orillaS(cS),lS=max(oS,smoothstep(26.,48.,length(geometryPosition)));if(oS<1.)sC=getShadow( directionalShadowMap[ 0 ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ 0 ] );
    // Los \xE1rboles que se dibujan como retrato no entran en la sombra cercana: a esa distancia se suma la del terreno.
    if(lS>0.){float fS=getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ] );sC=mix(min(sC,mix(1.,fS,lS)),fS,oS);}
   #else
    sC=getShadow( directionalShadowMap[ 0 ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ 0 ] );
   #endif
   directLight.color*=sC*canopia(vDirectionalShadowCoord[0].xyz);}
  #endif`),e===t&&console.warn("sin sombra de copas");let i=e.indexOf("#if ( NUM_DIR_LIGHTS > 0 )"),a=e.indexOf("#pragma unroll_loop_end",i),r=e.slice(i,a);r=r.replace("directionalLight = directionalLights[ i ];",`
#if UNROLLED_LOOP_INDEX == 0
 directionalLight = directionalLights[ i ];`).replace("RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
`).replace(`#if UNROLLED_LOOP_INDEX == 0
  if(`,`{
  if(`).replace(`canopia(vDirectionalShadowCoord[0].xyz);}
  #endif`,`canopia(vDirectionalShadowCoord[0].xyz);}
  }`),Bc.lights_fragment_begin=e.slice(0,i)+r+e.slice(a)}var Bi=n=>{n.uniforms.copa=Bn.copa,n.uniforms.copaP=Bn.copaP};ri.prototype.onBeforeCompile=Bi;function db(n){return()=>(n=Math.imul(n^n>>>15,2246822519)+2654435769|0,((n^n>>>13)>>>0)/4294967296)}function pb(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=db(91);t.fillStyle="#fff",t.fillRect(0,0,512,512);for(let r=0;r<54;r++){let o=i()*512,s=i()*512,l=i()*6.3,c=60+i()*90;for(let u=0;u<30;u++){let f=u/30,h=c*.42*Math.sin(Math.PI*(.12+.86*f));for(let d of[-1,1])for(let p of[-512,0,512])for(let v of[-512,0,512]){let g=o+p+Math.cos(l)*c*f,m=s+v+Math.sin(l)*c*f;g<-90||g>602||m<-90||m>602||(t.save(),t.translate(g,m),t.rotate(l+d*1.1),t.fillStyle="rgba(0,0,0,.8)",t.beginPath(),t.ellipse(h/2,0,h/2,2.6,0,0,6.3),t.fill(),t.restore())}}}let a=new xi(e);return a.wrapS=a.wrapT=Un,a.generateMipmaps=!0,a.minFilter=Yt,a}Bn.copa.value=pb();var Zd=`
uniform vec3 sol,luna;uniform float t,noche,lluvia,era,corre;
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
 if(d.y>.0&&n>.01){vec2 q=vec2(atan(d.x,d.z)*2.4,d.y*3.2)*30.;vec2 i=floor(q);float b=hs(i),r=length(fract(q)-.5-.3*(vec2(hs(i+3.1),hs(i+7.7))-.5));
  float via=smoothstep(.55,.9,fb3(vec2(d.x*2.+d.y*3.,d.z*2.)*1.5))*.06;
  c+=n*(1.-lluvia)*(vec3(.8,.9,1.)*smoothstep(.93,1.,b)*exp(-r*r*70.)*(1.6+sin(t*2.+b*90.))*smoothstep(0.,.2,d.y)+vec3(.35,.42,.7)*via);
  float m=dot(d,luna);if(m>.9985){vec3 u=normalize(cross(luna,vec3(0,1,0))),w=cross(u,luna);vec2 k=vec2(dot(d,u),dot(d,w))/.0475;float rr=dot(k,k);if(rr<1.){float cr=fb(k*2.3+4.);c=vec3(1.,.97,.88)*(.55+.9*smoothstep(.30,.62,cr))*(1.-.35*rr)*2.2*n*(1.-lluvia*.9);}}
  c+=n*(1.-lluvia*.8)*vec3(.35,.48,.75)*(.22*pow(max(m,0.),30.)+.5*pow(max(m,0.),400.));}
 if(d.y>.015){vec2 p=d.xz/(d.y+.16)*1.25+vec2(t*.010+corre*.003,t*.003);float w=fb3(p*.7+3.);float q=fb(p+w*.9),cob=mix(.52,.22,lluvia);
  float den=smoothstep(cob,cob+.30,q);if(den>.002){vec3 lz=mix(sol,luna,n);float q2=fb(p+w*.9+lz.xz*.22);float ab=clamp(.55+(q-q2)*2.8,0.,1.);
   vec3 cl=mix(vec3(.50,.57,.66),vec3(1.25,1.14,.98),ab);cl=mix(cl,mix(vec3(.17,.20,.23),vec3(.44,.48,.50),ab),lluvia);float o=1.-abs(noche*2.-1.);cl=mix(cl,cl*vec3(1.1,.62,.45),o*.7);cl=mix(cl,vec3(.020,.032,.058)+ab*vec3(.055,.075,.11),n);
   cl+=(1.-lluvia)*mix(vec3(1.,.7,.4)*.8*pow(max(dot(d,sol),0.),12.),vec3(.2,.27,.4)*pow(max(dot(d,luna),0.),20.),n);
   c=mix(c,cl,den*smoothstep(.015,.16,d.y)*.94);}}
 return c;}
`;function kc(){let n={sol:{value:Yd(0,1,0)},luna:{value:Yd(0,1,0)},t:Bn.tiempo,noche:Bn.noche,lluvia:{value:0},era:{value:1},corre:{value:0},inv:{value:new st},cam:{value:new st},rel:{value:0}},e=new Xt({uniforms:n,depthWrite:!1,vertexShader:"varying vec3 d;uniform mat4 inv,cam;void main(){vec4 p=inv*vec4(position.xy,1.,1.);d=mat3(cam)*(p.xyz/p.w);gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec3 d;"+Zd+`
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
  gl_FragColor=vec4(min(c,vec3(40.)),1.);}`}),t=new ut(new En(2,2),e);t.frustumCulled=!1,t.renderOrder=900,t.onBeforeRender=(s,l,c)=>{n.inv.value.copy(c.projectionMatrixInverse),n.cam.value.copy(c.matrixWorld)};let i=new Xt({side:Kt,uniforms:{...n,suelo:{value:new Ve("#4a4330")}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 suelo;"+Zd+`void main(){vec3 r=normalize(d);vec3 c=cielo(vec3(r.x,abs(r.y),r.z));float n=smoothstep(.3,1.,noche);vec3 lz=mix(sol,luna,n);c=min(c,vec3(9.));
  vec3 g=suelo*(horizonte()*.55+vec3(.9,.75,.5)*(1.-n)*(1.-lluvia)*.35);vec3 bosque=mix(vec3(.035,.060,.030),vec3(.010,.018,.022),n)*(1.6-n);c=mix(bosque+c*.10,c,smoothstep(.10,.34,r.y+.10*ns(r.xz*9.)));gl_FragColor=vec4(mix(g,c,smoothstep(-.05,.03,r.y)),1.);}`}),a=new cn;a.add(new ut(new Wn(20,48,32),i));let r,o;return{malla:t,u:n,suelo:i.uniforms.suelo.value,entorno(s){r??=new to(s);let l=r.fromScene(a,.015,.1,60);return o?.dispose(),o=l,l.texture}}}function Jd(n,e,t,i=new Ve){let a=(s,l,c)=>s.map((u,f)=>u+(l[f]-u)*c),r=(s,l,c)=>(c=Math.min(1,Math.max(0,(c-s)/(l-s))),c*c*(3-2*c)),o=a([.6,.72,.76],[.83,.7,.55],1-r(0,1,n));return o=a(o,[.4,.47,.5],t*.85),o=a(o,[.95,.48,.26],(1-Math.abs(e*2-1))*.55*(1-t)),o=a(o,[.03,.062,.115].map(s=>s*(1-.4*t)),r(.3,1,e)),i.setRGB(...o,aa)}var{sin:E,cos:O,abs:Zt,PI:ce,min:ct,max:Pe,sqrt:Pt,exp:Qa,floor:xt,pow:ie,hypot:Gt,atan2:NS,acos:US,asin:FS,round:Ge,log:zS,ceil:er,sign:ep}=Math,ge=ce*2,rt=ce/180,nt=137.50776*rt,Me=(n,e=0,t=1)=>ct(t,Pe(e,n)),H=(n,e,t)=>n+(e-n)*t,Nt=(n,e,t)=>(t=Me((t-n)/(e-n)),t*t*(3-2*t)),Bt=n=>()=>(n=Math.imul(n^n>>>15,2246822519)+2654435769|0,((n^n>>>13)>>>0)/4294967296),j0=new Map;function bn(n){return typeof n!="string"?n:(j0.has(n)||j0.set(n,new Ve(n).toArray()),j0.get(n))}var Jt=(n,e,t)=>(n=bn(n),e=bn(e),[0,1,2].map(i=>H(n[i],e[i],t)));function We(n,e){if(!Array.isArray(n)||typeof n[0]=="number")return bn(n);let t=Me(e)*(n.length-1),i=ct(n.length-2,xt(t));return n.length===1?bn(n[0]):Jt(n[i],n[i+1],t-i)}var we=(n,e,t=1)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],Qt=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],tr=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],hn=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Si=n=>Pt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),ot=n=>{let e=Si(n)||1;return[n[0]/e,n[1]/e,n[2]/e]};function tp(n,e,t){let i=O(t),a=E(t),r=tr(e,n)*(1-i),o=hn(e,n);return[0,1,2].map(s=>n[s]*i+o[s]*a+e[s]*r)}var Ia=n=>{let e=Zt(n[1])<.9?[0,1,0]:[1,0,0];return ot(hn(n,e))},$d=new An,Kd=new An,Qd=new W(0,1,0),mb=new W;function de(n,e=[0,1,0],t=0,i=1){return $d.setFromUnitVectors(Qd,mb.set(...ot(e))),Kd.setFromAxisAngle(Qd,t),new st().compose(new W(...n),$d.multiply(Kd),typeof i=="number"?new W(i,i,i):new W(...i))}var te={tallo:0,hoja:1,paralela:2,petalo:3,piel:4,aguja:5,polen:6,seco:7,espina:8,abanico:9,mano:10,arco:11},X0=[0,0,0,1,0,-1,1,0,-1,0,1,1,-1,-1],_n=class{pos=[];nor=[];uv=[];col=[];dat=[];idx=[];ver=[];verticilo=0;m=new st;get n(){return this.pos.length/3}con(e,t){let i=this.m;return this.m=i.clone().multiply(e),t(this),this.m=i,this}brota(e,t,i,a){let r=this.n,o=this.m.elements,s=e==="flor"?100+xt(t*70):e==="fruto"?180+xt(t*70):10+Ge(Me(e)*85),l=[0,1,2].map(c=>o[c]*i[0]+o[c+4]*i[1]+o[c+8]*i[2]+o[c+12]);for(a(this),this.ejes??=[];this.ejes.length<r*3;)this.ejes.push(0);for(let c=r;c<this.n;c++)this.ver[c]=s,this.ejes.push(...l);return this}pega(e,t,i=1){let a=this.m.clone().multiply(t).elements,r=this.n,{pos:o,nor:s,uv:l,col:c,dat:u,ver:f,idx:h}=this,d=e.pos,p=e.nor;for(let v=0;v<d.length;v+=3){let g=d[v],m=d[v+1],b=d[v+2],S=p[v],y=p[v+1],M=p[v+2],w=a[0]*S+a[4]*y+a[8]*M,_=a[1]*S+a[5]*y+a[9]*M,x=a[2]*S+a[6]*y+a[10]*M,T=1/(Pt(w*w+_*_+x*x)||1);o.push(a[0]*g+a[4]*m+a[8]*b+a[12],a[1]*g+a[5]*m+a[9]*b+a[13],a[2]*g+a[6]*m+a[10]*b+a[14]),s.push(w*T,_*T,x*T)}for(let v=0;v<e.uv.length;v++)l.push(e.uv[v]);for(let v=0;v<e.dat.length;v++)u.push(e.dat[v]);for(let v=0;v<e.ver.length;v++)f.push(e.ver[v]);for(let v=0;v<e.col.length;v++)c.push(e.col[v]*i);for(let v=0;v<e.idx.length;v++)h.push(e.idx[v]+r);return this}parche(e,t,i,{col:a="#ffffff",dat:r=[0,0,.3,.5],uv:o,cierra:s=!1,voltea:l=!1}={}){let c=this.m.elements,u=this.n,f=e+1,h=new Float64Array(f*(t+1)*3),d=typeof a=="function",p=typeof r=="function",v=d?null:bn(a),g=l?-1:1;for(let b=0,S=0;b<=t;b++)for(let y=0;y<=e;y++,S+=3){let M=y/e,w=b/t,_=i(M,w),x=_[0],T=_[1],L=_[2];h[S]=c[0]*x+c[4]*T+c[8]*L+c[12],h[S+1]=c[1]*x+c[5]*T+c[9]*L+c[13],h[S+2]=c[2]*x+c[6]*T+c[10]*L+c[14];let C=d?a(M,w):v;if(this.col.push(C[0],C[1],C[2]),o){let I=o(M,w);this.uv.push(I[0],I[1])}else this.uv.push(M,w);let A=p?r(M,w):r;this.dat.push(A[0],A[1],A[2],A[3]),this.ver.push(this.verticilo)}let m=b=>s?(b%e+e)%e:b<0?0:b>e?e:b;for(let b=0,S=0;b<=t;b++)for(let y=0;y<=e;y++,S+=3){let M=0,w=0,_=0,x=0;for(let T=0;T<14;T+=2){let L=Me(b+X0[T+1],0,t),C=s?y+X0[T]:Me(y+X0[T],0,e),A=m(C),I=(L*f+m(C+1))*3,P=(L*f+m(C-1))*3,R=(ct(t,L+1)*f+A)*3,D=(Pe(0,L-1)*f+A)*3,F=h[I]-h[P],G=h[I+1]-h[P+1],k=h[I+2]-h[P+2],U=h[R]-h[D],V=h[R+1]-h[D+1],X=h[R+2]-h[D+2];if(M=G*X-k*V,w=k*U-F*X,_=F*V-G*U,x=Pt(M*M+w*w+_*_),x>1e-14)break}x=g/(x||1),this.pos.push(h[S],h[S+1],h[S+2]),this.nor.push(M*x,w*x,_*x)}for(let b=0;b<t;b++)for(let S=0;S<e;S++){let y=u+b*f+S,M=y+f;l?this.idx.push(y,M,y+1,y+1,M,M+1):this.idx.push(y,y+1,M,y+1,M+1,M)}return this}tubo(e,t,i={}){let a=e.length-1,r=[],o=Ia(ot(Qt(e[1],e[0])));for(let l=0;l<=a;l++){let c=ot(Qt(e[ct(a,l+1)],e[Pe(0,l-1)]));o=ot(Qt(o,c.map(u=>u*tr(o,c)))),r.push([o,hn(c,o)])}let s=e.reduce((l,c,u)=>u?l+Si(Qt(c,e[u-1])):0,0);return this.parche(t,a,(l,c)=>{let u=Ge(c*a),f=e[u],[h,d]=r[u],p=O(l*ge)*f[3],v=E(l*ge)*f[3];return[f[0]+h[0]*p+d[0]*v,f[1]+h[1]*p+d[1]*v,f[2]+h[2]*p+d[2]*v]},{cierra:!0,uv:(l,c)=>[l,c*s],voltea:!0,...i})}torno(e,t,i,a={}){return this.parche(e,t,(r,o)=>{let[s,l]=i(o,r*ge);return[O(r*ge)*s,l,-E(r*ge)*s]},{cierra:!0,...a})}esfera(e,t=10,i={},a=1){return this.torno(t,Pe(4,Ge(t*.6)),r=>[E(r*ce)*e,-O(r*ce)*e*a],i)}geometria({verticilos:e=!1,ejes:t=!1}={}){let i=new It;i.setAttribute("position",new Ot(this.pos,3));let a=(o,s,l)=>{let c=new o(s.length/3*4);for(let u=0,f=0;u<s.length;u+=3,f+=4)for(let h=0;h<3;h++)c[f+h]=l(s[u+h]);return new Je(c,4,!0)};i.setAttribute("normal",a(Int8Array,this.nor,o=>Ge(o*127))),i.setAttribute("uv",new Ot(this.uv,2)),i.setAttribute("color",a(Uint8Array,this.col,o=>Ge(255*Pt(Me(o)))));let r=new Uint8Array(this.dat.length);for(let o=0;o<r.length;o++)r[o]=o%4?Ge(255*Me(this.dat[o])):this.dat[o];if(i.setAttribute("dato",new Je(r,4,!1)),e&&i.setAttribute("verticilo",new Je(Uint8Array.from(this.ver),1,!1)),t){let o=new Float32Array(this.pos.length);o.set(this.ejes||[]),i.setAttribute("eje",new Je(o,3))}return i.setIndex(this.n>65535?new Je(Uint32Array.from(this.idx),1):new Je(Uint16Array.from(this.idx),1)),i}};var ei=`
float hz(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 hz2(vec2 p){float n=hz(p);return vec2(n,hz(p+n+17.3));}
float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1,0)),f.x),mix(hz(i+vec2(0,1)),hz(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ru(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
`,Ss=`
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
`,gb=`in vec3 position;in vec3 normal;in vec2 uv;in vec4 color;in vec4 dato;uniform mat4 projectionMatrix,modelViewMatrix;
out vec3 vP,vN,vC;out vec2 vQ;flat out vec4 vD;
void main(){vP=position;vN=normal;vC=color.rgb*color.rgb;vQ=uv;vD=vec4(dato.x,dato.yzw/255.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,ip=`precision highp float;in vec3 vP,vN,vC;in vec2 vQ;flat in vec4 vD;uniform vec2 hondo;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
${ei}${Ss}
void main(){vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.),c=vC;vec2 r=vec2(0.);float tr,br,so;tejido(vQ,vD,c,r,tr,br,so);
 n=relieve(vP,n,vQ,r);if(n.z<0.)n.z=-n.z;n=normalize(n);
 // Lo que queda detr\xE1s recibe menos cielo: ese oscurecimiento da volumen a una carta plana.
 float z=smoothstep(hondo.x,hondo.y,vP.z);c*=mix(.42,1.,z)*so;
 o0=vec4(sqrt(clamp(c,0.,1.)),1.);o1=vec4(n.xy*.5+.5,tr,br);}`,Mi=new Gn(-.5,.5,1,0,.01,8);Mi.position.z=4;var nr=null;function Gc(n,e){return(nr?.width!==n||nr.height!==e)&&(nr?.dispose(),nr=new jt(n,e,{count:2,samples:4,depthBuffer:!0,generateMipmaps:!1,minFilter:en,magFilter:en})),nr}function ap(){nr?.dispose(),nr=null}var Vc;function Hc(n,e,t){Vc??=ys("precision highp float;in vec2 v;uniform sampler2D a,b;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){ivec2 p=ivec2(gl_FragCoord.xy);o0=texelFetch(a,p,0);o1=texelFetch(b,p,0);}",{a:{value:null},b:{value:null}},Y0,{depthTest:!1,depthWrite:!1}),Vc.uniforms.a.value=e.textures[0],Vc.uniforms.b.value=e.textures[1],ws.material=Vc,n.setRenderTarget(t),n.render(Wc,Mi),n.setRenderTarget(null)}function Ms(n,e,{repite:t=!1,aniso:i=4}={}){let a=new jt(n,e,{count:2,samples:0,depthBuffer:!1,generateMipmaps:!0,minFilter:Yt,magFilter:qt});for(let r of a.textures)r.anisotropy=i,t&&(r.wrapS=r.wrapT=Un);return a}var np=new Map;function ys(n,e={},t=gb){let i=n.length+t+n,a=np.get(i);if(!a)np.set(i,a=new Ui({glslVersion:ca,vertexShader:t,fragmentShader:n,uniforms:e,side:tn,blending:Kn}));else for(let r in e)a.uniforms[r].value=e[r].value;return a}function rp(n,e,{columnas:t=2,ancho:i=512,alto:a=512,margen:r=.02}={}){let o=Math.ceil(e.length/t),s=Ms(t*i,o*a),l=Gc(t*i,o*a),c=ys(ip,{hondo:{value:new Ze(-.12,.1)}}),u=new cn;n.setRenderTarget(l),n.setClearColor(0,0),n.clear();let f=n.autoClear,h=n.getScissorTest();return n.autoClear=!1,e.forEach((d,p)=>{if(!d)return;let v=new _n;if(d(v),!v.idx.length)return;let g=v.geometria(),m=1e9,b=-1e9;for(let w=2;w<v.pos.length;w+=3)m=Math.min(m,v.pos[w]),b=Math.max(b,v.pos[w]);c.uniforms.hondo.value.set(m-(b-m)*.15,b);let S=new ut(g,c);S.frustumCulled=!1,u.add(S);let y=p%t*i,M=Math.floor(p/t)*a;Mi.left=-.5-r,Mi.right=.5+r,Mi.bottom=-r,Mi.top=1+r,Mi.updateProjectionMatrix(),l.viewport.set(y,M,i,a),l.scissor.set(y+1,M+1,i-2,a-2),l.scissorTest=!0,n.setRenderTarget(l),n.render(u,Mi),u.remove(S),g.dispose()}),l.scissorTest=!1,l.viewport.set(0,0,l.width,l.height),n.setScissorTest(h),n.autoClear=f,Hc(n,l,s),{color:s.textures[0],normal:s.textures[1],columnas:t,filas:o,libera:()=>s.dispose()}}var Y0="in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",op=`precision highp float;in vec2 v;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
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
 vec3 n=normalize(vec3(-hx,-hy,px*22.));o0=vec4(sqrt(clamp(c,0.,1.)),mix(.45,1.,s));o1=vec4(n.xy*.5+.5,h,.5+.4*k);}`,vb=`in vec3 position;in vec3 normal;in vec2 uv;in vec4 color;in vec4 dato;uniform vec2 mueve;
out vec3 vP,vN,vC;out vec2 vQ;flat out vec4 vD;
void main(){vP=position;vN=normal;vC=color.rgb*color.rgb;vQ=uv;vD=vec4(dato.x,dato.yzw/255.);vec2 p=(position.xy+mueve)*2.-1.;gl_Position=vec4(p,.5-position.z*4.,1.);}`;function sp(n,{base:e,dibuja:t,px:i=1024,hondo:a=[-.004,.03]}){let r=Ms(i,i,{repite:!0,aniso:8}),o=Gc(i,i),s=e.col.map(u=>new W(...bn(u))),l=ys(op,{c1:{value:s[0]},c2:{value:s[1]},c3:{value:s[2]||s[1]},f1:{value:e.celdas??6},f2:{value:e.razon??1},px:{value:1/i},tipo:{value:lp[e.tipo??"tierra"]},musgo:{value:new W(...bn(e.musgo||"#5b6b32"))},cuanto:{value:e.cubre??0}},Y0,{depthTest:!1,depthWrite:!1}),c=n.autoClear;if(n.setRenderTarget(o),n.setClearColor(0,0),n.clear(),n.autoClear=!1,ws.material=l,n.render(Wc,Mi),t){let u=new _n;t(u);let f=u.geometria(),h=ys(ip,{hondo:{value:new Ze(...a)},mueve:{value:new Ze}},vb),d=new ut(f,h),p=new cn;d.frustumCulled=!1,p.add(d);for(let v of[0,1,-1])for(let g of[0,1,-1])h.uniforms.mueve.value.set(v,g),n.render(p,Mi);f.dispose()}return n.autoClear=c,Hc(n,o,r),{color:r.textures[0],normal:r.textures[1],libera:()=>r.dispose()}}var lp={fisurada:0,placas:1,lisa:2,lenticelas:3,fibrosa:4,anillos:5,bases:6,tierra:7},ws=new ut(new En(2,2));ws.frustumCulled=!1;var Wc=new cn;Wc.add(ws);function cp(n,e,t=512){let i=Ms(t,t,{repite:!0,aniso:8}),a=(e.col||["#3d3227","#7d6a55","#8f8370"]).map(o=>new W(...bn(o))),r=ys(op,{c1:{value:a[0]},c2:{value:a[1]},c3:{value:a[2]||a[1]},f1:{value:e.celdas??6},f2:{value:e.razon??.6},px:{value:1/t},tipo:{value:lp[e.tipo]??0},musgo:{value:new W(...bn(e.musgo||"#5b6b32"))},cuanto:{value:e.cubre??0}},Y0,{depthTest:!1,depthWrite:!1});return ws.material=r,n.setRenderTarget(i),n.render(Wc,Mi),n.setRenderTarget(null),{color:i.textures[0],normal:i.textures[1],libera:()=>i.dispose()}}var mn={tiempo:{value:0},viento:{value:1},ojo:{value:new W},cieloA:{value:new Ve(1,1,1)},sueloA:{value:new Ve(.4,.4,.3)},muestras:{value:1},lupa:{value:1}},fp=()=>{},dp=n=>fp=n,xb=`
float trama(vec2 p){p=floor(p);return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,Z0=`uniform vec4 tramo;uniform vec3 ojo;uniform float lupa;attribute vec4 ind;varying vec3 vTramo;varying vec4 vInd;varying float vPegada;
// Lo que queda pegado a la c\xE1mara se desvanece: nada tapa la vista de golpe.
void midePegada(vec3 p,float a,float b){vPegada=smoothstep(a,b,distance(p,ojo));}
float azV(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void mideTramo(vec3 o,float esc){float d=distance(o,ojo)*lupa/max(esc,.001);// Primero entra el nivel nuevo completo y despu\xE9s sale el viejo: nunca quedan huecos.
 vTramo.x=tramo.y>0.?smoothstep(tramo.x,mix(tramo.x,tramo.y,.5),d):1.;vTramo.y=1.-smoothstep(mix(tramo.z,tramo.w,.5),tramo.w,d);vTramo.z=ind.w;vInd=ind;}
`,io=`
varying vec3 vTramo;varying vec4 vInd;varying float vPegada;${xb}
// Lo que se desvanece pierde muestras de cada pixel, no pixeles completos: con cuatro muestras se funde sin punteado.
uniform float muestras;float velo=1.;
void cortaTramo(){float f=vTramo.x*vTramo.y*vTramo.z*vPegada;if(f<.999)velo=floor(f*muestras+trama(gl_FragCoord.xy))/muestras;if(velo<=0.)discard;}
void cortaTramoS(){float t=trama(gl_FragCoord.xy);if(t>=vTramo.y||t<1.-vTramo.x)discard;}
`,J0=`uniform float tiempo,viento;uniform vec2 porte;
vec3 mece(vec3 p,vec3 o,float hoja,float az){float h=clamp(p.y/porte.x,0.,1.2),f=dot(o.xz,vec2(.045,.062)),r=.55+.45*sin(tiempo*.31+f*1.7);
 float a=viento*r*porte.y*porte.x*h*h;
 vec3 d=vec3(sin(tiempo*.9+f*9.)+.4*sin(tiempo*2.3+f*21.),0.,.7*sin(tiempo*.7+f*13.+1.))*a;
 d+=hoja*viento*vec3(sin(tiempo*2.6+az*40.+p.x),.7*sin(tiempo*3.1+az*61.+p.z),sin(tiempo*2.2+az*23.+p.y))*(.35+.65*r);return d;}
`,$0=n=>n,bb=["tiempo","viento","ojo","cieloA","sueloA","muestras","lupa"],ir=`uniform vec3 cieloA,sueloA;
vec3 ambiente(vec3 n){float y=dot(n,viewMatrix[1].xyz)*.5+.5;return mix(sueloA,cieloA,y*y*(3.-2.*y));}
`;function si(n,e,t,i,a){return n.onBeforeCompile=r=>{fp(r);for(let o of bb)r.uniforms[o]=mn[o];Object.assign(r.uniforms,t);for(let[o,s]of i)r.vertexShader.includes(o)||console.warn("sin ancla (v\xE9rtice)",e,o),r.vertexShader=r.vertexShader.replace(o,()=>s);for(let[o,s]of a)r.fragmentShader.includes(o)||console.warn("sin ancla (fragmento)",e,o),r.fragmentShader=r.fragmentShader.replace(o,()=>s)},n.customProgramCacheKey=()=>e,n.uniforms=t,n}var up=`attribute vec4 fuera;attribute vec4 vida;uniform float tam,crece;uniform vec2 rejilla,pega;uniform vec4 temporada;uniform vec4 cuales;varying vec2 vHoja;varying vec4 vDato;varying vec3 vLado;
${Z0}${J0}
vec3 hojaPunto(vec4 q,out float cual,out float talla){
 // El azar q.w es el mismo en toda la carta: si cada esquina decidiera por su lado, una flor a medio abrir se estirar\xEDa sin fin.
 float cr=crece*ind.y,nace=smoothstep(vida.x*.92-.02,vida.x*.92+.13,cr*1.07);
 cual=floor(vida.y*255.+.5);float r=fract(q.w*11.01);talla=nace;
 if(vida.w>.5){if(r>=temporada.y)talla=0.;return talla<.002?vec3(1e5):position+fuera.xyz*tam*talla;}
 bool fl=cuales.y>=0.&&r<temporada.y;
 if(fl)cual=cuales.y;else if(cuales.w>=0.&&fract(r*9.7+.3)<temporada.w)cual=cuales.w;
 else if(fract(r*5.3+.17)>temporada.x){if(cuales.z>=0.)cual=cuales.z;else talla=0.;}
 // Lo que no ha nacido o ya cay\xF3 se saca de la vista: plegado en su rama dejaba motitas.
 return talla<.002?vec3(1e5):position+fuera.xyz*tam*talla;}
`,hp=`
#ifdef USE_INSTANCING
 mat4 mIns=modelMatrix*instanceMatrix;vec3 oIns=mIns[3].xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 mat4 mIns=modelMatrix;vec3 oIns=mIns[3].xyz;float eIns=1.;
#endif
 float cualH,tallaH;vec4 qH=uv4;vec3 transformed=hojaPunto(qH,cualH,tallaH);transformed+=mece(transformed,oIns,.016*tam,vida.z);
 mideTramo(oIns,eIns);midePegada((mIns*vec4(position,1.)).xyz,pega.x*eIns,pega.y*eIns+.1);
 vec2 cH=vec2(mod(cualH,rejilla.x),floor(cualH/rejilla.x));vHoja=(cH+(qH.xy+.02)/1.04)/rejilla;vDato=vec4(qH.z,qH.w,vida.z,max(vida.w,cualH==cuales.y?.8:0.));
`,pp=`
 vec3 aP=dFdx(-vViewPosition),bP=dFdy(-vViewPosition);vec2 sU=dFdx(vHoja),tU=dFdy(vHoja);vec3 uP=cross(bP,normal),wP=cross(normal,aP);vec3 tT=uP*sU.x+wP*tU.x,bT=uP*sU.y+wP*tU.y;float mT=max(dot(tT,tT),dot(bT,bT));
 if(mT>1e-20){mT=inversesqrt(mT);normal=normalize(normal+(tT*nCarta.x+bT*nCarta.y)*mT*relieveC);}
`,_b=`
 {vec3 L=directLight.direction,lc=directLight.color*RECIPROCAL_PI;float nl=dot(normal,L),at=clamp(-nl*.75+.35,0.,1.),vl=pow(clamp(dot(-geometryViewDir,L),0.,1.),3.);
 vec3 cT=diffuseColor.rgb*mix(vec3(1.),mix(pasa,vec3(1.16,1.,1.08),esFlor),trH);reflectedLight.directDiffuse+=lc*cT*trH*(at*.42+vl*.60)*PI*.45;
 vec3 H=normalize(L+geometryViewDir);reflectedLight.directDiffuse+=directLight.color*pow(max(dot(normal,H),0.),mix(9.,46.,brH))*brH*.030*step(0.,nl);}
`;function mp({cartas:n,tam:e,porte:t,columnas:i=2,filas:a=1,tramo:r=[0,0,1e9,1e9],cuales:o=[0,-1,-1,-1],plana:s=!1,relieve:l=.7,pasa:c=[1.25,1.35,.42],temporada:u,tinte:f,crece:h,clave:d=""}){let p=$0({atlas:{value:n.color},atlasN:{value:n.normal},tam:{value:e},pega:{value:d==="m"?new Ze(e*.1,e*.3):new Ze(e*.35,e*1.5+.2)},porte:{value:new Ze(...t)},rejilla:{value:new Ze(i,a)},tramo:{value:new ht(...r)},cuales:{value:new ht(...o)},temporada:u||{value:new ht(1,0,0,0)},tinteA:{value:new W(1,1,1)},tinteB:{value:new W(1,1,1)},crece:h||{value:1},pasa:{value:new W(...c)},relieveC:{value:l},...f||{}}),v=new bi({side:tn,alphaToCoverage:!0}),g=`${ir}uniform sampler2D atlas,atlasN;uniform vec4 temporada;uniform vec3 tinteA,tinteB,pasa;uniform float relieveC;varying vec2 vHoja;varying vec4 vDato;
${io}
// El promedio de los mapas peque\xF1os adelgaza las hojas; se compensa seg\xFAn qu\xE9 tan lejos se ve.
float cubre(vec2 q){vec2 t=vec2(textureSize(atlas,0)),a=dFdx(q)*t,b=dFdy(q)*t;return 1.+max(0.,.5*log2(max(dot(a,a),dot(b,b))))*${s?".34":".12"};}
`;si(v,"follaje"+(s?1:0)+d,p,[["#include <common>",`#include <common>
#define uv4 uvH
attribute vec4 uvH;
`+up],["#include <begin_vertex>",hp]],[["#include <common>",`#include <common>
`+g],["#include <map_fragment>",`cortaTramo();vec4 cA=texture2D(atlas,vHoja,-.9);float aA=cA.a*cubre(vHoja);aA=(aA-.5)/max(fwidth(aA),.0001)+.5;if(aA<.02)discard;${s?"":"vec3 gC=cross(dFdx(vViewPosition),dFdy(vViewPosition));if(vDato.w<.9)aA=min(aA,1.)*smoothstep(.09,.27,abs(dot(normalize(gC),normalize(vViewPosition))));if(aA<.04)discard;"}diffuseColor.a=clamp(aA,0.,1.)*velo;
 // La muestra n\xEDtida se compara con el promedio de su rama: as\xED cada hoja se separa de la de atr\xE1s.
 vec3 alb=cA.rgb/max(cA.a,.02);alb*=alb;vec4 cM=texture2D(atlas,vHoja,3.);vec3 mM=cM.rgb/max(cM.a,.02);alb=max(alb*.4,mix(mM*mM,alb,1.65));float esFlor=step(.5,vDato.w),lumH=dot(alb,vec3(.3,.6,.1));
 vec3 oto=mix(tinteA,tinteB,fract(vDato.y*3.1+vInd.x*2.3))*(.45+lumH*4.2);alb=mix(alb,oto,clamp(temporada.z*1.5-fract(vDato.y*5.7+vInd.x)*.5,0.,1.)*(1.-esFlor));
 alb*=mix(.93,1.07,fract(vDato.y*8.3))*mix(vec3(.93,.98,.90),vec3(1.09,1.03,1.02),vInd.x);// El verde real es m\xE1s apagado de lo que uno recuerda.
 float grH=dot(alb,vec3(.3,.6,.1));alb=mix(mix(vec3(grH),alb,.80)*vec3(1.05,.95,.92),alb,esFlor);diffuseColor.rgb=alb;`],["#include <normal_fragment_begin>",s?"float faceDirection=gl_FrontFacing?1.:-1.;vec3 normal=normalize(vNormal)*faceDirection;":"float faceDirection=1.;vec3 normal=normalize(vNormal);"],["#include <normal_fragment_maps>","vec4 nA=texture2D(atlasN,vHoja,-.9);nA/=max(cA.a,.02);vec2 nCarta=nA.xy*2.-1.;float trH=nA.z,brH=nA.w;"+pp],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
`+_b+"float luzH=vDato.x*vDato.x;reflectedLight.directDiffuse*=mix(.45,1.,luzH);irradiance+=ambiente(normal)*mix(.40,1.,luzH)+(diffuseColor.rgb*3.+vec3(.02,.05,.0))*directionalLights[0].color*.085*(1.3-luzH);"]]);let m=new wa({side:tn,depthPacking:ms});return si(m,"follajeS"+d,p,[["#include <common>",`#include <common>
#define uv4 uvH
attribute vec4 uvH;
`+up],["#include <begin_vertex>",hp]],[["#include <common>",`#include <common>
uniform sampler2D atlas;varying vec2 vHoja;`+io],["#include <map_fragment>","cortaTramoS();if(texture2D(atlas,vHoja,-.5).a<.42)discard;"]]),{m:v,d:m,uniforms:p}}function gp({corteza:n,porte:e,tramo:t=[0,0,1e9,1e9],crece:i,conEje:a=!1,liquen:r=0,clave:o=""}){let s=$0({pielC:{value:n.color},pielN:{value:n.normal},porte:{value:new Ze(...e)},tramo:{value:new ht(...t)},crece:i||{value:1},liquen:{value:r}}),l=`attribute vec4 vida;${a?"attribute vec3 eje;":""}uniform float crece;varying vec2 vPiel;varying vec4 vMad;varying vec3 vMundo;
${Z0}${J0}`,c=`
#ifdef USE_INSTANCING
 vec3 oIns=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 vec3 oIns=modelMatrix[3].xyz;float eIns=1.;
#endif
 vec3 transformed=position;
 ${a?"float cr=crece*ind.y,nace=smoothstep(vida.x-.02,vida.x+.30,cr*1.32)*(.3+.7*cr);transformed=mix(eje,position,nace);":""}
 transformed+=mece(transformed,oIns,0.,0.);mideTramo(oIns,eIns);midePegada(oIns,-1.,0.);vTramo.z=max(ind.w,1.-smoothstep(.2,1.7,(position.y+length(position.xz)*.7)*eIns));// Del \xE1rbol que se aparta queda el pie del tronco, para saber que ah\xED est\xE1.
 vPiel=uv;vMad=vida;${a?"vMad.y=nace;":""}vMundo=(modelMatrix*vec4(transformed,1.)).xyz;
`,u=si(new bi({side:jn,alphaToCoverage:!0}),"madera"+(a?1:0)+o,s,[["#include <common>",`#include <common>
`+l],["#include <begin_vertex>",c]],[["#include <common>",`#include <common>
`+ir+"uniform sampler2D pielC,pielN;uniform float liquen;varying vec2 vPiel;varying vec4 vMad;varying vec3 vMundo;"+io+ei],["#include <map_fragment>",`${a?"if(vMad.y<.004)discard;":""}cortaTramo();vec4 cA=texture2D(pielC,vPiel);vec3 alb=cA.rgb*cA.rgb;float aoM=cA.a;alb*=mix(.82,1.12,vInd.x);
 float lq=smoothstep(.55,.75,ru(vMundo.xz*1.7+vMundo.y*vec2(1.3,.9)))*liquen;alb=mix(alb,vec3(.115,.150,.060)*(.6+cA.a),lq*.7);diffuseColor=vec4(alb,velo);`],["#include <normal_fragment_maps>","vec4 nA=texture2D(pielN,vPiel);vec2 nCarta=nA.xy*2.-1.;float relieveC=.95;vec2 vHoja=vPiel;"+pp],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
float oc=aoM*mix(.45,1.,vMad.w);irradiance+=ambiente(normal);irradiance*=oc;reflectedLight.directDiffuse*=mix(.6,1.,aoM);`]]),f=si(new wa({depthPacking:ms}),"maderaS"+(a?1:0)+o,s,[["#include <common>",`#include <common>
`+l],["#include <begin_vertex>",c]],[["#include <common>",`#include <common>
`+(a?"varying vec4 vMad;":"")+io],["#include <map_fragment>",(a?"if(vMad.y<.004)discard;":"")+"cortaTramoS();"]]);return{m:u,d:f,uniforms:s}}var yb=`attribute vec4 dato;attribute float verticilo;uniform float crece;uniform vec4 temporada;
float epoca(float cr){if(verticilo>179.5)return smoothstep(0.,.12,temporada.w-(verticilo-180.)/70.)*smoothstep(.45,.75,cr);if(verticilo>99.5)return smoothstep(0.,.12,temporada.y-(verticilo-100.)/70.)*smoothstep(.4,.7,cr);if(verticilo>9.5)return smoothstep(0.,.22,cr*1.25-(verticilo-10.)/85.);return 1.;}
`;function vp({porte:n,tramo:e=[0,0,1e9,1e9],temporada:t,crece:i,conEje:a=!1}){let r=$0({porte:{value:new Ze(...n)},tramo:{value:new ht(...e)},crece:i||{value:1},temporada:t||{value:new ht(1,0,0,0)}}),o=`${a?"attribute vec3 eje;":""}varying vec2 vQ;flat varying vec4 vDt;
${yb}${Z0}${J0}`,s=`
#ifdef USE_INSTANCING
 vec3 oIns=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float eIns=length(instanceMatrix[1].xyz);
#else
 vec3 oIns=modelMatrix[3].xyz;float eIns=1.;
#endif
 float crS=crece*ind.y,epS=epoca(crS);vec3 transformed=${a?"mix(eje,position,epS)":"position*step(.5,epS)"};transformed*=mix(.04,1.,crS);
 transformed+=mece(transformed,oIns,0.,0.);mideTramo(oIns,eIns);midePegada(oIns,-1.,0.);vQ=uv;vDt=vec4(dato.x,dato.yzw/255.);
`,l=si(new bi({side:tn,vertexColors:!0,alphaToCoverage:!0}),"solido"+(a?1:0),r,[["#include <common>",`#include <common>
`+o],["#include <begin_vertex>",s],["#include <color_vertex>",`#include <color_vertex>
vColor.rgb=color.rgb*color.rgb;`]],[["#include <common>",`#include <common>
`+ir+"varying vec2 vQ;flat varying vec4 vDt;"+io+ei+Ss],["#include <color_fragment>","cortaTramo();vec3 alb=vColor.rgb;vec2 rel=vec2(0.);float trH,brH,soH;tejido(vQ,vDt,alb,rel,trH,brH,soH);diffuseColor=vec4(alb*mix(.94,1.06,vInd.x),velo);vec3 pasa=vDt.x==3.?vec3(1.25,1.1,1.1):vec3(1.2,1.25,.55);"],["#include <normal_fragment_maps>","normal=relieve(-vViewPosition,normal,vQ,rel*faceDirection);"],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 {vec3 L=directLight.direction,H=normalize(L+geometryViewDir);float nl=dot(normal,L),at=clamp(-nl*.8+.30,0.,1.),vl=pow(clamp(dot(-geometryViewDir,L),0.,1.),4.);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*mix(vec3(1.),pasa,trH)*trH*(at*.40+vl*.5)*.30;
 reflectedLight.directDiffuse+=directLight.color*pow(max(dot(normal,H),0.),mix(12.,70.,brH))*brH*.035*step(0.,nl);}irradiance+=ambiente(normal);irradiance*=soH;`]]),c=si(new wa({side:tn,depthPacking:ms}),"solidoS"+(a?1:0),r,[["#include <common>",`#include <common>
`+o],["#include <begin_vertex>",s]],[["#include <common>",`#include <common>
`+io],["#include <map_fragment>","cortaTramoS();"]]);return{m:l,d:c,uniforms:r}}var Sb="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",ua=4;function xp(n){let e={type:zn,depthBuffer:!1},t=new jt(4,4,{type:zn,samples:4}),i=new jt(2,2,e),a=Array.from({length:5},()=>new jt(2,2,e)),r=Array.from({length:4},()=>new jt(2,2,e)),o=new cn,s=new Gn(-1,1,1,-1,0,1),l=new ut(new En(2,2));l.frustumCulled=!1,o.add(l);let c=(A,I)=>new Xt({uniforms:I,depthTest:!1,depthWrite:!1,vertexShader:Sb,fragmentShader:`varying vec2 v;
`+A}),u={value:Array.from({length:ua},()=>new ht(0,0,1,0))},f={value:Array.from({length:ua},()=>new Ve(0,0,0))},h={value:new Ze(1,1)},d={value:0},p={value:0},v=c(`uniform vec4 esf[${ua}];uniform vec3 tin[${ua}];uniform vec2 tam;uniform float noche;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=v*tam;vec3 c=mix(vec3(.0042,.0075,.0070),vec3(.0090,.0150,.0148),smoothstep(0.,1.,v.y));c*=mix(1.,.55,noche);
 for(int i=0;i<${ua};i++){vec4 e=esf[i];if(e.w<=0.)continue;vec2 q=(p-e.xy)/e.z;float d=length(q);vec3 T=tin[i];
  // Halo del mundo sobre la pared.
  c+=T*(exp(-d*d*.62)*.060+exp(-d*d*.16)*.016)*e.w*mix(1.,.85,noche);
  // La mesa: charco de luz tibia, sombra de contacto y una c\xE1ustica suave que cruza el cristal.
  vec2 b=(p-vec2(e.x,e.y-1.10*e.z))/e.z;float el=dot(b*vec2(.72,2.9),b*vec2(.72,2.9));c+=(vec3(.060,.046,.030)*mix(1.,.25,noche)+T*.018)*exp(-el*1.15)*e.w*smoothstep(.25,-.05,b.y);
  vec2 k=(b-vec2(.42,-.10))*vec2(1.5,7.5);c+=(vec3(.16,.12,.075)*mix(1.,.0,noche)+T*mix(.05,.10,noche))*exp(-dot(k,k)*1.4)*e.w*(.75+.5*ns(b*vec2(9.,30.)));
  vec2 s=(b-vec2(0.,.005))*vec2(1.22,7.6);c*=1.-.86*exp(-dot(s,s)*.95)*e.w;}
 gl_FragColor=vec4(c,0.);}`,{esf:u,tin:f,tam:h,noche:d}),g=c("uniform sampler2D a;uniform vec2 px;vec4 s(float x,float y){return min(texture2D(a,v+vec2(x,y)*px),vec4(18.));}void main(){gl_FragColor=s(0.,0.)*.25+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125+(s(-2.,0.)+s(2.,0.)+s(0.,-2.)+s(0.,2.))*.0625;}",{a:{value:null},px:{value:new Ze}}),m=c("uniform sampler2D a,b;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<8;i++){float g=float(i)*.7854;c+=texture2D(a,v+vec2(cos(g),sin(g))*px*1.4).rgb;}gl_FragColor=vec4(texture2D(b,v).rgb+(c/8.)*.85,1.);}",{a:{value:null},b:{value:null},px:{value:new Ze}}),b={value:Array.from({length:ua},()=>new W(1.012,.255,.675))},S={tex:{value:t.texture},luzB:{value:r[0].texture},suave1:{value:a[1].texture},suave0:{value:a[0].texture},fon:{value:i.texture},pie:b,esf:u,tam:h,noche:d,t:p,velo:{value:0},veloC:{value:new Ve}},y=c(`uniform sampler2D tex,luzB,suave0,suave1,fon;uniform vec4 esf[${ua}];uniform vec3 pie[${ua}];uniform vec2 tam;uniform float noche,t,velo;uniform vec3 veloC;
vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec2 p=v*tam;vec4 T=texture2D(tex,v);vec3 c=T.rgb+texture2D(fon,v).rgb*(1.-clamp(T.a,0.,1.));
 // Reflejo en la mesa pulida: la imagen de arriba, volteada, cada vez m\xE1s borrosa y tenue.
 for(int i=0;i<${ua};i++){vec4 e=esf[i];if(e.w<=0.)continue;float x=(p.x-e.x)/e.z;if(abs(x)>1.05)continue;
  // La peana es redonda: su orilla de enfrente toca la mesa m\xE1s abajo que los lados.
  float yc=e.y-e.z*(pie[i].x+pie[i].y*sqrt(max(0.,1.-x*x/(pie[i].z*pie[i].z)))),d=(yc-p.y)/e.z;if(d<0.||d>.9)continue;vec2 w=vec2(p.x,yc+d*e.z)/tam;vec4 r=mix(texture2D(suave0,w),texture2D(suave1,w),smoothstep(.0,.30,d));c+=r.rgb*min(r.a,1.)*.34*exp(-d*3.8)*e.w;}
 c+=texture2D(luzB,v).rgb*mix(.040,.085,noche);c=aces(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c,smoothstep(0.,1.,c),.14);
 c=mix(c,veloC,velo);float gr=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(t)*61.,vec2(.06711056,.00583715))));c=pow(max(c,0.),vec3(1./2.2));c+=(gr-.5)*.014;gl_FragColor=vec4(c,1.);}`,S),M=(A,I)=>{l.material=A,n.setRenderTarget(I),n.render(o,s)},w=0,_=0,x="",T=new Ze,L=A=>Math.max(2,Math.floor(A));function C(){n.getDrawingBufferSize(T),!(T.x===w&&T.y===_)&&(w=T.x,_=T.y,x="",t.setSize(w,_),i.setSize(L(w/2),L(_/2)),a.forEach((A,I)=>A.setSize(L(w/2**(I+1)),L(_/2**(I+1)))),r.forEach((A,I)=>A.setSize(L(w/2**(I+1)),L(_/2**(I+1)))))}return{u:S,pie:b.value,esf:u.value,tin:f.value,tam:h.value,rt:t,muestras(A){mn.muestras.value=Math.max(1,A),t.samples!==A&&(t.dispose(),t.samples=A,x="")},empieza(A){C();let I=[d.value,...u.value.flatMap(P=>[P.x,P.y,P.z,P.w]),...f.value.map(P=>P.r)].map(P=>P.toFixed(2)).join(" ");I!==x&&(x=I,M(v,i)),n.setRenderTarget(t),A&&n.clear()},acaba(){for(let A=0;A<5;A++){let I=A?a[A-1]:t;g.uniforms.a.value=I.texture,g.uniforms.px.value.set(1/I.width,1/I.height),M(g,a[A])}for(let A=3;A>=0;A--){let I=A===3?a[4]:r[A+1];m.uniforms.a.value=I.texture,m.uniforms.b.value=a[A].texture,m.uniforms.px.value.set(1/I.width,1/I.height),M(m,r[A])}M(y,null)}}}var{PI:Mp,sin:K0,cos:qc,min:Q0,max:eh,sqrt:bp,abs:jc,exp:_p,tan:Mb}=Math,yp=24,As=4.4,Sp=8.5*Mp/180;function wp(n,{nivel:e=2,calma:t=!1}={}){let i=new Fc({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});i.outputColorSpace=aa,i.toneMapping=oi,i.shadowMap.enabled=!0,i.shadowMap.type=ja,i.autoClear=!1,i.info.autoReset=!1;let a=xp(i),r=new Vn(yp,1,.1,100),o=[],s=new W,l=new W,c=new as,u=new Ze,f=new W,h=[0,1].map(R=>{let D=kc();return Bn.noche.value=R,D.u.sol.value.set(-.5,R?-.2:.6,.6).normalize(),D.u.luna.value.set(-.45,.62,.5).normalize(),D.entorno(i)});Bn.noche.value=0;let d=bp(As*As-1),p=(R,D)=>{let F=K0(D),G=qc(D),k=X=>(1.045*G+X*F)*d/(As+1.045*F-X*G),U=k(.712),V=k(-.712);R.set((U+V)/2,(U-V)/2,.712*d/(As+1.045*F)*1.006)},v=1,g=1,m=1,b=0,S=0,y=0,M=!1,w=0,_=0,x="",T=[1.5,1.75,2][e];function L(){v=eh(1,n.clientWidth),g=eh(1,n.clientHeight),i.setPixelRatio(Q0(devicePixelRatio||1,T)*m),i.setSize(v,g,!1),a.muestras(i.getPixelRatio()>=1.45?2:4),a.tam.set(v,g),r.aspect=v/g,_=0}function C(R,D){let F={el:R,tinte:new Ve(D),m:null,x:0,y:0,r:1,giro:0,vel:0,inc:0,ve:0,veM:1,crece:0,listo:!1};return o.push(F),F}function A(R){let D=R.m,F=As*D.R,G=D.fija?0:R.giro,k=Sp+R.inc;s.set(0,D.cy,0),l.set(K0(G)*qc(k),K0(k),qc(G)*qc(k)),r.position.copy(s).addScaledVector(l,F),r.lookAt(s),r.near=F-D.R*1.5,r.far=F+D.R*1.6,r.zoom=R.r*2*Mb(yp*Mp/360)*bp(F*F-D.R*D.R)/(g*D.R),r.setViewOffset(v,g,v/2-R.x,g/2-R.y,v,g),r.updateMatrixWorld(),mn.ojo.value.copy(s).addScaledVector(l,eh(D.R*2.3,1176*D.R/(R.r*1.15)))}function I(R){let D=R.r*1.02,F=R.x<D||R.x+D>v||R.y<D||R.y+D>g?[R.x,R.y,R.r,v,g].map(Math.round).join():"",G=R.vista;return G&&G.corte===F&&jc(R.r/G.r-1)<.03&&jc(R.giro-G.giro)<.05?!1:(R.vista={corte:F,r:R.r,giro:R.giro},!0)}function P(R){b+=R,mn.tiempo.value=Bn.tiempo.value=b,Bn.viento.value=.55,Bn.copaP.value.z=0,S+=(y-S)*(1-_p(-R*1.35)),jc(y-S)<.002&&(S=y),a.u.noche.value=S,a.u.t.value=b,o.forEach((U,V)=>{U.ve+=(U.veM-U.ve)*(1-_p(-R*5)),a.esf[V].set(U.x,g-U.y,U.r,U.m?U.ve:0),p(a.pie[V],Sp+U.inc),a.tin[V].copy(U.tinte).multiplyScalar(.35+.65*U.crece)});let D=o.filter(U=>U.m&&U.ve>.01&&U.x+U.r*1.3>0&&U.x-U.r*1.3<v&&U.y+U.r*1.3>0&&U.y-U.r*1.3<g).sort((U,V)=>U.r-V.r),F=D.map(U=>[U.x,U.y,U.r,U.ve].map(V=>V.toFixed(1)).join()).join(" ")+i.getPixelRatio();_=F===x?_+1:0,x=F;let G=D.some((U,V)=>D.some((X,J)=>J>V&&jc(U.x-X.x)<(U.r+X.r)*1.02&&U.y-U.r*1.02<X.y+X.r*1.32&&X.y-X.r*1.02<U.y+U.r*1.32)),k=M&&D.length>1&&_>2&&!G;w++,i.info.reset(),a.empieza(!k),D.forEach((U,V)=>{if(U.dt=(U.dt||0)+R,k&&w%D.length!==V)return;let X=Q0(.1,U.dt);if(U.dt=0,U.crece=Q0(1,U.crece+X/(t?.01:1.9)),A(U),U.m.S.environment=h[S>.5?1:0],U.m.antes({dt:X,t:b,C:r,cambia:I(U),ojo:mn.ojo.value,giro:U.giro,noche:S,crece:U.crece,r:U.r,dpr:i.getPixelRatio(),quieto:t}),i.setRenderTarget(a.rt),k){a.rt.scissorTest=!0;let J=i.getPixelRatio();a.rt.scissor.set((U.x-U.r*1.02)*J,(g-U.y-U.r*1.32)*J,U.r*2.04*J,U.r*2.34*J),i.setRenderTarget(a.rt),i.clear()}else i.clearDepth();i.render(U.m.S,r),k&&(a.rt.scissorTest=!1)}),a.acaba()}return{R:i,L:a,Q:o,C:r,entornos:h,agrega:C,mide:L,cuadro:P,toma:A,get W(){return v},get H(){return g},get t(){return b},get noche(){return S},lampara(R,D){y=R,D&&(S=R)},calidad(R){m=R,L()},set turnos(R){M=R},get turnos(){return M},proyecta(R,D){A(R),f.copy(D).sub(s).divideScalar(R.m.R);let F=f.dot(l);return f.copy(D).project(r),{x:(f.x+1)*.5*v,y:(1-f.y)*.5*g,z:F}},rayo(R,D,F){return A(R),c.setFromCamera(u.set(D/v*2-1,1-F/g*2),r),c.ray}}}var{PI:Ts,sin:ar,cos:rr,sqrt:nh,hypot:Tp,asin:wb,min:Xc,max:Es,exp:Ab,random:ki}=Math,ha=Ts*2,Cs={blending:os,blendSrc:Ya,blendDst:Ya,blendSrcAlpha:jl,blendDstAlpha:Ya},Ap=(n,e)=>new Xt({uniforms:e,side:n,transparent:!0,depthWrite:!1,blending:os,blendSrc:Ya,blendDst:ss,vertexShader:"varying vec3 vN,vP,vO;void main(){vO=normalize(position);vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 vN,vP,vO;uniform vec3 tinte,hor,cen;uniform float noche,brillo,aire,estre,piso,t,rp;
float caja(vec2 p,vec2 c,vec2 m,float b){vec2 q=abs(p-c)-m;return (1.-smoothstep(-b,b,q.x))*(1.-smoothstep(-b,b,q.y));}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 v=normalize(-vP),n=normalize(vN);${n===Kt?"n=-n;":""}
 // \xC1ngulos del punto visto de frente: as\xED el ventanal se curva con la esfera.
 vec3 d=normalize(vec3(n.x-v.x*.5,n.y-v.y*.5,n.z));float nz=clamp(dot(n,v),0.,1.),a=atan(d.x,max(d.z,.001)),e=asin(clamp(d.y,-1.,1.)),luz=1.-.86*noche;
 vec3 c=vec3(0.);float al=0.;
 ${n===Kt?`if(aire>0.){float y=vO.y-piso,s=smoothstep(-.04,.10,y);vec3 q=vO*vec3(2.3,5.2,2.3)+vec3(t*.012,0.,t*.008);float nu=n3(q)*.55+n3(q*2.3+4.)*.28+n3(q*5.1+9.)*.17;
  vec3 k=mix(hor,cen,smoothstep(.0,.85,y));k+=hor*1.1*smoothstep(.50,.78,nu)*smoothstep(.04,.30,y)*smoothstep(1.35,.7,y);k*=mix(1.,.10,noche);k+=vec3(.014,.030,.066)*noche;float w=aire*s*mix(.80,.34,smoothstep(.1,1.1,y))*smoothstep(.0,.30,nz);c+=k*w;al+=w*.85;}
  if(estre+noche*aire>.01){vec3 g=vO*vec3(34.);for(int i=0;i<2;i++){vec3 o=floor(g),f=fract(g)-.5;float r=h3(o+3.7),b=smoothstep(.965,1.,r);f+=(vec3(h3(o+1.1),h3(o+2.2),h3(o+5.5))-.5)*.5;c+=mix(vec3(1.,.86,.70),vec3(.72,.84,1.),h3(o+8.))*b*exp(-dot(f,f)*mix(150.,60.,b))*1.7*(.72+.28*sin(t*(.5+r*40.-39.)+r*900.))*max(estre*.55,noche)*smoothstep(-.02,.16,vO.y-piso);g=g*1.7+11.;}}
  float w2=caja(vec2(a,e),vec2(.60,-.52),vec2(.15,.11),.05);c+=vec3(1.,.96,.9)*w2*.06*luz;c+=tinte*pow(1.-nz,2.6)*.08;`:`float w=caja(vec2(a,e),vec2(-.62,.66),vec2(.23,.20),.045)*(1.-.9*caja(vec2(a,e),vec2(-.62,.66),vec2(.012,1.),.012))*(1.-.9*caja(vec2(a,e),vec2(-.62,.67),vec2(1.,.012),.012));
 c+=vec3(1.,.97,.92)*w*(.10+.24*smoothstep(.46,.88,e))*luz;
 float q=caja(vec2(a,e),vec2(1.02,.16),vec2(.030,.46),.03);c+=vec3(1.,.93,.82)*q*.17*luz;
 float f=pow(1.-nz,3.4),g=pow(1.-nz,9.);c+=tinte*f*mix(.20,.42,noche)+mix(vec3(.80,.90,1.),tinte,.35)*g*mix(.72,.50,noche);al=f*.20+g*.30;`}
 // La orilla se desvanece en los \xFAltimos dos puntos: as\xED el contorno queda liso.
 float or=smoothstep(.2,2.4,(1.-sqrt(max(0.,1.-nz*nz)))*rp);c*=or;al*=or;
 gl_FragColor=vec4(c*brillo,al*brillo);}`});function ao(n,e,{hor:t="#000",cen:i="#000",aire:a=0,estrellas:r=0,piso:o=-1}={}){let s={tinte:{value:new Ve(e)},hor:{value:new Ve(t)},cen:{value:new Ve(i)},aire:{value:a},estre:{value:r},piso:{value:o},t:{value:0},noche:{value:0},brillo:{value:1},rp:{value:400}},l=new Wn(n,128,80),c=new wn,u=new ut(l,Ap(Kt,s)),f=new ut(l,Ap(jn,s));u.renderOrder=-1,f.renderOrder=50;for(let h of[u,f])h.frustumCulled=!1;return c.add(u,f),c.userData={u:s,frente:f,atras:u},c}var Tb=n=>n.map(([e,t])=>new Ze(e,t));function ro(n,{tono:e=1,tapa:t=null}={}){let i=new wn,a=new qn({color:new Ve("#573119").multiplyScalar(e),roughness:.4,metalness:0}),r=new qn({color:"#d2a659",roughness:.26,metalness:1});a.onBeforeCompile=u=>{Bi(u),u.uniforms.talla={value:1/n},u.vertexShader=`varying vec3 vO;uniform float talla;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position*talla;`),u.fragmentShader="varying vec3 vO;"+ei+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 {vec3 q=vO;float an=abs(atan(q.x,-q.z)),v=fb(vec2(an*2.6+q.y*3.,q.y*60.+length(q.xz)*34.))*.72+fb(vec2(an*9.,q.y*210.+length(q.xz)*120.))*.28;diffuseColor.rgb*=mix(.55,1.55,smoothstep(.22,.74,v));}`)};let o=Tb([[.47,-.8],[.535,-.782],[.553,-.8],[.556,-.838],[.598,-.852],[.618,-.878],[.606,-.912],[.63,-.93],[.688,-.958],[.712,-.992],[.712,-1.03],[.69,-1.045],[.3,-1.045]].map(([u,f])=>[u*n,f*n])),s=new ut(new Qo(o,96),a),l=new ut(new sa(.553*n,.0135*n,12,120).rotateX(Ts/2),r),c=new ut(new sa(.7*n,.009*n,10,120).rotateX(Ts/2),r);if(l.position.y=-.806*n,c.position.y=-1.036*n,a.side=2,i.add(s,l,c),t){let u=new ut(new Ko(.5*n,72).rotateX(-Ts/2),new qn({color:t,roughness:1}));u.position.y=-.8*n,i.add(u)}return i.traverse(u=>u.frustumCulled=!1),i}function Yc(n,{R:e,cy:t,capas:i,dibujo:a,pinta:r=1,gajos:o=180,aros:s=96}){let l=e*.985,c=new Float32Array(o+1),u=new Float32Array(o+1);for(let A=0;A<=o;A++){let I=A/o*ha,P=l*.92,R=0;for(let D=0;D<9;D++)R=n.altura(P*ar(I),P*rr(I)),P=nh(Es(1,l*l-(R-t)**2));c[A]=P,u[A]=R}let f=[],h=[],d=[],p=o+1,v=e*.02;for(let A=0;A<=s;A++)for(let I=0;I<=o;I++){let P=I/o*ha,R=c[I]*(A/s),D=R*ar(P),F=R*rr(P),G=A===s?u[I]:n.altura(D,F),k=n.altura(D+v,F)-n.altura(D-v,F),U=n.altura(D,F+v)-n.altura(D,F-v),V=1/Tp(k,2*v,U);if(f.push(D,G,F),h.push(-k*V,2*v*V,-U*V),A<s&&I<o){let X=A*p+I;d.push(X,X+p,X+1,X+1,X+p,X+p+1)}}let g=new It;g.setAttribute("position",new Je(new Float32Array(f),3)),g.setAttribute("normal",new Je(new Float32Array(h),3)),g.setIndex(d);let m=n.malla;m.geometry.dispose(),m.geometry=g,m.receiveShadow=!0;let b=[],S=[],y=[],M=[],w=40;for(let A=0;A<=w;A++)for(let I=0;I<=o;I++){let P=I/o*ha,R=wb(Es(-1,Xc(1,(u[I]-t)/l))),D=R+(-Ts/2-R)*(A/w)**1.15,F=l*rr(D),G=t+l*ar(D);if(b.push(F*ar(P),G,F*rr(P)),S.push(u[I]-G),y.push(P,D),A<w&&I<o){let k=A*p+I;M.push(k,k+p,k+1,k+1,k+p,k+p+1)}}let _=new It;_.setAttribute("position",new Je(new Float32Array(b),3)),_.setAttribute("hondo",new Je(new Float32Array(S),1)),_.setAttribute("gajo",new Je(new Float32Array(y),2)),_.setIndex(M);let x=a?new xi(a):null;x&&(x.colorSpace=ln,x.minFilter=Yt,x.anisotropy=4);let T={sol:{value:new W},solC:{value:new Ve},cieloA:mn.cieloA,sueloA:mn.sueloA,R:{value:e},cy:{value:t},dib:{value:x},hay:{value:x?r:0}},L=new Xt({uniforms:T,vertexShader:"attribute float hondo;attribute vec2 gajo;varying float vH;varying vec2 vG;varying vec3 vP;void main(){vH=hondo;vG=gajo;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float vH;varying vec2 vG;varying vec3 vP;uniform vec3 sol,solC,cieloA,sueloA;uniform float R,cy,hay;uniform sampler2D dib;${ei}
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
 gl_FragColor=vec4(c,1.);}`}),C=new ut(_,L);return C.frustumCulled=!1,{suelo:m,cuerpo:C,u:T,orilla:A=>c[Math.round((A%ha+ha)%ha/ha*o)],sol(A){T.sol.value.copy(A.dir),T.solC.value.copy(A.sol.color).multiplyScalar(A.sol.intensity)}}}function oo({R:n,cy:e,n:t=260,colores:i,talla:a=.03,forma:r=0,piso:o=()=>0}){let s=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t*3),u=new Float32Array(t*2),f=new It,h=new Ve,d=n*.95;for(let b=0;b<t;b++)h.set(i[b%i.length]),c.set([h.r,h.g,h.b],b*3),u[b*2]=ki(),u[b*2+1]=0,s[b*3+1]=e;f.setAttribute("position",new Je(s,3).setUsage(Dc)),f.setAttribute("color",new Je(c,3)),f.setAttribute("dato",new Je(u,2).setUsage(Dc));let p={px:{value:1},t:{value:0},luz:{value:new Ve(1,1,1)}},v=new Xt({uniforms:p,transparent:!0,depthWrite:!1,...r&&Cs,vertexShader:"attribute vec3 color;attribute vec2 dato;uniform float px,t;varying vec3 vC;varying vec2 vD;void main(){vC=color;vD=dato;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(.65+.7*dato.x)*step(.004,dato.y);}",fragmentShader:r?"varying vec3 vC;varying vec2 vD;uniform float t;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float b=exp(-r*5.)*1.5+exp(-r*26.)*4.;gl_FragColor=vec4(vC*b*vD.y*(.6+.4*sin(t*(2.+vD.x*2.)+vD.x*40.)),1.);}":"varying vec3 vC;varying vec2 vD;uniform float t;uniform vec3 luz;void main(){vec2 q=gl_PointCoord*2.-1.;float a=vD.x*40.+t*(.5+vD.x)*(vD.x>.5?1.:-1.);q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;q.y/=.35+.6*abs(sin(t*(.8+vD.x)+vD.x*20.));q.x*=1.25+.55*q.y;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(vC*luz*(.75+.45*q.y),vD.y*smoothstep(1.,.75,r));}"}),g=new qr(f,v);g.frustumCulled=!1,g.visible=!1,g.renderOrder=20;let m=0;return{o:g,u:p,agita(b=1){m=11,g.visible=!0;for(let S=0;S<t;S++){if(u[S*2+1]<.05){let M=ki()*ha,w=d*.86*nh(ki());s[S*3]=w*ar(M),s[S*3+2]=w*rr(M),s[S*3+1]=o(s[S*3],s[S*3+2])+n*.02,u[S*2+1]=.02}let y=n*b*(.35+ki()*.9);l[S*3]+=(ki()-.5)*y*.9,l[S*3+1]+=y,l[S*3+2]+=(ki()-.5)*y*.9}},mueve(b,S){if(!m)return!1;m=Es(0,m-b),p.t.value=S;let y=Xc(1,m/2.5),M=Ab(-b*1.1),w=n*.085;for(let _=0;_<t;_++){let x=_*3,T=s[x],L=s[x+1],C=s[x+2],A=u[_*2];l[x]=l[x]*M+(-C*.55+ar(S*1.3+A*40)*n*.1)*b,l[x+2]=l[x+2]*M+(T*.55+rr(S*1.1+A*60)*n*.1)*b,l[x+1]=l[x+1]*M-w*(1.2+A)*b*1.6;let I=T+l[x]*b,P=L+l[x+1]*b,R=C+l[x+2]*b,D=Tp(I,P-e,R);if(D>d){let k=d/D;I*=k,R*=k,P=e+(P-e)*k;let U=I/d,V=(P-e)/d,X=R/d,J=l[x]*U+l[x+1]*V+l[x+2]*X;J>0&&(l[x]-=1.4*J*U,l[x+1]-=1.4*J*V,l[x+2]-=1.4*J*X)}let F=o(I,R)+n*.008,G=Xc(1,u[_*2+1]+b*3);P<F&&(P=F,l[x]*=.1,l[x+2]*=.1,l[x+1]=Es(0,l[x+1]),G=Es(0,u[_*2+1]-b*.25)),s[x]=I,s[x+1]=P,s[x+2]=R,u[_*2+1]=Xc(G,y)}return f.attributes.position.needsUpdate=f.attributes.dato.needsUpdate=!0,m||(g.visible=!1,l.fill(0)),!0}}}function Zc({R:n,n:e=60,piso:t,color:i="#ffe08a",r:a=.8,alto:r=.34}){let o=new Float32Array(e*3),s=new Float32Array(e),l=new It;for(let h=0;h<e;h++){let d=ki()*ha,p=n*a*nh(ki()),v=p*ar(d),g=p*rr(d);o.set([v,t(v,g)+n*(.02+r*ki()**2),g],h*3),s[h]=ki()}l.setAttribute("position",new Je(o,3)),l.setAttribute("dato",new Je(s,1));let c={t:{value:0},noche:{value:0},px:{value:1},R:{value:n},c:{value:new Ve(i)}},u=new Xt({uniforms:c,transparent:!0,depthWrite:!1,...Cs,vertexShader:"attribute float dato;uniform float t,px,R,noche;varying float vB;void main(){vec3 q=position+vec3(sin(t*.31+dato*40.),sin(t*.43+dato*70.)*.5,cos(t*.27+dato*90.))*R*.05;vB=noche*pow(max(0.,sin(t*(.55+dato*.5)+dato*50.)),2.);vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=px*step(.01,vB);}",fragmentShader:"varying float vB;uniform vec3 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(c*vB*(exp(-r*7.)*.9+exp(-r*60.)*7.),1.);}"}),f=new qr(l,u);return f.frustumCulled=!1,f.renderOrder=21,{o:f,u:c}}function Jc(n){for(let e of n.sale){let[t,i,a,r]=e.tramo;e.tramo=[i*.985,i,r*.985,r];for(let o of e.mallas)for(let s of[o.material,o.customDepthMaterial])s?.uniforms.tramo.value.set(...e.tramo)}return n}var Eb=new Ve("#e2e4f0"),th=new Ve("#8f98b8");function $c(n,e,t){if(e<.01)return;n.sol.color.lerp(Eb,.7*e),n.sol.intensity*=1+(t-1)*e;let i=mn.cieloA.value,a=(i.r+i.g+i.b)/3;i.r+=(th.r*a*3.1-i.r)*.65*e,i.g+=(th.g*a*3.1-i.g)*.65*e,i.b+=(th.b*a*3.1-i.b)*.65*e,i.multiplyScalar(1+(t-1)*e)}var{sin:Et,cos:Kc,abs:Ep,PI:Ai,min:so,max:Qc,atan2:Rs,sqrt:rh,acos:Cp,exp:or,hypot:eu}=Math,Rp=Ai*2,sr=Fi.clamp,Pa=Fi.lerp,La=Fi.smoothstep,yn=(n=0,e=0,t=0)=>new W(n,e,t);var nu=new Map,Pp=new Map;globalThis.MESO_PAQUETE=(n,e)=>{nu.set(n,e),Pp.get(n)?.(e)};function Cb(n){return nu.has(n)?Promise.resolve(nu.get(n)):new Promise((e,t)=>{Pp.set(n,e);let i=document.createElement("script");i.src=n.endsWith("~")?(globalThis.MESO_LIGEROS||"ligeros/")+n.slice(0,-1)+".js":(globalThis.MESO_RAIZ||"modelos/")+n+".js",i.onerror=()=>t(new Error("No se pudo cargar "+n)),document.head.append(i)})}var Lp=n=>Uint8Array.from(atob(n),e=>e.charCodeAt(0));async function ih(n,e,t){let i=new Blob([Lp(n)],{type:"image/webp"}),a=await createImageBitmap(i,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),r=new fn(a);return r.flipY=!1,r.colorSpace=e?ln:yi,r.anisotropy=t,r.needsUpdate=!0,r}var wi;function Ip(){if(wi)return wi;let n=256,e=20,t=new Uint8Array(n*n*4),i=99,a=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,r=Array.from({length:e*e},()=>[.15+.7*a(),.15+.7*a()]),o=l=>(l+e)%e,s=new Float32Array(n*n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){let u=c/n*e,f=l/n*e,h=u|0,d=f|0,p=9,v=9;for(let g=d-1;g<=d+1;g++)for(let m=h-1;m<=h+1;m++){let[b,S]=r[o(m)+o(g)*e],y=(m+b-u)**2+(g+S-f)**2;y<p?(v=p,p=y):y<v&&(v=y)}s[l*n+c]=so(1,(rh(v)-rh(p))*2.6)*.8+(1-p)*.25+a()*.05}for(let l=0;l<n;l++)for(let c=0;c<n;c++){let u=(h,d)=>s[(l+d+n)%n*n+(c+h+n)%n],f=(l*n+c)*4;t[f]=128+sr((u(-1,0)-u(1,0))*95,-127,127),t[f+1]=128+sr((u(0,-1)-u(0,1))*95,-127,127),t[f+2]=s[l*n+c]*230,t[f+3]=255}return wi=new Fn(t,n,n),wi.wrapS=wi.wrapT=Un,wi.magFilter=qt,wi.minFilter=Yt,wi.generateMipmaps=!0,wi.anisotropy=4,wi.needsUpdate=!0,wi}var ah=new Map;function Rb(n,e){let t=n+e;if(ah.has(t))return ah.get(t);let i=new Xr({color:"#fff",roughness:.12,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.25});return i.onBeforeCompile=a=>{Bi(a),a.uniforms.iris={value:new Ve(n)},a.uniforms.ran={value:e==="ranura"?1:0},a.vertexShader=`varying vec3 vO;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),a.fragmentShader=`varying vec3 vO;uniform vec3 iris;uniform float ran;
float hh(float n){return fract(sin(n*91.7)*4375.5);}
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec3 o=normalize(vO);vec2 q=o.yz;float r=length(q),a=atan(q.y,q.x),k=a*38.;
  float fib=mix(hh(floor(k)),hh(floor(k)+1.),smoothstep(0.,1.,fract(k)));
  vec2 pq=mix(q*vec2(1.),q*vec2(3.1,.82),ran);float pup=1.-smoothstep(mix(.40,.27,ran),mix(.44,.31,ran),length(pq));
  vec3 ir=iris*(.42+.75*fib*smoothstep(.2,.45,r)+.55*smoothstep(.82,.36,r));
  ir=mix(ir,iris*vec3(1.35,1.15,.7),exp(-pow((r-mix(.50,.36,ran))/.07,2.))*.55);
  vec3 c=mix(ir,vec3(.10,.065,.045)*(.6+.6*fib),smoothstep(.80,.92,r));
  c*=1.-.8*exp(-pow((r-.84)/.06,2.));
  c=mix(c,vec3(.004),o.x>0.?pup:0.);diffuseColor.rgb=c;`)},ah.set(t,i),i}var Dp=new qn({vertexColors:!0,roughness:.4});Dp.onBeforeCompile=n=>{Bi(n),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.66,.33,smoothstep(.02,.35,dot(vColor.rgb,vec3(.33))));")};var tu=new Map;async function Ib(n,e){let t=await Cb(n),i=Lp(t.bin),a=new DataView(i.buffer),r=a.getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(i.subarray(4,4+r))),s=4+r,l={uint16:Uint16Array,int8:Int8Array,uint8:Uint8Array,uint32:Uint32Array},c=M=>{let[w,_,x]=o.buf[M];return new l[x](i.buffer.slice(s+w,s+w+_*l[x].BYTES_PER_ELEMENT))},u=M=>{let w=c(M),_=w.length/4,x=new Float32Array(_*3);for(let T=0;T<_;T++)for(let L=0;L<3;L++)x[T*3+L]=w[T*4+L]/65535*o.esc+o.min[L];return new Je(x,3)},f=new It;f.setAttribute("position",u("pos")),f.setAttribute("normal",new Je(c("nor"),4,!0)),f.setAttribute("uv",new Je(c("uv"),2,!0)),f.setAttribute("skinIndex",new Je(c("hue"),4)),f.setAttribute("skinWeight",new Je(c("pes"),4,!0)),f.setIndex(new Je(c("idx"),1));let h=new It,d=c("xhue"),p=new Uint8Array(d.length);for(let M=0;M<p.length;M+=4)p[M]=255,d[M+1]=d[M+2]=d[M+3]=0;let v=c("xcol"),g=new Float32Array(v.length/4*3);for(let M=0;M<g.length/3;M++)for(let w=0;w<3;w++)g[M*3+w]=(v[M*4+w]/255)**2.2;h.setAttribute("position",u("xpos")),h.setAttribute("normal",new Je(c("xnor"),4,!0)),h.setAttribute("color",new Je(g,3)),h.setAttribute("skinIndex",new Je(d,4)),h.setAttribute("skinWeight",new Je(p,4,!0)),h.setIndex(new Je(c("xidx"),1));let[m,b,S]=await Promise.all([ih(t.color,!0,e),ih(t.normal,!1,e),ih(t.orm,!1,4)]),y=[];{let M=f.attributes.position.array,w=f.attributes.skinIndex.array,_=o.huesos.length,x=Array.from({length:_},()=>[]),T=o.huesos.map((P,R)=>o.huesos.findIndex((D,F)=>D[1]===R&&D[0]!=="mandibula")),L=yn(),C=yn(),A=yn(),I=new rs;for(let P=0;P<M.length/3;P+=n.endsWith("~")?1:5){let R=w[P*4],D=T[R];D<0||(L.set(...o.huesos[R][2]),C.set(...o.huesos[D][2]),A.set(M[P*3],M[P*3+1],M[P*3+2]),(o.huesos[R][0][0]==="p"||o.huesos[R][0][0]==="l")&&(A.y*=.8),I.set(L,C).closestPointToPoint(A,!0,L),x[R].push(L.distanceTo(A)))}o.huesos.forEach(([P],R)=>{let D=T[R];if(P==="cabeza"){y.push({k:R,h:-1,r:o.cabeza.e*.24,nm:P});return}D<0||x[R].length<8||(x[R].sort((F,G)=>F-G),y.push({k:R,h:D,r:x[R][x[R].length*.6|0],nm:P}))})}return{D:o,g:f,x:h,map:m,normalMap:b,orm:S,tramos:y}}async function Np(n,{aniso:e=8}={}){let t=tu.get(n);t||tu.set(n,t={usos:0,p:Ib(n,e)}),t.usos++;let i=await t.p.catch(me=>{throw tu.delete(n),me}),{D:a,g:r,x:o,map:s,normalMap:l,orm:c}=i,u=a.talla,f=new wn,h=new wn;h.rotation.x=-Ai/2,f.add(h);let d=a.huesos.map(([me])=>{let Be=new Wr;return Be.name=me,Be}),p={},v={};a.huesos.forEach(([me,Be,$e],se)=>{p[me]=d[se],v[me]=yn(...$e),Be<0?(d[se].position.set(...$e),h.add(d[se])):(d[se].position.set($e[0]-a.huesos[Be][2][0],$e[1]-a.huesos[Be][2][1],$e[2]-a.huesos[Be][2][2]),d[Be].add(d[se]))}),f.updateMatrixWorld(!0);let g=new Yo(d),m=new qn({map:s,normalMap:l,aoMap:c,roughnessMap:c,roughness:1,metalness:0,aoMapIntensity:1.15,normalScale:new Ze(1.25,1.25)}),b=v.lomo2||v.lomo1||v.pelvis,S={resp:{value:0},voz:{value:0},temblor:{value:yn()},toque:{value:new ht(0,0,0,0)}};m.onBeforeCompile=me=>{Bi(me),Object.assign(me.uniforms,S,{fina:{value:Ip()},humedad:Bn.humedad,pecho:{value:b},garganta:{value:v.cuello2||v.cabeza},E:{value:u}}),me.vertexShader=`uniform float resp,voz,E;uniform vec3 pecho,garganta,temblor;uniform vec4 toque;varying float vAlto;
`+me.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  {vec3 a=(position-pecho-vec3(.0,0.,-.35*E))/(vec3(1.15,.95,.95)*E);float w=exp(-dot(a,a));
  transformed+=objectNormal*w*resp*.030*E;transformed+=temblor*w;
  vec3 b=(position-garganta+vec3(-.1,0.,.25)*E)/(vec3(.6,.5,.5)*E);transformed+=objectNormal*exp(-dot(b,b))*voz*.032*E;
  vec3 c=(position-toque.xyz)/(.34*E);float h=dot(c,c);transformed-=objectNormal*(exp(-h)-.35*exp(-h*.35))*toque.w*.05*E;
  vAlto=objectNormal.z;}`),me.fragmentShader=`uniform sampler2D fina;uniform float humedad;varying float vAlto;
`+me.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
  reflectedLight.indirectSpecular*=1.-.95*bocaM;reflectedLight.directSpecular*=1.-.86*bocaM;reflectedLight.indirectDiffuse+=diffuseColor.rgb*bocaM*vec3(.20,.10,.09);`)};let y=new Hr(r,m);h.add(y),y.bind(g),y.frustumCulled=!1,y.castShadow=y.receiveShadow=!0;let M=new Hr(o,Dp);h.add(M),M.bind(g),M.frustumCulled=!1,M.castShadow=!0;let w=[],{ojo:_}=a,x=new qn({color:new Ve().fromArray(_.parpado),roughness:.62});x.onBeforeCompile=me=>{Bi(me),me.uniforms.fina={value:Ip()},me.fragmentShader=`uniform sampler2D fina;
`+me.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 fp=texture2D(fina,vUv*vec2(1.7,.9)).xyz;diffuseColor.rgb*=.45+.9*fp.z;`)},x.defines={USE_UV:""};let T=new Wn(1,40,28),L=new Wn(1.075,40,14,0,Ai,0,Ai);for(let me of[1,-1]){let Be=new wn;Be.position.set(_.p[0],_.p[1]*me,_.p[2]).sub(v.cabeza),Be.scale.setScalar(_.r*1.02);let $e=yn(_.mira[0],_.mira[1]*me,_.mira[2]).normalize(),se=new An().setFromUnitVectors(yn(1,0,0),$e);Be.quaternion.copy(se);let Mt=new ut(T,Rb(_.iris,_.pupila)),ke=new ut(L,x),Ie=new ut(L,x);ke.castShadow=Ie.castShadow=!0,Be.add(Mt,ke,Ie),p.cabeza.add(Be),w.push({o:Be,globo:Mt,sup:ke,inf:Ie,s:me})}let C=(me,Be)=>{me.quaternion.setFromAxisAngle(yn(0,1,0),Be)};for(let me of w)me.sup.geometry=me.sup.geometry;let A=(me,Be)=>({h:v[me],k:v[Be]}),I=[],P=(me,Be,$e)=>{let[se,Mt,ke,Ie]=me.map(Ce=>Ce+Be),B=[v[se],v[Mt],v[ke],v[Ie]],N=$e?a.huesos[a.huesos.findIndex(Ce=>Ce[0]===se)][1]:0,$=eu(B[1].x-B[0].x,B[1].z-B[0].z),Se=eu(B[2].x-B[1].x,B[2].z-B[1].z),pe=(Ce,re)=>Rs(re.x-Ce.x,-(re.z-Ce.z)),Te=(B[1].x-B[0].x)*(B[2].z-B[0].z)-(B[1].z-B[0].z)*(B[2].x-B[0].x);return{b:[p[se],p[Mt],p[ke],p[Ie]],q:B,l1:$,l2:Se,t:[pe(B[0],B[1]),pe(B[1],B[2]),pe(B[2],B[3])],dobla:Te<0?1:-1,padre:d[N],delante:$e,izq:Be==="I",meta:yn().subVectors(B[3],B[2]),lat:Rs(B[2].y-B[0].y,-(B[2].z-B[0].z))}},R=["muslo","tibia","meta","dedos"],D=["humero","antebrazo","mano","dedosm"];for(let me of["I","D"])I.push(P(R,me,!1));if(a.cuad)for(let me of["I","D"])I.push(P(D,me,!0));let F=v.cadera||v.musloI,G=v.musloI.z,k=a.extra.paso||(a.cuad?.4:.46)*G*(a.cuad?1:1.12),U=a.cuad?.68:.62,V=new st,X=new st,J=yn(),j=new An,K=new An,le=yn(1,0,0),ye=yn(0,1,0),xe=yn(0,0,1),ne=new ai,fe=I.map(()=>({pos:yn(),peso:0,antes:0,golpe:!1}));function ve(me){V.identity();for(let Be=me;Be&&Be!==h;Be=Be.parent)Be.updateMatrix(),V.premultiply(Be.matrix);return V}function _e(me,Be,$e,se,Mt){let ke=($e+(me.izq?0:.5)+(me.delante?a.extra.desfase??.23:0))%1,Ie=ke<U,B=Ie?ke/U:(ke-U)/(1-U),N=B*B*(3-2*B),$=(Ie?Pa(.5,-.5,B):Pa(-.5,.5,N))*k,pe=(Ie?0:Et(Ai*so(1,B*1.02))**1.2)*G*(a.cuad?.105:.17)*se,Te=Ie?La(B,.55,1):1-La(B,.35,1),Ce=(me.delante?.35:a.cuad?.42:.62)*se,re=Te*Ce+(Ie?-(.5-B)*.12*se:Et(Ai*so(1,B*1.5))*.3*se-La(B,.6,1)*.06*se),ue=me.q[3],De=ue.z,q=ue.x+$*se+(1-se)*(me.izq?.05:-.05)*G*.6,he=ue.y*(1-.1*se),oe=De+pe,Re=Kc(re),Ee=Et(re),Ne=me.meta.x*Re+me.meta.z*Ee,tt=-me.meta.x*Ee+me.meta.z*Re;J.set(q-Ne,he-me.meta.y,oe-tt);let pt=ve(me.b[0].parent),Ae=Rs(-pt.elements[2],pt.elements[0]);X.copy(pt).invert(),J.applyMatrix4(X).sub(me.b[0].position);let Ue=Rs(J.y,-J.z)-me.lat,Ye=eu(J.y,J.z),Fe=sr(eu(J.x,Ye),Ep(me.l1-me.l2)*1.02,(me.l1+me.l2)*.9985),Dt=Rs(J.x,Ye),rn=Cp(sr((me.l1**2+Fe*Fe-me.l2**2)/(2*me.l1*Fe),-1,1)),Ri=Cp(sr((me.l2**2+Fe*Fe-me.l1**2)/(2*me.l2*Fe),-1,1)),Gs=Dt+me.dobla*rn,Eo=Dt-me.dobla*Ri,Hs=-(Gs-me.t[0]),Co=-(Eo-me.t[1]),Ro=re-Ae,Yi=(Ie?0:Et(Ai*B)*.62*se)-Ae;me.b[0].quaternion.setFromAxisAngle(le,Ue).multiply(K.setFromAxisAngle(ye,Hs)),me.b[1].quaternion.setFromAxisAngle(ye,Co-Hs),me.b[2].quaternion.setFromAxisAngle(le,-Ue*.8).multiply(K.setFromAxisAngle(ye,Ro-Co)),me.b[3].quaternion.setFromAxisAngle(ye,Yi*1-Ro);let Ii=fe[Be];Ii.pos.set(q,he,0),Ii.peso=Ie?La(B,0,.1)*(1-La(B,.88,1)):0,se<.5&&(Ii.peso=1),Ii.golpe=se>.3&&Ii.antes>U&&Ie,Ii.antes=ke}let Le=i.tramos.map(({k:me,h:Be,r:$e,nm:se})=>Be<0?{a:d[me],b:null,punta:yn(a.cabeza.e*.75,0,a.cabeza.e*.1),r:$e,nm:se}:{a:d[me],b:d[Be],r:$e,nm:se}),be=a.huesos.filter(me=>/^cola/.test(me[0])).map(me=>p[me[0]]),qe=[...a.huesos.filter(me=>/^cuello/.test(me[0])).map(me=>p[me[0]]),p.cabeza],it=me=>Array.from({length:me},()=>({y:0,p:0,vy:0,vp:0})),_t=it(be.length),yt=it(qe.length),Xe={t:0,giro:0,mira:null,mx:0,my:0,parp:0,sigue:2,abre:0,azote:0,ta:0,jig:0,vj:0,golpes:[]},Ft=a.extra.cuello0||0;function nn(me,Be,$e,se,Mt){for(let ke=0;ke<me.length;ke++){let Ie=me[ke],B=me[ke-1],[N,$]=Mt(ke),Se=$e*(1-.45*ke/me.length);Ie.vy+=((N-Ie.y)*Se+(B?(B.y-Ie.y)*Se*.35:0)-Ie.vy*se)*Be,Ie.vp+=(($-Ie.p)*Se+(B?(B.p-Ie.p)*Se*.25:0)-Ie.vp*se)*Be,Ie.y+=Ie.vy*Be,Ie.p+=Ie.vp*Be}}let kt=1/rh(u);function an(me,{fase:Be=0,mov:$e=1,ruge:se=0,come:Mt=0,giro:ke=0}={}){let Ie=so(me,.05);Xe.t+=Ie,Xe.giro=Pa(Xe.giro,ke,1-or(-Ie*3));let B=Xe.giro,N=Xe.t,$=Be*Rp,Se=(a.cuad?.035:.055)*$e,pe=Kc($*2+(a.cuad?.4:.9)),Te=p.pelvis;Te.position.copy(v.pelvis),Te.position.z+=(pe*.014-.018)*G*$e+Et(N*1.3)*.0035*G-(Mt?.05*G*Mt:0),Te.position.y+=Et($+.4)*(a.cuad?.018:.028)*G*$e,ne.set(Et($+.35)*Se*.55,Et($*2+.4)*.012*$e+se*(a.extra.alza??.05)*-1+Mt*.13,Et($-.6)*Se*.9-(Xe.azote?Et(Xe.ta*Rp)*.1*Xe.azote:0),"ZYX"),Te.quaternion.setFromEuler(ne);let Ce=[p.lomo1,p.lomo2].filter(Boolean);for(let Ue of Ce)ne.set(-Et($+.35)*Se*.45,-Et($*2+.4)*.008*$e-se*.03+Mt*.09,-Et($-.6)*Se*.95+B*.14,"ZYX"),Ue.quaternion.setFromEuler(ne);let re=Xe.mira,ue=Et(N*.37)*.22+Et(N*.83+1)*.1,De=Et(N*.53+2)*.06;re&&(ue=sr(re.x,-1.05,1.05),De=sr(re.y,-.5,.6)),Xe.mx=Pa(Xe.mx,ue,1-or(-Ie*2.6)),Xe.my=Pa(Xe.my,De,1-or(-Ie*2.6));let q=qe.length;nn(yt,Ie,95*kt,13*kt,Ue=>{let Ye=Ue===q-1?.36:.64/(q-1);return[Xe.mx*Ye+B*.55*Ye+Et($-.5-Ue*.35)*.016*$e+se*Et(N*17+Ue)*.01,-Xe.my*Ye-se*(a.extra.levanta??.3)*(Ue===q-1?-.35:1)/(q-1)*1.3+Mt*(a.extra.baja??1)/q+Kc($*2-.8-Ue*.5)*.013*$e+Et(N*1.15-Ue*.4)*.006]}),qe.forEach((Ue,Ye)=>{ne.set(Ye===q-1?Et(N*.61)*.05+Xe.mx*.1+se*Et(N*21)*.03:0,yt[Ye].p,yt[Ye].y,"ZYX"),Ue.quaternion.setFromEuler(ne)});let he=be.length,oe=a.extra.cola??1;Xe.azote&&(Xe.ta+=Ie/1.25,Xe.ta>=1&&(Xe.ta=0,Xe.azote=0));let Re=Xe.ta,Ee=Xe.azote?(Re<.34?-.85*La(Re,0,.34):Re<.56?Pa(-.85,1.55,La(Re,.34,.56)):1.55*(1-La(Re,.6,1)))*Xe.azote*.52:0;nn(_t,Ie,Xe.azote?150*kt:46*kt,Xe.azote?10*kt:6.2*kt,Ue=>{let Ye=(Ue+1)/he;return[(Et($-.9-Ue*.52)*(.028+.05*Ye)*$e+Et(N*.72-Ue*.42)*(.012+.035*Ye)+se*Et(N*3.1-Ue*.5)*.04)*oe-B*.62/he+Ee*2.6/he*(1.25-Ye*.5),(Kc($*2-1.2-Ue*.5)*.012*$e+Et(N*.55-Ue*.35)*.012+se*.022)*oe]}),be.forEach((Ue,Ye)=>{ne.set(0,_t[Ye].p,_t[Ye].y,"ZYX"),Ue.quaternion.setFromEuler(ne)});let Ne=a.extra.jadeo??.1,tt=se>.02?Pa(a.abertura*Ne,a.abertura*(a.extra.ruge??1.75),so(1,se*1.15)):a.abertura*(Ne+.05*Et(N*1.9))+(Mt?Qc(0,Et(N*7))*a.abertura*.7*Mt:0);if(Xe.abre=Pa(Xe.abre,tt,1-or(-Ie*9)),p.mandibula.quaternion.setFromAxisAngle(ye,Xe.abre-a.abertura),S.resp.value=(.5+.5*Et(N*(1.25+$e*.55)*kt*1.15))*(1+$e*.35)+se*.9,S.voz.value=se*(.6+.4*Et(N*41))+Qc(0,Et(N*.9)-.93)*4,!a.cuad&&p.humeroI)for(let[Ue,Ye]of[["I",1],["D",-1]]){let Fe=Et($+(Ye>0?Ai:0))*.1*$e+Et(N*.9+Ye)*.05;p["humero"+Ue].quaternion.setFromEuler(ne.set(-Ye*.05-Ye*se*.12,.1+Fe-se*.25,0,"ZYX")),p["antebrazo"+Ue].quaternion.setFromAxisAngle(ye,-.12-Fe*.6-se*.35),p["mano"+Ue].quaternion.setFromAxisAngle(ye,.18*Et(N*1.7+Ye*2)*(.4+se))}Xe.golpes.length=0,I.forEach((Ue,Ye)=>{_e(Ue,Ye,Be,$e,0),fe[Ye].golpe&&(Xe.golpes.push(fe[Ye].pos),Xe.vj-=.9)}),Xe.vj+=(-Xe.jig*210*kt-Xe.vj*9)*Ie,Xe.jig+=Xe.vj*Ie,S.temblor.value.set(0,0,Xe.jig*.55*u),S.toque.value.w*=or(-Ie*3.2),N>Xe.sigue&&(Xe.sigue=N+1.8+(Et(N*91.7)*.5+.5)**2*5,Xe.parp=1),Xe.parp=Qc(0,Xe.parp-Ie*5.2);let pt=Et(Ai*so(1,Xe.parp)),Ae=((N*.7|0)*37%7-3)*.035+Xe.mx*.12;for(let Ue of w){let Ye=Qc(pt,se*.3);C(Ue.sup,-Ai/2+0),Ue.sup.rotation.set(0,-(.36-.62*Ye),0),Ue.inf.rotation.set(Ai,-(.6-.5*Ye),0),Ue.globo.rotation.set(0,De*.12,Ae*Ue.s*0+Ae)}}function Z(me,Be=1){J.copy(me),h.worldToLocal(J),S.toque.value.set(J.x,J.y,J.z,Be);let $e=J.y>=0?-1:1;J.x<v.pelvis.x-.3*u?_t.forEach((se,Mt)=>{let ke=Ep(be[Mt].getWorldPosition(yn()).distanceTo(me));se.vy+=$e*3.2*Be*or(-ke*.5),se.vp+=1.1*Be*or(-ke*.5)}):J.x>v.cuello1.x&&yt.forEach(se=>{se.vy+=$e*1.6*Be,se.vp-=.8*Be}),Xe.vj-=1.1*Be}return an(.016,{fase:.1,mov:0}),an(.016,{fase:.1,mov:0}),{id:n,raiz:f,cuerpo:h,malla:y,marfil:M,ojos:w,piel:m,D:a,H:p,R0:v,E:u,alto:G,paso:k/U,pisadas:fe,est:Xe,mueve:an,toca:Z,capsulas:Le,azota(me=1){Xe.azote=me},mira(me){Xe.mira=me},cabeza:(me=yn())=>p.cabeza.getWorldPosition(me),punto(me,Be,$e=yn()){return $e.set(...Be).sub(v[me]).applyMatrix4(p[me].matrixWorld)},libera(){if(m.dispose(),x.dispose(),!(--t.usos>0)){for(let me of[r,o,s,l,c])me.dispose();for(let me of[s,l,c])me.image.close?.();tu.delete(n),nu.delete(n)}}}}var{sin:Up,cos:Pb,abs:Lb,min:Is,max:lo,exp:co,hypot:Ps,atan2:uo,random:Vi,PI:hh}=Math,Ls=Fi.clamp,oh=Fi.lerp,au=()=>new W,iu=au(),sh=au(),lh=au(),lr=au(),ch=hh*2,uh=(n,e)=>{let t=(e-n)%ch;return t>hh&&(t-=ch),t<-hh&&(t+=ch),t},Db=n=>n>13?.44:n>6?.6:.92;async function fh(n,e,t,i,a,{aniso:r=4}={}){let o=a.length,s=[0];for(let x=0;x<o;x++){let T=a[x],L=a[(x+1)%o];s.push(s[x]+Ps(L[0]-T[0],L[1]-T[1]))}let l=s[o],c=Math.ceil(l/.5),u=new Float32Array(c),f=new Float32Array(c);for(let x=0,T=0;x<c;x++){let L=x/c*l;for(;s[T+1]<L;)T++;let C=(L-s[T])/(s[T+1]-s[T]||1),A=a[T%o],I=a[(T+1)%o];u[x]=oh(A[0],I[0],C),f[x]=oh(A[1],I[1],C)}let h=lo(2,Math.round(i.length*.5));for(let x=0;x<3;x++)for(let T of[u,f]){let L=T.slice(),C=0;for(let A=-h;A<=h;A++)C+=L[(A+c)%c];for(let A=0;A<c;A++)T[A]=C/(2*h+1),C+=L[(A+h+1)%c]-L[(A-h+c)%c]}let d=(x,T)=>{let L=(T/l%1+1)%1*c,C=L|0,A=L-C;return x[C%c]*(1-A)+x[(C+1)%c]*A},p=await Promise.all(t.tallas.slice(0,t.n).map(()=>Np(i.id+"~",{aniso:r}))),v=Db(i.length),g=i.length,m=0,b=p.map((x,T)=>{let L=t.tallas[T],C=i.meat;T&&(m+=(L<.7?.42:g>13?1.12:.86)*g);let A=T?(T%2?1:-1)*(g>13?.2:.42)*g*(L<.7?1.25:.8+.4*Vi()):0;return x.raiz.scale.setScalar(L),x.raiz.rotation.order="YZX",n.add(x.raiz),{an:x,k:L,i:T,gap:m,s:0,lado:A,ladoA:A,fase:Vi(),mov:.8,rumbo:0,x:0,y:0,z:0,L:g*L,cad:v/Math.sqrt(L),come:0,comeM:0,ruge:-9,t0:Vi()*9,deuda:0,dt:0,manada:null,d:i,vis:!0}}),S=Is(...b.map(x=>x.cad*x.an.paso*x.k))*.8,y={d:i,m:t,ind:b,vel:S,s:Vi()*l,estado:"anda",t:0,dura:9+Vi()*14,largo:l,region:t.region,alto:0};y.alto=p[0].malla.geometry.boundingBox?.max.z||(p[0].malla.geometry.computeBoundingBox(),p[0].malla.geometry.boundingBox.max.z);for(let x of b)x.manada=y,x.alto=y.alto*x.k,x.s=y.s-x.gap,x.rumbo=null;function M(x,T){let L=d(u,x.s),C=d(f,x.s),A=lo(1.2,x.L*.22),I=d(u,x.s+A),P=d(f,x.s+A),R=d(u,x.s-A),D=d(f,x.s-A),F=I-R,G=P-D,k=Ps(F,G)||1;F/=k,G/=k,x.ladoA+=(x.lado*(1+.25*Up(y.s*.05+x.i*2.1))-x.ladoA)*(T?1-co(-T*.5):1),x.x=L-G*x.ladoA,x.z=C+F*x.ladoA;let U=uo(-G,F);x.rumbo===null&&(x.rumbo=U);let V=uh(x.rumbo,U),X=T?1-co(-T*(1.1+x.mov*1.6)):1;x.rumbo+=V*X;let J=uo(-(P-C),I-L),j=uo(-(C-D),L-R);x.giro=Ls(uh(j,J)*1.1,-.9,.9)*Is(1,x.mov*1.4);let K=lo(1,x.L*.24)*(i.legs===4?1:.5),le=Pb(x.rumbo),ye=-Up(x.rumbo),xe=e.altura(x.x,x.z),ne=e.altura(x.x+le*K,x.z+ye*K),fe=lo(xe,-1.7),ve=Ls(uo(lo(ne,-1.7)-fe,K),-.35,.35)*(i.legs===4?1:.35);x.y+=(fe-.02-x.y)*(T?1-co(-T*9):1),x.pen=oh(x.pen||0,ve,T?1-co(-T*4):1);let _e=x.an.raiz;_e.position.set(x.x,x.y,x.z),_e.rotation.set(0,x.rumbo,x.pen)}b.forEach(x=>M(x,0));function w(x,T,L,{noche:C=0,atento:A=null}={}){y.t+=x,y.t>y.dura&&(y.t=0,y.estado==="anda"?(y.estado="quieta",y.dura=7+Vi()*11):(y.estado="anda",y.dura=14+Vi()*20)),y.estado==="anda"&&(y.s+=S*x);for(let I of b){let P=y.s-I.gap-I.s,D=I.ruge>0?0:y.estado==="anda"?Ls(.8+P/(I.L*.6+1),0,1.2):P>I.L*.22?.7:0;I.mov+=(D-I.mov)*(1-co(-x*1.5)),!D&&I.mov<.05&&(I.mov=0);let F=x*I.cad*(I.mov>.01?.4+.6*I.mov:0);I.fase=(I.fase+F)%1,I.s+=F*I.an.paso*Is(1.1,I.mov)*I.k,(I.t0-=x)<0&&(I.t0=3.5+Vi()*6,I.comeM=I.mov<.05&&!i.meat&&Vi()<.72||i.id==="spinosaurus"&&I.mov<.05&&Vi()<.5?1:0),I.mov>.3&&(I.comeM=0),I.come+=(I.comeM-I.come)*(1-co(-x*1.6)),I.ruge>-5&&(I.ruge-=x),M(I,x);let G=I.x-T.x,k=I.y-T.y,U=I.z-T.z,V=Ps(G,k,U);if(I.D=V,I.vis=L(I.x,I.y+I.alto*.5,I.z,I.L*.75+I.alto*.6),I.an.raiz.visible=I.vis,!I.vis){I.dt=0;continue}I.dt+=x;let X=V>I.L*16?.066:V>I.L*8?.033:0;if(I.dt<X)continue;let J=2.3-I.ruge,j=I.ruge>0?Fi.smoothstep(J,.12,.55)*(1-Fi.smoothstep(J,1.55,2.25)):0;if(A&&Ps(A.x-I.x,A.z-I.z)<lo(14,I.L*2.4)&&I.come<.3){I.an.cabeza(lr);let le=uh(I.rumbo,uo(-(A.z-lr.z),A.x-lr.x));I.an.mira(Lb(le)<2?{x:Ls(le,-1,1),y:Ls(uo(A.y-lr.y,Ps(A.x-lr.x,A.z-lr.z))*.8,-.35,.4)}:null)}else I.an.mira(null);I.an.mueve(Is(.05,I.dt),{fase:I.fase,mov:Is(1,I.mov),ruge:j,come:I.come,giro:I.giro}),I.dt=0;let K=V<I.L*3+14;for(let le of I.an.ojos)le.o.visible!==K&&(le.o.visible=K);I.an.marfil.visible=V<I.L*9+20}}function _(x,T){let L=null;for(let C of b)if(C.vis&&(iu.set(C.x,C.y+C.alto*.5,C.z),!(x.distanceSqToPoint(iu)>(C.L*.75+C.alto+T(C.D))**2))){C.an.raiz.updateMatrixWorld(!0);for(let A of C.an.capsulas){iu.setFromMatrixPosition(A.a.matrixWorld),A.b?sh.setFromMatrixPosition(A.b.matrixWorld):sh.copy(A.punta).applyMatrix4(A.a.matrixWorld);let I=x.distanceSqToSegment(iu,sh,lh,lr),P=A.r*C.k*1.1+T(C.D);if(I<P*P){let R=lh.distanceTo(x.origin);(!L||R<L.t)&&(L={t:R,q:C,p:lh.clone()})}}}return L}return Object.assign(y,{actualiza:w,toca:_,lleva(x){y.s=x;for(let T of b)T.s=x-T.gap,T.rumbo=null,M(T,0)},ruge(x=b[0]){if(x.ruge<=0)return x.ruge=2.3,x.comeM=0,!0},libera(){for(let x of b)x.an.raiz.removeFromParent(),x.an.libera()}})}var ph={};qh(ph,{SILUETA:()=>fa,foliolo:()=>ho,hoja:()=>Hi,lamina:()=>bt,nervio:()=>Gi,palmeada:()=>fo,ramita:()=>Da});var Nb=([n,e])=>{let t=n/(n+e),i=ie(t,n)*ie(1-t,e);return a=>a<=0||a>=1?0:ie(a,n)*ie(1-a,e)/i},dh=n=>1-(n-xt(n));function bt(n,e,t,{fino:i=1}={}){let a=e.largo*(1+(t()-.5)*(e.varia??.25)),r=e.ancho*a/2,o=Nb(e.beta||[.9,1.2]),[s,l]=e.lobulos||[0,0],[c,u,f=0]=e.dientes||[0,0],h=Pe(3,Ge((e.pasos??8+s*5)*i)),d=Ge((e.cara??(i<.6?2:4))*Pe(1,ct(2.5,i))),p=(e.cae??.5)*(.7+.6*t()),v=e.pliegue??.18,g=(e.onda??.03)*a,m=t()*ge,b=t()*ge,S=e.copa||0,y=e.muesca||0,M=t(),w=e.clase??te.hoja,_=e.col||["#4d7a2c","#6b9a3a"],x=e.trans??.8,T=(C,A)=>{let I=o(H(.004,.996,C));return e.vaina&&(I=Pe(I,e.vaina*(1-C*1.5))),s&&(I*=1-l*ie(.5+.5*O(ge*(s*ie(C,.92)+(A<0?.12:0))),.8)*Nt(.03,.2,C)),c&&(I*=1-u*(1-dh(C*c))*(f?Nt(f,f+.12,C):1)),I},L=[[0,0,0]];for(let C=1;C<=h;C++){let A=p*((C-.5)/h)*ce*.5+(e.alza||0)*rt,[I,P]=L[C-1];L.push([I+O(A)*a/h,P-E(A)*a/h,A])}n.parche(d,h,(C,A)=>{let I=C*2-1,P=Ge(A*h),[R,D,F]=L[P],G=r*T(A,I),k=I*G,U=Zt(I),V=v*U*G+S*U*U*G+g*E(A*9+m+I*2)*U+g*.6*E(A*17+b)*U*I,X=y?y*a*Qa(-ie(I/.35,2))*Nt(.75,1,A):0;return[k,R-X+E(F)*V,D+O(F)*V]},{dat:[w,x,e.brillo??.45,M],col:e.pinta?(C,A)=>e.pinta(C*2-1,A,M):(C,A)=>We(_,Me(A*.8+(M-.5)*.5+.12)),uv:(C,A)=>[C,A]})}var fa={arce:{nervios:["mano",42],contorno:[[0,1],[3,.87],[5.6,.79],[9.5,.75],[14.5,.77],[15.5,.64],[18.5,.46],[24,.53],[28,.63],[30,.71],[34.5,.73],[38.5,.84],[43,1],[46.5,.85],[50,.78],[55,.79],[57,.66],[60,.53],[64,.44],[73,.52],[82,.64],[88,.5],[100,.42],[116,.32],[134,.21],[152,.1],[168,.02]]},ginkgo:{nervios:["abanico",.6],contorno:[[0,.56],[2.4,.8],[5,.95],[11,1],[18,.975],[25,1],[32,.965],[39,.975],[46,.94],[53,.91],[59,.85],[64,.74],[68,.52],[71,.3],[73,.02]]},girasol:{nervios:["mano",38],dientes:[30,.045],contorno:[[0,1],[5,.92],[12,.84],[22,.77],[35,.72],[50,.68],[68,.62],[88,.55],[108,.49],[128,.45],[146,.43],[158,.38],[167,.22],[175,.04]]},calabaza:{nervios:["mano",58],dientes:[40,.05],contorno:[[0,1],[9,.93],[18,.83],[27,.76],[34,.77],[44,.86],[56,.93],[67,.87],[78,.75],[86,.68],[95,.69],[106,.74],[118,.75],[131,.69],[145,.6],[157,.46],[167,.24],[175,.05]]},maracuya:{nervios:["mano",58],dientes:[70,.05],contorno:[[0,1],[7,.9],[15,.72],[22,.57],[29,.5],[36,.55],[44,.71],[52,.86],[58,.93],[64,.84],[73,.63],[84,.43],[98,.31],[116,.23],[138,.15],[158,.07],[172,.02]]},alcatraz:{nervios:["arco"],contorno:[[0,1],[4,.93],[10,.85],[18,.77],[28,.69],[40,.6],[55,.52],[72,.46],[92,.43],[112,.44],[130,.49],[144,.55],[154,.56],[162,.47],[169,.27],[175,.05]]}};function fo(n,e,t,{fino:i=1}={}){let a=e.largo*(1+(t()-.5)*(e.varia??.2)),r=e.polar,o=t(),s=(r.abre??165)*rt,l=r.contorno&&(i<.6?r.contorno.filter((w,_,x)=>!(_%2)||_===x.length-1):r.contorno),c=l?l.length-1:0,u=l?2*c*Pe(1,Ge(i*(r.dientes?5:3)/1.6)):Ge((r.pasos??60)*i),f=i<.6?2:i>=2?9:4,[h,d=0]=r.nervios||[],p=(r.lobulos||[]).map(([w,_,x])=>[w*rt,_,x*rt]),v=e.cae??.4,g=(e.onda??.03)*a,m=t()*ge,b=e.col||["#4d7a2c","#6b9a3a"],S=w=>{if(r.radio)return r.radio(w);let _=r.fondo??.28;for(let[x,T,L]of p){let C=Zt(w-x)/L;if(C<1){let A=T*(1-(r.agudo??.62)*ie(C,r.filo??.8));r.dientes&&(A*=1-r.dientes[1]*(1-dh(C*r.dientes[0]))),_=Pe(_,A)}}return _},y=w=>{let _=w*2-1,x=Zt(_)*c,T=ct(c-1,xt(x)),L=x-T,C=H(l[T][0],l[T+1][0],L),A=r.dientes?1-r.dientes[1]*(1-dh(C/180*r.dientes[0]))*Nt(2,9,C):1;return[ep(_)*C*rt,H(l[T][1],l[T+1][1],L)*A]},M=w=>{if(!p.length)return w/s*.5+.5;let _=p[0];for(let x of p)Zt(w-x[0])/x[2]<Zt(w-_[0])/_[2]&&(_=x);return Me((w-_[0])/_[2],-1,1)*.5+.5};n.parche(u,f,(w,_)=>{let[x,T]=l?y(w):[H(-s,s,w)],L=(l?T:S(x))*a,C=_*L,A=E(x)*C,I=O(x)*C,P=(r.copa||0)*_*_*L*.5-v*.35*a*ie(C/a,2)+g*E(x*7+m)*_*_;return[A,I,P]},{voltea:!0,dat:[h?te[h]:e.clase??te.hoja,e.trans??.85,e.brillo??.4,h==="mano"?d/90:h?d:o],col:e.pinta?(w,_)=>e.pinta(w*2-1,_,o):(w,_)=>We(b,Me(_*.7+(o-.5)*.5+.15)),uv:h?(w,_)=>{let[x,T]=l?y(w):[H(-s,s,w)],L=_*(l?T:S(x));return[.5+.45*E(x)*L,.5+.45*O(x)*L]}:(w,_)=>[M(H(-s,s,w)),_]})}var ru=!1;function ho(n,e,t,i,a,r,o,s=te.hoja,l=0){if(ru&&i>0){let d=ot([E(t),O(t),.1+l]),p=o,v=()=>p=(p*7.13+.37)%1;return s===te.aguja?n.tubo([0,.3,.75,1].map(g=>[e[0]+d[0]*i*g,e[1]+d[1]*i*g,e[2]+(d[2]*g-.1*g*g)*i,a*[.5,1,.75,.05][Ge(g*3.2)>2?3:Ge(g*3)]]),5,{col:r,dat:[s,.4,.5,o]}):n.con(de(e,d),()=>bt(n,{largo:i,ancho:a*2.1/i,beta:[.6,.72],cae:.14,pliegue:.22,pasos:7,cara:4,varia:.04,col:[r,r.map(g=>g*1.25)],trans:.8,brillo:.35},v))}let c=[E(t),O(t)],u=[c[1],-c[0]],f=n.m.elements,h=n.n;for(let[d,p,v,g,m]of[[0,0,0,.5,0],[a,i*.45,l*i,1,.45],[-a,i*.45,l*i,0,.45],[0,i,l*i*.7,.5,1]]){let b=e[0]+u[0]*d+c[0]*p,S=e[1]+u[1]*d+c[1]*p,y=e[2]+v;n.pos.push(f[0]*b+f[4]*S+f[8]*y+f[12],f[1]*b+f[5]*S+f[9]*y+f[13],f[2]*b+f[6]*S+f[10]*y+f[14]);let M=[u[0]*(g-.5)*.7,u[1]*(g-.5)*.7,1],w=f[0]*M[0]+f[4]*M[1]+f[8]*M[2],_=f[1]*M[0]+f[5]*M[1]+f[9]*M[2],x=f[2]*M[0]+f[6]*M[1]+f[10]*M[2],T=1/(Gt(w,_,x)||1);n.nor.push(w*T,_*T,x*T),n.uv.push(g,m),n.col.push(...r),n.dat.push(s,.8,.35,o),n.ver.push(n.verticilo)}n.idx.push(h,h+1,h+2,h+1,h+3,h+2)}var Gi=(n,e,t,i,a={})=>n.tubo([[0,0,0,t],[0,e*.5,a.arco||0,t*.7],[0,e,(a.arco||0)*.6,t*.25]],a.lados||5,{col:i,dat:[te.tallo,.2,.3,.5]});function Hi(n,e,t,i={}){ru=(i.fino??1)>=2,Ub(n,e,t,i),ru=!1}var Fp=(n,e,t,i,a)=>ru&&n.tubo([[...e,i],[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2+(t[2]?-t[2]*.25:0),i*.75],[...t,i*.3]],5,{col:a,dat:[te.tallo,.2,.3,.5]});function Ub(n,e,t,i={}){let a=e.nervio||"#7d9050",r=(e.peciolo??.12)*e.largo,o=(e.tallito||0)*e.largo;r>0&&!e.sinPeciolo&&Gi(n,(r+o)*1.04,e.largo*(e.grueso??.012),a,{lados:4}),n.con(de([0,r,0]),()=>{switch(e.tipo){case"propia":return e.dibuja(n,e,t,i);case"palmeada":return fo(n,e,t,i);case"pinnada":{let s=e.foliolos,l=e.largo,c={...e,tipo:"simple",...e.folio||{},varia:.15};Gi(n,l*.98,l*.009,a);for(let u=0;u<s;u++)for(let f of[-1,1]){let h=(u+.9+(f>0&&e.alterna||0))/(s+.6),d=(e.silueta?e.silueta(h):.75+.25*E(h*ce))*(e.folio?.largo??.3)*l;n.con(de([0,h*l,0],[f*E((e.abre??62)*rt),O((e.abre??62)*rt),.05+.1*t()],0,1),()=>bt(n,{...c,largo:d},t,i))}e.par||n.con(de([0,l*.97,0]),()=>bt(n,{...c,largo:(e.folio?.largo??.3)*l*1.05},t,i));return}case"bipinnada":{let s=e.foliolos,l=e.folio?.n??18,c=e.largo,u=e.col||["#4d7a2c","#6b9a3a"];Gi(n,c,c*.008,a);for(let f=0;f<s;f++)for(let h of[-1,1]){let d=(f+.7)/(s+.2),p=c*(e.folio?.largo??.3)*(.62+.38*E(ie(d,.8)*ce)),v=h*H(78,28,d)*rt,g=t();Fp(n,[0,d*c,0],[E(v)*p,d*c+O(v)*p,-.1*p],c*.0042,a);for(let m=0;m<l;m++)for(let b of[-1,1]){let S=(m+.5)/l,y=[E(v)*p*S,d*c+O(v)*p*S,-.1*p*S*S];ho(n,y,v+b*62*rt,p*(e.folio?.talla??.13)*(1-.45*S*S),p*.024,We(u,Me(.2+g*.5+S*.3)),g)}}return}case"digitada":{let s=e.foliolos,l={...e,...e.folio||{},tipo:"simple",varia:.1};for(let c=0;c<s;c++){let u=H(-1,1,s>1?c/(s-1):.5)*(e.abre??125)*rt;n.con(de([0,u?0:o,0],[E(u),O(u),.1],0,1),()=>bt(n,{...l,largo:e.largo*H(1,.62,Zt(u)/(130*rt))},t,i))}return}case"fronda":{let s=e.pinnas,l=e.largo,c=e.folio?.n??14,u=e.col||["#41702a","#76a13d"],f=e.silueta||(h=>ie(E(ce*ie(Me(h*.93+.07),.62)),.75));Gi(n,l,l*.008,a,{arco:0});for(let h=0;h<s;h++)for(let d of[-1,1]){let p=(h+.4+(d>0?.25:0))/(s+.4),v=l*e.ancho*.5*f(p),g=d*H(e.abre??84,40,ie(p,2.5))*rt,m=t();if(!c){ho(n,[0,p*l,0],g,v,l/s*(e.folio?.ancho??.42),We(u,Me(.15+m*.6+p*.2)),m,te.hoja,.05);continue}Fp(n,[0,p*l,0],[E(g)*v,p*l+O(g)*v,0],l*.0036,a);for(let b=0;b<c;b++)for(let S of[-1,1]){let y=(b+.35)/c,M=[E(g)*v*y,p*l+O(g)*v*y,.03*v*E(y*3)];ho(n,M,g+S*H(72,48,y)*rt,(l/s*.62+v*.02)*ie(1-y,.55),v/c*.46,We(u,Me(.12+m*.5+y*.35)),m)}}return}case"agujas":{let s=e.n,l=e.col||["#2f5a2c","#5f8a3f"],c=e.largo*(e.grueso??.012);if(e.filas){Gi(n,e.largo,e.largo*.009,a);for(let u=0;u<s;u++)for(let f of[-1,1]){let h=(u+.5)/s,d=e.largo*e.ancho*.5*ie(E(ce*Me(h*.9+.06)),.45)*(.9+.2*t());ho(n,[0,h*e.largo,0],f*(e.abre??64)*rt,d,c,We(l,Me(.2+t()*.6)),t(),te.aguja,t()*.15)}}else for(let u=0;u<s;u++){let f=(t()-.5)*2*(e.abre??70)*rt,h=e.largo*(.8+.3*t());ho(n,[0,0,0],f,h*H(1,.85,Zt(f)),c,We(l,Me(t())),t(),te.aguja,(t()-.3)*.5)}return}default:return bt(n,e,t,i)}})}function Da(n,e,t,{desnuda:i=!1,extra:a}={}){let r=e.ramita,o=r.hojas??12,s=r.madera||"#6a5a41",l=r.zig??.03,c=r.eje??.86,u=[],f=(t()-.5)*(r.arco??.12);for(let g=0;g<=6;g++){let m=g/6;u.push([f*E(m*ce*.5)+l*(g%2?1:-1)*m,m*c,0,H(r.grueso??.011,.003,m)])}let h=g=>{let m=Me(g)*6,b=ct(5,xt(m)),S=m-b;return[0,1,2].map(y=>H(u[b][y],u[b+1][y],S))};r.sinEje||n.tubo(u,5,{col:(g,m)=>Jt(s,e.hoja.nervio||"#7d9050",m*.6),dat:[te.tallo,0,.25,.5]});let d=r.laterales??4,p=[[h,c,0]];for(let g=0;g<d;g++){let m=H(.12,.72,(g+t()*.5)/d),b=g%2?1:-1,S=b*H(58,38,m)*rt,y=H(.42,.2,m)*(r.lateral??1)*(.85+.3*t()),M=h(m),w=[0,.33,.66,1].map(x=>[M[0]+E(S*(1-x*.3))*y*x,M[1]+O(S*(1-x*.3))*y*x,(t()-.5)*.05*x,H(.006,.0022,x)]);n.tubo(w,4,{col:s,dat:[te.tallo,0,.25,.5]});let _=x=>{let T=Me(x)*3,L=ct(2,xt(T));return[0,1,2].map(C=>H(w[L][C],w[L+1][C],T-L))};p.push([_,y,S]);for(let x=0;x<(r.sub??2);x++){let T=H(.3,.8,(x+t()*.6)/(r.sub??2)),L=S+(x%2?1:-1)*H(30,48,t())*rt,C=y*H(.5,.34,T)*(.8+.4*t()),A=_(T),I=(t()-.4)*.12,P=[A[0]+E(L)*C,A[1]+O(L)*C,A[2]+I];n.tubo([[...A,.0032],[...P,.0014]],3,{col:s,dat:[te.tallo,0,.25,.5]}),p.push([R=>[0,1,2].map(D=>H(A[D],P[D],R)),C,L])}}if(a&&a(n,p,t),i)return n;let v=p.reduce((g,m)=>g+m[1],0);for(let[g,m,b]of p){let S=Pe(2,Ge(o*m/v));for(let y=0;y<S;y++){let M=r.punta?H(r.punta,1,(y+.5)/S):(y+.6)/(S+.1),w=g(M),_=r.filo==="opuesta"?[-1,1]:[y%2?1:-1];for(let x of _){let T=y===S-1&&r.filo!=="opuesta",L=b+(T?0:x*H(r.angulo??62,30,M*M)*rt)+(t()-.5)*.45,C=(r.talla??.3)*H(1,.72,M)*(.85+.3*t());n.con(de([w[0],w[1],w[2]+(t()-.3)*.03],[E(L),O(L),(t()-.25)*(r.fondo??.7)],(t()-.5)*(r.tuerce??.9),C/e.hoja.largo),()=>Hi(n,e.hoja,t,{fino:r.fino??(o>60?.5:.7)}))}}}return n}var da={abedul:[.57,.6,.72,.07],aguacate:[.7,.69,.9,.07],ahuehuete:[.74,.78,.97,.6],araucaria:[.61,.67,.81,.17],araucarioxilon:[.63,.69,.85,.13],arborescente:[.47,.47,.4,.36],arce:[.72,.7,.94,.26],baobab:[.69,.78,.78,.15],braquifilum:[.59,.65,.78,.07],bugambilia:[.6,.6,.75,.07],cacao:[.47,.49,.63,.07],ceiba:[.59,.61,.77,.28],cerezo:[.65,.64,.82,.07],cicada:[.34,.35,.4,.51],cicadeoidea:[.43,.42,.4,.56],colorin:[.64,.62,.82,.07],conifera:[.71,.72,.9,.11],dicroidium:[.82,.82,1.03,.07],driofilum:[.72,.71,.92,.07],encino:[.62,.63,.78,.14],framboyan:[.71,.73,.88,.07],ginkgo:[.68,.69,.92,.17],helecho:[.48,.47,.4,.36],hibisco:[.49,.48,.61,.07],jacaranda:[.8,.81,.96,.14],lepidopteris:[.52,.51,.4,.6],magnolia:[.71,.69,.9,.07],maguey:[1.64,1.49,1.75,.6],maiz:[.69,.67,.4,.6],mangle:[.64,.62,.8,.07],mango:[.68,.67,.85,.38],manzano:[.65,.65,.81,.07],metasequoia:[.58,.6,.78,.28],naranjo:[.61,.59,.75,.07],neocalamites:[.52,.55,.65,.15],nochebuena:[.61,.6,.72,.07],nopal:[.7,.78,.81,.6],oyamel:[.75,.74,.93,.36],palma:[.53,.52,.4,.56],pasiflora:[.58,.58,.72,.07],pino:[.53,.61,.75,.07],platano:[.56,.57,.4,.6],platanoide:[.63,.64,.85,.11],pterophyllum:[.39,.39,.4,.6],rosa:[.51,.52,.62,.07],sabalites:[.46,.45,.4,.6],saguaro:[1.49,1.37,1.55,.55],sauce:[.74,.76,.86,.07],secuoya:[.66,.67,.89,.5],weichselia:[.54,.51,.4,.6],wielandiella:[.95,1.15,.79,.52],williamsonia:[.41,.41,.4,.6]};var Na={encino:{alto:14,semilla:3,tronco:{radio:.42,punta:.012,curva:.05,raiz:{sube:1,fuera:.5,lobulos:5}},corteza:{tipo:"fisurada",col:["#3b342c","#8d8273","#a59c8b"],celdas:11,talla:1.2,liquen:.6},copa:{perfil:"domo",radio:7.2,base:.24,lobulos:20,lobulo:.9,puntos:1700,finura:44,horqueta:{n:4,desde:.75,abre:48}},hoja:{tipo:"simple",largo:.11,ancho:.62,beta:[.92,.46],dientes:[11,.13,.42],pasos:22,cae:.3,pliegue:-.12,onda:.035,col:["#33481f","#61763a"],brillo:.5,trans:.7,nervio:"#7f8f4a"},ramita:{hojas:105,talla:.135,laterales:8,madera:"#5d5143"},follaje:{carta:1.3,cada:.4,madera:.1,max:2300},caduca:!0,otono:["#b0702a","#8a4a20"]},ceiba:{alto:32,semilla:5,tronco:{radio:1.15,punta:.02,curva:.02,raiz:{sube:1.9,fuera:1.5,lobulos:6,filo:3}},corteza:{tipo:"lisa",col:["#5e5a4e","#8f8c7e","#a7a595"],talla:2.2,liquen:.35},copa:{perfil:"parasol",radio:15,base:.56,lobulos:16,chato:.5,puntos:1500,finura:34,horqueta:{n:5,desde:.86,abre:62}},hoja:{tipo:"digitada",largo:.2,ancho:.27,foliolos:7,beta:[1,1.15],peciolo:.9,col:["#33611f","#6b9a37"],brillo:.45,trans:.85},ramita:{hojas:60,talla:.143,laterales:7,madera:"#7a7666",punta:.3},follaje:{carta:2,cada:.6,madera:.24,max:2300},caduca:!0,otono:["#b99a35","#8f7a2a"]},pino:{alto:26,semilla:7,tronco:{radio:.42,conicidad:.8,curva:.03,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"placas",col:["#2c2019","#8a5c3e","#a77c58"],celdas:6,razon:.55,talla:1.3},eje:{ramas:88,verticilo:5,base:.3,junta:.95,angulo:[88,34],largo:n=>.2*Math.pow(1-n,.62)*Math.min(1,.55+n*3),cae:.18,alza:.55,ramillas:9,ancho:.34,abre:48,falta:.25,desnuda:.38,fofo:.5},hoja:{tipo:"agujas",largo:.24,n:26,abre:74,grueso:.011,col:["#2c5228","#6d9446"],peciolo:0},ramita:{hojas:22,talla:.3,laterales:6,sub:1,madera:"#6d4c33",punta:.45,angulo:46},follaje:{carta:1.35,cada:.62,max:1900,sombra:.36,pasa:[1.1,1.15,.5]}},ahuehuete:{alto:24,semilla:9,tronco:{radio:1.5,punta:.012,curva:.03,acanala:.5,raiz:{sube:1.3,fuera:.62,lobulos:9,filo:1.4}},corteza:{tipo:"fibrosa",col:["#33241b","#7a5b45","#978472"],celdas:9,talla:1.5,liquen:.4},copa:{perfil:"domo",radio:11,base:.2,lobulos:18,chato:.8,puntos:1900,finura:46,horqueta:{n:6,desde:.72,abre:42},sube:.2},hoja:{tipo:"agujas",filas:!0,largo:.12,ancho:.34,n:26,abre:62,grueso:.028,col:["#3a6326","#7ba043"],peciolo:0},ramita:{hojas:120,talla:.2,laterales:9,sub:3,madera:"#6b4c36",angulo:46},follaje:{carta:1.7,cada:.5,madera:.2,max:2700,cuelga:.5,sube:-.35},caduca:!0,otono:["#a8652b","#7f4420"]},jacaranda:{alto:12,semilla:12,tronco:{radio:.27,punta:.012,curva:.12,raiz:{sube:.8,fuera:.4,lobulos:5}},corteza:{tipo:"fisurada",col:["#4a4137","#9a8d7b","#b0a794"],celdas:13,talla:.9,liquen:.3},copa:{perfil:"domo",radio:6,base:.34,lobulos:12,chato:.6,puntos:1100,finura:40,horqueta:{n:3,desde:.72,abre:46}},hoja:{tipo:"bipinnada",largo:.38,foliolos:9,folio:{n:11,largo:.3,talla:.15},col:["#3d6b25","#79a843"],peciolo:.06},ramita:{hojas:13,talla:.46,laterales:4,sub:0,madera:"#6f6555",angulo:58,fondo:.5},follaje:{carta:1.25,cada:.45,madera:.07,max:1900},caduca:!0,otono:["#c7a53a","#a8862c"]},palma:{alto:13,semilla:14,tronco:{alto:9.5,radio:.19,punta:.72,curva:.16,raiz:{sube:1.1,fuera:.55,lobulos:1}},corteza:{tipo:"anillos",col:["#4f4639","#8b7f6c","#a0957f"],celdas:6,talla:.75},roseta:{hojas:30,angulo:[4,122],largo:4.8,ancho:.34,arco:1.1,pliegue:.5,corona:.05,vence:.9,angosta:.5,secas:.1},hoja:{tipo:"pinnada",largo:1,foliolos:44,folio:{largo:.2,ancho:.075,beta:[.5,.75],cara:2,pasos:4,pliegue:.3},abre:58,silueta:n=>Math.pow(Math.sin(Math.PI*Math.pow(n*.94+.05,.75)),.55),clase:te.paralela,col:["#46702a","#93b04a"],nervio:"#a8a45c",trans:.8,brillo:.6}},helecho:{alto:6,semilla:16,tronco:{alto:4,radio:.13,punta:.9,curva:.08,raiz:{sube:1.4,fuera:.9,lobulos:1}},corteza:{tipo:"bases",col:["#2a2018","#6d5641","#7d6a50"],celdas:5,razon:.8,talla:.5},roseta:{hojas:24,angulo:[14,100],largo:2.9,ancho:.42,arco:1,pliegue:.12,corona:.1,vence:.3,angosta:.62,secas:.12},hoja:{tipo:"fronda",largo:1,ancho:.42,pinnas:26,folio:{n:15},col:["#35642a","#7fae42"],nervio:"#5d5a2c"}},secuoya:{alto:62,semilla:18,tronco:{radio:2.6,conicidad:.72,curva:.01,acanala:.25,raiz:{sube:1.2,fuera:.45,lobulos:8,filo:1.3}},corteza:{tipo:"fibrosa",col:["#33170f","#9c5533","#b67a52"],celdas:7,talla:3},eje:{ramas:130,base:.36,junta:1,angulo:[98,40],largo:n=>.125*Math.pow(1-n,.42)*Math.min(1,.5+n*3),cae:.3,alza:.7,ramillas:12,ancho:.45,abre:50,falta:.15,desnuda:.35,fofo:.8,robusta:.028},hoja:{tipo:"agujas",filas:!0,largo:.1,ancho:.24,n:30,abre:40,grueso:.05,col:["#2f5a34","#6a8f4c"],peciolo:0},ramita:{hojas:130,talla:.17,laterales:9,sub:3,madera:"#7b4a32",angulo:40},follaje:{carta:2.7,cada:1.25,max:1900,sombra:.34}},sauce:{alto:13,semilla:20,tronco:{radio:.45,punta:.012,curva:.12,raiz:{sube:.9,fuera:.45,lobulos:5}},corteza:{tipo:"fisurada",col:["#3f3629","#8c7d64","#a2957c"],celdas:9,talla:1.1,liquen:.4},copa:{perfil:"domo",radio:6.4,base:.34,lobulos:12,puntos:1e3,finura:38,horqueta:{n:4,desde:.75,abre:42}},hoja:{tipo:"simple",largo:.13,ancho:.13,beta:[.9,1.2],cae:.7,col:["#5a7d34","#9dba5b"],brillo:.35,trans:.85},ramita:{hojas:90,talla:.12,laterales:7,lateral:1.25,sub:1,madera:"#a3924e",angulo:34,eje:.95},follaje:{carta:2.6,proporcion:.55,cada:.36,madera:.08,max:1900,sube:-2.6,afuera:.5,revuelto:.35,cuelga:.2,mete:.02},caduca:!0,otono:["#d6bd3f","#b89a34"]},araucaria:{alto:30,semilla:22,tronco:{radio:.6,conicidad:.42,curva:.01,raiz:{sube:.9,fuera:.4,lobulos:6}},corteza:{tipo:"placas",col:["#2b2622","#7b6f62","#90877a"],celdas:7,razon:.8,talla:1.4,liquen:.5},eje:{ramas:66,verticilo:6,base:.5,junta:.9,angulo:[100,30],largo:n=>.25*Math.pow(1-n,.38),cae:.35,alza:1.1,ramillas:9,ancho:.26,abre:42,desnuda:.42,fofo:.7},hoja:{tipo:"agujas",filas:!0,largo:.1,ancho:.42,n:18,abre:48,grueso:.12,col:["#24482a","#517a3a"],peciolo:0},ramita:{hojas:60,talla:.26,laterales:7,madera:"#4c5a34",angulo:40,grueso:.02},follaje:{carta:1.7,cada:.6,max:1700,sombra:.36,pasa:[1.05,1.1,.5]}},helechito:{alto:.7,semilla:31,rigidez:.05,roseta:{hojas:15,angulo:[16,84],largo:.85,ancho:.4,arco:.75,pliegue:.12,vence:.3,angosta:.6,pasos:[5,3,2]},hoja:{tipo:"fronda",largo:1,ancho:.4,pinnas:22,folio:{n:11},col:["#37622a","#86ad48"],nervio:"#6d6a34"}},cola:{alto:1.3,semilla:33,rigidez:.05,mata:{n:11,radio:.55,alto:1.3,ancho:.26,abre:8,dibujos:2,cruce:2,dibuja(n,e,t){let a=["#3f6a35","#7fa351"];n.tubo([0,.25,.5,.75,1].map(r=>[.012*E(r*4+t),r*.98,0,H(.013,.003,r)]),6,{col:(r,o)=>We(["#6f8a45","#8fae5b"],o),dat:[te.tallo,.2,.4,.5]});for(let r=1;r<13;r++){let o=ie(r/13,.9)*.95,s=.125*ie(E(ce*ct(1,r/13+.12)),.6)*(t?.8:1);n.torno(6,3,l=>[.0135*(1-o*.7)*(1+.35*E(l*ce)),o-.006+l*.016],{col:"#4d4a2c",dat:[te.tallo,0,.3,.5]});for(let l=0;l<13;l++){let c=l/13*ge+r,u=s*(.8+.4*e());n.tubo([[0,o,0,.0028],[O(c)*u*.6,o+u*.3,E(c)*u*.6,.0022],[O(c)*u,o+u*.75,E(c)*u,8e-4]],3,{col:We(a,e()),dat:[te.aguja,.5,.35,e()]})}}}},hoja:{}},hierba:{alto:.42,semilla:35,rigidez:.12,mata:{n:9,radio:.3,alto:.42,ancho:.7,abre:26,dibujos:2,cruce:1,sombra:.35,dibuja(n,e){for(let t=0;t<34;t++){let i=(e()-.5)*.36,a=(e()-.5)*1.1;n.con(de([i,0,(e()-.5)*.1],[E(a)*.6,1,(e()-.5)*.4],(e()-.5)*2),()=>bt(n,{largo:H(.45,.95,e()),ancho:.03,beta:[.25,.8],cae:.55,col:["#3f5a22","#8ba04a"],clase:te.paralela,trans:.8,pasos:5,cara:1,varia:0},e))}}},hoja:{}}};for(let n in da)Na[n]&&(Na[n].lejos=da[n]);var xh={};qh(xh,{FLORES:()=>Bp,carta:()=>po,dibujaFlor:()=>su});var zp=new W,mh=new W,gh=new W;function vh(n,e,t=0,i=0,a=1,r=0){let o=O(n),s=E(n),l=O(e),c=E(e);mh.set(o*c,l,s*c),gh.set(-o*l,c,-s*l),zp.crossVectors(mh,gh);let u=new st().makeBasis(zp,mh,gh);return r&&u.multiply(new st().makeRotationY(r)),u.scale(new W(a,a,a)).setPosition(o*t,i,s*t)}var ft=({base:n,punta:e,garganta:t,veta:i,pecas:a,orilla:r})=>{let[o,s]=[n,e||n].map(bn),l=t&&bn(t),c=r&&bn(r),u=a&&bn(a);return(f,h,d)=>{let p=ou(o,s,Nt(.05,.95,h));return l&&(p=ou(l,p,Nt(.06,.38,h+.1*Math.abs(f)))),c&&(p=ou(p,c,Nt(.72,1,Pe(Math.abs(f),h*.98)))),i&&(p=p.map(v=>v*(1-i*ie(.5+.5*O(f*22),3)*(1-h)))),u&&Math.sin(f*31+d*9)*Math.sin(h*37+d*5)>.72&&h<.7&&(p=ou(p,u,.8)),p.map(v=>v*(.93+.14*d))}},ou=(n,e,t)=>[0,1,2].map(i=>H(n[i],e[i],t));function Op(n,e,t,{abre:i=1,fino:a=1,sinPie:r=!1}={}){let o=(u,f)=>{let h=n.verticilo;n.verticilo=u,f(),n.verticilo=h},s=a<=.32,l=e.pie;if(l&&!r&&o(0,()=>n.tubo([[0,-l.largo,0,l.grueso??.02],[0,-l.largo*.3,0,(l.grueso??.02)*.9],[0,0,0,(l.grueso??.02)*1.5]],7,{col:l.col||"#6f8a45",dat:[te.tallo,.2,.35,.5]})),e.receptaculo){let u=e.receptaculo;o(u.v??0,()=>n.torno(14,6,f=>[u.r*E(ce*H(.08,.94,f))*(1+(u.panza||0)*(1-f)),(u.y??-.02)+u.alto*f],{col:u.col||"#7d9a4e",dat:[te.tallo,.2,.35,.5]}))}let c=(u,f,h)=>{a<=.6&&u.espiral&&u.n>24&&(u={...u,n:Math.round(u.n*.5),ancho:u.ancho*1.28});let d=u.n*(u.vueltas??1);o(f,()=>{for(let p=0;p<d;p++){let v=d>1?p/(d-1):1,g=Math.floor(p/u.n),m=u.espiral?p*nt:p/u.n*ge+g*ce/u.n+(u.giro||0)*rt+(t()-.5)*(u.suelto??.06),b=Array.isArray(u.abre)?H(u.abre[0],u.abre[1],u.espiral?v:(u.vueltas??1)>1?g/(u.vueltas-1):1):u.abre,S=H(u.cierra??4,b,i)*rt+(t()-.5)*.08,y=Array.isArray(u.talla)?H(u.talla[0],u.talla[1],u.espiral?v:(u.vueltas??1)>1?g/(u.vueltas-1):1):u.talla??1,M=Array.isArray(u.radio)?H(u.radio[0],u.radio[1],v):u.radio??.02,w=(u.sube??0)+(u.escalon??0)*(1-v),_=u.colores?u.colores[p%u.colores.length]:null;n.con(vh(m,S,M,w,y,(u.tuerce??0)*rt+(t()-.5)*(u.baila??.12)),()=>(u.forma||bt)(n,{clase:u.clase??te.petalo,trans:u.trans??.75,brillo:u.brillo??.25,varia:u.varia??.06,pliegue:.05,...u,...s?{cara:ct(2,u.cara??2),pasos:ct(8,u.pasos??8)}:0,cae:H(u.caeCerrada??-.35,u.cae??.3,i),pinta:_?ft(_):u.pinta,abre:void 0,radio:void 0,talla:void 0},t,{fino:a}))}})};if(e.sepalos&&c({clase:te.hoja,trans:.4,brillo:.3,cara:3,pasos:5,...e.sepalos},1),e.tubo){let u=e.tubo;o(2,()=>n.torno(u.lados??20,u.pasos??9,f=>[H(u.radio,u.boca,ie(f,u.curva??2))*H(.75,1,i),u.largo*f],{col:u.pinta?(f,h)=>u.pinta(f*2-1,h,.5):u.col,dat:[te.petalo,.75,.25,.5]}))}for(let u of[].concat(e.petalos||[]))c(u,2);if(e.disco){let u=e.disco,f=Math.round(u.n*(s?.24:a<.6?.45:1));o(u.v??3,()=>{n.torno(24,5,h=>[u.radio*E(h*ce*.5)*1,(u.sube??0)+u.alto*O(h*ce*.5)-.012],{col:u.fondo||u.col[0],dat:[te.tallo,0,.2,.5],voltea:!0});for(let h=0;h<f;h++){let d=Pt((h+.5)/f),p=h*nt,v=(u.sube??0)+u.alto*Pt(Pe(0,1-d*d)),g=We(u.col,Me(d+(t()-.5)*.12)),m=(u.talla??.03)*H(.75,1.1,d),b=[O(p)*d*u.radio,v,E(p)*d*u.radio],S=[b[0]*.4,m*1.6,b[2]*.4];n.tubo([[...b,m*.42],[b[0]+S[0]*.5,b[1]+S[1]*.6,b[2]+S[2]*.5,m*.5],[b[0]+S[0]*.8,b[1]+S[1],b[2]+S[2]*.8,m*.12]],s?3:a<.6?4:5,{col:g,dat:[te.polen,.2,.2,t()]})}})}if(e.columna&&o(3,()=>n.torno(16,8,u=>[H(e.columna.r,e.columna.boca,u*u),e.columna.alto*u],{col:e.columna.col,dat:[te.petalo,.5,.3,.5]})),e.estambres){let u={...e.estambres,n:Math.ceil(e.estambres.n*(s?.16:a<=.6?.34:a<.85?.62:1))},f=u.antera||{};o(3,()=>{for(let h=0;h<u.n;h++){let d=u.n>1?h/(u.n-1):.5,p=u.espiral?h*nt:h/u.n*ge+(u.giro||0)*rt,v=H(3,Array.isArray(u.abre)?H(u.abre[0],u.abre[1],t()):u.abre??25,H(.35,1,i))*rt,g=u.largo*H(.85,1.1,t()),m=u.espiral?(u.radio??.03)*Pt(d):u.radio??.02,b=(u.sube??0)+(u.escalon??0)*(1-d),S=u.curva??.15,y=T=>[O(p)*(m+E(v)*g*T+S*g*T*T),b+O(v)*g*T-S*g*.4*T*T,E(p)*(m+E(v)*g*T+S*g*T*T)];n.tubo((s?[0,1]:[0,.5,1]).map(T=>[...y(T),(u.grueso??.007)*(s?1.5:1)*H(1,.7,T)]),s?3:4,{col:u.col||"#f3ecc9",dat:[te.petalo,.5,.2,.5]});let M=y(1),w=f.largo??.05,_=f.grueso??.013,x=f.cruza?[-E(p),.15,O(p)]:ot([O(p)*E(v),O(v),E(p)*E(v)]);n.tubo((s?[-.6,0,.6]:[-.5,-.3,.3,.5]).map((T,L)=>[M[0]+x[0]*w*T,M[1]+x[1]*w*T,M[2]+x[2]*w*T,_*(s?L%2?1.9:.3:L%3?1:.35)]),s?3:5,{col:f.col||"#e3b23a",dat:[te.polen,.1,.2,t()]})}})}if(e.pistilo){let u=e.pistilo;o(4,()=>{if(u.cono){let v=Math.ceil(u.cono.n*(a<=.6?.4:1));for(let g=0;g<v;g++){let m=g/v,b=g*nt,S=(u.sube??0)+u.cono.alto*m,y=u.cono.r*E(ce*H(.5,.97,m)),M=[O(b)*y,S,E(b)*y],w=[O(b)*.8,.8,E(b)*.8],_=u.cono.talla*(a<=.6?1.5:1);n.tubo([[...M,_*.5],[M[0]+w[0]*_*.8,M[1]+w[1]*_*.6,M[2]+w[2]*_*.8,_*.42],[M[0]+w[0]*_*1.5,M[1]+w[1]*_*1.8,M[2]+w[2]*_*1.5,_*.1]],5,{col:u.col||"#a8b05a",dat:[te.piel,.3,.4,t()]})}return}let f=u.sube??0,h=u.ovario;h&&n.torno(12,7,v=>[h.r*E(ce*H(.04,.93,v)),f+h.alto*v],{col:h.col||"#8fae55",dat:[te.piel,.25,.45,.5]});let d=f+(h?h.alto*.9:0);u.largo&&n.tubo([[0,d,0,u.grueso??.012],[0,d+u.largo*.6,0,(u.grueso??.012)*.9],[0,d+u.largo,0,u.grueso??.012]],7,{col:u.col||"#c9d58a",dat:[te.piel,.3,.4,.5]});let p=u.estigma;if(p){let v=p.n??1,g=d+(u.largo||0);if(v===1)n.con(new st().makeTranslation(0,g,0),()=>n.esfera(p.talla,9,{col:p.col||"#d9c65a",dat:[te.polen,.1,.5,.5]}));else for(let m=0;m<v;m++){let b=m/v*ge,S=p.largo??.04;n.tubo([[0,g-.004,0,p.talla*.8],[O(b)*S*.6,g+S*.4,E(b)*S*.6,p.talla*.8],[O(b)*S,g+S*.35,E(b)*S,p.talla*1.3],[O(b)*S*1.15,g+S*.3,E(b)*S*1.15,p.talla*.4]],5,{col:p.col||"#b6364f",dat:[te.polen,.2,.4,.5]})}}})}return n}var li=["#5b7d33","#8bab52"],Ds=(n,e,t={})=>({pie:{largo:.9,grueso:.022,col:"#6b8a3f"},receptaculo:{r:.15,alto:.1,y:-.09,panza:.2,v:1},sepalos:{n:10,vueltas:2,largo:.17,ancho:.38,beta:[.7,1],col:li,abre:[70,84],radio:.1,sube:-.05,cae:.1},petalos:n,disco:e,...t}),Bp={magnolia:{pie:{largo:.3,grueso:.03,col:"#7d7449"},petalos:[{n:3,vueltas:2,largo:.56,ancho:.62,beta:[1.15,.75],abre:[62,38],cae:-.25,copa:.5,pinta:ft({base:"#f3e6cf",punta:"#fffaf0",veta:.05}),radio:.04},{n:3,largo:.5,ancho:.58,beta:[1.1,.8],abre:76,cae:.12,copa:.45,giro:60,pinta:ft({base:"#e9dcc0",punta:"#fffbf4",veta:.05}),radio:.05,sube:-.02}],estambres:{n:70,espiral:!0,radio:.075,largo:.06,abre:[35,75],sube:0,escalon:.06,col:"#d9b7a5",grueso:.008,antera:{largo:.05,grueso:.009,col:"#e8cfae"}},pistilo:{sube:.05,col:"#a9b45c",cono:{n:46,alto:.17,r:.05,talla:.022}}},nenufar:{petalos:[{n:26,espiral:!0,largo:.46,ancho:.3,beta:[1,1.05],abre:[30,82],talla:[.72,1.02],radio:[.05,.075],escalon:.03,cae:-.18,copa:.55,pinta:ft({base:"#f7dfe6",punta:"#fffdfb"})}],sepalos:{n:4,largo:.47,ancho:.36,beta:[.9,.95],col:["#5d7434","#a4a769"],abre:88,radio:.07,sube:-.02,cae:-.1,copa:.3},estambres:{n:60,espiral:!0,radio:.1,largo:.12,abre:[8,48],col:"#f0b52c",grueso:.011,curva:-.25,antera:{largo:.075,grueso:.01,col:"#f5c33a"},sube:.02},pistilo:{sube:0,ovario:{r:.075,alto:.07,col:"#e6b33a"}}},williamsonia:{petalos:[{n:14,espiral:!0,largo:.5,ancho:.27,beta:[.8,1.1],abre:[36,82],talla:[.72,1],radio:.06,clase:te.petalo,trans:.4,brillo:.2,cae:.05,copa:.4,pinta:ft({base:"#8f4d38",punta:"#e3b88c",veta:.12,orilla:"#f0d2a6"})}],pistilo:{sube:-.01,col:"#c98f4e",cono:{n:110,alto:.17,r:.12,talla:.02}}},jacaranda:{pie:{largo:.25,grueso:.02,col:"#7d6a5c"},sepalos:{n:5,largo:.09,ancho:.6,beta:[.6,1],col:["#5d3f6b","#7a568c"],abre:14,radio:.05,sube:-.03},tubo:{largo:.62,radio:.05,boca:.21,curva:1.5,pinta:(n,e)=>We(["#6b47b4","#7a5cc6","#6f57c4"],e)},petalos:{n:5,largo:.27,ancho:.95,beta:[.7,.6],abre:66,radio:.2,sube:.6,cae:.55,onda:.09,pinta:ft({base:"#6a50c0",punta:"#8b73da",veta:.1})},estambres:{n:4,largo:.5,abre:7,sube:.12,col:"#efe9ff",antera:{largo:.07,col:"#f3e6b8"}},pistilo:{sube:.05,largo:.55,col:"#e9dcf5",estigma:{talla:.018}}},cempasuchil:Ds({n:170,espiral:!0,largo:.3,ancho:.62,beta:[1.5,.35],abre:[8,104],talla:[.5,1.08],radio:[0,.17],escalon:.2,cae:.45,onda:.13,pliegue:.35,muesca:.1,pasos:5,cara:4,pinta:ft({base:"#cf5c02",punta:"#f08205",garganta:"#a94402"})},null,{receptaculo:{r:.17,alto:.24,y:-.25,panza:.1,v:1,col:"#6f8f3f"},sepalos:null,pie:{largo:1.1,grueso:.03,col:"#718c41"}}),dalia:Ds({n:120,espiral:!0,largo:.4,ancho:.42,beta:[1.1,.8],abre:[6,100],talla:[.32,1.08],radio:[0,.1],escalon:.16,cae:-.15,copa:.9,pliegue:.1,pasos:6,cara:4,pinta:ft({base:"#7d0f3c",punta:"#d3245f",orilla:"#ea5c86"})},null),daliaSilvestre:Ds({n:8,largo:.42,ancho:.6,beta:[1.1,.6],abre:84,radio:.09,cae:.12,onda:.05,copa:.2,pinta:ft({base:"#9d1530",punta:"#d3283d",veta:.1})},{n:90,radio:.105,alto:.05,col:["#8d5a10","#e2a41c","#f4c13a"],talla:.018}),girasol:Ds({n:17,vueltas:2,largo:.27,ancho:.36,beta:[.8,1],abre:[76,90],radio:.24,cae:.18,onda:.05,pinta:ft({base:"#e08a07",punta:"#ffc31f",veta:.12})},{n:620,radio:.26,alto:.035,col:["#4b2d12","#5a3413","#8a5316","#d39a22"],talla:.013,fondo:"#3a2411"},{sepalos:{n:14,vueltas:2,largo:.17,ancho:.5,beta:[.6,1.1],col:li,abre:[88,100],radio:.22,sube:-.03,cae:.2},receptaculo:{r:.26,alto:.09,y:-.075,v:1},pie:{largo:1.4,grueso:.035,col:"#7d9448"}}),margarita:Ds({n:21,largo:.33,ancho:.24,beta:[.7,.5],abre:86,radio:.13,cae:.15,pinta:ft({base:"#f0ecd8",punta:"#ffffff"})},{n:190,radio:.14,alto:.06,col:["#c8860e","#f2b61d","#f8cf4c"],talla:.014}),rosa:{pie:{largo:1,grueso:.03,col:"#6b8240"},receptaculo:{r:.07,alto:.12,y:-.12,col:"#7a9447",v:1},sepalos:{n:5,largo:.34,ancho:.26,beta:[.6,1.4],col:li,abre:112,radio:.05,sube:-.02,cae:.5},petalos:[{n:34,espiral:!0,largo:.4,ancho:.98,beta:[.95,.42],abre:[2,74],talla:[.6,1.06],radio:[0,.05],escalon:.02,cae:.3,copa:1.15,onda:.05,pasos:9,cara:7,pinta:ft({base:"#b31438",punta:"#e23a5c",veta:.05})}],estambres:{n:26,espiral:!0,radio:.03,largo:.12,abre:[5,40],col:"#e8cf7a",antera:{largo:.02,col:"#d99e22"}}},tulipan:{pie:{largo:1.5,grueso:.045,col:"#8aa65b"},petalos:[{n:3,vueltas:2,largo:.78,ancho:.62,beta:[.75,.62],abre:[13,17],radio:.07,cae:-.62,caeCerrada:-.8,copa:.85,pasos:10,cara:6,pinta:ft({base:"#f3c338",punta:"#e23a2e",veta:.08,orilla:"#f2703f"})}],estambres:{n:6,largo:.24,abre:12,radio:.04,col:"#3a2540",grueso:.016,antera:{largo:.13,grueso:.018,col:"#2a1a33"}},pistilo:{ovario:{r:.05,alto:.24,col:"#a9bd63"},estigma:{n:3,talla:.018,largo:.05,col:"#e3d38a"}}},hibisco:{pie:{largo:.4,grueso:.025},sepalos:{n:5,largo:.24,ancho:.42,beta:[.6,1.1],col:li,abre:78,radio:.03,copa:.4,sube:-.05},petalos:{n:5,largo:.52,ancho:.95,beta:[1.25,.5],abre:64,radio:.03,cae:.42,onda:.07,tuerce:14,pasos:10,cara:7,pinta:ft({base:"#8a0d24",garganta:"#4d0616",punta:"#ea2f3d",veta:.16})},columna:{r:.034,boca:.021,alto:.47,col:"#e58d97"},estambres:{n:54,espiral:!0,radio:.026,largo:.062,abre:[58,96],sube:.45,escalon:-.22,curva:0,col:"#f7d9d0",grueso:.0038,antera:{largo:.02,grueso:.0095,col:"#f2c531"}},pistilo:{largo:.56,grueso:.011,col:"#f0b7b0",estigma:{n:5,talla:.012,largo:.05,col:"#c01e35"}}},pasiflora:{pie:{largo:.4,grueso:.018},sepalos:{n:5,largo:.45,ancho:.36,beta:[.8,.8],abre:88,radio:.04,giro:36,sube:-.012,pinta:ft({base:"#dfe8c8",punta:"#eef0e0"}),clase:te.petalo,copa:.3},petalos:{n:5,largo:.44,ancho:.34,beta:[.8,.75],abre:86,radio:.04,copa:.3,pinta:ft({base:"#f1e9f3",punta:"#ffffff"})},corona:{n:84,vueltas:2,largo:.36,col:["#3d1550","#5b2a86","#f4eefc","#6f55c9","#5144b8"]},estambres:{n:5,largo:.13,abre:72,sube:.12,curva:.05,grueso:.013,col:"#a9b86a",antera:{largo:.11,grueso:.017,col:"#d9cf6c",cruza:!0}},pistilo:{sube:.02,largo:.1,grueso:.02,col:"#a4b765",ovario:{r:.034,alto:.09,col:"#8fa858"},estigma:{n:3,talla:.014,largo:.13,col:"#7d2a4d"}}},amapola:{pie:{largo:1.2,grueso:.018,col:"#7f9350"},petalos:[{n:2,vueltas:2,largo:.48,ancho:1.35,beta:[.75,.38],abre:[56,70],radio:.02,cae:.1,copa:.5,onda:.1,pasos:9,cara:8,trans:.95,pinta:ft({base:"#c51d12",garganta:"#2a0a14",punta:"#f0381c",veta:.12})}],estambres:{n:60,espiral:!0,radio:.05,largo:.12,abre:[18,62],col:"#3b2440",antera:{largo:.03,grueso:.009,col:"#2d1c3a"}},pistilo:{ovario:{r:.055,alto:.1,col:"#9bab62"},estigma:{talla:.05,col:"#6f5a52"}}},lirio:{pie:{largo:.6,grueso:.022,col:"#7d9a4a"},petalos:[{n:3,vueltas:2,largo:.6,ancho:.32,beta:[.95,.95],abre:[58,50],radio:.025,cae:.85,copa:.25,onda:.04,pasos:11,cara:5,pinta:ft({base:"#f5b9c9",garganta:"#d8e0a0",punta:"#fbeff1",pecas:"#9b1f48",veta:.05})}],estambres:{n:6,largo:.46,abre:27,radio:.02,curva:.3,col:"#cfe0a3",grueso:.009,antera:{largo:.1,grueso:.014,col:"#a8481b",cruza:!0}},pistilo:{largo:.54,grueso:.013,col:"#bcd08a",estigma:{talla:.024,col:"#7a3b52"}}},cerezo:{pie:{largo:.7,grueso:.015,col:"#7f8f4a"},sepalos:{n:5,largo:.2,ancho:.45,beta:[.6,1],col:["#8a4a4a","#a8685c"],abre:82,radio:.03,giro:36,sube:-.025},petalos:{n:5,largo:.45,ancho:.86,beta:[1,.45],abre:72,radio:.03,cae:-.12,copa:.45,muesca:.16,onda:.04,pinta:ft({base:"#ea7ba3",punta:"#fbd5e2",garganta:"#c93f6e"})},estambres:{n:26,largo:.25,abre:[12,52],col:"#f9dbe3",grueso:.006,antera:{largo:.028,grueso:.011,col:"#e8b440"}},pistilo:{largo:.22,grueso:.009,col:"#d5dc98",estigma:{talla:.014}}},manzano:{pie:{largo:.5,grueso:.016},sepalos:{n:5,largo:.2,ancho:.4,beta:[.6,1.1],col:li,abre:74,radio:.03,giro:36},petalos:{n:5,largo:.45,ancho:.78,beta:[1.05,.5],abre:72,radio:.035,cae:-.1,copa:.5,onda:.05,pinta:ft({base:"#fff9f7",punta:"#fbe2e8",orilla:"#f3b9c9"})},estambres:{n:20,largo:.2,abre:[14,44],col:"#fbf7e2",grueso:.007,antera:{largo:.035,grueso:.013,col:"#efc64a"}},pistilo:{largo:.17,col:"#d5dc98",estigma:{n:5,talla:.008,largo:.03,col:"#cbd488"}}},azahar:{pie:{largo:.35,grueso:.02},sepalos:{n:5,largo:.1,ancho:.8,beta:[.6,.8],col:li,abre:92,radio:.04,sube:-.03,cae:-.5},petalos:{n:5,largo:.5,ancho:.36,beta:[.75,.85],abre:76,radio:.045,cae:.4,copa:.4,brillo:.5,pinta:ft({base:"#fbf8ea",punta:"#ffffff"})},estambres:{n:20,largo:.22,abre:14,radio:.05,col:"#ffffff",grueso:.013,curva:0,antera:{largo:.055,grueso:.016,col:"#f0b92c"}},pistilo:{ovario:{r:.045,alto:.08,col:"#9cb95a"},largo:.16,grueso:.02,col:"#e6e9b5",estigma:{talla:.036,col:"#e8c63c"}}},framboyan:{pie:{largo:.5,grueso:.02,col:"#a4453a"},sepalos:{n:5,largo:.3,ancho:.34,beta:[.7,1],abre:96,radio:.03,giro:36,cae:.4,col:["#b3372c","#8f2a26"]},petalos:{n:5,largo:.5,ancho:.72,beta:[2.4,.45],abre:76,radio:.03,cae:.2,onda:.11,colores:[{base:"#f0a56a",punta:"#f7cfa2",veta:.4,pecas:"#c8230f"},{base:"#cc1d08",punta:"#ea3b17"},{base:"#cc1d08",punta:"#ea3b17"},{base:"#c01605",punta:"#e23110"},{base:"#cc1d08",punta:"#ea3b17"}]},estambres:{n:10,largo:.42,abre:[24,42],curva:.35,col:"#d6402e",grueso:.009,antera:{largo:.04,col:"#5a2a20"}},pistilo:{largo:.4,grueso:.012,col:"#b8c26a",estigma:{talla:.012}}},bugambilia:{petalos:{n:3,largo:.52,ancho:.78,beta:[.62,.85],abre:38,radio:.02,cae:.2,copa:.35,clase:te.hoja,trans:.95,brillo:.15,pinta:ft({base:"#c21a78",punta:"#ea4bb0",veta:.04})},florecitas:{n:3,largo:.34,radio:.014,boca:.052,col:["#d98aa8","#fdf6e3"]}},nochebuena:{petalos:[{n:7,vueltas:2,largo:.52,ancho:.44,beta:[.95,1.15],abre:[70,88],talla:[.66,1],radio:.05,cae:.24,clase:te.hoja,trans:.6,brillo:.3,onda:.05,pinta:ft({base:"#b30c1c",punta:"#e01f2b"})}],disco:{n:14,radio:.09,alto:.03,col:["#f0c030","#a4b33a","#c9a62c"],talla:.036,fondo:"#6f8f3a"}},alcatraz:{especial:"alcatraz"},paraiso:{especial:"paraiso"},orquidea:{especial:"orquidea"},frijol:{especial:"papilionada",caliz:"#7f9a4e",bandera:{largo:.5,ancho:1.1,base:"#c9a6dc",punta:"#f1e6f6",veta:.18,abre:62},alas:{largo:.42,ancho:.62,base:"#b58ad0",punta:"#dcc3ea"},quilla:"#e8dcef"},colorin:{especial:"papilionada",caliz:"#7a3b2c",bandera:{largo:1.05,ancho:.24,base:"#b8140f",punta:"#e8341f",veta:.1,abre:12,copa:1.5},alas:{largo:.16,ancho:.5,base:"#c9584a",punta:"#e08a78"},quilla:"#d98a7c",corta:.42},cactus:{receptaculo:{r:.11,alto:.2,y:-.18,col:"#6f8a4a",v:1},petalos:[{n:30,espiral:!0,largo:.44,ancho:.32,beta:[1.2,.6],abre:[26,74],talla:[.75,1.05],radio:.05,escalon:.03,cae:.12,copa:.4,brillo:.5,pinta:ft({base:"#f0a01e",punta:"#ffd53a",garganta:"#d9661a"})}],estambres:{n:80,espiral:!0,radio:.07,largo:.16,abre:[4,40],col:"#f8e7a0",grueso:.005,antera:{largo:.022,grueso:.009,col:"#f3cf45"}},pistilo:{largo:.24,grueso:.016,col:"#d8dc8a",estigma:{n:7,talla:.013,largo:.05,col:"#8fb24a"}}},saguaro:{receptaculo:{r:.12,alto:.34,y:-.3,col:"#7f9455",v:1},petalos:[{n:34,espiral:!0,largo:.36,ancho:.42,beta:[1.1,.5],abre:[50,98],talla:[.85,1.05],radio:.12,escalon:.02,cae:.3,copa:.25,brillo:.4,pinta:ft({base:"#f1edd0",punta:"#ffffff"})}],estambres:{n:120,espiral:!0,radio:.13,largo:.11,abre:[2,30],col:"#fbf3c6",grueso:.005,antera:{largo:.02,grueso:.009,col:"#f0cf52"}},pistilo:{largo:.2,grueso:.018,col:"#dfe0a0",estigma:{n:9,talla:.012,largo:.05,col:"#c8d489"}}},calabaza:{pie:{largo:.4,grueso:.035},sepalos:{n:5,largo:.28,ancho:.16,beta:[.6,1.4],col:li,abre:38,radio:.05},petalos:{n:5,largo:.62,ancho:.8,beta:[.55,.85],abre:34,radio:.05,cae:.7,copa:.55,onda:.07,pasos:10,cara:6,pinta:ft({base:"#e9a21a",punta:"#ffc52c",veta:.15,garganta:"#b9b53a"})},estambres:{n:3,largo:.2,abre:3,col:"#f2d27a",grueso:.026,antera:{largo:.13,grueso:.036,col:"#f0a71c"}}},jitomate:{pie:{largo:.5,grueso:.022},sepalos:{n:5,largo:.4,ancho:.18,beta:[.6,1.3],col:li,abre:97,radio:.03,giro:36,cae:.2,sube:-.025},petalos:{n:5,largo:.48,ancho:.34,beta:[.6,1.2],abre:92,radio:.03,cae:.5,pinta:ft({base:"#f0c01c",punta:"#ffdd3c"})},estambres:{n:6,largo:.05,abre:2,radio:.028,col:"#f5cf30",grueso:.02,antera:{largo:.28,grueso:.026,col:"#f3b71c"},sube:.08,curva:0},pistilo:{largo:.3,grueso:.008,col:"#a7bf58",estigma:{talla:.014,col:"#7f9d3a"}}},papa:{pie:{largo:.5,grueso:.022},sepalos:{n:5,largo:.26,ancho:.2,beta:[.6,1.3],col:li,abre:92,radio:.03,giro:36,sube:-.03},petalos:{n:5,largo:.44,ancho:1,beta:[.6,.7],abre:84,radio:.02,cae:.12,pliegue:.2,pinta:ft({base:"#cfc6ea",punta:"#a892d6",garganta:"#e9e6c2"})},estambres:{n:5,largo:.05,abre:3,radio:.03,col:"#e9b41c",grueso:.02,antera:{largo:.2,grueso:.034,col:"#f0a91a"},sube:.06,curva:0},pistilo:{largo:.27,grueso:.01,col:"#a7bf58",estigma:{talla:.016,col:"#6f9133"}}},fresa:{pie:{largo:.6,grueso:.018},sepalos:{n:10,largo:.3,ancho:.34,beta:[.6,1.1],col:li,abre:86,radio:.05},petalos:{n:5,largo:.36,ancho:.98,beta:[.95,.4],abre:82,radio:.12,copa:.35,pinta:ft({base:"#f6f3dc",punta:"#ffffff"})},estambres:{n:22,largo:.09,abre:[30,60],radio:.11,col:"#f3e39a",antera:{largo:.035,grueso:.014,col:"#e9b22c"}},pistilo:{col:"#d9d35a",cono:{n:90,alto:.1,r:.09,talla:.012}}},ceiba:{pie:{largo:.35,grueso:.03,col:"#7d7a45"},sepalos:{n:5,largo:.2,ancho:.72,beta:[.5,.6],col:["#6f7a3c","#9aa35c"],abre:20,radio:.055,copa:.5},petalos:{n:5,largo:.54,ancho:.36,beta:[1.1,.7],abre:68,radio:.04,cae:.4,copa:.35,brillo:.15,pinta:ft({base:"#f3e2bd",punta:"#eab0b4",veta:.08})},estambres:{n:5,largo:.46,abre:[22,28],col:"#f3e9cf",grueso:.014,curva:.08,antera:{largo:.08,grueso:.022,col:"#d99f3a",cruza:!0}},pistilo:{ovario:{r:.04,alto:.07},largo:.44,grueso:.012,col:"#ead9a8",estigma:{talla:.022,col:"#e08a9a"}}},cacao:{pie:{largo:.55,grueso:.018,col:"#c98f7d"},sepalos:{n:5,giro:36,largo:.5,ancho:.3,beta:[.7,1.2],col:["#f3d9d2","#e9b7b4"],clase:te.petalo,trans:.8,abre:88,radio:.04,cae:.12},petalos:{n:5,largo:.3,ancho:.42,beta:[.9,.5],abre:44,radio:.06,cae:1,copa:1.1,pinta:ft({base:"#8d2f45",punta:"#f2d98a",garganta:"#b5405a"})},estambres:{n:5,giro:36,largo:.32,abre:7,radio:.05,col:"#8d1d3a",grueso:.014,antera:{largo:.03,grueso:.006,col:"#7d1c34"}},pistilo:{ovario:{r:.035,alto:.07,col:"#e9e0b8"},largo:.1,grueso:.01,estigma:{n:5,talla:.007,largo:.03,col:"#f4efd8"}}},palma:{petalos:[{n:3,largo:.15,ancho:.85,beta:[.6,.6],abre:46,radio:.06,brillo:.5,copa:.4,pinta:ft({base:"#cfc489",punta:"#e8dfae"})},{n:3,giro:60,largo:.5,ancho:.46,beta:[.7,.8],abre:58,radio:.05,brillo:.6,cae:-.1,copa:.35,pinta:ft({base:"#dccf8b",punta:"#f6efc9"})}],estambres:{n:6,largo:.2,abre:26,col:"#f3ecc9",grueso:.014,antera:{largo:.16,grueso:.022,col:"#e7c257"}},pistilo:{ovario:{r:.03,alto:.05},largo:.04,estigma:{n:3,talla:.008,largo:.03,col:"#cfd08a"}}},mangle:{pie:{largo:.5,grueso:.03,col:"#8a9a55"},sepalos:{n:4,largo:.46,ancho:.36,beta:[.6,1.2],col:["#d2c97e","#efe6a9"],abre:72,radio:.06,cae:.1,brillo:.6},petalos:{n:4,giro:45,largo:.34,ancho:.2,beta:[.7,1],abre:62,radio:.05,cae:.5,copa:.6,onda:.08,pinta:ft({base:"#f4efdb",punta:"#e9ddc0"})},estambres:{n:8,largo:.1,abre:26,radio:.05,col:"#f2ebc8",antera:{largo:.13,grueso:.02,col:"#e6c25a"}},pistilo:{ovario:{r:.055,alto:.08,col:"#b9bf6a"},largo:.12,estigma:{n:2,talla:.01,largo:.03,col:"#8f9a4a"}}},platano:{receptaculo:{r:.06,alto:.44,y:-.42,col:"#a9bf66",v:4},petalos:[{n:5,largo:.46,ancho:.32,beta:[.35,.5],abre:9,radio:.055,cae:.5,copa:.5,pinta:ft({base:"#f3ecc6",punta:"#f0a83a"})},{n:1,giro:180,largo:.32,ancho:.72,beta:[.6,.6],abre:24,radio:.09,copa:.5,trans:1,brillo:.6,pinta:ft({base:"#fbf7ea",punta:"#ffffff"})}],estambres:{n:5,largo:.4,abre:6,radio:.035,col:"#f5eed2",antera:{largo:.14,grueso:.014,col:"#c99a6a"}},pistilo:{largo:.46,grueso:.022,col:"#f6efcf",estigma:{talla:.045,col:"#e9c95a"}}},pina:{receptaculo:{r:.13,alto:.24,y:-.2,col:"#b5693f",v:4},sepalos:{n:3,largo:.24,ancho:.8,beta:[.6,.9],col:["#b84a3c","#e08a6a"],abre:24,radio:.09,copa:.5},petalos:{n:3,giro:60,largo:.64,ancho:.34,beta:[.6,.7],abre:20,radio:.045,cae:.6,copa:.7,pinta:ft({base:"#f3eef6",punta:"#6a3fa8"})},estambres:{n:6,largo:.4,abre:7,col:"#f0e9f2",antera:{largo:.07,grueso:.013,col:"#e9d08a"}},pistilo:{largo:.46,grueso:.012,col:"#efe8f3",estigma:{n:3,talla:.008,largo:.04,col:"#b9a2da"}}},maguey:{receptaculo:{r:.075,alto:.48,y:-.46,col:"#8fa35a",v:4},petalos:{n:6,largo:.34,ancho:.3,beta:[.5,.7],abre:16,radio:.055,copa:.6,cae:.1,pinta:ft({base:"#b9bf5a",punta:"#efcf4a"})},estambres:{n:6,largo:.78,abre:15,radio:.04,col:"#e9d77a",grueso:.013,curva:.06,antera:{largo:.2,grueso:.018,col:"#e6b02c",cruza:!0}},pistilo:{largo:.7,grueso:.016,col:"#cfd07a",estigma:{talla:.022,col:"#e3d99a"}}},arce:{pie:{largo:.9,grueso:.011,col:"#b9b56a"},sepalos:{n:5,largo:.3,ancho:.62,beta:[.6,.7],col:["#c9c45e","#e6df8a"],clase:te.petalo,trans:.8,abre:26,radio:.06,copa:.4},estambres:{n:8,largo:.42,abre:[10,26],col:"#e9e4a9",grueso:.009,antera:{largo:.07,grueso:.018,col:"#d9a92c"}},pistilo:{ovario:{r:.05,alto:.07,col:"#a3ae55"},largo:.16,grueso:.01,estigma:{n:2,talla:.008,largo:.1,col:"#d8d08a"}}},baobab:{pie:{largo:.6,grueso:.035,col:"#7f8a55"},sepalos:{n:5,largo:.46,ancho:.44,beta:[.6,.8],col:["#6f7f4a","#cdbf95"],abre:122,radio:.06,cae:.5,copa:.2},petalos:{n:5,giro:36,largo:.52,ancho:.88,beta:[.9,.5],abre:98,radio:.05,cae:.35,copa:.3,onda:.07,pinta:ft({base:"#efe8d0",punta:"#fffdf4"})},columna:{r:.05,boca:.075,alto:.26,col:"#f4eed6"},estambres:{n:170,espiral:!0,radio:.075,sube:.24,largo:.2,abre:[4,98],col:"#fbf6e2",grueso:.005,antera:{largo:.022,grueso:.009,col:"#e3b95a"}},pistilo:{largo:.66,grueso:.012,col:"#f0ead0",estigma:{n:7,talla:.009,largo:.05,col:"#e9dfb6"}}},chile:{pie:{largo:.5,grueso:.026},sepalos:{n:5,largo:.14,ancho:.7,beta:[.5,.8],col:li,abre:98,radio:.045,giro:36,sube:-.035,cae:.7},petalos:{n:5,largo:.48,ancho:.46,beta:[.55,1],abre:84,radio:.03,cae:.25,pliegue:.12,pinta:ft({base:"#f6f5e2",punta:"#ffffff",garganta:"#dfe6b0"})},estambres:{n:5,largo:.1,abre:22,radio:.04,col:"#eee9dc",grueso:.012,antera:{largo:.13,grueso:.028,col:"#6f7fb0"}},pistilo:{ovario:{r:.05,alto:.09},largo:.16,grueso:.012,col:"#dfe3ae",estigma:{talla:.02,col:"#9cab4a"}}},aguacate:{pie:{largo:.35,grueso:.026,col:"#a3b06a"},petalos:{n:3,vueltas:2,largo:.46,ancho:.42,beta:[.7,.85],abre:72,radio:.05,cae:.12,copa:.3,pinta:ft({base:"#b9c46a",punta:"#e6e8a9"})},estambres:{n:9,largo:.24,abre:[14,44],radio:.05,col:"#e3e3a4",grueso:.012,antera:{largo:.075,grueso:.02,col:"#e0b03a"}},pistilo:{ovario:{r:.055,alto:.1,col:"#a9bd5e"},largo:.15,grueso:.012,estigma:{talla:.02,col:"#f1ecc2"}}},mango:{pie:{largo:.4,grueso:.022,col:"#c08a6a"},sepalos:{n:5,giro:36,largo:.24,ancho:.6,beta:[.6,.9],col:["#a9b05a","#d8d08a"],abre:78,radio:.05},petalos:{n:5,largo:.46,ancho:.42,beta:[.9,.8],abre:74,radio:.05,cae:.45,copa:.25,pinta:ft({base:"#e9b04a",punta:"#fbf0d8",veta:.3,garganta:"#d9793a"})},estambres:{n:1,giro:20,largo:.26,abre:22,col:"#f0d9d0",grueso:.014,antera:{largo:.07,grueso:.03,col:"#b03a5a"}},pistilo:{ovario:{r:.085,alto:.12,col:"#c9cf5e"},largo:.17,grueso:.012,estigma:{talla:.012,col:"#efe9b0"}}},sauce:{especial:"amento",largo:.86,n:120,radio:.05,bractea:["#6d6a4a","#d9dcc0"],pelo:!0,filamento:.13,anteras:2,antera:"#f0c52e",hembra:2,sube:!0},encino:{especial:"amento",largo:1.05,n:34,radio:.02,bractea:["#8f8a4a","#c9c06a"],filamento:.05,anteras:6,antera:"#e3c04a",hembra:3},abedul:{especial:"amento",largo:.95,n:130,radio:.05,bractea:["#8a6a3a","#c9a85a"],filamento:.05,anteras:3,antera:"#edc93e",hembra:2},lavanda:{especial:"labiada"},maiz:{especial:"espiguilla"},zanahoria:{especial:"umbela",rayos:24,flores:19}},Fb={amento(n,e,t,i){let a=i.sube?1:-1,r=i.sube?-.4:.5,o=-.2,s=u=>[o+.05*E(u*3),r+a*i.largo*u,.04*E(u*2.2)];n.verticilo=0,n.tubo([-.14,0,.3,.65,1].map(u=>[...s(u),H(.016,.006,Pe(0,u))]),6,{col:"#8a8a4e",dat:[te.tallo,.2,.3,.5]});for(let u=0;u<i.n;u++){let f=(u+.5)/i.n,h=u*nt,d=s(f),p=E(ce*H(.12,.94,f)),v=i.radio*(.7+.3*p),g=[O(h),a*.35,E(h)],m=[d[0]+g[0]*v*.4,d[1],d[2]+g[2]*v*.4];n.verticilo=1;for(let b=0;b<(i.n<60?5:1);b++){let S=h+(i.n<60?b/5*ge:0),y=i.n<60?[g[0]+O(S)*.7,g[1]+.4,g[2]+E(S)*.7]:g;n.con(de(m,y,0,1),()=>bt(n,{largo:i.n<60?.045:.062+i.radio*.3,ancho:.8,beta:[.6,.7],cae:.2,copa:.5,pasos:4,cara:2,clase:te.seco,trans:.3,col:i.bractea},e))}if(i.pelo)for(let b=0;b<3;b++){let S=[(e()-.5)*.5,(e()-.5)*.5,(e()-.5)*.5];n.tubo([[...m,.0016],[m[0]+(g[0]+S[0])*.1,m[1]+(g[1]+S[1])*.1,m[2]+(g[2]+S[2])*.1,7e-4]],3,{col:"#f4f3e6",dat:[te.petalo,.9,.2,e()]})}n.verticilo=3;for(let b=0;b<i.anteras;b++){let S=((b+.5)/i.anteras-.5)*(i.anteras>3?ge:.9),y=[g[0]*O(S*.6)-g[2]*E(S),g[1]+E(S*1.7)*.4,g[2]*O(S*.6)+g[0]*E(S)],M=i.filamento*H(.25,1,t)*H(.8,1.1,e()),w=[m[0]+y[0]*(M+v*.6),m[1]+y[1]*M,m[2]+y[2]*(M+v*.6)];n.tubo([[...m,.0028],[...w,.002]],3,{col:"#f1ecc0",dat:[te.petalo,.5,.2,.5]}),n.con(de(w,y,0,[.011,.015,.011]),()=>n.esfera(1,5,{col:i.antera,dat:[te.polen,.1,.2,e()]}))}}let l=.32,c=-.12;n.verticilo=0,n.tubo([[l,c-.34,0,.018],[l,c-.08,0,.022]],7,{col:"#8a9a55",dat:[te.tallo,.2,.4,.5]}),n.verticilo=1;for(let u=0;u<9;u++){let f=u*nt;n.con(de([l+O(f)*.03,c-.1+u*.006,E(f)*.03],[O(f)*.6,1,E(f)*.6],0,1),()=>bt(n,{largo:.15,ancho:.7,beta:[.6,.8],cae:-.2,copa:.5,pasos:6,cara:3,col:["#7d8a44","#b9b872"]},e))}n.verticilo=4,n.con(de([l,c-.08,0]),()=>n.torno(14,8,u=>[.062*ie(E(ce*H(.06,.96,u)),.8),u*.2],{col:"#9db35a",dat:[te.piel,.3,.45,.5]}));for(let u=0;u<i.hembra;u++){let f=u/i.hembra*ge+.4;n.tubo([[l,c+.1,0,.012],[l+O(f)*.04,c+.17,E(f)*.04,.012],[l+O(f)*.1,c+.2,E(f)*.1,.007]],6,{col:"#b8455a",dat:[te.polen,.2,.4,.5]})}},labiada(n,e,t){n.verticilo=0,n.tubo([[0,-.62,0,.02],[0,-.42,0,.026]],7,{col:"#8d9a72",dat:[te.tallo,.2,.3,.5]}),n.verticilo=1,n.torno(26,9,(a,r)=>[H(.045,.115,ie(E(ce*H(.1,.8,a)),.8))*(1+.07*O(r*13)),-.44+a*.46+.02*ie(a,6)*O(r*5)],{col:(a,r)=>We(["#8d9a86","#7d6f9c","#6a4f96"],r),dat:[te.hoja,.3,.2,.5]}),n.verticilo=2,n.torno(18,8,a=>[H(.05,.11,ie(a,2))*H(.8,1,t),-.1+a*.36],{col:["#8a74c4","#a592dc"][0],dat:[te.petalo,.8,.25,.5]});let i=ft({base:"#8468c2",punta:"#b7a4ea",garganta:"#6a4aa8"});for(let[a,r,o]of[[62,.27,.8],[118,.27,.8],[206,.2,.8],[270,.22,.86],[334,.2,.8]])n.con(vh(a*rt,H(6,a<180?52:76,t)*rt,.09,.25,1),()=>bt(n,{largo:r,ancho:o,beta:[.7,.45],cae:.3,copa:.2,onda:.05,pasos:9,cara:6,clase:te.petalo,trans:.8,varia:.02,pinta:i},e));n.verticilo=3;for(let[a,r]of[[230,.17],[310,.17],[215,.12],[325,.12]]){let o=a*rt;n.tubo([[O(o)*.05,.02,E(o)*.05,.006],[O(o)*.05,r,E(o)*.05,.005],[O(o)*.02,r+.09,E(o)*.03,.005]],5,{col:"#e9e2f4",dat:[te.petalo,.5,.2,.5]}),n.con(de([O(o)*.02,r+.1,E(o)*.03]),()=>n.esfera(.018,7,{col:"#e6b84a",dat:[te.polen,.1,.2,e()]}))}n.verticilo=4;for(let a=0;a<4;a++){let r=a/4*ge+.78;n.con(de([O(r)*.026,-.36,E(r)*.026],[0,1,0],0,[.022,.036,.022]),()=>n.esfera(1,8,{col:"#7f9a4a",dat:[te.piel,.2,.4,.5]}))}n.tubo([[0,-.36,0,.007],[0,.05,0,.006],[0,.2,-.01,.008]],6,{col:"#d9cfe9",dat:[te.piel,.3,.4,.5]})},espiguilla(n,e,t){n.verticilo=0,n.tubo([[-.26-.02,-.62,0,.018],[-.26,-.18,0,.02]],6,{col:"#9aa860",dat:[te.tallo,.2,.3,.5]}),n.verticilo=1;for(let r of[-1,1])for(let[o,s,l,c]of[[.62,.36,24,0],[.5,.34,12,.04]])n.con(de([-.26+r*(.02+c),-.18,0],[r*E(H(4,l,t)*rt),O(l*rt),0],r*ce*.5,1),()=>bt(n,{largo:o,ancho:s,beta:[.6,.9],cae:.06,copa:.8,pasos:14,cara:6,clase:te.paralela,trans:.6,varia:.02,col:c?["#d6d59a","#efe9c0"]:["#8a9a52","#a8705a"]},e));n.verticilo=3;for(let r=0;r<6;r++){let o=r/6*ge+.3,s=H(.1,.44,t)*H(.85,1.1,e()),l=[-.26+O(o)*.26*t,.24-s*.55,E(o)*.2*t+.05];n.tubo([[-.26,.05,0,.004],[-.26+O(o)*.09,.27+.04*t,E(o)*.08,.004],[...l,.003]],4,{col:"#f3efd8",dat:[te.petalo,.5,.2,.5]}),n.tubo([[l[0],l[1],l[2],.008],[l[0],l[1]-.05,l[2],.024],[l[0],l[1]-.2,l[2],.024],[l[0],l[1]-.24,l[2],.007]],7,{col:["#e6c04a","#c98a5a"][r%2],dat:[te.polen,.1,.25,e()]})}let a=.34;n.verticilo=1;for(let r=0;r<5;r++){let o=r/5*ge;n.con(de([a+O(o)*.05,-.42,E(o)*.05],[O(o)*.7,1,E(o)*.7],0,1),()=>bt(n,{largo:.2,ancho:.8,beta:[.6,.6],cae:-.1,copa:.6,pasos:6,cara:3,clase:te.paralela,trans:.8,col:["#e6e3b4","#f6f2d4"]},e))}n.verticilo=4,n.con(de([a,-.3,0],[0,1,0],0,[.13,.16,.12]),()=>n.esfera(1,18,{col:(r,o)=>We(["#d7dc8a","#f3eeb4","#f7f2cc"],o),dat:[te.piel,.4,.6,.5]})),n.tubo([0,.12,.3,.5,.7,.88,1].map(r=>[a+.1*E(r*4.4),-.18+.86*r-.16*r*r*r,.1*E(r*3),H(.012,.005,r)]),6,{col:(r,o)=>We(["#e3e6a0","#e9c9a0","#b3543a"],o),dat:[te.petalo,.7,.4,.5]});for(let r=0;r<46;r++){let o=H(.35,1,r/46),s=r*nt,l=[a+.1*E(o*4.4),-.18+.86*o-.16*o*o*o,.1*E(o*3)];n.tubo([[...l,.0018],[l[0]+O(s)*.035,l[1]+.012,l[2]+E(s)*.035,7e-4]],3,{col:"#d99a72",dat:[te.petalo,.8,.3,e()]})}},umbela(n,e,t,i){n.verticilo=0,n.tubo([[0,-.72,0,.026],[0,-.3,0,.022],[0,-.05,0,.026]],8,{col:"#7f9a4e",dat:[te.tallo,.2,.3,.5]}),n.verticilo=1;for(let a=0;a<9;a++){let r=a/9*ge;for(let o of[-.5,0,.5])n.con(de([0,-.05,0],[O(r+o*.5)*1.2,.1,E(r+o*.5)*1.2],0,1),()=>bt(n,{largo:o?.2:.3,ancho:.06,beta:[.5,1],cae:.5,pasos:6,cara:2,col:li},e))}for(let a=0;a<i.rayos;a++){let r=(a+.5)/i.rayos,o=a*nt,s=H(.16,.62,t)*ie(r,.55),l=H(.4,.5,r),c=[O(o)*s,.9-s*.45,E(o)*s],u=c.map((f,h)=>f*l/Math.hypot(...c)*1.12+(h===1?-.05:0));n.verticilo=0,n.tubo([[0,-.05,0,.007],[u[0]*.55,u[1]*.45,u[2]*.55,.0055],[...u,.006]],4,{col:"#8fa85a",dat:[te.tallo,.3,.3,.5]});for(let f=0;f<i.flores;f++){let h=Math.sqrt((f+.5)/i.flores),d=f*nt,p=[u[0]+O(d)*h*.085*H(.6,1,t),u[1]+.055-h*h*.02,u[2]+E(d)*h*.085*H(.6,1,t)];n.verticilo=0,n.tubo([[...u,.0022],[p[0],p[1]-.004,p[2],.0022]],3,{col:"#a9bb72",dat:[te.tallo,.3,.2,.5]}),n.verticilo=2;let v=a===0&&f===0;for(let g=0;g<5;g++){let m=g/5*ge+d;n.con(de(p,[O(m)+c[0]*.5,.35,E(m)+c[2]*.5],0,1),()=>bt(n,{largo:.024*H(.5,1,t),ancho:.95,beta:[.9,.4],cae:.2,pasos:3,cara:2,clase:te.petalo,trans:.8,varia:.2,col:v?["#5a1030","#7d1c48"]:["#f3f1df","#ffffff"]},e))}n.verticilo=3,n.con(de([p[0],p[1]+.01,p[2]]),()=>n.esfera(.006,4,{col:"#e3dc9a",dat:[te.polen,.1,.2,e()]}))}}},alcatraz(n,e,t){n.verticilo=0,n.tubo([[0,-1.2,0,.045],[0,-.5,0,.044],[0,-.05,0,.05]],9,{col:"#7f9f52",dat:[te.tallo,.3,.5,.5]}),n.verticilo=2,n.parche(40,16,(i,a)=>{let r=(i-.5)*ge*1.12,o=ie(O((i-.5)*ce),2),s=H(.045,H(.16,.44,t)*(.72+.35*o),ie(a,1.35))*(1-.1*Math.abs(i-.5)),l=-.05+a*(.62+.34*o)-ie(a,5)*(.3-.06*o)*t,c=ie(a,7)*ie(o,12)*.2;return[E(r)*s,l+c*.35,-O(r)*(s+c)].map((u,f)=>f===2?-u:u)},{dat:[te.petalo,.7,.45,.4],col:(i,a)=>We(["#a9c07a","#eef0dc","#fffdf6","#fffefa"],ie(a,.7))}),n.verticilo=3,n.torno(12,16,i=>[.042*ie(E(ce*H(.1,.97,i)),.4),.02+i*.58],{col:"#f0b51c",dat:[te.polen,.1,.25,.5]})},paraiso(n,e,t){n.verticilo=0,n.tubo([[0,-1.3,0,.04],[0,-.3,0,.036],[.02,-.02,0,.034]],8,{col:"#76954c",dat:[te.tallo,.2,.4,.5]}),n.verticilo=1,n.parche(10,16,(i,a)=>{let r=(i-.5)*ce*1.35,o=.07*ie(E(ce*H(.12,1,a)),.55);return[a*.95-.06,-.01+E(a*1.9)*.1-o*O(r)*.9,E(r)*o]},{dat:[te.paralela,.3,.55,.4],col:(i,a)=>We(["#6f8f4b","#7f9150","#a5524b","#8d3f55"],Me(a*.8+Math.abs(i-.5)*.7))});for(let i=0;i<4;i++){let a=.08+i*.09,r=H(8,58,i/3)*t;for(let o of[-1,0,1])n.verticilo=2,n.con(de([a,.07,0],[E((r+(o?0:16))*rt)*-.7+.25,O(r*rt),o*.26],0,1),()=>bt(n,{largo:.62,ancho:.17,beta:[.7,1.1],cae:.12,copa:.5,clase:te.petalo,trans:.8,varia:.1,pinta:ft({base:"#f06a10",punta:"#ffab1c"})},e));n.verticilo=3,n.con(de([a+.02,.08,0],[E((r+34)*rt)+.15,O((r+34)*rt),0],ce/2,1),()=>bt(n,{largo:.44,ancho:.24,beta:[.45,1.6],cae:.05,clase:te.petalo,brillo:.5,trans:.3,pinta:ft({base:"#2b2f9c",punta:"#4a63e0"})},e))}},papilionada(n,e,t,i){let a=i.bandera,r=i.corta??1,o=c=>H(14,c,t)*rt;n.verticilo=0,n.tubo([[0,-.62,-.2,.016],[0,-.3,-.1,.017],[0,-.05,-.04,.026]],7,{col:"#7d9350",dat:[te.tallo,.2,.4,.5]}),n.verticilo=1,n.con(de([0,-.04,-.06],[0,.35,1]),()=>n.torno(20,7,(c,u)=>[.025+.085*ie(c,.55),c*(.17+.05*ie(.5+.5*O(u*5),2))],{col:i.caliz,dat:[te.hoja,.3,.35,.5]}));let s=(c,u,f,h,d={})=>n.con(de([0,0,.05],c,d.g||0),()=>bt(n,{largo:u,ancho:f,beta:[.8,.6],cae:.18,copa:.3,clase:te.petalo,trans:.8,varia:.03,pasos:12,cara:8,pinta:ft(h),...d},e));n.verticilo=2,s([0,O(o(30))*.6+E(o(a.abre))*.7,O(o(a.abre))],a.largo,a.ancho,a,{muesca:.1,copa:a.copa??.25,cae:-.3});for(let c of[-1,1])s([c*H(.1,.5,t),.02,1],i.alas.largo,i.alas.ancho,i.alas,{g:c*1.1,beta:[1.1,.5],cae:.1});n.tubo([[0,-.03,.07,.02],[0,-.075,.17*r+.03,.05*r+.012],[0,-.05,.29*r+.03,.055*r+.01],[0,.03,.37*r+.03,.032*r+.006],[0,.1*r,.39*r+.03,.006]],12,{col:i.quilla,dat:[te.petalo,.8,.3,.5]}),n.verticilo=3;for(let c=0;c<10;c++){let u=c/10*ge,f=c?.014:.03,h=O(u)*f,d=c?E(u)*f:.032,p=i.corta?.62:.33;n.tubo([[h,d-.03,.06,.006],[h,d-.04,p*.55,.005],[h*1.4,d+.02+e()*.03,p,.004]],5,{col:"#f4eed2",dat:[te.petalo,.5,.2,.5]}),n.tubo([[h*1.4,d+.02,p-.01,.004],[h*1.4,d+.04,p+.02,.011],[h*1.4,d+.05,p+.045,.003]],5,{col:"#e0a92e",dat:[te.polen,.1,.2,e()]})}n.verticilo=4;let l=i.corta?.7:.36;n.tubo([[0,-.03,.06,.008],[0,-.035,l*.3,.017],[0,-.03,l*.62,.013],[0,0,l*.85,.006],[0,.07,l,.005]],7,{col:"#8fae55",dat:[te.piel,.3,.4,.5]}),n.con(de([0,.075,l]),()=>n.esfera(.012,8,{col:"#e8dd9a",dat:[te.polen,.1,.5,.5]}))},orquidea(n,e,t){let i=s=>H(10,s,t)*rt,a=ft({base:"#e9c2ea",punta:"#c986d6",veta:.16});n.verticilo=0,n.tubo([[0,-.1,-.5,.014],[0,-.04,-.2,.016],[0,0,0,.026]],7,{col:"#8a9a5a",dat:[te.tallo,.2,.4,.5]});let r=(s,l,c,u={})=>n.con(de([0,0,0],[E(s*rt)*E(i(86)),O(s*rt)*E(i(86)),O(i(86))],0,1).multiply(de([0,0,0],[0,1,0],u.g||0)),()=>bt(n,{largo:l,ancho:c,beta:[.95,.85],cae:.12,copa:.2,clase:te.petalo,trans:.8,varia:.03,pinta:a,pasos:9,cara:6,...u},e));n.verticilo=1,r(0,.5,.36),r(126,.48,.38),r(-126,.48,.38),n.verticilo=2,r(68,.5,.78,{beta:[.9,.55],onda:.06}),r(-68,.5,.78,{beta:[.9,.55],onda:.06});let o=ft({base:"#f2b434",garganta:"#f6d25c",punta:"#8d1c78",veta:.25,orilla:"#b13a96"});n.con(de([0,-.02,.05],[0,-.75,.62],0,1),()=>bt(n,{largo:.4,ancho:.95,beta:[.9,.5],cae:.6,copa:.9,onda:.12,muesca:.12,clase:te.petalo,trans:.7,varia:.02,pinta:o,pasos:10,cara:8},e)),n.verticilo=4,n.tubo([[0,0,.01,.03],[0,.03,.09,.036],[0,.02,.15,.03],[0,0,.17,.01]],9,{col:"#f7eef4",dat:[te.petalo,.5,.4,.5]})}};function su(n,e,t,i={}){let a=typeof e=="string"?Bp[e]:e;if(a.especial)return Fb[a.especial](n,t,i.abre??1,a),n.verticilo=0,n;if(Op(n,a,t,i),a.corona){let r=a.corona;n.verticilo=2;for(let o=0;o<r.vueltas;o++)for(let s=0;s<r.n/(i.fino<.6?2:1);s++){let l=s/(r.n/(i.fino<.6?2:1))*ge+o*.03,c=r.largo*(o?.62:1)*H(.92,1.05,t())*H(.4,1,i.abre??1),u=t()*.05,f=[0,.3,.55,.8,1].map(h=>[O(l+u*h)*(.06+c*h),.015+o*.02+E(h*ce*.8)*.045,E(l+u*h)*(.06+c*h),H(.0062,.003,h)]);n.tubo(f,4,{col:(h,d)=>We(r.col,d),dat:[te.petalo,.4,.2,.5]})}n.verticilo=0}if(a.florecitas){let r=a.florecitas;n.verticilo=3;for(let o=0;o<r.n;o++){let s=o/r.n*ge+.3;n.con(de([O(s)*.05,.02,E(s)*.05],[O(s)*.2,1,E(s)*.2]),()=>{n.torno(8,6,l=>[l<.9?H(r.radio,r.radio*1.5,l):r.boca,l*r.largo],{col:(l,c)=>We(r.col,ie(c,2)),dat:[te.petalo,.5,.2,.5]})})}n.verticilo=0}return n}var po=(n,e=.94,t={})=>(i,a)=>i.con(de([0,0,0],[0,1,0],0,e),()=>su(i,n,a,{sinPie:!0,fino:.8,...t}));var{araucaria:bh,helecho:zb,helechito:_h,cola:kp}=Na,Ob=(n,e,t)=>{let i=e.largo,a=.3*i;Gi(n,a,i*.016,e.nervio||"#7d8a4c");let r=(s,l,c,u,f)=>{let h=d=>[s[0]+E(l+f*d)*c*d,s[1]+O(l+f*d)*c*d,.04*i*E(d*2.4)];n.tubo([0,.5,1].map(d=>[...h(d),i*H(.012,.004,d)]),4,{col:e.nervio||"#7d8a4c",dat:[te.tallo,.2,.3,.5]});for(let d=0;d<u;d++)for(let p of[-1,1]){let v=(d+.6+(p>0?.3:0))/(u+.5),g=l+f*v+p*58*rt,m=i*.17*ie(E(ce*Me(.18+v*.78)),.6);n.con(de(h(v),[E(g),O(g),.08],0,1),()=>bt(n,{...e,tipo:"simple",largo:m,ancho:.62,beta:[.55,.62],pasos:3,cara:2,varia:.12,cae:.2},t))}},o=(e.abre??24)*rt;r([0,a,0],o,i*.72,9,-.18),r([0,a,0],-o,i*.7,9,.18);for(let s of[-1,1])n.con(de([0,a*.72,0],[s,.7,.1]),()=>bt(n,{...e,tipo:"simple",largo:i*.12,ancho:.6,beta:[.6,.6],pasos:3,cara:2},t))},Bb=(n,e,t)=>{let i=e.largo,a=i*.4,r=34;Gi(n,a,i*.016,"#a3a65a");for(let o=0;o<r;o++){let s=o/(r-1)*2-1,l=s*118*rt,c=i*.58*(1-.22*s*s);n.con(de([0,a+(1-s*s)*i*.08,0],[E(l),O(l),o%2?.1:-.02],o%2?.5:-.5,1),()=>bt(n,{...e,tipo:"simple",largo:c,ancho:.085,beta:[.45,.7],clase:te.paralela,pasos:5,cara:2,pliegue:.35,cae:.24+.5*t(),varia:.05},t))}},kb=(n,e,t)=>{let a=r=>.22*ie(E(ce*ie(Me(r*.97+.015),.78)),.8);for(let r=0;r<9;r++){let o=r/9*2-1,s=(r+1)/9*2-1,l=We(e.col,.3+.5*t());for(let c of[0,1]){let u=H(o,s,c/2),f=H(o,s,(c+1)/2);n.parche(1,12,(h,d)=>[H(u,f,h)*a(d),d,(c?1-h:h)*.03*E(ce*d)],{dat:[te.paralela,.6,.45,t()],col:c?We(e.col,.75):l,uv:(h,d)=>[d,h]})}}},Vb=(n=15,e=9)=>({tipo:"fronda",largo:1,pinnas:n,folio:{n:e},abre:70,silueta:t=>ie(Me(1-t),.8)*Nt(-.05,.12,t)}),Gb=(n,e)=>{for(let t=0;t<11;t++){let i=t/11*ge,a=[O(i),.06,E(i)];n.con(de([0,0,0],a,0,1),()=>{n.con(de([0,0,0],[0,1,0],(a[0]<0,0)),()=>bt(n,{largo:.47,ancho:.34,beta:[1,.75],dientes:[11,.32],pasos:14,cara:3,cae:0,varia:.1,col:["#3f6a2c","#7fa848"],trans:.7,brillo:.35},e))})}},Hb=(n,e,t,i=1,a=[0,0,0])=>{n.con(de(a,[O(e),0,E(e)],0,i),()=>t())},pa={araucarioxilon:{...bh,alto:36,semilla:41,tronco:{radio:.75,conicidad:.42,curva:.012,raiz:{sube:.9,fuera:.45,lobulos:6}},corteza:{tipo:"fisurada",col:["#2d2620","#7a6a58","#95866f"],celdas:9,talla:1.5,liquen:.35},eje:{...bh.eje,ramas:72,base:.46,largo:n=>.2*ie(1-n,.5)*ct(1,.45+n*3),angulo:[96,34]},hoja:{tipo:"agujas",filas:!0,largo:.11,ancho:.3,n:22,abre:40,grueso:.07,col:["#274b2a","#5d8640"],peciolo:0}},dicroidium:{alto:10,semilla:43,tronco:{radio:.24,punta:.016,curva:.09,raiz:{sube:.9,fuera:.4,lobulos:5}},corteza:{tipo:"fisurada",col:["#352c22","#857360","#a08f78"],celdas:10,talla:.9,liquen:.4},copa:{perfil:"domo",radio:4.2,base:.36,lobulos:9,puntos:620,finura:34,horqueta:{n:3,desde:.75,abre:44}},hoja:{tipo:"propia",dibuja:Ob,largo:.42,col:["#2f5320","#6a8f3d"],nervio:"#8c8a4c",trans:.75,brillo:.4,peciolo:0},ramita:{hojas:13,talla:.44,laterales:4,sub:0,madera:"#6f5f48",angulo:56,fondo:.5},follaje:{carta:1.3,cada:.5,madera:.07,max:1500}},neocalamites:{alto:5,semilla:45,rigidez:.03,tronco:{radio:.062,conicidad:.5,curva:.05,raiz:{sube:.5,fuera:.1,lobulos:1}},corteza:{tipo:"anillos",col:["#46592c","#86a052","#9fb066"],celdas:3,talla:.42},eje:{ramas:72,verticilo:6,base:.14,junta:1,angulo:[66,24],largo:n=>.045*ie(1-n*.8,.6),cae:.1,alza:.5,sinRamillas:!0,ramillas:2,ancho:.4,abre:30,desnuda:.1,robusta:.012},hoja:{tipo:"agujas",largo:.8,n:7,abre:30,grueso:.02,col:["#4d7a35","#93b659"],peciolo:0},ramita:{hojas:2,talla:.9,laterales:0,sinEje:!0,eje:.1,madera:"#6f8a45"},follaje:{carta:.44,cada:.6,max:260,cuelga:.25,afuera:.6,sube:.45,revuelto:.25,proporcion:.8}},conifera:{alto:13,semilla:47,tronco:{radio:.2,conicidad:.8,curva:.05,raiz:{sube:.8,fuera:.3,lobulos:5}},corteza:{tipo:"fisurada",col:["#33261d","#7d5f48","#94775c"],celdas:10,talla:.8},eje:{ramas:64,base:.1,junta:.95,angulo:[84,30],largo:n=>.24*ie(1-n,.7)*ct(1,.5+n*4),cae:.2,alza:.8,ramillas:8,ancho:.4,abre:46,desnuda:.2,fofo:.6},hoja:{tipo:"agujas",filas:!0,largo:.14,ancho:.34,n:20,abre:46,grueso:.045,col:["#2d4f2e","#678848"],peciolo:0},ramita:{hojas:62,talla:.22,laterales:7,sub:2,madera:"#6b523a",angulo:42},follaje:{carta:1,cada:.42,max:1500,sombra:.36}},pterophyllum:{alto:1.9,semilla:51,rigidez:.02,tronco:{alto:.75,radio:.12,punta:.95,curva:.05,panza:.15,raiz:{sube:.8,fuera:.3,lobulos:1}},corteza:{tipo:"bases",col:["#30271c","#75634a","#8b795d"],celdas:4,razon:.8,talla:.4},roseta:{hojas:22,angulo:[12,86],largo:1.25,ancho:.3,arco:.75,pliegue:.18,corona:.1,vence:.3,angosta:.45,secas:.1,pasos:[6,4,2]},hoja:{tipo:"pinnada",largo:1,foliolos:30,folio:{largo:.15,ancho:.2,beta:[.35,.3],cara:2,pasos:3,cae:.1,pliegue:.05},abre:82,silueta:n=>ie(E(ce*ie(n*.94+.05,.8)),.5),clase:te.paralela,col:["#41682f","#86a84c"],nervio:"#8d8a4e",trans:.6,brillo:.5}},clathropteris:{alto:.9,semilla:53,rigidez:.05,mata:{n:7,radio:.75,alto:.72,ancho:.16,abre:14,dibujos:1,cruce:2,sombra:.4,dibuja(n){n.tubo([0,.3,.65,1].map(e=>[.012*E(e*3),e*.98,0,H(.012,.006,e)]),6,{col:(e,t)=>We(["#5d4a2c","#7f8a48"],t),dat:[te.tallo,.2,.35,.5]})}},flores:{siempre:1,talla:.95,copa:-.18,lado:.12,arriba:1.6,alto:.97,dibuja:Gb},hoja:{}},sanmiguelia:{alto:.6,semilla:52,rigidez:.04,roseta:{hojas:10,angulo:[10,66],largo:.72,ancho:.44,arco:.45,pliegue:.3,vence:.3,angosta:.6,pasos:[7,4,3]},hoja:{tipo:"propia",largo:1,col:["#3a6a2a","#8fb94e"],nervio:"#a5b065",trans:.75,brillo:.5,dibuja:kb}},lepidopteris:{alto:1.5,semilla:54,rigidez:.03,tronco:{alto:.3,radio:.05,punta:.9,curva:.05,raiz:{sube:.6,fuera:.3,lobulos:1}},corteza:{tipo:"bases",col:["#30271d","#6f5d46","#87745a"],celdas:4,razon:.8,talla:.3},roseta:{hojas:13,angulo:[14,78],largo:1.35,ancho:.46,arco:.5,pliegue:.14,vence:.3,angosta:.62,secas:.08,pasos:[6,4,2]},hoja:{tipo:"fronda",largo:1,ancho:.46,pinnas:13,folio:{n:8},abre:60,col:["#3c5b36","#8ba062"],nervio:"#6f6a3e"}},wielandiella:{alto:1.7,semilla:56,rigidez:.03,tronco:{alto:.3,radio:.05,punta:.9,curva:.06,raiz:{sube:.8,fuera:.4,lobulos:1}},corteza:{tipo:"fisurada",col:["#362c20","#7e6b52","#95815f"],celdas:8,talla:.4},roseta:{hojas:9,angulo:[18,88],largo:.5,ancho:.3,arco:.6,pliegue:.16,vence:.3,angosta:.45,pasos:[4,3,2],brazos:{n:2,veces:3,largo:.5,abre:40,acorta:.8,talla:1}},hoja:{tipo:"pinnada",largo:1,foliolos:16,folio:{largo:.15,ancho:.34,beta:[.4,.4],cara:2,pasos:3,cae:.1,pliegue:.05},abre:78,silueta:n=>ie(E(ce*ie(n*.92+.06,.8)),.5),clase:te.paralela,col:["#456b30","#8fae54"],nervio:"#8d8a4e",trans:.6,brillo:.5}},araucaria:{...bh},braquifilum:{alto:17,semilla:57,tronco:{radio:.34,conicidad:.7,curva:.04,raiz:{sube:.8,fuera:.4,lobulos:6}},corteza:{tipo:"fibrosa",col:["#37271d","#85644c","#9c8068"],celdas:7,talla:1.1},eje:{ramas:92,base:.14,junta:.95,angulo:[66,22],largo:n=>.2*ie(E(ce*H(.24,.98,n)),.8),cae:.05,alza:.9,ramillas:9,ancho:.5,abre:40,desnuda:.18,fofo:1},hoja:{tipo:"agujas",filas:!0,largo:.12,ancho:.13,n:16,abre:22,grueso:.085,col:["#2f5538","#6f9150"],peciolo:0},ramita:{hojas:90,talla:.17,laterales:9,sub:3,madera:"#59693a",angulo:32,grueso:.016},follaje:{carta:1.15,cada:.46,max:2e3,sombra:.34}},ginkgo:{alto:17,semilla:59,tronco:{radio:.36,punta:.014,curva:.04,raiz:{sube:.8,fuera:.42,lobulos:6}},corteza:{tipo:"fisurada",col:["#40382e","#928672","#aca18d"],celdas:9,talla:1.1,liquen:.4},copa:{perfil:"huevo",radio:5,base:.2,lobulos:16,puntos:1150,finura:40,sube:.28},hoja:{tipo:"palmeada",largo:.085,col:["#3a6726","#769c40"],trans:.85,brillo:.35,peciolo:.75,cae:.3,polar:fa.ginkgo},ramita:{hojas:130,talla:.113,laterales:8,sub:2,madera:"#857863"},follaje:{carta:.95,cada:.34,madera:.08,max:2900,revuelto:1.1},caduca:!0,otono:["#f0c630","#e3ab1e"]},williamsonia:{alto:2.6,semilla:61,rigidez:.02,tronco:{alto:1,radio:.13,punta:.8,curva:.08,raiz:{sube:.8,fuera:.35,lobulos:1}},corteza:{tipo:"bases",col:["#2e261c","#7a684e","#93805f"],celdas:4,razon:.8,talla:.42},roseta:{hojas:13,angulo:[16,92],largo:1.05,ancho:.24,arco:.7,pliegue:.2,corona:.12,vence:.3,angosta:.42,secas:.08,pasos:[6,4,2],brazos:{n:3,veces:1,largo:.55,abre:46,acorta:.8,talla:.95}},hoja:{tipo:"pinnada",largo:1,foliolos:34,folio:{largo:.12,ancho:.24,beta:[.45,.5],cara:2,pasos:3,cae:.1,pliegue:.05},abre:72,silueta:n=>ie(E(ce*ie(n*.94+.05,.75)),.5),clase:te.paralela,col:["#355c2e","#7a9c48"],nervio:"#8d8450",trans:.55,brillo:.55},flores:{siempre:.9,n:4,talla:.34,copa:.5,sube:.12,radio:.2,dibuja:po("williamsonia")}},cicadeoidea:{alto:1.7,semilla:62,rigidez:.015,tronco:{alto:.66,radio:.36,punta:.82,curva:.02,panza:.24,raiz:{sube:.4,fuera:.12,lobulos:1}},corteza:{tipo:"bases",col:["#2b241b","#6f5d47","#8a765c"],celdas:7,razon:.8,talla:.8},roseta:{hojas:30,angulo:[8,98],largo:1.2,ancho:.24,arco:.7,pliegue:.3,corona:.2,vence:.3,angosta:.42,secas:.1,pasos:[6,4,2]},hoja:{tipo:"pinnada",largo:1,foliolos:40,folio:{largo:.125,ancho:.13,beta:[.4,.55],cara:2,pasos:3,pliegue:.1},abre:68,silueta:n=>ie(E(ce*ie(n*.94+.05,.72)),.5),clase:te.paralela,col:["#38592f","#7f9b4d"],nervio:"#968d54",trans:.5,brillo:.6}},pelourdea:{alto:.6,semilla:64,rigidez:.05,roseta:{hojas:20,angulo:[6,82],largo:.68,ancho:.14,arco:.7,pliegue:.4,vence:.3,angosta:.25,pasos:[6,4,2]},hoja:{tipo:"simple",largo:1,ancho:.13,beta:[.5,.85],clase:te.paralela,col:["#3f6d2f","#93b553"],nervio:"#a3ab62",trans:.7,brillo:.45}},arborescente:{...zb,alto:6.4,semilla:63},nilsonia:{alto:1.1,semilla:65,rigidez:.03,roseta:{hojas:13,angulo:[14,78],largo:1.05,ancho:.22,arco:.6,pliegue:.22,vence:.3,angosta:.4,pasos:[6,3,2]},hoja:{tipo:"propia",largo:1,col:["#3b6a2b","#8db24c"],nervio:"#97964f",trans:.7,brillo:.5,dibuja(n,e,t){Gi(n,.98,.012,e.nervio);let i=.08;for(;i<.96;){let a=H(.03,.1,t());for(let r of[-1,1]){let o=.105*ie(E(ce*Me(.1+i*.86)),.55),s=We(e.col,t());n.parche(3,2,(l,c)=>[r*l*o*(1-.1*c),i+c*a*.94+l*.03,.012*l],{dat:[te.paralela,.7,.5,t()],col:s,uv:(l,c)=>[c,l],voltea:r<0})}i+=a}}}},equisetites:{...kp,alto:1.7,semilla:67,mata:{...kp.mata,alto:1.7,ancho:.22,n:12,radio:.7}},coniopteris:{..._h,alto:.95,semilla:69,roseta:{hojas:12,angulo:[20,80],largo:1.05,ancho:.62,arco:.8,pliegue:.1,vence:.3,angosta:.72,pasos:[5,3,2]},hoja:{...Vb(13,9),ancho:.62,col:["#3d6b2b","#94b84f"],nervio:"#77703a"}},cladophlebis:{..._h,semilla:71,hoja:{..._h.hoja,col:["#365f2a","#7ea245"]}},weichselia:{alto:3.4,semilla:73,rigidez:.015,tronco:{alto:1.9,radio:.17,punta:.85,curva:.06,raiz:{sube:1.6,fuera:.9,lobulos:5,filo:2}},corteza:{tipo:"fibrosa",col:["#2f241a","#6f5a43","#87725a"],celdas:5,talla:.5},roseta:{hojas:13,angulo:[38,92],largo:2.3,ancho:.5,arco:.55,pliegue:.1,corona:.08,vence:.3,angosta:.6,secas:.08},hoja:{tipo:"fronda",largo:1,ancho:.5,pinnas:22,folio:{n:13},abre:66,col:["#34502a","#72863f"],nervio:"#6b5530"}},metasequoia:{alto:29,semilla:75,tronco:{radio:.62,conicidad:.8,curva:.012,acanala:.35,raiz:{sube:1.3,fuera:.7,lobulos:7,filo:1.6}},corteza:{tipo:"fibrosa",col:["#38221a","#8d6047","#a67d61"],celdas:7,talla:1.4},eje:{ramas:104,base:.12,junta:.95,angulo:[82,34],largo:n=>.215*ie(1-n,.75)*ct(1,.6+n*3),cae:.12,alza:.75,ramillas:10,ancho:.38,abre:50,falta:.12,desnuda:.18,fofo:.4},hoja:{tipo:"agujas",filas:!0,largo:.12,ancho:.4,n:20,abre:66,grueso:.036,col:["#305a26","#6d9443"],peciolo:0},ramita:{hojas:66,talla:.24,laterales:8,sub:2,madera:"#8a5f42",angulo:48},follaje:{carta:1.5,cada:.6,max:2100,sombra:.36,plana:.8},caduca:!0,otono:["#b9692f","#94482a"]},platanoide:{alto:19,semilla:77,tronco:{radio:.46,punta:.014,curva:.06,raiz:{sube:.8,fuera:.4,lobulos:6}},corteza:{tipo:"lisa",col:["#6f6a55","#a9a288","#c6c2aa"],talla:1.3,liquen:.35},copa:{perfil:"domo",radio:7,base:.28,lobulos:18,puntos:1500,finura:42,horqueta:{n:3,desde:.7,abre:38}},hoja:{tipo:"palmeada",largo:.2,col:["#2c5620","#648a36"],trans:.85,brillo:.4,peciolo:.35,cae:.45,onda:.05,polar:{abre:128,pasos:44,fondo:.42,lobulos:[[0,1,34],[58,.86,32],[-58,.86,32],[112,.55,26],[-112,.55,26]],agudo:.5,filo:.95,dientes:[3,.1]}},ramita:{hojas:42,talla:.195,laterales:6,sub:1,madera:"#857a5f",angulo:58},follaje:{carta:1.5,cada:.46,madera:.1,max:2200},caduca:!0,otono:["#c08a35","#93622a"]},driofilum:{alto:14,semilla:78,tronco:{radio:.34,punta:.014,curva:.07,raiz:{sube:.8,fuera:.4,lobulos:6}},corteza:{tipo:"fisurada",col:["#372e25","#85765f","#9d8e75"],celdas:9,talla:1,liquen:.45},copa:{perfil:"domo",radio:5.4,base:.26,lobulos:15,puntos:1300,finura:40,horqueta:{n:3,desde:.7,abre:36}},hoja:{tipo:"simple",largo:.17,ancho:.32,beta:[.9,1.05],dientes:[13,.1],col:["#2d5322","#6a8f3a"],trans:.75,brillo:.6,nervio:"#94a05a",cae:.35},ramita:{hojas:40,talla:.22,laterales:6,sub:1,madera:"#74684f",angulo:52},follaje:{carta:1.25,cada:.44,madera:.08,max:2100}},magnolia:{alto:9,semilla:79,tronco:{radio:.22,punta:.014,curva:.08,raiz:{sube:.8,fuera:.4,lobulos:5}},corteza:{tipo:"lisa",col:["#5d574a","#8f8977","#a9a491"],talla:1,liquen:.5},copa:{perfil:"huevo",radio:3.7,base:.2,lobulos:14,puntos:980,finura:36,horqueta:{n:3,desde:.6,abre:34}},hoja:{tipo:"simple",largo:.2,ancho:.42,beta:[.95,.85],col:["#25481d","#567d2f"],brillo:.95,trans:.5,nervio:"#93a055",cae:.3},ramita:{hojas:34,talla:.25,laterales:5,sub:1,madera:"#6f6654",punta:.3},follaje:{carta:1.05,cada:.4,madera:.06,max:1900},flores:{siempre:.85,n:70,talla:.4,copa:.5,lejos:.72,dibuja:po("magnolia")}},sabalites:{alto:8,semilla:81,tronco:{alto:5.6,radio:.2,punta:.85,curva:.08,raiz:{sube:.8,fuera:.4,lobulos:1}},corteza:{tipo:"anillos",col:["#4b4236","#8a7d69","#a09580"],celdas:7,talla:.7},roseta:{hojas:26,angulo:[6,126],largo:2.5,ancho:.86,arco:.7,pliegue:.3,corona:.05,vence:.7,angosta:.86,secas:.14,pasos:[6,4,2]},hoja:{tipo:"propia",dibuja:Bb,largo:1,col:["#345823","#749342"],nervio:"#a3a65a",trans:.7,brillo:.5}},cicada:{alto:2.2,semilla:83,rigidez:.015,tronco:{alto:.95,radio:.19,punta:.95,curva:.05,panza:.1,raiz:{sube:.7,fuera:.25,lobulos:1}},corteza:{tipo:"bases",col:["#2b241b","#6d5b44","#84715a"],celdas:5,razon:.8,talla:.5},roseta:{hojas:34,angulo:[8,104],largo:1.45,ancho:.3,arco:.8,pliegue:.4,corona:.08,vence:.3,angosta:.45,secas:.1,pasos:[7,4,2]},hoja:{tipo:"pinnada",largo:1,foliolos:48,folio:{largo:.17,ancho:.06,beta:[.45,.8],cara:2,pasos:3,pliegue:.2},abre:62,silueta:n=>ie(E(ce*ie(n*.94+.05,.7)),.5),clase:te.paralela,col:["#31552a","#6f9443"],nervio:"#a09a58",trans:.5,brillo:.7}},cobbania:{alto:.12,semilla:85,rigidez:0,flores:{siempre:1,flota:2.4,n:17,talla:.62,copa:.3,sube:.02,dibuja(n,e){for(let t=0;t<2;t++)for(let i=0;i<7-t*2;i++){let a=i/(7-t*2)*ge+t*.5;Hb(n,a,()=>bt(n,{largo:.45-t*.12,ancho:.92,beta:[1.1,.42],cae:-.25,copa:.3,pasos:8,cara:6,varia:.12,col:["#4f7f33","#9cc05c"],trans:.75,brillo:.6},e),1,[0,t*.05,0])}}},hoja:{}},nenufar:{alto:.25,semilla:87,rigidez:0,flores:{siempre:1,flota:2.2,n:16,talla:.7,copa:.06,sube:.015,dibuja(n,e){let t=(i,a,r,o)=>n.con(de([i,0,a],[O(o),0,E(o)],0,r),()=>fo(n,{largo:1,polar:{abre:168,pasos:40,nervios:["abanico",.35],radio:s=>1-.02*O(s*8)},cae:0,col:["#3b6a2c","#7da548"],brillo:.8,trans:.4,onda:.02},e));t(-.13,-.1,.32,1),t(.22,.2,.22,3.4),t(.26,-.24,.17,5),n.con(de([-.2,.03,.27],[0,1,0],0,.34),()=>po("nenufar",1)(n,e))}},hoja:{}},floridas:{alto:.8,semilla:89,rigidez:.06,mata:{n:11,radio:.5,alto:.72,ancho:.62,abre:32,dibujos:2,cruce:2,sombra:.4,dibuja(n,e){n.tubo([0,.35,.7,1].map(i=>[.02*E(i*4),i*.92,0,H(.012,.005,i)]),5,{col:"#6f7f42",dat:[te.tallo,.2,.3,.5]});for(let i=0;i<15;i++){let a=H(.08,.98,i/14),r=(i%2?1:-1)*H(74,26,a)*rt;n.con(de([.02*E(a*4),a*.92,0],[E(r),O(r),(e()-.3)*.7],(e()-.5)*.8),()=>bt(n,{largo:H(.32,.17,a),ancho:.52,beta:[.95,.95],dientes:[7,.08],pasos:9,cae:.7,col:["#3a6828","#86ac47"],trans:.8,brillo:.45},e))}}},flores:{siempre:.7,n:.75,talla:.15,copa:.4,lado:.5,arriba:.6,alto:.98,dibuja:po("manzano")},hoja:{}},roca:{alto:1.2,semilla:91,rigidez:0,roca:{talla:1,chata:.66},corteza:{tipo:"lisa",col:["#4d473d","#8a8273","#a69e8d"],celdas:5,talla:1,liquen:.7}},arenisca:{alto:1.2,semilla:93,rigidez:0,roca:{talla:1,chata:.55},corteza:{tipo:"lisa",col:["#6b4c38","#a67c5d","#c09a78"],celdas:3,talla:1,liquen:.2}},leno:{alto:1.4,semilla:95,rigidez:0,tronco:{radio:.45},leno:{largo:9,radio:.44,ramas:5},corteza:{tipo:"fibrosa",col:["#3a2f25","#857461","#9c8d77"],celdas:6,talla:1,liquen:.45}}};for(let n in da)pa[n]&&(pa[n].lejos=da[n]);function Wb(n=128){let e=Bt(77),t=Array.from({length:26},()=>[Ge((e()-.5)*14),Ge((e()-.5)*14),e()*ge,.3+e()]).filter(r=>r[0]||r[1]),i=new Uint8Array(n*n*4);for(let r=0;r<n;r++)for(let o=0;o<n;o++){let s=0,l=0;for(let[c,u,f,h]of t){let d=O((c*o+u*r)/n*ge+f)*h/Math.hypot(c,u);s+=d*c,l+=d*u}i.set([128+s*13,128+l*13,0,255],(r*n+o)*4)}let a=new Fn(i,n,n,xn,un);return a.wrapS=a.wrapT=Un,a.minFilter=Yt,a.magFilter=qt,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var Vp;function lu(n,e,{fondo:t="#2c3a24",nivel:i=0,corre:a=[.05,.02],claro:r=[.085,.125,.068]}={}){Vp??=Wb();let o={ola:{value:Vp},alturas:{value:n.alturas},ladoT:{value:n.lado},solD:{value:e.dir},solC:{value:e.sol.color},solI:{value:1},corre:{value:new Ze(...a)},claroA:{value:new W(...r)}},s=si(new Gr({transparent:!0}),"agua",o,[["#include <common>",`#include <common>
varying vec3 vMu;`],["#include <begin_vertex>","vec3 transformed=position;vMu=(modelMatrix*vec4(position,1.)).xyz;"]],[["#include <common>",`#include <common>
uniform sampler2D ola,alturas;uniform float ladoT,tiempo,solI;uniform vec3 solD,solC,cieloA,sueloA,ojo,claroA;uniform vec2 corre;varying vec3 vMu;`+ei],["#include <map_fragment>",`vec2 pA=vMu.xz;float hA=texture2D(alturas,pA/ladoT+.5).r,pr=vMu.y-hA;if(pr<-.05)discard;vec3 ve=normalize(ojo-vMu);float dA=distance(ojo,vMu);
 // Tres capas de rizos a escalas que no coinciden y rachas de viento: hay zonas lisas como espejo.
 float ra=smoothstep(.34,.66,fb(pA*.021+vec2(tiempo*.018,-tiempo*.011))),lj=smoothstep(12.,120.,dA);
 vec2 n1=texture2D(ola,mat2(.93,.37,-.37,.93)*pA*.043+corre*tiempo*.5).xy-.5,n2=texture2D(ola,mat2(.55,.83,-.83,.55)*pA*.137-corre.yx*tiempo*.9).xy-.5,n3=texture2D(ola,mat2(.2,.98,-.98,.2)*pA*.41+corre*tiempo*1.7).xy-.5;
 vec2 nq=(n1*.10+n2*mix(.05,.13,ra)+n3*mix(.02,.12,ra)*(1.-lj))*mix(1.,.5,lj);vec3 nA=normalize(vec3(nq.x,1.,nq.y));
 float fr=.02+.98*pow(1.-max(dot(nA,ve),0.),5.);vec3 rA=reflect(-ve,nA);rA.y=abs(rA.y);
 vec3 cie=mix(fogColor*1.05,cieloA*.36,smoothstep(.0,.55,rA.y));
 // Silueta de los \xE1rboles de la otra orilla, reflejada con altura irregular.
 float az=atan(rA.z,rA.x)*7.+pA.x*.013,li=.10+.16*ru(vec2(az,3.))+.09*ru(vec2(az*4.3,7.))+.03*ru(vec2(az*19.,1.));
 vec3 mon=cieloA*vec3(.050,.082,.040)*(.7+.6*ru(vec2(az*6.,rA.y*22.)));cie=mix(mon,cie,smoothstep(li-.035,li+.045,rA.y));
 float mA=fb(pA*.028+vec2(tiempo*.006,0.));vec3 ag=claroA*mix(vec3(1.25,1.08,.72),vec3(.80,1.05,1.0),smoothstep(.3,.7,mA))*(cieloA*.62+solC*solI*.24);ag=mix(ag,ag*vec3(.40,.58,.52),smoothstep(.2,1.8,pr))*mix(.86,1.16,ra)*(1.+(n1.x+n2.y)*1.1);
 vec3 co=mix(ag,cie,clamp(fr*1.35+.03,0.,1.));float br=pow(max(dot(rA,solD),0.),520.)*9.+pow(max(dot(rA,solD),0.),60.)*.10;co+=solC*solI*br*.35;
 float es=smoothstep(.10,.02,abs(pr-.05-.03*sin(tiempo*.7+pA.x*.6+pA.y*.4)))*.16;co+=es*cieloA*.5;
 diffuseColor=vec4(co,mix(.18,.96,smoothstep(.0,1.15,pr)));diffuseColor.a=max(diffuseColor.a*step(0.,pr),es*step(0.,pr));`]]),l=new ut(new En(n.lado,n.lado).rotateX(-ce/2),s);return l.position.y=i,l.renderOrder=5,l.frustumCulled=!1,l.userData.uniforms=o,l.userData.libera=()=>(l.geometry.dispose(),s.dispose()),l}var qb={esfera:n=>Pt(Pe(0,1-ie(2*n-1,2))),domo:n=>ie(Pe(0,1-ie(n,2.4)),.5)*Nt(-.02,.1,n+.04),huevo:n=>ie(E(ce*ie(Me(n),.72)),.7),parasol:n=>ie(Me(n),.55)*Pt(Pe(0,1-ie(n,5))),abanico:n=>(.25+.75*ie(n,.8))*Pt(Pe(0,1-ie(n,7))),columna:n=>ie(E(ce*Me(n*.94+.05)),.35)};function jb(n,e){let t=n.copa,i=n.alto,a=t.radio,r=t.base*i,o=i-r,s=i/(t.finura||40),l=qb[t.perfil||"esfera"],c=F=>a*l(Me((F-r)/o)),u=[],f=[];for(let F=0,G=0;F<(t.lobulos??9)&&G<400;G++){let k=H(.12,.9,ie(e(),.8)),U=F*nt+e()*.8,V=H(.42,.72,e())*(k>.8?.4:1),X=r+k*o,J=[O(U)*c(X)*V,X,E(U)*c(X)*V],j=a*H(.36,.54,e())*(t.lobulo??1);f.some(K=>Si(Qt(K.p,J))<(K.k+j)*.46)||(f.push({p:J,k:j}),F++)}let h=t.puntos||900;for(let F=0,G=0;F<h&&G<h*40;G++){let k;if(f.length){let U=f[xt(e()*f.length)],V=e()*2-1,X=e()*ge,J=Pt(1-V*V),j=U.k*ie(H(t.hueco??.28,1,e()),1/3);if(k=[U.p[0]+O(X)*J*j,U.p[1]+V*j*(t.chato??.72),U.p[2]+E(X)*J*j],k[1]<r*.96||k[1]>i||Gt(k[0],k[2])>c(k[1])*1.06)continue}else{let U=r+e()*o,V=e()*ge,X=c(U)*Pt(H(t.hueco??.15,1,e()));if(e()>ie(c(U)/a,2)+.05)continue;k=[O(V)*X,U,E(V)*X]}u.push(k),F++}let d=[],p=[],v=(F,G)=>(d.push(F),p.push(G),d.length-1),g=(e()-.5)*(n.tronco.curva??.08)*i,m=(e()-.5)*(n.tronco.curva??.08)*i,b=e()*ge,S=t.horqueta?r*t.horqueta.desde:r,y=v([0,0,0],-1),M=F=>{let G=F/i;return[g*G*(1+.6*E(G*5+b)),F,m*G*(1+.6*O(G*4+b))]},w=Pe(3,Ge(S/s));for(let F=1;F<=w;F++)y=v(M(S*F/w),y);let _=[];if(t.horqueta){let{n:F,abre:G}=t.horqueta,k=e()*ge;for(let U=0;U<F;U++){let V=k+U*ge/F+(e()-.5)*.6,X=G*rt*H(.7,1.15,e()),J=(r-S)*H(.95,1.35,e())+s*2,j=Pe(3,Ge(J/s)),K=y;for(let le=1;le<=j;le++){let ye=le/j,xe=X*(1-.45*ye);K=v(we(d[K],[O(V)*E(xe),O(xe),E(V)*E(xe)],J/j),K)}_.push(K)}}else _.push(y);let x=u.length,T=new Int32Array(x).fill(-1),L=new Float64Array(x).fill(1e18),C=new Uint8Array(x).fill(1),A=ie((t.alcance??9)*s,2),I=ie((t.llega??1.9)*s,2),P=0,R=()=>{for(let F=0;F<x;F++){if(!C[F])continue;let[G,k,U]=u[F];for(let V=P;V<d.length;V++){if(V<w*.6)continue;let X=d[V],J=(X[0]-G)**2+(X[1]-k)**2+(X[2]-U)**2;J<L[F]&&(L[F]=J,T[F]=V)}L[F]<I&&(C[F]=0)}P=d.length};R();let D=new Map;for(let F=0;F<220&&d.length<(t.tope||4200);F++){let G=new Map,k=F<30?1e18:A;for(let V=0;V<x;V++){if(!C[V]||L[V]>k)continue;let X=T[V],J=ot(Qt(u[V],d[X])),j=G.get(X);j?(j[0]+=J[0],j[1]+=J[1],j[2]+=J[2]):G.set(X,J)}if(!G.size)break;let U=0;for(let[V,X]of G){let J=p[V]<0?[0,1,0]:ot(Qt(d[V],d[p[V]])),j=ot(X);j=ot([j[0]+J[0]*(t.inercia??.35)+(e()-.5)*.3,j[1]+J[1]*(t.inercia??.35)+(t.sube??.12)+(e()-.5)*.3,j[2]+J[2]*(t.inercia??.35)+(e()-.5)*.3]);let K=we(d[V],j,s),le=D.get(V)||[];le.some(ye=>Si(Qt(d[ye],K))<s*.45)||(le.push(v(K,V)),D.set(V,le),U++)}if(!U)break;R()}return Xb(d,p,n,e)}function Xb(n,e,t,i){let a=n.length,r=n.map(()=>[]);for(let d=1;d<a;d++)r[e[d]].push(d);for(let d=0;d<2;d++)for(let p=a-1;p>0;p--){if(!r[p].length||e[p]<0)continue;let v=n[e[p]],g=n[r[p][0]];for(let m of[0,1,2])n[p][m]=H(n[p][m],(v[m]+g[m])/2,.4)}let o=new Float64Array(a);for(let d=a-1;d>=0;d--)o[d]=r[d].length?r[d].reduce((p,v)=>p+o[v],0):1;let s=t.tronco.radio,l=t.tronco.punta??.012,c=t.copa.reparto??2.15,u=d=>s*ie(o[d]/o[0],1/c),f=[],h=[[0,-1,0,0]];for(;h.length;){let[d,p,v,g]=h.pop(),m={p:[],s:[],nivel:g},b=v,S=d;for(p>=0&&(m.p.push([...n[p],ct(u(d)*1.25,u(p))]),m.s.push(b),b+=Si(Qt(n[d],n[p])));m.p.push([...n[S],u(S)]),m.s.push(b),!!r[S].length;){let M=[...r[S]].sort((w,_)=>o[_]-o[w]);for(let w of M.slice(1))h.push([w,S,b,g+1]);b+=Si(Qt(n[M[0]],n[S])),S=M[0]}let y=m.s[m.s.length-1]-v||1;for(let M=0;M<m.p.length;M++){let w=(m.s[M]-v)/y;m.p[M][3]=H(m.p[M][3],ct(l,m.p[M][3]),ie(w,g?1.6:3)),M&&(m.p[M][3]=Pe(m.p[M][3],m.p[M-1][3]-(g?.1:.16)*(m.s[M]-m.s[M-1])))}if(!g&&t.tronco.panza)for(let M of m.p)M[3]*=1+t.tronco.panza*E(ce*Me(M[1]/(t.copa.base*t.alto)));f.push(m)}return{tallos:f,brotes:Yb(f,t,i)}}function Yb(n,e,t){let i=[],a=e.follaje?.madera??.05,r=e.follaje?.cada??.5;for(let{p:o,s}of n){let l=t()*r;for(let c=1;c<o.length;c++){let u=c===o.length-1;if(o[c][3]>a&&!u)continue;let f=ot(Qt(o[c],o[c-1])),h=Si(Qt(o[c],o[c-1]));for(l-=h;l<0;){let d=Me(1+l/h);i.push({p:[0,1,2].map(p=>H(o[c-1][p],o[c][p],d)),d:f,s:H(s[c-1],s[c],d),fin:!1}),l+=r*(.7+.6*t())}u&&i.push({p:o[c].slice(0,3),d:f,s:s[c],fin:!0})}}return i}function Zb(n,e){let t=n.eje,i=n.alto,a=n.tronco.radio,r=[],o=[],s=26,l=(e()-.5)*(n.tronco.curva??.03)*i,c=(e()-.5)*(n.tronco.curva??.03)*i,u=e()*ge,f=m=>[l*m*m+.004*i*E(m*9+u),m*i,c*m*m+.004*i*O(m*8+u)],h=m=>Pe(a*ie(1-m,n.tronco.conicidad??.85),.012),d={p:[],s:[],nivel:0};for(let m=0;m<=s;m++){let b=ie(m/s,.92);d.p.push([...f(b),h(b)]),d.s.push(b*i)}r.push(d);let p=t.ramas,v=t.verticilo||0,g=t.base??.12;for(let m=0;m<p;m++){let b=v?xt(m/v)/er(p/v):m/p,S=H(g,.985,ie(b,t.junta??.9))+(e()-.5)*(v?.006:.012),y=v?m%v/v*ge+xt(m/v)*1.1+(e()-.5)*.35:m*nt+(e()-.5)*.4,M=(S-g)/(1-g),w=i*t.largo(M)*H(.82,1.12,e());if(w<.08||t.falta&&e()<t.falta*(1-M))continue;let _=H(t.angulo[0],t.angulo[1],M)*rt+(e()-.5)*.14,x=f(S),T=[O(y),0,E(y)],L=[],C=[],A=7,I=ct(h(S)*.62,w*(t.robusta??.014)+.008),P=x,R=S*i;for(let X=0;X<=A;X++){let J=X/A,j=_+(t.cae??.25)*E(J*ce*.62)-(t.alza??.35)*J*J;if(X){let K=[T[0]*E(j),O(j),T[2]*E(j)];P=we(P,K,w/A),R+=w/A}L.push([...P,Pe(I*(1-J*.86),.005)]),C.push(R)}r.push({p:L,s:C,nivel:1});let D=X=>{let J=Me(X)*A,j=ct(A-1,xt(J)),K=L[j],le=L[j+1];return[[0,1,2].map(ye=>H(K[ye],le[ye],J-j)),ot(Qt(le,K)),H(C[j],C[j+1],J-j)]},F=Pe(2,Ge((t.ramillas??10)*ie(w/(i*.2),.7))),G=t.ancho??.42;for(let X=0;X<F;X++){let J=H(t.desnuda??.2,.97,(X+.5)/F),[j,K,le]=D(J),ye=X%2?1:-1,xe=w*G*ie(1-J*.8,.8)*H(.75,1.15,e()),ne=ot(hn([0,1,0],K)),fe=(t.abre??55)*rt,ve=ot(we(we(K.map(Le=>Le*O(fe)),ne,ye*E(fe)),[0,1,0],(e()-.5)*(t.fofo??.25)-(t.pende??.05)));if(xe>.5&&!t.sinRamillas){let Le=[0,.5,1].map(be=>[...we(we(j,ve,xe*be),[0,1,0],-(t.pende??.05)*xe*be*be),H(ct(.018,I*.5),.004,be)]);r.push({p:Le,s:[le,le+xe*.5,le+xe],nivel:2})}let _e=Pe(1,Ge(xe/(n.follaje.cada??.6)));for(let Le=0;Le<_e;Le++)o.push({p:we(we(j,ve,xe*Le/_e),[0,1,0],-(t.pende??.05)*xe*ie(Le/_e,2)),d:ve,s:le+xe*Le/_e,fin:Le===_e-1,plano:t.plano})}let[k,U,V]=D(.94);o.push({p:k,d:U,s:V,fin:!0,plano:t.plano})}return o.push({p:f(.97),d:[0,1,0],s:i*.97,fin:!0},{p:f(.9),d:[.1,1,.1],s:i*.9,fin:!0}),{tallos:r,brotes:o}}function Jb(n,e){let t=n.roseta,i=n.tronco?.alto??0,a=[],r=[],o=(e()-.5)*2*(n.tronco?.curva??.1)*i,s=(e()-.5)*2*(n.tronco?.curva??.1)*i,l=u=>[o*ie(u,1.7),u*i,s*ie(u,1.7)],c=[[l(1),ot([o*.8,i||1,s*.8]),1,i]];if(i>.05){let u=[],f=[];for(let h=0;h<=14;h++){let d=h/14;u.push([...l(d),n.tronco.radio*H(1,n.tronco.punta??.72,d)*(1+(n.tronco.panza??0)*E(d*ce))]),f.push(d*i)}a.push({p:u,s:f,nivel:0})}if(t.brazos){c.length=0;let u=(f,h,d,p,v,g)=>{let m=g?t.brazos.n:0,b=we(f,h,d);a.push({p:[0,.35,.7,1].map(M=>[...we(we(f,h,d*M),[0,1,0],.12*d*M*M),p*H(1,.8,M)]),s:[0,.35,.7,1].map(M=>v+d*M),nivel:t.brazos.veces-g+1});let S=we(b,[0,1,0],.12*d);if(!m)return c.push([S,ot(we(h,[0,1,0],.5)),t.brazos.talla??1,v+d]);let y=e()*ge;for(let M=0;M<m;M++){let w=y+M*ge/m+(e()-.5)*.5,_=(t.brazos.abre??38)*rt*H(.75,1.2,e()),x=Ia(h),T=hn(h,x);u(S,ot(we(we(h.map(L=>L*O(_)),x,E(_)*O(w)),T,E(_)*E(w))),d*(t.brazos.acorta??.72),p*.78,v+d,g-1)}};u(l(1),[0,1,0],t.brazos.largo,n.tronco.radio*(n.tronco.punta??.72),i,t.brazos.veces)}for(let[u,f,h,d]of c){let p=t.hojas,v=Ia(f),g=hn(f,v);for(let m=0;m<p;m++){let b=m/Pe(1,p-1),S=m*(t.giro?t.giro*rt:nt)+(e()-.5)*.2,y=H(t.angulo[0],t.angulo[1],ie(b,t.reparto??.9))*rt+(e()-.5)*.12,M=we(v.map(x=>x*O(S)),g,E(S)),w=t.largo*h*(t.crece?t.crece(b):H(.8,1,E(ce*ct(1,b+.25))))*H(.9,1.08,e()),_=we(we(u,f,-(t.corona??.12)*b*(n.tronco?.radio??.1)*6),M,(n.tronco?.radio??.03)*.6);r.push({b:_,fuera:ot(M),dir:f,inc:y,L:w,W:w*t.ancho,arco:(t.arco??1)*H(.8,1.2,e()),t:b,s:d,seca:t.secas&&b>1-t.secas})}}return{tallos:a,brotes:[],frondas:r}}function $b(n,e){let t=n.mata,i=[];for(let a=0;a<t.n;a++){let r=a*nt+e()*.7,o=(t.radio??.3)*Pt((a+.3*e())/t.n),s=(t.abre??12)*rt*(o/(t.radio||1))+(e()-.5)*.12,l=t.alto*H(.72,1.1,e()),c=xt(e()*(t.dibujos??2));i.push({p:[O(r)*o,0,E(r)*o],d:ot([O(r)*E(s),O(s),E(r)*E(s)]),giro:e()*ce,h:l,w:l*t.ancho,cual:c,az:e()})}return{tallos:[],brotes:[],pies:i}}function Kb(n,e){let{largo:t,radio:i,ramas:a=4}=n.leno,r=[],o=[],s=e()*ge,l=[];for(let c=0;c<=12;c++){let u=c/12,f=ct(1,ct(u,1-u)*16+.12);r.push([(u-.5)*t,i*.62+E(u*4+s)*i*.12,E(u*3+s)*t*.02,i*H(1,.66,u)*f]),o.push(u*t)}l.push({p:r,s:o,nivel:1});for(let c=0;c<a;c++){let u=H(.3,.9,e()),f=H(.2,ce-.2,e()),h=i*H(.8,3,e()),d=r[Ge(u*12)],p=ot([.7,E(f),O(f)]);l.push({p:[0,.5,1].map(v=>[...we(d.slice(0,3),p,h*v),i*.24*H(1,.5,v)]),s:[0,h/2,h],nivel:2})}return{tallos:l,brotes:[]}}function Qb(n,e,t){let i=e.flores,a=[],r=(o,s,l,c=1)=>a.push({p:o,n:ot(s),t:i.talla*c*H(.8,1.15,t()),s:l,az:t()});if(i.flota)for(let o=0;o<i.n;o++){let s=o*nt,l=i.flota*Pt((o+.4*t())/i.n);r([O(s)*l,(i.sube??.03)+.012*t(),E(s)*l],[(t()-.5)*.12,1,(t()-.5)*.12],0)}else if(n.pies)for(let o of n.pies)t()<(i.n??1)&&r(we(o.p,o.d,o.h*(i.alto??.97)),we(we(o.d,[O(o.giro),0,E(o.giro)],i.lado??.3),[0,1,0],i.arriba??.2),0);else if(n.frondas){let o=n.frondas[0];for(let s=0;s<i.n;s++){let l=s*nt,c=[O(l),0,E(l)];r(we(we(o.b,o.dir,i.sube??.1),c,s?i.radio??.12:0),we([0,1,0],c,s?.7:0),0)}}else{let o=n.brotes.filter(l=>l.fin),s=[0,1,2].map(l=>o.reduce((c,u)=>c+u.p[l],0)/Pe(1,o.length));for(let l=0;l<i.n&&o.length;l++){let c=o[xt(t()*o.length)],u=ot(Qt(c.p,s));r(we(c.p,ot(we(c.d,u,.6)),(e.follaje?.carta??1)*(i.lejos??.62)),we(we(u,[0,1,0],i.arriba??.75),c.d,.4),c.s)}}n.flores=a}var Gp=(n,e=1)=>{let t=Bt(e*7919+(n.semilla||1)),i=n.mata?$b(n,t):n.copa?jb(n,t):n.eje?Zb(n,t):n.roseta?Jb(n,t):n.leno?Kb(n,t):{tallos:[],brotes:[]};return n.flores&&Qb(i,n,t),i},Hp=[{lados:1,minimo:0,cartas:1,crece:1,cruce:2,frondas:1},{lados:.62,minimo:.022,cartas:.42,crece:1.5,cruce:1,frondas:.72},{lados:.4,minimo:.05,cartas:.13,crece:2.5,cruce:1,frondas:.45}];function Wp(n,e,t=0){let i=Hp[t],a=[],r=[],o=[],s=[],l=[],c=[],u=Pe(...n.tallos.map(d=>d.s[d.s.length-1]),.01),f=e.tronco?.raiz??{sube:1.1,fuera:.55,lobulos:5};for(let[d,{p,s:v,nivel:g}]of n.tallos.entries()){if(p[0][3]<i.minimo&&g)continue;let m=[0];for(let T=1;T<p.length-1;T++){let L=p[m[m.length-1]],C=ot(Qt(p[T],L)),A=ot(Qt(p[T+1],p[T])),I=Si(Qt(p[T],L));(tr(C,A)<1-.006*(1+t*3)||Zt(p[T][3]-L[3])>L[3]*(.16+t*.12)||I>(g?14+t*12:5)*p[T][3]*2||!g&&p[T][1]<p[0][3]*6)&&m.push(T)}m.push(p.length-1);let b=p[0][3],S=Pe(3,Ge((g?Me(4+b*34,4,10):Me(12+b*10+(f.lobulos||0)*1.6,10,b>1.4?46:30))*i.lados)),y=a.length/3,M=Pe(1,Ge(ge*b/(e.corteza?.talla??.9))),w=g?0:.25+b*.3,_=Ia(ot(Qt(p[m[1]],p[0]))),x=0;for(let T=0;T<m.length;T++){let L=m[T],C=p[L],A=ot(Qt(p[m[ct(m.length-1,T+1)]],p[m[Pe(0,T-1)]]));_=ot(Qt(_,A.map(P=>P*tr(_,A))));let I=hn(A,_);T&&(x+=Gt(Si(Qt(C,p[m[T-1]])),C[3]-p[m[T-1]][3]));for(let P=0;P<=S;P++){let R=P/S*ge,D=C[3],F=0;if(!g&&t<3){let U=C[1]/(b*f.sube*2.2),V=ie(.5+.5*O(R*(f.lobulos||5)+1.7*E(R*2+d)),f.filo??1.3);F=Qa(-U)*f.fuera*(.35+.95*V),D*=1+F+(e.tronco.acanala||0)*(V-.5)*Qa(-U*.12)}let G=we(_.map(U=>U*O(R)),I,E(R));a.push(C[0]+G[0]*D,C[1]+G[1]*D-(T?0:w),C[2]+G[2]*D);let k=ot([G[0],G[1]+F*.35,G[2]]);r.push(Ge(k[0]*127),Ge(k[1]*127),Ge(k[2]*127),0),o.push(P/S*M,(x-(T?0:w))/(e.corteza?.talla??.9)),s.push(Ge(255*v[L]/u),Ge(255*Me(C[3]/(e.tronco?.radio||.1))),Ge(255*(d*.37%1)),g?Ge(255*Nt(0,.35,T/(m.length-1))*.5+127):255),l.push(C[0],C[1],C[2])}}for(let T=0;T<m.length-1;T++)for(let L=0;L<S;L++){let C=y+T*(S+1)+L,A=C+S+1;c.push(C,C+1,A,C+1,A+1,A)}}if(!a.length)return null;let h=new It;return h.setAttribute("position",new Je(Float32Array.from(a),3)),h.setAttribute("normal",new Je(Int8Array.from(r),4,!0)),h.setAttribute("uv",new Je(Float32Array.from(o),2)),h.setAttribute("vida",new Je(Uint8Array.from(s),4,!0)),t||h.setAttribute("eje",new Je(Float32Array.from(l),3)),h.setIndex(new Je(a.length/3>65535?Uint32Array.from(c):Uint16Array.from(c),1)),h}function qp(n,e,t=0,i=1,a=0,r=0){let o=Hp[t],s=Bt(i*31+5+t),l=e.follaje||{},c=Pe(...n.tallos.map(x=>x.s[x.s.length-1]),.01),u=[],f=[],h=[],d=[],p=[],v=[],g=n.brotes,m=[],b=g.length?g.map(x=>x.p):(n.frondas||n.pies||n.flores||[]).map(x=>x.L?we(x.b,x.fuera,x.L*.5):x.p),S=[0,1,2].map(x=>b.reduce((T,L)=>T+L[x],0)/Pe(1,b.length)),y=[0,1,2].map(x=>Pe(.1,Pt(b.reduce((T,L)=>T+(L[x]-S[x])**2,0)/Pe(1,b.length))*1.9));S[1]-=y[1]*.35;let M=Pe(.05,g.length?(l.carta??1)*o.crece*1.6:0,...(n.frondas||[]).map(x=>Pe(x.L,x.W*1.6)*1.15),...(n.pies||[]).map(x=>Pe(x.h,x.w*2)*1.2),...(n.flores||[]).map(x=>x.t*1.3)),w=(x,T,L,C,A,I,P,R,D)=>(u.push(...x),f.push(Ge(T[0]/M*32767),Ge(T[1]/M*32767),Ge(T[2]/M*32767),0),h.push(Ge(L[0]*127),Ge(L[1]*127),Ge(L[2]*127),0),d.push(Ge(C*255),Ge(A*255),Ge(I*255),Ge(P*255)),p.push(Ge(255*Me(R/c)),D,Ge(s()*255),0),u.length/3-1);if(n.pies&&t>=(e.mata.desde||0))for(let x of n.pies){if(t&&x.az>[1,.62,.36][t])continue;let T=t?1:e.mata.cruce??1,L=t>1?1:2;for(let C=0;C<T;C++){let A=x.giro+C*ce/T,I=x.w/2*[1,1.25,1.6][t],P=[O(A),0,E(A)];P=ot(Qt(P,x.d.map(F=>F*tr(P,x.d))));let R=hn(P,x.d),D;for(let F=0;F<=L;F++){let G=F/L,k=we(x.d.map(V=>V*G*x.h),R,(e.mata.dobla??.12)*x.h*G*G),U=[-1,1].map(V=>w(x.p,we(k,P,V*I),ot(we(we([0,1,0],R,.35),P,V*.3)),.5+V*.5,G,H(e.mata.sombra??.5,1,G),x.az,0,x.cual));D&&v.push(D[0],D[1],U[0],D[1],U[1],U[0]),D=U}}}if(n.frondas)for(let x of n.frondas){if(t&&n.frondas.length>9&&x.t*7.77%1>o.frondas)continue;let T=(e.roseta.pasos||[9,5,3])[t],L=n.frondas.length>9?[1,1.16,1.42][t]:1,C=s(),A=ot(hn(x.dir,x.fuera)),I=e.roseta.pliegue??.3,P=x.seca?1:0,R=[0,0,0],D=[];for(let F=0;F<=T;F++){let G=F/T,k=x.inc+x.arco*ie(G,e.roseta.dobla??1.5)*(x.inc>1.9?.25:1),U=we(x.dir.map(K=>K*O(k)),x.fuera,E(k)),V=ot(we(x.dir.map(K=>K*E(k)),x.fuera,-O(k)));F&&(R=we(R,U,x.L/T));let X=x.W/2*L,J=t<2?[-1,0,1]:[-1,1],j=J.map(K=>{let le=we(we(R,A,K*X*(1-I*.35)),V,Zt(K)*X*I*(e.roseta.pliega??1)*(1-1.6*G*(e.roseta.vence??.4)));return w(x.b,le,ot(we(V,A,-K*I*.9)),.5+K*.5,G,H(.55,1,G)*(x.seca?.6:1),C,x.s,P)});if(F)for(let K=0;K<J.length-1;K++)v.push(D[K],D[K+1],j[K],D[K+1],j[K+1],j[K]);D=j}}if(g.length){let x=(l.max??1700)*o.cartas,T=g.length*(l.dobles??1),L=ct(1,x/T),C=(l.carta??1)*H(1,o.crece,t?1:0);for(let A of g)for(let I=0;I<(l.dobles??1);I++)s()>L*(A.fin?1.25:.9)||m.push([A,C*H(.78,1.16,s())*(A.fin?1:.88)]);for(let[A,I]of m){let P=[0,1,2].map(V=>(A.p[V]-S[V])/y[V]),R=ot(P.map((V,X)=>V/y[X])),D=Si(P),F=ot(we(we(A.d,R,l.afuera??.35),[0,1,0],l.sube??.1).map(V=>V+(s()-.5)*(l.revuelto??.7))),G=H(l.sombra??.42,1,Nt(.3,1.25,D))*H(.78,1,Nt(-1,.7,P[1])),k=s(),U=A.plano?1:o.cruce;for(let V=0;V<U;V++){let X=ot(hn(F,A.plano?[0,1,0]:[s()-.5,s()-.5,s()-.5]));A.plano&&(X=tp(X,F,(s()-.5)*.7)),V&&(X=ot(hn(F,X)));let J=hn(X,F),j=tr(J,we(R,[0,1,0],.4))<0?J.map(ve=>-ve):J,K=I*(l.proporcion??1)/2,le=(l.cuelga??.16)*I,ye=t?1:2,xe=(ve,_e)=>ot(we(we(we(R,j,l.plana??.55),X,ve*.35),F,(_e-.5)*.35)),ne=-(l.mete??.12)*I,fe;for(let ve=0;ve<=ye;ve++){let _e=ve/ye,Le=we(we(F.map(qe=>qe*(_e*I+ne)),[0,1,0],-le*_e*_e),j,-.1*I*_e*(1-_e)),be=[-1,1].map(qe=>w(A.p,we(Le,X,qe*K),xe(qe,_e),.5+qe*.5,_e,G,k,A.s,t>1?r:0));fe&&v.push(fe[0],fe[1],be[0],fe[1],be[1],be[0]),fe=be}}}}for(let x of n.flores||[]){if(t<(e.flores.desde||0)||t&&x.az>[1,.5,.22][t])continue;let T=[4,2,1][t],L=x.t/2*[1,1.35,1.9][t],C=Ia(x.n),A=hn(x.n,C),I=x.az*ge,P=we(C.map(F=>F*O(I)),A,E(I)),R=hn(x.n,P),D=u.length/3;for(let F=0;F<=T;F++)for(let G=0;G<=T;G++){let k=G/T*2-1,U=F/T*2-1,V=k*k+U*U,X=w(x.p,we(we(we([0,0,0],P,k*L),R,U*L),x.n,(e.flores.copa??.25)*L*(V-.5)),ot(we(we(x.n,P,k*.35),R,U*.35)),G/T,F/T,1,x.az,x.s,a);p[X*4+3]=255}for(let F=0;F<T;F++)for(let G=0;G<T;G++){let k=D+F*(T+1)+G;v.push(k,k+1,k+T+1,k+1,k+T+2,k+T+1)}}if(!v.length)return null;let _=new It;return _.setAttribute("position",new Je(Float32Array.from(u),3)),_.setAttribute("fuera",new Je(Int16Array.from(f),4,!0)),_.setAttribute("normal",new Je(Int8Array.from(h),4,!0)),_.setAttribute("uvH",new Je(Uint8Array.from(d),4,!0)),_.setAttribute("vida",new Je(Uint8Array.from(p),4,!0)),_.setIndex(new Je(u.length/3>65535?Uint32Array.from(v):Uint16Array.from(v),1)),_.userData.tam=M,_}function jp(n,e,t){let{talla:i,chata:a=.62,filo:r=.5}=n.roca,o=Bt((n.semilla||1)*31+t*977),s=[22,12,7][e],l=[14,8,5][e],c=Array.from({length:11},()=>{let S=o()*ge,y=o()*1.6-.6,M=Math.sqrt(Pe(0,1-y*y));return[O(S)*M,y,E(S)*M,H(.62,.95,o())]}),u=[o()*9,o()*9,o()*9],f=[],h=[],d=[],p=[],v=[];for(let S=0;S<=l;S++)for(let y=0;y<=s;y++){let M=y%s/s*ge,w=S/l*ce,_=[O(M)*E(w),O(w),E(M)*E(w)],x=1;for(let[L,C,A,I]of c){let P=_[0]*L+_[1]*C+_[2]*A;P>0&&(x=Math.min(x,H(1,I/P,P>I?.94:0)))}x*=1+.05*E(_[0]*5+u[0])*O(_[2]*6+u[1])+.025*E(_[1]*13+_[0]*11+u[2]);let T=[_[0]*x*i,(_[1]*x*a+a*.42)*i,_[2]*x*i*.84];f.push(...T),h.push(y/s*Pe(1,Ge(i*2.2)),S/l*Pe(1,Ge(i*1.4))),d.push(0,255,Ge(255*o()),Ge(255*H(.45,1,Pe(0,Math.min(1,T[1]/(i*.4)))))),p.push(0,0,0)}for(let S=0;S<l;S++)for(let y=0;y<s;y++){let M=S*(s+1)+y,w=M+s+1;v.push(M,M+1,w,M+1,w+1,w)}let g=new It;g.setAttribute("position",new Je(Float32Array.from(f),3)),g.setIndex(new Je(Uint16Array.from(v),1)),g.computeVertexNormals();let m=g.attributes.normal.array,b=new Int8Array(m.length/3*4);for(let S=0;S<=l;S++){let y=S*(s+1)*3,M=y+s*3;for(let w=0;w<3;w++)m[y+w]=m[M+w]=m[y+w]+m[M+w]}for(let S=0;S<m.length/3;S++){let y=Gt(m[S*3],m[S*3+1],m[S*3+2])||1;for(let M=0;M<3;M++)b[S*4+M]=Ge(m[S*3+M]/y*127)}return g.setAttribute("normal",new Je(b,4,!0)),g.setAttribute("uv",new Je(Float32Array.from(h),2)),g.setAttribute("vida",new Je(Uint8Array.from(d),4,!0)),e||g.setAttribute("eje",new Je(Float32Array.from(p),3)),g}var Yp=["madera","follaje","solido"];function e_(n,e,t,i){let a=new _n;return n.cuerpo(a,Bt((n.semilla||1)*53+i*7),t,e),a.idx.length?a.geometria({verticilos:!0,ejes:!t}):null}var Xp={lejos:1},t_=(n,e=1)=>{let t=Pe(2,n)*e,i=Math.min(t*6*(n<5?1.7:1)*Xp.lejos,112+(Xp.lejos-1)*56),a=Math.min(t*3.2,i*.86);return[[0,0,t*1.15,t*1.25],[t*1.15,t*1.25,a*.94,a],[a*.94,a,i*.93,i]]};function cu(n,e,{px:t=512,corte:i=512,variantes:a=2,niveles:r=[0,1,2],detalle:o=1,crece:s}={}){let l=Bt((e.semilla||1)*101+7),c=e.follaje||{},u=!!e.roseta,f=!!e.mata,h=[],d=[0,-1,-1,-1],p=(A,I)=>A.con(new st().makeScale(1/e.roseta.ancho,1,1/e.roseta.ancho),()=>Hi(A,{...I,largo:.96,sinPeciolo:!0,cae:0,varia:0},l));if(f){let A=e.mata,I=P=>R=>R.con(new st().makeScale(1/A.ancho,1,1/A.ancho),()=>P(R,l));for(let P=0;P<(A.dibujos??2);P++)h.push(I((R,D)=>A.dibuja(R,D,P,!1)));e.florece&&(d[1]=h.length,h.push(I((P,R)=>A.dibuja(P,R,0,!0)))),e.fructifica&&(d[3]=h.length,h.push(I((P,R)=>A.dibuja(P,R,0,!1,!0))))}else u?(h.push(A=>p(A,e.hoja)),h.push(A=>p(A,{...e.hoja,col:["#5d4526","#8a6b3c"],nervio:"#6d5330",trans:.2,clase:7}))):e.ramita&&(h.push(A=>Da(A,e,l)),h.push(A=>Da(A,e,l)),e.florece&&(d[1]=h.length,h.push(A=>Da(A,e,l,{desnuda:!e.florece.conHoja,extra:e.florece.dibuja}))),e.caduca&&(d[2]=h.length,h.push(A=>Da(A,e,l,{desnuda:!0}))),e.fructifica&&(d[3]=h.length,h.push(A=>Da(A,e,l,{extra:e.fructifica.dibuja}))));let v=0;e.ramita&&r.includes(2)&&(v=h.length,h.push(A=>{let I=[0,1].map(()=>{let R=new _n;return Da(R,e,l),R}),P=9;A.tubo([0,.4,.8].map(R=>[.015*Math.sin(R*5),R,0,.009-R*.007]),4,{col:e.ramita.madera||"#6a5a41",dat:[0,0,.25,.5]});for(let R=0;R<P;R++){let D=R/(P-1),F=R%2?1:-1,G=R===P-1?.05:F*(78-50*D+14*(l()-.5))*.01745,k=R%3/2,U=.4*(.72+.42*l()),V=R===P-1?0:.1+.05*l(),X=[Math.sin(G)*V,.02+D*.6+Math.cos(G)*V,.05-k*.14];A.tubo([[0,.02+D*.6,0,.004],[...X,.003]],3,{col:e.ramita.madera||"#6a5a41",dat:[0,0,.25,.5]}),A.pega(I[R%2],de(X,[Math.sin(G),Math.cos(G),(l()-.5)*.4],(l()-.5)*1.1,U),1.08-k*.26)}}));let g=0;e.flores&&(g=h.length,h.push(A=>A.con(de([0,.5,0],[0,0,1],0,1),()=>e.flores.dibuja(A,l))));let m=2,b=Math.ceil(h.length/2),S=Math.round(t*(e.angosta??e.roseta?.angosta??(u?.5:f?Me(e.mata.ancho,.25,1):1))),y=h.length?rp(n,h,{columnas:m,ancho:S,alto:t}):null,M=e.corteza?cp(n,e.corteza,i):null,w=[e.alto,e.rigidez??.012],_=t_(e.alto,o*(e.detalle??1)),x={value:new ht(1,e.flores?.siempre??0,0,0)},T={tinteA:{value:new W(...bn(e.otono?.[0]||"#c8892c"))},tinteB:{value:new W(...bn(e.otono?.[1]||"#a3411f"))}},L=[],C=[];for(let A=0;A<a;A++){let I=Gp(e,A+1);for(let P of r){let R=e.roca?jp(e,P,A):M&&I.tallos.length?Wp(I,e,P):null,D=y?qp(I,e,P,A+1,g,v):null,F=e.cuerpo?e_(e,I,P,A):null,G=[..._[P]];P===r[0]&&(G[0]=G[1]=0),P===r[r.length-1]&&(G[2]=1e8,G[3]=1e9);let k={v:A,l:P,tramo:G};R&&(k.madera={g:R,...gp({corteza:M,porte:w,tramo:G,crece:s,conEje:P===0,liquen:e.corteza.liquen??0})}),F&&(k.solido={g:F,...vp({porte:w,tramo:G,crece:s,temporada:x,conEje:P===0})}),D&&(k.follaje={g:D,...mp({cartas:y,tam:D.userData.tam,porte:w,columnas:m,filas:b,tramo:G,cuales:d,plana:u,clave:f?"m":"",relieve:e.relieve??.7,pasa:c.pasa,temporada:x,tinte:T,crece:s})}),C[P]=((R?.index.count||0)+(D?.index.count||0)+(F?.index.count||0))/3,L.push(k)}}return{sp:e,partes:L,temporada:x,tinte:T,tri:C,cartas:y,piel:M,tramos:_,libera(){y?.libera(),M?.libera();for(let A of L)for(let I of Yp)A[I]&&(A[I].g.dispose(),A[I].m.dispose(),A[I].d.dispose())}}}function Zp(n,e,t=!0){let i=[];for(let a of n.partes)for(let r of Yp){let o=a[r];if(!o)continue;let s=new ra(new Float32Array(e*4),4),l=o.g.clone();l.setAttribute("ind",s);let c=new Wa(l,o.m,e);c.customDepthMaterial=o.d,c.castShadow=t,c.receiveShadow=!0,c.frustumCulled=!1,c.count=0,c.userData={v:a.v,l:a.l,tramo:a.tramo,ind:s,parte:r},i.push(c)}return i}var Hn=6,n_=(n,e)=>{let t=n*2-1,i=e*2-1,a=(t+i)/2,r=(t-i)/2;return new W(a,1-Math.abs(a)-Math.abs(r),r).normalize()},Jp="uniform mat4 projectionMatrix,modelViewMatrix;out vec2 vU;out vec3 vN;out vec4 vD;",i_=`in vec3 position;in vec4 fuera,normal,uvH,vida;uniform float tam;uniform vec2 rejilla;uniform vec4 temporada,cuales;${Jp}
void main(){float cual=floor(vida.y*255.+.5),r=fract(uvH.w*11.01),t=1.;
 if(vida.w>.5)t=step(r,temporada.y);else if(cuales.y>=0.&&r<temporada.y)cual=cuales.y;else if(cuales.w>=0.&&fract(r*9.7+.3)<temporada.w)cual=cuales.w;else if(fract(r*5.3+.17)>temporada.x){if(cuales.z>=0.)cual=cuales.z;else t=0.;}
 vec3 p=position+fuera.xyz*tam*t;vU=(vec2(mod(cual,rejilla.x),floor(cual/rejilla.x))+(uvH.xy+.02)/1.04)/rejilla;vN=normal.xyz;vD=vec4(uvH.z,uvH.w,vida.z,max(vida.w,cual==cuales.y?1.:0.));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,a_=`precision highp float;in vec2 vU;in vec3 vN;in vec4 vD;uniform sampler2D atlas,atlasN;uniform vec4 temporada;uniform vec3 tinteA,tinteB;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
// El follaje fino se retrata por trama: conserva la densidad real de la copa aunque cada hoja mida menos de un pixel.
void main(){vec4 c=texture(atlas,vU);float uT=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy)+floor(vD.y*197.)*vec2(5.,3.),vec2(.06711056,.00583715))));if(c.a<.08+.62*uT)discard;vec3 a=c.rgb/c.a;a*=a;float l=dot(a,vec3(.3,.6,.1));
 vec3 oto=mix(tinteA,tinteB,fract(vD.y*3.1))*(.45+l*4.2);a=mix(a,oto,clamp(temporada.z*1.5-fract(vD.y*5.7)*.5,0.,1.)*(1.-vD.w));a*=mix(.86,1.14,fract(vD.y*8.3));float g=dot(a,vec3(.3,.6,.1));a=mix(mix(vec3(g),a,.80)*vec3(1.05,.95,.92),a,vD.w);
 vec4 n=texture(atlasN,vU)/c.a;float h=vD.x*vD.x;o0=vec4(sqrt(a*mix(.5,1.,h)),1.);o1=vec4(normalize(vN)*.5+.5,n.z);}`,r_=`in vec3 position;in vec4 normal,vida;in vec2 uv;${Jp}
void main(){vU=uv;vN=normal.xyz;vD=vida;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,o_=`precision highp float;in vec2 vU;in vec3 vN;in vec4 vD;uniform sampler2D pielC;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
void main(){vec4 c=texture(pielC,vU);o0=vec4(c.rgb*sqrt(mix(.5,1.,vD.w)*.9),1.);o1=vec4(normalize(vN)*.5+.5,0.);}`,s_=`in vec3 position;in vec4 normal,color,dato;in vec2 uv;in float verticilo;uniform vec4 temporada;out vec2 vU;out vec3 vN,vC;flat out vec4 vD;uniform mat4 projectionMatrix,modelViewMatrix;
void main(){float t=verticilo>179.5?step((verticilo-180.)/70.+.06,temporada.w):verticilo>99.5?step((verticilo-100.)/70.+.06,temporada.y):1.;vU=uv;vN=normal.xyz;vC=color.rgb*color.rgb;vD=vec4(dato.x,dato.yzw/255.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position*t,1.);}`,l_=`precision highp float;in vec2 vU;in vec3 vN,vC;flat in vec4 vD;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;${ei}${Ss}
void main(){vec3 c=vC,n=normalize(vN);vec2 r=vec2(0.);float t,b,s;tejido(vU,vD,c,r,t,b,s);o0=vec4(sqrt(clamp(c*s,0.,1.)),1.);o1=vec4(n*.5+.5,t*.4);}`,cr=new Gn;function $p(n,e,{px:t=128,variante:i=0}={}){let a=e.partes.filter(m=>m.v===i),r=a[Math.min(1,a.length-1)],o=new cn,s=[],l=1,c=1;if(r.follaje){let m=r.follaje,b=new Ui({glslVersion:ca,vertexShader:i_,fragmentShader:a_,side:tn,blending:Kn,uniforms:m.uniforms}),S=new ut(m.g,b);S.frustumCulled=!1,o.add(S),s.push(b),m.g.computeBoundingBox()}if(r.madera){let m=new Ui({glslVersion:ca,vertexShader:r_,fragmentShader:o_,side:jn,blending:Kn,uniforms:r.madera.uniforms}),b=new ut(r.madera.g,m);b.frustumCulled=!1,o.add(b),s.push(m),r.madera.g.computeBoundingBox()}if(r.solido){let m=new Ui({glslVersion:ca,vertexShader:s_,fragmentShader:l_,side:tn,blending:Kn,uniforms:r.solido.uniforms}),b=new ut(r.solido.g,m);b.frustumCulled=!1,o.add(b),s.push(m),r.solido.g.computeBoundingBox()}let u=[r.follaje,r.madera,r.solido].filter(Boolean).map(m=>m.g.boundingBox),f=r.follaje?r.follaje.uniforms.tam.value*.55:0,h=Math.max(...u.map(m=>Math.max(-m.min.x,m.max.x,-m.min.z,m.max.z)))+f,d=Math.max(...u.map(m=>m.max.y))+f,p=Math.min(0,...u.map(m=>m.min.y));c=(p+d)/2,l=Math.hypot(h,(d-p)/2)*.96;let v=Ms(Hn*t,Hn*t),g=()=>{let m=n.autoClear,b=Gc(Hn*t,Hn*t);n.setRenderTarget(b),n.setClearColor(0,0),n.clear(),n.autoClear=!1;for(let S=0;S<Hn;S++)for(let y=0;y<Hn;y++){let M=n_((y+.5)/Hn,(S+.5)/Hn);Object.assign(cr,{left:-l,right:l,top:l,bottom:-l,near:.1,far:l*4}),cr.updateProjectionMatrix(),cr.up.set(0,1,0),cr.position.set(0,c,0).addScaledVector(M,l*2),cr.lookAt(0,c,0),cr.updateMatrixWorld(),b.viewport.set(y*t,S*t,t,t),b.scissor.set(y*t+1,S*t+1,t-2,t-2),b.scissorTest=!0,n.setRenderTarget(b),n.render(o,cr)}b.scissorTest=!1,b.viewport.set(0,0,b.width,b.height),n.autoClear=m,Hc(n,b,v)};return g(),{t:v,radio:l,cy:c,dibuja:g,libera:()=>(v.dispose(),s.forEach(m=>m.dispose()))}}var c_=new En(2,2);function Kp(n,e,t,i){let a={foto:{value:e.t.textures[0]},fotoN:{value:e.t.textures[1]},medida:{value:new Ze(e.radio,e.cy)},tramo:{value:new ht(...i)},cal:{value:new ht(...n.sp.lejos||[1,1,1,.37])},temporada:n.temporada},r=new bi({alphaToCoverage:!0,side:tn});si(r,"lejano",a,[["#include <common>",`#include <common>
attribute vec4 ind;uniform vec2 medida;uniform vec4 tramo;uniform vec3 ojo;uniform float lupa;varying vec3 vPl,vEj;varying vec2 vOct;varying float vFun;varying vec4 vInd;varying mat3 vGiro;`],["#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);"],["#include <begin_vertex>",`mat4 mI=modelMatrix*instanceMatrix;float eI=length(mI[1].xyz);vec3 oI=mI[3].xyz;vec3 cI=oI+vec3(0.,medida.y*eI,0.);vec3 ve=normalize(ojo-cI);ve.y=max(ve.y,.03);ve=normalize(ve);
 vec3 rI=normalize(cross(vec3(0.,1.,0.),ve)),uI=cross(ve,rI);vec3 pI=(rI*position.x+uI*position.y)*medida.x;
 mat3 gI=mat3(mI[0].xyz/eI,mI[1].xyz/eI,mI[2].xyz/eI);vGiro=gI;vPl=transpose(gI)*pI/medida.x;vec3 dO=transpose(gI)*ve;vEj=dO;dO/=abs(dO.x)+dO.y+abs(dO.z);vOct=vec2(dO.x+dO.z,dO.x-dO.z)*.5+.5;
 float dI=distance(oI,ojo)*lupa/eI;vFun=smoothstep(tramo.x,mix(tramo.x,tramo.y,.5),dI);vInd=ind;vec3 transformed=transpose(gI)*(pI+vec3(0.,medida.y,0.))+transpose(gI)*ve*medida.x*.35;`]],[["#include <common>",`#include <common>
${ir}uniform sampler2D foto,fotoN;uniform vec4 cal,temporada;uniform float muestras;varying vec3 vPl,vEj;varying vec2 vOct;varying float vFun;varying vec4 vInd;varying mat3 vGiro;
float trama(vec2 p){p=floor(p);return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 desdeOct(vec2 q){q=q*2.-1.;float a=(q.x+q.y)*.5,b=(q.x-q.y)*.5;return normalize(vec3(a,1.-abs(a)-abs(b),b));}`],["#include <map_fragment>",`float veL=vFun*vInd.w;if(veL<.999)veL=floor(veL*muestras+trama(gl_FragCoord.xy))/muestras;if(veL<=0.)discard;vec2 gL=clamp(vOct*${Hn}.-.5,vec2(0.),vec2(${Hn-1}.)),iL=min(floor(gL),vec2(${Hn-2}.)),fL=smoothstep(.35,.65,gL-iL);
 vec2 gx=dFdx(vPl.xy+vPl.zz)/${Hn*2}.,gy=dFdy(vPl.xy+vPl.zz)/${Hn*2}.;vec4 cA=vec4(0.);vec2 qL=vec2(0.);float mejor=-1.;
 // Mezcla de las cuatro vistas vecinas: la copa gira sin saltos ni punteado.
 for(int k=0;k<4;k++){vec2 e=vec2(float(k&1),float(k>>1)),i=iL+e;float w=mix(1.-fL.x,fL.x,e.x)*mix(1.-fL.y,fL.y,e.y);if(w<.02)continue;
  vec3 dL=desdeOct((i+.5)/${Hn}.),rL=normalize(cross(vec3(0.,1.,0.),dL)),uL=cross(dL,rL);vec2 pL=vec2(dot(vPl,rL),dot(vPl,uL))*.5+.5;if(any(lessThan(pL,vec2(.01)))||any(greaterThan(pL,vec2(.99))))continue;
  vec2 q=(i+pL)/${Hn}.;cA+=textureGrad(foto,q,gx,gy)*w;if(w>mejor){mejor=w;qL=q;}}
 if(mejor<0.)discard;float aA=(cA.a-cal.w)/min(max(fwidth(vPl.y)*2.2,.18),cal.w*1.9)+.5;// Sin hojas, las varas finas se ven como una bruma de ramas y no como puntos.
 float dS=clamp(1.-temporada.x-temporada.y,0.,1.);aA=mix(aA,cA.a*cA.a*1.05,dS*.95);if(aA<.04)discard;diffuseColor.a=clamp(aA,0.,1.)*veL;
 vec3 alb=cA.rgb/max(cA.a,.02);alb*=alb*mix(vec3(.93,.98,.90),vec3(1.09,1.03,1.02),vInd.x);diffuseColor.rgb=alb*cal.rgb;// Donde la mejor vista no tiene copa, la normal sale de una copa redonda.
 float aN=textureGrad(foto,qL,gx,gy).a;vec3 pS=normalize(vPl+vEj*sqrt(max(0.,1.-dot(vPl,vPl)))+vec3(0.,.55,0.));vec4 nA=mix(vec4(pS*.5+.5,.4),textureGrad(fotoN,qL,gx,gy)/max(aN,.02),smoothstep(.04,.30,aN));nA=mix(nA,vec4(pS*.5+.5,0.),dS*.88);diffuseColor.rgb*=1.-.16*dS;`],["#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(mat3(viewMatrix)*(vGiro*(nA.xyz*2.-1.)));"],["#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 {float nl=dot(normal,directLight.direction);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(1.2,1.3,.5)*nA.w*clamp(-nl*.75+.35,0.,1.)*.19;
  // La copa se da sombra a s\xED misma: el lado contrario al sol queda m\xE1s oscuro.
  float lS=smoothstep(-.35,.75,dot(normalize(mat3(viewMatrix)*(vGiro*pS)),directLight.direction));
  reflectedLight.directDiffuse*=mix(.22,1.28,lS);}irradiance+=ambiente(normal)*.86;`]]);let o=c_.clone(),s=new ra(new Float32Array(t*4),4);o.setAttribute("ind",s);let l=new Wa(o,r,t);return l.frustumCulled=!1,l.receiveShadow=!1,l.count=0,l.userData={ind:s,uniforms:a},l}var u_=new st,yh=new Ni,mo=new Jn;function uu(n,e,{px:t=128}={}){let i=[];function a(d,p,{lejos:v=!0,alcance:g=1e9,sombra:m=!0,celda:b=36,foto:S=1,ligera:y=!1}={}){let M=C=>xt(C.x/b)*4096+xt(C.z/b);p=[...p].sort((C,A)=>M(C)-M(A));let w=1+Pe(...d.partes.map(C=>C.v)),_=p.length,x={E:d,n:_,V:w,alcance:g,x:new Float32Array(_),y:new Float32Array(_),z:new Float32Array(_),c:new Float32Array(_),s:new Float32Array(_),t:new Float32Array(_),a:new Float32Array(_),v:new Uint8Array(_),nivel:new Uint8Array(_),crece:new Float32Array(_).fill(1),ve:new Float32Array(_).fill(1),radio:1,alto:d.sp.alto,sale:[],lista:p};p.forEach((C,A)=>{x.x[A]=C.x,x.y[A]=C.y,x.z[A]=C.z,x.t[A]=C.talla,x.c[A]=O(C.giro)*C.talla,x.s[A]=E(C.giro)*C.talla,x.a[A]=C.azar,x.v[A]=C.v%w});let T=Array.from({length:w},(C,A)=>x.v.reduce((I,P)=>I+(P===A),0));for(let C of Zp(d,Pe(1,...T),m)){let{v:A,l:I}=C.userData,P=x.sale.find(R=>R.v===A&&R.l===I);P?(C.instanceMatrix=P.mat,C.geometry.setAttribute("ind",P.ind)):x.sale.push(P={v:A,l:I,tramo:C.userData.tramo,mallas:[],ind:C.userData.ind,mat:C.instanceMatrix,n:0}),C.renderOrder=I,P.mallas.push(C),n.add(C)}if(v){let C=d.tramos[2];x.retratos=[];for(let A=0;A<w;A++){let I=$p(e,d,{px:Math.max(32,Math.round(t*S/16)*16),variante:A}),P=Kp(d,I,Pe(1,T[A]),[C[2],C[3],0,0]);x.retratos.push(I),P.renderOrder=3,x.sale.push({v:A,l:3,tramo:[C[2],C[3],1e8,1e9],mallas:[P],ind:P.userData.ind,mat:P.instanceMatrix,n:0}),n.add(P)}for(let A of x.sale)if(A.l===2)for(let I of A.mallas)for(let P of[I.material,I.customDepthMaterial])P.uniforms.tramo.value.set(A.tramo[0],A.tramo[1],C[2],C[3]);for(let A of x.sale)A.l===2&&(A.tramo=[A.tramo[0],A.tramo[1],C[2],C[3]])}if(g<1e8){let C=Pe(...x.sale.map(A=>A.l));for(let A of x.sale)if(A.l===C){A.tramo=[A.tramo[0],A.tramo[1],g*.78,g];for(let I of A.mallas)for(let P of[I.material,I.customDepthMaterial])P.uniforms.tramo.value.set(...A.tramo)}}if(y)for(let C of x.sale){let A=d.tramos[0][3];if(C.l===0){C.tramo=[0,0,A*.985,A];for(let I of C.mallas)I.castShadow=!1,I.material.uniforms.tramo.value.set(...C.tramo)}if(C.l===1){for(let I of C.mallas)I.material.uniforms.tramo.value.set(A*.97,A*.985,C.tramo[2],C.tramo[3]);C.tramo=[0,0,C.tramo[2],C.tramo[3]];for(let I of C.mallas)I.customDepthMaterial.uniforms.tramo.value.set(...C.tramo)}}let L=d.partes[0];for(let C of[L.madera,L.follaje,L.solido])C&&(C.g.computeBoundingSphere(),x.radio=Pe(x.radio,C.g.boundingSphere.radius+Gt(C.g.boundingSphere.center.x,C.g.boundingSphere.center.z)+(C===L.follaje?C.uniforms.tam.value*.5:0)));x.celdas=[];for(let C=0;C<_;){let A=M(p[C]),I=C,P=1e9,R=-1e9,D=1e9,F=-1e9,G=1e9,k=-1e9;for(;C<_&&M(p[C])===A;C++){let U=p[C];P=ct(P,U.x),R=Pe(R,U.x),D=ct(D,U.z),F=Pe(F,U.z),G=ct(G,U.y),k=Pe(k,U.y)}x.celdas.push({ini:I,fin:C,x:(P+R)/2,y:(G+k)/2+x.alto/2,z:(D+F)/2,r:Gt(R-P,k-G,F-D)/2+x.radio*1.3})}return i.push(x),x}let r=0;function o(d,p,v){let g=p.n++,m=p.mat.array,b=g*16;m[b]=m[b+10]=d.c[v],m[b+1]=m[b+3]=m[b+4]=m[b+6]=m[b+7]=m[b+9]=m[b+11]=0,m[b+2]=-d.s[v],m[b+5]=d.t[v],m[b+8]=d.s[v],m[b+12]=d.x[v],m[b+13]=d.y[v],m[b+14]=d.z[v],m[b+15]=1;let S=p.ind.array;S[g*4]=d.a[v],S[g*4+1]=d.crece[v],S[g*4+2]=v,S[g*4+3]=d.ve[v]}function s(d){for(let p of d.sale){for(let v of p.mallas)v.count=p.n,v.visible=p.n>0;p.n&&(p.mat.clearUpdateRanges(),p.mat.addUpdateRange(0,p.n*16),p.mat.needsUpdate=!0,p.ind.clearUpdateRanges(),p.ind.addUpdateRange(0,p.n*4),p.ind.needsUpdate=!0)}}function l(d,p,v){d.updateMatrixWorld(),yh.setFromProjectionMatrix(u_.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse));let g=d.position.x,m=d.position.y,b=d.position.z;r=0;let S=v?v.x-g:0,y=v?v.y-m:0,M=v?v.z-b:0,w=S*S+y*y+M*M||1,_=v?ct(1,v.dt*1.7):1,x=mn.lupa.value;for(let T of i){for(let P of T.sale)P.n=0;let L=T.alto*.5,C=p?p.x*T.alto:0,A=p?p.z*T.alto:0,I=Gt(C,A);for(let P of T.celdas)P.d=Gt(P.x-g,P.y-m,P.z-b)-P.r;T.celdas.sort((P,R)=>P.d-R.d);for(let P of T.celdas){if(P.d*x>T.alcance)break;if(mo.center.set(P.x+C*.5,P.y,P.z+A*.5),mo.radius=P.r+I*.5,!!yh.intersectsSphere(mo))for(let R=P.ini;R<P.fin;R++){let D=T.t[R],F=T.x[R],G=T.y[R],k=T.z[R],U=Gt(F-g,G-m,k-b);if(U*x>T.alcance||(mo.center.set(F+C*D*.5,G+L*D,k+A*D*.5),mo.radius=T.radio*D+I*D*.5,!yh.intersectsSphere(mo)))continue;if(r++,T.alto*D>(v?.alto??1.8)){let X=1;if(v&&v.r>0&&!(v.g===T&&v.i===R)){let j=G+T.alto*D*.62,K=Pe(0,ct(.97,((F-g)*S+(j-m)*y+(k-b)*M)/w));X=Gt(F-g-S*K,(j-m-y*K)*.8,k-b-M*K)<v.r+T.radio*D*(T.ve[R]<.5?.72:.62)?0:1}let J=T.ve[R];J!==X&&(T.ve[R]=X>J?ct(X,J+_):Pe(X,J-_))}let V=U*x/D;for(let X of T.sale)X.v!==T.v[R]||V<X.tramo[0]||V>X.tramo[3]||o(T,X,R)}}s(T)}return r}function c(){for(let d of i){for(let v of d.sale)v.n=0;if(d.alcance<1e8){for(let v of d.sale)for(let g of v.mallas)g.visible=!1;continue}let p=Pe(...d.sale.filter(v=>v.l<3).map(v=>v.l));for(let v=0;v<d.n;v++)for(let g of d.sale)g.v===d.v[v]&&g.l===p&&o(d,g,v);for(let v of d.sale){let g=v.mallas.flatMap(m=>m.customDepthMaterial?[m.customDepthMaterial.uniforms.tramo.value]:[]);v.guarda=g.map(m=>m.toArray()),g.forEach(m=>m.set(0,0,1e8,1e9))}s(d)}}let u=()=>{for(let d of i)for(let p of d.sale)p.guarda&&(p.mallas.filter(v=>v.customDepthMaterial).forEach((v,g)=>v.customDepthMaterial.uniforms.tramo.value.set(...p.guarda[g])),p.guarda=null)};function f(d,p,{chicas:v=!0,vale:g}={}){let m=d.origin,b=d.direction,S=p?Gt(p.x-m.x,p.y-m.y,p.z-m.z):1e9,y=null,M=null;for(let T of i){if(g&&!g(T))continue;let L=T.alto>1.7,C=T.radio*.66,A=T.alto*.44;if(!(!L&&(!v||!p)))for(let I of T.celdas){let P=I.x-m.x,R=I.y-m.y,D=I.z-m.z;if(L){let F=P*b.x+R*b.y+D*b.z;if(P*P+R*R+D*D-F*F>I.r*I.r)continue}else if(Gt(I.x-p.x,I.z-p.z)>I.r+1)continue;for(let F=I.ini;F<I.fin;F++){let G=T.t[F];if(T.crece[F]<.15)continue;if(!L){let be=Gt(T.x[F]-p.x,T.z[F]-p.z)/(T.radio*G*.8+.12);be<1&&(!M||be<M.e)&&(M={g:T,i:F,e:be,t:S});continue}if(T.ve[F]<.5)continue;let k=(m.x-T.x[F])/(C*G),U=(m.y-T.y[F]-T.alto*G*.6)/(A*G),V=(m.z-T.z[F])/(C*G),X=b.x/(C*G),J=b.y/(A*G),j=b.z/(C*G),K=X*X+J*J+j*j,le=k*X+U*J+V*j,ye=le*le-K*(k*k+U*U+V*V-1),xe=1e9;ye>0&&(xe=(-le-Math.sqrt(ye))/K,xe<0&&(xe=1e9));let ne=T.x[F]-m.x,fe=T.z[F]-m.z,ve=b.x*b.x+b.z*b.z||1e-9,_e=(ne*b.x+fe*b.z)/ve,Le=m.y+b.y*_e-T.y[F];_e>0&&Le>0&&Le<T.alto*G*.6&&Gt(m.x+b.x*_e-T.x[F],m.z+b.z*_e-T.z[F])<Pe(.5,T.alto*G*.03)&&(xe=ct(xe,_e)),xe<S+1&&(!y||xe<y.t)&&(y={g:T,i:F,t:xe})}}}let w=M&&(!y||y.t>S-.5)?M:y;if(!w)return null;let{g:_,i:x}=w;return{g:_,i:x,t:w.t,x:_.x[x],y:_.y[x],z:_.z[x],talla:_.t[x],alto:_.alto*_.t[x],radio:_.radio*_.t[x]}}function h(){for(let d of i){for(let p of d.sale)for(let v of p.mallas)n.remove(v),v.geometry.dispose(),v.dispose(),p.l===3&&(v.material.dispose(),v.customDepthMaterial?.dispose());d.retratos?.forEach(p=>p.libera()),d.E.libera()}i.length=0}return{grupos:i,limpia:ap,toca:f,libera:h,siembra:a,reparte:l,todas:c,vuelve:u,get visibles(){return r},retrata:d=>d.retratos?.forEach(p=>p.dibuja())}}dp(Bi);var Sh=new Ve,Mh=new Ve,go=new W,wh=new W,vo=new W,Ah=new W;function hu(n,e,{era:t=1,sombra:i=2048,neblina:a=[90,420],reflejos:r=!0}={}){let o=kc(),s=new Ca("#fff",6);o.u.era.value=t,n.add(o.malla,s,s.target);let l=n.fog=new Wo("#fff",...a);s.castShadow=!0,s.shadow.mapSize.set(i,i),s.shadow.radius=1.6,s.shadow.autoUpdate=!1;let c=null;mn.tiempo=Bn.tiempo;let u={hora:10.5,agua:0,calor:.6,azimut:-38,era:t,relleno:1},f=new W(.4,.7,.3),h=0,d=-9,p=!1;function v(){let y=u.hora,M=Math.sin((y-6)/12*Math.PI),w=1-Nt(-.16,.14,M),_=Pe(1-Nt(.05,.55,M),u.dorado||0),x=u.azimut*rt+(y-12)/12*.9,T=Pe(.16,M)*1.05;Bn.noche.value=w,go.set(E(x)*O(T),E(T),O(x)*O(T)).normalize(),o.u.sol.value.set(E(x)*O(T),M<0?-.15:E(T),O(x)*O(T)).normalize(),o.u.luna.value.set(-.45,.62,.5).normalize(),f.copy(w>.5?o.u.luna.value:go),o.u.lluvia.value=u.agua,o.u.era.value=u.era,s.color.set("#fff1dc").lerp(Sh.set("#ffb067"),_*.75).lerp(Mh.set("#8fb0ea"),w),s.intensity=H(7.2,3.7,w)*(1-.8*u.agua)*(1-.35*_*(1-w));let L=H(u.relleno,.4,w)*(1-.25*u.agua);mn.cieloA.value.set("#9fc4f2").lerp(Sh.set("#cfd6da"),u.agua*.8).lerp(Mh.set("#f3b98d"),_*.35*(1-w)).lerp(Mh.set("#4f6fae"),w).multiplyScalar(2.5*L),mn.sueloA.value.set("#8f8656").lerp(Sh.set("#3a4a5e"),w).multiplyScalar(1.05*L),Jd(u.era,w,u.agua,l.color),r&&Math.abs(d-y-u.agua*3)>.35&&(d=y+u.agua*3,n.environment=o.entorno(e),n.environmentIntensity=.75),p=!0}function g(y,M){let _=Math.pow(1.22,Math.ceil(Math.log(Pe(6,M))/Math.log(1.22)));if(_!==h){h=_;let A=s.shadow.camera;Object.assign(A,{left:-_,right:_,top:_,bottom:-_,near:1,far:420}),A.updateProjectionMatrix(),s.shadow.bias=-4e-4,s.shadow.normalBias=_/i*3.2}let x=2*_/i;vo.copy(f),go.set(0,1,0).cross(vo).normalize(),wh.crossVectors(vo,go);let T=Ge(y.dot(go)/x)*x,L=Ge(y.dot(wh)/x)*x,C=y.dot(vo);Ah.set(0,0,0).addScaledVector(go,T).addScaledVector(wh,L).addScaledVector(vo,C),s.target.position.copy(Ah),s.position.copy(Ah).addScaledVector(vo,200),s.updateMatrixWorld(),s.target.updateMatrixWorld(),s.shadow.needsUpdate=!0}let m=new Gn(-1,1,1,-1,0,1),b=new jt(1,1);m.layers.set(5);function S(y,M,w=2048){c||(c=new Ca("#000",0),c.castShadow=!0,c.shadow.mapSize.set(w,w),c.shadow.autoUpdate=!1,c.shadow.radius=1.4,c.shadow.camera.layers.enableAll(),s.layers.enable(5),c.layers.enable(5),n.add(c,c.target));let _=y*1.12;Object.assign(c.shadow.camera,{left:-_,right:_,top:_,bottom:-_,near:1,far:1400}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-.001,c.shadow.normalBias=_/w*2.5,c.target.position.set(0,0,0),c.position.copy(f).multiplyScalar(700),c.updateMatrixWorld(),c.target.updateMatrixWorld(),M(),c.shadow.needsUpdate=!0;let x=s.shadow.needsUpdate;s.shadow.needsUpdate=!1;let T=n.environment;e.setRenderTarget(b),e.render(n,m),e.setRenderTarget(null),n.environment=T,s.shadow.needsUpdate=x}return{sol:s,bov:o,sombraLejana:S,dir:f,e:u,pon(y){Object.assign(u,y),v()},sigue:g,set lejana(y){c&&(c.shadow.intensity=y)},get lista(){return p},get radio(){return h}}}var Xn=1/4;function Ti(n,e,t,i){for(let a=0;a<t;a++)i(e(),e(),e()*ge,a/t)}var Th=(n,e,t,i,a,r)=>n.con(de([t,i,0],[(e()-.5)*.6,(e()-.5)*.6,1],e()*ge,[a,a*H(.3,.6,e()),a*H(.6,1,e())]),()=>{let o=e()*9;n.torno(9,5,(s,l)=>[E(s*ce)*(1+.16*E(l*2+o)+.1*E(l*3+o*2)),-O(s*ce)],{col:Jt(r[0],r[1],e()),dat:[te.tallo,0,.3,e()]})}),Eh=(n,e,t,i,a,r,o,s=.35)=>{let l=e()*ge,c=[O(l),E(l)],u=[-c[1],c[0]],f=We(o,e()),h=a*H(.4,1,e()),d=(e()-.5)*a*.7,p=n.n,v=e();for(let[g,m]of[[0,1],[0,-1],[.5,.8],[.5,-.8],[1,0]]){let b=r*m/2,S=g*a*s+g*g*a*(1-s);n.pos.push(t+c[0]*S+u[0]*(b+d*g*g),i+c[1]*S+u[1]*(b+d*g*g),.002+h*E(g*ce*.62)*.55),n.nor.push(c[0]*.35+u[0]*m*.4,c[1]*.35+u[1]*m*.4,.85),n.uv.push(m*.5+.5,g),n.col.push(...f.map(y=>y*H(.42,1.12,g))),n.dat.push(te.paralela,.7,.35,v),n.ver.push(0)}n.idx.push(p,p+1,p+2,p+1,p+3,p+2,p+2,p+3,p+4)},h_={hojarasca:(n={})=>({base:{col:n.tierra||["#2a231a","#51432f","#645640"]},hondo:[-.003,.026],dibuja(e){let t=Bt(n.semilla||11),i=n.hojas||[{tipo:"simple",largo:.09,ancho:.5,beta:[.85,1]}],a=n.col||["#5b4a31","#8b744d","#6b5535","#a08d62","#574a34","#5f6238"],r=n.n||1500;Ti(e,t,90,(o,s,l)=>{let c=H(.06,.32,t())*Xn*2.4;e.tubo([0,.5,1].map(u=>[o+O(l+u*.3)*c*u,s+E(l+u*.3)*c*u,.006+.004*t(),H(.0022,.001,u)]),5,{col:Jt("#4b3a2a","#83705a",t()),dat:[te.tallo,0,.3,t()]})}),Ti(e,t,r,(o,s,l,c)=>{let u=i[xt(t()*i.length)],f=We(a,t()),h=H(.75,1.25,t());e.con(de([o,s,.004+c*.018],[O(l),E(l),(t()-.35)*.5],(t()-.5)*1.2,Xn*h*(n.talla||1)),()=>Hi(e,{...u,col:[f.map(d=>d*.7),f],nervio:"#6b5234",trans:.15,brillo:.25,clase:te.seco,sinPeciolo:!0,cae:t()*.9-.2,onda:.07},t,{fino:.4}))}),Ti(e,t,n.verde??260,(o,s)=>Eh(e,t,o,s,.05*Xn*H(1,2.4,t()),.007*Xn*2,["#3c4d1f","#6f7d38"]))}}),pasto:(n={})=>({base:{col:["#1f2412","#39401f","#4c4a2a"]},hondo:[-.004,.03],dibuja(e){let t=Bt(n.semilla||21);Ti(e,t,n.n||9500,(i,a)=>Eh(e,t,i,a,H(.09,.2,t())*Xn,.0085*Xn*1.5,t()<(n.seco??.12)?["#8d8148","#a99a5c"]:n.col||["#34481a","#56702a","#7b8f3f"])),Ti(e,t,n.trebol??260,(i,a,r)=>{for(let o=0;o<3;o++)e.con(de([i,a,.016],[O(r+o*ge/3),E(r+o*ge/3),.15],0,.028*Xn),()=>Hi(e,{tipo:"simple",largo:1,ancho:.95,beta:[1.1,.35],col:["#3f5a24","#5f7f36"],sinPeciolo:!0,cae:.2},t,{fino:.4}))})}}),musgo:(n={})=>({base:{col:["#1c2110","#38401e","#4d4a2b"],tipo:"tierra",cubre:.7,musgo:"#4c5a26"},hondo:[-.004,.022],dibuja(e){let t=Bt(n.semilla||31),i=n.col||["#33451c","#52672a","#77863c"];Ti(e,t,5200,(a,r)=>Eh(e,t,a,r,H(.02,.055,t())*Xn,.011*Xn,i,.8)),Ti(e,t,210,(a,r,o)=>e.con(de([a,r,.008+t()*.01],[O(o),E(o),.12],(t()-.5)*.5,Xn*H(.16,.34,t())),()=>Hi(e,{tipo:"fronda",largo:1,ancho:.4,pinnas:11,folio:{n:0,ancho:.4},col:i,sinPeciolo:!0},t))),Ti(e,t,160,(a,r)=>Th(e,t,a,r,H(.006,.02,t())*Xn*2,["#4d483c","#7a7362"]))}}),barro:(n={})=>({base:{col:n.col||["#3a2c1e","#6d5840","#84705a"],celdas:4},hondo:[-.006,.012],dibuja(e){let t=Bt(n.semilla||41);Ti(e,t,n.piedras??420,(i,a)=>Th(e,t,i,a,H(.004,.018,ie(t(),3))*Xn*2.4,n.piedra||["#5d5142","#93856f"])),Ti(e,t,n.varas??70,(i,a,r)=>{let o=H(.03,.14,t())*Xn*2;e.tubo([[i,a,.002,.0012],[i+O(r)*o,a+E(r)*o,.003,7e-4]],4,{col:"#5b4a36",dat:[te.tallo,0,.3,t()]})})}}),grava:(n={})=>({base:{col:n.base||["#3b352b","#6e6453","#857b69"],celdas:5},hondo:[-.006,.02],dibuja(e){let t=Bt(n.semilla||51);Ti(e,t,n.n||1500,(i,a)=>Th(e,t,i,a,H(.007,.036,ie(t(),2.2))*Xn*2,n.col||["#5f574a","#a39a88"]))}})},fu=(n,e,t,i)=>sp(n,{...h_[e](t),px:i});function f_(n){let e=Bt(n),t=Float32Array.from({length:4096},e),i=(r,o)=>t[(r&63)<<6|o&63],a=(r,o)=>{let s=xt(r),l=xt(o),c=r-s,u=o-l,f=c*c*(3-2*c),h=u*u*(3-2*u);return H(H(i(s,l),i(s+1,l),f),H(i(s,l+1),i(s+1,l+1),f),h)};return(r,o,s=4)=>{let l=0,c=.5;for(let u=0;u<s;u++){l+=c*a(r,o);let f=r*1.62+o*1.18+7.3;o=o*1.62-r*1.18+3.1,r=f,c*=.5}return l}}function Qp(n,e=10,t=!1){let i=[],a=n.length,r=o=>t?n[(o%a+a)%a]:n[Me(o,0,a-1)];for(let o=0;o<(t?a:a-1);o++){let[s,l,c,u]=[r(o-1),r(o),r(o+1),r(o+2)];for(let f=0;f<e;f++){let h=f/e,d=l.map((p,v)=>.5*(2*l[v]+((c[v]??0)-(s[v]??0))*h+(2*(s[v]??0)-5*l[v]+4*(c[v]??0)-(u[v]??0))*h*h+(3*l[v]-(s[v]??0)-3*(c[v]??0)+(u[v]??0))*h*h*h));i.push(d)}}return t||i.push([...n[a-1]]),i}var d_=(n,e)=>e?[...n,n[0]]:n;function du(n,e,{malla:t=256,mapa:i=512,suelos:a}){let r=e.lado,o=t+1,s=new Float32Array(o*o),l=f_(e.semilla||1),c=i,u=new Float32Array(c*c).fill(99),f=new Float32Array(c*c).fill(99),h=new Float32Array(c*c).fill(0),d=(ne,fe,ve,_e)=>{for(let Le=0;Le<fe.length-1;Le++){let[be,qe,it=ve]=fe[Le],[_t,yt,Xe=ve]=fe[Le+1],Ft=((ct(be,_t)-_e)/r+.5)*c,nn=((Pe(be,_t)+_e)/r+.5)*c,kt=((ct(qe,yt)-_e)/r+.5)*c,an=((Pe(qe,yt)+_e)/r+.5)*c,Z=_t-be,me=yt-qe,Be=Z*Z+me*me||1;for(let $e=Pe(0,xt(kt));$e<=ct(c-1,er(an));$e++)for(let se=Pe(0,xt(Ft));se<=ct(c-1,er(nn));se++){let Mt=((se+.5)/c-.5)*r,ke=(($e+.5)/c-.5)*r,Ie=Me(((Mt-be)*Z+(ke-qe)*me)/Be),B=Gt(Mt-be-Z*Ie,ke-qe-me*Ie)-H(it,Xe,Ie);B<ne[$e*c+se]&&(ne[$e*c+se]=B)}}},p=(e.rios||[]).map(ne=>Qp(ne.puntos,12));p.forEach((ne,fe)=>d(u,ne,e.rios[fe].ancho||5,46));for(let ne of e.lagos||[]){let fe=Bt(Ge(ne.x*7+ne.z*13+ne.r)),ve=ne.n??7;for(let _e=0;_e<ve;_e++){let Le=_e*2.4+fe(),be=_e?ne.r*H(.35,.72,fe()):0,qe=ne.r*(_e?H(.24,.46,fe()):.62),it=[ne.x+O(Le)*be*(ne.e||1),ne.z+E(Le)*be,qe];d(u,[it,[it[0]+.1,it[1],qe]],qe,46)}}let v=e.bulto??1,g=(ne,fe,ve)=>{let _e=fe+(l(fe*.042+3,ve*.042+8,3)-.44)*17*v,Le=ve+(l(fe*.042+40,ve*.042+21,3)-.44)*17*v;fe=_e,ve=Le;let be=Me((fe/r+.5)*c-.5,0,c-1.001),qe=Me((ve/r+.5)*c-.5,0,c-1.001),it=xt(be),_t=xt(qe),yt=be-it,Xe=qe-_t;return H(H(ne[_t*c+it],ne[_t*c+it+1],yt),H(ne[(_t+1)*c+it],ne[(_t+1)*c+it+1],yt),Xe)},m=typeof e.veredas=="function"?e.veredas({rio:(ne,fe)=>g(u,ne,fe),ruido:l}):e.veredas||[],b=m.map(ne=>Qp(ne.puntos,10,ne.cierra));b.forEach((ne,fe)=>d(f,d_(ne,m[fe].cierra),m[fe].ancho||1.6,12));for(let ne of e.claros||[])for(let fe=0;fe<c;fe++)for(let ve=0;ve<c;ve++){let _e=((ve+.5)/c-.5)*r,Le=((fe+.5)/c-.5)*r,be=Gt(_e-ne.x,Le-ne.z)/(ne.r*(.42+1.25*l(_e*.035+3,Le*.035+ne.r,4)));h[fe*c+ve]=Pe(h[fe*c+ve],1-Nt(.7,1.1,be))}let S=e.plano||[];function y(ne,fe){let ve=Gt(ne,fe)/(r*.5),_e=g(u,ne,fe),Le=l(ne*.011+5,fe*.011+9,4)-.47,be=l(ne*.034+1,fe*.034+2,3)-.44,qe=1.5+(e.ondula??9)*Le+(e.menudo??2)*be+(e.borde??34)*ie(Nt(.5,1.02,ve),1.6)*(.55+1.1*l(ne*.016+11,fe*.016+4,4));for(let it of S)qe=H(qe,it.y??1.2,1-Nt(it.r*.7,it.r*1.25,Gt(ne-it.x,fe-it.z)));return qe=Pe(qe,.55+.5*be),qe=H(.42+.35*be,qe,Nt(.5,e.vega??34,_e)),_e<3&&(qe=H(-(e.hondo??1.9),qe,Nt(-6,2.2,_e))),qe}for(let ne=0;ne<o;ne++)for(let fe=0;fe<o;fe++)s[ne*o+fe]=y((fe/t-.5)*r,(ne/t-.5)*r);let M=(ne,fe)=>{let ve=Me((ne/r+.5)*t,0,t-.001),_e=Me((fe/r+.5)*t,0,t-.001),Le=xt(ve),be=xt(_e),qe=ve-Le,it=_e-be,_t=s[be*o+Le],yt=s[be*o+Le+1],Xe=s[(be+1)*o+Le],Ft=s[(be+1)*o+Le+1];return qe+it<1?_t+(yt-_t)*qe+(Xe-_t)*it:Ft+(Xe-Ft)*(1-qe)+(yt-Ft)*(1-it)},w=(ne,fe)=>Gt(M(ne+1.5,fe)-M(ne-1.5,fe),M(ne,fe+1.5)-M(ne,fe-1.5))/3,_=new Float32Array(o*o*3),x=new Int8Array(o*o*4),T=new Uint32Array(t*t*6),L=r/t;for(let ne=0;ne<o;ne++)for(let fe=0;fe<o;fe++){let ve=ne*o+fe,_e=s[ne*o+ct(t,fe+1)]-s[ne*o+Pe(0,fe-1)],Le=s[ct(t,ne+1)*o+fe]-s[Pe(0,ne-1)*o+fe],be=1/Gt(_e,2*L,Le);_.set([(fe/t-.5)*r,s[ve],(ne/t-.5)*r],ve*3),x.set([Ge(-_e*be*127),Ge(2*L*be*127),Ge(-Le*be*127)],ve*4)}let C=0;for(let ne=0;ne<t;ne++)for(let fe=0;fe<t;fe++){let ve=ne*o+fe;T[C++]=ve,T[C++]=ve+o,T[C++]=ve+1,T[C++]=ve+1,T[C++]=ve+o,T[C++]=ve+o+1}let A=new It;A.setAttribute("position",new Je(_,3)),A.setAttribute("normal",new Je(x,4,!0)),A.setIndex(new Je(T,1));let I=new Uint8Array(c*c*4),P=new Uint16Array(c*c);for(let ne=0;ne<c;ne++)for(let fe=0;fe<c;fe++){let ve=ne*c+fe,_e=((fe+.5)/c-.5)*r,Le=((ne+.5)/c-.5)*r,be=l(_e*.12,Le*.12,3)-.45;I[ve*4]=255*(1-Nt(-1,9,g(u,_e,Le)+be*9)),I[ve*4+1]=255*Me(1-Nt(-.7,1.5,g(f,_e,Le)+be*2.4)),I[ve*4+2]=255*Me(g(h,_e,Le)+be*.3),I[ve*4+3]=255*Nt(.45,.85,w(_e,Le)+be*.25),P[ve]=qo.toHalfFloat(M(_e,Le))}let R=64,D=new Uint8Array(R*R*4);for(let ne=0;ne<R;ne++)for(let fe=0;fe<R;fe++){let ve=((fe+.5)/R-.5)*r,_e=((ne+.5)/R-.5)*r,Le=[1,1,1],be=1;for(let qe of e.tintes||[]){let it=1.6*(1-Nt(qe.r*.6,qe.r*1.5,Gt(ve-qe.x,_e-qe.z)+(l(ve*.03,_e*.03,3)-.45)*qe.r*.9));be+=it;for(let _t=0;_t<3;_t++)Le[_t]+=it*qe.c[_t]}D.set([...Le.map(qe=>Me(qe/be*127.5,0,255)),255],(ne*R+fe)*4)}let F=new Fn(D,R,R,xn,un);F.minFilter=F.magFilter=qt,F.needsUpdate=!0;let G=new Fn(I,c,c,xn,un),k=new Fn(P,c,c,Qr,zn);for(let ne of[G,k])ne.minFilter=ne.magFilter=qt,ne.needsUpdate=!0;let U=512,V=new Fn(new Uint8Array(U*U*4),U,U,xn,un);V.minFilter=V.magFilter=qt,V.needsUpdate=!0;function X(ne,fe,ve){let _e=new Float32Array(U*U*4);for(let be of ne)for(let qe of be.lista){let it=Pe(.75,be.radio*qe.talla*U/r),_t=(qe.x/r+.5)*U-.5,yt=(qe.z/r+.5)*U-.5;for(let Xe=Pe(0,er(yt-it));Xe<=ct(U-1,xt(yt+it));Xe++)for(let Ft=Pe(0,er(_t-it));Ft<=ct(U-1,xt(_t+it));Ft++){let nn=(Xe*U+Ft)*4,kt=(1-Gt(Ft-_t,Xe-yt)/(it*1.25))*(be.fuerza??.8),an=.8+.4*qe.azar;if(!(kt<=0)){for(let Z=0;Z<3;Z++)_e[nn+Z]+=kt*be.col[Z]*an;_e[nn+3]+=kt}}}let Le=V.image.data;for(let be=0;be<_e.length;be+=4){let qe=_e[be+3];if(qe>0)for(let it=0;it<3;it++)Le[be+it]=255*Pt(Me(_e[be+it]/qe));Le[be+3]=255*(1-Qa(-qe*1.15))}V.needsUpdate=!0,j.rangoM.value.set(fe,ve)}let J=null;e.dibujo&&(J=new xi(e.dibujo),J.flipY=!1,J.minFilter=Yt,J.anisotropy=4);let j={dibT:{value:J},mataT:{value:V},rangoM:{value:new Ze(80,120)},mapaT:{value:G},ladoT:{value:r},escala:{value:new ht(...e.escala||[4,4,4,5])},tinteT:{value:new Ve(...e.tinte||[1,1,1])},sombraT:{value:e.sotobosque??1},regionT:{value:F},verdorT:{value:new ht(...e.verdor||[.05,.075,.025,0])},marca:{value:new ht(0,0,1,0)},marcaC:{value:new Ve("#ffd185")}};["bosqueT","claroT","pisadoT","rocaT"].forEach((ne,fe)=>{j[ne]={value:a[fe].color},j[ne+"N"]={value:a[fe].normal}});let K=si(new bi,J?"terreno-plano":"terreno",j,[["#include <common>",`#include <common>
varying vec3 vMu;varying vec3 vNo;`],["#include <begin_vertex>","vec3 transformed=position;vMu=position;vNo=normal.xyz;"]],[["#include <common>",`#include <common>
${ir}${ei}uniform vec3 ojo;uniform float lupa;uniform sampler2D mapaT,bosqueT,claroT,pisadoT,rocaT,bosqueTN,claroTN,pisadoTN,rocaTN;uniform sampler2D regionT,mataT${J?",dibT":""};uniform vec2 rangoM;uniform float ladoT,sombraT;uniform vec4 escala,marca;uniform vec3 tinteT,marcaC;uniform vec4 verdorT;varying vec3 vMu,vNo;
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
 if(marca.w>.001){float dM=distance(vMu.xz,marca.xy)/marca.z;totalEmissiveRadiance+=marcaC*marca.w*(exp(-pow((dM-1.)*marca.z/max(.10,distance(vMu,ojo)*.010),2.)));}`]]),le=new ut(A,K);le.renderOrder=800,le.receiveShadow=!0,le.frustumCulled=!1,le.matrixAutoUpdate=!1;let ye=ne=>(fe,ve)=>g(ne,fe,ve);return{malla:le,libera:()=>{A.dispose(),K.dispose();for(let ne of[G,k,F,V,J])ne?.dispose()},mata:X,altura:M,pendiente:w,rio:ye(u),vereda:ye(f),claro:ye(h),rios:p,veredas:b,alturas:k,lado:r,ruido:l,uniforms:j}}var{PI:_o,sin:ma,cos:Ns,hypot:Ch,sqrt:p_,max:pu,min:em,abs:m_}=Math,bo=_o*2,ti=26,Ua=8.4,xo=17.2,g_={araucaria:[[-5.5,-4.5,.8],[2.5,-9.5,.64],[-11.5,1.5,.56],[21,-7,.4]],ginkgo:[[-1.5,-.5,.78],[10,-8,.6],[-20.5,-8.5,.52]],braquifilum:[[-8.5,-10,.62],[6.5,-3,.55],[-3,-21.3,.6],[12.5,-18,.5]],arborescente:[[-6.5,5,.95],[-10.5,7,.7],[1.5,3.4,.62],[12.2,.5,.8],[-12,-5.5,.85],[6.5,21.8,.4]]};function v_(){let n=document.createElement("canvas");n.width=1024,n.height=512;let e=n.getContext("2d"),t=Bt(5),i=(r,o,s,l,c)=>{let u=Ch(s-r,l-o),f=Math.atan2(l-o,s-r);e.save(),e.translate(r,o),e.rotate(f),e.beginPath(),e.moveTo(0,-c),e.bezierCurveTo(u*.2,-c*.35,u*.8,-c*.35,u,-c),e.bezierCurveTo(u+c,-c,u+c,c,u,c),e.bezierCurveTo(u*.8,c*.35,u*.2,c*.35,0,c),e.bezierCurveTo(-c,c,-c,-c,0,-c),e.fill(),e.stroke(),e.restore()};e.shadowColor="rgba(24,12,8,.9)",e.shadowBlur=12,e.fillStyle="#d2c199",e.strokeStyle="rgba(48,28,18,.7)",e.lineWidth=2.4,e.lineCap="round";let a=[];for(let r=0;r<=46;r++){let o=r/46;a.push([250+545*o,300-120*ma(_o*em(1,pu(0,(.3-o)/.3))*.5)-34*ma(_o*o)+66*pu(0,o-.62)**1.3])}for(let r=5;r<25;r++){let[o,s]=a[r],l=(r-5)/20,c=74*ma(_o*(.16+.74*l));e.lineWidth=7,e.strokeStyle="rgba(48,28,18,.8)";for(let u of[0,1])e.beginPath(),e.moveTo(o,s),e.quadraticCurveTo(o+13,s+c*.55,o-8+t()*5,s+c),u&&(e.lineWidth=4.4,e.strokeStyle="#cdbb92"),e.stroke()}e.strokeStyle="rgba(48,28,18,.85)",e.lineWidth=2,a.forEach(([r,o],s)=>{let l=s/46,c=10.5*ma(_o*(.1+.62*(1-l)+.1))+1.5,u=a[em(46,s+1)],f=Math.atan2(u[1]-o,u[0]-r);e.save(),e.translate(r,o),e.rotate(f),e.beginPath(),e.roundRect(-5,-c*.6,9.5,c*1.2,3),e.fill(),e.stroke(),s>3&&s<36&&(e.beginPath(),e.moveTo(-2,-c*.6),e.lineTo(5,-c*1.75),e.lineTo(8,-c*1.6),e.lineTo(4,-c*.5),e.fill(),e.stroke()),e.restore()}),i(a[24][0],a[24][1]+10,556,372,9),i(556,372,520,432,7),i(520,432,566,446,5),i(a[26][0]-14,a[26][1]+4,590,356,8),i(a[7][0],a[7][1]+26,318,372,6),i(318,372,352,414,5),e.save(),e.translate(a[0][0]-6,a[0][1]-4),e.rotate(-.35),e.beginPath(),e.moveTo(6,-17),e.bezierCurveTo(-22,-30,-58,-20,-84,-2),e.bezierCurveTo(-88,6,-78,9,-70,8),e.lineTo(-20,10),e.bezierCurveTo(-4,14,10,6,6,-17),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-6,17),e.bezierCurveTo(-34,22,-60,20,-78,14),e.lineTo(-76,21),e.bezierCurveTo(-50,30,-18,30,2,24),e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(48,28,18,.9)";for(let[r,o,s,l]of[[-18,-9,7,8],[-40,-6,8,6],[-64,-3,4,3]])e.beginPath(),e.ellipse(r,o,s,l,0,0,bo),e.fill();e.fillStyle="#e9ddc0";for(let r=0;r<9;r++)e.beginPath(),e.moveTo(-72+r*6,8),e.lineTo(-69+r*6,15),e.lineTo(-67+r*6,8),e.fill();return e.restore(),n}var x_=`float o=(rp(vec2(w*9.,3.),9.)-.5)*2.4+(rp(vec2(w*43.,9.),43.)-.5)*.7,y=vH+o,ma=fp(vec2(w*72.,y*1.25),72.),mi=fp(vec2(w*230.,h*3.1),230.),gr=rp(vec2(w*620.,h*9.),620.),li=rp(vec2(w*26.,y*7.),26.);
 // Suelo vivo, arcilla roja, limo verdoso, arenisca, grava de un r\xEDo antiguo y lodo oscuro.
 vec3 q=vec3(.052,.036,.024);q=mix(q,vec3(.150,.074,.046),smoothstep(.9,1.9,y));q=mix(q,vec3(.124,.122,.092),smoothstep(3.9,4.25,y));q=mix(q,vec3(.160,.070,.052),smoothstep(5.6,5.95,y));q=mix(q,vec3(.300,.220,.135),smoothstep(8.4,8.75,y));q=mix(q,vec3(.108,.068,.060),smoothstep(11.2,11.6,y));q=mix(q,vec3(.060,.046,.044),smoothstep(13.4,16.,y));
 float ar=smoothstep(8.4,8.8,y)*smoothstep(11.4,11.,y);
 alb=q*mix(.58,1.44,ma)*mix(.70,1.30,mi)*mix(.84,1.16,gr)*mix(1.,mix(.80,1.16,li),.35+.65*ar);
 // Grietas del lodo que se sec\xF3 al sol hace millones de a\xF1os.
 float gi=abs(fp(vec2(w*96.,h*.85),96.)-.47);alb*=1.-.45*smoothstep(.012,.0,gi)*(1.-ar)*smoothstep(1.6,2.6,y);
 vec4 pi=piedras(vec2(w*150.,h*.92),150.);float en=smoothstep(11.1,11.7,y)*smoothstep(13.4,12.8,y);alb=mix(alb,vec3(.25,.19,.145)*mix(.55,1.35,pi.y)*(1.+.35*pi.w)*mix(.75,1.2,mi),smoothstep(1.,.86,pi.x)*step(mix(.90,.25,en),pi.z)*smoothstep(1.2,2.2,y));`;async function tm(n,{q:e,pausa:t,ligeros:i}){globalThis.MESO_LIGEROS=i;let a=new cn,r=hu(a,n,{sombra:e.sombra,reflejos:!1,neblina:[1e6,2e6]}),o=[];r.bov.malla.visible=!1,r.pon({hora:10,azimut:-52,era:1,agua:0,dorado:.18});for(let[k,U]of[["hojarasca",{tierra:["#2b2219","#55422f","#6a543c"],n:900,verde:0}],["musgo",{}],["barro",{}],["grava",{}]])o.push(fu(n,k,U,e.suelo)),await t();let s=Array.from({length:28},(k,U)=>{let V=U/28*bo;return[xo*ma(V),xo*Ns(V)]}),l=du(n,{lado:58,semilla:23,ondula:0,menudo:5,borde:0,bulto:.22,vega:7,hondo:1.4,lagos:[{x:6.4,z:5.6,r:5.4,n:6}],plano:[{x:-4,z:-5,r:9,y:2.3}],veredas:[{puntos:s,cierra:!0,ancho:1.5}],claros:[{x:-14,z:12,r:15},{x:16,z:-8,r:15},{x:3,z:15,r:9},{x:-12,z:-12,r:12}],verdor:[.045,.075,.022,.85],sotobosque:.6,escala:[3.6,3.4,3.2,3.6]},{suelos:o,malla:160,mapa:256});await t();let c=Yc(l,{R:ti,cy:Ua,capas:x_,dibujo:v_()}),u=lu(l,r,{fondo:"#2c3a24"});a.add(c.suelo,c.cuerpo,u);let f=uu(a,n,{px:64}),h=Bt(41),d=[],p=(k,U,V=1)=>{let X=cu(n,k,{px:e.px,corte:e.px,variantes:V}),J=f.siembra(X,U,{lejos:!1,alcance:4e3,celda:60});return J.crece.fill(1),Jc(J)},v=(k,U,V,X={})=>({x:k,z:U,y:l.altura(k,U)-.05,giro:h()*bo,talla:V,azar:h(),v:Math.floor(h()*4),...X});for(let[k,U]of Object.entries(g_)){p(pa[k],U.map(([V,X,J])=>v(V,X,J)),e.variantes).id=k;for(let[V,X]of U)d.push([V,X,1.1]);await t()}let g=(k,U,V,X)=>{let J=[];for(let j=0;j<k*14&&J.length<k;j++){let K=h()*bo,le=23.2*p_(h()),ye=le*ma(K),xe=le*Ns(K),ne=m_(le-xo);l.altura(ye,xe)<.12||!X(ye,xe,le,ne)||d.some(([fe,ve,_e])=>Ch(fe-ye,ve-xe)<_e*U)||J.some(fe=>Ch(fe.x-ye,fe.z-xe)<U*.8)||J.push(v(ye,xe,V[0]+(V[1]-V[0])*h()))}return J},m=e.hierba;for(let[k,U,V,X,J]of[["williamsonia",9,2.6,[.7,1.05],(j,K,le,ye)=>ye>2.5],["cicadeoidea",10,1.9,[.7,1.15],(j,K,le,ye)=>ye>2.2],["nilsonia",44*m,1.05,[.8,1.3],(j,K,le,ye)=>ye>1.7],["coniopteris",190*m,.7,[.8,1.5],(j,K,le,ye)=>ye>1.5],["cladophlebis",330*m,.5,[.8,1.4],(j,K,le,ye)=>ye>1.1],["equisetites",34,.8,[.7,1.1],(j,K)=>l.altura(j,K)<.62]]){let j=g(Math.round(U),V,X,J);j.length&&(p(pa[k],j).id=k),await t()}p(pa.leno,[v(9.5,11.6,1.1,{giro:.5}),v(-15,13.5,.9,{giro:2.2})]).id="leno",p(pa.roca,[[12.5,7,.9],[2.4,11.8,.6],[13.2,9.2,.55],[-1.5,8.2,.7],[-14,-13.5,1.1],[.6,12.6,.35]].map(([k,U,V])=>v(k,U,V))).id="roca",f.limpia(),await t();let b=ro(ti,{tono:.4}),S=ao(ti,"#e3a552",{hor:"#f2d3a0",cen:"#6f9fb4",aire:.78,piso:-Ua/ti}),y=oo({R:ti,cy:Ua,n:280,colores:["#8fae4a","#c9a24a","#a8572e","#d9c06a"],piso:l.altura}),M=Zc({R:ti,n:70,piso:(k,U)=>pu(0,l.altura(k,U))});b.position.y=S.position.y=Ua,a.add(b,S,y.o,M.o);let w={},_=xo*bo,x=async()=>{let k=j=>Array.from({length:j},(K,le)=>{let ye=-le/j*bo;return[xo*ma(ye),xo*Ns(ye)]}),U=(j,K)=>{j.s=K;for(let le of j.ind)le.s=K-le.gap,le.rumbo=null},V=await fh(a,l,{n:1,tallas:[1.04]},{id:"brachiosaurus",length:22,legs:4},k(40),{aniso:4});U(V,_*.885),w.brachiosaurus=V,await t();let X=await fh(a,l,{n:2,tallas:[1,.52]},{id:"stegosaurus",length:9,legs:4},k(40),{aniso:4}),J=X.ind[1];J.gap=6.4,J.lado=J.ladoA=1.7,U(X,_*1.125),w.stegosaurus=X};function T(){let k=w.brachiosaurus,U=w.stegosaurus;if(!(!k||!U))for(let[V,X,J]of[[k,U,17],[U,k,13]])((X.s-V.s)%_+_)%_<J+3&&(V.estado="quieta",V.t=0,V.dura=4)}let L=new W,C=new W(0,Ua*.4,0),A=new W,I=new W,P=new vi,R=9,D=0,F=0,G=9;return{S:a,R:ti,cy:Ua,nev:y,M:w,B:f,G:l,animales:x,antes({dt:k,t:U,C:V,cambia:X,ojo:J,giro:j,noche:K,r:le,dpr:ye,quieto:xe}){let ne=10+10.4*K;r.pon({hora:ne,azimut:-52+j*180/_o-48*K,dorado:.18}),$c(r,K,1.7),L.set(-r.dir.x/r.dir.y,0,-r.dir.z/r.dir.y),c.sol(r),a.environmentIntensity=3.2+K*3.6,X&&(R=j,f.reparte(V,L,null)),F=pu(0,F-k),A.copy(V.position).sub(C).setLength(ti*.98).add(C),T();for(let fe of Object.values(w))fe.actualiza?.(xe&&D++>9?0:k,J,()=>!0,{atento:F>0?A:null});(G+=k)>(le>200?0:.09)&&(G=0,r.sigue(C,ti*.95)),S.userData.u.noche.value=K,S.userData.u.rp.value=le*ye,S.userData.u.t.value=xe?0:U,b.rotation.y=j,y.u.px.value=le*.05*ye,y.u.luz.value.setScalar(1.5-1.15*K),y.mueve(k,U),M.u.t.value=U,M.u.noche.value=K,M.u.px.value=le*.05*ye},paso(){let k=w.brachiosaurus?.ind[0];return k?Math.atan2(k.x,k.z):null},mira:(k=3)=>F=k,llama(k){let U=w[k];U?.ind&&U.ruge(U.ind[0])},agita:k=>y.agita(k),ancla(k,U=I){let V=w[k];if(V?.ind){let J=V.ind[0];return k==="stegosaurus"?U.set(J.x,J.y+J.alto*.86,J.z):(J.an.cabeza(U),U)}let X=f.grupos.find(J=>J.id===k);return X?U.set(X.x[0],X.y[0]+X.alto*X.t[0]*.8,X.z[0]):k==="fosil"?U.set(ti*.75*ma(R+.1),Ua-ti*.62,ti*.75*Ns(R+.1)):null},tapa(k,U,V){let X=4.4*ti;P.origin.set(X*.98*ma(V),Ua+X*.2,X*.98*Ns(V)),P.direction.copy(U).sub(P.origin);let J=P.direction.length();P.direction.divideScalar(J);let j=f.toca(P,null,{chicas:!1,vale:K=>K.id!==k});return!!j&&j.t<J-1},toca(k,U){let V=null;for(let[J,j]of Object.entries(w)){let K=j.toca?.(k,()=>U);K&&(!V||K.t<V.t)&&(V={t:K.t,id:J,q:K.q,m:j})}let X=f.toca(k,null,{chicas:!1});return X&&(!V||X.t<V.t-6)?{id:X.g.id,planta:!0}:(V&&V.m.ruge(V.q),V&&{id:V.id,animal:!0})}}}var{PI:gu,sin:ur,cos:Us,sqrt:b_,max:Ih,min:Rh,acos:__,exp:h4,abs:f4}=Math,ga=gu/180,mu=(n,e,t=1)=>new W(t*Us(n*ga)*ur(e*ga),t*ur(n*ga),t*Us(n*ga)*Us(e*ga)),nm=[19.4,-99.1,10,20.7,-103.3,5,25.7,-100.3,5,40.7,-74,10,34,-118.2,9,41.9,-87.6,7,29.8,-95.4,6,32.8,-96.8,6,33.7,-84.4,5,25.8,-80.2,5,43.7,-79.4,6,45.5,-73.6,4,37.8,-122.4,6,47.6,-122.3,4,49.3,-123.1,3,39.7,-105,4,33.4,-112.1,4,42.4,-71.1,5,38.9,-77,5,14.6,-90.5,3,9.9,-84.1,2,9,-79.5,2,23.1,-82.4,3,18.5,-69.9,3,4.7,-74.1,6,6.2,-75.6,3,10.5,-66.9,4,-.2,-78.5,3,-2.2,-79.9,3,-12,-77,6,-16.5,-68.1,2,-23.6,-46.6,10,-22.9,-43.2,8,-19.9,-43.9,4,-15.8,-47.9,4,-12.9,-38.5,3,-8,-34.9,3,-3.7,-38.5,3,-30,-51.2,3,-34.6,-58.4,8,-34.9,-56.2,2,-33.4,-70.7,5,-31.4,-64.2,2,51.5,-.1,8,53.5,-2.2,4,48.9,2.4,8,45.8,4.8,3,43.3,5.4,3,40.4,-3.7,6,41.4,2.2,5,38.7,-9.1,3,52.4,4.9,5,50.9,4.4,4,51.2,6.8,6,52.5,13.4,5,48.1,11.6,4,53.6,10,3,45.5,9.2,5,41.9,12.5,5,40.9,14.3,4,48.2,16.4,4,47.5,19,3,50.1,14.4,3,52.2,21,4,59.3,18.1,3,59.9,10.8,2,55.7,12.6,3,60.2,24.9,2,59.9,30.3,5,55.8,37.6,9,56.3,44,2,56.8,60.6,3,55,82.9,3,50.5,30.5,4,44.4,26.1,3,38,23.7,4,41,29,8,39.9,32.9,4,30,31.2,9,31.2,29.9,4,36.8,3.1,3,33.6,-7.6,4,36.8,10.2,2,14.7,-17.4,3,5.6,-.2,3,6.5,3.4,8,9.1,7.4,3,12,8.5,3,-4.3,15.3,5,-8.8,13.2,4,9,38.7,4,-1.3,36.8,4,-6.8,39.3,3,-26.2,28,6,-33.9,18.4,4,-29.9,31,3,15.6,32.5,3,24.7,46.7,5,21.5,39.2,4,25.2,55.3,5,33.3,44.4,5,35.7,51.4,7,32.1,34.8,3,33.9,35.5,2,41.3,69.3,3,43.2,76.9,2,34.5,69.2,3,31.5,74.3,6,24.9,67,8,28.6,77.2,10,19.1,72.9,10,22.6,88.4,8,13.1,80.3,6,13,77.6,6,17.4,78.5,6,23,72.6,5,23.8,90.4,8,6.9,79.9,2,16.8,96.2,3,13.8,100.5,7,10.8,106.7,6,21,105.9,5,3.1,101.7,5,1.3,103.8,6,-6.2,106.8,10,-7.3,112.7,4,14.6,121,9,25,121.5,5,22.3,114.2,8,23.1,113.3,9,31.2,121.5,10,30.3,120.2,5,32.1,118.8,5,39.9,116.4,10,39.1,117.2,6,30.6,114.3,6,29.6,106.6,6,30.7,104.1,6,34.3,108.9,5,41.8,123.4,5,45.8,126.5,4,36.1,120.4,5,43.8,87.6,2,37.6,127,9,35.2,129.1,4,39,125.8,2,35.7,139.7,11,34.7,135.5,8,35.2,136.9,6,33.6,130.4,4,43.1,141.3,3,43.1,131.9,2,-33.9,151.2,5,-37.8,145,5,-27.5,153,3,-32,115.9,3,-34.9,138.6,2,-36.8,174.8,2,21.3,-157.9,1],y_=[[19.2,-96.1,51.9,4.5],[19.1,-104.3,34,-118.2],[-24,-46.3,31.2,121.5],[26.5,50.2,1.3,103.8],[31.2,121.5,34,-118.2],[1.3,103.8,51.9,4.5],[-23.6,-70.4,31.2,121.5],[40.7,-74,51.5,-.1],[-33.9,151.2,35.7,139.7],[6.5,3.4,41.4,2.2],[-34.6,-58.4,19.2,-96.1],[19.4,-99.1,40.4,-3.7]];function S_(){let t=document.createElement("canvas");t.width=1024,t.height=512;let i=t.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,1024,512),i.globalCompositeOperation="lighter";let a=7,r=()=>(a=a*16807%2147483647)/2147483647,o=(l,c,u,f)=>{let h=(c+180)/360*1024,d=(90-l)/180*512,p=1/Ih(.3,Us(l*ga));i.save(),i.translate(h,d),i.scale(p,1);let v=i.createRadialGradient(0,0,0,0,0,u);v.addColorStop(0,`rgba(255,236,205,${f})`),v.addColorStop(.35,`rgba(255,196,120,${f*.42})`),v.addColorStop(1,"rgba(255,170,90,0)"),i.fillStyle=v,i.fillRect(-u,-u,u*2,u*2),i.restore()};for(let l=0;l<nm.length;l+=3){let[c,u,f]=nm.slice(l,l+3);o(c,u,1.5+f*.42,.95);for(let h=0;h<f*5;h++){let d=r()*gu*2,p=(.5+f*.42)*r()**.7*1.5;o(c+ur(d)*p,u+Us(d)*p,.7+r()*.7,.16+.4*r())}}let s=new xi(t);return s.colorSpace=ln,s.wrapS=Un,s.minFilter=Yt,s.anisotropy=4,s}var im=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n});function am(n,e){let t=new fn(n);return e&&(t.colorSpace=ln),t.wrapS=Un,t.minFilter=Yt,t.anisotropy=8,t.needsUpdate=!0,t}var M_=`varying vec2 v;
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
 gl_FragColor=vec4(vec3(a),1.);}`;function w_(n,e){let t=new jt(e,e/2,{depthBuffer:!1,generateMipmaps:!0,minFilter:Yt,wrapS:Un,anisotropy:8}),i=new cn,a=new ut(new En(2,2),new Xt({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:M_}));return a.frustumCulled=!1,i.add(a),n.setRenderTarget(t),n.render(i,new Gn(-1,1,1,-1,0,1)),n.setRenderTarget(null),a.geometry.dispose(),a.material.dispose(),t.texture}async function rm(n,e,{nubesPx:t=2048}={}){let[i,a]=await Promise.all([im(e.tierra),im(e.relieve)]),r=new cn,o=1,s=.745,l=new wn,c=new wn;r.add(new is("#8fb0d8",.5));let u=new Ca("#fff1dc",4.2);u.position.set(-2.2,2.6,2.6),r.add(u);let f={dia:{value:am(i,!0)},rel:{value:am(a)},luz:{value:S_()},nub:{value:w_(n,t)},sol:{value:new W},noche:{value:0},t:{value:0},sale:{value:0},giroN:{value:0}},h=new Xt({uniforms:f,vertexShader:"varying vec3 vL,vW,vV;varying vec2 vU;void main(){vL=normalize(position);vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=normalize(mat3(modelMatrix)*vL);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vL,vW,vV;varying vec2 vU;uniform sampler2D dia,rel,luz,nub;uniform vec3 sol;uniform float noche,t,sale;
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
 float f=pow(1.-max(dot(n,v),0.),2.6);c+=vec3(.16,.42,1.)*f*mix(.12,1.25,d);gl_FragColor=vec4(c*sale,1.);}`}),d=new ut(new Wn(s,128,96).rotateY(-gu/2),h),p=new ut(new Wn(s*1.075,96,64),new Xt({side:Kt,transparent:!0,depthWrite:!1,...Cs,uniforms:f,vertexShader:"varying vec3 vW,vV;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 vW,vV;uniform vec3 sol;uniform float sale;void main(){float k=max(0.,-dot(normalize(vW),normalize(vV)));float a=pow(smoothstep(0.,.37,k),2.4);float d=smoothstep(-.35,.45,dot(normalize(vW),sol));gl_FragColor=vec4(mix(vec3(.10,.22,.62),vec3(.24,.56,1.),d)*a*mix(.16,1.1,d)*sale,1.);}"})),v=[],g=[],m=[],b=[],S=0;y_.forEach(([k,U,V,X],J)=>{let j=mu(k,U),K=mu(V,X),le=__(Ih(-1,Rh(1,j.dot(K)))),ye=56,xe=new W,ne=new W,fe=new W,ve=(_e,Le)=>{let be=ur(le),qe=ur((1-_e)*le)/be,it=ur(_e*le)/be;return Le.copy(j).multiplyScalar(qe).addScaledVector(K,it).normalize().multiplyScalar(s*(1.004+.075*ur(gu*_e)*Rh(1,le*.9)))};for(let _e=0;_e<=ye;_e++){let Le=_e/ye;ve(Le,xe),ve(Rh(1,Le+.01),ne),fe.copy(ne).sub(ve(Ih(0,Le-.01),new W)).normalize();for(let be of[-1,1])v.push(xe.x,xe.y,xe.z),g.push(fe.x,fe.y,fe.z),m.push(Le,be,J*.377,le);if(_e<ye){let be=S+_e*2;b.push(be,be+1,be+2,be+2,be+1,be+3)}}S+=(ye+1)*2});let y=new It;y.setAttribute("position",new Je(new Float32Array(v),3)),y.setAttribute("lado",new Je(new Float32Array(g),3)),y.setAttribute("dato",new Je(new Float32Array(m),4)),y.setIndex(b);let M=new ut(y,new Xt({side:2,transparent:!0,depthWrite:!1,...Cs,uniforms:f,vertexShader:"attribute vec3 lado;attribute vec4 dato;varying vec4 vD;varying float vF;void main(){vD=dato;vec4 w=modelMatrix*vec4(position,1.);vec3 z=normalize(cross(normalize(mat3(modelMatrix)*lado),normalize(w.xyz-cameraPosition)));w.xyz+=z*dato.y*.0040;vF=smoothstep(-.02,.22,dot(normalize(mat3(modelMatrix)*position),normalize(cameraPosition)));gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec4 vD;varying float vF;uniform float t,sale,noche;void main(){float v=.075/max(.5,vD.w),k=fract(vD.x-t*v-vD.z),c=pow(k,9.),o=1.-vD.y*vD.y;float b=(.055+c*1.25)*o*o;b*=smoothstep(0.,.03,vD.x)*smoothstep(1.,.97,vD.x);gl_FragColor=vec4(mix(vec3(1.,.66,.26),vec3(1.,.84,.50),c)*b*vF*sale*mix(.55,1.25,noche),1.);}"}));M.frustumCulled=!1,l.add(d,M),c.add(l),c.rotation.z=-23.4*ga;let w=new qn({color:"#d7ac60",roughness:.24,metalness:1}),_=new ut(new sa(s*1.115,.0125,14,200),w),x=new ut(new sa(s*1.115,.0195,6,200),w);x.scale.z=.35;let T=k=>{let U=new ut(new qa(.011,.011,s*.13,12),w);U.position.y=k*s*1.055;let V=new ut(new Wn(.021,20,14),w);V.position.y=k*s*1.142,c.add(U,V)};T(1),T(-1),c.add(_,x);let L=new ut(new qa(.02,.034,.05,24),w);L.position.y=-s*1.115+.01;let C=new ut(new qa(.115,.15,.03,64),w);C.position.y=-.785;let A=ro(o,{tapa:"#0d1a33"}),I=ao(o,"#4f9dff",{estrellas:1}),P=oo({R:o,cy:0,n:300,colores:["#ffd98a","#fff3cf","#ffc55c","#bfe0ff"],forma:1});r.add(c,L,C,A,I,P.o),l.add(p);let R=new W(-.62,.46,.64).normalize(),D=new W(.8,.3,-.62).normalize(),F=new W,G=new W;return{S:r,R:o,cy:0,fija:!0,nev:P,antes({dt:k,t:U,giro:V,noche:X,crece:J,r:j,dpr:K,quieto:le}){l.rotation.y=-V,f.t.value=le?0:U,f.noche.value=X,f.sale.value=J*J*(3-2*J),f.sol.value.copy(R).lerp(D,X).normalize(),u.position.copy(f.sol.value).multiplyScalar(4),u.intensity=4.2-2.4*X,r.environmentIntensity=1.15-.75*X,I.userData.u.noche.value=X,I.userData.u.rp.value=j*K,I.userData.u.t.value=f.t.value,P.u.px.value=j*.05*K,P.mueve(k,U)},agita:k=>P.agita(k),lugar(k,U,V){return c.updateMatrixWorld(!0),l.localToWorld(V.copy(mu(k,U,s*1.01)))},frente(k,U,V){return F.copy(mu(k,U)).transformDirection(l.matrixWorld).dot(G.copy(V.position).normalize())},toca(k){let U=k.origin,V=k.direction,X=U.dot(V),J=X*X-U.dot(U)+s*s;if(J<0)return null;let j=l.worldToLocal(F.copy(V).multiplyScalar(-X-b_(J)).add(U)).normalize();return{la:Math.asin(j.y)/ga,lo:Math.atan2(j.x,j.z)/ga}}}}var Cn=[te.piel,.1,.75,.5],Lt=[te.piel,.05,.35,.5],yo=[te.piel,.5,.65,.4],Ct=[te.tallo,0,.25,.5],A_=({w:n=.9,e=1,hunde:t=0,punta:i=0,hombro:a=0,n:r=0,hondo:o=.1,cintura:s=0})=>(l,c)=>{let u=E(ce*Me(l)),f=n*.5*ie(Pe(0,u),e)*(1+a*(l-.5)*2)*(1-s*ie(E(ce*Me(l*1.5-.55)),2))*(r?1-o*(1-ie(Zt(E(c*r/2)),.7)):1);return[f,-.5*O(ce*l)-(l>.5?t:-i)*Math.exp(-ie(f/(n*.17),2))]},T_=(n,e,t=.5)=>(i,a)=>Jt(n,e,Me(t+.42*E(i*ge+.6)+(a-.5)*.7));function hr(n,e,t,i,a){return{tipo:"C\xE1psula",talla:e,n,hondo:.26,piel:(r,o)=>Jt(We(t,Me(o*.8+.1)),"#3d3320",.55*ie(1-Zt(E(r*ce*n)),6)),dat:Lt,corte:"ancho",gajos:n,capas:[["Pericarpio",1,t[1]],[n+" c\xE1maras con semillas",.86,["#e3dcb0","#f0e9c6"]]],pared:t[2],centro:.1,ancha:.12,semillas:{n:a.pocas?3:a.fino?220:42,r:a.pocas?[.45,.45]:[.22,.74],a:a.pocas?.12:a.fino?.008:.034,b:a.pocas?.12:a.fino?.011:.028,col:i},...a}}var E_={mango:{tipo:"Drupa",talla:.12,w:.72,e:.86,hombro:.12,chata:.8,piel:T_("#e0a526","#c4452c",.42),dat:Cn,corte:"largo",capas:[["Exocarpo",1,"#c9632b"],["Mesocarpo",.95,["#f6a21d","#ffb93b"]],["Endocarpo (hueso)",{x:0,y:-.01,a:.15,b:.36},"#d9bd86"],["Semilla",{x:0,y:0,a:.085,b:.26},"#efe3c6"]]},aguacate:{tipo:"Baya de una semilla",talla:.12,w:.66,e:.8,hombro:-.34,piel:["#1d2a15","#33401f"],dat:Lt,corte:"largo",capas:[["Exocarpo",1,"#243017"],["Mesocarpo",.95,["#ecdf7c","#b9c653"]],["Semilla",{x:0,y:-.16,a:.185,b:.205,sale:.17},"#7a4a2b"]]},manzana:{tipo:"Pomo",talla:.08,w:1.08,e:.72,hunde:.17,punta:.09,hombro:.1,piel:(n,e)=>Jt("#a8121a","#dfae48",Me(.62*ie(.5+.5*E(n*ge+.6),3)+.16*ie(.5+.5*E(n*90),2))),dat:Cn,corte:"largo",capas:[["Exocarpo",1,"#b8222a"],["Hipantio (lo que se come)",.965,["#fbf3d9","#f3e6b8"]],["Mesocarpo",.4,"#efe0ae"],["Endocarpo (coraz\xF3n)",.3,"#dfcb90"]],semillas:{en:[[-.075,0],[.075,0]],a:.036,b:.07,col:"#4c2817"}},naranja:{tipo:"Hesperidio",talla:.08,w:1,e:1,hunde:.03,piel:["#ec7a12","#f79a24"],dat:[te.piel,.1,.55,.9],corte:"ancho",gajos:10,capas:[["Exocarpo (flavedo)",1,"#ef8a1c"],["Mesocarpo (albedo)",.94,"#fbf3df"],["Endocarpo: gajos con jugo",.84,["#f58a17","#ffb443"]]],pared:"#fdeecb",centro:.11},jitomate:{tipo:"Baya",talla:.07,w:1.12,e:.8,hunde:.1,punta:.03,n:5,hondo:.05,piel:["#c4160f","#e8391f"],dat:Cn,corte:"ancho",gajos:5,capas:[["Exocarpo",1,"#c4190f"],["Mesocarpo",.965,["#e2442a","#ec6a45"]],["L\xF3culos con semillas",.76,["#d9531f","#e88a35"]]],pared:"#ee7853",ancha:.17,centro:.3,semillas:{gajo:3,r:[.44,.62],a:.028,b:.042,col:"#f0d9a0"},caliz:5},chile:{tipo:"Baya hueca",talla:.1,w:.36,e:.62,hombro:.5,punta:-.02,piel:["#2f6a22","#3f8a2c","#b3231a"],dat:Cn,corte:"largo",capas:[["Exocarpo",1,"#3c7d2a"],["Mesocarpo",.93,"#8fbf58"],["Cavidad",.7,"#dfe8b4"]],placenta:!0,caliz:5},calabaza:{tipo:"Pep\xF3nide",talla:.28,w:1.36,e:.72,hunde:.12,punta:.06,n:12,hondo:.15,piel:["#c26a1c","#e08a2a","#d6812a"],dat:Lt,corte:"ancho",capas:[["Exocarpo (c\xE1scara)",1,"#d17a22"],["Mesocarpo",.95,["#f2a02c","#f8b94c"]],["Endocarpo fibroso",.6,["#e98f22","#f3ad45"]]],semillas:{n:26,r:[.3,.5],a:.032,b:.06,col:"#f7ecc9"},rabo:.05},cereza:{tipo:"Drupa",talla:.022,w:1.06,e:.9,hunde:.12,piel:["#8d0f1f","#c21d30"],dat:Cn,corte:"largo",capas:[["Exocarpo",1,"#8f1020"],["Mesocarpo",.95,["#c8243a","#d94a54"]],["Endocarpo (hueso)",{x:0,y:0,a:.23,b:.25},"#c9a475"],["Semilla",{x:0,y:0,a:.15,b:.17},"#efe0c0"]],rabo:.03,colgante:1.6},cacao:{tipo:"Baya le\xF1osa (mazorca)",talla:.2,w:.5,e:.82,hombro:.1,n:10,hondo:.13,piel:["#a53a1c","#d2752a","#e09a34"],dat:Lt,corte:"largo",capas:[["Pericarpio",1,"#a9572a"],["Mesocarpo",.9,"#e7c98d"],["Pulpa blanca",.68,"#f6efe0"]],semillas:{en:[-3,-2,-1,0,1,2,3].flatMap(n=>[[-.062,n*.095],[.062,n*.095+.04]]),a:.056,b:.043,sale:.04,col:"#efe3d3"},rabo:.03},coco:{tipo:"Drupa fibrosa",talla:.28,w:.86,e:.92,n:3,hondo:.06,piel:["#6f8a35","#8ea245","#a08a45"],dat:Lt,corte:"largo",capas:[["Exocarpo",1,"#84893c"],["Mesocarpo (fibra)",.96,["#b98d58","#a37443"]],["Endocarpo (c\xE1scara dura)",{x:0,y:-.04,a:.275,b:.3},"#4a2f1c"],["Endospermo (pulpa)",{x:0,y:-.04,a:.25,b:.275},"#fdfbf4"],["Agua de coco",{x:0,y:-.04,a:.185,b:.21},"#cfd9cf"]]},tuna:{tipo:"Baya",talla:.075,w:.72,e:.62,hunde:.13,piel:["#a3123f","#c8375a"],dat:[te.piel,.1,.4,.5],corte:"largo",capas:[["C\xE1scara",1,"#b5314f"],["Mesocarpo",.93,"#d9728a"],["Pulpa con semillas",.76,["#b3123f","#cf2a54"]]],semillas:{n:34,r:[0,.62],a:.02,b:.02,col:"#3a231c"},ahuates:!0},maracuya:{tipo:"Baya",talla:.07,w:.96,e:.92,piel:["#4b1f3f","#6d2f52"],dat:Cn,corte:"ancho",capas:[["Pericarpio",1,"#5a2646"],["Mesocarpo",.95,"#f3e3e3"],["Arilos con jugo",.78,["#e79a16","#f7b92c"]]],semillas:{n:30,r:[0,.62],a:.032,b:.05,col:"#2a211c"}},amapola:{tipo:"C\xE1psula",talla:.03,w:.8,e:.72,n:9,hondo:.05,piel:["#8f9a63","#b5ab78"],dat:Lt,corte:"ancho",gajos:9,capas:[["Pericarpio",1,"#a49b6c"],["L\xF3culos",.9,["#d8cd9c","#cbbd86"]]],pared:"#8f8555",semillas:{n:44,r:[.25,.8],a:.017,b:.017,col:"#4a4650"},corona:!0},bellota:{especial:"bellota",tipo:"Nuez",talla:.03},frijol:{especial:"vaina",tipo:"Legumbre",talla:.13,w:.1,n:7,col:["#5c7f35","#8aa650"],grano:["#1f1a22","#3a3038"],curva:.05},framboyan:{especial:"vaina",tipo:"Legumbre",talla:.5,w:.11,n:18,col:["#33211a","#5a3a28"],grano:["#7a5a3a","#b59a70"],curva:.04,lena:!0},colorin:{especial:"vaina",tipo:"Legumbre",talla:.16,w:.1,n:7,col:["#3b2a22","#6a4a35"],grano:["#b3120f","#e0291c"],curva:.09,ce\u00F1ida:.55,lena:!0},arce:{especial:"samara",tipo:"S\xE1mara doble",talla:.035},maiz:{especial:"mazorca",tipo:"Mazorca de cari\xF3psides",talla:.2},fresa:{especial:"fresa",tipo:"Eterio: cada \xABsemillita\xBB es un fruto",talla:.035},pina:{especial:"pina",tipo:"Sorosis: muchas flores en un solo fruto",talla:.2},platano:{especial:"platano",tipo:"Baya sin semillas",talla:.17},cono:{especial:"cono",tipo:"Cono (no es fruto)",talla:.09},tulipan:hr(3,.035,["#8f9a5a","#b8b878","#c9bd8a"],"#a5703a",{w:.52,e:.6}),lirio:hr(3,.05,["#7f8f4a","#a9b06a","#b5a873"],"#b98a4c",{w:.46,e:.55}),orquidea:hr(3,.045,["#6f8a45","#93a85c","#a5a765"],"#efe3b8",{w:.42,e:.7,fino:1}),paraiso:hr(3,.04,["#5f7a40","#86984f","#8a7a48"],"#1d1a18",{w:.6,e:.6,mechon:"#f0831c"}),maguey:hr(3,.05,["#6b5a3c","#8d7a52","#a48f62"],"#17140f",{w:.5,e:.6}),nochebuena:hr(3,.015,["#6f8f45","#93a955","#a8a35a"],"#7d5a3a",{w:.95,e:.75,pocas:3}),hibisco:hr(5,.025,["#8a7a4a","#ab9a66","#b9a878"],"#4a382a",{w:.7,e:.62}),baobab:{tipo:"C\xE1psula le\xF1osa",talla:.2,w:.56,e:.72,piel:["#6f7248","#8e8c5c","#a39c6e"],dat:Lt,corte:"largo",capas:[["C\xE1scara de madera",1,"#7c7a4c"],["Fibras rojas",.88,"#b5583a"],["Pulpa seca y \xE1cida",.8,["#f3e9cf","#fbf5e3"]]],semillas:{en:[-3,-2,-1,0,1,2].flatMap(n=>[-1,0,1].map(e=>[e*.1+n%2*.04,n*.105+.05+e*.02])),a:.032,b:.042,col:"#4a2c1c"},colgante:.4},nenufar:{tipo:"Baya acu\xE1tica",talla:.03,w:.96,e:.8,piel:["#5f7a3a","#7f9450","#9a8a4a"],dat:Lt,corte:"ancho",gajos:11,capas:[["Pared esponjosa",1,"#8a9a5c"],["C\xE1maras con semillas",.84,["#dfe0b4","#f0ecc9"]]],pared:"#b9bd84",centro:.12,semillas:{n:60,r:[.25,.92],a:.018,b:.024,col:"#6d7a3c"}},saguaro:{tipo:"Baya",talla:.06,w:.62,e:.66,piel:["#7d8a45","#a8604a","#b8443f"],dat:Lt,corte:"largo",capas:[["C\xE1scara",1,"#a34a42"],["Mesocarpo",.92,"#e58a86"],["Pulpa roja y dulce",.8,["#c3172c","#dc3040"]]],semillas:{n:90,r:[0,.68],a:.011,b:.013,col:"#17120f"}},biznaga:{tipo:"Baya seca",talla:.03,w:.56,e:.55,piel:["#efe6c9","#d9c893","#b8a35e"],dat:Lt,corte:"largo",capas:[["Pared con lana",1,"#e6dab2"],["Cavidad seca",.84,["#f3ecd2","#e3d5a6"]]],semillas:{n:60,r:[0,.72],a:.02,b:.024,col:"#1f1712"}},alcatraz:{tipo:"Baya",talla:.01,w:.94,e:.86,piel:["#7a9a3c","#d9a52f","#ee8a1e"],dat:Cn,corte:"largo",capas:[["Exocarpo",1,"#e59222"],["Mesocarpo",.93,["#f3b84c","#f7cd78"]]],semillas:{en:[[-.14,-.05],[.13,-.08],[0,.12]],a:.07,b:.09,col:"#a8905a"}},papa:{tipo:"Baya (venenosa)",talla:.02,w:1,e:.95,piel:["#3f6a28","#6d8f3c","#8aa64a"],dat:Cn,corte:"ancho",gajos:2,capas:[["Exocarpo",1,"#5c8234"],["Mesocarpo",.95,["#a9c06a","#c4d487"]],["L\xF3culos con semillas",.72,["#c3cf7a","#dbe2a4"]]],pared:"#b7ca78",centro:.1,semillas:{n:34,r:[.2,.62],a:.03,b:.034,col:"#efe6b8"}},rosa:{tipo:"Escaramujo",talla:.018,w:.82,e:.66,piel:["#b3230f","#d9401a","#e55a22"],dat:Cn,corte:"largo",capas:[["Recept\xE1culo carnoso",1,"#d2401c"],["Pulpa con vitamina C",.94,["#ec7a34","#f29a4e"]],["Cavidad",.66,"#f4d9a8"]],semillas:{en:[[-.1,-.12],[.02,-.16],[.12,-.08],[-.08,.02],[.05,.02],[.13,.08],[-.02,.14],[-.12,.12]],a:.038,b:.06,col:"#c9a468"},caliz:5,corona:!1},ginkgo:{tipo:"Semilla desnuda (no es fruto)",talla:.026,w:.88,e:.94,piel:["#c98f2c","#e3b352","#ecc878"],dat:Lt,corte:"largo",capas:[["Sarcotesta: la capa que huele",1,"#dda63f"],["Pulpa de la cubierta",.96,["#ebbf62","#f3d48a"]],["Esclerotesta: c\xE1scara dura",{x:0,y:-.02,a:.235,b:.31},"#f3ecd6"],["Reserva de alimento",{x:0,y:-.02,a:.195,b:.265},["#b9c95e","#d8dc8a"]]],colgante:.5},girasol:{tipo:"Aquenio",talla:.012,w:.56,e:.62,hombro:.42,chata:.55,piel:(n,e)=>Jt("#1f1c1c","#efe8d8",ie(Zt(E(n*ge*4.5)),9)),dat:Lt,corte:"largo",capas:[["Pericarpio: la c\xE1scara",1,"#4a4038"],["Semilla: la pepita",.8,["#e9dcc0","#f6eeda"]]],rabo:0},ceiba:{especial:"algodon",tipo:"C\xE1psula con kapok",talla:.14,valvas:5,piel:["#5c4430","#8a6a48","#a5845a"],dentro:"#d9c49a",grano:"#2a1f18"},sauce:{especial:"algodon",tipo:"C\xE1psula con pelusa",talla:.007,valvas:2,piel:["#6f7f42","#93a05a","#a89a60"],dentro:"#d5cf9a",grano:"#5a5a34"},jacaranda:{especial:"castanuela",tipo:"C\xE1psula plana",talla:.06},magnolia:{especial:"foliculos",tipo:"Polifol\xEDculo",talla:.09},mangle:{especial:"propagulo",tipo:"Prop\xE1gulo: una planta lista para sembrarse",talla:.28},bugambilia:{especial:"bractea",tipo:"Aquenio con br\xE1ctea",talla:.035},abedul:{especial:"alitas",tipo:"S\xE1mara",talla:.003},cempasuchil:{especial:"aguja",tipo:"Aquenio",talla:.012,col:["#141212","#2c2624"],pincel:"#e9d9a4",w:.055},dalia:{especial:"aguja",tipo:"Aquenio",talla:.009,col:["#3a3028","#6b5a46"],pincel:0,w:.13},lavanda:{especial:"nuculas",tipo:"Cuatro n\xFAculas",talla:.003},zanahoria:{especial:"ganchos",tipo:"Esquizocarpo",talla:.003},soros:{especial:"soros",tipo:"Esporas (no es fruto)",talla:.03},osmunda:{especial:"racimo",tipo:"Esporas (no es fruto)",talla:.12},cola:{especial:"globo",tipo:"Estr\xF3bilo con esporas",talla:.02,w:.42,alto:1,n:96,forma:[.058,.052,.02],col:["#4a3a2c","#8d7a52","#b5a06a"],pie:"#7f9a5a",n1:"Escamas en forma de hex\xE1gono",n2:"Debajo guardan las esporas"},ahuehuete:{especial:"globo",tipo:"Cono (no es fruto)",talla:.022,w:.94,alto:.96,n:28,forma:[.19,.16,.05],col:["#5f7a5c","#8a9a78","#a8ab86"],punta:.04,n1:"Escama",n2:"Al madurar se deshace"},secuoya:{especial:"globo",tipo:"Cono (no es fruto)",talla:.06,w:.76,alto:1,n:40,forma:[.17,.1,.055],col:["#4a3a24","#7d6238","#94804a"],arruga:!0,n1:"Escama cerrada",n2:"Adentro: unas 200 semillas"},oyamel:{especial:"globo",tipo:"Cono (no es fruto)",talla:.13,w:.36,alto:1,n:210,forma:[.045,.02,.022],col:["#352a4c","#5a4a72","#7a6a86"],punta:.03,de:"#c9b27a",n1:"Escama con dos semillas",n2:"Br\xE1ctea que asoma"},araucaria:{especial:"globo",tipo:"Cono (no es fruto)",talla:.17,w:.98,alto:.98,n:230,forma:[.068,.056,.03],col:["#4f5a2c","#7f8440","#a39a55"],punta:.08,n1:"Escama: un pi\xF1\xF3n en cada una",n2:"P\xFAa"},cicada:{especial:"globo",tipo:"Cono de semillas (no es fruto)",talla:.28,w:.72,alto:1,n:96,forma:[.096,.076,.04],col:["#a89468","#d3c194","#e8dcb8"],punta:.02,lana:!0,n1:"Escama lanuda",n2:"Debajo hay dos semillas grandes"}},C_=(n,e)=>[n.x+n.a*E(e*ge),n.y+n.b*O(e*ge)],om=(n,e)=>Array.isArray(n)?We(n,e):Jt(n,n,0);function Ph(n,e,t,i,a,r,o,s=0,l=1){n.con(de(e,[E(s),O(s),0],0,[t,i,a]),()=>n.esfera(1,l<.6?5:8,{col:Jt(r,"#ffffff",o()*.12),dat:[te.piel,.1,.7,o()]}))}function sm(n,e,t,{corte:i=!1,fino:a=1,rabo:r=!0}={}){let o=typeof e=="string"?E_[e]:e,s=[];if(o.especial)return R_[o.especial](n,o,t,i,a,s),s;let l=A_(o),c=Ge((o.n?Pe(18,o.n*5):22)*a),u=Ge(16*a),f=o.chata||1,h=o.corte==="ancho",d=typeof o.piel=="function"?o.piel:(p,v)=>We(o.piel,Me(v*.75+.14*E(p*ge*3)+.1));if(n.parche(i&&!h?c>>1:c,i&&h?u>>1:u,(p,v)=>{let g=i&&!h?ce+p*ce:p*ge,[m,b]=l(i&&h?v*.5:v,g);return[O(g)*m,b,E(g)*m*f]},{cierra:!(i&&!h),voltea:!0,col:d,dat:o.dat||Cn,uv:(p,v)=>[p,v]}),i){let p=o.capas.length,v=h?o.gajos?o.gajos*14:64:56,g=(S,y)=>{let M=o.capas[S][1];if(typeof M=="object")return C_(M,y);if(h){let T=y*ge,L=l(.5,T)[0]*M;return[O(T)*L,E(T)*L]}let w=y<.5,[_,x]=l(w?1-y*2:y*2-1,w?0:ce);return[(w?_:-_)*M,x*(1-(1-M)*.75)]},m=([S,y],M=0)=>h?[S,M,-y]:[S,y,M+5e-4];for(let S=0;S<p;S++){let[y,M,w]=o.capas[S],_=o.gajos&&S===p-1,x=typeof M=="object"&&M.sale,T=I=>S<p-1?g(S+1,I):typeof M=="object"?[M.x,M.y]:[0,0];x?n.con(de(m([M.x,M.y]),[0,1,0],0,[M.a,M.b,x]),()=>n.esfera(1,18,{col:(I,P)=>Jt(w,"#b98a5c",.25+.2*E(I*25+P*9)),dat:Cn})):n.parche(v,_?14:4,(I,P)=>{let R=g(S,I),D=T(I);return m([H(R[0],D[0],P),H(R[1],D[1],P)],_?-.012*E(ce*Me(P*1.3)):0)},{cierra:!0,voltea:!0,dat:yo,uv:(I,P)=>[I*6,P],col:_?(I,P)=>{let R=Zt(I*o.gajos%1-.5)*2,D=Nt(1-(o.ancha??.09)/Pe(.25,1-P),1,R)+Nt(1-o.centro,1-o.centro*.6,P);return Jt(om(w,Me(.5+.5*E(I*o.gajos*44+P*3))),o.pared,Me(D))}:(I,P)=>om(w,Me(P*.8+.2*E(I*60)*E(P*5)))});let L=[.12,.2,.3,.38,.46][S]??.4,[C,A]=[g(S,L),S<p-1||typeof M=="object"?T(L):g(S,L).map(I=>I*.6)];s.push({n:y,p:m([(C[0]+A[0])/2,(C[1]+A[1])/2],x||0)})}let b=o.semillas;if(b){let S=(y,M,w)=>Ph(n,m([y,M],.006),b.a,h?b.sale||b.a*.6:b.b,h?b.b:b.sale||b.a*.6,b.col,t,h?0:w,a);if(b.en)b.en.forEach(([y,M])=>S(y,M,y*3));else if(b.gajo)for(let y=0;y<o.gajos;y++)for(let M=0;M<b.gajo*2;M++){let w=(y+.5+(M%2?.16:-.16))/o.gajos*ge,_=l(.5,0)[0]*H(b.r[0],b.r[1],xt(M/2)/Pe(1,b.gajo-1));S(O(w)*_,E(w)*_,w)}else for(let y=0;y<b.n;y++){let M=y*nt,w=H(b.r[0],b.r[1],Pt((y+.5)/b.n)),_=l(.5,0)[0]*w;S(O(M)*_,E(M)*_*(h?1:1.35),M)}s.push({n:"Semillas",p:m(b.en?b.en[1]:[l(.5,0)[0]*H(b.r?.[0]??.4,b.r?.[1]??.4,.75)*O(3.7),l(.5,0)[0]*H(b.r?.[0]??.4,b.r?.[1]??.4,.75)*E(3.7)],.02)})}if(o.placenta){n.con(de([0,.2,.004],[0,1,0],0,[.075,.2,.03]),()=>n.esfera(1,10,{col:"#eef0cf",dat:yo}));for(let S=0;S<26;S++)Ph(n,[(t()-.5)*.17,.2+(t()-.62)*.46,.026],.013,.013,.007,"#f4dd9a",t,0,.5);s.push({n:"Placenta (lo que m\xE1s pica)",p:[.02,.27,.03]},{n:"Semillas",p:[-.05,.02,.03]})}}else{let[,p]=l(.999,0);if(o.caliz)for(let v=0;v<o.caliz;v++){let g=v/o.caliz*ge;n.con(de([0,p+.02,0],[O(g),.12,E(g)],0,1),()=>bt(n,{largo:o.w*.36,ancho:.32,beta:[.6,1.3],cae:-.5,col:["#4c6b2c","#7a9a48"],pasos:4,cara:2},t))}if(o.ahuates&&a>.65)for(let v=0;v<60*a;v++){let g=.1+.8*t(),m=t()*ge,[b,S]=l(g,m);n.con(de([O(m)*b,S,E(m)*b],[O(m),.1,E(m)],0,.014),()=>n.esfera(1,5,{col:"#d9c48c",dat:Lt}))}if(o.corona&&n.con(de([0,.47,0],[0,1,0]),()=>n.torno(18,3,(v,g)=>[.36*E(v*ce*.5)*(.86+.14*O(g*9)),.07-.04*v],{col:"#9b8f62",dat:Lt})),r&&o.rabo!==0){let v=o.rabo||.022,g=o.colgante||.18;n.tubo([[0,p-.02,0,v*1.25],[.01,p+g*.5,0,v],[.02,p+g,0,v*1.1]],6,{col:"#6f7a40",dat:Ct})}}return s}var fr=(n,e,t,i,a=Lt,r=[0,1,0],o=8)=>n.con(de(e,r,0,t),()=>n.esfera(1,o,{col:i,dat:a})),R_={globo(n,e,t,i,a,r){let o=Ge(e.n*(a<.6?.6:1)),s=e.alto/2,[l,c,u]=e.forma.map(f=>f*Pt(e.n/o));fr(n,[0,0,0],[e.w*.44,s*.92,e.w*.44],e.col[0],Lt,[0,1,0],16);for(let f=0;f<o;f++){let h=(f+.5)/o,d=1-2*h,p=ie(1-d*d,.42),v=f*nt,g=H(.62,1.05,p),m=[O(v)*p*e.w*.47,d*s,E(v)*p*e.w*.47],b=[O(v)*p,d*.8,E(v)*p],S=Jt(We(e.col,Me(.25+.5*t()+.3*h)),"#000000",.04);n.con(de(m,b,0,1),()=>{if(n.con(de([0,0,0],[0,1,0],0,[l*g,u*g*1.3,c*g*1.25]),()=>n.esfera(1,a<.6?6:9,{col:(y,M)=>Jt(S,e.col[2],Me(M*.8-.1+(e.arruga?.25*E(y*60):0))),dat:Ct})),e.punta&&n.tubo([[0,u*g,0,.012*g],[.01,u*g+e.punta*g,-e.punta*.4*g,.002]],4,{col:e.de||e.col[1],dat:Ct}),e.lana&&a>.6)for(let y=0;y<5;y++)n.tubo([[0,u,0,.002],[(t()-.5)*.09,u+.045,(t()-.5)*.09,8e-4]],3,{col:"#f4ecd2",dat:Lt})})}if(n.tubo([[0,e.pie?-.9:-.48,0,e.pie?.05:.035],[0,e.pie?-.5:-.66,0,e.pie?.045:.04]],8,{col:e.pie||"#6b5538",dat:Ct}),e.pie)for(let f=0;f<12;f++){let h=f/12*ge;n.con(de([O(h)*.05,-.82,E(h)*.05],[O(h)*.25,1,E(h)*.25],0,1),()=>bt(n,{largo:.19,ancho:.2,beta:[.4,1],cae:-.1,pasos:4,cara:2,clase:te.seco,col:["#8a9a5a","#3a3024"]},t))}r.push({n:e.n1,p:[e.w*.36,.12,e.w*.36]},{n:e.n2,p:[-e.w*.44,-.14,e.w*.24]})},algodon(n,e,t,i,a,r){for(let u=0;u<e.valvas;u++){let f=u/e.valvas*ge+.4,h=1.9/e.valvas;n.parche(8,14,(d,p)=>{let v=(d-.5)*h*ce*.94,g=.2*ie(E(ce*H(.1,.97,p)),.6),m=.16*p*p+.02,b=g*O(v*.5)+m;return[O(f)*b-E(f)*E(v*.5)*g,-.46+p*.92,E(f)*b+O(f)*E(v*.5)*g]},{voltea:!0,col:(d,p)=>We(e.piel,Me(.2+p*.6+.2*E(d*30))),dat:Ct}),n.parche(8,14,(d,p)=>{let v=(d-.5)*h*ce*.9,g=.185*ie(E(ce*H(.1,.97,p)),.6),m=.16*p*p+.012,b=g*O(v*.5)+m;return[O(f)*b-E(f)*E(v*.5)*g,-.455+p*.905,E(f)*b+O(f)*E(v*.5)*g]},{col:e.dentro,dat:Ct})}let o=80,s=[],l=e.valvas===2?4:e.valvas,c=(u,f,h,d=1)=>{let p=u/l*ge+.4,v=f*ge,g=H(.03,.985,h),m=.15*ie(E(ce*ie(g,.8)),.55)*d*(1+.1*E(v*3+u*2+h*5)+.05*E(v*7-h*6+u)+.03*E(v*23+h*4)),b=.075+.1*h*h;return[O(p)*b+O(v)*m,-.4+g*.9+.04*E(u*3),E(p)*b+E(v)*m]};for(let u=0;u<l;u++)n.parche(a<.6?10:64,a<.6?7:20,(f,h)=>c(u,f,h),{cierra:!0,voltea:!0,col:(f,h)=>We(["#d8cdb2","#efe8d6","#fffcf2"],Me(.42+.16*E(f*97+h*6+u)+.14*E(f*41-h*4)+.3*h)),dat:[te.piel,.2,0,.5]});for(let u=0;u<o;u++)s.push(c(u%l,t(),.14+.8*(u/o),.96));if(a>.6)for(let u=0;u<2600;u++){let f=xt(t()*l),h=t(),d=ie(t(),.7),p=c(f,h,d,.98),v=c(f,h,d,1.5),g=H(.3,1.2,t()),m=[(v[0]-p[0])*g,.05+.09*t(),(v[2]-p[2])*g],b=(t()-.5)*.07;n.tubo([[...p,.0026],[p[0]+m[0]*.6+b,p[1]+m[1]*.4,p[2]+m[2]*.6-b,.0021],[p[0]+m[0],p[1]+m[1]*1.3,p[2]+m[2],7e-4]],3,{col:We(["#e9dfc8","#fffdf4"],t()),dat:[te.seco,.6,.05,t()]})}for(let u=2;u<o;u+=5){let f=s[u];fr(n,[f[0]*1.1,f[1],f[2]*1.1],[.022,.026,.02],e.grano,Cn)}n.tubo([[0,-.44,0,.03],[0,-.64,0,.024]],6,{col:e.piel[1],dat:Ct}),r.push({n:"Valva: la c\xE1psula se abre",p:[.24,-.2,.1]},{n:"Pelusa para volar",p:[-.05,.36,.2]},{n:"Semilla",p:(s.filter((u,f)=>f%5===2).sort((u,f)=>f[2]-u[2])[0]||s[0]).map((u,f)=>f===1?u:u*1.1)})},castanuela(n,e,t,i,a,r){let o=(s,l,c,u)=>n.con(de([s,0,l],[0,1,0],c,1),()=>{for(let f of[-1,1])n.parche(44,6,(h,d)=>{let p=h*ge,v=.42*d*(1+.035*E(p*2+1)+.05*d*E(p*7)*.3),g=.075*Pt(Pe(0,1-d*d));return[O(p)*v,E(p)*v,f*(f>0&&u?g*.35:g)+.03*d*d*E(p*3)]},{cierra:!0,voltea:f<0,col:(h,d)=>We(f>0&&u?["#e6d3a4","#d5bb84","#8a6238"]:["#6d4526","#8f6238","#5a3a22"],Me(d+.1*E(h*40))),dat:Ct})});o(-.47,0,.35,!1),o(.47,-.02,-.25,!0),n.tubo([[-.47,.4,0,.02],[-.47,.62,0,.018]],6,{col:"#6b4a2c",dat:Ct});for(let s=0;s<7;s++){let l=s*nt,c=.24*Pt((s+.4)/7),u=[.46+O(l)*c,E(l)*c,.05+s*.006];n.con(de(u,[O(l*3),E(l*3),.1],0,1),()=>{n.parche(18,3,(f,h)=>{let d=f*ge;return[O(d)*.09*h,E(d)*.062*h,.004*E(d*5)*h]},{cierra:!0,voltea:!0,col:"#f2ead2",dat:[te.petalo,.95,.5,t()]}),fr(n,[0,0,.003],[.026,.022,.006],"#6a4a2a")})}r.push({n:"Dos tapas de madera",p:[-.59,.1,.06]},{n:"Semilla con ala transparente",p:[.46,.02,.09]})},foliculos(n,e,t,i,a,r){let o=Ge(a<.6?34:58);fr(n,[0,-.04,0],[.19,.4,.19],"#8a6a48",Ct,[0,1,0],14);for(let s=0;s<o;s++){let l=(s+.5)/o,c=1-2*l,u=ie(1-c*c,.45),f=s*nt,h=[O(f)*u*.2,c*.4-.04,E(f)*u*.2],d=[O(f),.35,E(f)];if(n.con(de(h,d,0,1),()=>{n.con(de([0,0,0],[0,1,0],0,[.052,.085,.05]),()=>n.esfera(1,8,{col:We(["#7a5a3c","#a88560","#b9a07a"],t()),dat:Lt})),n.tubo([[0,.07,0,.012],[.005,.12,-.02,.002]],4,{col:"#5a4028",dat:Ct})}),s%3===1){let p=[h[0]+d[0]*.13,h[1]-0-.07*t(),h[2]+d[2]*.13];fr(n,p,[.034,.042,.03],We(["#a80f12","#d8261c","#e8442a"],t()),Cn,[d[0],-.6,d[2]]),n.tubo([[h[0]+d[0]*.05,h[1]+.02,h[2]+d[2]*.05,.002],[p[0],p[1]+.03,p[2],.002]],3,{col:"#f3efe0",dat:Lt})}}n.tubo([[0,-.42,0,.045],[.02,-.64,0,.04]],8,{col:"#7d6a48",dat:Ct}),r.push({n:"Fol\xEDculo: se abre como bolsita",p:[.2,.12,.14]},{n:"Semilla roja que cuelga de un hilo",p:[-.27,-.03,.16]})},propagulo(n,e,t,i,a,r){n.torno(18,9,o=>[.075*ie(E(ce*H(.08,.96,o)),.7)*H(1.15,.7,o),.24+o*.22],{col:(o,s)=>We(["#8a6238","#7a5230","#6b7a3a"],s),dat:Lt});for(let o=0;o<4;o++){let s=o/4*ge;n.con(de([0,.44,0],[O(s)*1.1,.5,E(s)*1.1],0,1),()=>bt(n,{largo:.13,ancho:.4,beta:[.6,1],cae:-.3,pasos:5,cara:3,col:["#b9b56a","#d9cf8a"]},t))}n.tubo([[0,.26,0,.02],[.004,.1,0,.03],[.012,-.15,0,.037],[.012,-.38,0,.033],[0,-.5,0,.012],[-.004,-.53,0,.002]],14,{col:(o,s)=>We(["#7f9a45","#6b8a3a","#5f7a34","#7a5a34"],ie(s,1.4)),dat:[te.piel,.1,.5,.9]}),n.tubo([[0,.45,0,.012],[0,.6,0,.012]],6,{col:"#7a8a4a",dat:Ct}),r.push({n:"Fruto",p:[.06,.34,.03]},{n:"Ra\xEDz que ya naci\xF3 en el \xE1rbol",p:[-.02,-.12,.03]},{n:"Punta: se clava en el lodo",p:[0,-.5,.01]})},bractea(n,e,t,i,a,r){n.con(de([0,-.46,0],[0,1,.12],0,1),()=>bt(n,{largo:.98,ancho:.78,beta:[.62,.95],cae:.18,copa:.18,onda:.05,clase:te.petalo,trans:.95,brillo:.15,varia:0,pasos:18,cara:8,pinta:(o,s)=>Jt("#a8487a","#e39ab8",Me(s*.8+.25*Zt(o)))},t)),n.tubo([[0,-.46,.02,.008],[0,-.2,.05,.01],[0,-.06,.06,.018]],6,{col:"#a8607a",dat:Lt}),n.tubo([[0,-.1,.06,.012],[0,-.02,.07,.034],[0,.1,.075,.03],[0,.17,.08,.014]],10,{col:(o,s)=>We(["#8a6a44","#a98a58","#7a5a3a"],Me(.5+.5*E(o*ge*5))),dat:Ct}),n.tubo([[0,-.62,-.02,.012],[0,-.44,.01,.012]],6,{col:"#7a8a4a",dat:Ct}),r.push({n:"Br\xE1ctea: hoja de color que hace de ala",p:[.24,.12,.04]},{n:"Aquenio: el fruto",p:[0,.06,.11]})},alitas(n,e,t,i,a,r){for(let o of[-1,1])n.parche(12,10,(s,l)=>{let c=H(.03,.97,l),u=.13*ie(E(ce*c),.7),f=.37*ie(E(ce*ie(c,.86)),.5);return[o*(u+s*f),.4-c*.78+s*.1*(.62-c)*2,.012*E(s*9+l*6)*s]},{voltea:o>0,col:(s,l)=>We(["#cdb27c","#ecdcae","#e2cd97"],Me(s+.1*E(l*46+s*3))),dat:[te.petalo,.95,.35,.5]});n.parche(24,14,(o,s)=>{let l=o*ge,c=ie(E(ce*Me(s)),.7);return[O(l)*c*.16,.4-s*.78,E(l)*c*.05]},{cierra:!0,col:(o,s)=>We(["#8a6a3c","#a8854c","#7a5a30"],s),dat:Lt});for(let o of[-1,1])n.tubo([[o*.01,.38,0,.012],[o*.05,.5,.01,.008],[o*.1,.56,.02,.003]],5,{col:"#6a3f34",dat:Lt});r.push({n:"Dos alas delgadas",p:[.36,.1,.02]},{n:"Semilla",p:[-.02,-.05,.06]},{n:"Restos del pistilo",p:[-.07,.52,.02]})},aguja(n,e,t,i,a,r){for(let[o,s]of[[-.12,.06],[.14,-.1]])n.con(de([o,0,0],[s,1,0],o*5,1),()=>{if(!e.pincel){n.parche(40,30,(l,c)=>{let u=l*ge,f=e.w*ie(E(ce*ie(H(.02,.985,c),1.55)),.62)*(1+.035*O(u*14));return[O(u)*f,-.5+c*.86,E(u)*f*.42]},{cierra:!0,col:(l,c)=>We(["#2c231c","#54443a","#8a755e"],Me(.32+.3*O(l*ge*14)+.22*E(c*21+l*9))),dat:Lt});for(let l of[-1,1])n.tubo([[l*e.w*.22,.34,0,.012],[l*e.w*.4,.44,0,.003]],5,{col:"#54443a",dat:Lt});return}if(n.tubo([[0,-.5,0,.006],[0,-.3,0,e.w*.62],[0,0,0,e.w],[0,.22,0,e.w*.8],[0,.26,0,e.w*.5]],8,{col:(l,c)=>We(e.col,Me(.5+.5*E(l*ge*4))),dat:Ct}),e.pincel)for(let l=0;l<11;l++){let c=l*nt;n.tubo([[O(c)*.02,.24,E(c)*.02,.009],[O(c)*.05,.4,E(c)*.05,.008],[O(c)*.075,.5+.06*t(),E(c)*.075,.002]],4,{col:e.pincel,dat:[te.seco,.5,.2,t()]})}});r.push({n:"Aquenio: fruto de una sola semilla",p:[-.12,-.05,.05]}),e.pincel&&r.push({n:"Vilano: el pincel",p:[.1,.42,.05]})},nuculas(n,e,t,i,a,r){for(let o=0;o<4;o++){let s=o/4*ge+.5;n.con(de([O(s)*.17,-.06,E(s)*.17],[O(s)*.12,1,E(s)*.12],0,[.16,.27,.15]),()=>n.esfera(1,18,{col:(l,c)=>We(["#4a3626","#6d5238","#8a6a48"],Me(c+.15*E(l*50)*E(c*40))),dat:Cn}))}for(let o of[0,1])n.parche(110,16,(s,l)=>{let c=ce*.93+s*ce*1.14,u=H(.13,.4,ie(E(ce*.5*ie(l,.72)),.9))*(1+.035*O(c*13))-o*.014,f=.86+.05*O(c*5);return[O(c)*u,-.42+l*f,E(c)*u]},{voltea:!o,col:(s,l)=>Jt(We(["#93a088","#8d84a6","#6f5a9a"],l),"#54447a",.35*ie(.5-.5*O((ce*.93+s*ce*1.14)*13),2)),dat:[te.piel,.15,.2,.5]});n.tubo([[0,-.42,0,.05],[0,-.58,0,.045]],10,{col:"#8a9a7a",dat:Lt}),r.push({n:"Cada n\xFAcula guarda una semilla",p:[.15,.05,.28]},{n:"C\xE1liz que las protege",p:[-.37,.26,-.05]})},ganchos(n,e,t,i,a,r){for(let o of[-1,1])n.con(de([o*.2,0,0],[o*.16,1,0],0,1),()=>{n.parche(28,16,(s,l)=>{let c=s*ge,u=ie(E(ce*Me(l)),.66)*(1+.07*O(c*9));return[O(c)*u*.15,.42-l*.84,E(c)*u*.13]},{cierra:!0,col:(s,l)=>We(["#8a7a4a","#b5a46a","#c9bb84"],Me(.5+.5*O(s*ge*9))),dat:Ct});for(let s=0;s<5;s++)for(let l=0;l<9;l++){let c=s/5*ge+o,u=H(.12,.88,l/8),f=ie(E(ce*u),.66),h=[O(c)*f*.15,.42-u*.84,E(c)*f*.13];n.tubo([[...h,.009],[h[0]+O(c)*.09,h[1]+.012,h[2]+E(c)*.09,.005],[h[0]+O(c)*.105,h[1]+.034,h[2]+E(c)*.105,.0015]],4,{col:"#d9cb94",dat:Ct})}});r.push({n:"Dos mitades, una semilla en cada una",p:[.2,-.02,.14]},{n:"Ganchos: viajan en el pelo de los animales",p:[-.42,.12,.05]})},racimo(n,e,t,i,a,r){n.tubo([[0,-.62,0,.016],[.01,0,0,.012],[0,.5,0,.004]],6,{col:"#a8854a",dat:Ct});for(let o of[-1,1])for(let s=0;s<2;s++)n.con(de([0,-.5+s*.13,0],[o,.4,.1],0,1),()=>{for(let l=0;l<5;l++)for(let c of[-1,1])n.con(de([0,.05+l*.075,0],[c,.55,0],0,1),()=>bt(n,{largo:.15-l*.014,ancho:.42,beta:[.4,.5],cae:.1,pasos:8,cara:3,col:["#4f8a3a","#8fb95c"],trans:.85},t));n.tubo([[0,0,0,.007],[0,.42,0,.003]],5,{col:"#8a8a4a",dat:Ct})});for(let o=0;o<11;o++)for(let s of[-1,1]){let l=(o+.4)/11,c=-.2+l*.7,u=.26*ie(1-l,.6)+.03,f=[s*.8,.62,(t()-.5)*.4],h=Ge((a<.6?9:26)*(u/.29))+3;n.tubo([[0,c,0,.005],[f[0]*u,c+f[1]*u,f[2]*u,.002]],4,{col:"#9a7440",dat:Ct});for(let d=0;d<h;d++){let p=(d+.5)/h,v=d*nt,g=.016*(1.1-p*.5);fr(n,[f[0]*u*p+O(v)*g,c+f[1]*u*p+E(v)*g*.6,f[2]*u*p+E(v)*g],.0125,We(["#7a4a1e","#b0713a","#c9924e","#8a8a3a"],t()),Ct,[0,1,0],a<.6?4:6)}}r.push({n:"C\xE1psulas llenas de esporas",p:[.14,.12,.03]},{n:"Hojitas que no llevan esporas",p:[-.26,-.38,.02]})},soros(n,e,t,i,a,r){n.tubo([[0,-.62,0,.018],[0,0,.01,.014],[0,.56,0,.004]],6,{col:"#8a7a45",dat:Ct});for(let s=0;s<9;s++)for(let l of[-1,1]){let c=(s+.5)/9,u=-.5+c,f=.44*ie(E(ce*H(.24,.97,c)),.7);n.con(de([0,u,0],[l,.42,0],0,1),()=>{bt(n,{largo:f,ancho:.115/f*1,beta:[.28,.6],dientes:[7,.1],cae:.05,varia:0,pasos:16,cara:4,col:["#6d8f45","#8fae5c"],trans:.8,brillo:.15},t);for(let h=0;h<7;h++)for(let d of[-1,1]){let p=(h+.7)/7.6,v=.03*ie(1-p,.4);for(let g=0;g<(a<.6?2:6);g++){let m=g*nt,b=g?.0085:0;fr(n,[d*v+O(m)*b,p*f*.92+E(m)*b,.008+.004*t()],.0075,We(["#6a3f1c","#a5662c","#c98a44"],t()),Ct,[0,0,1],5)}}})}r.push({n:"Soro: mont\xF3n de c\xE1psulas con esporas",p:[.17,.05,.02]},{n:"P\xEDnula vista por debajo",p:[-.3,-.12,.01]},{n:"Raquis",p:[0,-.52,.02]})},bellota(n,e,t,i,a,r){let o=Ge(20*a),s=c=>[.31*ie(E(ce*Me(c)),.62),H(-.5,.36,c)-(c<.08?(.08-c)*.9:0)];n.parche(i?o>>1:o,12,(c,u)=>{let f=i?ce+c*ce:c*ge,[h,d]=s(u);return[O(f)*h,d,E(f)*h]},{cierra:!i,voltea:!0,col:(c,u)=>We(["#7b4c22","#b67f3d","#c99c5a"],u),dat:Cn});for(let c=0;c<7;c++)for(let u=0;u<18;u++){let f=(u+c%2*.5)/18*ge,h=c/7,d=.35*O(h*ce*.46);i&&E(f)>.02||n.con(de([O(f)*d,.17+h*.27,E(f)*d],[O(f)*.6,1,E(f)*.6],0,[.075,.075,.03]),()=>n.esfera(1,5,{col:We(["#7d6a4c","#a8926c"],t()),dat:Ct}))}if(n.tubo([[0,.42,0,.035],[.02,.6,0,.03]],6,{col:"#6d5b3f",dat:Ct}),!i)return;let l=(c,u,f,h,d,p)=>n.parche(30,3,(v,g)=>{let m=v*ge;return[E(m)*c*(1-g),H(f,h,.5)+O(m)*((h-f)/2)*(1-g),p]},{cierra:!0,voltea:!0,col:d,dat:yo});l(.31,0,-.5,.36,"#a8743a",.001),l(.285,0,-.45,.32,"#efdcae",.003),l(.05,0,-.44,-.26,"#d9b767",.006),r.push({n:"C\xFApula",p:[.3,.3,0]},{n:"Pericarpio",p:[.296,0,0]},{n:"Cotiledones (reserva)",p:[.1,.05,.01]},{n:"Embri\xF3n",p:[0,-.35,.01]})},vaina(n,e,t,i,a,r){let o=e.n,s=e.w,l=e.curva||0,c=e.ce\u00F1ida??.16,u=Ge(o*5*a)+6,f=v=>{let g=ie(E(ce*Me(v*.96+.02)),.32),m=.5+.5*O(ge*(Me((v-.06)/.88)*o-.5));return[l*E(ce*v)*2,.5-v,s*g*(1-c*(1-m)),s*.38*g*(.45+.55*m)]};n.parche(i?6:12,u,(v,g)=>{let[m,b,S,y]=f(g),M=i?ce+v*ce:v*ge;return[m+O(M)*S,b,E(M)*y]},{cierra:!i,voltea:!1,col:(v,g)=>We(e.col,Me(.5+.4*E(g*40+v*9))),dat:e.lena?Ct:Lt});let h=f(0);if(n.tubo([[h[0],.49,0,.012],[h[0]+.01,.6,0,.012]],5,{col:e.col[0],dat:Ct}),!i)return;for(let v=0;v<o;v++){let[g,m]=f(.06+.88*(v+.5)/o);Ph(n,[g,m,-s*.05],s*.42,.33/o*1.1,s*.3,e.grano[v%2],t)}let[d,p]=f(.06+.88*1.5/o);r.push({n:"Vaina (pericarpio)",p:[f(.3)[0]+s*.9,.2,0]},{n:"Semillas",p:[d,p,.02]},{n:"Sutura: por aqu\xED se abre",p:[f(.8)[0]-s*.85,-.3,0]})},samara(n,e,t,i,a,r){for(let o of[-1,1])n.con(de([o*.1,.3,0],[o*.72,-.7,0],0,1),()=>bt(n,{largo:.86,ancho:.32,beta:[.55,.42],cae:.12,clase:te.paralela,trans:.9,col:["#a4894f","#d6b877"],varia:.02,pasos:9},t)),n.con(de([o*.13,.27,.005],[o*.72,-.7,0],0,[.075,.1,.05]),()=>n.esfera(1,9,{col:"#8a6a3a",dat:Lt}));n.tubo([[0,.31,0,.012],[0,.55,0,.01]],5,{col:"#8d7a4d",dat:Ct}),r.push({n:"Ala: la hace girar al caer",p:[.42,-.02,.01]},{n:"Semilla",p:[-.14,.25,.05]})},mazorca(n,e,t,i,a,r){let s=Ge(34*(a<.6?.6:1)),l=c=>.135*ie(E(ce*Me(.13+c*.8)),.5);n.torno(12,6,c=>[l(c)*.82,-.44+c*.9],{col:"#d9c58c",dat:Lt});for(let c=0;c<s;c++)for(let u=0;u<14;u++){let f=(c+.5)/s,h=(u+c%2*0)/14*ge+(t()-.5)*.05,d=l(1-f);n.con(de([O(h)*d,.46-f*.9,E(h)*d],[0,1,0],-h,[.034,.45/s*1.12,ce*d/14]),()=>n.esfera(1,6,{col:We(["#d98f12","#f2bd33","#f9d768"],t()),dat:[te.piel,.25,.8,t()]}))}for(let c=0;c<7;c++){let u=c/7*ge;n.con(de([O(u)*.06,-.47,E(u)*.06],[O(u)*.9,.8,E(u)*.9],0,1),()=>bt(n,{largo:.92,ancho:.24,beta:[.45,.9],cae:.6,clase:te.paralela,col:["#9fae5e","#c6cc88"],trans:.7,pasos:8},t))}for(let c=0;c<26*a;c++){let u=t()*ge,f=.12+.12*t();n.tubo([[0,.44,0,.0025],[O(u)*f*.4,.5+f*.6,E(u)*f*.4,.0022],[O(u)*f,.5+f*.3,E(u)*f,.0015]],3,{col:We(["#8a4a22","#d8a94c"],t()),dat:Ct})}r.push({n:"Cada grano es un fruto (cari\xF3pside)",p:[.14,.1,.05]},{n:"Totomoxtle (br\xE1cteas)",p:[.45,.05,.1]},{n:"Cabellos (estilos)",p:[.06,.58,.05]})},fresa(n,e,t,i,a,r){let o=u=>[.42*ie(E(ce*Me(u*.94+.02)),.72)*H(.5,1.12,ie(u,.8)),-.5+u*.86],s=Ge(20*a);n.parche(i?s>>1:s,14,(u,f)=>{let h=i?ce+u*ce:u*ge,[d,p]=o(f);return[O(h)*d,p,E(h)*d]},{cierra:!i,voltea:!0,col:(u,f)=>We(["#a50d12","#d3201c","#e2452e"],f),dat:Cn});let l=130*a*(a<.5?.7:1),c=a<.5?3:5;for(let u=0;u<l;u++){let f=H(.06,.9,(u+.5)/l),h=u*nt,[d,p]=o(f);i&&E(h)>-.05||n.con(de([O(h)*d,p,E(h)*d],[O(h)*.3,1,E(h)*.3],0,[.012,.021,.01]),()=>n.esfera(1,c,{col:"#e8c65a",dat:Lt}))}for(let u=0;u<9;u++){let f=u/9*ge;i&&E(f)>.3||n.con(de([0,.35,0],[O(f),.25,E(f)],0,1),()=>bt(n,{largo:.36,ancho:.36,beta:[.6,1.2],cae:-.4,col:["#4b7a2b","#7fa84a"],pasos:4,cara:2},t))}if(n.tubo([[0,.33,0,.022],[.02,.62,0,.018]],6,{col:"#7d9a4a",dat:Ct}),i){let u=(f,h,d)=>n.parche(2,16,(p,v)=>{let[g,m]=o(v);return[(p*2-1)*g*f,m*f+(f-1)*.05,d]},{voltea:!0,col:h,dat:yo});u(1,"#cf231c",.001),u(.86,"#ee6a52",.003),u(.55,"#f9c4ae",.005),u(.25,"#fdf0e6",.007),r.push({n:"Recept\xE1culo de la flor: la parte roja",p:[.1,-.05,.02]})}r.push({n:"Aquenio: el verdadero fruto",p:[-.3,.05,i?.02:.24]},{n:"C\xE1liz",p:[.24,.42,.05]})},pina(n,e,t,i,a,r){let o=l=>.3*ie(E(ce*Me(l*.9+.05)),.42),s=Ge(120*(a<.6?.55:1));n.parche(i?9:16,8,(l,c)=>{let u=i?ce+l*ce:l*ge;return[O(u)*o(c)*.96,-.5+c*.66,E(u)*o(c)*.96]},{cierra:!i,voltea:!0,col:"#8a5a1c",dat:Lt});for(let l=0;l<s;l++){let c=(l+.5)/s,u=l*nt,f=o(c),h=.62/Pt(s);i&&E(u)>.02||n.con(de([O(u)*f,-.5+c*.66,E(u)*f],[O(u),.15,E(u)],0,[h,.03,h]),()=>{n.esfera(1,6,{col:We(["#a86a1a","#d99a2b","#8c8a35"],Me(c*.8+t()*.3)),dat:Lt}),n.tubo([[0,.5,0,.2],[.1,1.9,0,.03]],3,{col:"#b58a4a",dat:Ct})})}for(let l=0;l<34*a;l++){let c=l/(34*a),u=l*nt;n.con(de([O(u)*.05,.14+.05*(1-c),E(u)*.05],[O(u)*H(.9,.08,c),1,E(u)*H(.9,.08,c)],0,1),()=>bt(n,{largo:H(.2,.36,c),ancho:.14,beta:[.3,1],cae:.5*(1-c),clase:te.paralela,col:["#4c7040","#86a565"],pasos:5,cara:2,pliegue:.4},t))}i&&(n.parche(24,24,(l,c)=>[(l*2-1)*o(c)*.99,-.5+c*.66,.004],{voltea:!0,dat:yo,col:(l,c)=>{let u=Zt(l*2-1);return u<.2?Jt("#f6dc7a","#f0d064",u*5):Jt("#f7c52f","#eaa91c",.5+.5*E(c*60)*E(u*20))}}),r.push({n:"Eje: el tallo de la inflorescencia",p:[0,-.2,.01]},{n:"Pulpa: ovarios unidos",p:[.17,-.1,.01]})),r.push({n:"Cada \xABojo\xBB fue una flor",p:[-.28,-.05,i?0:.1]},{n:"Corona: hojas que pueden dar otra planta",p:[.1,.36,.05]})},platano(n,e,t,i,a,r){let o=c=>{let u=(c-.5)*1.5;return[O(u)*.72-.62,.5-c*1,0,.098*ie(E(ce*Me(c*.9+.05)),.4)*(c<.1?.45+c*5.5:1)]},s=i?.5:1,l=Ge(16*a);if(n.parche(15,l,(c,u)=>{let[f,h,,d]=o(u*s),p=c*ge,v=d*(1+.07*O(p*5));return[f+O(p)*v,h,E(p)*v]},{cierra:!0,col:(c,u)=>Jt(We(["#8a9a35","#f0c52e","#f6d13c","#5a4420"],i?u*.55:u),"#6b4a1c",.12*ie(Zt(O(c*ce*5)),9)),dat:Cn}),i){let[c,u,,f]=o(.5);for(let[h,d,p]of[[1,.86,"#f3dc7a"],[.86,.36,"#fdf3cf"],[.36,0,"#f1dfa4"]])n.parche(30,3,(v,g)=>{let m=v*ge,b=f*H(h,d,g)*(1+.07*h*O(m*5));return[c+O(m)*b,u-.001,E(m)*b]},{cierra:!0,voltea:!0,col:p,dat:yo});for(let h=0;h<12;h++){let d=xt(h/4)*(ge/3)+.3+h%2*.25,p=f*(.14+.05*(h%4));n.con(de([c+O(d)*p,u-.004,E(d)*p],[0,1,0],0,.0045),()=>n.esfera(1,5,{col:"#5a3a20",dat:Lt}))}r.push({n:"Exocarpo (c\xE1scara)",p:[c+f*.93,u,.02]},{n:"Pulpa",p:[c+f*.6,u,f*.3]},{n:"Semillas que no se desarrollan",p:[c,u,.02]})}},cono(n,e,t,i,a,r){let o=Ge(90*a);n.torno(10,6,s=>[.2*ie(E(ce*Me(s*.9+.06)),.6),-.5+s*.95],{col:"#4a3222",dat:Ct});for(let s=0;s<o;s++){let l=(s+.5)/o,c=s*nt,u=.22*ie(E(ce*Me(l*.86+.08)),.7),f=.45-l*.95;n.con(de([O(c)*u*.7,f,E(c)*u*.7],[O(c),-.35,E(c)],0,1),()=>bt(n,{largo:.2*H(.7,1,E(ce*l)),ancho:.85,beta:[.8,.35],cae:-.5,copa:.3,clase:te.seco,trans:0,col:["#5c3d26","#a87b4e"],pasos:4,cara:3,varia:.05},t))}n.tubo([[0,.4,0,.05],[.02,.6,0,.045]],6,{col:"#5a432d",dat:Ct}),r.push({n:"Escamas con dos semillas cada una",p:[.3,0,.1]})}};var yu={fino:1},{foliolo:M4,nervio:P_}=ph,{carta:vu}=xh,Os=n=>(e,t,i,a)=>n(e,t,i,{...a,fino:(a?.fino??1)*yu.fino}),Dh=Os(Hi),pr=Os(bt),lm=Os(fo),qi=Os(su),ui=Os(sm),In=(n=.5)=>[te.tallo,.15,.35,n],hm={sepalos:{n:5,largo:.16,ancho:.5,beta:[.6,1.1],col:["#5b7d33","#8bab52"],abre:70,radio:.04},petalos:{n:5,largo:.44,ancho:.52,beta:[.7,.95],abre:80,radio:.05,cae:.2,pinta:ft({base:"#f1efdc",punta:"#ffffff"})},estambres:{n:5,largo:.1,abre:14,col:"#e9ead0",antera:{largo:.09,grueso:.02,col:"#5f6d9a"}},pistilo:{largo:.16,grueso:.014,col:"#a7bf58",estigma:{talla:.018}}},Lh=new Map,Mo=(n,e,t)=>{let i=n+e+JSON.stringify(t||0)+yu.fino;return Lh.has(i)||Lh.set(i,qi(new _n,n==="chile"?hm:n,Bt(e*17+5),{sinPie:!0,fino:.4,...t})),Lh.get(i)},Fs=({id:n,n:e=40,talla:t=.12,desde:i=.2,junta:a=1,fondo:r=.7,cuelga:o=0,abre:s=78})=>(l,c,u)=>{let f=c.reduce((h,d)=>h+d[1],0);for(let[h,d,p]of c){let v=Pe(1,Ge(e*d/f));for(let g=0;g<v;g++){let m=H(i,1,ie((g+u())/v,1/a)),b=h(Me(m)),S=p+(u()-.5)*2*s*rt,y=t*H(.8,1.15,u()),M=[E(S),O(S)-o,(u()-.2)*r*2];l.pega(Mo(n,g%3),de([b[0]+M[0]*y*.35,b[1]+M[1]*y*.35,b[2]+(u()-.3)*.08],M,u()*ge,y),H(.8,1.1,u()))}}},L_=({id:n,n:e=5,flores:t=16,largo:i=.4,talla:a=.1,forma:r=l=>E(ce*(.2+.75*l)),ancho:o=.12,col:s="#8d7a5c"})=>(l,c,u)=>{for(let f=0;f<e;f++){let[h,,d]=c[f%c.length],p=h(.98-.3*xt(f/c.length)),v=d+(u()-.5)*.5,g=i*H(.8,1.15,u());l.tubo([[...p,.005],[p[0]+E(v)*g,p[1]+O(v)*g,p[2]+.04,.002]],4,{col:s,dat:In()});for(let m=0;m<t;m++){let b=(m+.5)/t,S=m*nt,y=o*r(b),M=[p[0]+E(v)*g*b+O(S)*y,p[1]+O(v)*g*b+(u()-.5)*.02,p[2]+E(S)*y*.8+.03];l.pega(Mo(n,m%3),de(M,[O(S),.1+(u()-.5)*.7,E(S)*.8+.25],u()*ge,a*H(.8,1.1,u())),H(.82,1.08,u()))}}},fm=(n,e)=>{let t=n.tallos[0].p,i=Pe(1,t.findIndex(s=>s[1]>=e)),a=t[i-1],r=t[i],o=Me((e-a[1])/(r[1]-a[1]||1));return[0,1,2,3].map(s=>H(a[s],r[s],o))},So=({id:n,n:e=60,talla:t,racimo:i=1,baja:a=1.4,fuera:r=.55})=>(o,s,l,c)=>{let u=c.brotes.filter(p=>p.p[1]>.6&&p.fin),f=[0,1,2].map(p=>u.reduce((v,g)=>v+g.p[p],0)/Pe(1,u.length)),h=new _n;ui(h,n,s,{fino:[.55,.36,.28][l],rabo:!l});let d=[e,e,e*.6][l];for(let p=0;p<d&&u.length;p++){let v=u[xt(s()*u.length)];for(let g=0;g<i;g++){let m=we(v.p,ot([v.p[0]-f[0],(v.p[1]-f[1])*.4,v.p[2]-f[2]]),r*(.6+.6*s())),b=[m[0]+(s()-.5)*2.4*t*(i-1),m[1]-t*a-s()*.1,m[2]+(s()-.5)*2.4*t*(i-1)];o.brota("fruto",s(),we(b,[0,1,0],t*.6),()=>o.pega(h,de(b,[(s()-.5)*.3,1,(s()-.5)*.3],s()*ge,t*H(.85,1.1,s())),H(.9,1.06,s())))}}},xu=(n,e={})=>(t,i,a,r)=>{if(a)return;let o=[0,1].map(s=>qi(new _n,n,Bt(s*31+3),{fino:e.fino??.7,sinPie:e.sinPie??!0}));r.flores.forEach((s,l)=>t.brota("flor",s.az,s.p,()=>t.pega(o[l%2],de(s.p,s.n,s.az*ge,s.t*(e.talla??.94)))))},D_=(...n)=>(e,t,i,a)=>n.forEach(r=>r(e,t,i,a)),ci=(n,e,t,i,a,r)=>t.vivo?n.brota(i,e()*.94,a,r):t[i]&&r(),Rn=(n,e,t,i,a={})=>({alto:n,semilla:e,rigidez:.05,detalle:2,hoja:{},florece:!0,mata:{n:5,radio:.4,alto:n,ancho:.8,abre:10,dibujos:2,cruce:1,sombra:.55,dobla:.04,desde:1,...t,dibuja:(r,o,s,l,c)=>i(r,o,{flor:l,fruto:c,i:s})},cuerpo:(r,o,s,l)=>{if(!s)for(let c of l.pies)r.con(de(c.p,c.d,c.giro,c.h),()=>i(r,o,{vivo:!0}))},...a});function Sn(n,e,{alto:t=1,grueso:i=.012,col:a="#6b8a3f",o:r=[0,0,0],d:o=[0,1,0],comba:s=.12,lados:l=6,punta:c=.55}){let u=e()*ge,f=h=>we(we(r,ot(o),t*h),[O(u),0,E(u)],s*t*h*h);return n.tubo([0,.25,.5,.75,1].map(h=>[...f(h),i*H(1,c,h)]),l,{col:a,dat:In()}),f}function Fa(n,e,t,i,{n:a=10,desde:r=.08,hasta:o=.9,talla:s=.2,forma:l=()=>1,abre:c=[78,40],giro:u=nt,fino:f=.7,opuestas:h=!1}){for(let d=0;d<a;d++){let p=H(r,o,a>1?d/(a-1):.5),v=t(p),g=h?xt(d/2)*(ce/2)+d%2*ce:d*u+e()*.4,m=H(c[0],c[1],p)*rt+(e()-.5)*.25,b=s*l(p)*H(.85,1.12,e()),S=[O(g)*E(m),O(m),E(g)*E(m)];n.con(Wi(v,S,b/(i.largo||1)),()=>Dh(n,i,e,{fino:f}))}}function Wi(n,e,t){let i=ot(e),a=ot(hn(i,[0,1,1e-4])),r=hn(a,i),o=de([0,0,0]);return o.set(a[0]*t,i[0]*t,r[0]*t,n[0],a[1]*t,i[1]*t,r[1]*t,n[1],a[2]*t,i[2]*t,r[2]*t,n[2],0,0,0,1),o}var dr=(n,e,t,i,a,r,o,s={})=>ci(n,e,t,"flor",a,()=>n.con(de(a,r,e()*ge,o),()=>qi(n,i,e,{sinPie:!0,fino:t.vivo?.75:.5,...s}))),bu=(n,e,t,i,a,r,o,s={})=>ci(n,e,t,"fruto",we(a,r,o*.5),()=>n.con(de(a,r,e()*ge,o),()=>ui(n,i,e,{fino:t.vivo?.7:.4,...s})));function Nh(n,e,t,i,{col:a=["#46663a","#7c9a5b"],hondo:r=.2,areola:o=.09}={}){let s=t*[5,3,2][i],l=Ia(ot([0,1,0])),c=0,u=e.map((d,p)=>(p&&(c+=Pt([0,1,2].reduce((v,g)=>v+(d[g]-e[p-1][g])**2,0))),c)),f=[],h=l;e.forEach((d,p)=>{let v=e[Pe(0,p-1)],g=e[ct(e.length-1,p+1)],m=ot([g[0]-v[0],g[1]-v[1],g[2]-v[2]]);h=ot(we(h,m,-(h[0]*m[0]+h[1]*m[1]+h[2]*m[2]))),f.push([h,hn(m,h)])}),n.parche(s,e.length-1,(d,p)=>{let v=Ge(p*(e.length-1)),g=e[v],[m,b]=f[v],S=d*ge,y=g[3]*(1-r*ie(Zt(O(S*t/2)),1.4));return[0,1,2].map(M=>g[M]+(m[M]*O(S)+b[M]*E(S))*y)},{cierra:!0,voltea:!0,col:(d,p)=>We(a,Me(.25+.6*Zt(E(d*ge*t/2))+.15*p)),dat:[te.espina,0,.35,.5],uv:(d,p)=>[d*t+1e-4,u[Ge(p*(e.length-1))]/o]})}var cm=n=>{let[e,t,i,a]=n[n.length-1],r=n[n.length-2],o=ot([e-r[0],t-r[1],i-r[2]]);for(let s of[.35,.65,.88,1])n.push([e+o[0]*a*s,t+o[1]*a*s,i+o[2]*a*s,a*Pt(Pe(4e-4,1-s*s))]);return n},N_={alto:9,semilla:201,rigidez:.001,hoja:{},raiz:"extendida",cuerpo(n,e,t){let a=[22,12,7][t],r=[];for(let l=0;l<=a;l++){let c=l/a;r.push([.1*E(c*2),c*8.6,.08*E(c*3),.27*H(.82,1,E(ce*Me(c*.85+.12)))])}Nh(n,cm(r),16,t);let o=4,s=[r[r.length-1]];for(let l=0;l<o;l++){let c=l*nt+e(),u=H(2.9,4.9,e()),f=H(1.6,3.6,e()),h=H(.62,.9,e()),d=[],p=[16,9,6][t],v=H(.15,.2,e());for(let g=0;g<=p;g++){let m=g/p,b=ct(1,m*2.6),S=E(b*ce*.5)*h,y=(1-O(b*ce*.5))*h*.8+Pe(0,m-.385)*f*1.6;d.push([O(c)*S,u+y,E(c)*S,v*H(.7,1,ct(1,m*3))])}n.brota(.34+l*.12,0,[0,u,0],()=>Nh(n,cm(d),12,t)),s.push(d[d.length-1])}for(let[l,c,u]of s)for(let f=0;f<(t>1?4:9);f++){let h=f*nt,d=.06+.1*Pt(f/9),p=[l+O(h)*d,c-d*.5,u+E(h)*d];n.brota("flor",e()*.9,p,()=>t?n.con(de(p,[O(h)*.6,1,E(h)*.6],0,.06),()=>n.esfera(1,5,{col:"#f4f1dc",dat:[te.petalo,.6,.2,.5]})):n.pega(Mo("saguaro",f%3),de(p,[O(h)*.6,1,E(h)*.6],h,.13))),f%2&&n.brota("fruto",e()*.9,p,()=>n.con(de(p,[O(h)*.7,1,E(h)*.7],0,.05),()=>n.esfera(1,6,{col:"#b3302f",dat:[te.piel,.1,.5,.5]},1.5)))}}},U_={alto:2.8,semilla:203,rigidez:.003,detalle:1.6,hoja:{},cuerpo(n,e,t){let i=[14,9,6][t],a=[9,6,4][t],r=[],o=(s,l,c,u,f,h)=>{let d=ot(l),p=ot(we(c,d,-(c[0]*d[0]+c[1]*d[1]+c[2]*d[2]))),v=hn(p,d),g=u*.36;if(n.brota(h,0,s,()=>n.parche(i,a,(b,S)=>{let y=b*ge,M=ie(E(ce*Me(S*.985+.008)),.62)*H(.62,1.08,ie(S,.7)),w=O(y)*g*M,_=E(y)*u*.062*ie(Pe(M,.02),.6);return[0,1,2].map(x=>s[x]+p[x]*w+d[x]*S*u+v[x]*_)},{cierra:!0,voltea:!0,col:(b,S)=>We(f<1?["#6d6a44","#7f8450"]:["#4f7440","#86a75c","#9abf6a"],Me(f*.22+S*.35)),dat:[te.espina,1,.4,.5],uv:(b,S)=>[.5+(O(b*ge)*.5+.5)*5,S*7]})),r.push({o:s,x:p,y:d,z:v,L:u,W:g,nivel:f,nace:h}),f>3)return;let m=f===0?3:e()<.6?2:1;for(let b=0;b<m;b++){let S=m===1?(e()-.5)*.9:(b/(m-1)-.5)*1.5,y=[0,1,2].map(w=>s[w]+p[w]*E(S)*g*.92+d[w]*u*(.55+.42*O(S))),M=(e()-.5)*1.5;o(y,we(we(d,p,E(S)*.95),v,(e()-.5)*.7),we(p.map(w=>w*O(M)),v,E(M)),u*H(.76,.92,e()),f+1,ct(.9,h+.16))}};for(let s=0;s<3;s++){let l=s*nt+e();o([O(l)*.22,-.05,E(l)*.22],[O(l)*.35,1,E(l)*.35],[E(l),0,-O(l)],.78,0,.01)}for(let s of r)if(s.nivel>1)for(let l=0;l<4;l++){let c=(l/3-.5)*1.7,u=[0,1,2].map(h=>s.o[h]+s.x[h]*E(c)*s.W*.94+s.y[h]*s.L*(.52+.47*O(c))),f=we(s.y,s.x,E(c));e()<.3?n.brota("flor",e()*.9,u,()=>t?n.con(de(we(u,f,.05),f,0,.045),()=>n.esfera(1,5,{col:"#f2c12c",dat:[te.petalo,.6,.2,.5]})):n.pega(Mo("cactus",l%3),de(we(u,f,.05),f,e()*6,.1))):e()<.8&&n.brota("fruto",e()*.9,u,()=>n.con(de(we(u,f,.035),f,0,.085),()=>ui(n,"tuna",e,{fino:t?.35:.6,rabo:!1})))}}},F_={alto:1.1,semilla:205,rigidez:0,detalle:2,hoja:{},cuerpo(n,e,t){let a=[16,9,6][t],r=[];for(let o=0;o<=a;o++){let s=o/a;r.push([0,1.02*(.5-.5*O(ce*H(.1,.985,s)))-.03,0,.44*ie(E(ce*H(.1,.985,s)),.62)])}if(Nh(n,r,26,t,{col:["#3f6136","#6f9455"],hondo:.2,areola:.075}),!t)for(let o=0;o<26;o++)for(let s=1;s<15;s++){let l=(o+.5)/26*ge+(s%2,0),c=H(.12,.96,s/15),u=r[Ge(c*a)],f=u[3],h=[-O(l)*f,u[1],E(l)*f],d=[-O(l),.35+(c-.5),E(l)];for(let p=0;p<3;p++){let v=we(d,[(e()-.5)*1.3,(e()-.5)*1.3,(e()-.5)*1.3]);n.tubo([[...h,.0035],[...we(h,ot(v),.055+.03*e()),6e-4]],3,{col:We(["#d9b45a","#f1dfa4"],e()),dat:In(e())})}}n.torno(12,3,o=>[.13*E(o*ce*.5),1-.03*o],{col:"#d9cc9b",dat:[te.polen,0,.1,.5]});for(let o=0;o<12;o++){let s=o*nt,l=.05+.1*Pt(o/12),c=[O(s)*l,1-l*.2,E(s)*l];n.brota("flor",e()*.9,c,()=>t?n.con(de(c,[O(s)*.4,1,E(s)*.4],0,.035),()=>n.esfera(1,5,{col:"#f4cf35",dat:[te.petalo,.6,.2,.5]})):n.pega(Mo("cactus",o%3),de(we(c,[0,1,0],.03),[O(s)*.4,1,E(s)*.4],s,.085)))}}},z_={alto:1.9,semilla:207,rigidez:.002,detalle:1.8,hoja:{},cuerpo(n,e,t){let a=[11,6,4][t],r=[8,6,4][t];for(let o=0;o<32;o++){let s=o/31,l=o*nt,c=H(4,84,ie(s,.8))*rt,u=H(1.3,1.65,E(ce*ct(1,s+.2)))*H(.92,1.06,e()),f=.25*H(.7,1.1,s),h=[O(l),E(l)],d=[-E(l),0,O(l)],p=v=>{let g=c+.2*E(ce*v)-.2*v*v,m=u*v;return[h[0]*(.09+E(g)*m),.04+.22*(1-s)+O(g)*m,h[1]*(.09+E(g)*m),g]};if(n.brota(.02+.5*(1-s)*.9,0,[0,.05,0],()=>n.parche(r,a,(v,g)=>{let[m,b,S,y]=p(g),M=v*ge,w=ie(Me(1-g),.62)*H(.72,1.08,E(ce*ct(1,g*1.5)))+.004,_=O(M)*f*w,x=(E(M)>0?.16:.5)*E(M)*f*w*.8+ie(O(M),2)*f*w*.42,T=[-O(y)*h[0],E(y),-O(y)*h[1]];return[m+d[0]*_+T[0]*x,b+T[1]*x,S+d[2]*_+T[2]*x]},{cierra:!0,col:(v,g)=>g>.96?[.03,.02,.015]:We(["#4c6d62","#7f9f8f","#a3bba8"],Me(.2+.5*g+.25*E(v*ge))),dat:[te.paralela,.1,.35,e()]})),!t)for(let v=1;v<13;v++)for(let g of[-1,1]){let m=v/14,[b,S,y,M]=p(m),w=ie(1-m,.62)*H(.72,1.08,E(ce*ct(1,m*1.5)))*f,_=[-O(M)*h[0],E(M),-O(M)*h[1]],x=[b+d[0]*g*w+_[0]*w*.42,S+_[1]*w*.42,y+d[2]*g*w+_[2]*w*.42];n.tubo([[...x,.006],[x[0]+d[0]*g*.02,x[1]+.006,x[2]+d[2]*g*.02,8e-4]],3,{col:"#4a2f22",dat:In()})}}for(let o of["flor","fruto"])n.brota(o,.05,[0,.4,0],()=>{let l=o==="fruto";n.tubo([0,.3,.6,1].map(c=>[.04*E(c*4),.3+5.4*c,0,H(.075,.02,c)*(l?1.03:1)]),t?5:9,{col:l?"#9c9565":["#7f9a5c","#a5ab6c"][t?1:0],dat:In()});for(let c=0;c<18;c++){let u=H(.5,.98,c/17),f=c*nt,h=H(.85,.2,(u-.5)*2),d=.3+5.4*u,p=[O(f)*h,d+h*.35,E(f)*h];n.tubo([[0,d,0,.018],[p[0]*.6,d+h*.12,p[2]*.6,.014],[...p,.01]],4,{col:"#8f9c5a",dat:In()});for(let v=0;v<(t?3:l?7:14);v++){let g=we(p,[(e()-.5)*.3,e()*.16,(e()-.5)*.3]);n.con(de(g,[e()-.5,1,e()-.5],0,t?[.13,.09,.13].map(m=>m*(l?.75:1)):l?[.026,.048,.026]:[.018,.055,.018]),()=>n.esfera(1,5,{col:We(l?["#7a7a48","#5f5238"]:["#b9b44a","#e6cf56"],e()),dat:[l?te.piel:te.petalo,.5,.2,e()]}))}}})}},Uh=(n,e=9)=>({tipo:"lisa",col:n,celdas:e,talla:1,liquen:.4}),Ei=(n,e,t)=>({n,desde:e,abre:t}),{jacaranda:um,encino:O_,pino:B_,ahuehuete:k_,ceiba:V_,palma:G_,secuoya:H_,araucaria:W_,helecho:q_,helechito:j_,cola:X_,sauce:Y_}=Na,{ginkgo:Z_,magnolia:J_,cicada:$_,nenufar:K_}=pa,Q_=(n,e,t,i)=>{let a=new _n;ui(a,"cacao",e,{fino:[.7,.42,.3][t]});for(let[r,o]of i.tallos.slice(0,7).entries())for(let s=0;s<(r?3:9);s++){let l=r?o.p[xt(H(.1,.6,e())*(o.p.length-1))]:fm(i,H(.6,2.5,(s+e())/9));if(l[1]<.5||l[3]<.02)continue;let c=(r*7+s)*nt,u=[l[0]+O(c)*(l[3]+.07),l[1]-.16,l[2]+E(c)*(l[3]+.07)];if(n.brota("fruto",e()*.8,[l[0],l[1],l[2]],()=>n.pega(a,de(u,[O(c)*-.25,1,E(c)*-.25],e()*6,.24*H(.8,1.1,e())))),!t)for(let f=0;f<5;f++){let h=c+.7+f*.35,d=[l[0]+O(h)*(l[3]+.012),l[1]+.05*f-.1,l[2]+E(h)*(l[3]+.012)];n.brota("flor",e()*.8,d,()=>n.pega(Mo("chile",f%3),de(d,[O(h),.1,E(h)],h,.026)))}}},ey=(n,e,t,i)=>{let a=[17,12,8][t];for(let o=0;o<a;o++){let s=o*nt+e()*.4,l=H(.7,2.9,e()),c=fm(i,l),u=H(.5,1,e())*(.5+l*.72),f=[];for(let h=0;h<=8;h++){let d=h/8,p=u*E(d*ce*.5);f.push([c[0]+O(s)*p,l*(1-ie(d,2.1))-.5*ie(d,5),c[2]+E(s)*p,H(.05,.034,d)])}n.brota(.12+.5*e(),0,[c[0],l,c[2]],()=>n.tubo(f,[7,5,3][t],{col:(h,d)=>We(["#8a7460","#6d5846","#3f3a30"],d),dat:In(e())}))}let r=i.brotes;if(t<2)for(let o=0;o<46;o++){let s=r[xt(e()*r.length)].p,l=.24+.1*e();n.brota("fruto",e()*.9,s,()=>n.tubo([[...s,.006],[s[0],s[1]-l*.2,s[2],.011],[s[0]+.01,s[1]-l*.8,s[2],.013],[s[0]+.012,s[1]-l,s[2],.003]],5,{col:["#6f8a3c","#7d5a34"][o%2],dat:In()}))}},zs=n=>({tronco:{radio:.045,punta:.006,curva:.05,raiz:{sube:.6,fuera:.2,lobulos:3}},corteza:Uh(["#5a4d3c","#8d7c64","#a2937a"]),detalle:1.5,rigidez:.03,...n}),Ci={ahuehuete:k_,encino:O_,ceiba:V_,helecho:q_,araucaria:W_,helechito:j_,cola:X_,magnolia:J_,nenufar:K_,sauce:Y_,ginkgo:{...Z_},cicada:{...$_},pino:{...B_,cuerpo:(n,e,t,i)=>{if(t>1)return;let a=new _n;ui(a,"cono",e,{fino:t?.2:.4});for(let r=0;r<40;r++){let o=i.brotes[xt(e()*i.brotes.length)];n.brota(.6,0,o.p,()=>n.pega(a,de(we(o.p,[0,-.07,0]),[(e()-.5)*.8,1,(e()-.5)*.8],e()*6,.13)))}}},secuoya:H_,palma:{...G_,cuerpo:(n,e,t,i)=>{let a=new _n,r=i.tallos[0].p.at(-1);ui(a,"coco",e,{fino:[.6,.4,.3][t],rabo:!1});for(let o=0;o<13;o++){let s=o*nt,l=[r[0]+O(s)*.3,r[1]-.12-.3*e(),r[2]+E(s)*.3];n.brota("fruto",e()*.6,r,()=>n.pega(a,de(l,[O(s)*-.3,1,E(s)*-.3],s,.27)))}}},jacaranda:{...um,florece:{dibuja:L_({id:"jacaranda",n:8,flores:19,largo:.34,talla:.1,ancho:.12})}},oyamel:{alto:32,semilla:101,tronco:{radio:.5,conicidad:.85,curva:.01,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"placas",col:["#3a332c","#7d7264","#958a7a"],celdas:8,razon:.7,talla:1.2,liquen:.4},eje:{ramas:130,verticilo:5,base:.14,junta:.92,angulo:[98,54],largo:n=>.165*ie(1-n,.92)+.012,cae:.24,alza:.42,ramillas:12,ancho:.42,abre:48,desnuda:.16,fofo:.75},hoja:{tipo:"agujas",filas:!0,largo:.1,ancho:.5,n:20,abre:66,grueso:.03,col:["#1f4a33","#4f7d4c"],peciolo:0},ramita:{hojas:70,talla:.24,laterales:8,sub:1,madera:"#6b5a44",angulo:44},follaje:{carta:1.7,cada:.6,max:2300,sombra:.34,cuelga:.3,pasa:[1.05,1.1,.5]},cuerpo:(n,e,t,i)=>{for(let a of i.brotes)a.p[1]>27&&e()<.3&&n.brota("fruto",e()*.9,a.p,()=>n.con(de(we(a.p,[0,.09,0]),[0,1,0],0,[.042,.085,.042]),()=>n.esfera(1,t?5:8,{col:"#4b3f63",dat:In(e())})))}},colorin:{alto:8,semilla:103,tronco:{radio:.24,punta:.02,curva:.12,raiz:{sube:.8,fuera:.4,lobulos:5}},corteza:{tipo:"fisurada",col:["#5a5040","#a59a80","#bdb498"],celdas:8,talla:1,liquen:.4},copa:{perfil:"domo",radio:4,base:.34,lobulos:10,puntos:800,finura:34,horqueta:Ei(3,.7,42)},hoja:{tipo:"digitada",foliolos:3,tallito:.3,abre:95,largo:.12,ancho:.85,beta:[.7,.95],peciolo:.8,col:["#2f6126","#6f9d40"],brillo:.4,trans:.85},ramita:{hojas:50,talla:.165,laterales:5,sub:1,madera:"#8a7f67",punta:.3,grueso:.018},follaje:{carta:1.25,cada:.44,madera:.06,max:1500},caduca:!0,otono:["#c9a93a","#9b7f2f"],florece:{dibuja(n,e,t){for(let[i,a,r]of e){let o=i(1),s=.3;n.tubo([[...o,.01],[o[0]+E(r*.4)*s,o[1]+s,o[2],.004]],5,{col:"#8a3a2a",dat:In()});for(let l=0;l<30;l++){let c=ie((l+.5)/30,.8),u=l*nt,f=H(.13,.05,c),h=[o[0]+E(r*.4)*s*c,o[1]+s*c,o[2]],d=[O(u)*.9,H(.25,1.2,c),E(u)*.9],p=we(h,d,f*.5),v=we(we(h,d,f),[0,1,0],f*.18);n.tubo([[...h,.006],[...p,.013],[...v,.0035]],5,{col:(g,m)=>We(["#7d1518","#d4201c","#f0432c"],m),dat:[te.petalo,.4,.5,t()]})}}}},cuerpo:(n,e,t,i)=>{let a=new _n;ui(a,"colorin",e,{fino:t?.3:.5});for(let r=0;r<50;r++){let o=i.brotes[xt(e()*i.brotes.length)].p;n.brota("fruto",e()*.95,o,()=>n.pega(a,de(we(o,[0,-.1,0]),[(e()-.5)*.7,1,(e()-.5)*.7],e()*6,.17)))}}},framboyan:{alto:10,semilla:105,tronco:{radio:.34,punta:.014,curva:.08,raiz:{sube:.9,fuera:.7,lobulos:6,filo:1.8}},corteza:Uh(["#6d6353","#a59b88","#b8af9c"]),copa:{perfil:"parasol",radio:8,base:.42,lobulos:14,chato:.42,puntos:1300,finura:38,horqueta:Ei(4,.72,60)},hoja:{...um.hoja,largo:.42,foliolos:11,col:["#2f6a22","#79b03e"]},ramita:{hojas:12,talla:.48,laterales:4,sub:0,madera:"#8a7f6c",angulo:58,fondo:.5},follaje:{carta:1.35,cada:.45,madera:.08,max:2100,plana:.8},caduca:!0,otono:["#c7b13a","#a88f2c"],florece:{conHoja:!0,dibuja:Fs({id:"framboyan",n:105,talla:.15,desde:.3,junta:1.5})},cuerpo:(n,e,t,i)=>{let a=new _n;ui(a,"framboyan",e,{fino:t?.22:.4});for(let r=0;r<46;r++){let o=i.brotes[xt(e()*i.brotes.length)].p;n.brota("fruto",e()*.95,o,()=>n.pega(a,de(we(o,[0,-.28,0]),[(e()-.5)*.3,1,(e()-.5)*.3],e()*6,.5)))}}},baobab:{alto:18,semilla:107,tronco:{radio:2.3,punta:.03,curva:.012,panza:.34,raiz:{sube:.24,fuera:.2,lobulos:6,filo:.8},acanala:.075},corteza:{tipo:"lisa",col:["#6f6156","#a3948a","#bbada2"],talla:2.6,liquen:.1},copa:{perfil:"abanico",radio:8.6,base:.58,lobulos:13,chato:.55,puntos:620,finura:30,reparto:1.75,horqueta:Ei(6,.92,66)},hoja:{tipo:"digitada",largo:.16,ancho:.36,foliolos:5,beta:[1,1.1],peciolo:.9,col:["#3a6a26","#7da343"],brillo:.4,trans:.85},ramita:{hojas:62,talla:.15,laterales:6,madera:"#8a7c70",punta:.35,grueso:.016},follaje:{carta:1.6,cada:.6,madera:.16,max:1100},caduca:!0,otono:["#c2a03a","#99802f"]},cerezo:{alto:8,semilla:109,tronco:{radio:.21,punta:.01,curva:.08,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"lenticelas",col:["#3b2a24","#7a5c4c","#8f7262"],celdas:6,talla:.7,liquen:.2},copa:{perfil:"abanico",radio:4.8,base:.26,lobulos:15,puntos:1150,finura:38,horqueta:Ei(4,.62,42)},hoja:{tipo:"simple",largo:.1,ancho:.52,beta:[.95,1.15],dientes:[14,.12],col:["#38642a","#77a047"],brillo:.45,trans:.8},ramita:{hojas:80,talla:.135,laterales:7,sub:1,madera:"#5d463a"},follaje:{carta:1.1,cada:.38,madera:.06,max:2e3},caduca:!0,otono:["#d0602a","#a83a24"],florece:{dibuja:Fs({id:"cerezo",n:150,talla:.085,desde:.08,abre:90})},cuerpo:So({id:"cereza",n:100,talla:.032,racimo:2,baja:2,fuera:.5})},arce:{alto:19,semilla:111,tronco:{radio:.38,punta:.012,curva:.04,raiz:{sube:.8,fuera:.45,lobulos:6}},corteza:{tipo:"fisurada",col:["#443c33","#8b8071","#a39887"],celdas:9,talla:1.1,liquen:.5},copa:{perfil:"huevo",radio:6,base:.22,lobulos:18,puntos:1500,finura:42,horqueta:Ei(3,.7,30)},hoja:{tipo:"palmeada",largo:.12,col:["#2f6327","#729c40"],trans:.9,brillo:.35,peciolo:.6,cae:.4,onda:.03,polar:fa.arce},ramita:{hojas:36,talla:.125,laterales:6,lateral:1.2,sub:1,madera:"#7d715f",filo:"opuesta",angulo:60,fino:.8},follaje:{carta:1.15,cada:.3,madera:.08,max:3600,revuelto:1.5,sombra:.36},caduca:!0,otono:["#e0521e","#b3221c"]},abedul:{alto:17,semilla:113,tronco:{radio:.2,punta:.008,curva:.05,raiz:{sube:.7,fuera:.35,lobulos:5}},corteza:{tipo:"lenticelas",col:["#2c2823","#ece8de","#fbfaf5"],celdas:6,talla:.9},copa:{perfil:"huevo",radio:3.7,base:.2,lobulos:18,puntos:1500,finura:44,sube:.24},hoja:{tipo:"simple",largo:.055,ancho:.82,beta:[.5,1.2],dientes:[9,.14],peciolo:.4,col:["#4a7a2c","#93b852"],brillo:.4,trans:.95},ramita:{hojas:130,talla:.1,laterales:7,sub:2,madera:"#5b4a3e"},follaje:{carta:1.2,cada:.28,madera:.05,max:2600,cuelga:.5,sube:-.35},caduca:!0,otono:["#edc43a","#d2a028"]},mangle:{alto:8.5,semilla:115,tronco:{radio:.16,punta:.012,curva:.1,raiz:{sube:.3,fuera:.05,lobulos:1}},corteza:{tipo:"lisa",col:["#5a4a3a","#8f7a64","#a28e76"],talla:.9,liquen:.2},copa:{perfil:"domo",radio:4,base:.42,lobulos:13,puntos:850,finura:34,horqueta:Ei(3,.62,44)},hoja:{tipo:"simple",largo:.12,ancho:.46,beta:[.95,.85],col:["#2a5a25","#6b9a3c"],brillo:.9,trans:.5,nervio:"#a8b25c"},ramita:{hojas:72,talla:.16,laterales:6,sub:1,madera:"#7a6650",punta:.45,filo:"opuesta"},follaje:{carta:1.1,cada:.42,madera:.06,max:1700},cuerpo:ey},cacao:{alto:6,semilla:117,tronco:{radio:.13,punta:.016,curva:.08,raiz:{sube:.8,fuera:.3,lobulos:4}},corteza:{tipo:"lisa",col:["#4a3c30","#7d6a56","#93806a"],talla:.8,liquen:.7},copa:{perfil:"domo",radio:2.9,base:.38,lobulos:9,puntos:520,finura:30,horqueta:Ei(4,.66,50)},hoja:{tipo:"simple",largo:.28,ancho:.34,beta:[.9,1],cae:.75,col:["#2f5a22","#6d9638","#a8703c"],brillo:.6,trans:.7},ramita:{hojas:20,talla:.36,laterales:4,sub:1,madera:"#6d5a48"},follaje:{carta:1.15,cada:.4,madera:.05,max:1200,cuelga:.35},cuerpo:Q_},aguacate:{alto:10,semilla:119,tronco:{radio:.26,punta:.012,curva:.06,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"fisurada",col:["#433a30","#877a69","#9c8f7d"],celdas:12,talla:.9,liquen:.4},copa:{perfil:"domo",radio:4.6,base:.22,lobulos:14,puntos:1150,finura:36,horqueta:Ei(3,.6,40)},hoja:{tipo:"simple",largo:.19,ancho:.42,beta:[.9,1.05],col:["#27521f","#648f34"],brillo:.7,trans:.6,cae:.4},ramita:{hojas:48,talla:.22,laterales:6,sub:1,madera:"#6b5d48"},follaje:{carta:1.2,cada:.4,madera:.07,max:1900},cuerpo:So({id:"aguacate",n:100,talla:.14,fuera:.62})},naranjo:{alto:5,semilla:121,tronco:{radio:.13,punta:.01,curva:.05,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:Uh(["#4a4133","#83765f","#978a72"]),copa:{perfil:"esfera",radio:2.2,base:.22,lobulos:12,puntos:850,finura:34,horqueta:Ei(3,.7,40)},hoja:{tipo:"simple",largo:.1,ancho:.48,beta:[.9,1],col:["#214e1d","#5a8a30"],brillo:.9,trans:.5},ramita:{hojas:52,talla:.19,laterales:6,sub:1,madera:"#5f6b3a"},follaje:{carta:.8,cada:.27,madera:.045,max:1900},florece:{conHoja:!0,dibuja:Fs({id:"azahar",n:46,talla:.08,desde:.2})},cuerpo:So({id:"naranja",n:110,talla:.1,fuera:.42})},mango:{alto:14,semilla:123,tronco:{radio:.42,punta:.014,curva:.04,raiz:{sube:.8,fuera:.4,lobulos:6}},corteza:{tipo:"fisurada",col:["#3b342b","#7d7161","#93866f"],celdas:13,talla:1,liquen:.5},copa:{perfil:"domo",radio:6.6,base:.2,lobulos:18,puntos:1500,finura:38,horqueta:Ei(4,.66,44)},hoja:{tipo:"simple",largo:.24,ancho:.2,beta:[.9,1.05],cae:.6,col:["#24501f","#5d8a34"],brillo:.7,trans:.5},ramita:{hojas:66,talla:.245,laterales:6,sub:1,madera:"#6a6048",punta:.4},follaje:{carta:1.35,cada:.44,madera:.08,max:2200},florece:{conHoja:!0,dibuja(n,e,t){for(let[i,,a]of e.slice(0,6)){let r=i(1),o=.3;for(let s=0;s<150;s++){let l=t(),c=t()*ge,u=.11*(1-l)+.01,f=[r[0]+E(a)*o*l+O(c)*u*t(),r[1]+O(a)*o*l-.06,r[2]+E(c)*u];n.con(de(f,[0,1,0],0,.008),()=>n.esfera(1,5,{col:We(["#e6d08a","#e2a07c","#f3e6b4"],t()),dat:[te.petalo,.4,.2,t()]}))}n.tubo([[...r,.005],[r[0]+E(a)*o,r[1]+O(a)*o-.06,r[2],.002]],4,{col:"#b5573f",dat:In()})}}},cuerpo:So({id:"mango",n:150,talla:.16,baja:2,fuera:.75})},manzano:{alto:6,semilla:125,tronco:{radio:.18,punta:.01,curva:.08,raiz:{sube:.8,fuera:.35,lobulos:5}},corteza:{tipo:"fisurada",col:["#453a30","#8a7a66","#9f907b"],celdas:11,talla:.8,liquen:.6},copa:{perfil:"esfera",radio:3.1,base:.26,lobulos:12,puntos:850,finura:34,horqueta:Ei(4,.68,50)},hoja:{tipo:"simple",largo:.08,ancho:.62,beta:[.8,.95],dientes:[13,.1],col:["#345f27","#7ba04a"],brillo:.35,trans:.75},ramita:{hojas:54,talla:.15,laterales:6,sub:1,madera:"#6a5744"},follaje:{carta:.95,cada:.32,madera:.05,max:1700},caduca:!0,otono:["#d2b13c","#a8772c"],florece:{dibuja:Fs({id:"manzano",n:105,talla:.085,desde:.1})},cuerpo:So({id:"manzana",n:110,talla:.1,fuera:.5})},bugambilia:zs({alto:3.6,semilla:127,copa:{perfil:"esfera",radio:2.3,base:.04,lobulos:9,puntos:520,finura:26,chato:.8},hoja:{tipo:"simple",largo:.06,ancho:.66,beta:[.7,1.05],col:["#33642a","#76a044"],trans:.85,brillo:.4},ramita:{hojas:62,talla:.14,laterales:6,sub:1,madera:"#7a6248"},follaje:{carta:.85,cada:.27,madera:.03,max:1500,cuelga:.35},florece:{conHoja:!0,dibuja:Fs({id:"bugambilia",n:130,talla:.105,desde:.25,junta:1.7})}}),hibisco:zs({alto:2.6,semilla:129,copa:{perfil:"huevo",radio:1.25,base:.06,lobulos:8,puntos:420,finura:26},hoja:{tipo:"simple",largo:.09,ancho:.66,beta:[.62,1.1],dientes:[7,.16],col:["#24531f","#5f8f34"],brillo:.85,trans:.6},ramita:{hojas:34,talla:.21,laterales:5,sub:1,madera:"#7a6a50"},follaje:{carta:.62,cada:.2,madera:.03,max:1100},flores:{n:34,talla:.17,copa:.5,lejos:.5,arriba:.4,desde:1,dibuja:vu("hibisco")},cuerpo:xu("hibisco")}),nochebuena:zs({alto:2.6,semilla:131,copa:{perfil:"domo",radio:1.2,base:.08,lobulos:9,puntos:420,finura:26},hoja:{tipo:"simple",largo:.14,ancho:.52,beta:[.95,1.1],lobulos:[2,.3],col:["#24522a","#5b8c3e"],brillo:.35,trans:.7,peciolo:.4},ramita:{hojas:26,talla:.28,laterales:4,sub:1,madera:"#7d7a58"},follaje:{carta:.62,cada:.2,madera:.03,max:1e3},flores:{n:52,talla:.34,copa:-.12,lejos:.55,arriba:1.1,desde:1,dibuja:vu("nochebuena")},cuerpo:xu("nochebuena",{fino:.8})}),rosa:zs({alto:1.5,semilla:133,detalle:2,copa:{perfil:"domo",radio:.72,base:.08,lobulos:7,puntos:300,finura:24},hoja:{tipo:"pinnada",largo:.11,foliolos:2,folio:{largo:.46,ancho:.64,beta:[.8,1],dientes:[9,.14],pasos:6,cara:2},abre:66,col:["#264f26","#5f8a3c"],brillo:.6,trans:.6},ramita:{hojas:22,talla:.27,laterales:4,sub:1,madera:"#6b7a44"},follaje:{carta:.44,cada:.15,madera:.02,max:700},flores:{n:26,talla:.13,copa:.55,lejos:.6,arriba:.9,desde:1,dibuja:vu("rosa")},cuerpo:xu("rosa",{fino:.6})}),pasiflora:zs({alto:2.6,semilla:135,copa:{perfil:"columna",radio:.62,base:.05,lobulos:9,puntos:420,finura:28,chato:1},hoja:{tipo:"palmeada",largo:.1,col:["#2c5c26","#6f9d40"],trans:.8,brillo:.6,peciolo:.4,polar:fa.maracuya},ramita:{hojas:34,talla:.22,laterales:5,sub:1,madera:"#7d8a4c"},follaje:{carta:.6,cada:.19,madera:.03,max:1100,cuelga:.3},flores:{n:34,talla:.13,copa:.1,lejos:.55,arriba:.25,desde:1,dibuja:vu("pasiflora")},cuerpo:D_(xu("pasiflora",{fino:.5}),So({id:"maracuya",n:26,talla:.075,fuera:.3}))}),saguaro:N_,nopal:U_,biznaga:F_,maguey:z_,platano:{alto:5,semilla:141,rigidez:.02,tronco:{alto:2.5,radio:.16,punta:.72,curva:.06,raiz:{sube:.8,fuera:.3,lobulos:1}},corteza:{tipo:"fibrosa",col:["#77763f","#a9b566","#c0ad78"],celdas:6,talla:.9},roseta:{hojas:11,angulo:[4,74],largo:2.6,ancho:.3,arco:1.25,pliegue:.26,corona:.04,vence:.7,angosta:.42,secas:.12,pasos:[10,6,3]},hoja:{tipo:"propia",largo:1,col:["#4f8a2e","#9cc552"],dibuja(n,e,t){P_(n,.98,.02,"#c3cf83"),n.con(de([0,.13,0]),()=>pr(n,{largo:.86,ancho:.3,beta:[.34,.3],pasos:26,cara:6,cae:0,varia:0,onda:.02,trans:.95,brillo:.5,dientes:[15,.05],pinta:(i,a,r)=>Jt(e.col[0],e.col[1],Me(.4+.35*Zt(i)+.25*E(a*150+Zt(i)*6)))},t))}},cuerpo(n,e,t,i){let a=i.tallos[0].p.at(-1),r=new _n,o=.8,s=O(o),l=E(o),c=u=>[a[0]+s*(.12+.5*E(u*2.2)),a[1]+.32*E(u*2.4)-1.05*u*u,a[2]+l*(.12+.5*E(u*2.2))];ui(r,"platano",e,{fino:[.6,.35,.25][t]}),n.brota("fruto",.05,a,()=>{n.tubo([0,.2,.4,.6,.8,1].map(u=>[...c(u),.03]),6,{col:"#7f9348",dat:In()});for(let u=0;u<6;u++)for(let f=0;f<(t?7:12);f++){let h=c(.4+u*.085),d=f/(t?7:12)*ge,p=[O(d),0,E(d)];n.con(de(we(h,p,.1),[-p[0]*.75,-1,-p[2]*.75],-d,.19),()=>n.pega(r,de([0,0,0])))}}),n.brota("flor",.05,a,()=>{let u=c(1);n.tubo([0,.3,.6,1].map(f=>[...c(f),.028]),6,{col:"#7f9348",dat:In()}),n.con(de(we(u,[0,-.12,0]),[0,-1,0],0,1),()=>n.torno(12,8,f=>[.09*ie(E(ce*Me(f*.96+.02)),.7)*(1.2-f*.6),(f-.5)*.36],{col:(f,h)=>We(["#5a1f3c","#8a3352","#a34a5e"],h),dat:[te.paralela,.2,.5,.5]}))})}},maiz:{alto:2.6,semilla:143,rigidez:.06,detalle:1.6,tronco:{alto:2.1,radio:.017,punta:.5,curva:.03,raiz:{sube:.6,fuera:.6,lobulos:1}},corteza:{tipo:"anillos",col:["#5d7a34","#8fab55","#a3b866"],celdas:2,talla:.3},roseta:{hojas:13,giro:176,angulo:[22,52],largo:.95,ancho:.13,arco:1.7,pliegue:.5,corona:17,vence:.6,angosta:.3,pasos:[10,6,3]},hoja:{tipo:"simple",largo:1,ancho:.125,peciolo:0,vaina:.62,beta:[.32,.75],clase:te.paralela,col:["#3a6d28","#83ad47"],nervio:"#c9d391",trans:.85,brillo:.4,pasos:14,onda:.012},cuerpo(n,e,t,i){let a=i.tallos[0].p.at(-1);n.brota("flor",.1,a,()=>{for(let r=0;r<(t?5:11);r++){let o=r*nt,s=r?.55:0,l=r?.26:.4,c=ot([O(o)*s,1,E(o)*s]),u=we(a,c,l);n.tubo([[...a,.005],[...we(a,c,l*.5),.009],[...we(u,[O(o)*.05,-.03,E(o)*.05]),.004]],t?3:5,{col:We(["#b8a45a","#d9c57a"],e()),dat:[te.polen,.2,.2,e()]})}});for(let[r,o]of[.42,.55].entries()){let s=i.tallos[0].p[Ge(o*14)],l=r*2.9+.5,c=ot([O(l)*.42,1,E(l)*.42]),u=we(s.slice(0,3),c,.13);n.brota("fruto",.1+.3*r,s.slice(0,3),()=>{n.con(de(u,c,0,1),()=>{if(n.torno(t?6:12,t?4:8,f=>[.034*ie(E(ce*Me(f*.92+.06)),.6),(f-.5)*.27],{col:(f,h)=>We(["#6d9440","#a9c26a","#c3cf85"],h),dat:[te.paralela,.4,.4,.5]}),!t)for(let f=0;f<22;f++){let h=e()*ge,d=.05+.05*e();n.tubo([[0,.12,0,.0016],[O(h)*d*.5,.15+d*.5,E(h)*d*.5,.0014],[O(h)*d,.14,E(h)*d,.001]],3,{col:We(["#8a3f22","#dcae52"],e()),dat:In(e())})}})})}}},pina:{alto:1,semilla:145,rigidez:.01,detalle:1.8,tronco:{alto:.12,radio:.05,punta:1,raiz:{sube:.5,fuera:.1,lobulos:1}},corteza:{tipo:"bases",col:["#4c4a2c","#7d7a48","#8a8450"],celdas:4,talla:.4},roseta:{hojas:44,angulo:[14,84],largo:.95,ancho:.075,arco:.95,pliegue:.7,corona:.2,vence:.4,angosta:.25,pasos:[7,4,2]},hoja:{tipo:"simple",largo:1,ancho:.075,peciolo:0,vaina:.95,beta:[.24,1],clase:te.paralela,col:["#4a6f4c","#8fab72","#a88a62"],dientes:[40,.12],trans:.3,brillo:.4,pasos:12},cuerpo(n,e,t){n.brota("fruto",.05,[0,.2,0],()=>{n.tubo([[0,.1,0,.024],[0,.42,0,.022]],6,{col:"#7f8f52",dat:In()}),n.con(de([0,.56,0],[.04,1,0],0,.36),()=>ui(n,"pina",e,{fino:[.9,.5,.35][t]}))})}}},_u={tipo:"simple",largo:1,ancho:.1,beta:[.4,.9],clase:te.paralela,trans:.7,brillo:.5,pasos:9,cara:3};Object.assign(Ci,{tulipan:Rn(.48,151,{n:9,radio:.32,ancho:.7,abre:7},(n,e,t)=>{for(let i=0;i<3;i++){let a=i*nt+e();n.con(Wi([0,0,0],[O(a)*H(.25,.6,e()),1,E(a)*H(.25,.6,e())],H(.6,.85,e())),()=>pr(n,{..._u,ancho:.24,beta:[.42,.85],cae:.5,pliegue:.5,col:["#4f7d58","#8cb07c"]},e))}ci(n,e,t,"flor",[0,.1,0],()=>{let i=Sn(n,e,{alto:.82,grueso:.014,col:"#8aa968",comba:.03});n.con(de(i(.99),[0,1,0],e()*6,.24),()=>qi(n,"tulipan",e,{sinPie:!0,fino:t.vivo?.8:.6}))})}),amapola:Rn(.62,153,{n:8,radio:.45,ancho:.8},(n,e,t)=>{let i={tipo:"simple",largo:1,ancho:.46,beta:[.9,1],lobulos:[6,.72],dientes:[16,.2],col:["#3f6f3a","#7ba25a"],trans:.7,brillo:.2};for(let a=0;a<9;a++){let r=a*nt;n.con(Wi([0,.02,0],[O(r),H(.4,1.2,e()),E(r)],H(.3,.46,e())),()=>pr(n,i,e,{fino:.7}))}for(let a=0;a<3;a++)ci(n,e,t,a<2?"flor":"fruto",[0,.1,0],()=>{let r=a*2.2+e(),o=Sn(n,e,{alto:H(.8,1,e())*.94,grueso:.007,d:[O(r)*.2,1,E(r)*.2],comba:.08,col:"#6f8f4c"}),s=o(1);a<2?n.con(de(s,[O(r)*.3,1,E(r)*.3],e()*6,.15),()=>qi(n,"amapola",e,{sinPie:!0,fino:t.vivo?.75:.55})):n.con(de(s,[0,1,0],0,.06),()=>ui(n,"amapola",e,{fino:.7,rabo:!1}))})}),lirio:Rn(1.05,155,{n:5,radio:.4,ancho:.62},(n,e,t)=>{let i=Sn(n,e,{alto:.86,grueso:.011,col:"#6d8f44",comba:.05});Fa(n,e,i,{..._u,ancho:.17,beta:[.5,1],col:["#3c6d2e","#7fa848"],cae:.55},{n:26,desde:.08,hasta:.88,talla:.29,forma:a=>H(1,.45,a),abre:[84,52]});for(let a=0;a<4;a++){let r=a*1.7+e(),o=i(.9+a*.03),s=we(o,[O(r)*.09,.06,E(r)*.09]);ci(n,e,t,"flor",o,()=>{n.tubo([[...o,.006],[...s,.005]],5,{col:"#7f9a4c",dat:In()}),n.con(de(s,[O(r),.45,E(r)],e()*6,.17),()=>qi(n,"lirio",e,{sinPie:!0,fino:t.vivo?.75:.55}))})}}),girasol:Rn(2.3,157,{n:3,radio:.4,ancho:.5,abre:3},(n,e,t)=>{let i=Sn(n,e,{alto:.93,grueso:.0095,col:"#6f8c42",comba:.03,punta:.8,lados:8});Fa(n,e,i,{tipo:"palmeada",largo:1,polar:fa.girasol,col:["#2f5f24","#6d9a3c"],trans:.7,brillo:.2,peciolo:.42,cae:.7,onda:.05,nervio:"#8fa85a"},{n:15,desde:.12,hasta:.93,talla:.135,forma:a=>H(1.05,.5,a*a),abre:[74,58]}),ci(n,e,t,"flor",i(.96),()=>n.con(de(we(i(1),[.02,.012,0]),t.vivo?[.8,.52,.2]:[.1,.3,1],0,.15),()=>qi(n,"girasol",e,{sinPie:!0,fino:t.vivo?.8:.55})))}),cempasuchil:Rn(.82,159,{n:6,radio:.4,ancho:.8,abre:12},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*nt+e(),r=Sn(n,e,{alto:H(.76,.95,e()),grueso:.011,d:[O(a)*.34,1,E(a)*.34],comba:-.1,col:"#66843c"});Fa(n,e,r,{tipo:"pinnada",largo:1,foliolos:5,folio:{largo:.34,ancho:.32,beta:[.8,1],pasos:4,cara:2},abre:58,col:["#2c5a26","#6a9640"],trans:.8,brillo:.3,peciolo:.05},{n:9,desde:.12,hasta:.93,talla:.3,forma:o=>H(1,.62,o),giro:nt,abre:[68,48]}),dr(n,e,t,"cempasuchil",we(r(1),[0,.03,0]),[O(a)*.35,1,E(a)*.35],.15,{fino:.45})}}),dalia:Rn(1.15,161,{n:5,radio:.45,ancho:.8},(n,e,t)=>{for(let i=0;i<5;i++){let a=i*nt+e(),r=Sn(n,e,{alto:H(.72,.95,e()),grueso:.011,d:[O(a)*.36,1,E(a)*.36],comba:-.08,col:"#5f6f3c"});Fa(n,e,r,{tipo:"pinnada",largo:1,foliolos:2,folio:{largo:.46,ancho:.56,beta:[.85,1],dientes:[8,.14],pasos:6,cara:3},abre:62,col:["#2b5426","#64903c"],trans:.75,brillo:.35,peciolo:.2},{n:8,desde:.12,hasta:.82,talla:.24,forma:o=>H(1.05,.65,o),opuestas:!0}),dr(n,e,t,i%3===2?"daliaSilvestre":"dalia",we(r(1),[0,.02,0]),[O(a)*.5,.9,E(a)*.5+(t.vivo?0:.4)],.17,{fino:t.vivo?.7:.5})}}),lavanda:Rn(.62,163,{n:7,radio:.34,ancho:.95,abre:14},(n,e,t)=>{for(let i=0;i<30;i++){let a=i*nt,r=Pt(i/30)*.12,o=[O(a)*H(.1,.62,r*8),1,E(a)*H(.1,.62,r*8)];n.con(Wi([O(a)*r,0,E(a)*r],o,H(.3,.52,e())),()=>pr(n,{..._u,ancho:.05,col:["#5d7a62","#a0b397"],pasos:4,cara:2,cae:.2},e))}ci(n,e,t,"flor",[0,.2,0],()=>{for(let i=0;i<22;i++){let a=i*nt,r=Pt(i/22),o=Sn(n,e,{alto:H(.76,.98,e()),grueso:.0042,d:[O(a)*r*.42,1,E(a)*r*.42],comba:.04,col:"#7f9a78",lados:3});for(let s=0;s<8;s++)for(let l=0;l<4;l++){let c=o(H(.76,1,s/7)),u=l/4*ge+s,f=.02*E(ce*H(.25,.95,s/7))+.004,h=[c[0]+O(u)*f,c[1]+.012,c[2]+E(u)*f];n.tubo([[c[0],c[1],c[2],.003],[...h,.0105],[h[0]+O(u)*.005,h[1]+.016,h[2]+E(u)*.005,.002]],4,{col:We(["#4b3a8f","#7a62c4","#a591e0"],e()),dat:[te.petalo,.5,.2,e()]})}}})},{otono:["#9aa58f","#8d9a80"]}),alcatraz:Rn(.95,165,{n:4,radio:.4,ancho:.95},(n,e,t)=>{for(let i=0;i<7;i++){let a=i*nt+e()*.4,r=H(.16,.62,i/6),o=Sn(n,e,{alto:H(.5,.72,e()),grueso:.014,d:[O(a)*r,1,E(a)*r],comba:.1,col:"#6f9a48"});n.con(Wi(o(1),[O(a)*.8,.7,E(a)*.8],.3),()=>lm(n,{largo:1,polar:fa.alcatraz,cae:.7,onda:.05,col:["#24571f","#5f9636"],brillo:.9,trans:.7},e))}for(let i=0;i<3;i++){let a=i*2.3+1;ci(n,e,t,"flor",[0,.1,0],()=>{let r=Sn(n,e,{alto:H(.66,.84,e()),grueso:.015,d:[O(a)*.24,1,E(a)*.24],comba:.06,col:"#7fa351"});n.con(de(r(.98),[O(a)*.3,1,E(a)*.3],t.vivo?e()*6:e()-.5,.2),()=>qi(n,"alcatraz",e))})}}),paraiso:Rn(1.3,167,{n:5,radio:.5,ancho:.8},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*nt+e()*.4,r=H(.08,.42,i/5),o=Sn(n,e,{alto:H(.42,.56,e()),grueso:.012,d:[O(a)*r,1,E(a)*r],comba:.05,col:"#7f9a5c"});n.con(Wi(o(1),[O(a)*r,.95,E(a)*r],.42),()=>pr(n,{largo:1,ancho:.38,beta:[.62,.75],cae:.18,pliegue:.5,col:["#3c6a4a","#7fa27a"],clase:te.hoja,brillo:.5,trans:.45,pasos:10,cara:4},e))}for(let i=0;i<2;i++){let a=i*2.6+.4;ci(n,e,t,"flor",[0,.1,0],()=>{let r=Sn(n,e,{alto:H(.8,.94,e()),grueso:.011,d:[O(a)*.12,1,E(a)*.12],comba:.04,col:"#6f9250"});n.con(de(r(1),[0,1,0],t.vivo?e()*6:i*ce,.22),()=>qi(n,"paraiso",e))})}}),orquidea:Rn(.42,169,{n:4,radio:.22,ancho:.95},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*nt,r=.05+.13*Pt(i/6),o=O(a)*r,s=E(a)*r;n.con(de([o,.09,s],[O(a)*.2,1,E(a)*.2],0,[.062,.12,.062]),()=>n.esfera(1,10,{col:"#8aa35c",dat:[te.paralela,.1,.5,e()]})),n.con(Wi([o,.2,s],[O(a)*.7,1,E(a)*.7],.42),()=>pr(n,{..._u,ancho:.17,beta:[.5,.7],col:["#43702f","#84a94e"],cae:.35,pliegue:.35},e))}for(let i=0;i<3;i++){let a=i*2.1+e();ci(n,e,t,"flor",[0,.2,0],()=>{let r=Sn(n,e,{alto:.72,grueso:.007,d:[O(a)*.35,1,E(a)*.35],comba:.1,col:"#7f8f4c"});n.con(de(r(1),t.vivo?[0,1,0]:[0,1,0],t.vivo?-a+ce/2:e()-.5,.34),()=>qi(n,"orquidea",e))})}}),jitomate:Rn(1.35,171,{n:3,radio:.35,ancho:.66},(n,e,t)=>{let i={tipo:"pinnada",largo:1,foliolos:3,folio:{largo:.4,ancho:.52,beta:[.8,1.1],lobulos:[3,.4],pasos:7,cara:3},abre:66,col:["#2f5c26","#6f9a42"],trans:.75,brillo:.2,peciolo:.15,cae:.5};for(let a=0;a<3;a++){let r=a*nt+e(),o=Sn(n,e,{alto:H(.78,.96,e()),grueso:.01,d:[O(r)*.2,1,E(r)*.2],col:"#6f9048"});Fa(n,e,o,i,{n:9,desde:.14,hasta:.97,talla:.27,abre:[80,44]});for(let s=0;s<3;s++){let l=o(.3+s*.22),c=r+s*2.2,u=we(l,[O(c)*.06,-.03,E(c)*.06]);for(let f=0;f<3;f++)bu(n,e,t,"jitomate",we(u,[O(f*2.1)*.035,-.02*f,E(f*2.1)*.035]),[0,1,0],.062);dr(n,e,t,"jitomate",we(l,[O(c+1)*.07,.02,E(c+1)*.07]),[O(c),-.3,E(c)],.035)}}},{fructifica:!0}),chile:Rn(.8,173,{n:4,radio:.3,ancho:.85},(n,e,t)=>{for(let i=0;i<6;i++){let a=i*nt+e(),r=Sn(n,e,{alto:H(.76,.95,e()),grueso:.011,d:[O(a)*.5,1,E(a)*.5],comba:-.12,col:"#5f8a3c"});Fa(n,e,r,{tipo:"simple",largo:1,ancho:.46,beta:[.8,1.2],col:["#2a5d22","#64973a"],brillo:.6,trans:.75,peciolo:.3,pasos:6},{n:11,desde:.2,hasta:.98,talla:.145});for(let o=0;o<3;o++){let s=r(.45+o*.2),l=e()*ge;bu(n,e,t,"chile",we(s,[O(l)*.03,-.07,E(l)*.03]),[(e()-.5)*.4,1,(e()-.5)*.4],.12),dr(n,e,t,hm,we(s,[O(l)*.04,-.01,E(l)*.04]),[O(l),-.4,E(l)],.035,{fino:.4})}}},{fructifica:!0}),calabaza:Rn(.62,175,{n:7,radio:1.25,ancho:1.5,abre:4},(n,e,t)=>{for(let r=0;r<6;r++){let o=r*nt+e(),s=H(.5,1.1,e()),l=Sn(n,e,{alto:H(.55,.9,e()),grueso:.016,d:[O(o)*s,.8,E(o)*s],comba:0,col:"#7f9a4c"});n.con(Wi(l(1),[O(o),.35,E(o)],.36),()=>lm(n,{largo:1,polar:fa.calabaza,cae:.35,onda:.05,col:["#2f5f27","#6c9a42"],trans:.75,brillo:.15},e))}let i=e()*ge,a=[O(i)*.3,0,E(i)*.3];dr(n,e,t,"calabaza",we(a,[0,.42,0]),[O(i)*.4,1,E(i)*.4],.24),e()<.6&&bu(n,e,t,"calabaza",[-a[0]*1.1,.2,-a[2]*1.1],[.1,1,.1],.42)},{fructifica:!0}),frijol:Rn(.6,177,{n:6,radio:.34,ancho:.9},(n,e,t)=>{for(let i=0;i<4;i++){let a=i*nt+e(),r=Sn(n,e,{alto:H(.7,.95,e()),grueso:.008,d:[O(a)*.4,1,E(a)*.4],col:"#6d9143"});Fa(n,e,r,{tipo:"digitada",foliolos:3,tallito:.3,abre:100,largo:1,ancho:.8,beta:[.62,1.05],peciolo:.55,col:["#33682a","#77a848"],trans:.85,brillo:.2},{n:7,desde:.2,hasta:.98,talla:.2});for(let o=0;o<3;o++){let s=r(.4+o*.2),l=e()*ge;bu(n,e,t,"frijol",we(s,[O(l)*.05,-.11,E(l)*.05]),[O(l)*-.2,1,E(l)*-.2],.2),ci(n,e,t,"flor",s,()=>{for(let c=0;c<4;c++){let u=we(s,[O(l)*.05,.03+c*.02,E(l)*.05]);for(let f of[-1,0,1])n.con(de(u,[f*.7,.8,.4],0,1),()=>pr(n,{largo:.034,ancho:1,beta:[.8,.5],clase:te.petalo,col:["#e9d3f0","#fbf4fb"],pasos:3,cara:2},e))}})}}},{fructifica:!0}),zanahoria:Rn(.42,179,{n:8,radio:.3,ancho:.95,abre:14},(n,e)=>{for(let t=0;t<9;t++){let i=t*nt+e()*.3,a=H(.1,.75,t/8);n.con(Wi([0,0,0],[O(i)*a,1,E(i)*a],H(.75,1.02,e())),()=>Dh(n,{tipo:"fronda",largo:1,ancho:.5,pinnas:9,folio:{n:7,ancho:.3},abre:58,silueta:r=>r<.32?0:ie(E(ce*Me((r-.3)/.72)),.7),col:["#3b7530","#86b850"],nervio:"#8fae5c",sinPeciolo:!0},e))}},{florece:!1}),papa:Rn(.6,181,{n:6,radio:.34,ancho:.95},(n,e,t)=>{for(let i=0;i<5;i++){let a=i*nt+e(),r=Sn(n,e,{alto:H(.7,.92,e()),grueso:.013,d:[O(a)*.4,1,E(a)*.4],col:"#6b8a48"});Fa(n,e,r,{tipo:"pinnada",largo:1,foliolos:3,folio:{largo:.42,ancho:.66,beta:[.75,.95],pasos:5,cara:3},abre:66,col:["#2f5f28","#6f9b45"],trans:.75,brillo:.25,peciolo:.12},{n:8,desde:.16,hasta:.95,talla:.3});for(let o=0;o<3;o++){let s=o*2.1;dr(n,e,t,"papa",we(r(1),[O(s)*.05,.05,E(s)*.05]),[O(s)*.7,1,E(s)*.7],.07)}}}),fresa:Rn(.24,183,{n:7,radio:.3,ancho:1.5,abre:6},(n,e,t)=>{for(let i=0;i<8;i++){let a=i*nt+e()*.3,r=H(.2,1.1,i/7),o=Sn(n,e,{alto:H(.6,.85,e()),grueso:.014,d:[O(a)*r,.9,E(a)*r],comba:.05,col:"#8fa35c"});n.con(Wi(o(1),[O(a),.3,E(a)],.42),()=>Dh(n,{tipo:"digitada",foliolos:3,abre:88,largo:1,ancho:.82,beta:[.85,.6],dientes:[7,.16],sinPeciolo:!0,col:["#2c6326","#69a043"],trans:.7,brillo:.5},e))}for(let i=0;i<5;i++){let a=i*1.9+e(),r=[O(a)*.5,.26,E(a)*.5];ci(n,e,t,"fruto",[0,.2,0],()=>{n.tubo([[0,.1,0,.012],[r[0]*.6,.52,r[2]*.6,.01],[r[0],.42,r[2],.008]],5,{col:"#8fa35c",dat:In()}),n.con(de(r,[0,1,0],0,.2),()=>ui(n,"fresa",e,{fino:.45}))}),dr(n,e,t,"fresa",[O(a+.8)*.42,.72,E(a+.8)*.42],[O(a+.8)*.3,1,E(a+.8)*.3],.2)}},{fructifica:!0})});for(let n in da)Ci[n]&&(Ci[n].lejos=da[n]);var{PI:Mu,sin:gr,cos:vr,hypot:wo,sqrt:ty,max:dm}=Math,wu=Mu*2,ji=9,mr=3,Ao=20,ny=new Ve(1.12,.97,.76),Fh=[["tulipan",-3.7,4.2,1.9,.75,.55,.23,.9,1.2],["lavanda",.2,6.6,1.7,.55,-.05,.42,.85,1.15],["amapola",6,-.8,.95,1.5,.25,.3,.85,1.2],["alcatraz",.95,2.1,.75,.45,.8,.42,.7,.95],["tulipan",2.6,-6.4,1.7,.6,.35,.25,.9,1.15],["amapola",-4.6,-5.6,1.5,.7,-.6,.32,.85,1.2]],Su=[3,3.1],Bs=[[-7.6,5.2],[-5.6,2.4],[-3.4,1.2],[-1,.9],[.6,-.6],[2.2,-1.7],[4.6,-1.9],[7.6,-3.4],[9,-4]],iy=([,n,e,t,i,a],r,o,s=1)=>{let l=vr(a),c=gr(a),u=(r-n)*l+(o-e)*c,f=-(r-n)*c+(o-e)*l;return wo(u/t,f/i)<s};function ay(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=a=>(a/Ao+.5)*512;t.fillStyle="#000",t.fillRect(0,0,512,512),t.filter="blur(2px)",t.fillStyle="rgb(0,0,255)";for(let[,a,r,o,s,l]of Fh)t.save(),t.translate(i(a),i(r)),t.rotate(l),t.beginPath(),t.ellipse(0,0,o*1.12*512/Ao,s*1.2*512/Ao,0,0,wu),t.fill(),t.restore();return t.fillStyle="rgb(0,150,0)",t.beginPath(),t.arc(i(-1.7),i(-1.9),1*512/Ao,0,wu),t.fill(),t.strokeStyle="rgb(255,0,0)",t.lineWidth=.95*512/Ao,t.lineCap=t.lineJoin="round",t.beginPath(),Bs.forEach(([a,r],o)=>{let s=Bs[o+1];o?s?t.quadraticCurveTo(i(a),i(r),i((a+s[0])/2),i((r+s[1])/2)):t.lineTo(i(a),i(r)):t.moveTo(i(a),i(r))}),t.stroke(),e}function ry(){let n=document.createElement("canvas");n.width=1024,n.height=512;let e=n.getContext("2d"),t=Bt(19);e.lineCap="round";let i=(a,r,o,s,l)=>{if(s<.7||l>9)return;let c=a,u=r,f=o,h=5+(t()*9|0);for(let p=0;p<h;p++){f+=(t()-.5)*.42+(Mu/2-f)*.035;let v=c+vr(f)*11,g=u+gr(f)*11,m=s*(1-p/h*.32);e.strokeStyle="rgba(28,17,10,.55)",e.lineWidth=m+2.4,e.beginPath(),e.moveTo(c,u+1.5),e.lineTo(v,g+1.5),e.stroke(),e.strokeStyle=`rgb(${150-l*5},${112-l*5},${74-l*4})`,e.lineWidth=m,e.beginPath(),e.moveTo(c,u),e.lineTo(v,g),e.stroke(),c=v,u=g}let d=s*.68;i(c,u,f-.32-t()*.4,d,l+1),i(c,u,f+.32+t()*.4,d,l+1),t()<.4&&i(c,u,f+(t()-.5)*.3,d*.7,l+1)};for(let[a,r]of[[300,15],[345,10],[262,9],[520,5],[640,6],[700,4.4],[430,4],[160,4.4],[800,5],[90,3],[900,3.4]])i(a,-6,Mu/2+(t()-.5)*.9,r,r>8?0:4);return e.strokeStyle="rgba(30,14,12,.6)",e.lineWidth=15,e.beginPath(),e.moveTo(560,190),e.bezierCurveTo(600,160,622,226,664,196),e.stroke(),e.strokeStyle="#b06a62",e.lineWidth=9,e.beginPath(),e.moveTo(562,188),e.bezierCurveTo(600,162,622,224,662,195),e.stroke(),e.strokeStyle="rgba(226,160,146,.75)",e.lineWidth=2.6,e.beginPath(),e.moveTo(564,185),e.bezierCurveTo(600,159,622,221,660,192),e.stroke(),n}var oy=`float y=vH/.35+(rp(vec2(w*11.,3.),11.)-.5)*3.,f=fp(vec2(w*46.,h*2.6),46.),mi=fp(vec2(w*190.,h*11.),190.),gr=rp(vec2(w*900.,h*42.),900.);
 // Tierra negra con migaj\xF3n, tierra caf\xE9 y, al fondo, la roca que se va deshaciendo.
 vec3 q=vec3(.036,.024,.016);q=mix(q,vec3(.072,.044,.028),smoothstep(1.,3.4,y));q=mix(q,vec3(.135,.084,.050),smoothstep(5.,7.8,y));q=mix(q,vec3(.165,.132,.094),smoothstep(10.,13.,y));
 alb=q*mix(.55,1.5,f)*mix(.62,1.36,mi)*mix(.80,1.18,gr);
 vec4 pi=piedras(vec2(w*210.,h*3.7),210.),pj=piedras(vec2(w*76.,h*1.35),76.);
 alb=mix(alb,vec3(.17,.145,.115)*mix(.55,1.4,pi.y)*(1.+.4*pi.w),smoothstep(1.,.84,pi.x)*step(.80,pi.z)*smoothstep(1.4,3.,y));
 alb=mix(alb,vec3(.20,.175,.145)*mix(.6,1.3,pj.y)*(1.+.4*pj.w)*mix(.7,1.2,mi),smoothstep(1.,.90,pj.x)*step(mix(.95,.42,smoothstep(7.,12.,y)),pj.z)*smoothstep(5.,8.,y));`;async function pm(n,{q:e,pausa:t}){yu.fino=e.fino;let i=new cn,a=hu(i,n,{sombra:e.sombra,reflejos:!1,neblina:[1e6,2e6]}),r=[];a.bov.malla.visible=!1,a.pon({hora:10,azimut:-52,era:1,agua:0,dorado:.12});for(let[L,C]of[["pasto",{seco:.03,col:["#43602a","#6a8b3c","#93ad54"]}],["hojarasca",{}],["grava",{col:["#8f8064","#cdbd9c"],base:["#6e604a","#a08e70","#bcab8a"]}],["barro",{col:["#2b1f16","#4c382a","#634d3a"],piedras:160}]])r.push(fu(n,L,C,e.suelo)),await t();let o=du(n,{lado:Ao,semilla:9,ondula:0,menudo:1.6,borde:0,bulto:.03,vega:2.6,hondo:1.5,lagos:[{x:Su[0],z:Su[1],r:2.9,n:5}],plano:[{x:0,z:0,r:20,y:.75}],dibujo:ay(),sotobosque:.12,verdor:[.05,.075,.025,0],escala:[2.6,3,2.2,2.8]},{suelos:r,malla:128,mapa:256});await t();let s=Yc(o,{R:ji,cy:mr,capas:oy,dibujo:ry()}),l=lu(o,a);i.add(s.suelo,s.cuerpo,l);let c=uu(i,n,{px:64}),u=Bt(77),f=[],h=(L,C,{n:A=1,detalle:I=e.detalle,t:P=[1,1,0,0],sombra:R=!0}={})=>{let D=cu(n,L,{px:e.px,corte:e.px,variantes:A,detalle:I});D.temporada?.value.set(...P);let F=c.siembra(D,C,{lejos:!1,alcance:4e3,celda:60,sombra:R});return F.crece.fill(1),Jc(F)},d=(L,C,A,I={})=>({x:L,z:C,y:o.altura(L,C)-.02,giro:u()*wu,talla:A,azar:u(),v:Math.floor(u()*4),...I});h(Ci.jacaranda,[d(-1.7,-1.9,.76,{giro:.6})],{t:[.1,1,0,0]}).id="jacaranda",f.push([-1.7,-1.9,.6]),await t(),h(Ci.cerezo,[d(4.5,-4.4,.52),d(-6.3,-1.6,.36)],{t:[.05,1,0,0]}).id="cerezo",f.push([4.5,-4.4,.4],[-6.3,-1.6,.3]),await t(),h(Ci.bugambilia,[d(-1.2,-7,.62),d(7.1,2.2,.42)],{t:[1,1,0,0]}).id="bugambilia",f.push([-1.2,-7,.9],[7.1,2.2,.6]),await t(),h(Ci.rosa,[[-5.5,3.5,.8],[-2.2,2.35,.72],[2,-3.1,.75],[-.6,4.6,.7],[6.3,-4.6,.7]].map(([L,C,A])=>(f.push([L,C,.5]),d(L,C,A)))).id="rosa",await t(),h(Ci.girasol,[[-6.6,1.7],[-7,1],[-6.4,.9],[-7.2,.2],[-6.7,2.4],[-7,2.7],[-6.2,.2]].map(([L,C],A)=>(f.push([L,C,.25]),d(L,C,.62+A%3*.08,{giro:.7+u()*.8})))).id="girasol",await t();let p=new Map;for(let L of Fh){let[C,A,I,P,R,D,F,G,k]=L,U=p.get(C)||p.set(C,[]).get(C);for(let V=-P;V<=P;V+=F)for(let X=-R;X<=R;X+=F){let J=V+(u()-.5)*F*.7,j=X+(u()-.5)*F*.7;wo(J/P,j/R)>1||u()>e.cama||U.push(d(A+J*vr(D)-j*gr(D),I+J*gr(D)+j*vr(D),G+(k-G)*u()))}}for(let[L,C]of p){let A=Ci[L],I=C.filter(P=>o.altura(P.x,P.z)>.05);h({...A,mata:{...A.mata,n:dm(1,Math.round((A.mata.n||2)*.55))}},I,{detalle:e.detalle*.7}).id=L,await t()}{let L=[];for(let C=0;C<300&&L.length<11;C++){let A=Su[0]+(u()-.5)*4.6,I=Su[1]+(u()-.5)*4.6;o.altura(A,I)>-.28||L.some(P=>wo(P.x-A,P.z-I)<.62)||L.push(d(A,I,.62+u()*.3,{y:.02}))}L.length&&(h(Ci.nenufar,L).id="nenufar"),await t()}let v=(L,C)=>{let A=9;for(let I=0;I<Bs.length-1;I++){let[P,R]=Bs[I],[D,F]=Bs[I+1],G=Math.max(0,Math.min(1,((L-P)*(D-P)+(C-R)*(F-R))/((D-P)**2+(F-R)**2)));A=Math.min(A,wo(L-P-(D-P)*G,C-R-(F-R)*G))}return A};{let L=[],C=Math.round(1500*e.hierba);for(let A=0;A<C*3&&L.length<C;A++){let I=u()*wu,P=8.25*ty(u()),R=P*gr(I),D=P*vr(I);o.altura(R,D)<.1||v(R,D)<.62||Fh.some(F=>iy(F,R,D,1.1))||wo(R+1.7,D+1.9)<.8||L.push(d(R,D,.42+.34*u()))}h(Na.hierba,L,{sombra:!1}).id="hierba",await t()}c.limpia(),await t();let g=ro(ji,{tono:.52}),m=ao(ji,"#8fdc9a",{hor:"#f3e3cb",cen:"#69a6d0",aire:.78,piso:-mr/ji}),b=oo({R:ji,cy:mr,n:320,colores:["#8d6be0","#a98bf0","#7a55cf","#f3b9cc","#ffd9e4"],piso:o.altura}),S=Zc({R:ji,n:64,piso:(L,C)=>dm(0,o.altura(L,C))});g.position.y=m.position.y=mr,i.add(g,m,b.o,S.o);let y=new W,M=new W(0,mr*.5,0),w=new W,_=new vi,x=9,T=9;return{S:i,R:ji,cy:mr,nev:b,B:c,G:o,antes({dt:L,t:C,C:A,cambia:I,giro:P,noche:R,r:D,dpr:F}){a.pon({hora:10+10.4*R,azimut:-52+P*180/Mu-48*R,dorado:.12}),y.set(-a.dir.x/a.dir.y,0,-a.dir.z/a.dir.y),mn.cieloA.value.multiply(ny),$c(a,R,1.35),s.sol(a),i.environmentIntensity=1.9+R*2,I&&(x=P,c.reparte(A,y,null)),(T+=L)>(D>200?.03:.12)&&(T=0,a.sigue(M,ji*.95)),m.userData.u.noche.value=R,m.userData.u.rp.value=D*F,m.userData.u.t.value=C,g.rotation.y=P,b.u.px.value=D*.042*F,b.u.luz.value.setScalar(1.7-1.3*R),b.mueve(L,C),S.u.t.value=C,S.u.noche.value=R,S.u.px.value=D*.05*F},mira(){},agita:L=>b.agita(L),ancla(L,C=w){let A=c.grupos.find(R=>R.id===L);if(!A)return null;let I=0,P=1e9;for(let R=0;R<A.n;R++){let D=-A.z[R]*vr(x)-A.x[R]*gr(x);D<P&&(P=D,I=R)}return C.set(A.x[I],A.y[I]+A.alto*A.t[I]*.78,A.z[I])},tapa(L,C,A){let I=4.4*ji;_.origin.set(I*.98*gr(A),mr+I*.2,I*.98*vr(A)),_.direction.copy(C).sub(_.origin);let P=_.direction.length();_.direction.divideScalar(P);let R=c.toca(_,null,{chicas:!1,vale:D=>D.id!==L&&D.id!=="hierba"});return!!R&&R.t<P-.4},toca(L){let C=null;for(let I=0;I<ji*8;I+=.12)if(w.copy(L.direction).multiplyScalar(I).add(L.origin),wo(w.x,w.z)<8.3&&w.y<Math.max(0,o.altura(w.x,w.z))){C=w.clone();break}let A=c.toca(L,C,{vale:I=>I.id!=="hierba"});return A&&{id:A.g.id,planta:!0}}}}var{max:mm,min:sy,sqrt:ly}=Math;function gm(n,e,{minimo:t=.6,lento:i=.0245}={}){let a=0,r=0,o=0,s=i,l=null,c=!0,u=globalThis.requestAnimationFrame?[]:null,f=0,h={pr:n,ligero:!1,cuadro:m},d=b=>{u&&(f&&u.push((b-f)/1e3),f=b,u.length<90&&requestAnimationFrame(d))};u&&requestAnimationFrame(d);let p=()=>{c=!0,o=0,e(h)},v=()=>h.ligero?t*.7:t,g=b=>{h.pr=mm(v(),h.pr*(b<.036?.86:mm(.6,ly(.019/b)))),p()};function m(b){if(u){let y=u.sort((M,w)=>M-w)[1];u.length>5&&y>.029&&y<.037&&(s=.045),u=null}if(!(b>0)||(a+=sy(b,.3),++r<5||r<45&&a<.9))return;let S=a/r;if(a=r=0,c){c=!1;return}if(S<=s){o=0,l=null;return}if(!(!l&&++o<2&&S<.09)){if(l&&S>l.m*.93){if(l.pr&&++l.pasos<3&&h.pr>v()+.01)return g(S);if(l.pr){if(h.pr=l.pr,!h.ligero)return h.ligero=!0,l={m:S},p()}else if(S>.045){l=null;return}else h.ligero=!1;return l=null,s=S*1.3,p()}h.pr>v()+.01?(l={m:S,pr:h.pr,pasos:0},g(S)):h.ligero?(l=null,s=S*1.3):(l={m:S},h.ligero=!0,p())}}return h}var{PI:Au,abs:To,atan2:cy,exp:ks,hypot:uy,max:Xi,min:Vs,sin:hy}=Math,vm=Au*2,fy=Au/180,xm=n=>(n=(n+Au)%vm,(n<0?n+vm:n)-Au),dy=[{sombra:1024,suelo:256,px:224,hierba:.35,variantes:1,fino:.45,detalle:.62,cama:.55,nubes:1024},{sombra:1024,suelo:256,px:288,hierba:.6,variantes:1,fino:.7,detalle:.8,cama:.8,nubes:1024},{sombra:2048,suelo:512,px:384,hierba:1,variantes:2,fino:1,detalle:1,cama:1,nubes:2048}],py={meridiano:(n,e,t,i)=>rm(n,i.tierra,{nubesPx:e.nubes}),mesozoico:(n,e,t,i)=>tm(n,{q:e,pausa:t,ligeros:i.ligeros}),botanica:(n,e,t)=>pm(n,{q:e,pausa:t})};async function my({lienzo:n,mundos:e,nivel:t=2,calma:i=!1,rutas:a,al:r}){let o=dy[t],s=wp(n,{nivel:t,calma:i}),l={},c=s.Q,u=new W,f={},h=!1,d=null,p=0,v=!1,g=0,m=0,b=0,S=0,y=(R=2.5)=>p=Xi(p,s.t+R),M=gm(1,R=>{s.calidad(R.pr),s.turnos=R.ligero||!t});for(let[R,D]of e.entries()){let F=s.agrega(D.el,D.tinte);Object.assign(F,{id:D.id,mano:D.giro||0,meta:null,incM:0,ve:0,veM:0,fase:R*1.9,vaiven:1,quieta:0,espera:0}),l[D.id]=F,w(F)}function w(R){let D=null,F=!1,G=R.el;G.addEventListener("pointerdown",U=>{U.button||D||(F=!1,D={id:U.pointerId,x:U.clientX,y:U.clientY,x0:U.clientX,y0:U.clientY,t:U.timeStamp,v:0,anda:!1})}),G.addEventListener("pointermove",U=>{if(!D||U.pointerId!==D.id)return;let V=U.clientX-D.x,X=U.clientY-D.y,J=Xi(4,U.timeStamp-D.t)/1e3;if(!D.anda){if(uy(U.clientX-D.x0,U.clientY-D.y0)<7)return;D.anda=!0,G.setPointerCapture(D.id),G.classList.add("girando"),R.meta=null,R.vel=0}let j=1.15/R.r;R.mano-=V*j,(U.pointerType==="mouse"||d)&&(R.incM=Xi(-.06,Vs(.42,R.incM+X*j*.5))),R.inc=R.incM,D.v+=(-V*j/J-D.v)*.4,D.x=U.clientX,D.y=U.clientY,D.t=U.timeStamp,R.vaiven=0,R.espera=14,y()});let k=U=>{!D||U.pointerId!==D.id||(D.anda&&(F=U.type==="pointerup",R.vel=i||U.timeStamp-D.t>90?0:Xi(-3.6,Vs(3.6,D.v*.8)),G.classList.remove("girando"),y(4)),D=null)};G.addEventListener("pointerup",k),G.addEventListener("pointercancel",k),G.addEventListener("click",U=>{F&&(U.stopImmediatePropagation(),U.preventDefault(),F=!1)},!0),G.addEventListener("keydown",U=>{let V={ArrowLeft:-1,ArrowRight:1}[U.key];V&&(U.preventDefault(),R.meta=null,R.vaiven=0,R.espera=14,i?R.mano+=V*.3:R.vel+=V*1.3,y(4))})}function _(){let R=n.getBoundingClientRect();for(let D of c){let F=D.el.getBoundingClientRect(),G=(F.left+F.right)/2-R.left,k=(F.top+F.bottom)/2-R.top,U=F.width/2;To(G-D.x)+To(k-D.y)+To(U-D.r)>.05&&y(.3),D.x=G,D.y=k,D.r=Xi(2,U)}}function x(R){for(let D of c){if(D.vel*=ks(-R*1.7),To(D.vel)<.004&&(D.vel=0),D.mano+=D.vel*R,D.meta!==null){let G=xm(D.meta()-D.mano);D.mano+=i?G:G*(1-ks(-R*2.6)),D.quieta=1}else D.quieta=Xi(0,D.quieta-R*.6);!i&&D.id==="meridiano"&&(D.mano+=R*-.045*(1-D.quieta)),D.espera=Xi(0,D.espera-R);let F=i||D.meta!==null||D.espera?null:D.m?.paso?.()??null;if(F!==null){let G=xm(F+.72-D.mano)*(1-ks(-R*.6));D.mano+=Xi(-.24*R,Vs(.24*R,G))}D.vaiven=D.meta===null?Vs(1,D.vaiven+R*.12):Xi(0,D.vaiven-R),D.inc+=(D.incM-D.inc)*(1-ks(-R*3)),D.giro=D.mano+(i||D.id==="meridiano"?0:hy(s.t*.21+D.fase)*.17*D.vaiven)}b+=(S-b)*(1-ks(-R*7)),s.L.u.velo.value=b}function T(R){m=requestAnimationFrame(T);let D=(R-g)/1e3,F=s.t<p;if(D<(F?.007:.022))return;g=R,_();let G=Vs(.05,Xi(.001,D));x(G),s.cuadro(G),r.cambia?.(),F&&h&&M.cuadro(D)}let L=R=>{R!==v&&(v=R,cancelAnimationFrame(m),R&&(g=performance.now(),m=requestAnimationFrame(T)))};new ResizeObserver(()=>{s.mide(),y()}).observe(n),s.mide(),_();let C=()=>new Promise(R=>setTimeout(R));n.addEventListener("webglcontextlost",R=>{R.preventDefault(),L(!1),r.falla?.()});async function A(){for(let R of c){R.haciendo=!0;try{let D=await py[R.id](s.R,o,C,a);await C(),s.toma(Object.assign(R,{m:D})),R.m=null,D.S.environment=s.entornos[0],await s.R.compileAsync(D.S,s.C),R.m=D,R.listo=!0,R.veM=1,y(1.5),r.listo(R.id)}catch(D){console.warn("No se pudo armar la esfera "+R.id,D),R.m=null}finally{R.haciendo=!1}await new Promise(D=>setTimeout(D,60))}try{await l.mesozoico?.m?.animales()}catch(R){console.warn("El bosque se queda sin dinosaurios por ahora",R.message)}h=!0,t||(s.turnos=!0),r.completo?.()}function I(R,D,F,G,k){let U=0,V=1e9;for(let X of[0,.22,-.22,.45,-.45,.7,-.7,.95,-.95,1.2,-1.2]){let J=(R.m.tapa(D,F,G+X)?3:0)+To(X)*.7+To(X-k)*.5;J<V&&(V=J,U=X)}return U}return{G:s,Q:l,anda:L,construye:A,foco(R){d=R;for(let D of c)D.incM=D.id===R?.055:0,D.id!==R&&(D.meta=null);y(2)},lampara(R,D){s.lampara(R?1:0,D),y(4)},agita(R,D=1){l[R]?.m?.agita(D),y(9)},mira(R,D){let F=l[R];if(!F?.m)return;if(y(4),F.vel=0,Array.isArray(D)){let U=D[1]*fy;F.meta=()=>U;return}let G=0,k=0;F.meta=()=>{let U=F.m.ancla(D,u);if(!U)return F.mano;let V=cy(U.x,U.z);return s.t>=k&&(k=s.t+1.2,G=I(F,D,U,V,G)),V+G},F.m.mira?.(6),F.m.llama?.(D)},suelta(R){let D=l[R];D&&(D.meta=null)},punto(R,D){let F=l[R];if(!F?.m)return null;if(Array.isArray(D)){let V=F.m.lugar(...D,u),X=s.proyecta(F,V),J=F.m.frente(...D,s.C);return{x:X.x,y:X.y,fuera:J<.22}}let G=F.m.ancla(D,u);if(!G)return null;let k=f[D]||={t:-1,si:!1};s.t>k.t&&(k.t=s.t+.35,k.si=F.m.tapa(D,G,F.giro));let U=s.proyecta(F,G);return{x:U.x,y:U.y,fuera:k.si}},toca(R,D,F){let G=l[R];return G?.m?(y(3),_(),G.m.toca(s.rayo(G,D,F),24/G.r*G.m.R*.6)):null},entra(R,D){s.L.u.veloC.value.set(D),y(3),setTimeout(()=>S=1,i?0:420)},vuelve(){S=b=0,y()}}}globalThis.VITRINA=my;})();
