(()=>{var ud=0,ku=1,hd=2;var io=1,fd=2,Yr=3,Hn=0,pn=1,Lt=2,$s=0,Zr=1,Hu=2,Vu=3,Gu=4,zl=5;var js=100,dd=101,pd=102,md=103,gd=104,xd=200,kl=201,_d=202,vd=203,Wu=204,so=205,yd=206,Md=207,Sd=208,bd=209,Td=210,wd=211,Ed=212,Ad=213,Rd=214,ol=0,ll=1,cl=2,Er=3,ul=4,hl=5,fl=6,dl=7,Xu=0,Cd=1,Id=2,hi=0,qu=1,Yu=2,Zu=3,Ku=4,Ju=5,$u=6,ju=7,Eu="attached",Pd="detached",Qu=300,ls=301,Ss=302,Qs=303,ro=304,ci=1e3,ai=1001,Ar=1002,Ut=1003,Kr=1004;var ao=1005;var Vt=1006,Hl=1007;var Qn=1008;var Vn=1009,eh=1010,th=1011,Jr=1012,Vl=1013,ei=1014,Un=1015,ti=1016,Gl=1017,Wl=1018,er=1020,nh=35902,ih=35899,sh=1021,rh=1022,Gn=1023,Oi=1026,Hi=1027,Xl=1028,ql=1029,bs=1030,Yl=1031;var Zl=1033,oo=33776,lo=33777,co=33778,uo=33779,Kl=35840,Jl=35841,$l=35842,jl=35843,Ql=36196,ec=37492,tc=37496,nc=37488,ic=37489,ho=37490,sc=37491,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,uc=37813,hc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,xc=37820,_c=37821,vc=36492,yc=36494,Mc=36495,Sc=36283,bc=36284,fo=36285,Tc=36286,wc=2200,Ld=2201,Nd=2202,ks=2300,Hs=2301,rl=2302,Au=2303,Os=2400,Bs=2401,Sa=2402,Ec=2500,ah=2501,oh=0,po=1,$r=2,Dd=3200;var Ac=0,Ud=1,cs="",Ht="srgb",Ln="srgb-linear",ba="linear",Pt="srgb";var al=7680;var Fd=519,Od=512,Bd=513,zd=514,mo=515,kd=516,Hd=517,lh=518,ch=519,uh=35044,Vi=35048;var hh="300 es",oi=2e3,Rr=2001;function ym(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Mm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mm.Float16Array=Float16Array);function Vd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gd(){let s=Cr("canvas");return s.style.display="block",s}var gf={},Ir=null;function Ta(...s){let e="THREE."+s.shift();Ir?Ir("log",e,...s):console.log(e,...s)}function Wd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ke(...s){s=Wd(s);let e="THREE."+s.shift();if(Ir)Ir("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function nt(...s){s=Wd(s);let e="THREE."+s.shift();if(Ir)Ir("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function li(...s){let e=s.join(" ");e in gf||(gf[e]=!0,Ke(...s))}function Xd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qd={[ol]:ol,[cl]:fl,[ul]:ul,[Er]:hl,[ll]:ll,[fl]:cl,[dl]:dl,[hl]:Er},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=1234567,_a=Math.PI/180,Vs=180/Math.PI;function Ri(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function _t(s,e,t){return Math.max(e,Math.min(t,s))}function fh(s,e){return(s%e+e)%e}function Sm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function bm(s,e,t){return s!==e?(t-s)/(e-s):0}function va(s,e,t){return(1-t)*s+t*e}function Tm(s,e,t,n){return va(s,e,1-Math.exp(-t*n))}function wm(s,e=1){return e-Math.abs(fh(s,e*2)-e)}function Em(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Am(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Rm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Cm(s,e){return s+Math.random()*(e-s)}function Im(s){return s*(.5-Math.random())}function Pm(s){s!==void 0&&(xf=s);let e=xf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lm(s){return s*_a}function Nm(s){return s*Vs}function Dm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Um(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function go(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Fm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),u=r((e+n)/2),h=a((e+n)/2),c=r((e-n)/2),f=a((e-n)/2),g=r((n-e)/2),v=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*c,l*f,o*u);break;case"YZY":s.set(l*f,o*h,l*c,o*u);break;case"ZXZ":s.set(l*c,l*f,o*h,o*u);break;case"XZX":s.set(o*h,l*v,l*g,o*u);break;case"YXY":s.set(l*g,o*h,l*v,o*u);break;case"ZYZ":s.set(l*v,l*g,o*h,o*u);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Rc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ph(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Cc={DEG2RAD:_a,RAD2DEG:Vs,generateUUID:Ri,clamp:_t,euclideanModulo:fh,mapLinear:Sm,inverseLerp:bm,lerp:va,damp:Tm,pingpong:wm,smoothstep:Em,smootherstep:Am,randInt:Rm,randFloat:Cm,randFloatSpread:Im,seededRandom:Pm,degToRad:Lm,radToDeg:Nm,isPowerOfTwo:Dm,ceilPowerOfTwo:Um,floorPowerOfTwo:go,setQuaternionFromProperEuler:Fm,normalize:ph,denormalize:dh},Se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],u=n[i+1],h=n[i+2],c=n[i+3],f=r[a+0],g=r[a+1],v=r[a+2],T=r[a+3];if(c!==T||l!==f||u!==g||h!==v){let x=l*f+u*g+h*v+c*T;x<0&&(f=-f,g=-g,v=-v,T=-T,x=-x);let d=1-o;if(x<.9995){let S=Math.acos(x),_=Math.sin(S);d=Math.sin(d*S)/_,o=Math.sin(o*S)/_,l=l*d+f*o,u=u*d+g*o,h=h*d+v*o,c=c*d+T*o}else{l=l*d+f*o,u=u*d+g*o,h=h*d+v*o,c=c*d+T*o;let S=1/Math.sqrt(l*l+u*u+h*h+c*c);l*=S,u*=S,h*=S,c*=S}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],u=n[i+2],h=n[i+3],c=r[a],f=r[a+1],g=r[a+2],v=r[a+3];return e[t]=o*v+h*c+l*g-u*f,e[t+1]=l*v+h*f+u*c-o*g,e[t+2]=u*v+h*g+o*f-l*c,e[t+3]=h*v-o*c-l*f-u*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(i/2),c=o(r/2),f=l(n/2),g=l(i/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*c+u*g*v,this._y=u*g*c-f*h*v,this._z=u*h*v+f*g*c,this._w=u*h*c-f*g*v;break;case"YXZ":this._x=f*h*c+u*g*v,this._y=u*g*c-f*h*v,this._z=u*h*v-f*g*c,this._w=u*h*c+f*g*v;break;case"ZXY":this._x=f*h*c-u*g*v,this._y=u*g*c+f*h*v,this._z=u*h*v+f*g*c,this._w=u*h*c-f*g*v;break;case"ZYX":this._x=f*h*c-u*g*v,this._y=u*g*c+f*h*v,this._z=u*h*v-f*g*c,this._w=u*h*c+f*g*v;break;case"YZX":this._x=f*h*c+u*g*v,this._y=u*g*c+f*h*v,this._z=u*h*v-f*g*c,this._w=u*h*c-f*g*v;break;case"XZY":this._x=f*h*c-u*g*v,this._y=u*g*c-f*h*v,this._z=u*h*v+f*g*c,this._w=u*h*c+f*g*v;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],c=t[10],f=n+o+c;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-u)*g,this._z=(a-i)*g}else if(n>o&&n>c){let g=2*Math.sqrt(1+n-o-c);this._w=(h-l)/g,this._x=.25*g,this._y=(i+a)/g,this._z=(r+u)/g}else if(o>c){let g=2*Math.sqrt(1+o-n-c);this._w=(r-u)/g,this._x=(i+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+c-n-o);this._w=(a-i)/g,this._x=(r+u)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+i*u-r*l,this._y=i*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-i*o,this._w=a*h-n*o-i*l-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let u=Math.acos(o),h=Math.sin(u);l=Math.sin(l*u)/h,t=Math.sin(t*u)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*i-o*n),h=2*(o*t-r*i),c=2*(r*n-a*t);return this.x=t+l*u+a*c-o*h,this.y=n+l*h+o*u-r*c,this.z=i+l*c+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new K,_f=new ft,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,u)}set(e,t,n,i,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],c=n[7],f=n[2],g=n[5],v=n[8],T=i[0],x=i[3],d=i[6],S=i[1],_=i[4],b=i[7],w=i[2],M=i[5],m=i[8];return r[0]=a*T+o*S+l*w,r[3]=a*x+o*_+l*M,r[6]=a*d+o*b+l*m,r[1]=u*T+h*S+c*w,r[4]=u*x+h*_+c*M,r[7]=u*d+h*b+c*m,r[2]=f*T+g*S+v*w,r[5]=f*x+g*_+v*M,r[8]=f*d+g*b+v*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+i*r*u-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],c=h*a-o*u,f=o*l-h*r,g=u*r-a*l,v=t*c+n*f+i*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/v;return e[0]=c*T,e[1]=(i*u-h*n)*T,e[2]=(o*n-i*a)*T,e[3]=f*T,e[4]=(h*t-i*l)*T,e[5]=(i*r-o*t)*T,e[6]=g*T,e[7]=(n*l-u*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-i*u,i*l,-i*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jc=new lt,vf=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yf=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){let s={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pt&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(i.r=wr(i.r),i.g=wr(i.g),i.b=wr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===cs?ba:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ln]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:vf,fromXYZ:yf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:vf,fromXYZ:yf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),s}var Mt=Om();function ts(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ur,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=Cr("canvas")),ur.width=e.width,ur.height=e.height;let i=ur.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bm=0,Pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Qc(i[a].image)):r.push(Qc(i[a]))}else r=Qc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var zm=0,eu=new K,nn=class s extends Ti{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ai,i=ai,r=Vt,a=Qn,o=Gn,l=Vn,u=s.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ri(),this.name="",this.source=new Pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Qu;nn.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,u=l[0],h=l[4],c=l[8],f=l[1],g=l[5],v=l[9],T=l[2],x=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(c-T)<.01&&Math.abs(v-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(c+T)<.1&&Math.abs(v+x)<.1&&Math.abs(u+g+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(u+1)/2,b=(g+1)/2,w=(d+1)/2,M=(h+f)/4,m=(c+T)/4,p=(v+x)/4;return _>b&&_>w?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=M/n,r=m/n):b>w?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=M/i,r=p/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=m/r,i=p/r),this.set(n,i,r,t),this}let S=Math.sqrt((x-v)*(x-v)+(c-T)*(c-T)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(x-v)/S,this.y=(c-T)/S,this.z=(f-h)/S,this.w=Math.acos((u+g+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Pr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gs=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Je=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,u,h,c,f,g,v,T,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,u,h,c,f,g,v,T,x)}set(e,t,n,i,r,a,o,l,u,h,c,f,g,v,T,x){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=u,d[6]=h,d[10]=c,d[14]=f,d[3]=g,d[7]=v,d[11]=T,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),h=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let f=a*h,g=a*c,v=o*h,T=o*c;t[0]=l*h,t[4]=-l*c,t[8]=u,t[1]=g+v*u,t[5]=f-T*u,t[9]=-o*l,t[2]=T-f*u,t[6]=v+g*u,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,g=l*c,v=u*h,T=u*c;t[0]=f+T*o,t[4]=v*o-g,t[8]=a*u,t[1]=a*c,t[5]=a*h,t[9]=-o,t[2]=g*o-v,t[6]=T+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,g=l*c,v=u*h,T=u*c;t[0]=f-T*o,t[4]=-a*c,t[8]=v+g*o,t[1]=g+v*o,t[5]=a*h,t[9]=T-f*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,g=a*c,v=o*h,T=o*c;t[0]=l*h,t[4]=v*u-g,t[8]=f*u+T,t[1]=l*c,t[5]=T*u+f,t[9]=g*u-v,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,g=a*u,v=o*l,T=o*u;t[0]=l*h,t[4]=T-f*c,t[8]=v*c+g,t[1]=c,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=g*c+v,t[10]=f-T*c}else if(e.order==="XZY"){let f=a*l,g=a*u,v=o*l,T=o*u;t[0]=l*h,t[4]=-c,t[8]=u*h,t[1]=f*c+T,t[5]=a*h,t[9]=g*c-v,t[2]=v*c-g,t[6]=o*h,t[10]=T*c+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(km,e,Hm)}lookAt(e,t,n){let i=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),gs.crossVectors(n,Zn),gs.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),gs.crossVectors(n,Zn)),gs.normalize(),Ao.crossVectors(Zn,gs),i[0]=gs.x,i[4]=Ao.x,i[8]=Zn.x,i[1]=gs.y,i[5]=Ao.y,i[9]=Zn.y,i[2]=gs.z,i[6]=Ao.z,i[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],c=n[5],f=n[9],g=n[13],v=n[2],T=n[6],x=n[10],d=n[14],S=n[3],_=n[7],b=n[11],w=n[15],M=i[0],m=i[4],p=i[8],N=i[12],C=i[1],E=i[5],F=i[9],L=i[13],V=i[2],U=i[6],R=i[10],P=i[14],O=i[3],H=i[7],W=i[11],X=i[15];return r[0]=a*M+o*C+l*V+u*O,r[4]=a*m+o*E+l*U+u*H,r[8]=a*p+o*F+l*R+u*W,r[12]=a*N+o*L+l*P+u*X,r[1]=h*M+c*C+f*V+g*O,r[5]=h*m+c*E+f*U+g*H,r[9]=h*p+c*F+f*R+g*W,r[13]=h*N+c*L+f*P+g*X,r[2]=v*M+T*C+x*V+d*O,r[6]=v*m+T*E+x*U+d*H,r[10]=v*p+T*F+x*R+d*W,r[14]=v*N+T*L+x*P+d*X,r[3]=S*M+_*C+b*V+w*O,r[7]=S*m+_*E+b*U+w*H,r[11]=S*p+_*F+b*R+w*W,r[15]=S*N+_*L+b*P+w*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],c=e[6],f=e[10],g=e[14],v=e[3],T=e[7],x=e[11],d=e[15],S=l*g-u*f,_=o*g-u*c,b=o*f-l*c,w=a*g-u*h,M=a*f-l*h,m=a*c-o*h;return t*(T*S-x*_+d*b)-n*(v*S-x*w+d*M)+i*(v*_-T*w+d*m)-r*(v*b-T*M+x*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],u=e[6],h=e[10];return t*(a*h-o*u)-n*(r*h-o*l)+i*(r*u-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],c=e[9],f=e[10],g=e[11],v=e[12],T=e[13],x=e[14],d=e[15],S=t*o-n*a,_=t*l-i*a,b=t*u-r*a,w=n*l-i*o,M=n*u-r*o,m=i*u-r*l,p=h*T-c*v,N=h*x-f*v,C=h*d-g*v,E=c*x-f*T,F=c*d-g*T,L=f*d-g*x,V=S*L-_*F+b*E+w*C-M*N+m*p;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/V;return e[0]=(o*L-l*F+u*E)*U,e[1]=(i*F-n*L-r*E)*U,e[2]=(T*m-x*M+d*w)*U,e[3]=(f*M-c*m-g*w)*U,e[4]=(l*C-a*L-u*N)*U,e[5]=(t*L-i*C+r*N)*U,e[6]=(x*b-v*m-d*_)*U,e[7]=(h*m-f*b+g*_)*U,e[8]=(a*F-o*C+u*p)*U,e[9]=(n*C-t*F-r*p)*U,e[10]=(v*M-T*b+d*S)*U,e[11]=(c*b-h*M-g*S)*U,e[12]=(o*N-a*E-l*p)*U,e[13]=(t*E-n*N+i*p)*U,e[14]=(T*_-v*w-x*S)*U,e[15]=(h*w-c*_+f*S)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-i*l,u*l+i*o,0,u*o+i*l,h*o+n,h*l-i*a,0,u*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,c=o+o,f=r*u,g=r*h,v=r*c,T=a*h,x=a*c,d=o*c,S=l*u,_=l*h,b=l*c,w=n.x,M=n.y,m=n.z;return i[0]=(1-(T+d))*w,i[1]=(g+b)*w,i[2]=(v-_)*w,i[3]=0,i[4]=(g-b)*M,i[5]=(1-(f+d))*M,i[6]=(x+S)*M,i[7]=0,i[8]=(v+_)*m,i[9]=(x-S)*m,i[10]=(1-(f+T))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(i[0],i[1],i[2]).length(),o=hr.set(i[4],i[5],i[6]).length(),l=hr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),_i.copy(this);let u=1/a,h=1/o,c=1/l;return _i.elements[0]*=u,_i.elements[1]*=u,_i.elements[2]*=u,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=c,_i.elements[9]*=c,_i.elements[10]*=c,t.setFromRotationMatrix(_i),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=oi,l=!1){let u=this.elements,h=2*r/(t-e),c=2*r/(n-i),f=(t+e)/(t-e),g=(n+i)/(n-i),v,T;if(l)v=r/(a-r),T=a*r/(a-r);else if(o===oi)v=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===Rr)v=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=c,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=oi,l=!1){let u=this.elements,h=2/(t-e),c=2/(n-i),f=-(t+e)/(t-e),g=-(n+i)/(n-i),v,T;if(l)v=1/(a-r),T=a/(a-r);else if(o===oi)v=-2/(a-r),T=-(a+r)/(a-r);else if(o===Rr)v=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=c,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=v,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new K,_i=new Je,km=new K(0,0,0),Hm=new K(1,1,1),gs=new K,Ao=new K,Zn=new K,Mf=new Je,Sf=new ft,wn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],u=i[5],h=i[9],c=i[2],f=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vm=0,bf=new K,fr=new ft,Ki=new Je,Ro=new K,la=new K,Gm=new K,Wm=new ft,Tf=new K(1,0,0),wf=new K(0,1,0),Ef=new K(0,0,1),Af={type:"added"},Xm={type:"removed"},dr={type:"childadded",child:null},tu={type:"childremoved",child:null},nu=!0,iu=!0,It=class s extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new K,t=new wn,n=new ft,i=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new lt}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=nu,this.matrixWorldAutoUpdate=iu,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(Tf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Ef,e)}translateOnAxis(e,t){return bf.copy(e).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ro.copy(e):Ro.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(la,Ro,this.up):Ki.lookAt(Ro,la,this.up),this.quaternion.setFromRotationMatrix(Ki),i&&(Ki.extractRotation(i.matrixWorld),fr.setFromRotationMatrix(Ki),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),dr.child=e,this.dispatchEvent(dr),dr.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xm),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,Wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let c=l[u];r(e.shapes,c)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),c=a(e.shapes),f=a(e.skeletons),g=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu=e}};It.DEFAULT_UP=new K(0,1,0);var qt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let T of e.hand.values()){let x=t.getJointPose(T,n),d=this._getHandJoint(u,T);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let h=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],f=h.position.distanceTo(c.position),g=.02,v=.005;u.inputState.pinching&&f>g+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=g-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function su(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Mt.workingColorSpace){if(e=fh(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=su(a,r,e+1/3),this.g=su(a,r,e),this.b=su(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,i),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Yd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Mt.workingToColorSpace(Tn.copy(this),e),Math.round(_t(Tn.r*255,0,255))*65536+Math.round(_t(Tn.g*255,0,255))*256+Math.round(_t(Tn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,i=Tn.g,r=Tn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let c=a-o;switch(u=h<=.5?c/(a+o):c/(2-a-o),a){case n:l=(i-r)/c+(i<r?6:0);break;case i:l=(r-n)/c+2;break;case r:l=(n-i)/c+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Ht){Mt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,i=Tn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Ls),vi.s===0&&(vi.h=Ls.h),Ls.s===0&&(Ls.h=vi.h);let n=va(vi.h,Ls.h,t),i=va(vi.s,Ls.s,t),r=va(vi.l,Ls.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new qe;qe.NAMES=Yd;var Ws=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new K,Ji=new K,ru=new K,$i=new K,pr=new K,mr=new K,Rf=new K,au=new K,ou=new K,lu=new K,cu=new Et,uu=new Et,hu=new Et,Ea=class s{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),yi.subVectors(e,t),i.cross(yi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){yi.subVectors(i,t),Ji.subVectors(n,t),ru.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(Ji),l=yi.dot(ru),u=Ji.dot(Ji),h=Ji.dot(ru),c=a*u-o*o;if(c===0)return r.set(0,0,0),null;let f=1/c,g=(u*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-g-v,v,g)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return cu.setScalar(0),uu.setScalar(0),hu.setScalar(0),cu.fromBufferAttribute(e,t),uu.fromBufferAttribute(e,n),hu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(cu,r.x),a.addScaledVector(uu,r.y),a.addScaledVector(hu,r.z),a}static isFrontFacing(e,t,n,i){return yi.subVectors(n,t),Ji.subVectors(e,t),yi.cross(Ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),yi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;pr.subVectors(i,n),mr.subVectors(r,n),au.subVectors(e,n);let l=pr.dot(au),u=mr.dot(au);if(l<=0&&u<=0)return t.copy(n);ou.subVectors(e,i);let h=pr.dot(ou),c=mr.dot(ou);if(h>=0&&c<=h)return t.copy(i);let f=l*c-h*u;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(pr,a);lu.subVectors(e,r);let g=pr.dot(lu),v=mr.dot(lu);if(v>=0&&g<=v)return t.copy(r);let T=g*u-l*v;if(T<=0&&u>=0&&v<=0)return o=u/(u-v),t.copy(n).addScaledVector(mr,o);let x=h*v-g*c;if(x<=0&&c-h>=0&&g-v>=0)return Rf.subVectors(r,i),o=(c-h)/(c-h+(g-v)),t.copy(i).addScaledVector(Rf,o);let d=1/(x+T+f);return a=T*d,o=f*d,t.copy(n).addScaledVector(pr,a).addScaledVector(mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ca),Io.subVectors(this.max,ca),gr.subVectors(e.a,ca),xr.subVectors(e.b,ca),_r.subVectors(e.c,ca),!fu(Ym,gr,xr,_r,Io)))return!1;xs.subVectors(xr,gr),_s.subVectors(_r,xr),Ns.subVectors(gr,_r);let t=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Ns.z,Ns.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Ns.z,0,-Ns.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Ns.y,Ns.x,0];return fu(t,gr,xr,_r,Io)?(Po.crossVectors(xs,_s),t=[Po.x,Po.y,Po.z],fu(t,gr,xr,_r,Io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new K,new K,new K,new K,new K,new K,new K,new K],Mi=new K,Co=new Jn,gr=new K,xr=new K,_r=new K,xs=new K,_s=new K,Ns=new K,ca=new K,Io=new K,Po=new K,Ds=new K,Ym=[1,0,0,0,1,0,0,0,1];function fu(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ds.fromArray(s,r);let o=i.x*Math.abs(Ds.x)+i.y*Math.abs(Ds.y)+i.z*Math.abs(Ds.z),l=e.dot(Ds),u=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var ln=new K,Lo=new Se,Zm=0,Tt=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ph(e,this.array)}};var Nr=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Km=new Jn,ua=new K,du=new K,Bn=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Km.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ua,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(du)),this.expandByPoint(ua.copy(e.center).sub(du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jm=0,ri=new Je,pu=new It,vr=new K,Kn=new Jn,ha=new Jn,Di=new K,No=new K,Do=new K,wt=class s extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ym(e)?Dr:Nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(No.addVectors(this.boundingBox.min,Kn.min),Do.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Do)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ha.setFromBufferAttribute(o),this.morphTargetsRelative?(No.addVectors(Kn.min,ha.min),Do.addVectors(Kn.max,ha.max),Kn.expandByPoint(No),Kn.expandByPoint(Do)):(Kn.expandByPoint(ha.min),Kn.expandByPoint(ha.max))}Kn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Di.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Di));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Di.fromBufferAttribute(o,u),l&&(vr.fromBufferAttribute(e,u),Di.add(vr)),i=Math.max(i,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],u=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new K,l[N]=new K;let h=new K,c=new K,f=new K,g=new Se,v=new Se,T=new Se,x=new K,d=new K;function S(N,C,E){u[N]=u[C]=u[E]=1,h.fromBufferAttribute(n,N),c.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),g.fromBufferAttribute(r,N),v.fromBufferAttribute(r,C),T.fromBufferAttribute(r,E),c.sub(h),f.sub(h),v.sub(g),T.sub(g);let F=1/(v.x*T.y-T.x*v.y);isFinite(F)&&(x.copy(c).multiplyScalar(T.y).addScaledVector(f,-v.y).multiplyScalar(F),d.copy(f).multiplyScalar(v.x).addScaledVector(c,-T.x).multiplyScalar(F),o[N].add(x),o[C].add(x),o[E].add(x),l[N].add(d),l[C].add(d),l[E].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let N=0,C=_.length;N<C;++N){let E=_[N],F=E.start,L=E.count;for(let V=F,U=Math.min(e.count,F+L);V<U;V+=3)S(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let b=new K,w=new K,M=new K,m=new K;function p(N){M.fromBufferAttribute(i,N),m.copy(M);let C=o[N];b.copy(C),b.sub(M.multiplyScalar(M.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),w.crossVectors(m,C);let F=w.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,F)}for(let N=0,C=n.count;N<C;++N)u[N]&&p(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let i=new K,r=new K,a=new K,o=new K,l=new K,u=new K,h=new K,c=new K;if(e)for(let f=0,g=e.count;f<g;f+=3){let v=e.getX(f+0),T=e.getX(f+1),x=e.getX(f+2);i.fromBufferAttribute(t,v),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,x),h.subVectors(a,r),c.subVectors(i,r),h.cross(c),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,x),o.add(h),l.add(h),u.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let f=0,g=t.count;f<g;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),c.subVectors(i,r),h.cross(c),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Di.fromBufferAttribute(e,t),Di.normalize(),e.setXYZ(t,Di.x,Di.y,Di.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,c=o.normalized,f=new u.constructor(l.length*h),g=0,v=0;for(let T=0,x=l.length;T<x;T++){o.isInterleavedBufferAttribute?g=l[T]*o.data.stride+o.offset:g=l[T]*h;for(let d=0;d<h;d++)f[v++]=u[g++]}return new Tt(f,h,c)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,c=u.length;h<c;h++){let f=u[h],g=e(f,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let c=0,f=u.length;c<f;c++){let g=u[c];h.push(g.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let h=i[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],c=r[u];for(let f=0,g=c.length;f<g;f++)h.push(c[f].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let c=a[u];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uh,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ri()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Pn=new K,Fr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Rc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ph(e,this.data.array)}},mu=new K,$m=new K,jm=new lt,Si=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=mu.subVectors(n,t).cross($m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(mu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jm.getNormalMatrix(e),i=this.coplanarPoint(mu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qm=0,zn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Zr,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=so,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Qi=new K,gu=new K,Uo=new K,Fo=new K,Xs=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){gu.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Fo.copy(this.origin).sub(gu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Uo),o=Fo.dot(this.direction),l=-Fo.dot(Uo),u=Fo.lengthSq(),h=Math.abs(1-a*a),c,f,g,v;if(h>0)if(c=a*l-o,f=a*o-l,v=r*h,c>=0)if(f>=-v)if(f<=v){let T=1/h;c*=T,f*=T,g=c*(c+a*f+2*o)+f*(a*c+f+2*l)+u}else f=r,c=Math.max(0,-(a*f+o)),g=-c*c+f*(f+2*l)+u;else f=-r,c=Math.max(0,-(a*f+o)),g=-c*c+f*(f+2*l)+u;else f<=-v?(c=Math.max(0,-(-a*r+o)),f=c>0?-r:Math.min(Math.max(-r,-l),r),g=-c*c+f*(f+2*l)+u):f<=v?(c=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+u):(c=Math.max(0,-(a*r+o)),f=c>0?r:Math.min(Math.max(-r,-l),r),g=-c*c+f*(f+2*l)+u);else f=a>0?-r:r,c=Math.max(0,-(a*f+o)),g=-c*c+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),i&&i.copy(gu).addScaledVector(Uo,f),g}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,i=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,i=(e.min.x-f.x)*u),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),c>=0?(o=(e.min.z-f.z)*c,l=(e.max.z-f.z)*c):(o=(e.max.z-f.z)*c,l=(e.min.z-f.z)*c),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,h=o.z,c=e.x-a.x,f=e.y-a.y,g=e.z-a.z,v=t.x-a.x,T=t.y-a.y,x=t.z-a.z,d=n.x-a.x,S=n.y-a.y,_=n.z-a.z,b=Math.abs(l),w=Math.abs(u),M=Math.abs(h),m,p,N,C,E,F,L,V,U,R,P,O;if(b>=w&&b>=M?(N=l,F=c,U=v,O=d,l>=0?(m=u,p=h,C=f,E=g,L=T,V=x,R=S,P=_):(m=h,p=u,C=g,E=f,L=x,V=T,R=_,P=S)):w>=M?(N=u,F=f,U=T,O=S,u>=0?(m=h,p=l,C=g,E=c,L=x,V=v,R=_,P=d):(m=l,p=h,C=c,E=g,L=v,V=x,R=d,P=_)):(N=h,F=g,U=x,O=_,h>=0?(m=l,p=u,C=c,E=f,L=v,V=T,R=d,P=S):(m=u,p=l,C=f,E=c,L=T,V=v,R=S,P=d)),N===0)return null;let H=m/N,W=p/N,X=1/N,ie=C-H*F,de=E-W*F,J=L-H*U,te=V-W*U,be=R-H*O,Pe=P-W*O,ve=be*te-Pe*J,Oe=ie*Pe-de*be,it=J*de-te*ie;if(i){if(ve<0||Oe<0||it<0)return null}else if((ve<0||Oe<0||it<0)&&(ve>0||Oe>0||it>0))return null;let ne=ve+Oe+it;if(ne===0)return null;let xe=X*(ve*F+Oe*U+it*O);return(ne>0?xe<0:xe>0)?null:this.at(xe/ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},If=new Je,Us=new Xs,Oo=new Bn,Pf=new K,Bo=new K,zo=new K,ko=new K,Lf=new K,Nf=new K,Df=new K,Ho=new Se,Vo=new Se,Go=new Se,xu=new Et,Wo=new Et,Uf=new K,Xo=new K,vt=class extends It{constructor(e=new wt,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Wo.setScalar(0);for(let u=0,h=a.length;u<h;u++){let c=l[u];c!==0&&(xu.fromBufferAttribute(a[u],t),o?Wo.addScaledVector(xu,c):Wo.addScaledVector(xu.sub(n),c))}n.add(Wo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(Oo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Oo,Pf)===null||Us.origin.distanceToSquared(Pf)>(e.far-e.near)**2))&&(If.copy(r).invert(),Us.copy(e.ray).applyMatrix4(If),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,c=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,T=f.length;v<T;v++){let x=f[v],d=a[x.materialIndex],S=Math.max(x.start,g.start),_=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let b=S,w=_;b<w;b+=3){let M=o.getX(b),m=o.getX(b+1),p=o.getX(b+2);i=qo(this,d,e,n,u,h,c,M,m,p),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let v=Math.max(0,g.start),T=Math.min(o.count,g.start+g.count);for(let x=v,d=T;x<d;x+=3){let S=o.getX(x),_=o.getX(x+1),b=o.getX(x+2);i=qo(this,a,e,n,u,h,c,S,_,b),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,T=f.length;v<T;v++){let x=f[v],d=a[x.materialIndex],S=Math.max(x.start,g.start),_=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let b=S,w=_;b<w;b+=3){let M=b,m=b+1,p=b+2;i=qo(this,d,e,n,u,h,c,M,m,p),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let v=Math.max(0,g.start),T=Math.min(l.count,g.start+g.count);for(let x=v,d=T;x<d;x+=3){let S=x,_=x+1,b=x+2;i=qo(this,a,e,n,u,h,c,S,_,b),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};function eg(s,e,t,n,i,r,a,o){let l;if(e.side===pn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Hn,o),l===null)return null;Xo.copy(o),Xo.applyMatrix4(s.matrixWorld);let u=t.ray.origin.distanceTo(Xo);return u<t.near||u>t.far?null:{distance:u,point:Xo.clone(),object:s}}function qo(s,e,t,n,i,r,a,o,l,u){s.getVertexAttribute("position",o,Bo),s.getVertexAttribute("position",l,zo),s.getVertexAttribute("position",u,ko);let h=eg(s,e,t,n,Bo,zo,ko,Uf);if(h){let c=new K;Ea.getBarycoord(Uf,Bo,zo,ko,c),i&&(s.getVertexAttribute("uv",o,Ho),s.getVertexAttribute("uv",l,Vo),s.getVertexAttribute("uv",u,Go),h.uv=new Se().addScaledVector(Ho,c.x).addScaledVector(Vo,c.y).addScaledVector(Go,c.z)),r&&(s.getVertexAttribute("uv1",o,Ho),s.getVertexAttribute("uv1",l,Vo),s.getVertexAttribute("uv1",u,Go),h.uv1=new Se().addScaledVector(Ho,c.x).addScaledVector(Vo,c.y).addScaledVector(Go,c.z)),a&&(s.getVertexAttribute("normal",o,Lf),s.getVertexAttribute("normal",l,Nf),s.getVertexAttribute("normal",u,Df),h.normal=new K().addScaledVector(Lf,c.x).addScaledVector(Nf,c.y).addScaledVector(Df,c.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c:u,normal:new K,materialIndex:0};Ea.getNormal(Bo,zo,ko,f.normal),h.face=f,h.barycoord=c}return h}var fa=new Et,Ff=new Et,Of=new Et,Bf=new Et,da=new Et,Yo=new K,_u=new Bn,zf=new Je,vu=new Xs,Aa=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eu,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yo),this.boundingBox.expandByPoint(Yo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yo),this.boundingSphere.expandByPoint(Yo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_u.copy(this.boundingSphere),_u.applyMatrix4(i),e.ray.intersectsSphere(_u)!==!1&&(zf.copy(i).invert(),vu.copy(e.ray).applyMatrix4(zf),!(this.boundingBox!==null&&vu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(da.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,da),n.x=da.x,n.y=da.y,n.z=da.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ff.fromBufferAttribute(i.attributes.skinIndex,e),Of.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(fa.copy(t),t.set(0,0,0,0)):(fa.set(t.x,t.y,t.z,1),t.set(0,0,0)),fa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Of.getComponent(r);if(a!==0){let o=Ff.getComponent(r);Bf.copy(fa).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Bf,a)}}return t.isVector4&&(t.w=fa.w),t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bi=class extends nn{constructor(e=null,t=1,n=1,i,r,a,o,l,u=Ut,h=Ut,c,f){super(null,a,o,l,u,h,i,r,c,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kf=new Je,tg=new Je,Ra=class s{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:tg;kf.multiplyMatrices(o,t[r]),kf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Bi(t,e,e,Gn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new Or),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},En=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new Je,Hf=new Je,Zo=[],Vf=new Jn,ng=new Je,pa=new vt,ma=new Bn,$n=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ng)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),Vf.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(Vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),ma.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),e.ray.intersectsSphere(ma)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,yr),Hf.multiplyMatrices(n,yr),pa.matrixWorld=Hf,pa.raycast(e,Zo);for(let a=0,o=Zo.length;a<o;a++){let l=Zo[a];l.instanceId=r,l.object=this,t.push(l)}Zo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(i*this.count),i,this.count,Xl,Un));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fs=new Bn,ig=new Se(.5,.5),Ko=new K,ys=class{constructor(e=new Si,t=new Si,n=new Si,i=new Si,r=new Si,a=new Si){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],u=r[3],h=r[4],c=r[5],f=r[6],g=r[7],v=r[8],T=r[9],x=r[10],d=r[11],S=r[12],_=r[13],b=r[14],w=r[15];if(i[0].setComponents(u-a,g-h,d-v,w-S).normalize(),i[1].setComponents(u+a,g+h,d+v,w+S).normalize(),i[2].setComponents(u+o,g+c,d+T,w+_).normalize(),i[3].setComponents(u-o,g-c,d-T,w-_).normalize(),n)i[4].setComponents(l,f,x,b).normalize(),i[5].setComponents(u-l,g-f,d-x,w-b).normalize();else if(i[4].setComponents(u-l,g-f,d-x,w-b).normalize(),t===oi)i[5].setComponents(u+l,g+f,d+x,w+b).normalize();else if(t===Rr)i[5].setComponents(l,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=ig.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ko.x=i.normal.x>0?e.max.x:e.min.x,Ko.y=i.normal.y>0?e.max.y:e.min.y,Ko.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gf=new Je,xl=class s{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ys),n[i].setFromProjectionMatrix(Gf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ys),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Br=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_l=new K,vl=new K,Wf=new Je,ga=new Xs,Jo=new Bn,yu=new K,Xf=new K,qs=class extends It{constructor(e=new wt,t=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)_l.fromBufferAttribute(t,i-1),vl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=_l.distanceTo(vl);e.setAttribute("lineDistance",new pt(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(i),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Wf.copy(i).invert(),ga.copy(e.ray).applyMatrix4(Wf);let o=r/i.getMaxScaleOnAxis(),l=o*o,u=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let g=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let T=g,x=v-1;T<x;T+=u){let d=h.getX(T),S=h.getX(T+1),_=$o(this,e,ga,l,d,S,T);_&&t.push(_)}if(this.isLineLoop){let T=h.getX(v-1),x=h.getX(g),d=$o(this,e,ga,l,T,x,v-1);d&&t.push(d)}}else{let g=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let T=g,x=v-1;T<x;T+=u){let d=$o(this,e,ga,l,T,T+1,T);d&&t.push(d)}if(this.isLineLoop){let T=$o(this,e,ga,l,v-1,g,v-1);T&&t.push(T)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $o(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(_l.fromBufferAttribute(o,i),vl.fromBufferAttribute(o,r),t.distanceSqToSegment(_l,vl,yu,Xf)>n)return;yu.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(yu);if(!(u<e.near||u>e.far))return{distance:u,point:Xf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var qf=new K,Yf=new K,Ca=class extends qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)qf.fromBufferAttribute(t,i),Yf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+qf.distanceTo(Yf);e.setAttribute("lineDistance",new pt(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},zr=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zf=new Je,Ru=new Xs,jo=new Bn,Qo=new K,Pa=class extends It{constructor(e=new wt,t=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(i),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;Zf.copy(i).invert(),Ru.copy(e.ray).applyMatrix4(Zf);let o=r/i.getMaxScaleOnAxis(),l=o*o,u=n.index,c=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=f,T=g;v<T;v++){let x=u.getX(v);Qo.fromBufferAttribute(c,x),Kf(Qo,x,l,i,e,t,this)}}else{let f=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let v=f,T=g;v<T;v++)Qo.fromBufferAttribute(c,v),Kf(Qo,v,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kf(s,e,t,n,i,r,a){let o=Ru.distanceSqToPoint(s);if(o<t){let l=new K;Ru.closestPointToPoint(s,l),l.applyMatrix4(n);let u=i.ray.origin.distanceTo(l);if(u<i.near||u>i.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var La=class extends nn{constructor(e=[],t=ls,n,i,r,a,o,l,u,h){super(e,t,n,i,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wi=class extends nn{constructor(e,t,n,i,r,a,o,l,u){super(e,t,n,i,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends nn{constructor(e,t,n=ei,i,r,a,o=Ut,l=Ut,u,h=Oi,c=1){if(h!==Oi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:c};super(f,i,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Na=class extends Ei{constructor(e,t=ei,n=ls,i,r,a=Ut,o=Ut,l,u=Oi){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,u),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Da=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ai=class s extends wt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],c=[],f=0,g=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,i,a,2),v("x","z","y",1,-1,e,n,-t,i,a,3),v("x","y","z",1,-1,e,t,n,i,r,4),v("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(c,2));function v(T,x,d,S,_,b,w,M,m,p,N){let C=b/m,E=w/p,F=b/2,L=w/2,V=M/2,U=m+1,R=p+1,P=0,O=0,H=new K;for(let W=0;W<R;W++){let X=W*E-L;for(let ie=0;ie<U;ie++){let de=ie*C-F;H[T]=de*S,H[x]=X*_,H[d]=V,u.push(H.x,H.y,H.z),H[T]=0,H[x]=0,H[d]=M>0?1:-1,h.push(H.x,H.y,H.z),c.push(ie/m),c.push(1-W/p),P+=1}}for(let W=0;W<p;W++)for(let X=0;X<m;X++){let ie=f+X+U*W,de=f+X+U*(W+1),J=f+(X+1)+U*(W+1),te=f+(X+1)+U*W;l.push(ie,de,te),l.push(de,J,te),O+=6}o.addGroup(g,O,N),g+=O,f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ys=class s extends wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],u=new K,h=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,f=3;c<=t;c++,f+=3){let g=n+c/t*i;u.x=e*Math.cos(g),u.y=e*Math.sin(g),a.push(u.x,u.y,u.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yn=class s extends wt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;i=Math.floor(i),r=Math.floor(r);let h=[],c=[],f=[],g=[],v=0,T=[],x=n/2,d=0;S(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(g,2));function S(){let b=new K,w=new K,M=0,m=(t-e)/n;for(let p=0;p<=r;p++){let N=[],C=p/r,E=C*(t-e)+e;for(let F=0;F<=i;F++){let L=F/i,V=L*l+o,U=Math.sin(V),R=Math.cos(V);w.x=E*U,w.y=-C*n+x,w.z=E*R,c.push(w.x,w.y,w.z),b.set(U,m,R).normalize(),f.push(b.x,b.y,b.z),g.push(L,1-C),N.push(v++)}T.push(N)}for(let p=0;p<i;p++)for(let N=0;N<r;N++){let C=T[N][p],E=T[N+1][p],F=T[N+1][p+1],L=T[N][p+1];(e>0||N!==0)&&(h.push(C,E,L),M+=3),(t>0||N!==r-1)&&(h.push(E,F,L),M+=3)}u.addGroup(d,M,0),d+=M}function _(b){let w=v,M=new Se,m=new K,p=0,N=b===!0?e:t,C=b===!0?1:-1;for(let F=1;F<=i;F++)c.push(0,x*C,0),f.push(0,C,0),g.push(.5,.5),v++;let E=v;for(let F=0;F<=i;F++){let V=F/i*l+o,U=Math.cos(V),R=Math.sin(V);m.x=N*R,m.y=x*C,m.z=N*U,c.push(m.x,m.y,m.z),f.push(0,C,0),M.x=U*.5+.5,M.y=R*.5*C+.5,g.push(M.x,M.y),v++}for(let F=0;F<i;F++){let L=w+F,V=E+F;b===!0?h.push(V,V+1,L):h.push(V+1,V,L),p+=3}u.addGroup(d,p,b===!0?1:2),d+=p}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ua=class s extends yn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yl=class s extends wt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),u(n),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let _=new K,b=new K,w=new K;for(let M=0;M<t.length;M+=3)g(t[M+0],_),g(t[M+1],b),g(t[M+2],w),l(_,b,w,S)}function l(S,_,b,w){let M=w+1,m=[];for(let p=0;p<=M;p++){m[p]=[];let N=S.clone().lerp(b,p/M),C=_.clone().lerp(b,p/M),E=M-p;for(let F=0;F<=E;F++)F===0&&p===M?m[p][F]=N:m[p][F]=N.clone().lerp(C,F/E)}for(let p=0;p<M;p++)for(let N=0;N<2*(M-p)-1;N++){let C=Math.floor(N/2);N%2===0?(f(m[p][C+1]),f(m[p+1][C]),f(m[p][C])):(f(m[p][C+1]),f(m[p+1][C+1]),f(m[p+1][C]))}}function u(S){let _=new K;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(S),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let S=new K;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];let b=x(S)/2/Math.PI+.5,w=d(S)/Math.PI+.5;a.push(b,1-w)}v(),c()}function c(){for(let S=0;S<a.length;S+=6){let _=a[S+0],b=a[S+2],w=a[S+4],M=Math.max(_,b,w),m=Math.min(_,b,w);M>.9&&m<.1&&(_<.2&&(a[S+0]+=1),b<.2&&(a[S+2]+=1),w<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function g(S,_){let b=S*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function v(){let S=new K,_=new K,b=new K,w=new K,M=new Se,m=new Se,p=new Se;for(let N=0,C=0;N<r.length;N+=9,C+=6){S.set(r[N+0],r[N+1],r[N+2]),_.set(r[N+3],r[N+4],r[N+5]),b.set(r[N+6],r[N+7],r[N+8]),M.set(a[C+0],a[C+1]),m.set(a[C+2],a[C+3]),p.set(a[C+4],a[C+5]),w.copy(S).add(_).add(b).divideScalar(3);let E=x(w);T(M,C+0,S,E),T(m,C+2,_,E),T(p,C+4,b,E)}}function T(S,_,b,w){w<0&&S.x===1&&(a[_]=S.x-1),b.x===0&&b.z===0&&(a[_]=w/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),u=n[i]-a,u<0)o=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,g=(a-h)/f;return(i+g)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Se:new K);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,i=[],r=[],a=[],o=new K,l=new Je;for(let g=0;g<=e;g++){let v=g/e;i[g]=this.getTangentAt(v,new K)}r[0]=new K,a[0]=new K;let u=Number.MAX_VALUE,h=Math.abs(i[0].x),c=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=u&&(u=h,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),f<=u&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(i[g-1],i[g]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(_t(i[g-1].dot(i[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,v))}a[g].crossVectors(i[g],r[g])}if(t===!0){let g=Math.acos(_t(r[0].dot(r[e]),-1,1));g/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(i[v],g*v)),a[v].crossVectors(i[v],r[v])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},kr=class extends jn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=l-this.aX,g=u-this.aY;l=f*h-g*c+this.aX,u=f*c+g*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ml=class extends kr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){i(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,c){let f=(a-r)/u-(o-r)/(u+h)+(o-a)/h,g=(o-a)/h-(l-a)/(h+c)+(l-o)/c;f*=h,g*=h,i(a,o,f,g)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Jf=new K,$f=new K,Mu=new mh,Su=new mh,bu=new mh,Sl=class extends jn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new K){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=i[(o-1)%r]:($f.subVectors(i[0],i[1]).add(i[0]),u=$f);let c=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Jf.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Jf),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,v=Math.pow(u.distanceToSquared(c),g),T=Math.pow(c.distanceToSquared(f),g),x=Math.pow(f.distanceToSquared(h),g);T<1e-4&&(T=1),v<1e-4&&(v=T),x<1e-4&&(x=T),Mu.initNonuniformCatmullRom(u.x,c.x,f.x,h.x,v,T,x),Su.initNonuniformCatmullRom(u.y,c.y,f.y,h.y,v,T,x),bu.initNonuniformCatmullRom(u.z,c.z,f.z,h.z,v,T,x)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(u.x,c.x,f.x,h.x,this.tension),Su.initCatmullRom(u.y,c.y,f.y,h.y,this.tension),bu.initCatmullRom(u.z,c.z,f.z,h.z,this.tension));return n.set(Mu.calc(l),Su.calc(l),bu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new K().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jf(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function sg(s,e){let t=1-s;return t*t*e}function rg(s,e){return 2*(1-s)*s*e}function ag(s,e){return s*s*e}function ya(s,e,t,n){return sg(s,e)+rg(s,t)+ag(s,n)}function og(s,e){let t=1-s;return t*t*t*e}function lg(s,e){let t=1-s;return 3*t*t*s*e}function cg(s,e){return 3*(1-s)*s*s*e}function ug(s,e){return s*s*s*e}function Ma(s,e,t,n,i){return og(s,e)+lg(s,t)+cg(s,n)+ug(s,i)}var Fa=class extends jn{constructor(e=new Se,t=new Se,n=new Se,i=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ma(e,i.x,r.x,a.x,o.x),Ma(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends jn{constructor(e=new K,t=new K,n=new K,i=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new K){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ma(e,i.x,r.x,a.x,o.x),Ma(e,i.y,r.y,a.y,o.y),Ma(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends jn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends jn{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends jn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ya(e,i.x,r.x,a.x),ya(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends jn{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ya(e,i.x,r.x,a.x),ya(e,i.y,r.y,a.y),ya(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],u=i[a],h=i[a>i.length-2?i.length-1:a+1],c=i[a>i.length-3?i.length-1:a+2];return n.set(jf(o,l.x,u.x,h.x,c.x),jf(o,l.y,u.y,h.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Se().fromArray(i))}return this}},Cu=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:Sl,CubicBezierCurve:Fa,CubicBezierCurve3:bl,EllipseCurve:kr,LineCurve:Oa,LineCurve3:Tl,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:wl,SplineCurve:za}),El=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Cu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ka=class extends El{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Oa(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ba(this.currentPoint.clone(),new Se(e,t),new Se(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Fa(this.currentPoint.clone(),new Se(e,t),new Se(n,i),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new za(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let u=new kr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hr=class extends ka{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ka().fromJSON(i))}return this}};function hg(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Zd(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u;if(n&&(r=gg(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,c=l;for(let f=t;f<i;f+=t){let g=s[f],v=s[f+1];g<o&&(o=g),v<l&&(l=v),g>h&&(h=g),v>c&&(c=v)}u=Math.max(h-o,c-l),u=u!==0?32767/u:0}return Ha(r,a,t,o,l,u,0),a}function Zd(s,e,t,n,i){let r;if(i===Ag(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Qf(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Qf(a/n|0,s[a],s[a+1],r);return r&&Vr(r,r.next)&&(Ga(r),r=r.next),r}function Zs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Vr(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ha(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Mg(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,u=s.next;if(r?dg(s,n,i,r):fg(s)){e.push(l.i,s.i,u.i),Ga(s),s=u.next,o=u.next;continue}if(s=u,s===o){a?a===1?(s=pg(Zs(s),e),Ha(s,e,t,n,i,r,2)):a===2&&mg(s,e,t,n,i,r):Ha(Zs(s),e,t,n,i,r,1);break}}}function fg(s){let e=s.prev,t=s,n=s.next;if(Zt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=Math.min(i,r,a),c=Math.min(o,l,u),f=Math.max(i,r,a),g=Math.max(o,l,u),v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=f&&v.y>=c&&v.y<=g&&xa(i,o,r,l,a,u,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function dg(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Zt(i,r,a)>=0)return!1;let o=i.x,l=r.x,u=a.x,h=i.y,c=r.y,f=a.y,g=Math.min(o,l,u),v=Math.min(h,c,f),T=Math.max(o,l,u),x=Math.max(h,c,f),d=Iu(g,v,e,t,n),S=Iu(T,x,e,t,n),_=s.prevZ,b=s.nextZ;for(;_&&_.z>=d&&b&&b.z<=S;){if(_.x>=g&&_.x<=T&&_.y>=v&&_.y<=x&&_!==i&&_!==a&&xa(o,h,l,c,u,f,_.x,_.y)&&Zt(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=g&&b.x<=T&&b.y>=v&&b.y<=x&&b!==i&&b!==a&&xa(o,h,l,c,u,f,b.x,b.y)&&Zt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=d;){if(_.x>=g&&_.x<=T&&_.y>=v&&_.y<=x&&_!==i&&_!==a&&xa(o,h,l,c,u,f,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=S;){if(b.x>=g&&b.x<=T&&b.y>=v&&b.y<=x&&b!==i&&b!==a&&xa(o,h,l,c,u,f,b.x,b.y)&&Zt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function pg(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Vr(n,i)&&Jd(n,t,t.next,i)&&Va(n,i)&&Va(i,n)&&(e.push(n.i,t.i,i.i),Ga(t),Ga(t.next),t=s=i),t=t.next}while(t!==s);return Zs(t)}function mg(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tg(a,o)){let l=$d(a,o);a=Zs(a,a.next),l=Zs(l,l.next),Ha(a,e,t,n,i,r,0),Ha(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function gg(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,u=Zd(s,o,l,n,!1);u===u.next&&(u.steiner=!0),i.push(bg(u))}i.sort(xg);for(let r=0;r<i.length;r++)t=_g(i[r],t);return t}function xg(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function _g(s,e){let t=vg(s,e);if(!t)return e;let n=$d(t,s);return Zs(n,n.next),Zs(t,t.next)}function vg(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Vr(s,t))return t;do{if(Vr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let c=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>r&&(r=c,a=t.x<t.next.x?t:t.next,c===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,u=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Kd(i<u?n:r,i,l,u,i<u?r:n,i,t.x,t.y)){let c=Math.abs(i-t.y)/(n-t.x);Va(t,s)&&(c<h||c===h&&(t.x>a.x||t.x===a.x&&yg(a,t)))&&(a=t,h=c)}t=t.next}while(t!==o);return a}function yg(s,e){return Zt(s.prev,s,e.prev)<0&&Zt(e.next,s,s.next)<0}function Mg(s,e,t,n){let i=s;do i.z===0&&(i.z=Iu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Sg(i)}function Sg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Iu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function bg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Kd(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function xa(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Kd(s,e,t,n,i,r,a,o)}function Tg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!wg(s,e)&&(Va(s,e)&&Va(e,s)&&Eg(s,e)&&(Zt(s.prev,s,e.prev)||Zt(s,e.prev,e))||Vr(s,e)&&Zt(s.prev,s,s.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Vr(s,e){return s.x===e.x&&s.y===e.y}function Jd(s,e,t,n){let i=tl(Zt(s,e,t)),r=tl(Zt(s,e,n)),a=tl(Zt(t,n,s)),o=tl(Zt(t,n,e));return!!(i!==r&&a!==o||i===0&&el(s,t,e)||r===0&&el(s,n,e)||a===0&&el(t,s,n)||o===0&&el(t,e,n))}function el(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function tl(s){return s>0?1:s<0?-1:0}function wg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Jd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Va(s,e){return Zt(s.prev,s,s.next)<0?Zt(s,e,s.next)>=0&&Zt(s,s.prev,e)>=0:Zt(s,e,s.prev)<0||Zt(s,s.next,e)<0}function Eg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function $d(s,e){let t=Pu(s.i,s.x,s.y),n=Pu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qf(s,e,t,n){let i=Pu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ga(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Pu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ag(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Lu=class{static triangulate(e,t,n=2){return hg(e,t,n)}},zs=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ed(e),td(n,e);let a=e.length;t.forEach(ed);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,td(n,t[l]);let o=Lu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ed(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function td(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Wa=class s extends wt{constructor(e=new Hr([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new pt(i,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:g-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Rg,_,b=!1,w,M,m,p;if(d){_=d.getSpacedPoints(h),b=!0,f=!1;let Q=d.isCatmullRomCurve3?d.closed:!1;w=d.computeFrenetFrames(h,Q),M=new K,m=new K,p=new K}f||(x=0,g=0,v=0,T=0);let N=o.extractPoints(u),C=N.shape,E=N.holes;!zs.isClockWise(C)&&(C=C.reverse());for(let Q=0,ce=E.length;Q<ce;Q++){let ue=E[Q];zs.isClockWise(ue)&&(E[Q]=ue.reverse())}function L(Q){let ue=10000000000000001e-36,Ue=Q[0];for(let me=1;me<=Q.length;me++){let Qe=me%Q.length,Ge=Q[Qe],ht=Ge.x-Ue.x,ct=Ge.y-Ue.y,ze=ht*ht+ct*ct,Y=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(Ue.x),Math.abs(Ue.y)),gt=ue*Y*Y;if(ze<=gt){Q.splice(Qe,1),me--;continue}Ue=Ge}}L(C),E.forEach(L);let V=E.length,U=C;for(let Q=0;Q<V;Q++){let ce=E[Q];C=C.concat(ce)}function R(Q,ce,ue){return ce||nt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ce,ue)}let P=C.length;function O(Q,ce,ue){let Ue,me,Qe,Ge=Q.x-ce.x,ht=Q.y-ce.y,ct=ue.x-Q.x,ze=ue.y-Q.y,Y=Ge*Ge+ht*ht,gt=Ge*ze-ht*ct;if(Math.abs(gt)>Number.EPSILON){let We=Math.sqrt(Y),Ct=Math.sqrt(ct*ct+ze*ze),ye=ce.x-ht/We,Dt=ce.y+Ge/We,Ye=ue.x-ze/Ct,$e=ue.y+ct/Ct,z=((Ye-ye)*ze-($e-Dt)*ct)/(Ge*ze-ht*ct);Ue=ye+Ge*z-Q.x,me=Dt+ht*z-Q.y;let I=Ue*Ue+me*me;if(I<=2)return new Se(Ue,me);Qe=Math.sqrt(I/2)}else{let We=!1;Ge>Number.EPSILON?ct>Number.EPSILON&&(We=!0):Ge<-Number.EPSILON?ct<-Number.EPSILON&&(We=!0):Math.sign(ht)===Math.sign(ze)&&(We=!0),We?(Ue=-ht,me=Ge,Qe=Math.sqrt(Y)):(Ue=Ge,me=ht,Qe=Math.sqrt(Y/2))}return new Se(Ue/Qe,me/Qe)}let H=[];for(let Q=0,ce=U.length,ue=ce-1,Ue=Q+1;Q<ce;Q++,ue++,Ue++)ue===ce&&(ue=0),Ue===ce&&(Ue=0),H[Q]=O(U[Q],U[ue],U[Ue]);let W=[],X,ie=H.concat();for(let Q=0,ce=V;Q<ce;Q++){let ue=E[Q];X=[];for(let Ue=0,me=ue.length,Qe=me-1,Ge=Ue+1;Ue<me;Ue++,Qe++,Ge++)Qe===me&&(Qe=0),Ge===me&&(Ge=0),X[Ue]=O(ue[Ue],ue[Qe],ue[Ge]);W.push(X),ie=ie.concat(X)}let de;if(x===0)de=zs.triangulateShape(U,E);else{let Q=[],ce=[];for(let ue=0;ue<x;ue++){let Ue=ue/x,me=g*Math.cos(Ue*Math.PI/2),Qe=v*Math.sin(Ue*Math.PI/2)+T;for(let Ge=0,ht=U.length;Ge<ht;Ge++){let ct=R(U[Ge],H[Ge],Qe);Oe(ct.x,ct.y,-me),Ue===0&&Q.push(ct)}for(let Ge=0,ht=V;Ge<ht;Ge++){let ct=E[Ge];X=W[Ge];let ze=[];for(let Y=0,gt=ct.length;Y<gt;Y++){let We=R(ct[Y],X[Y],Qe);Oe(We.x,We.y,-me),Ue===0&&ze.push(We)}Ue===0&&ce.push(ze)}}de=zs.triangulateShape(Q,ce)}let J=de.length,te=v+T;for(let Q=0;Q<P;Q++){let ce=f?R(C[Q],ie[Q],te):C[Q];b?(m.copy(w.normals[0]).multiplyScalar(ce.x),M.copy(w.binormals[0]).multiplyScalar(ce.y),p.copy(_[0]).add(m).add(M),Oe(p.x,p.y,p.z)):Oe(ce.x,ce.y,0)}for(let Q=1;Q<=h;Q++)for(let ce=0;ce<P;ce++){let ue=f?R(C[ce],ie[ce],te):C[ce];b?(m.copy(w.normals[Q]).multiplyScalar(ue.x),M.copy(w.binormals[Q]).multiplyScalar(ue.y),p.copy(_[Q]).add(m).add(M),Oe(p.x,p.y,p.z)):Oe(ue.x,ue.y,c/h*Q)}for(let Q=x-1;Q>=0;Q--){let ce=Q/x,ue=g*Math.cos(ce*Math.PI/2),Ue=v*Math.sin(ce*Math.PI/2)+T;for(let me=0,Qe=U.length;me<Qe;me++){let Ge=R(U[me],H[me],Ue);Oe(Ge.x,Ge.y,c+ue)}for(let me=0,Qe=E.length;me<Qe;me++){let Ge=E[me];X=W[me];for(let ht=0,ct=Ge.length;ht<ct;ht++){let ze=R(Ge[ht],X[ht],Ue);b?Oe(ze.x,ze.y+_[h-1].y,_[h-1].x+ue):Oe(ze.x,ze.y,c+ue)}}}be(),Pe();function be(){let Q=i.length/3;if(f){let ce=0,ue=P*ce;for(let Ue=0;Ue<J;Ue++){let me=de[Ue];it(me[2]+ue,me[1]+ue,me[0]+ue)}ce=h+x*2,ue=P*ce;for(let Ue=0;Ue<J;Ue++){let me=de[Ue];it(me[0]+ue,me[1]+ue,me[2]+ue)}}else{for(let ce=0;ce<J;ce++){let ue=de[ce];it(ue[2],ue[1],ue[0])}for(let ce=0;ce<J;ce++){let ue=de[ce];it(ue[0]+P*h,ue[1]+P*h,ue[2]+P*h)}}n.addGroup(Q,i.length/3-Q,0)}function Pe(){let Q=i.length/3,ce=0;ve(U,ce),ce+=U.length;for(let ue=0,Ue=E.length;ue<Ue;ue++){let me=E[ue];ve(me,ce),ce+=me.length}n.addGroup(Q,i.length/3-Q,1)}function ve(Q,ce){let ue=Q.length;for(;--ue>=0;){let Ue=ue,me=ue-1;me<0&&(me=Q.length-1);for(let Qe=0,Ge=h+x*2;Qe<Ge;Qe++){let ht=P*Qe,ct=P*(Qe+1),ze=ce+Ue+ht,Y=ce+me+ht,gt=ce+me+ct,We=ce+Ue+ct;ne(ze,Y,gt,We)}}}function Oe(Q,ce,ue){l.push(Q),l.push(ce),l.push(ue)}function it(Q,ce,ue){xe(Q),xe(ce),xe(ue);let Ue=i.length/3,me=S.generateTopUV(n,i,Ue-3,Ue-2,Ue-1);De(me[0]),De(me[1]),De(me[2])}function ne(Q,ce,ue,Ue){xe(Q),xe(ce),xe(Ue),xe(ce),xe(ue),xe(Ue);let me=i.length/3,Qe=S.generateSideWallUV(n,i,me-6,me-3,me-2,me-1);De(Qe[0]),De(Qe[1]),De(Qe[3]),De(Qe[1]),De(Qe[2]),De(Qe[3])}function xe(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function De(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Cu[i.type]().fromJSON(i)),new s(n,e.options)}},Rg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[i*3],h=e[i*3+1];return[new Se(r,a),new Se(o,l),new Se(u,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],c=e[n*3+2],f=e[i*3],g=e[i*3+1],v=e[i*3+2],T=e[r*3],x=e[r*3+1],d=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new Se(a,1-l),new Se(u,1-c),new Se(f,1-v),new Se(T,1-d)]:[new Se(o,1-l),new Se(h,1-c),new Se(g,1-v),new Se(x,1-d)]}};function Cg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xa=class s extends yl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var An=class s extends wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),u=o+1,h=l+1,c=e/o,f=t/l,g=[],v=[],T=[],x=[];for(let d=0;d<h;d++){let S=d*f-a;for(let _=0;_<u;_++){let b=_*c-r;v.push(b,-S,0),T.push(0,0,1),x.push(_/o),x.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){let _=S+u*d,b=S+u*(d+1),w=S+1+u*(d+1),M=S+1+u*d;g.push(_,b,M),g.push(b,w,M)}this.setIndex(g),this.setAttribute("position",new pt(v,3)),this.setAttribute("normal",new pt(T,3)),this.setAttribute("uv",new pt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},qa=class s extends wt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],u=[],h=[],c=e,f=(t-e)/i,g=new K,v=new Se;for(let T=0;T<=i;T++){for(let x=0;x<=n;x++){let d=r+x/n*a;g.x=c*Math.cos(d),g.y=c*Math.sin(d),l.push(g.x,g.y,g.z),u.push(0,0,1),v.x=(g.x/t+1)/2,v.y=(g.y/t+1)/2,h.push(v.x,v.y)}c+=f}for(let T=0;T<i;T++){let x=T*(n+1);for(let d=0;d<n;d++){let S=d+x,_=S,b=S+n+1,w=S+n+2,M=S+1;o.push(_,b,M),o.push(b,w,M)}}this.setIndex(o),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ui=class s extends wt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],c=new K,f=new K,g=[],v=[],T=[],x=[];for(let d=0;d<=n;d++){let S=[],_=d/n,b=a+_*o,w=e*Math.cos(b),M=Math.sqrt(e*e-w*w),m=0;d===0&&a===0?m=.5/t:d===n&&l===Math.PI&&(m=-.5/t);for(let p=0;p<=t;p++){let N=p/t,C=i+N*r;c.x=-M*Math.cos(C),c.y=w,c.z=M*Math.sin(C),v.push(c.x,c.y,c.z),f.copy(c).normalize(),T.push(f.x,f.y,f.z),x.push(N+m,1-_),S.push(u++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<t;S++){let _=h[d][S+1],b=h[d][S],w=h[d+1][S],M=h[d+1][S+1];(d!==0||a>0)&&g.push(_,b,M),(d!==n-1||l<Math.PI)&&g.push(b,w,M)}this.setIndex(g),this.setAttribute("position",new pt(v,3)),this.setAttribute("normal",new pt(T,3)),this.setAttribute("uv",new pt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function tr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(nd(i))i.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(nd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Cn(s){let e={};for(let t=0;t<s.length;t++){let n=tr(s[t]);for(let i in n)e[i]=n[i]}return e}function nd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ig(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function gh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var jd={clone:tr,merge:Cn},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(i.value);break;case"v3":this.uniforms[n].value=new K().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(i.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Al=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rn=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends Rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Rl=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cl=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Tr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Qd(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Nu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function ep(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function Ng(s,e,t,n,i=30){let r=s.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let u=r.tracks[l],h=u.getValueSize(),c=[],f=[];for(let g=0;g<u.times.length;++g){let v=u.times[g]*i;if(!(v<t||v>=n)){c.push(u.times[g]);for(let T=0;T<h;++T)f.push(u.values[g*h+T])}}c.length!==0&&(u.times=bi(c,u.times.constructor),u.values=bi(f,u.values.constructor),a.push(u))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Dg(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let u=s.tracks.find(function(d){return d.name===o.name&&d.ValueTypeName===l});if(u===void 0)continue;let h=0,c=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=c/3);let f=0,g=u.getValueSize();u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=g/3);let v=o.times.length-1,T;if(r<=o.times[0]){let d=h,S=c-h;T=o.values.slice(d,S)}else if(r>=o.times[v]){let d=v*c+h,S=d+c-h;T=o.values.slice(d,S)}else{let d=o.createInterpolant();d.evaluate(r),T=d.resultBuffer.slice()}l==="quaternion"&&new ft().fromArray(T).normalize().conjugate().toArray(T);let x=u.times.length;for(let d=0;d<x;++d)if(l==="quaternion")for(let S=0;S<g;S+=4){let _=d*g+S;ft.multiplyQuaternionsFlat(u.values,_,T,0,u.values,_)}else{let S=d*g+f,_=g-f*2;for(let b=0;b<_;++b)u.values[S+b]-=T[b]}}return s.blendMode=ah,s}var Ya=class{static convertArray(e,t){return bi(e,t)}static isTypedArray(e){return Vd(e)}static hasTangents(e){return Tr(e)}static getKeyframeOrder(e){return Qd(e)}static sortedArray(e,t,n){return Nu(e,t,n)}static flattenJSON(e,t,n,i){ep(e,t,n,i)}static subclip(e,t,n,i,r=30){return Ng(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return Dg(e,t,n,i)}},zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Il=class extends zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Os,endingEnd:Os}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bs:r=e,o=2*t-n;break;case Sa:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bs:a=e,l=2*n-t;break;case Sa:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,g=this._weightNext,v=(n-t)/(i-t),T=v*v,x=T*v,d=-f*x+2*f*T-f*v,S=(1+f)*x+(-1.5-2*f)*T+(-.5+f)*v+1,_=(-1-g)*x+(1.5+g)*T+.5*v,b=g*x-g*T;for(let w=0;w!==o;++w)r[w]=d*a[h+w]+S*a[u+w]+_*a[l+w]+b*a[c+w];return r}},Za=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(i-t),c=1-h;for(let f=0;f!==o;++f)r[f]=a[u+f]*c+a[l+f]*h;return r}},Pl=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ll=class extends zi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this.inTangents,c=this.outTangents;if(!h||!c){let v=(n-t)/(i-t),T=1-v;for(let x=0;x!==o;++x)r[x]=a[u+x]*T+a[l+x]*v;return r}let f=o*2,g=e-1;for(let v=0;v!==o;++v){let T=a[u+v],x=a[l+v],d=g*f+v*2,S=c[d],_=c[d+1],b=e*f+v*2,w=h[b],M=h[b+1],m=Fg(n,t,S,w,i);r[v]=tp(m,T,_,M,x)}return r}};function tp(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Ug(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Fg(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=tp(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Ug(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bi(t,this.TimeBufferType),this.values=bi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bi(e.times,Array),values:bi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Tr(e.settings)&&(n.settings={inTangents:bi(e.settings.inTangents,Array),outTangents:bi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ks:t=this.InterpolantFactoryMethodDiscrete;break;case Hs:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break;case Au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return Hs;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Tr(this.settings)&&(id(this.settings.inTangents,e),id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Tr(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){nt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Vd(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){nt("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(i)l=!0;else{let c=o*n,f=c-n,g=c+n;for(let v=0;v!==n;++v){let T=t[c+v];if(T!==t[f+v]||T!==t[g+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*n,f=a*n;for(let g=0;g!==n;++g)t[f+g]=t[c+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Tr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function id(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function sd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Hs;var ns=class extends kn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ks;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};Ka.prototype.ValueTypeName="color";var is=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};is.prototype.ValueTypeName="number";var Nl=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),u=e*o;for(let h=u+o;u!==h;u+=4)ft.slerpFlat(r,0,a,u-o,a,u,l);return r}},ss=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends kn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ks;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};Ms.prototype.ValueTypeName="vector";var Ks=class{constructor(e="",t=-1,n=[],i=Ec){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Bg(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(kn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],u=[];l.push((o+r-1)%r,o,(o+1)%r),u.push(0,1,0);let h=Qd(l);l=Nu(l,1,h),u=Nu(u,1,h),!i&&l[0]===0&&(l.push(r),u.push(u[0])),a.push(new is(".morphTargetInfluences["+t[o].name+"]",l,u).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let u=e[o],h=u.name.match(r);if(h&&h.length>1){let c=h[1],f=i[c];f||(i[c]=f=[]),f.push(u)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Og(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return Ka;case"quaternion":return ss;case"bool":case"boolean":return ns;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Bg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Og(s.type);if(s.times===void 0){let n=[],i=[];ep(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Tr(s.settings)&&(t.settings={inTangents:bi(s.settings.inTangents,Float32Array),outTangents:bi(s.settings.outTangents,Float32Array)}),t}var Fi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(rd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!rd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function rd(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Dl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,c){return u.push(h,c),this},this.removeHandler=function(h){let c=u.indexOf(h);return c!==-1&&u.splice(c,2),this},this.getHandler=function(h){for(let c=0,f=u.length;c<f;c+=2){let g=u[c],v=u[c+1];if(g.global&&(g.lastIndex=0),g.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new Dl,ki=class{constructor(e){this.manager=e!==void 0?e:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var es={},Du=class extends Error{constructor(e,t){super(e),this.response=t}},Gr=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(es[e]!==void 0){es[e].push({onLoad:t,onProgress:n,onError:i});return}es[e]=[],es[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let h=es[e],c=u.body.getReader(),f=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),g=f?parseInt(f):0,v=g!==0,T=0,x=new ReadableStream({start(d){S();function S(){c.read().then(({done:_,value:b})=>{if(_)d.close();else{T+=b.byteLength;let w=new ProgressEvent("progress",{lengthComputable:v,loaded:T,total:g});for(let M=0,m=h.length;M<m;M++){let p=h[M];p.onProgress&&p.onProgress(w)}d.enqueue(b),S()}},_=>{d.error(_)})}}});return new Response(x)}else throw new Du(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(l){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return u.json();default:if(o==="")return u.text();{let c=/charset="?([^;"\s]*)"?/i.exec(o),f=c&&c[1]?c[1].toLowerCase():void 0,g=new TextDecoder(f);return u.arrayBuffer().then(v=>g.decode(v))}}}).then(u=>{Fi.add(`file:${e}`,u);let h=es[e];delete es[e];for(let c=0,f=h.length;c<f;c++){let g=h[c];g.onLoad&&g.onLoad(u)}}).catch(u=>{let h=es[e];if(h===void 0)throw this.manager.itemError(e),u;delete es[e];for(let c=0,f=h.length;c<f;c++){let g=h[c];g.onError&&g.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mr=new WeakMap,Ul=class extends ki{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Fi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let c=Mr.get(a);c===void 0&&(c=[],Mr.set(a,c)),c.push({onLoad:t,onError:i})}return a}let o=Cr("img");function l(){h(),t&&t(this);let c=Mr.get(this)||[];for(let f=0;f<c.length;f++){let g=c[f];g.onLoad&&g.onLoad(this)}Mr.delete(this),r.manager.itemEnd(e)}function u(c){h(),i&&i(c),Fi.remove(`image:${e}`);let f=Mr.get(this)||[];for(let g=0;g<f.length;g++){let v=f[g];v.onError&&v.onError(c)}Mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ja=class extends ki{constructor(e){super(e)}load(e,t,n,i){let r=new nn,a=new Ul(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Wr=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Tu=new Je,ad=new K,od=new K,Xr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Tu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,u=i?i.y/r.y:0;e.coordinateSystem===Rr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(Tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nl=new K,il=new ft,Ui=new K,$a=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nl,il,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(nl,il,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Ui.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},vs=new K,ld=new Se,cd=new Se,dn=class extends $a{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,ld,cd),t.subVectors(cd,ld)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/u,i*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uu=class extends Xr{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ja=class extends Wr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Fu=class extends Xr{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},Qa=class extends Wr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},as=class extends $a{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ou=class extends Xr{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},eo=class extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var wu=new WeakMap,to=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Fi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(u=>{wu.has(a)===!0?(i&&i(wu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(u),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(u){return Fi.add(`image-bitmap:${e}`,u),t&&t(u),r.manager.itemEnd(e),u}).catch(function(u){i&&i(u),wu.set(l,u),Fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sr=-90,br=1,qr=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new dn(Sr,br,e,t);i.layers=this.layers,this.add(i);let r=new dn(Sr,br,e,t);r.layers=this.layers,this.add(r);let a=new dn(Sr,br,e,t);a.layers=this.layers,this.add(a);let o=new dn(Sr,br,e,t);o.layers=this.layers,this.add(o);let l=new dn(Sr,br,e,t);l.layers=this.layers,this.add(l);let u=new dn(Sr,br,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,f,g),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Fl=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ol=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,u=t+t;l!==u;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){ft.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;ft.multiplyQuaternionsFlat(e,a,e,t,e,n),ft.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},xh="\\[\\]\\.:\\/",zg=new RegExp("["+xh+"]","g"),_h="[^"+xh+"]",kg="[^"+xh.replace("\\.","")+"]",Hg=/((?:WC+[\/:])*)/.source.replace("WC",_h),Vg=/(WCOD+)?/.source.replace("WCOD",kg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),Xg=new RegExp("^"+Hg+Vg+Gg+Wg+"$"),qg=["material","materials","bones","map"],sl=["__proto__","constructor","prototype"],Bu=class{constructor(e,t,n){let i=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zg,"")}static parseTrackName(e){let t=Xg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(sl.includes(n)||sl.includes(t.objectIndex)||sl.includes(i)||sl.includes(r)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[i];if(a===void 0){let u=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Bu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Os,endingEnd:Os};for(let u=0;u!==a;++u){let h=r[u].createInterpolant(null);o[u]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ld,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,u=o.sampleValues;return l[0]=r,l[1]=r+n,u[0]=e/a,u[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,u=this._propertyBindings;switch(this.blendMode){case ah:for(let h=0,c=l.length;h!==c;++h)l[h].evaluate(a),u[h].accumulateAdditive(o);break;case Ec:default:for(let h=0,c=l.length;h!==c;++h)l[h].evaluate(a),u[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Nd;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===wc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let u=e<0;this._setEndings(u,!u,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=Bs,i.endingEnd=Bs):(e?i.endingStart=this.zeroSlopeAtStart?Bs:Os:i.endingStart=Sa,t?i.endingEnd=this.zeroSlopeAtEnd?Bs:Os:i.endingEnd=Sa),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,u=o.length;l!==u;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Yg=new Float32Array(1),no=class extends Ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,u=this._bindingsByRootAndName,h=u.get(l);h===void 0&&(h=new Map,u.set(l,h));for(let c=0;c!==r;++c){let f=i[c],g=f.name,v=h.get(g);if(v!==void 0)++v.referenceCount,a[c]=v;else{if(v=a[c],v!==void 0){v._cacheIndex===null&&(++v.referenceCount,this._addInactiveBinding(v,l,g));continue}let T=t&&t._propertyBindings[c].binding.parsedPath;v=new Ol(Ot.create(n,g,T),f.ValueTypeName,f.getValueSize()),++v.referenceCount,this._addInactiveBinding(v,l,g),a[c]=v}o[c].resultBuffer=v.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,u=l[l.length-1],h=e._byClipCacheIndex;u._byClipCacheIndex=h,l[h]=u,l.pop(),e._byClipCacheIndex=null;let c=o.actionByRoot,f=(e._localRoot||this._root).uuid;c.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=t[t.length-1],u=e._cacheIndex;l._cacheIndex=u,t[u]=l,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Za(new Float32Array(2),new Float32Array(2),1,Yg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Ks.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),u=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Ec),l!==void 0){let c=l.actionByRoot.get(r);if(c!==void 0&&c.blendMode===n)return c;u=l.knownActions[0],a===null&&(a=u._clip)}if(a===null)return null;let h=new Bl(this,a,t,n);return this._bindAction(h,u),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Ks.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let u=0;u!==n;++u)t[u]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let u=0;u!==l;++u)o[u].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let u=a[o];this._deactivateAction(u);let h=u._cacheIndex,c=t[t.length-1];u._cacheIndex=null,u._byClipCacheIndex=null,c._cacheIndex=h,t[h]=c,t.pop(),this._removeInactiveBindingsForAction(u)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var zu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function vh(s,e,t,n){let i=Zg(n);switch(t){case sh:return s*e;case Xl:return s*e/i.components*i.byteLength;case ql:return s*e/i.components*i.byteLength;case bs:return s*e*2/i.components*i.byteLength;case Yl:return s*e*2/i.components*i.byteLength;case rh:return s*e*3/i.components*i.byteLength;case Gn:return s*e*4/i.components*i.byteLength;case Zl:return s*e*4/i.components*i.byteLength;case oo:case lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case co:case uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jl:case jl:return Math.max(s,16)*Math.max(e,8)/4;case Kl:case $l:return Math.max(s,8)*Math.max(e,8)/2;case Ql:case ec:case nc:case ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case tc:case ho:case sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case vc:case yc:case Mc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Sc:case bc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case fo:case Tc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zg(s){switch(s){case Vn:case eh:return{byteLength:1,components:1};case Jr:case th:case ti:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case ei:case Vl:case Un:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tp(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Jg(s){let e=new WeakMap;function t(l,u){let h=l.array,c=l.usage,f=h.byteLength,g=s.createBuffer();s.bindBuffer(u,g),s.bufferData(u,h,c),l.onUploadCallback();let v;if(h instanceof Float32Array)v=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=s.HALF_FLOAT;else if(h instanceof Uint16Array)v=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=s.SHORT;else if(h instanceof Uint32Array)v=s.UNSIGNED_INT;else if(h instanceof Int32Array)v=s.INT;else if(h instanceof Int8Array)v=s.BYTE;else if(h instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,u,h){let c=u.array,f=u.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,c);else{f.sort(i);let g=0;for(let v=1;v<f.length;v++){let T=f[g],x=f[v];x.start<=T.start+T.count+1?T.count=Math.max(T.count,x.start+x.count-T.start):(++g,f[g]=x)}f.length=g+1;for(let v=0,T=f.length;v<T;v++){let x=f[v];s.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}u.clearUpdateRanges()}u.onUploadCallback()}function i(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(s.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=e.get(l);(!c||c.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,u),h.version=l.version}}return{get:r,remove:a,update:o}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,Qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",A0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,V0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,K0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ax=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ux=`#if defined( USE_MORPHCOLORS )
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
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$x=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,s_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`uniform float scale;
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
}`,c_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,h_=`uniform vec3 diffuse;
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
}`,f_=`#define LAMBERT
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
}`,d_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,v_=`#define PHONG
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
}`,y_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,b_=`#define TOON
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
}`,T_=`uniform float size;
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
}`,w_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,A_=`uniform vec3 color;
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
}`,R_=`uniform float rotation;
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
}`,C_=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:$g,alphahash_pars_fragment:jg,alphamap_fragment:Qg,alphamap_pars_fragment:e0,alphatest_fragment:t0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:a0,begin_vertex:o0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:u0,bumpmap_pars_fragment:h0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:x0,color_pars_vertex:_0,color_vertex:v0,common:y0,defaultnormal_vertex:M0,displacementmap_pars_vertex:S0,displacementmap_vertex:b0,emissivemap_fragment:T0,emissivemap_pars_fragment:w0,colorspace_fragment:E0,colorspace_pars_fragment:A0,envmap_fragment:R0,envmap_common_pars_fragment:C0,envmap_pars_fragment:I0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:V0,envmap_vertex:L0,fog_vertex:N0,fog_pars_vertex:D0,fog_fragment:U0,fog_pars_fragment:F0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:B0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:k0,lights_pars_begin:H0,lights_toon_fragment:G0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:q0,lights_physical_fragment:Y0,lights_physical_pars_fragment:Z0,lights_fragment_begin:K0,lights_fragment_maps:J0,lights_fragment_end:$0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ax,metalnessmap_fragment:ox,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:ux,morphnormal_vertex:hx,morphtarget_pars_vertex:fx,morphtarget_vertex:dx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:_x,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:bx,opaque_fragment:Tx,packing:wx,premultiplied_alpha_fragment:Ex,project_vertex:Ax,dithering_fragment:Rx,dithering_pars_fragment:Cx,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ux,skinbase_vertex:Fx,skinning_pars_vertex:Ox,skinning_vertex:Bx,skinnormal_vertex:zx,specularmap_fragment:kx,specularmap_pars_fragment:Hx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Gx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:Zx,worldpos_vertex:Kx,background_vert:Jx,background_frag:$x,backgroundCube_vert:jx,backgroundCube_frag:Qx,cube_vert:e_,cube_frag:t_,depth_vert:n_,depth_frag:i_,distance_vert:s_,distance_frag:r_,equirect_vert:a_,equirect_frag:o_,linedashed_vert:l_,linedashed_frag:c_,meshbasic_vert:u_,meshbasic_frag:h_,meshlambert_vert:f_,meshlambert_frag:d_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:x_,meshphong_vert:__,meshphong_frag:v_,meshphysical_vert:y_,meshphysical_frag:M_,meshtoon_vert:S_,meshtoon_frag:b_,points_vert:T_,points_frag:w_,shadow_vert:E_,shadow_frag:A_,sprite_vert:R_,sprite_frag:C_},vo=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new La(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ai(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:$s});r.uniforms.tEquirect.value=t;let a=new vt(i,r),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Vt),new qr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Lc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qr(1,10,null),this._boxMesh=new vt(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ls||e.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nc(s,e,t){return new vo(s,{minFilter:Qn,generateMipmaps:e,type:ti,colorSpace:Ln,depthBuffer:t})}function ea(s,e,t){return new cn({name:s,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:pn,blending:$s,depthTest:!1,depthWrite:!1})}function ip(s){return ea(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sp(s){return ea(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var I_=256,rp=256,P_=512,Sh=class{constructor(e){this._cubeMapGenerator=new Lc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(go(6/r),16),I_),o=Math.min(2*a,rp),l=2/o,u=2/a,h=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Nc(a,!1,!1),n.texture.minFilter=Vt);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=L_());let f=this._blurMaterial.uniforms;return f.envMap.value=c.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(c.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ls||e.mapping===Ss?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(go(i),rp),P_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function L_(){return ea("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Be={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Wi={basic:{uniforms:Cn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Cn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Cn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Cn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Cn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new qe(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Cn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Cn([Be.points,Be.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Cn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Cn([Be.common,Be.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Cn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Cn([Be.sprite,Be.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Cn([Be.common,Be.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Cn([Be.lights,Be.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Wi.physical={uniforms:Cn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Ic={r:0,b:0,g:0},N_=new Je,wp=new lt;wp.set(-1,0,0,0,1,0,0,0,1);function D_(s,e,t,n,i,r){let a=new qe(0),o=i===!0?0:1,l,u,h=null,c=0,f=null,g=new WeakMap,v=null;function T(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let m=M.mapping;(m===ls||m===Ss||m===Qs||m===ro)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(w):M=e.get(M)}return M}function x(w){let M=w.background,m=g.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(w,m));let p=w.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==p){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;v===null&&(v=new Sh(s)),m.renderTarget=v.fromTexture(M,p,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=p}return m.renderTarget.texture}function d(w){let M=!1,m=T(w);m===null?_(a,o):m&&m.isColor&&(_(m,1),M=!0);let p=s.xr.getEnvironmentBlendMode();p==="additive"?t.buffers.color.setClear(0,0,0,1,r):p==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(w,M){let m=T(M);m&&m.isCubeTexture?(u===void 0&&(u=new vt(new Ai(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:tr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(p,N,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=m,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(wp),u.material.toneMapped=Mt.getTransfer(m.colorSpace)!==Pt,(h!==m||c!==m.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=m,c=m.version,f=s.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new vt(new An(2,2),new cn({name:"BackgroundMaterial",uniforms:tr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(m.colorSpace)!==Pt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||c!==m.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=m,c=m.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,M){w.getRGB(Ic,gh(s)),t.buffers.color.setClear(Ic.r,Ic.g,Ic.b,M,r)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:d,addToRenderList:S,dispose:b}}function U_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(E,F,L,V,U){let R=!1,P=c(E,V,L,F);r!==P&&(r=P,u(r.object)),R=g(E,V,L,U),R&&v(E,V,L,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(R||a)&&(a=!1,b(E,F,L,V),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function u(E){return s.bindVertexArray(E)}function h(E){return s.deleteVertexArray(E)}function c(E,F,L,V){let U=V.wireframe===!0,R=n[F.id];R===void 0&&(R={},n[F.id]=R);let P=E.isInstancedMesh===!0?E.id:0,O=R[P];O===void 0&&(O={},R[P]=O);let H=O[L.id];H===void 0&&(H={},O[L.id]=H);let W=H[U];return W===void 0&&(W=f(l()),H[U]=W),W}function f(E){let F=[],L=[],V=[];for(let U=0;U<t;U++)F[U]=0,L[U]=0,V[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:V,object:E,attributes:{},index:null}}function g(E,F,L,V){let U=r.attributes,R=F.attributes,P=0,O=L.getAttributes();for(let H in O)if(O[H].location>=0){let X=U[H],ie=R[H];if(ie===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(ie=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(ie=E.instanceColor)),X===void 0||X.attribute!==ie||ie&&X.data!==ie.data)return!0;P++}return r.attributesNum!==P||r.index!==V}function v(E,F,L,V){let U={},R=F.attributes,P=0,O=L.getAttributes();for(let H in O)if(O[H].location>=0){let X=R[H];X===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(X=E.instanceColor));let ie={};ie.attribute=X,X&&X.data&&(ie.data=X.data),U[H]=ie,P++}r.attributes=U,r.attributesNum=P,r.index=V}function T(){let E=r.newAttributes;for(let F=0,L=E.length;F<L;F++)E[F]=0}function x(E){d(E,0)}function d(E,F){let L=r.newAttributes,V=r.enabledAttributes,U=r.attributeDivisors;L[E]=1,V[E]===0&&(s.enableVertexAttribArray(E),V[E]=1),U[E]!==F&&(s.vertexAttribDivisor(E,F),U[E]=F)}function S(){let E=r.newAttributes,F=r.enabledAttributes;for(let L=0,V=F.length;L<V;L++)F[L]!==E[L]&&(s.disableVertexAttribArray(L),F[L]=0)}function _(E,F,L,V,U,R,P){P===!0?s.vertexAttribIPointer(E,F,L,U,R):s.vertexAttribPointer(E,F,L,V,U,R)}function b(E,F,L,V){T();let U=V.attributes,R=L.getAttributes(),P=F.defaultAttributeValues;for(let O in R){let H=R[O];if(H.location>=0){let W=U[O];if(W===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),W!==void 0){let X=W.normalized,ie=W.itemSize,de=e.get(W);if(de===void 0)continue;let J=de.buffer,te=de.type,be=de.bytesPerElement,Pe=te===s.INT||te===s.UNSIGNED_INT||W.gpuType===Vl;if(W.isInterleavedBufferAttribute){let ve=W.data,Oe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,it=W.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ne=0;ne<H.locationSize;ne++)d(H.location+ne,ve.meshPerAttribute);E.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ne=0;ne<H.locationSize;ne++)x(H.location+ne);s.bindBuffer(s.ARRAY_BUFFER,J);for(let ne=0;ne<H.locationSize;ne++)_(H.location+ne,ie/H.locationSize,te,X,Oe*be,(it+ie/H.locationSize*ne)*be,Pe)}else{if(W.isInstancedBufferAttribute){for(let ve=0;ve<H.locationSize;ve++)d(H.location+ve,W.meshPerAttribute);E.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ve=0;ve<H.locationSize;ve++)x(H.location+ve);s.bindBuffer(s.ARRAY_BUFFER,J);for(let ve=0;ve<H.locationSize;ve++)_(H.location+ve,ie/H.locationSize,te,X,ie*be,ie/H.locationSize*ve*be,Pe)}}else if(P!==void 0){let X=P[O];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(H.location,X);break;case 3:s.vertexAttrib3fv(H.location,X);break;case 4:s.vertexAttrib4fv(H.location,X);break;default:s.vertexAttrib1fv(H.location,X)}}}}S()}function w(){N();for(let E in n){let F=n[E];for(let L in F){let V=F[L];for(let U in V){let R=V[U];for(let P in R)h(R[P].object),delete R[P];delete V[U]}}delete n[E]}}function M(E){if(n[E.id]===void 0)return;let F=n[E.id];for(let L in F){let V=F[L];for(let U in V){let R=V[U];for(let P in R)h(R[P].object),delete R[P];delete V[U]}}delete n[E.id]}function m(E){for(let F in n){let L=n[F];for(let V in L){let U=L[V];if(U[E.id]===void 0)continue;let R=U[E.id];for(let P in R)h(R[P].object),delete R[P];delete U[E.id]}}}function p(E){for(let F in n){let L=n[F],V=E.isInstancedMesh===!0?E.id:0,U=L[V];if(U!==void 0){for(let R in U){let P=U[R];for(let O in P)h(P[O].object),delete P[O];delete U[R]}delete L[V],Object.keys(L).length===0&&delete n[F]}}}function N(){C(),a=!0,r!==i&&(r=i,u(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:p,releaseStatesOfProgram:m,initAttributes:T,enableAttribute:x,disableUnusedAttributes:S}}function F_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function O_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(m){return!(m!==Gn&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let p=m===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Vn&&m!==Un&&!p&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(Ke("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:c,maxTextures:g,maxVertexTextures:v,maxTextureSize:T,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:b,maxSamples:w,samples:M}}function B_(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Si,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){let g=c.length!==0||f||n!==0||i;return i=f,n=c.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){t=h(c,f,0)},this.setState=function(c,f,g){let v=c.clippingPlanes,T=c.clipIntersection,x=c.clipShadows,d=s.get(c);if(!i||v===null||v.length===0||r&&!x)r?h(null):u();else{let S=r?0:n,_=S*4,b=d.clippingState||null;l.value=b,b=h(v,f,_,g);for(let w=0;w!==_;++w)b[w]=t[w];d.clippingState=b,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=S}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(c,f,g,v){let T=c!==null?c.length:0,x=null;if(T!==0){if(x=l.value,v!==!0||x===null){let d=g+T*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<d)&&(x=new Float32Array(d));for(let _=0,b=g;_!==T;++_,b+=4)a.copy(c[_]).applyMatrix4(S,o),a.normal.toArray(x,b),x[b+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}var ap=256,z_=3,k_=20,Ep=256,Ap=16,H_=3,V_=new K,G_=new qe,Qr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=V_}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,v=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(G_));let x=new qr(n,i,h);return x.position.copy(o),x.update(l,e),l.autoClear=c,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=v,e.background=T,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ap,go(e))}_fromTexture(e,t){e.mapping===ls||e.mapping===Ss?this._setSize(e.image.length===0?ap:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nc(e,!1,!1),n=Math.log2(e)-z_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=W_(),this._integrationMaterial=X_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ap);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-H_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ep*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=q_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function W_(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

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
	`)}function X_(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ap}},`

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
	`)}function q_(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k_}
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
	`)}function Y_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Qs||g===ro)if(e.has(f)){let v=e.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let T=new vo(v.height);return T.fromEquirectangularTexture(s,f),e.set(f,T),f.addEventListener("dispose",u),o(T.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,v=g===Qs||g===ro,T=g===ls||g===Ss;if(v||T){let x=t.get(f),d=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new Qr(s)),x=v?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let S=f.image;return v&&S&&S.height>0||T&&S&&l(S)?(n===null&&(n=new Qr(s)),x=v?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function o(f,g){return g===Qs?f.mapping=ls:g===ro&&(f.mapping=Ss),f}function l(f){let g=0,v=6;for(let T=0;T<v;T++)f[T]!==void 0&&g++;return g===v}function u(f){let g=f.target;g.removeEventListener("dispose",u);let v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function h(f){let g=f.target;g.removeEventListener("dispose",h);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:c}}function Z_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&li("WebGLRenderer: "+n+" extension not supported."),i}}}function K_(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(v=>delete i[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",o),delete i[v.id],a.unregister(v);let T=r.get(v);T&&(e.remove(T),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(v,T){return i[T.id]!==void 0||(T.addEventListener("dispose",o),i[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function h(v){let T=v.attributes;for(let x in T)e.update(T[x],s.ARRAY_BUFFER)}function c(v){let T=v.index,x=v.attributes.position,d=0;if(x===void 0)return;let S=T!==null?T.count:x.count-1,_=x.count>=65535?Dr:Nr,b=new _(Math.ceil(S/3)*6,1),w=b.array;if(T!==null){let m=T.array;d=T.version;for(let p=0,N=0;p<S;p+=3){let C=m[p+0],E=m[p+1],F=m[p+2];w[N++]=C,w[N++]=E,w[N++]=E,w[N++]=F,w[N++]=F,w[N++]=C}}else{d=x.version;for(let m=0,p=0;m<S;m+=3){let N=m+0,C=m+1,E=m+2;w[p++]=N,w[p++]=C,w[p++]=C,w[p++]=E,w[p++]=E,w[p++]=N}}b.version=d;let M=r.get(v);M&&e.remove(M),r.set(v,b)}function f(v){let T=r.get(v);if(T){let x=v.index;x!==null&&T.version<x.version&&c(v)}else c(v);return r.get(v)}function g(){for(let v in i){let T=i[v].deref();T!==void 0&&l(T)}}return{get:u,update:h,getWireframeAttribute:f,dispose:g}}function J_(s,e,t){let n;function i(c){n=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,f){s.drawElements(n,f,r,c*a),t.update(f,n,1)}function u(c,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,c*a,g),t.update(f,n,g))}function h(c,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,c,0,g);let T=0;for(let x=0;x<g;x++)T+=f[x];t.update(T,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function $_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function j_(s,e,t){let n=new WeakMap,i=new Et;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==c){let N=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],_=0;g===!0&&(_=1),v===!0&&(_=2),T===!0&&(_=3);let b=o.attributes.position.count*_,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*w*4*c),m=new Gs(M,b,w,c);m.type=Un,m.needsUpdate=!0;let p=_*4;for(let C=0;C<c;C++){let E=x[C],F=d[C],L=S[C],V=b*w*4*C;for(let U=0;U<E.count;U++){let R=U*p;g===!0&&(i.fromBufferAttribute(E,U),M[V+R+0]=i.x,M[V+R+1]=i.y,M[V+R+2]=i.z,M[V+R+3]=0),v===!0&&(i.fromBufferAttribute(F,U),M[V+R+4]=i.x,M[V+R+5]=i.y,M[V+R+6]=i.z,M[V+R+7]=0),T===!0&&(i.fromBufferAttribute(L,U),M[V+R+8]=i.x,M[V+R+9]=i.y,M[V+R+10]=i.z,M[V+R+11]=L.itemSize===4?i.w:1)}}f={count:c,texture:m,size:new Se(b,w)},n.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let T=0;T<u.length;T++)g+=u[T];let v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",u)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Q_(s,e,t,n,i){let r=new WeakMap;function a(u){let h=i.render.frame,c=u.geometry,f=e.get(u,c);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==h&&(t.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let g=u.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return f}function o(){r=new WeakMap}function l(u){let h=u.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ev={[qu]:"LINEAR_TONE_MAPPING",[Yu]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[Ku]:"ACES_FILMIC_TONE_MAPPING",[$u]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[Ju]:"CUSTOM_TONE_MAPPING"};function tv(s,e,t,n,i,r){let a=new Nn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,h=new wt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let c=new Al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new vt(h,c),g=new as(-1,1,1,-1,0,1),v=null,T=null,x=!1,d,S=null,_=[],b=!1,w=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let p=0;p<_.length;p++){let N=_[p];N.setSize&&N.setSize(M,m)}},this.setEffects=function(M){_=M,b=_.length>0&&_[0].isRenderPass===!0;let m=a.width,p=a.height;_.length>0&&o===null&&(o=new Nn(m,p,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(m,p,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let N=i===!0&&_.some(C=>C.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&u===null&&(u=new Ei(m,p),r===!0&&(u.format=Hi,u.type=er)),a.dispose(),a.depthTexture=N?u:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let C=0;C<_.length;C++){let E=_[C];E.setSize&&E.setSize(m,p),N&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(u)}},this.begin=function(M,m){if(x||M.toneMapping===hi&&_.length===0)return!1;if(S=m,m!==null){let p=m.width,N=m.height;(a.width!==p||a.height!==N)&&this.setSize(p,N)}return b===!1&&M.setRenderTarget(a),d=M.toneMapping,M.toneMapping=hi,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=d,x=!0;let m=performance.now(),p=(m-w)/1e3;w=m;let N=a,C=o;for(let E=0;E<_.length;E++){let F=_[E];F.enabled!==!1&&(F.render(M,C,N,p),F.needsSwap!==!1&&(N=C,C=C===o?l:o))}if(v!==M.outputColorSpace||T!==M.toneMapping){v=M.outputColorSpace,T=M.toneMapping,c.defines={},Mt.getTransfer(v)===Pt&&(c.defines.SRGB_TRANSFER="");let E=ev[T];E&&(c.defines[E]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(S),M.render(f,g),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h.dispose(),c.dispose()}}var Rp=new nn,Cp=new Ei(1,1),Ip=new Na(1),Pp=new Gs,Lp=new gl,Np=new La,op=[],lp=[],cp=new Float32Array(16),up=new Float32Array(9),hp=new Float32Array(4);function ta(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=op[i];if(r===void 0&&(r=new Float32Array(i),op[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function gn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Uc(s,e){let t=lp[e];t===void 0&&(t=new Int32Array(e),lp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function nv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function iv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2fv(this.addr,e),gn(t,e)}}function sv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;s.uniform3fv(this.addr,e),gn(t,e)}}function rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4fv(this.addr,e),gn(t,e)}}function av(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;hp.set(n),s.uniformMatrix2fv(this.addr,!1,hp),gn(t,n)}}function ov(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;up.set(n),s.uniformMatrix3fv(this.addr,!1,up),gn(t,n)}}function lv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;cp.set(n),s.uniformMatrix4fv(this.addr,!1,cp),gn(t,n)}}function cv(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2iv(this.addr,e),gn(t,e)}}function hv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3iv(this.addr,e),gn(t,e)}}function fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4iv(this.addr,e),gn(t,e)}}function dv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function pv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2uiv(this.addr,e),gn(t,e)}}function mv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3uiv(this.addr,e),gn(t,e)}}function gv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4uiv(this.addr,e),gn(t,e)}}function Fc(s){return s.version===0&&(s.compareFunction=ch,s.needsUpdate=!0),s}function xv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Fc(Cp):r=Rp,t.setTexture2D(e||r,i)}function _v(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Lp,i)}function vv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Fc(Ip):r=Np,t.setTextureCube(e||r,i)}function yv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Pp,i)}function Mv(s){switch(s){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return av;case 35675:return ov;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return uv;case 35668:case 35672:return hv;case 35669:case 35673:return fv;case 5125:return dv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}function Sv(s,e){s.uniform1fv(this.addr,e)}function bv(s,e){let t=ta(e,this.size,2);s.uniform2fv(this.addr,t)}function Tv(s,e){let t=ta(e,this.size,3);s.uniform3fv(this.addr,t)}function wv(s,e){let t=ta(e,this.size,4);s.uniform4fv(this.addr,t)}function Ev(s,e){let t=ta(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Av(s,e){let t=ta(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Rv(s,e){let t=ta(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Cv(s,e){s.uniform1iv(this.addr,e)}function Iv(s,e){s.uniform2iv(this.addr,e)}function Pv(s,e){s.uniform3iv(this.addr,e)}function Lv(s,e){s.uniform4iv(this.addr,e)}function Nv(s,e){s.uniform1uiv(this.addr,e)}function Dv(s,e){s.uniform2uiv(this.addr,e)}function Uv(s,e){s.uniform3uiv(this.addr,e)}function Fv(s,e){s.uniform4uiv(this.addr,e)}function Ov(s,e,t){let n=this.cache,i=e.length,r=Uc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Fc(Cp):a=Rp;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Bv(s,e,t){let n=this.cache,i=e.length,r=Uc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Lp,r[a])}function zv(s,e,t){let n=this.cache,i=e.length,r=Uc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Fc(Ip):a=Np;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function kv(s,e,t){let n=this.cache,i=e.length,r=Uc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Pp,r[a])}function Hv(s){switch(s){case 5126:return Sv;case 35664:return bv;case 35665:return Tv;case 35666:return wv;case 35674:return Ev;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Iv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Nv;case 36294:return Dv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return kv}}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mv(t.type)}},Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hv(t.type)}},wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function fp(s,e){s.seq.push(e),s.map[e.id]=e}function Vv(s,e,t){let n=s.name,i=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),a=yh.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===i){fp(t,u===void 0?new bh(o,s,e):new Th(o,s,e));break}else{let c=t.map[o];c===void 0&&(c=new wh(o),fp(t,c)),t=c}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Vv(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function dp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Gv=37297,Wv=0;function Xv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var pp=new lt;function qv(s){Mt._getMatrix(pp,Mt.workingColorSpace,s);let e=`mat3( ${pp.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(s)){case ba:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function mp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Xv(s.getShaderSource(e),o)}else return r}function Yv(s,e){let t=qv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zv={[qu]:"Linear",[Yu]:"Reinhard",[Zu]:"Cineon",[Ku]:"ACESFilmic",[$u]:"AgX",[ju]:"Neutral",[Ju]:"Custom"};function Kv(s,e){let t=Zv[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pc=new K;function Jv(){Mt.getLuminanceCoefficients(Pc);let s=Pc.x.toFixed(4),e=Pc.y.toFixed(4),t=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function jv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function _o(s){return s!==""}function gp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(s){return s.replace(ey,ty)}function ty(s,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eh(t)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(s){return s.replace(ny,iy)}function iy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var sy={[io]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function ry(s){return sy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ay={[Ss]:"ENVMAP_MODE_REFRACTION"};function oy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ay[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ly={[Xu]:"ENVMAP_BLENDING_MULTIPLY",[Cd]:"ENVMAP_BLENDING_MIX",[Id]:"ENVMAP_BLENDING_ADD"};function cy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ly[s.combine]||"ENVMAP_BLENDING_NONE"}function uy(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ry(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=oy(t),c=cy(t),f=$v(t),g=jv(r),v=i.createProgram(),T,x,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_o).join(`
`),T.length>0&&(T+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_o).join(`
`),x.length>0&&(x+=`
`)):(T=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),x=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?dt.tonemapping_pars_fragment:"",t.toneMapping!==hi?Kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Yv("linearToOutputTexel",t.outputColorSpace),Jv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),a=Eh(a),a=gp(a,t),a=xp(a,t),o=Eh(o),o=gp(o,t),o=xp(o,t),a=_p(a),o=_p(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,x=["#define varying in",t.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=d+T+a,_=d+x+o,b=dp(i,i.VERTEX_SHADER,S),w=dp(i,i.FRAGMENT_SHADER,_);i.attachShader(v,b),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function M(C){if(s.debug.checkShaderErrors){let E=i.getProgramInfoLog(v)||"",F=i.getShaderInfoLog(b)||"",L=i.getShaderInfoLog(w)||"",V=E.trim(),U=F.trim(),R=L.trim(),P=!0,O=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,b,w);else{let H=mp(i,b,"vertex"),W=mp(i,w,"fragment");nt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+H+`
`+W)}else V!==""?Ke("WebGLProgram: Program Info Log:",V):(U===""||R==="")&&(O=!1);O&&(C.diagnostics={runnable:P,programLog:V,vertexShader:{log:U,prefix:T},fragmentShader:{log:R,prefix:x}})}i.deleteShader(b),i.deleteShader(w),m=new jr(i,v),p=Qv(i,v)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let p;this.getAttributes=function(){return p===void 0&&M(this),p};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(v,Gv)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}var hy=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rh(e),t.set(e,n)),n}},Rh=class{constructor(e){this.id=hy++,this.code=e,this.usedTimes=0}};function fy(s){return s===bs||s===ho||s===fo}function dy(s,e,t,n,i,r){let a=new wa,o=new Ah,l=new Set,u=[],h=new Map,c=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function v(m,p,N,C,E,F){let L=C.fog,V=E.geometry,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,R=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,P=e.get(m.envMap||U,R),O=f[m.type],H=n.precision;m.precision!==null&&(H=n.getMaxPrecision(m.precision),H!==m.precision&&Ke("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead."));let W=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,X=W!==void 0?W.length:0,ie=0;V.morphAttributes.position!==void 0&&(ie=1),V.morphAttributes.normal!==void 0&&(ie=2),V.morphAttributes.color!==void 0&&(ie=3);let de,J,te,be;if(O){let Ee=Wi[O];de=Ee.vertexShader,J=Ee.fragmentShader}else{de=m.vertexShader,J=m.fragmentShader;let Ee=o.getVertexShaderStage(m),je=o.getFragmentShaderStage(m);o.update(m,Ee,je),te=Ee.id,be=je.id}let Pe=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),Oe=E.isInstancedMesh===!0,it=E.isBatchedMesh===!0,ne=!!m.map,xe=!!m.matcap,De=!!P,Q=De&&P.isPMREMTexture===!0,ce=!!m.aoMap,ue=!!m.lightMap,Ue=!!m.bumpMap&&m.wireframe===!1,me=!!m.normalMap,Qe=!!m.displacementMap,Ge=!!m.emissiveMap,ht=!!m.metalnessMap,ct=!!m.roughnessMap,ze=m.anisotropy>0,Y=m.clearcoat>0,gt=m.diffuseRoughness>0,We=m.dispersion>0,Ct=m.retroreflectivity>0,ye=m.iridescence>0,Dt=m.sheen>0,Ye=m.transmission>0,$e=ze&&!!m.anisotropyMap,z=Y&&!!m.clearcoatMap,I=Y&&!!m.clearcoatNormalMap,$=Y&&!!m.clearcoatRoughnessMap,ae=gt&&!!m.diffuseRoughnessMap,oe=ye&&!!m.iridescenceMap,we=ye&&!!m.iridescenceThicknessMap,Re=Dt&&!!m.sheenColorMap,se=Dt&&!!m.sheenRoughnessMap,re=!!m.specularMap,Ce=!!m.specularColorMap,Fe=!!m.specularIntensityMap,q=Ye&&!!m.transmissionMap,j=Ye&&!!m.thicknessMap,fe=!!m.gradientMap,ge=!!m.alphaMap,Le=m.alphaTest>0,Te=!!m.alphaHash,et=!!m.extensions,le=hi;m.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(le=s.toneMapping);let at=Q?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ve={shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:de,fragmentShader:J,defines:m.defines,customVertexShaderID:te,customFragmentShaderID:be,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:it,batchingColor:it&&E._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&E.instanceColor!==null,instancingMorph:Oe&&E.morphTexture!==null,outputColorSpace:Pe===null?s.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ne,matcap:xe,envMap:De,envMapMode:De&&P.mapping,envMapPMREM:Q,envMapMaxLod:Q?at.length-1:null,envMapSize:Q?at[0].width:null,aoMap:ce,lightMap:ue,bumpMap:Ue,normalMap:me,displacementMap:Qe,emissiveMap:Ge,normalMapObjectSpace:me&&m.normalMapType===Ud,normalMapTangentSpace:me&&m.normalMapType===Ac,packedNormalMap:me&&m.normalMapType===Ac&&fy(m.normalMap.format),metalnessMap:ht,roughnessMap:ct,anisotropy:ze,anisotropyMap:$e,clearcoat:Y,clearcoatMap:z,clearcoatNormalMap:I,clearcoatRoughnessMap:$,diffuseRoughness:gt,diffuseRoughnessMap:ae,dispersion:We,retroreflection:Ct,iridescence:ye,iridescenceMap:oe,iridescenceThicknessMap:we,sheen:Dt,sheenColorMap:Re,sheenRoughnessMap:se,specularMap:re,specularColorMap:Ce,specularIntensityMap:Fe,transmission:Ye,transmissionMap:q,thicknessMap:j,gradientMap:fe,opaque:m.transparent===!1&&m.blending===Zr&&m.alphaToCoverage===!1,alphaMap:ge,alphaTest:Le,alphaHash:Te,combine:m.combine,mapUv:ne&&g(m.map.channel),aoMapUv:ce&&g(m.aoMap.channel),lightMapUv:ue&&g(m.lightMap.channel),bumpMapUv:Ue&&g(m.bumpMap.channel),normalMapUv:me&&g(m.normalMap.channel),displacementMapUv:Qe&&g(m.displacementMap.channel),emissiveMapUv:Ge&&g(m.emissiveMap.channel),metalnessMapUv:ht&&g(m.metalnessMap.channel),roughnessMapUv:ct&&g(m.roughnessMap.channel),anisotropyMapUv:$e&&g(m.anisotropyMap.channel),clearcoatMapUv:z&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:I&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:we&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:se&&g(m.sheenRoughnessMap.channel),specularMapUv:re&&g(m.specularMap.channel),specularColorMapUv:Ce&&g(m.specularColorMap.channel),specularIntensityMapUv:Fe&&g(m.specularIntensityMap.channel),transmissionMapUv:q&&g(m.transmissionMap.channel),thicknessMapUv:j&&g(m.thicknessMap.channel),alphaMapUv:ge&&g(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(me||ze),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!V.attributes.uv&&(ne||ge),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&me===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ve,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ie,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:ne&&m.map.isVideoTexture===!0&&Mt.getTransfer(m.map.colorSpace)===Pt,decodeVideoTextureEmissive:Ge&&m.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(m.emissiveMap.colorSpace)===Pt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Lt,flipSided:m.side===pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:et&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&m.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function T(m){let p=[];if(m.shaderID?p.push(m.shaderID):(p.push(m.customVertexShaderID),p.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)p.push(N),p.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(x(p,m),d(p,m)),p.push(m.customProgramCacheKey),p.join()}function x(m,p){m.push(p.precision),m.push(p.outputColorSpace),m.push(p.envMapMode),m.push(p.envMapPMREM),m.push(p.envMapMaxLod),m.push(p.envMapSize),m.push(p.mapUv),m.push(p.alphaMapUv),m.push(p.lightMapUv),m.push(p.aoMapUv),m.push(p.bumpMapUv),m.push(p.normalMapUv),m.push(p.displacementMapUv),m.push(p.emissiveMapUv),m.push(p.metalnessMapUv),m.push(p.roughnessMapUv),m.push(p.anisotropyMapUv),m.push(p.clearcoatMapUv),m.push(p.clearcoatNormalMapUv),m.push(p.clearcoatRoughnessMapUv),m.push(p.diffuseRoughnessMapUv),m.push(p.iridescenceMapUv),m.push(p.iridescenceThicknessMapUv),m.push(p.sheenColorMapUv),m.push(p.sheenRoughnessMapUv),m.push(p.specularMapUv),m.push(p.specularColorMapUv),m.push(p.specularIntensityMapUv),m.push(p.transmissionMapUv),m.push(p.thicknessMapUv),m.push(p.combine),m.push(p.fogExp2),m.push(p.sizeAttenuation),m.push(p.morphTargetsCount),m.push(p.numSunLights),m.push(p.numDirLights),m.push(p.numPointLights),m.push(p.numSpotLights),m.push(p.numSpotLightMaps),m.push(p.numHemiLights),m.push(p.numRectAreaLights),m.push(p.numSunLightShadows),m.push(p.numDirLightShadows),m.push(p.numPointLightShadows),m.push(p.numSpotLightShadows),m.push(p.numSpotLightShadowsWithMaps),m.push(p.numLightProbeGrids),m.push(p.shadowMapType),m.push(p.toneMapping),m.push(p.numClippingPlanes),m.push(p.numClipIntersection),m.push(p.depthPacking)}function d(m,p){a.disableAll(),p.instancing&&a.enable(0),p.instancingColor&&a.enable(1),p.instancingMorph&&a.enable(2),p.matcap&&a.enable(3),p.envMap&&a.enable(4),p.normalMapObjectSpace&&a.enable(5),p.normalMapTangentSpace&&a.enable(6),p.clearcoat&&a.enable(7),p.iridescence&&a.enable(8),p.alphaTest&&a.enable(9),p.vertexColors&&a.enable(10),p.vertexAlphas&&a.enable(11),p.vertexUv1s&&a.enable(12),p.vertexUv2s&&a.enable(13),p.vertexUv3s&&a.enable(14),p.vertexTangents&&a.enable(15),p.anisotropy&&a.enable(16),p.alphaHash&&a.enable(17),p.batching&&a.enable(18),p.dispersion&&a.enable(19),p.retroreflection&&a.enable(24),p.diffuseRoughness&&a.enable(25),p.batchingColor&&a.enable(20),p.gradientMap&&a.enable(21),p.packedNormalMap&&a.enable(22),p.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),p.fog&&a.enable(0),p.useFog&&a.enable(1),p.flatShading&&a.enable(2),p.logarithmicDepthBuffer&&a.enable(3),p.reversedDepthBuffer&&a.enable(4),p.skinning&&a.enable(5),p.morphTargets&&a.enable(6),p.morphNormals&&a.enable(7),p.morphColors&&a.enable(8),p.premultipliedAlpha&&a.enable(9),p.shadowMapEnabled&&a.enable(10),p.doubleSided&&a.enable(11),p.flipSided&&a.enable(12),p.useDepthPacking&&a.enable(13),p.dithering&&a.enable(14),p.transmission&&a.enable(15),p.sheen&&a.enable(16),p.opaque&&a.enable(17),p.pointsUvs&&a.enable(18),p.decodeVideoTexture&&a.enable(19),p.decodeVideoTextureEmissive&&a.enable(20),p.alphaToCoverage&&a.enable(21),p.numLightProbeGrids>0&&a.enable(22),p.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let p=f[m.type],N;if(p){let C=Wi[p];N=jd.clone(C.uniforms)}else N=m.uniforms;return N}function _(m,p){let N=h.get(p);return N!==void 0?++N.usedTimes:(N=new uy(s,p,m,i),u.push(N),h.set(p,N)),N}function b(m){if(--m.usedTimes===0){let p=u.indexOf(m);u[p]=u[u.length-1],u.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:T,getUniforms:S,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:M}}function py(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function my(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function yp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Mp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,v,T,x,d){let S=s[e];return S===void 0?(S={id:f.id,object:f,geometry:g,material:v,materialVariant:a(f),groupOrder:T,renderOrder:f.renderOrder,z:x,group:d},s[e]=S):(S.id=f.id,S.object=f,S.geometry=g,S.material=v,S.materialVariant=a(f),S.groupOrder=T,S.renderOrder=f.renderOrder,S.z=x,S.group=d),e++,S}function l(f,g,v,T,x,d,S){S.reversedDepth===!0&&(x=-x);let _=o(f,g,v,T,x,d);v.transmission>0?n.push(_):v.transparent===!0?i.push(_):t.push(_)}function u(f,g,v,T,x,d){let S=o(f,g,v,T,x,d);v.transmission>0?n.unshift(S):v.transparent===!0?i.unshift(S):t.unshift(S)}function h(f,g){t.length>1&&t.sort(f||my),n.length>1&&n.sort(g||yp),i.length>1&&i.sort(g||yp)}function c(){for(let f=e,g=s.length;f<g;f++){let v=s[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:u,finish:c,sort:h}}function gy(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Mp,s.set(n,[a])):i>=r.length?(a=new Mp,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function xy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new qe};break;case"SpotLight":t={position:new K,direction:new K,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new K,halfWidth:new K,halfHeight:new K};break}return s[e.id]=t,t}}}function _y(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var vy=0;function yy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function My(s){let e=new xy,t=_y(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,r=new Je,a=new Je;function o(u){let h=0,c=0,f=0,g=0,v=0,T=0,x=0,d=0,S=0,_=0,b=0,w=0,M=0,m=0,p=0,N=0;u.sort(yy);for(let E=0,F=u.length;E<F;E++){let L=u[E],V=L.color,U=L.intensity,R=L.distance,P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bs?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*U,c+=V.g*U,f+=V.b*U;else if(L.isSunLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,W=t.get(L);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[v]=W,n.sunShadowMap[v]=P;let X=H.getViewportCount();for(let ie=0;ie<X;ie++)n.sunShadowMatrix[T+ie]=H.getMatrix(ie),n.sunShadowCascade[T+ie]=H._cascadeData[ie];T+=X,v++}n.sun[g]=O,g++}else if(L.isDirectionalLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,W=t.get(L);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,n.directionalShadow[x]=W,n.directionalShadowMap[x]=P,n.directionalShadowMatrix[x]=L.shadow.matrix,w++}n.directional[x]=O,x++}else if(L.isSpotLight){let O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(V).multiplyScalar(U),O.distance=R,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,n.spot[S]=O;let H=L.shadow;if(L.map&&(n.spotLightMap[p]=L.map,p++,H.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[S]=H.matrix,L.castShadow){let W=t.get(L);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,n.spotShadow[S]=W,n.spotShadowMap[S]=P,m++}S++}else if(L.isRectAreaLight){let O=e.get(L);O.color.copy(V).multiplyScalar(U),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),n.rectArea[_]=O,_++}else if(L.isPointLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){let H=L.shadow,W=t.get(L);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,n.pointShadow[d]=W,n.pointShadowMap[d]=P,n.pointShadowMatrix[d]=L.shadow.matrix,M++}n.point[d]=O,d++}else if(L.isHemisphereLight){let O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(U),O.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[b]=O,b++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=c,n.ambient[2]=f;let C=n.hash;(C.sunLength!==g||C.directionalLength!==x||C.pointLength!==d||C.spotLength!==S||C.rectAreaLength!==_||C.hemiLength!==b||C.numSunShadows!==v||C.numDirectionalShadows!==w||C.numPointShadows!==M||C.numSpotShadows!==m||C.numSpotMaps!==p)&&(n.sun.length=g,n.directional.length=x,n.spot.length=S,n.rectArea.length=_,n.point.length=d,n.hemi.length=b,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+p-N,n.spotLightMap.length=p,n.numSpotLightShadowsWithMaps=N,C.sunLength=g,C.directionalLength=x,C.pointLength=d,C.spotLength=S,C.rectAreaLength=_,C.hemiLength=b,C.numSunShadows=v,C.numDirectionalShadows=w,C.numPointShadows=M,C.numSpotShadows=m,C.numSpotMaps=p,n.version=vy++)}function l(u,h){let c=0,f=0,g=0,v=0,T=0,x=0,d=h.matrixWorldInverse;for(let S=0,_=u.length;S<_;S++){let b=u[S];if(b.isSunLight){let w=n.sun[c];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(d),c++}else if(b.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(d),f++}else if(b.isSpotLight){let w=n.spot[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(d),v++}else if(b.isRectAreaLight){let w=n.rectArea[T];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),T++}else if(b.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(d),g++}else if(b.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(d),x++}}}return{setup:o,setupView:l,state:n}}function Sp(s){let e=new My(s),t=[],n=[],i=[];function r(c){h.camera=c,t.length=0,n.length=0,i.length=0}function a(c){c.isLightProbeGrid?i.push(c):t.push(c)}function o(c){n.push(c)}function l(){e.setup(t),i.sort((c,f)=>c.priority-f.priority||c.id-f.id)}function u(c){e.setupView(t,c)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function Sy(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Sp(s),e.set(i,[o])):r>=a.length?(o=new Sp(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var by=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ty=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wy=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Ey=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],bp=new Je,xo=new K,Mh=new K;function Ay(s,e,t){let n=new ys,i=new Se,r=new Se,a=new Et,o=new Rl,l=new Cl,u={},h=t.maxTextureSize,c={[Hn]:pn,[pn]:Hn,[Lt]:Lt},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:by,fragmentShader:Ty}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let v=new wt;v.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new vt(v,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let d=this.type;this.render=function(M,m,p){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===fd&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io);let N=s.getRenderTarget(),C=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),F=s.state;F.setBlending($s),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=d!==this.type;L&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(U=>U.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,U=M.length;V<U;V++){let R=M[V],P=R.shadow;if(P===void 0){Ke("WebGLShadowMap:",R,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);let O=P.getFrameExtents();i.multiply(O),r.copy(P.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/O.x),i.x=r.x*O.x,P.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/O.y),i.y=r.y*O.y,P.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(P.camera._reversedDepth=H,P.map===null||L===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Yr){if(R.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Nn(i.x,i.y,{format:bs,type:ti,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),P.map.texture.name=R.name+".shadowMap",P.map.depthTexture=new Ei(i.x,i.y,Un),P.map.depthTexture.name=R.name+".shadowMapDepth",P.map.depthTexture.format=Oi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ut,P.map.depthTexture.magFilter=Ut}else R.isPointLight?(P.map=new vo(i.x),P.map.depthTexture=new Na(i.x,ei)):(P.map=new Nn(i.x,i.y),P.map.depthTexture=new Ei(i.x,i.y,ei)),P.map.depthTexture.name=R.name+".shadowMap",P.map.depthTexture.format=Oi,this.type===io?(P.map.depthTexture.compareFunction=H?lh:mo,P.map.depthTexture.minFilter=Vt,P.map.depthTexture.magFilter=Vt):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ut,P.map.depthTexture.magFilter=Ut);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==i.x||P.map.height!==i.y)&&P.map.setSize(i.x,i.y);let W=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();R.isPointLight!==!0&&P.updateMatrices(R,p);let X=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:p.layers;for(let ie=0;ie<W;ie++){let de=P.getCamera(ie);if(R.isPointLight){let J=P.camera,te=P.matrix,be=R.distance||J.far;be!==J.far&&(J.far=be,J.updateProjectionMatrix()),xo.setFromMatrixPosition(R.matrixWorld),J.position.copy(xo),Mh.copy(J.position),Mh.add(wy[ie]),J.up.copy(Ey[ie]),J.lookAt(Mh),J.updateMatrixWorld(),te.makeTranslation(-xo.x,-xo.y,-xo.z),bp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),P._frustum.setFromProjectionMatrix(bp,J.coordinateSystem,J.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)s.setRenderTarget(P.map,ie),s.clear();else{ie===0&&(s.setRenderTarget(P.map),s.clear());let J=P.getViewport(ie);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}n=P.getFrustum(ie),b(m,p,de,R,X,this.type)}P.isPointLightShadow!==!0&&this.type===Yr&&S(P,p),P.needsUpdate=!1}d=this.type,x.needsUpdate=!1,s.setRenderTarget(N,C,E)};function S(M,m){let p=e.update(T);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new Nn(i.x,i.y,{format:bs,type:ti}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(m,null,p,f,T,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(m,null,p,g,T,null)}function _(M,m,p,N){let C=null,E=p.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)C=E;else if(C=p.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=C.uuid,L=m.uuid,V=u[F];V===void 0&&(V={},u[F]=V);let U=V[L];U===void 0&&(U=C.clone(),V[L]=U,m.addEventListener("dispose",w)),C=U}if(C.visible=m.visible,C.wireframe=m.wireframe,N===Yr?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:c[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,p.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=s.properties.get(C);F.light=p}return C}function b(M,m,p,N,C,E){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===Yr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,M.matrixWorld);let V=e.update(M),U=M.material;if(Array.isArray(U)){let R=V.groups;for(let P=0,O=R.length;P<O;P++){let H=R[P],W=U[H.materialIndex];if(W&&W.visible){let X=_(M,W,N,E);M.onBeforeShadow(s,M,m,p,V,X,H),s.renderBufferDirect(p,null,V,X,M,H),M.onAfterShadow(s,M,m,p,V,X,H)}}}else if(U.visible){let R=_(M,U,N,E);M.onBeforeShadow(s,M,m,p,V,R,null),s.renderBufferDirect(p,null,V,R,M,null),M.onAfterShadow(s,M,m,p,V,R,null)}}let L=M.children;for(let V=0,U=L.length;V<U;V++)b(L[V],m,p,N,C,E)}function w(M){M.target.removeEventListener("dispose",w);for(let p in u){let N=u[p],C=M.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function Ry(s,e){function t(){let q=!1,j=new Et,fe=null,ge=new Et(0,0,0,0);return{setMask:function(Le){fe!==Le&&!q&&(s.colorMask(Le,Le,Le,Le),fe=Le)},setLocked:function(Le){q=Le},setClear:function(Le,Te,et,le,at){at===!0&&(Le*=le,Te*=le,et*=le),j.set(Le,Te,et,le),ge.equals(j)===!1&&(s.clearColor(Le,Te,et,le),ge.copy(j))},reset:function(){q=!1,fe=null,ge.set(-1,0,0,0)}}}function n(){let q=!1,j=!1,fe=null,ge=null,Le=null;return{setReversed:function(Te){if(j!==Te){let et=e.get("EXT_clip_control");Te?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),j=Te;let le=Le;Le=null,this.setClear(le)}},getReversed:function(){return j},setTest:function(Te){Te?ve(s.DEPTH_TEST):Oe(s.DEPTH_TEST)},setMask:function(Te){fe!==Te&&!q&&(s.depthMask(Te),fe=Te)},setFunc:function(Te){if(j&&(Te=qd[Te]),ge!==Te){switch(Te){case ol:s.depthFunc(s.NEVER);break;case ll:s.depthFunc(s.ALWAYS);break;case cl:s.depthFunc(s.LESS);break;case Er:s.depthFunc(s.LEQUAL);break;case ul:s.depthFunc(s.EQUAL);break;case hl:s.depthFunc(s.GEQUAL);break;case fl:s.depthFunc(s.GREATER);break;case dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=Te}},setLocked:function(Te){q=Te},setClear:function(Te){Le!==Te&&(Le=Te,j&&(Te=1-Te),s.clearDepth(Te))},reset:function(){q=!1,fe=null,ge=null,Le=null,j=!1}}}function i(){let q=!1,j=null,fe=null,ge=null,Le=null,Te=null,et=null,le=null,at=null;return{setTest:function(Ve){q||(Ve?ve(s.STENCIL_TEST):Oe(s.STENCIL_TEST))},setMask:function(Ve){j!==Ve&&!q&&(s.stencilMask(Ve),j=Ve)},setFunc:function(Ve,Ee,je){(fe!==Ve||ge!==Ee||Le!==je)&&(s.stencilFunc(Ve,Ee,je),fe=Ve,ge=Ee,Le=je)},setOp:function(Ve,Ee,je){(Te!==Ve||et!==Ee||le!==je)&&(s.stencilOp(Ve,Ee,je),Te=Ve,et=Ee,le=je)},setLocked:function(Ve){q=Ve},setClear:function(Ve){at!==Ve&&(s.clearStencil(Ve),at=Ve)},reset:function(){q=!1,j=null,fe=null,ge=null,Le=null,Te=null,et=null,le=null,at=null}}}let r=new t,a=new n,o=new i,l={},u=new WeakMap,h={},c={},f={},g=new WeakMap,v=[],T=null,x=!1,d=null,S=null,_=null,b=null,w=null,M=null,m=null,p=new qe(0,0,0),N=0,C=!1,E=null,F=null,L=null,V=null,U=null,R=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(H)[1]),P=O>=1):H.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),P=O>=2);let W=null,X={},ie=s.getParameter(s.SCISSOR_BOX),de=s.getParameter(s.VIEWPORT),J=new Et().fromArray(ie),te=new Et().fromArray(de);function be(q,j,fe,ge){let Le=new Uint8Array(4),Te=s.createTexture();s.bindTexture(q,Te),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let et=0;et<fe;et++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Le):s.texImage2D(j+et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Le);return Te}let Pe={};Pe[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(s.DEPTH_TEST),a.setFunc(Er),me(!1),Qe(ku),ve(s.CULL_FACE),ue($s);function ve(q){h[q]!==!0&&(s.enable(q),h[q]=!0)}function Oe(q){h[q]!==!1&&(s.disable(q),h[q]=!1)}function it(q,j){return q===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===j&&f[s.READ_FRAMEBUFFER]===j?!1:(s.bindFramebuffer(s.FRAMEBUFFER,j),f[s.DRAW_FRAMEBUFFER]=j,f[s.READ_FRAMEBUFFER]=j,!0):f[q]===j?!1:(s.bindFramebuffer(q,j),f[q]=j,!0)}function ne(q){return q===s.FRAMEBUFFER&&(q=s.DRAW_FRAMEBUFFER),f[q]||null}function xe(q,j){let fe=v,ge=!1;if(q){fe=g.get(j),fe===void 0&&(fe=[],g.set(j,fe));let Le=q.textures;if(fe.length!==Le.length||fe[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,et=Le.length;Te<et;Te++)fe[Te]=s.COLOR_ATTACHMENT0+Te;fe.length=Le.length,ge=!0}}else fe[0]!==s.BACK&&(fe[0]=s.BACK,ge=!0);ge&&s.drawBuffers(fe)}function De(q){return T!==q?(s.useProgram(q),T=q,!0):!1}let Q={[js]:s.FUNC_ADD,[dd]:s.FUNC_SUBTRACT,[pd]:s.FUNC_REVERSE_SUBTRACT};Q[md]=s.MIN,Q[gd]=s.MAX;let ce={[xd]:s.ZERO,[kl]:s.ONE,[_d]:s.SRC_COLOR,[Wu]:s.SRC_ALPHA,[Td]:s.SRC_ALPHA_SATURATE,[Sd]:s.DST_COLOR,[yd]:s.DST_ALPHA,[vd]:s.ONE_MINUS_SRC_COLOR,[so]:s.ONE_MINUS_SRC_ALPHA,[bd]:s.ONE_MINUS_DST_COLOR,[Md]:s.ONE_MINUS_DST_ALPHA,[wd]:s.CONSTANT_COLOR,[Ed]:s.ONE_MINUS_CONSTANT_COLOR,[Ad]:s.CONSTANT_ALPHA,[Rd]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(q,j,fe,ge,Le,Te,et,le,at,Ve){if(q===$s){x===!0&&(Oe(s.BLEND),x=!1);return}if(x===!1&&(ve(s.BLEND),x=!0),q!==zl){if(q!==d||Ve!==C){if((S!==js||w!==js)&&(s.blendEquation(s.FUNC_ADD),S=js,w=js),Ve)switch(q){case Zr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hu:s.blendFunc(s.ONE,s.ONE);break;case Vu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:nt("WebGLState: Invalid blending: ",q);break}else switch(q){case Zr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Vu:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",q);break}_=null,b=null,M=null,m=null,p.set(0,0,0),N=0,d=q,C=Ve}return}Le=Le||j,Te=Te||fe,et=et||ge,(j!==S||Le!==w)&&(s.blendEquationSeparate(Q[j],Q[Le]),S=j,w=Le),(fe!==_||ge!==b||Te!==M||et!==m)&&(s.blendFuncSeparate(ce[fe],ce[ge],ce[Te],ce[et]),_=fe,b=ge,M=Te,m=et),(le.equals(p)===!1||at!==N)&&(s.blendColor(le.r,le.g,le.b,at),p.copy(le),N=at),d=q,C=!1}function Ue(q,j){q.side===Lt?Oe(s.CULL_FACE):ve(s.CULL_FACE);let fe=q.side===pn;j&&(fe=!fe),me(fe),q.blending===Zr&&q.transparent===!1?ue($s):ue(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let ge=q.stencilWrite;o.setTest(ge),ge&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ht(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):Oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function me(q){E!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),E=q)}function Qe(q){q!==ud?(ve(s.CULL_FACE),q!==F&&(q===ku?s.cullFace(s.BACK):q===hd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Oe(s.CULL_FACE),F=q}function Ge(q){q!==L&&(P&&s.lineWidth(q),L=q)}function ht(q,j,fe){q?(ve(s.POLYGON_OFFSET_FILL),(V!==j||U!==fe)&&(V=j,U=fe,a.getReversed()&&(j=-j,fe=-fe),s.polygonOffset(j,fe))):Oe(s.POLYGON_OFFSET_FILL)}function ct(q){q?ve(s.SCISSOR_TEST):Oe(s.SCISSOR_TEST)}function ze(q){q===void 0&&(q=s.TEXTURE0+R-1),W!==q&&(s.activeTexture(q),W=q)}function Y(q,j,fe){fe===void 0&&(W===null?fe=s.TEXTURE0+R-1:fe=W);let ge=X[fe];ge===void 0&&(ge={type:void 0,texture:void 0},X[fe]=ge),(ge.type!==q||ge.texture!==j)&&(W!==fe&&(s.activeTexture(fe),W=fe),s.bindTexture(q,j||Pe[q]),ge.type=q,ge.texture=j)}function gt(){let q=X[W];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function We(){try{s.compressedTexImage2D(...arguments)}catch(q){nt("WebGLState:",q)}}function Ct(){try{s.compressedTexImage3D(...arguments)}catch(q){nt("WebGLState:",q)}}function ye(){try{s.texSubImage2D(...arguments)}catch(q){nt("WebGLState:",q)}}function Dt(){try{s.texSubImage3D(...arguments)}catch(q){nt("WebGLState:",q)}}function Ye(){try{s.compressedTexSubImage2D(...arguments)}catch(q){nt("WebGLState:",q)}}function $e(){try{s.compressedTexSubImage3D(...arguments)}catch(q){nt("WebGLState:",q)}}function z(){try{s.texStorage2D(...arguments)}catch(q){nt("WebGLState:",q)}}function I(){try{s.texStorage3D(...arguments)}catch(q){nt("WebGLState:",q)}}function $(){try{s.texImage2D(...arguments)}catch(q){nt("WebGLState:",q)}}function ae(){try{s.texImage3D(...arguments)}catch(q){nt("WebGLState:",q)}}function oe(q){return c[q]!==void 0?c[q]:s.getParameter(q)}function we(q,j){c[q]!==j&&(s.pixelStorei(q,j),c[q]=j)}function Re(q){J.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),J.copy(q))}function se(q){te.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),te.copy(q))}function re(q,j){let fe=u.get(j);fe===void 0&&(fe=new WeakMap,u.set(j,fe));let ge=fe.get(q);ge===void 0&&(ge=s.getUniformBlockIndex(j,q.name),s.uniformBlockBinding(j,ge,ge),fe.set(q,ge))}function Ce(q,j,fe){let Le=u.get(j).get(q);l[Le]!==fe&&(s.bindBufferBase(s.UNIFORM_BUFFER,Le,fe),l[Le]=fe)}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},c={},W=null,X={},f={},l={},g=new WeakMap,v=[],T=null,x=!1,d=null,S=null,_=null,b=null,w=null,M=null,m=null,p=new qe(0,0,0),N=0,C=!1,E=null,F=null,L=null,V=null,U=null,J.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Oe,bindFramebuffer:it,getBoundFramebuffer:ne,drawBuffers:xe,useProgram:De,setBlending:ue,setMaterial:Ue,setFlipSided:me,setCullFace:Qe,setLineWidth:Ge,setPolygonOffset:ht,setScissorTest:ct,activeTexture:ze,bindTexture:Y,unbindTexture:gt,compressedTexImage2D:We,compressedTexImage3D:Ct,texImage2D:$,texImage3D:ae,pixelStorei:we,getParameter:oe,updateUBOMapping:re,uniformBlockBinding:Ce,texStorage2D:z,texStorage3D:I,texSubImage2D:ye,texSubImage3D:Dt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:$e,scissor:Re,viewport:se,reset:Fe}}function Cy(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Se,h=new WeakMap,c=new Set,f,g=new WeakMap,v=new Set,T=new FinalizationRegistry(z=>v.delete(z)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(z,I){return x?new OffscreenCanvas(z,I):Cr("canvas")}function S(z,I,$){let ae=1,oe=$e(z);if((oe.width>$||oe.height>$)&&(ae=$/Math.max(oe.width,oe.height)),ae<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let we=Math.floor(ae*oe.width),Re=Math.floor(ae*oe.height);f===void 0&&(f=d(we,Re));let se=I?d(we,Re):f;return se.width=we,se.height=Re,se.getContext("2d").drawImage(z,0,0,we,Re),Ke("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+we+"x"+Re+")."),se}else return"data"in z&&Ke("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),z;return z}function _(z){return z.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function b(z){s.generateMipmap(z)}function w(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(z,I,$,ae,oe,we=!1){if(z!==null){if(s[z]!==void 0)return s[z];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Re;ae&&(Re=e.get("EXT_texture_norm16"),Re||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=I;if(I===s.RED&&($===s.FLOAT&&(se=s.R32F),$===s.HALF_FLOAT&&(se=s.R16F),$===s.UNSIGNED_BYTE&&(se=s.R8),$===s.UNSIGNED_SHORT&&Re&&(se=Re.R16_EXT),$===s.SHORT&&Re&&(se=Re.R16_SNORM_EXT)),I===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(se=s.R8UI),$===s.UNSIGNED_SHORT&&(se=s.R16UI),$===s.UNSIGNED_INT&&(se=s.R32UI),$===s.BYTE&&(se=s.R8I),$===s.SHORT&&(se=s.R16I),$===s.INT&&(se=s.R32I)),I===s.RG&&($===s.FLOAT&&(se=s.RG32F),$===s.HALF_FLOAT&&(se=s.RG16F),$===s.UNSIGNED_BYTE&&(se=s.RG8),$===s.UNSIGNED_SHORT&&Re&&(se=Re.RG16_EXT),$===s.SHORT&&Re&&(se=Re.RG16_SNORM_EXT)),I===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(se=s.RG8UI),$===s.UNSIGNED_SHORT&&(se=s.RG16UI),$===s.UNSIGNED_INT&&(se=s.RG32UI),$===s.BYTE&&(se=s.RG8I),$===s.SHORT&&(se=s.RG16I),$===s.INT&&(se=s.RG32I)),I===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(se=s.RGB8UI),$===s.UNSIGNED_SHORT&&(se=s.RGB16UI),$===s.UNSIGNED_INT&&(se=s.RGB32UI),$===s.BYTE&&(se=s.RGB8I),$===s.SHORT&&(se=s.RGB16I),$===s.INT&&(se=s.RGB32I)),I===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(se=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(se=s.RGBA16UI),$===s.UNSIGNED_INT&&(se=s.RGBA32UI),$===s.BYTE&&(se=s.RGBA8I),$===s.SHORT&&(se=s.RGBA16I),$===s.INT&&(se=s.RGBA32I)),I===s.RGB&&($===s.UNSIGNED_SHORT&&Re&&(se=Re.RGB16_EXT),$===s.SHORT&&Re&&(se=Re.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(se=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(se=s.R11F_G11F_B10F)),I===s.RGBA){let re=we?ba:Mt.getTransfer(oe);$===s.FLOAT&&(se=s.RGBA32F),$===s.HALF_FLOAT&&(se=s.RGBA16F),$===s.UNSIGNED_BYTE&&(se=re===Pt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&Re&&(se=Re.RGBA16_EXT),$===s.SHORT&&Re&&(se=Re.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return(se===s.R16F||se===s.R32F||se===s.RG16F||se===s.RG32F||se===s.RGBA16F||se===s.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function m(z,I){let $;return z?I===null||I===ei||I===er?$=s.DEPTH24_STENCIL8:I===Un?$=s.DEPTH32F_STENCIL8:I===Jr&&($=s.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ei||I===er?$=s.DEPTH_COMPONENT24:I===Un?$=s.DEPTH_COMPONENT32F:I===Jr&&($=s.DEPTH_COMPONENT16),$}function p(z,I){return _(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ut&&z.minFilter!==Vt?Math.log2(Math.max(I.width,I.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?I.mipmaps.length:1}function N(z){let I=new WeakRef(z);n.get(z).__ref=I,v.add(I),T.register(z,I,I)}function C(z){let I=n.get(z).__ref;I!==void 0&&(v.delete(I),T.unregister(I))}function E(z){L(z.target)}function F(z){V(z.target)}function L(z){z.removeEventListener("dispose",E),C(z),R(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&c.delete(z)}function V(z){z.removeEventListener("dispose",F),C(z),O(z)}function U(){for(let z of v){let I=z.deref();I!==void 0&&(I.isRenderTarget===!0?V(I):L(I))}v.clear(),c.clear()}function R(z){let I=n.get(z);if(I.__webglInit===void 0)return;let $=z.source,ae=g.get($);if(ae){let oe=ae[I.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&P(z),Object.keys(ae).length===0&&g.delete($)}n.remove(z)}function P(z){let I=n.get(z);s.deleteTexture(I.__webglTexture);let $=z.source,ae=g.get($);delete ae[I.__cacheKey],a.memory.textures--}function O(z){let I=n.get(z);I.__depthDisposeCallback&&I.__depthDisposeCallback();let $=z.depthTexture;if($&&$.renderTarget===z&&L($),z.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(I.__webglFramebuffer[oe]))for(let we=0;we<I.__webglFramebuffer[oe].length;we++)s.deleteFramebuffer(I.__webglFramebuffer[oe][we]);else s.deleteFramebuffer(I.__webglFramebuffer[oe]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[oe])}else{if(Array.isArray(I.__webglFramebuffer))for(let oe=0;oe<I.__webglFramebuffer.length;oe++)s.deleteFramebuffer(I.__webglFramebuffer[oe]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let oe=0;oe<I.__webglColorRenderbuffer.length;oe++)I.__webglColorRenderbuffer[oe]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[oe]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ae=z.textures;for(let oe=0,we=ae.length;oe<we;oe++){let Re=n.get(ae[oe]);Re.__webglTexture&&(s.deleteTexture(Re.__webglTexture),a.memory.textures--),n.remove(ae[oe])}n.remove(z)}let H=0;function W(){H=0}function X(){return H}function ie(z){H=z}function de(){let z=H;return z>=i.maxTextures&&Ke("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,z}function J(z){let I=[];return I.push(z.wrapS),I.push(z.wrapT),I.push(z.wrapR||0),I.push(z.magFilter),I.push(z.minFilter),I.push(z.anisotropy),I.push(z.internalFormat),I.push(z.format),I.push(z.type),I.push(z.generateMipmaps),I.push(z.mipmapsAutoUpdate),I.push(z.premultiplyAlpha),I.push(z.flipY),I.push(z.unpackAlignment),I.push(z.colorSpace),I.join()}function te(z,I){let $=n.get(z);if(z.isVideoTexture&&Dt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&$.__version!==z.version){let ae=z.image;if(ae===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ue($,z,I);return}}else z.isExternalTexture&&($.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+I)}function be(z,I){let $=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&$.__version!==z.version){ue($,z,I);return}else z.isExternalTexture&&($.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+I)}function Pe(z,I){let $=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&$.__version!==z.version){ue($,z,I);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+I)}function ve(z,I){let $=n.get(z);if(z.version>0&&$.__version!==z.version){Ue($,z,I);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+I)}let Oe={[ci]:s.REPEAT,[ai]:s.CLAMP_TO_EDGE,[Ar]:s.MIRRORED_REPEAT},it={[Ut]:s.NEAREST,[Kr]:s.NEAREST_MIPMAP_NEAREST,[ao]:s.NEAREST_MIPMAP_LINEAR,[Vt]:s.LINEAR,[Hl]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},ne={[Od]:s.NEVER,[ch]:s.ALWAYS,[Bd]:s.LESS,[mo]:s.LEQUAL,[zd]:s.EQUAL,[lh]:s.GEQUAL,[kd]:s.GREATER,[Hd]:s.NOTEQUAL};function xe(z,I){let $=I.magFilter,ae=I.minFilter;if(I.type===Un&&I.format!==Oi&&I.format!==Hi&&e.has("OES_texture_float_linear")===!1&&(($!==Ut||ae!==Ut&&ae!==Kr)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Ut,ae=ae!==Ut&&ae!==Vt&&I.mipmaps.length>0?Kr:Ut),s.texParameteri(z,s.TEXTURE_WRAP_S,Oe[I.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,Oe[I.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,Oe[I.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,it[$]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,it[ae]),I.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,ne[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Ut||I.minFilter!==ao&&I.minFilter!==Qn||I.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(z,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function De(z,I){let $=!1;z.__webglInit===void 0&&(z.__webglInit=!0,I.addEventListener("dispose",E),N(I));let ae=I.source,oe=g.get(ae);oe===void 0&&(oe={},g.set(ae,oe));let we=J(I);if(we!==z.__cacheKey){oe[we]===void 0&&(oe[we]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,$=!0),oe[we].usedTimes++;let Re=oe[z.__cacheKey];Re!==void 0&&(oe[z.__cacheKey].usedTimes--,Re.usedTimes===0&&P(I)),z.__cacheKey=we,z.__webglTexture=oe[we].texture}return $}function Q(z,I,$){return Math.floor(Math.floor(z/$)/I)}function ce(z,I,$,ae){let we=z.updateRanges;if(we.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,$,ae,I.data);else{we.sort((Fe,q)=>Fe.start-q.start);let Re=0;for(let Fe=1;Fe<we.length;Fe++){let q=we[Re],j=we[Fe],fe=q.start+q.count,ge=Q(j.start,I.width,4),Le=Q(q.start,I.width,4);j.start<=fe+1&&ge===Le&&Q(j.start+j.count-1,I.width,4)===ge?q.count=Math.max(q.count,j.start+j.count-q.start):(++Re,we[Re]=j)}we.length=Re+1;let se=t.getParameter(s.UNPACK_ROW_LENGTH),re=t.getParameter(s.UNPACK_SKIP_PIXELS),Ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let Fe=0,q=we.length;Fe<q;Fe++){let j=we[Fe],fe=Math.floor(j.start/4),ge=Math.ceil(j.count/4),Le=fe%I.width,Te=Math.floor(fe/I.width),et=ge,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(s.TEXTURE_2D,0,Le,Te,et,le,$,ae,I.data)}z.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,se),t.pixelStorei(s.UNPACK_SKIP_PIXELS,re),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce)}}function ue(z,I,$){let ae=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ae=s.TEXTURE_3D);let oe=De(z,I),we=I.source;t.bindTexture(ae,z.__webglTexture,s.TEXTURE0+$);let Re=n.get(we);if(we.version!==Re.__version||oe===!0){if(t.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let le=Mt.getPrimaries(Mt.workingColorSpace),at=I.colorSpace===cs?null:Mt.getPrimaries(I.colorSpace),Ve=I.colorSpace===cs||le===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment);let re=S(I.image,!1,i.maxTextureSize);re=Ye(I,re);let Ce=r.convert(I.format,I.colorSpace),Fe=r.convert(I.type),q=M(I.internalFormat,Ce,Fe,I.normalized,I.colorSpace,I.isVideoTexture);xe(ae,I);let j,fe=I.mipmaps,ge=I.isVideoTexture!==!0,Le=Re.__version===void 0||oe===!0,Te=we.dataReady,et=p(I,re);if(I.isDepthTexture)q=m(I.format===Hi,I.type),Le&&(ge?t.texStorage2D(s.TEXTURE_2D,1,q,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,q,re.width,re.height,0,Ce,Fe,null));else if(I.isDataTexture)if(fe.length>0){ge&&Le&&t.texStorage2D(s.TEXTURE_2D,et,q,fe[0].width,fe[0].height);for(let le=0,at=fe.length;le<at;le++)j=fe[le],ge?Te&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,j.width,j.height,Ce,Fe,j.data):t.texImage2D(s.TEXTURE_2D,le,q,j.width,j.height,0,Ce,Fe,j.data);I.generateMipmaps=!1}else ge?(Le&&t.texStorage2D(s.TEXTURE_2D,et,q,re.width,re.height),Te&&ce(I,re,Ce,Fe)):t.texImage2D(s.TEXTURE_2D,0,q,re.width,re.height,0,Ce,Fe,re.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){ge&&Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,q,fe[0].width,fe[0].height,re.depth);for(let le=0,at=fe.length;le<at;le++)if(j=fe[le],I.format!==Gn)if(Ce!==null)if(ge){if(Te)if(I.layerUpdates.size>0){let Ve=vh(j.width,j.height,I.format,I.type);for(let Ee of I.layerUpdates){let je=j.data.subarray(Ee*Ve/j.data.BYTES_PER_ELEMENT,(Ee+1)*Ve/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,Ee,j.width,j.height,1,Ce,je)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,re.depth,Ce,j.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,q,j.width,j.height,re.depth,0,j.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Te&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,re.depth,Ce,Fe,j.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,q,j.width,j.height,re.depth,0,Ce,Fe,j.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{ge&&Le&&t.texStorage2D(s.TEXTURE_2D,et,q,fe[0].width,fe[0].height);for(let le=0,at=fe.length;le<at;le++)j=fe[le],I.format!==Gn?Ce!==null?ge?Te&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,j.width,j.height,Ce,j.data):t.compressedTexImage2D(s.TEXTURE_2D,le,q,j.width,j.height,0,j.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Te&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,j.width,j.height,Ce,Fe,j.data):t.texImage2D(s.TEXTURE_2D,le,q,j.width,j.height,0,Ce,Fe,j.data)}else if(I.isDataArrayTexture)if(ge){if(Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,q,re.width,re.height,re.depth),Te)if(I.layerUpdates.size>0){let le=vh(re.width,re.height,I.format,I.type);for(let at of I.layerUpdates){let Ve=re.data.subarray(at*le/re.data.BYTES_PER_ELEMENT,(at+1)*le/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,re.width,re.height,1,Ce,Fe,Ve)}I.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ce,Fe,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,q,re.width,re.height,re.depth,0,Ce,Fe,re.data);else if(I.isData3DTexture)ge?(Le&&t.texStorage3D(s.TEXTURE_3D,et,q,re.width,re.height,re.depth),Te&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ce,Fe,re.data)):t.texImage3D(s.TEXTURE_3D,0,q,re.width,re.height,re.depth,0,Ce,Fe,re.data);else if(I.isFramebufferTexture){if(Le)if(ge)t.texStorage2D(s.TEXTURE_2D,et,q,re.width,re.height);else{let le=re.width,at=re.height;for(let Ve=0;Ve<et;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,q,le,at,0,Ce,Fe,null),le>>=1,at>>=1}}else if(I.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let le=s.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==le){le.appendChild(re),c.add(I),le.onpaint=je=>{let Jt=je.changedElements;for(let Mn of c)Jt.includes(Mn.image)&&(Mn.needsUpdate=!0)},le.requestPaint();return}let at;try{at=le.getElementImageDefaultSize(re)}catch(je){if(je.name!=="InvalidStateError")throw je;le.requestPaint();return}let Ve=Math.ceil(at.width),Ee=Math.ceil(at.height);if(Ve===0||Ee===0)return;(Le||z.__width!==Ve||z.__height!==Ee)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ve,Ee,0,s.RGBA,s.UNSIGNED_BYTE,null),z.__width=Ve,z.__height=Ee),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,re,{width:Ve,height:Ee}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ge&&Le){let le=$e(fe[0]);t.texStorage2D(s.TEXTURE_2D,et,q,le.width,le.height)}for(let le=0,at=fe.length;le<at;le++)j=fe[le],ge?Te&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,Ce,Fe,j):t.texImage2D(s.TEXTURE_2D,le,q,Ce,Fe,j);I.generateMipmaps=!1}else if(ge){if(Le){let le=$e(re);t.texStorage2D(s.TEXTURE_2D,et,q,le.width,le.height)}Te&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,Fe,re)}else t.texImage2D(s.TEXTURE_2D,0,q,Ce,Fe,re);_(I)&&I.mipmapsAutoUpdate===!0&&b(ae),Re.__version=we.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function Ue(z,I,$){if(I.image.length!==6)return;let ae=De(z,I),oe=I.source;t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+$);let we=n.get(oe);if(oe.version!==we.__version||ae===!0){t.activeTexture(s.TEXTURE0+$);let Re=Mt.getPrimaries(Mt.workingColorSpace),se=I.colorSpace===cs?null:Mt.getPrimaries(I.colorSpace),re=I.colorSpace===cs||Re===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Ce=I.isCompressedTexture||I.image[0].isCompressedTexture,Fe=I.image[0]&&I.image[0].isDataTexture,q=[];for(let Ee=0;Ee<6;Ee++)!Ce&&!Fe?q[Ee]=S(I.image[Ee],!0,i.maxCubemapSize):q[Ee]=Fe?I.image[Ee].image:I.image[Ee],q[Ee]=Ye(I,q[Ee]);let j=q[0],fe=r.convert(I.format,I.colorSpace),ge=r.convert(I.type),Le=M(I.internalFormat,fe,ge,I.normalized,I.colorSpace),Te=I.isVideoTexture!==!0,et=we.__version===void 0||ae===!0,le=oe.dataReady,at=p(I,j);xe(s.TEXTURE_CUBE_MAP,I);let Ve;if(I.isDepthTexture){if(Le=m(I.format===Hi,I.type),et)if(Te)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Le,j.width,j.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Le,j.width,j.height,0,fe,ge,null)}else if(Ce){Te&&et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,at,Le,j.width,j.height);for(let Ee=0;Ee<6;Ee++){Ve=q[Ee].mipmaps;for(let je=0;je<Ve.length;je++){let Jt=Ve[je];I.format!==Gn?fe!==null?Te?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,0,0,Jt.width,Jt.height,fe,Jt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,Le,Jt.width,Jt.height,0,Jt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,0,0,Jt.width,Jt.height,fe,ge,Jt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,Le,Jt.width,Jt.height,0,fe,ge,Jt.data)}}}else{if(Ve=I.mipmaps,Te&&et){Ve.length>0&&at++;let Ee=$e(q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,at,Le,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Fe){Te?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,q[Ee].width,q[Ee].height,fe,ge,q[Ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Le,q[Ee].width,q[Ee].height,0,fe,ge,q[Ee].data);for(let je=0;je<Ve.length;je++){let Mn=Ve[je].image[Ee].image;Te?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,0,0,Mn.width,Mn.height,fe,ge,Mn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,Le,Mn.width,Mn.height,0,fe,ge,Mn.data)}}else{Te?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,fe,ge,q[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Le,fe,ge,q[Ee]);for(let je=0;je<Ve.length;je++){let Jt=Ve[je];Te?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,0,0,fe,ge,Jt.image[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,Le,fe,ge,Jt.image[Ee])}}}_(I)&&I.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),we.__version=oe.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function me(z,I,$,ae,oe,we){let Re=r.convert($.format,$.colorSpace),se=r.convert($.type),re=M($.internalFormat,Re,se,$.normalized,$.colorSpace),Ce=n.get(I),Fe=n.get($);if(Fe.__renderTarget=I,!Ce.__hasExternalTextures){let q=Math.max(1,I.width>>we),j=Math.max(1,I.height>>we);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,we,re,q,j,I.depth,0,Re,se,null):t.texImage2D(oe,we,re,q,j,0,Re,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,z),ye(I)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,oe,Fe.__webglTexture,0,Ct(I)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,oe,Fe.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(z,I,$){if(s.bindRenderbuffer(s.RENDERBUFFER,z),I.depthBuffer){let ae=I.depthTexture,oe=ae&&ae.isDepthTexture?ae.type:null,we=m(I.stencilBuffer,oe),Re=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ye(I)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ct(I),we,I.width,I.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct(I),we,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,we,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,z)}else{let ae=I.textures;for(let oe=0;oe<ae.length;oe++){let we=ae[oe],Re=r.convert(we.format,we.colorSpace),se=r.convert(we.type),re=M(we.internalFormat,Re,se,we.normalized,we.colorSpace);ye(I)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ct(I),re,I.width,I.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct(I),re,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,re,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ge(z,I,$){let ae=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,z),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(I.depthTexture);oe.__renderTarget=I;let we=ae?I.depthTexture.image[0]:I.depthTexture.image;(!oe.__webglTexture||we.width!==I.width||we.height!==I.height)&&(we.width=I.width,we.height=I.height,I.depthTexture.needsUpdate=!0),ae?ve(I.depthTexture,0):te(I.depthTexture,0);let Re=oe.__webglTexture,se=Ct(I),re=ae?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,Ce=I.depthTexture.format===Hi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(I.depthTexture.format===Oi)ye(I)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,re,Re,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,re,Re,0);else if(I.depthTexture.format===Hi)ye(I)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,re,Re,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,re,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(z){let I=n.get(z),$=z.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==z.depthTexture){let ae=z.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ae){let oe=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ae.removeEventListener("dispose",oe)};ae.addEventListener("dispose",oe),I.__depthDisposeCallback=oe}I.__boundDepthTexture=ae}if(z.depthTexture&&!I.__autoAllocateDepthBuffer)if($)for(let ae=0;ae<6;ae++)Ge(I.__webglFramebuffer[ae],z,ae);else z.texture.mipmaps.length>0?Ge(I.__webglFramebuffer[0],z,0):Ge(I.__webglFramebuffer,z,0);else if($){I.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[ae]),I.__webglDepthbuffer[ae]===void 0)I.__webglDepthbuffer[ae]=s.createRenderbuffer(),Qe(I.__webglDepthbuffer[ae],z,!1);else{let oe=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=I.__webglDepthbuffer[ae];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,we)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),Qe(I.__webglDepthbuffer,z,!1);else{let oe=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,we)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(z,I,$){let ae=n.get(z);I!==void 0&&me(ae.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&ht(z)}function ze(z){let I=z.texture,$=n.get(z),ae=n.get(I);z.addEventListener("dispose",F),N(z);let oe=z.textures,we=z.isWebGLCubeRenderTarget===!0,Re=oe.length>1;if(Re||(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=I.version,a.memory.textures++),we){$.__webglFramebuffer=[];for(let se=0;se<6;se++)if(I.mipmaps.length>0){$.__webglFramebuffer[se]=[];for(let re=0;re<I.mipmaps.length;re++)$.__webglFramebuffer[se][re]=s.createFramebuffer()}else $.__webglFramebuffer[se]=s.createFramebuffer()}else{if(I.mipmaps.length>0){$.__webglFramebuffer=[];for(let se=0;se<I.mipmaps.length;se++)$.__webglFramebuffer[se]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Re)for(let se=0,re=oe.length;se<re;se++){let Ce=n.get(oe[se]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(z.samples>0&&ye(z)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let se=0;se<oe.length;se++){let re=oe[se];$.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[se]);let Ce=r.convert(re.format,re.colorSpace),Fe=r.convert(re.type),q=M(re.internalFormat,Ce,Fe,re.normalized,re.colorSpace,z.isXRRenderTarget===!0),j=Ct(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,q,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,$.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),Qe($.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),xe(s.TEXTURE_CUBE_MAP,I);for(let se=0;se<6;se++)if(I.mipmaps.length>0)for(let re=0;re<I.mipmaps.length;re++)me($.__webglFramebuffer[se][re],z,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else me($.__webglFramebuffer[se],z,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);_(I)?b(s.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let se=0,re=oe.length;se<re;se++){let Ce=oe[se],Fe=n.get(Ce),q=s.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(q=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(q,Fe.__webglTexture),xe(q,Ce),me($.__webglFramebuffer,z,Ce,s.COLOR_ATTACHMENT0+se,q,0),_(Ce)&&b(q)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(se=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,ae.__webglTexture),xe(se,I),I.mipmaps.length>0)for(let re=0;re<I.mipmaps.length;re++)me($.__webglFramebuffer[re],z,I,s.COLOR_ATTACHMENT0,se,re);else me($.__webglFramebuffer,z,I,s.COLOR_ATTACHMENT0,se,0);_(I)?b(se):I.mipmaps.length>0&&s.texParameteri(se,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&ht(z)}function Y(z){let I=z.textures;for(let $=0,ae=I.length;$<ae;$++){let oe=I[$];if(_(oe)&&oe.mipmapsAutoUpdate===!0){let we=w(z),Re=n.get(oe).__webglTexture;t.bindTexture(we,Re),b(we),t.unbindTexture()}}}let gt=[];function We(z){if(z.samples>0){if(ye(z)===!1){let I=z.textures,$=z.width,ae=z.height,oe=s.COLOR_BUFFER_BIT,we=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(z),se=I.length>1;if(se)for(let Ce=0;Ce<I.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ce=0;Ce<I.length;Ce++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);let Fe=n.get(I[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Fe,0)}s.blitFramebuffer(0,0,$,ae,0,0,$,ae,oe,s.NEAREST),l===!0&&(gt.length=0,gt.push(s.COLOR_ATTACHMENT0+Ce),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&gt.push(we),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let Ce=0;Ce<I.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);let Fe=n.get(I[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let I=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function Ct(z){return Math.min(i.maxSamples,z.samples)}function ye(z){let I=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Dt(z){let I=a.render.frame;h.get(z)!==I&&(h.set(z,I),z.update())}function Ye(z,I){let $=z.colorSpace,ae=z.format,oe=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||$!==Ln&&$!==cs&&(Mt.getTransfer($)===Pt?(ae!==Gn||oe!==Vn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",$)),I}function $e(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(u.width=z.naturalWidth||z.width,u.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(u.width=z.displayWidth,u.height=z.displayHeight):(u.width=z.width,u.height=z.height),u}this.allocateTextureUnit=de,this.resetTextureUnits=W,this.getTextureUnits=X,this.setTextureUnits=ie,this.setTexture2D=te,this.setTexture2DArray=be,this.setTexture3D=Pe,this.setTextureCube=ve,this.rebindTextures=ct,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ye,this.dispose=U}function Iy(s,e){function t(n,i=cs){let r,a=Mt.getTransfer(i);if(n===Vn)return s.UNSIGNED_BYTE;if(n===Gl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return s.BYTE;if(n===th)return s.SHORT;if(n===Jr)return s.UNSIGNED_SHORT;if(n===Vl)return s.INT;if(n===ei)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===ti)return s.HALF_FLOAT;if(n===sh)return s.ALPHA;if(n===rh)return s.RGB;if(n===Gn)return s.RGBA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===Hi)return s.DEPTH_STENCIL;if(n===Xl)return s.RED;if(n===ql)return s.RED_INTEGER;if(n===bs)return s.RG;if(n===Yl)return s.RG_INTEGER;if(n===Zl)return s.RGBA_INTEGER;if(n===oo||n===lo||n===co||n===uo)if(a===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Jl||n===$l||n===jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===ec||n===tc||n===nc||n===ic||n===ho||n===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ql||n===ec)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nc)return r.COMPRESSED_R11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ho)return r.COMPRESSED_RG11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rc||n===ac||n===oc||n===lc||n===cc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===yc||n===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===bc||n===fo||n===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:Py,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends Ti{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,c=null,f=null,g=null,v=null,T=typeof XRWebGLBinding<"u",x=new Ch,d={},S=t.getContextAttributes(),_=null,b=null,w=[],M=[],m=new Se,p=null,N=null,C=new dn;C.viewport=new Et;let E=new dn;E.viewport=new Et;let F=[C,E],L=new Fl,V=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let te=w[J];return te===void 0&&(te=new Lr,w[J]=te),te.getTargetRaySpace()},this.getControllerGrip=function(J){let te=w[J];return te===void 0&&(te=new Lr,w[J]=te),te.getGripSpace()},this.getHand=function(J){let te=w[J];return te===void 0&&(te=new Lr,w[J]=te),te.getHandSpace()};function R(J){let te=M.indexOf(J.inputSource);if(te===-1)return;let be=w[te];be!==void 0&&(be.update(J.inputSource,J.frame,u||a),be.dispatchEvent({type:J.type,data:J.inputSource}))}function P(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",O);for(let J=0;J<w.length;J++){let te=M[J];te!==null&&(M[J]=null,w[J].disconnect(te))}V=null,U=null,x.reset();for(let J in d)delete d[J];if(e.setRenderTarget(_),g=null,f=null,c=null,i=null,b=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(p),e.setSize(m.width,m.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return c===null&&T&&(c=new XRWebGLBinding(i,t)),c},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",P),i.addEventListener("inputsourceschange",O),S.xrCompatible!==!0&&await t.makeXRCompatible(),p=e.getPixelRatio(),e.getSize(m),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Pe=null,ve=null;S.depth&&(ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=S.stencil?Hi:Oi,Pe=S.stencil?er:ei);let Oe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};c=this.getBinding(),f=c.createProjectionLayer(Oe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Nn(f.textureWidth,f.textureHeight,{format:Gn,type:Vn,depthTexture:new Ei(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new Nn(g.framebufferWidth,g.framebufferHeight,{format:Gn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await i.requestReferenceSpace(o),de.setContext(i),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(J){for(let te=0;te<J.removed.length;te++){let be=J.removed[te],Pe=M.indexOf(be);Pe>=0&&(M[Pe]=null,w[Pe].disconnect(be))}for(let te=0;te<J.added.length;te++){let be=J.added[te],Pe=M.indexOf(be);if(Pe===-1){for(let Oe=0;Oe<w.length;Oe++)if(Oe>=M.length){M.push(be),Pe=Oe;break}else if(M[Oe]===null){M[Oe]=be,Pe=Oe;break}if(Pe===-1)break}let ve=w[Pe];ve&&ve.connect(be)}}function H(J,te){te===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(te.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let te=J.near,be=J.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(be=x.depthFar)),L.near=E.near=C.near=te,L.far=E.far=C.far=be,(V!==L.near||U!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,U=L.far),L.layers.mask=J.layers.mask|6,C.layers.mask=L.layers.mask&-5,E.layers.mask=L.layers.mask&-3;let Pe=J.parent,ve=L.cameras;H(L,Pe);for(let Oe=0;Oe<ve.length;Oe++)H(ve[Oe],Pe);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),W(J,L,Pe)};function W(J,te,be){be===null?J.matrix.copy(te.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(te.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Vs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(J){return d[J]};let X=null;function ie(J,te){if(h=te.getViewerPose(u||a),v=te,h!==null){let be=h.views;g!==null&&(e.setRenderTargetFramebuffer(b,g.framebuffer),e.setRenderTarget(b));let Pe=!1;be.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let ne=0;ne<be.length;ne++){let xe=be[ne],De=null;if(g!==null)De=g.getViewport(xe);else{let ce=c.getViewSubImage(f,xe);De=ce.viewport,ne===0&&(e.setRenderTargetTextures(b,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(b))}let Q=F[ne];Q===void 0&&(Q=new dn,Q.layers.enable(ne),Q.viewport=new Et,F[ne]=Q),Q.matrix.fromArray(xe.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(xe.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(De.x,De.y,De.width,De.height),ne===0&&(L.matrix.copy(Q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(Q)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&T){c=n.getBinding();let ne=c.getDepthInformation(be[0]);ne&&ne.isValid&&ne.texture&&x.init(ne,i.renderState)}if(ve&&ve.includes("camera-access")&&T){e.state.unbindTexture(),c=n.getBinding();for(let ne=0;ne<be.length;ne++){let xe=be[ne].camera;if(xe){let De=d[xe];De||(De=new Da,d[xe]=De);let Q=c.getCameraImage(xe);De.sourceTexture=Q}}}}for(let be=0;be<w.length;be++){let Pe=M[be],ve=w[be];Pe!==null&&ve!==void 0&&ve.update(Pe,te,u||a)}X&&X(J,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),v=null}let de=new Tp;de.setAnimationLoop(ie),this.setAnimationLoop=function(J){X=J},this.dispose=function(){}}},Ny=new Je,Dp=new lt;Dp.set(-1,0,0,0,1,0,0,0,1);function Dy(s,e){function t(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,gh(s)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function i(x,d,S,_,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(x,d):d.isMeshLambertMaterial?(r(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(x,d),c(x,d)):d.isMeshPhongMaterial?(r(x,d),h(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(x,d),f(x,d),d.isMeshPhysicalMaterial&&g(x,d,b)):d.isMeshMatcapMaterial?(r(x,d),v(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),T(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(a(x,d),d.isLineDashedMaterial&&o(x,d)):d.isPointsMaterial?l(x,d,S,_):d.isSpriteMaterial?u(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,t(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===pn&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,t(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===pn&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,t(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,t(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let S=e.get(d),_=S.envMap,b=S.envMapRotation;_&&(x.envMap.value=_,x.envMapRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Dp),x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,x.aoMapTransform))}function a(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform))}function o(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function l(x,d,S,_){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*S,x.scale.value=_*.5,d.map&&(x.map.value=d.map,t(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function u(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function h(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function c(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function f(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function g(x,d,S){x.ior.value=d.ior,d.diffuseRoughness>0&&(x.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===pn&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.retroreflectivity>0&&(x.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,d){d.matcap&&(x.matcap.value=d.matcap)}function T(x,d){let S=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Uy(s,e,t,n){let i={},r={};function a(S,_){let b=_.program;n.uniformBlockBinding(S,b,i[S.id])}function o(S,_){let b=i[S.id];b===void 0&&(v(S),b=l(S),i[S.id]=b,S.addEventListener("dispose",x));let w=_.program;n.updateUBOMapping(S,w);let M=e.render.frame;r[S.id]!==M&&(u(S),r[S.id]=M)}function l(S){let _=s.createBuffer(),b=S.__size,w=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,w),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function u(S){let _=i[S.id],b=S.uniforms,w=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let M=0,m=b.length;M<m;M++){let p=b[M];if(Array.isArray(p))for(let N=0,C=p.length;N<C;N++)h(p[N],M,N,w);else h(p,M,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(S,_,b,w){if(f(S,_,b,w)===!0){let M=S.__offset,m=S.value;if(Array.isArray(m)){let p=0;for(let N=0;N<m.length;N++){let C=m[N],E=T(C,!0);c(C,S.__data,p),p+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else c(m,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,S.__data)}}function c(S,_,b){typeof S=="number"||typeof S=="boolean"?_[b]=S:S.isMatrix3?(_[b]=S.elements[0],_[b+1]=S.elements[1],_[b+2]=S.elements[2],_[b+3]=0,_[b+4]=S.elements[3],_[b+5]=S.elements[4],_[b+6]=S.elements[5],_[b+7]=0,_[b+8]=S.elements[6],_[b+9]=S.elements[7],_[b+10]=S.elements[8],_[b+11]=0):ArrayBuffer.isView(S)?_.set(S.subarray(0,_.length-b),b):S.toArray(_,b)}function f(S,_,b,w){let M=S.value,m=_+"_"+b;if(Array.isArray(M)){w[m]===void 0&&(w[m]=[]);let p=w[m],N=!1;for(let C=0;C<M.length;C++)g(M[C],p,C)===!0&&(N=!0);return N}return g(M,w,m)}function g(S,_,b){if(_[b]===void 0)return typeof S=="number"||typeof S=="boolean"?_[b]=S:ArrayBuffer.isView(S)?_[b]=S.slice():_[b]=S.clone(),!0;{let w=_[b];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return _[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function v(S){let _=S.uniforms,b=0,w=16;for(let m=0,p=_.length;m<p;m++){let N=Array.isArray(_[m])?_[m]:[_[m]];for(let C=0,E=N.length;C<E;C++){let F=N[C],L=Array.isArray(F.value)?F.value:[F.value],V=Array.isArray(_[m])||Array.isArray(F.value),U=b;for(let P=0,O=L.length;P<O;P++){let H=L[P],W=T(H,V),X=b%w,ie=X%W.boundary,de=X+ie;b+=ie,de!==0&&w-de<W.storage&&(b+=w-de),P===0&&(U=b),b+=W.storage}let R=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new R((b-U)/Float32Array.BYTES_PER_ELEMENT),F.__offset=U}}let M=b%w;return M>0&&(b+=w-M),S.__size=b,S.__cache={},this}function T(S,_){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",S),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function x(S){let _=S.target;_.removeEventListener("dispose",x),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function d(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:a,update:o,dispose:d}}var Fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function Oy(){return Gi===null&&(Gi=new Bi(Fy,16,16,bs,ti),Gi.name="DFG_LUT",Gi.minFilter=Vt,Gi.magFilter=Vt,Gi.wrapS=ai,Gi.wrapT=ai,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Dc=class{constructor(e={}){let{canvas:t=Gd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:f=!1,outputBufferType:g=Vn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let T=g,x=new Set([Zl,Yl,ql]),d=new Set([Vn,ei,Jr,er,Gl,Wl]),S=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,m=[],p=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,E=!1,F=null,L=null,V=null,U=null;this._outputColorSpace=Ht;let R=0,P=0,O=null,H=-1,W=null,X=new Et,ie=new Et,de=null,J=new qe(0),te=0,be=t.width,Pe=t.height,ve=1,Oe=null,it=null,ne=new Et(0,0,be,Pe),xe=new Et(0,0,be,Pe),De=!1,Q=new ys,ce=new xl,ue=!1,Ue=!1,me=new Je,Qe=new K,Ge=new Et,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function ze(){return O===null?ve:1}let Y=n;function gt(D,y){return t.getContext(D,y)}let We,Ct,ye,Dt,Ye,$e,z,I,$,ae,oe,we,Re,se,re,Ce,Fe,q,j,fe,ge,Le,Te;try{let D={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),Y===null){let y="webgl2";if(Y=gt(y,D),Y===null)throw gt(y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(D){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),nt("WebGLRenderer: "+D.message),D}function et(){We=new Z_(Y),We.init(),ge=new Iy(Y,We),Ct=new O_(Y,We,e,ge),ye=new Ry(Y,We),Ct.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),L=Y.createFramebuffer(),V=Y.createFramebuffer(),U=Y.createFramebuffer(),Dt=new $_(Y),Ye=new py,$e=new Cy(Y,We,ye,Ye,Ct,ge,Dt),z=new Y_(C),I=new Jg(Y),Le=new U_(Y,I),$=new K_(Y,I,Dt,Le),ae=new Q_(Y,$,I,Le,Dt),q=new j_(Y,Ct,$e),re=new B_(Ye),oe=new dy(C,z,We,Ct,Le,re),we=new Dy(C,Ye),Re=new gy,se=new Sy(We),Fe=new D_(C,z,ye,ae,v,l),Ce=new Ay(C,ae,Ct),Te=new Uy(Y,Dt,Ct,ye),j=new F_(Y,We,Dt),fe=new J_(Y,We,Dt),Dt.programs=oe.programs,C.capabilities=Ct,C.extensions=We,C.properties=Ye,C.renderLists=Re,C.shadowMap=Ce,C.state=ye,C.info=Dt}T!==Vn&&(N=new tv(T,t.width,t.height,o,i,r));let le=new Ih(C,Y);this.xr=le,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let D=We.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=We.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(D){D===void 0||D===ve||(ve=D,this.setSize(be,Pe,!1))},this.getSize=function(D){return D.set(be,Pe)},this.setSize=function(D,y,A=!0){if(le.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}be=D,Pe=y,t.width=Math.floor(D*ve),t.height=Math.floor(y*ve),A===!0&&(t.style.width=D+"px",t.style.height=y+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,D,y)},this.getDrawingBufferSize=function(D){return D.set(be*ve,Pe*ve).floor()},this.setDrawingBufferSize=function(D,y,A){be=D,Pe=y,ve=A,t.width=Math.floor(D*A),t.height=Math.floor(y*A),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,D,y)},this.setEffects=function(D){if(T===Vn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let y=0;y<D.length;y++)if(D[y].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(X)},this.getViewport=function(D){return D.copy(ne)},this.setViewport=function(D,y,A,k){D.isVector4?ne.set(D.x,D.y,D.z,D.w):ne.set(D,y,A,k),ye.viewport(X.copy(ne).multiplyScalar(ze()).round())},this.getScissor=function(D){return D.copy(xe)},this.setScissor=function(D,y,A,k){D.isVector4?xe.set(D.x,D.y,D.z,D.w):xe.set(D,y,A,k),ye.scissor(ie.copy(xe).multiplyScalar(ze()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(D){ye.setScissorTest(De=D)},this.setOpaqueSort=function(D){Oe=D},this.setTransparentSort=function(D){it=D},this.getClearColor=function(D){return D.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(D=!0,y=!0,A=!0){let k=0;if(D){let G=!1;if(O!==null){let ee=O.texture.format;G=x.has(ee)}if(G){let ee=O.texture.type,pe=d.has(ee),Me=Fe.getClearColor(),Ae=Fe.getClearAlpha(),Ze=Me.r,tt=Me.g,bt=Me.b;pe?(S[0]=Ze,S[1]=tt,S[2]=bt,S[3]=Ae,Y.clearBufferuiv(Y.COLOR,0,S)):(_[0]=Ze,_[1]=tt,_[2]=bt,_[3]=Ae,Y.clearBufferiv(Y.COLOR,0,_))}else k|=Y.COLOR_BUFFER_BIT}y&&(k|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),A&&(k|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&Y.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),F=D},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),N!==null&&N.dispose(),Fe.dispose(),Re.dispose(),se.dispose(),$e.dispose(),Ye.dispose(),z.dispose(),ae.dispose(),$.dispose(),Le.dispose(),Te.dispose(),oe.dispose(),le.dispose(),le.removeEventListener("sessionstart",Rs),le.removeEventListener("sessionend",Zi),gi.stop()};function at(D){D.preventDefault(),Ta("WebGLRenderer: Context Lost."),E=!0}function Ve(){Ta("WebGLRenderer: Context Restored."),E=!1;let D=Dt.autoReset,y=Ce.enabled,A=Ce.autoUpdate,k=Ce.needsUpdate,G=Ce.type;et(),Dt.autoReset=D,Ce.enabled=y,Ce.autoUpdate=A,Ce.needsUpdate=k,Ce.type=G}function Ee(D){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function je(D){let y=D.target;y.removeEventListener("dispose",je),Jt(y)}function Jt(D){Mn(D),Ye.remove(D)}function Mn(D){let y=Ye.get(D).programs;y!==void 0&&(y.forEach(function(A){oe.releaseProgram(A)}),(D.isShaderMaterial||D.isNodeMaterial)&&oe.releaseShaderCache(D))}this.renderBufferDirect=function(D,y,A,k,G,ee){y===null&&(y=ht);let pe=G.isMesh&&G.matrixWorld.determinantAffine()<0,Me=Jc(D,y,A,k,G);ye.setMaterial(k,pe);let Ae=A.index,Ze=1;if(k.wireframe===!0){if(Ae=$.getWireframeAttribute(A),Ae===void 0)return;Ze=2}let tt=A.drawRange,bt=A.attributes.position,Xe=tt.start*Ze,st=(tt.start+tt.count)*Ze;ee!==null&&(Xe=Math.max(Xe,ee.start*Ze),st=Math.min(st,(ee.start+ee.count)*Ze)),Ae!==null?(Xe=Math.max(Xe,0),st=Math.min(st,Ae.count)):bt!=null&&(Xe=Math.max(Xe,0),st=Math.min(st,bt.count));let B=st-Xe;if(B<0||B===1/0)return;Le.setup(G,k,Me,A,Ae);let he,He=j;if(Ae!==null&&(he=I.get(Ae),He=fe,He.setIndex(he)),G.isMesh)k.wireframe===!0?(ye.setLineWidth(k.wireframeLinewidth*ze()),He.setMode(Y.LINES)):He.setMode(Y.TRIANGLES);else if(G.isLine){let rt=k.linewidth;rt===void 0&&(rt=1),ye.setLineWidth(rt*ze()),G.isLineSegments?He.setMode(Y.LINES):G.isLineLoop?He.setMode(Y.LINE_LOOP):He.setMode(Y.LINE_STRIP)}else G.isPoints?He.setMode(Y.POINTS):G.isSprite&&He.setMode(Y.TRIANGLES);if(G.isBatchedMesh)if(We.get("WEBGL_multi_draw"))He.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let rt=G._multiDrawStarts,Ie=G._multiDrawCounts,zt=G._multiDrawCount,yt=Ae?I.get(Ae).bytesPerElement:1,ut=Ye.get(k).currentProgram.getUniforms();for(let ot=0;ot<zt;ot++)ut.setValue(Y,"_gl_DrawID",ot),He.render(rt[ot]/yt,Ie[ot])}else if(G.isInstancedMesh)He.renderInstances(Xe,B,G.count);else if(A.isInstancedBufferGeometry){let rt=A._maxInstanceCount!==void 0?A._maxInstanceCount:1/0,Ie=Math.min(A.instanceCount,rt);He.renderInstances(Xe,B,Ie)}else He.render(Xe,B)};function sr(D,y,A,k){F!==null&&D.isNodeMaterial&&F.setObject(k,D),ue===!0&&re.setState(D,A,!1),D.transparent===!0&&D.side===Lt&&D.forceSinglePass===!1?(D.side=pn,D.needsUpdate=!0,Pi(D,y,k),D.side=Hn,D.needsUpdate=!0,Pi(D,y,k),D.side=Lt):Pi(D,y,k)}this.compile=function(D,y,A=null){A===null&&(A=D),F!==null&&F.renderStart(D,y,A),M=se.get(A),M.init(y),p.push(M),A.traverseVisible(function(G){G.isLight&&G.layers.test(y.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),D!==A&&D.traverseVisible(function(G){G.isLight&&G.layers.test(y.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Ue=this.localClippingEnabled,ue=re.init(this.clippingPlanes,Ue),ue===!0&&re.setGlobalState(this.clippingPlanes,y),F!==null&&Ce.render(M.state.shadowsArray,A,y);let k=new Set;return D.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ee=G.material;if(ee)if(Array.isArray(ee))for(let pe=0;pe<ee.length;pe++){let Me=ee[pe];sr(Me,A,y,G),k.add(Me)}else sr(ee,A,y,G),k.add(ee)}),M=p.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(D,y,A=null){let k=this.compile(D,y,A);return new Promise(G=>{function ee(){if(k.forEach(function(pe){let Ae=Ye.get(pe).currentProgram;(Ae===void 0||Ae.isReady())&&k.delete(pe)}),k.size===0){G(D);return}setTimeout(ee,10)}We.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Yn=null;function oa(D){Yn&&Yn(D)}function Rs(){gi.stop()}function Zi(){gi.start()}let gi=new Tp;gi.setAnimationLoop(oa),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(D){Yn=D,le.setAnimationLoop(D),D===null?gi.stop():gi.start()},le.addEventListener("sessionstart",Rs),le.addEventListener("sessionend",Zi),this.render=function(D,y){if(y!==void 0&&y.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;F!==null&&F.renderStart(D,y);let A=le.enabled===!0&&le.isPresenting===!0,k=N!==null&&(O===null||A)&&N.begin(C,O);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(y),y=le.getCamera()),D.isScene===!0&&D.onBeforeRender(C,D,y,O),M=se.get(D,p.length),M.init(y),M.state.textureUnits=$e.getTextureUnits(),p.push(M),me.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera?ce.setFromArrayCamera(y):Q.setFromProjectionMatrix(me,oi,y.reversedDepth),Ue=this.localClippingEnabled,ue=re.init(this.clippingPlanes,Ue),w=Re.get(D,m.length),w.init(),m.push(w),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let pe=C.xr.getDepthSensingMesh();pe!==null&&Cs(pe,y,-1/0,C.sortObjects)}Cs(D,y,0,C.sortObjects),w.finish(),F!==null&&F.updateLights(M.state.lightsArray),C.sortObjects===!0&&w.sort(Oe,it),ct=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ct&&Fe.addToRenderList(w,D),this.info.autoReset===!0&&this.info.reset(),ue===!0&&re.beginShadows();let G=M.state.shadowsArray;if(Ce.render(G,D,y),ue===!0&&re.endShadows(),(k&&N.hasRenderPass())===!1){let pe=w.opaque,Me=w.transmissive;if(M.setupLights(),y.isArrayCamera){let Ae=y.cameras;if(Me.length>0)for(let Ze=0,tt=Ae.length;Ze<tt;Ze++){let bt=Ae[Ze];ar(pe,Me,D,bt)}ct&&Fe.render(D);for(let Ze=0,tt=Ae.length;Ze<tt;Ze++){let bt=Ae[Ze];rr(w,D,bt,bt.viewport)}}else Me.length>0&&ar(pe,Me,D,y),ct&&Fe.render(D),rr(w,D,y)}O!==null&&P===0&&($e.updateMultisampleRenderTarget(O),$e.updateRenderTargetMipmap(O)),k&&N.end(C),D.isScene===!0&&D.onAfterRender(C,D,y),Le.resetDefaultState(),H=-1,W=null,p.pop(),p.length>0?(M=p[p.length-1],$e.setTextureUnits(M.state.textureUnits),ue===!0&&re.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,F!==null&&F.renderEnd()};function Cs(D,y,A,k){if(D.visible===!1)return;if(D.layers.test(y.layers)){if(D.isGroup)A=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(y);else if(D.isLight)M.pushLight(D),D.castShadow&&M.pushShadow(D);else if(D.isSprite){let pe=y.isArrayCamera?ce:Q;if(!D.frustumCulled||D.intersectsFrustum(pe)){k&&Ge.setFromMatrixPosition(D.matrixWorld).applyMatrix4(me);let Me=ae.update(D),Ae=D.material;Ae.visible&&w.push(D,Me,Ae,A,Ge.z,null,y)}}else if(D.isMesh||D.isLine||D.isPoints){let pe=y.isArrayCamera?ce:Q;if(!D.frustumCulled||D.intersectsFrustum(pe)){let Me=ae.update(D),Ae=D.material;if(k&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ge.copy(D.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ge.copy(Me.boundingSphere.center)),Ge.applyMatrix4(D.matrixWorld).applyMatrix4(me)),Array.isArray(Ae)){let Ze=Me.groups;for(let tt=0,bt=Ze.length;tt<bt;tt++){let Xe=Ze[tt],st=Ae[Xe.materialIndex];st&&st.visible&&w.push(D,Me,st,A,Ge.z,Xe,y)}}else Ae.visible&&w.push(D,Me,Ae,A,Ge.z,null,y)}}}let ee=D.children;for(let pe=0,Me=ee.length;pe<Me;pe++)Cs(ee[pe],y,A,k)}function rr(D,y,A,k){let{opaque:G,transmissive:ee,transparent:pe}=D;M.setupLightsView(A),ue===!0&&re.setGlobalState(C.clippingPlanes,A),k&&ye.viewport(X.copy(k)),G.length>0&&ms(G,y,A),ee.length>0&&ms(ee,y,A),pe.length>0&&ms(pe,y,A),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ar(D,y,A,k){if((A.isScene===!0?A.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[k.id]===void 0){let Xe=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[k.id]=new Nn(1,1,{generateMipmaps:!0,type:Xe?ti:Vn,minFilter:Qn,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let ee=M.state.transmissionRenderTarget[k.id],pe=k.viewport||X;ee.setSize(pe.z*C.transmissionResolutionScale,pe.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),Ae=C.getActiveCubeFace(),Ze=C.getActiveMipmapLevel();C.setRenderTarget(ee),C.getClearColor(J),te=C.getClearAlpha(),te<1&&C.setClearColor(16777215,.5),C.clear(),ct&&Fe.render(A);let tt=C.toneMapping;C.toneMapping=hi;let bt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),M.setupLightsView(k),ue===!0&&re.setGlobalState(C.clippingPlanes,k),ms(D,A,k),$e.updateMultisampleRenderTarget(ee),$e.updateRenderTargetMipmap(ee),We.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let st=0,B=y.length;st<B;st++){let he=y[st],{object:He,geometry:rt,material:Ie,group:zt}=he;if(Ie.side===Lt&&He.layers.test(k.layers)){let yt=Ie.side;Ie.side=pn,Ie.needsUpdate=!0,xi(He,A,k,rt,Ie,zt),Ie.side=yt,Ie.needsUpdate=!0,Xe=!0}}Xe===!0&&($e.updateMultisampleRenderTarget(ee),$e.updateRenderTargetMipmap(ee))}C.setRenderTarget(Me,Ae,Ze),C.setClearColor(J,te),bt!==void 0&&(k.viewport=bt),C.toneMapping=tt}function ms(D,y,A){let k=y.isScene===!0?y.overrideMaterial:null;for(let G=0,ee=D.length;G<ee;G++){let pe=D[G],{object:Me,geometry:Ae,group:Ze}=pe,tt=pe.material;tt.allowOverride===!0&&k!==null&&(tt=k),Me.layers.test(A.layers)&&xi(Me,y,A,Ae,tt,Ze)}}function xi(D,y,A,k,G,ee){F!==null&&G.isNodeMaterial&&F.setObject(D,G),D.onBeforeRender(C,y,A,k,G,ee),D.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),G.onBeforeRender(C,y,A,k,D,ee),G.transparent===!0&&G.side===Lt&&G.forceSinglePass===!1?(G.side=pn,G.needsUpdate=!0,C.renderBufferDirect(A,y,k,G,D,ee),G.side=Hn,G.needsUpdate=!0,C.renderBufferDirect(A,y,k,G,D,ee),G.side=Lt):C.renderBufferDirect(A,y,k,G,D,ee),D.onAfterRender(C,y,A,k,G,ee)}function or(D){let y=0;for(let A of D)A.texture!==null&&y++;return y}function Pi(D,y,A){y.isScene!==!0&&(y=ht);let k=Ye.get(D),G=M.state.lights,ee=M.state.shadowsArray,pe=G.state.version,Me=oe.getParameters(D,G.state,ee,y,A,M.state.lightProbeGridArray),Ae=oe.getProgramCacheKey(Me),Ze=k.programs;k.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?y.environment:null,k.fog=y.fog;let tt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;k.envMap=z.get(D.envMap||k.environment,tt),k.envMapRotation=k.environment!==null&&D.envMap===null?y.environmentRotation:D.envMapRotation,Ze===void 0&&(D.addEventListener("dispose",je),Ze=new Map,k.programs=Ze,k.programVariants=new Map);let bt=Ze.get(Ae);if(bt!==void 0){if(k.currentProgram===bt&&k.lightsStateVersion===pe)return cr(D,Me),bt}else Me.uniforms=oe.getUniforms(D),F!==null&&D.isNodeMaterial&&F.build(D,A,Me),D.onBeforeCompile(Me,C),bt=oe.acquireProgram(Me,Ae),Ze.set(Ae,bt),k.uniforms=Me.uniforms;let Xe=k.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xe.clippingPlanes=re.uniform),cr(D,Me),k.needsLights=Ps(D),k.lightsStateVersion=pe,k.needsLights&&(Xe.ambientLightColor.value=G.state.ambient,Xe.sunLights.value=G.state.sun,Xe.sunLightShadows.value=G.state.sunShadow,Xe.directionalLights.value=G.state.directional,Xe.directionalLightShadows.value=G.state.directionalShadow,Xe.spotLights.value=G.state.spot,Xe.spotLightShadows.value=G.state.spotShadow,Xe.rectAreaLights.value=G.state.rectArea,Xe.ltc_1.value=G.state.rectAreaLTC1,Xe.ltc_2.value=G.state.rectAreaLTC2,Xe.pointLights.value=G.state.point,Xe.pointLightShadows.value=G.state.pointShadow,Xe.hemisphereLights.value=G.state.hemi,Xe.sunShadowMatrix.value=G.state.sunShadowMatrix,Xe.sunShadowCascade.value=G.state.sunShadowCascade,Xe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xe.spotLightMatrix.value=G.state.spotLightMatrix,Xe.spotLightMap.value=G.state.spotLightMap,Xe.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=or(M.state.lightProbeGridArray),k.currentProgram=bt,k.uniformsList=null,bt}function lr(D,y,A,k,G){let ee=Ye.get(D),pe=ee.currentProgram.id+","+k+","+G,Me=ee.programVariants.get(pe);return Me===void 0?(Me=Pi(D,y,A),ee.programVariants.set(pe,Me)):(ee.currentProgram=Me,ee.uniformsList=null,ee.outputColorSpace=k,ee.toneMapping=G),Me}function Is(D){if(D.uniformsList===null){let y=D.currentProgram.getUniforms();D.uniformsList=jr.seqWithValue(y.seq,D.uniforms)}return D.uniformsList}function cr(D,y){let A=Ye.get(D);A.outputColorSpace=y.outputColorSpace,A.batching=y.batching,A.batchingColor=y.batchingColor,A.instancing=y.instancing,A.instancingColor=y.instancingColor,A.instancingMorph=y.instancingMorph,A.skinning=y.skinning,A.morphTargets=y.morphTargets,A.morphNormals=y.morphNormals,A.morphColors=y.morphColors,A.morphTargetsCount=y.morphTargetsCount,A.numClippingPlanes=y.numClippingPlanes,A.numIntersection=y.numClipIntersection,A.vertexAlphas=y.vertexAlphas,A.vertexTangents=y.vertexTangents,A.toneMapping=y.toneMapping}function Jc(D,y,A,k,G){y.isScene!==!0&&(y=ht),$e.resetTextureUnits();let ee=y.fog,pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?y.environment:null,Me=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Mt.workingColorSpace,Ae=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ze=z.get(k.envMap||pe,Ae),tt=k.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,bt=!!A.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Xe=!!A.morphAttributes.position,st=!!A.morphAttributes.normal,B=!!A.morphAttributes.color,he=hi;k.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(he=C.toneMapping);let He=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,rt=He!==void 0?He.length:0,Ie=Ye.get(k),zt=M.state.lights;if(ue===!0&&(Ue===!0||D!==W)){let kt=D===W&&k.id===H;re.setState(k,D,kt)}let yt=!1,ut=!1;k.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==zt.state.version||G.isBatchedMesh&&Ie.batching===!1||!G.isBatchedMesh&&Ie.batching===!0||G.isBatchedMesh&&Ie.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ie.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ie.instancing===!1||!G.isInstancedMesh&&Ie.instancing===!0||G.isSkinnedMesh&&Ie.skinning===!1||!G.isSkinnedMesh&&Ie.skinning===!0||G.isInstancedMesh&&Ie.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ie.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ie.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ie.instancingMorph===!1&&G.morphTexture!==null||Ie.envMap!==Ze||k.fog===!0&&Ie.fog!==ee||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==re.numPlanes||Ie.numIntersection!==re.numIntersection)||Ie.vertexAlphas!==tt||Ie.vertexTangents!==bt||Ie.morphTargets!==Xe||Ie.morphNormals!==st||Ie.morphColors!==B||Ie.morphTargetsCount!==rt||Ie.numLightProbeGrids!==or(M.state.lightProbeGridArray)?yt=!0:(Ie.outputColorSpace!==Me||Ie.toneMapping!==he)&&(ut=!0):(yt=!0,Ie.__version=k.version);let ot=Ie.currentProgram;(yt===!0||ut===!0)&&(ot=ut===!0?lr(k,y,G,Me,he):Pi(k,y,G),F&&k.isNodeMaterial&&F.onUpdateProgram(k,ot,Ie));let en=!1,Xt=!1,on=!1,xt=ot.getUniforms(),tn=Ie.uniforms;if(ye.useProgram(ot.program)&&(en=!0,Xt=!0,on=!0),k.id!==H&&(H=k.id,Xt=!0),en||W!==D){ye.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),xt.setValue(Y,"projectionMatrix",D.projectionMatrix),xt.setValue(Y,"viewMatrix",D.matrixWorldInverse);let fn=xt.map.cameraPosition;fn!==void 0&&fn.setValue(Y,Qe.setFromMatrixPosition(D.matrixWorld)),Ct.logarithmicDepthBuffer&&xt.setValue(Y,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&xt.setValue(Y,"isOrthographic",D.isOrthographicCamera===!0),W!==D&&(W=D,Xt=!0,on=!0)}if(Ie.needsLights&&(zt.state.sunShadowMap.length>0&&xt.setValue(Y,"sunShadowMap",zt.state.sunShadowMap,$e),zt.state.directionalShadowMap.length>0&&xt.setValue(Y,"directionalShadowMap",zt.state.directionalShadowMap,$e),zt.state.spotShadowMap.length>0&&xt.setValue(Y,"spotShadowMap",zt.state.spotShadowMap,$e),zt.state.pointShadowMap.length>0&&xt.setValue(Y,"pointShadowMap",zt.state.pointShadowMap,$e)),G.isSkinnedMesh){xt.setOptional(Y,G,"bindMatrix"),xt.setOptional(Y,G,"bindMatrixInverse");let kt=G.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),xt.setValue(Y,"boneTexture",kt.boneTexture,$e))}G.isBatchedMesh&&(xt.setOptional(Y,G,"batchingTexture"),xt.setValue(Y,"batchingTexture",G._matricesTexture,$e),xt.setOptional(Y,G,"batchingIdTexture"),xt.setValue(Y,"batchingIdTexture",G._indirectTexture,$e),xt.setOptional(Y,G,"batchingColorTexture"),G._colorsTexture!==null&&xt.setValue(Y,"batchingColorTexture",G._colorsTexture,$e));let Sn=A.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&q.update(G,A,ot),(Xt||Ie.receiveShadow!==G.receiveShadow)&&(Ie.receiveShadow=G.receiveShadow,xt.setValue(Y,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&y.environment!==null&&(tn.envMapIntensity.value=y.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Oy()),Xt){if(xt.setValue(Y,"toneMappingExposure",C.toneMappingExposure),Ie.needsLights&&Li(tn,on),ee&&k.fog===!0&&we.refreshFogUniforms(tn,ee),we.refreshMaterialUniforms(tn,k,ve,Pe,M.state.transmissionRenderTarget[D.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let kt=b,fn=0;for(let Ni of M.state.lightProbeGridArray)Ni.texture!==null&&(kt.textures[fn]=Ni.texture,kt.min[fn]=Ni.boundingBox.min,kt.max[fn]=Ni.boundingBox.max,kt.resolution[fn]=Ni.resolution,kt.intensity[fn]=Ni.intensity,fn++);for(let Ni in kt)kt[Ni].length=fn;tn.probesSH.value=kt.textures,tn.probesMin.value=kt.min,tn.probesMax.value=kt.max,tn.probesResolution.value=kt.resolution,tn.probesIntensity.value=kt.intensity}jr.upload(Y,Is(Ie),tn,$e)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(jr.upload(Y,Is(Ie),tn,$e),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&xt.setValue(Y,"center",G.center),xt.setValue(Y,"modelViewMatrix",G.modelViewMatrix),xt.setValue(Y,"normalMatrix",G.normalMatrix),xt.setValue(Y,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let kt=k.uniformsGroups;for(let fn=0,Ni=kt.length;fn<Ni;fn++){let mf=kt[fn];Te.update(mf,ot),Te.bind(mf,ot)}}return ot}function Li(D,y){D.ambientLightColor.needsUpdate=y,D.sunLights.needsUpdate=y,D.sunLightShadows.needsUpdate=y,D.directionalLights.needsUpdate=y,D.directionalLightShadows.needsUpdate=y,D.pointLights.needsUpdate=y,D.pointLightShadows.needsUpdate=y,D.spotLights.needsUpdate=y,D.spotLightShadows.needsUpdate=y,D.rectAreaLights.needsUpdate=y,D.hemisphereLights.needsUpdate=y}function Ps(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(D,y,A){let k=Ye.get(D);k.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ye.get(D.texture).__webglTexture=y,Ye.get(D.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:A,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,y){let A=Ye.get(D);A.__webglFramebuffer=y,A.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(D,y=0,A=0){O=D,R=y,P=A;let k=null,G=!1,ee=!1;if(D){let Me=Ye.get(D);if(Me.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(Y.FRAMEBUFFER,Me.__webglFramebuffer),X.copy(D.viewport),ie.copy(D.scissor),de=D.scissorTest,ye.viewport(X),ye.scissor(ie),ye.setScissorTest(de),H=-1;return}else if(Me.__webglFramebuffer===void 0)$e.setupRenderTarget(D);else if(Me.__hasExternalTextures)$e.rebindTextures(D,Ye.get(D.texture).__webglTexture,Ye.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let tt=D.depthTexture;if(Me.__boundDepthTexture!==tt){if(tt!==null&&Ye.has(tt)&&(D.width!==tt.image.width||D.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(D)}}let Ae=D.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ee=!0);let Ze=Ye.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ze[y])?k=Ze[y][A]:k=Ze[y],G=!0):D.samples>0&&$e.useMultisampledRTT(D)===!1?k=Ye.get(D).__webglMultisampledFramebuffer:Array.isArray(Ze)?k=Ze[A]:k=Ze,X.copy(D.viewport),ie.copy(D.scissor),de=D.scissorTest}else X.copy(ne).multiplyScalar(ve).round(),ie.copy(xe).multiplyScalar(ve).round(),de=De;if(A!==0&&(k=L),ye.bindFramebuffer(Y.FRAMEBUFFER,k)&&ye.drawBuffers(D,k),ye.viewport(X),ye.scissor(ie),ye.setScissorTest(de),G){let Me=Ye.get(D.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+y,Me.__webglTexture,A)}else if(ee){let Me=y;for(let Ae=0;Ae<D.textures.length;Ae++){let Ze=Ye.get(D.textures[Ae]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Ae,Ze.__webglTexture,A,Me)}}else if(D!==null&&A!==0){let Me=Ye.get(D.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Me.__webglTexture,A)}H=-1};function Eo(D){let y=Ye.get(D);return(y.__readFormat!==D.format||y.__readType!==D.type)&&(y.__readFormat=D.format,y.__readType=D.type,y.__formatReadable=Ct.textureFormatReadable(D.format),y.__typeReadable=Ct.textureTypeReadable(D.type)),y}this.readRenderTargetPixels=function(D,y,A,k,G,ee,pe,Me=0){if(!(D&&D.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&pe!==void 0&&(Ae=Ae[pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Ze=ye.getBoundFramebuffer(Y.READ_FRAMEBUFFER);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,Ae);try{let tt=D.textures[Me],bt=tt.format,Xe=tt.type;D.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Me);let st=Eo(tt);if(st.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=D.width-k&&A>=0&&A<=D.height-G&&Y.readPixels(y,A,k,G,ge.convert(bt),ge.convert(Xe),ee)}finally{ye.bindFramebuffer(Y.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(D,y,A,k,G,ee,pe,Me=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&pe!==void 0&&(Ae=Ae[pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(y>=0&&y<=D.width-k&&A>=0&&A<=D.height-G){let Ze=ye.getBoundFramebuffer(Y.READ_FRAMEBUFFER);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,Ae);let tt=D.textures[Me],bt=tt.format,Xe=tt.type;D.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Me);let st=Eo(tt);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let B=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,B),Y.bufferData(Y.PIXEL_PACK_BUFFER,ee.byteLength,Y.STREAM_READ),Y.readPixels(y,A,k,G,ge.convert(bt),ge.convert(Xe),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(Y.READ_FRAMEBUFFER,Ze);let he=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Xd(Y,he,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,B),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ee),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(B),Y.deleteSync(he),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,y=null,A=0){let k=Math.pow(2,-A),G=Math.floor(D.image.width*k),ee=Math.floor(D.image.height*k),pe=y!==null?y.x:0,Me=y!==null?y.y:0;$e.setTexture2D(D,0),ye.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,A,0,0,pe,Me,G,ee),ye.unbindTexture()},this.copyTextureToTexture=function(D,y,A=null,k=null,G=0,ee=0){let pe,Me,Ae,Ze,tt,bt,Xe,st,B,he=D.isCompressedTexture?D.mipmaps[ee]:D.image;if(A!==null)pe=A.max.x-A.min.x,Me=A.max.y-A.min.y,Ae=A.isBox3?A.max.z-A.min.z:1,Ze=A.min.x,tt=A.min.y,bt=A.isBox3?A.min.z:0;else{let xt=Math.pow(2,-G);pe=Math.floor(D.width*xt),Me=Math.floor(D.height*xt),D.isDataArrayTexture?Ae=he.depth:D.isData3DTexture?Ae=Math.floor(he.depth*xt):Ae=1,Ze=0,tt=0,bt=0}k!==null?(Xe=k.x,st=k.y,B=k.z):(Xe=0,st=0,B=0);let He=ge.convert(y.format),rt=ge.convert(y.type),Ie;y.isData3DTexture?($e.setTexture3D(y,0),Ie=Y.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?($e.setTexture2DArray(y,0),Ie=Y.TEXTURE_2D_ARRAY):($e.setTexture2D(y,0),Ie=Y.TEXTURE_2D),ye.activeTexture(Y.TEXTURE0),ye.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,y.flipY),ye.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),ye.pixelStorei(Y.UNPACK_ALIGNMENT,y.unpackAlignment);let zt=ye.getParameter(Y.UNPACK_ROW_LENGTH),yt=ye.getParameter(Y.UNPACK_IMAGE_HEIGHT),ut=ye.getParameter(Y.UNPACK_SKIP_PIXELS),ot=ye.getParameter(Y.UNPACK_SKIP_ROWS),en=ye.getParameter(Y.UNPACK_SKIP_IMAGES);ye.pixelStorei(Y.UNPACK_ROW_LENGTH,he.width),ye.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,he.height),ye.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ze),ye.pixelStorei(Y.UNPACK_SKIP_ROWS,tt),ye.pixelStorei(Y.UNPACK_SKIP_IMAGES,bt);let Xt=D.isDataArrayTexture||D.isData3DTexture,on=y.isDataArrayTexture||y.isData3DTexture;if(D.isDepthTexture){let xt=Ye.get(D),tn=Ye.get(y),Sn=Ye.get(xt.__renderTarget),kt=Ye.get(tn.__renderTarget);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,Sn.__webglFramebuffer),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let fn=0;fn<Ae;fn++)Xt&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ye.get(D).__webglTexture,G,bt+fn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ye.get(y).__webglTexture,ee,B+fn)),Y.blitFramebuffer(Ze,tt,Ze+pe,tt+Me,Xe,st,Xe+pe,st+Me,Y.DEPTH_BUFFER_BIT,Y.NEAREST);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(G!==0||D.isRenderTargetTexture||Ye.has(D)){let xt=Ye.get(D),tn=Ye.get(y);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,V),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,U);for(let Sn=0;Sn<Ae;Sn++)Xt?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,xt.__webglTexture,G,bt+Sn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,xt.__webglTexture,G),on?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,tn.__webglTexture,ee,B+Sn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,tn.__webglTexture,ee),G!==0?Y.blitFramebuffer(Ze,tt,Ze+pe,tt+Me,Xe,st,Xe+pe,st+Me,Y.COLOR_BUFFER_BIT,Y.NEAREST):on?Y.copyTexSubImage3D(Ie,ee,Xe,st,B+Sn,Ze,tt,pe,Me):Y.copyTexSubImage2D(Ie,ee,Xe,st,Ze,tt,pe,Me);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else on?D.isDataTexture||D.isData3DTexture?Y.texSubImage3D(Ie,ee,Xe,st,B,pe,Me,Ae,He,rt,he.data):y.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ie,ee,Xe,st,B,he.width,he.height,Ae,He,he.data):Y.texSubImage3D(Ie,ee,Xe,st,B,pe,Me,Ae,He,rt,he):D.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ee,Xe,st,pe,Me,He,rt,he.data):D.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ee,Xe,st,he.width,he.height,He,he.data):Y.texSubImage2D(Y.TEXTURE_2D,ee,Xe,st,pe,Me,He,rt,he);ye.pixelStorei(Y.UNPACK_ROW_LENGTH,zt),ye.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,yt),ye.pixelStorei(Y.UNPACK_SKIP_PIXELS,ut),ye.pixelStorei(Y.UNPACK_SKIP_ROWS,ot),ye.pixelStorei(Y.UNPACK_SKIP_IMAGES,en),ee===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ie),ye.unbindTexture()},this.initRenderTarget=function(D){Ye.get(D).__webglFramebuffer===void 0&&$e.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?$e.setTextureCube(D,0):D.isData3DTexture?$e.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?$e.setTexture2DArray(D,0):$e.setTexture2D(D,0),ye.unbindTexture()},this.resetState=function(){R=0,P=0,O=null,ye.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Up=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;dt.common+=`
`+Up;dt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var Z=(s=0,e=0,t=0)=>new K(s,e,t),ke=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),_n=(s,e,t)=>s+(e-s)*t,By={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},Bp,Bc,zp,Ts=s=>{let e=Bp[s],t={...e};for(let[n,[i,r,a]]of Object.entries(e.a))t[n]=new By[i](Bc,zp+r,a);return t},Ph=async s=>{let e=await fetch("assets/"+s+"?v=3");if(!e.ok)throw Error(s);return createImageBitmap(await e.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"})},Ii=async(s,{srgb:e=!0,repeat:t,flip:n=!1}={})=>{let i=new nn(await Ph(s));return i.flipY=n,e&&(i.colorSpace=Ht),t&&(i.wrapS=i.wrapT=ci,i.repeat.setScalar(t)),i.anisotropy=4,i.needsUpdate=!0,i};async function Fp(s,e,t,n){let i=Object.assign(document.createElement("canvas"),{width:e,height:e}),r=i.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(e*e*4*s.length);s.forEach(([l,u,h],c)=>{r.setTransform(1,0,0,-1,0,e),r.drawImage(l,0,u,l.width,h,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,c*e*e*4)});let o=new Gs(a,e,e,s.length);return o.wrapS=o.wrapT=ci,o.minFilter=Qn,o.magFilter=Vt,o.generateMipmaps=!0,o.anisotropy=4,t&&(o.colorSpace=Ht),o.needsUpdate=!0,o}var Oc=Z(Math.sin(-.84)*Math.cos(.62),Math.sin(.62),-Math.cos(-.84)*Math.cos(.62)),Op=`uniform highp sampler2DShadow uShade; uniform mat4 uSunM; uniform vec3 uSun,uHaze,uCam;
float lit(vec3 p){ vec4 q=uSunM*vec4(p,1.); vec3 s=q.xyz*.5+.5; if(s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.; return texture(uShade,vec3(s.xy,s.z-.0003)); }
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y); }
/* what a window or a puddle shows: the evening sky above a dark row of houses */
vec3 mirror(vec3 r,float s){ vec3 k=mix(uHaze*1.15,vec3(.3,.38,.62),smoothstep(0.,.65,r.y)); float a=atan(r.z,r.x)*7.; float top=.2+.3*h2(vec2(floor(a),3.)); k=mix(k,uHaze*vec3(.17,.14,.14),(1.-smoothstep(top-.02,top+.02,r.y))*.75); return k+vec3(22.,12.,5.)*pow(max(0.,dot(r,uSun)),320.)*s; }
vec3 air(vec3 c,vec3 p){ vec3 v=p-uCam; float d=length(v), a=1.-exp(-pow(d*.0165,2.)-d*.0045), g=pow(max(0.,dot(v/d,uSun)),6.); return mix(c,uHaze*(.92+vec3(.55,.32,.1)*g),a); }
vec3 day(vec3 alb,vec3 n,float s){ return alb*(vec3(5.2,3.3,1.85)*.62*max(0.,dot(n,uSun))*s+mix(vec3(.2,.16,.14),vec3(.56,.55,.63),n.y*.5+.5)+uHaze*.26*max(0.,dot(n,normalize(vec3(uSun.x,0.,uSun.z))))); }
`;async function kp(s,e,t){let n=(()=>{let R=0;return P=>P.then(O=>(t(++R/27),O))})(),i=n(fetch("assets/shapes.bin").then(R=>{if(!R.ok)throw Error("shapes");return new Response(R.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})),r=Promise.all([...Array(13).keys()].map(R=>n(Ph(`wall${R}.webp`)))),a=Promise.all([0,1,2,3,4,5,6,9,11].map(R=>n(Ph(`relief${R}.webp`)))),[o,l,u,h]=await Promise.all([n(Ii("road.webp",{repeat:1})),n(Ii("sky.webp",{srgb:!1})),n(Ii("cars.webp")),n(Ii("paint.webp",{srgb:!1}))]);Bc=await i;let c=new DataView(Bc).getUint32(0,!0);Bp=JSON.parse(new TextDecoder().decode(new Uint8Array(Bc,4,c))),zp=4+c+(4-c%4)%4;let f=Ts("env"),g=3072,v=new Nn(g,g,{depthTexture:new Ei(g,g,ei),minFilter:Ut,magFilter:Ut});v.depthTexture.compareFunction=mo,v.depthTexture.minFilter=v.depthTexture.magFilter=Vt;let T=new as(-27,27,19,-19,1,110);T.position.copy(Oc).multiplyScalar(55),T.lookAt(0,0,0),T.updateMatrixWorld(),T.updateProjectionMatrix();let x={uShade:{value:v.depthTexture},uSunM:{value:new Je().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse)},uSun:{value:Oc},uHaze:{value:Z(...f.haze)},uCam:{value:Z()},uT:{value:0}},d=await r,S=await Fp(d.map(R=>[R,0,R.height]),1024,!0),_=await Fp((await a).map(R=>[R,0,R.height]),1024,!1);for(let R of[S,_])s.initTexture(R),R.image.data=null;let b=new cn({uniforms:{...x,uW:{value:S},uN:{value:_}},vertexShader:"attribute vec4 col; attribute vec3 nor; varying vec3 vP,vN,vC,vU; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*nor; vC=col.rgb*1.3; vU=vec3(uv,floor(col.a*255.+.5)); gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp sampler2DArray; precision highp sampler2DShadow; uniform sampler2DArray uW,uN; varying vec3 vP,vN,vC,vU; ${Op}
#include <common>
/* glass, and the room behind it: walls, a lamp, curtains, goods on the shelves of the shops */
vec3 pane(vec2 u,float L,vec3 r,vec3 v,vec3 n,float s,bool fac){ vec2 w=u*vec2(4.), f=fract(w), id=floor(w)+floor(n.xz*3.+.5)*17.+L*5.; float a=h2(id), b=h2(id+9.1), e=h2(id+23.7), lit=fac?step(.7,e)*(.45+.55*a):1.; vec3 q=vec3((f.x-.5)*(fac?.2067:.4133),(f.y-.5)*.24,0.), bx=vec3(fac?.101:.2,.115,fac?.3:.34), k=vec3((sign(r.x)*bx.x-q.x)/(r.x+1e-5*sign(r.x)+1e-6),(sign(r.y)*bx.y-q.y)/(r.y+1e-5*sign(r.y)+1e-6),bx.z/r.z); float d=min(k.x,min(k.y,k.z)); vec3 h=q+r*d, t;
 vec3 paper=mix(vec3(.55,.46,.33),mix(vec3(.3,.42,.4),vec3(.56,.3,.24),step(.5,b)),step(.4,a)); if(d==k.y) t=r.y<0.?vec3(.24,.15,.09):vec3(.6,.57,.52); else { vec2 z=d==k.z?h.xy:h.zy; t=paper; if(!fac){ vec2 g=vec2(z.x*46.,(z.y+.115)*22.); float y=fract(g.y), o=h2(floor(g)+id); vec3 hue=.5+.5*cos(6.28*(o*1.7+vec3(0.,.33,.6))); t=y<.12?vec3(.35,.22,.12):y<.45+.45*h2(floor(g)+3.)?mix(hue*hue,vec3(.6,.4,.2),.3)*.8:vec3(.16,.11,.08); if(z.y>.075) t=paper*.6; } else { if(z.y<-.09) t=vec3(.4,.35,.28); if(d==k.z){ if(abs(h.x-(b-.5)*.12)<.024&&h.y<.04) t=vec3(.2,.12,.07); else if(abs(h.x+(a-.5)*.13)<.018&&abs(h.y-.025)<.02) t=vec3(.15,.2,.25); } } }
 vec3 lamp=vec3((a-.5)*.08,.1,.14), warm=mix(vec3(1.5,.86,.4),vec3(1.25,1.05,.8),step(.6,b)); float g=1./(1.+dot(h-lamp,h-lamp)*90.); vec3 c=t*(lit*warm*(.25+1.3*g)+vec3(.035,.035,.045)+vec3(.13,.125,.15)*exp(-h.z*13.)+vec3(2.6,1.6,.9)*s*exp(-h.z*18.)*.6); c+=lit*warm*2.5*smoothstep(.02,.006,length(h.xy-lamp.xy))*step(h.z,.3)*step(.05,h.z);
 if(fac){ float hw=(L<.5?.0434:L<1.5?.0455:L<2.5?.0475:L<3.5?.0455:L<4.5?.0413:.098), tp=(L<1.5?.0756:L<2.5?.081:L<3.5?.0777:L<4.5?.0744:L<5.5?.081:.11); vec2 z=q.xy+r.xy/r.z*.006; vec3 cl=mix(vec3(.72,.66,.54),mix(vec3(.5,.2,.16),vec3(.3,.38,.42),step(.5,e)),step(.6,a)); float on=0.; if(b<.38){ float y=(tp-z.y)/.13; on=step(y,.2+a*.75); cl=vec3(.76,.71,.6)*(.8+.2*step(.3,fract(z.y*190.))); } else if(b<.72&&L<4.5){ float o=hw*(.3+.35*a); on=step(hw-o,abs(z.x)+.006*sin(z.y*30.)); cl*=.65+.35*sin(z.x*900.); } vec3 cc=cl*(vec3(.2,.195,.23)+vec3(3.2,2.05,1.15)*.5*s*max(0.,dot(n,uSun))+lit*warm*.35); c=mix(c,cc,on*(L>5.5?.6:1.)); }
 vec3 nn=normalize(n+(vec3(a,b,e)-.5)*(L>4.5&&fac?.035:.02)), w3=reflect(v,nn); float fz=(fac&&L>4.5?(L>5.5?.26:.17):.06)+.7*pow(1.-max(0.,-dot(v,nn)),4.); return mix(c,mirror(w3,s),min(.92,fz)); }
void main(){ vec3 n=normalize(vN), v=normalize(vP-uCam), c; float L=floor(vU.z+.5), s=lit(vP+n*.012); if(L==13.){ vec3 t=texture(uW,vec3(vU.xy,11.)).rgb; float k=smoothstep(.75,.85,min(t.r,t.b)); c=day(mix(t*1.5*vC,vec3(.85,.8,.7),k),n,s); } else
 if(L>20.5){ vec2 u=vU.xy; vec3 t=texture(uW,vec3(u*.35,8.)).rgb; float q=ns(vP.xz*22.)*.6+ns(vP.xz*60.)*.4; t*=mix(.35,1.15,q); vec2 f=abs(fract(u)-.5); t=mix(t,t*vec3(.62,.48,.36),step(.5,h2(floor(u)+7.))*(.8+.2*step(.5,fract(u.x*9.)))); t=mix(t,texture(uW,vec3(u,10.)).rgb*.7,step(.475,max(f.x,f.y)+(q-.5)*.05)); c=day(t,n,s); if(n.y<0.) c*=.6; }
 else if(L>19.5){ // a broken wall: a rough edge of concrete and brick, and a room behind it
  vec2 u=vU.xy, e=min(u,1.-u); float q=ns(vP.xy*19.+vP.z*23.)*.6+ns(vP.xy*47.-vP.z*41.)*.4, edge=min(min(e.x*1.0,(1.-u.y)*.62),u.y*.62); float w=.05+q*.11;
  if(edge<w){ vec2 k=abs(n.x)>.5?vP.zy:vP.xy; vec3 t=min(e.y*.62,edge+.001)<edge+.0005?texture(uW,vec3(k*1.6,8.)).rgb*.95:texture(uW,vec3(k*2.2,10.)).rgb; t*=.55+.75*q; t*=mix(.45,1.,smoothstep(w,w-.05,edge)); c=day(t,n,s); }
  else { vec3 X=normalize(cross(vec3(0.,1.,0.),n)), r=vec3(dot(v,X),v.y,-dot(v,n)); r.z=max(r.z,.02); vec3 p=vec3((u.x-.5)*.41,(u.y-.5)*.24,0.), b=vec3(.205,.12,.4), k=vec3((sign(r.x)*b.x-p.x)/r.x,(sign(r.y)*b.y-p.y)/r.y,b.z/r.z); float d=min(k.x,min(k.y,k.z)); vec3 h=p+r*d; vec3 paper=mix(vec3(.5,.42,.3),mix(vec3(.28,.4,.38),vec3(.55,.3,.24),step(.5,vC.y)),step(.4,vC.z)); vec3 t; if(d==k.y) t=r.y<0.?vec3(.2,.13,.08)*(.7+.5*step(.5,fract(h.x*28.))):vec3(.5,.48,.44); else { vec2 w2=d==k.z?h.xy:h.zy; t=paper*(.85+.15*step(.5,fract(w2.x*40.))); if(w2.y<-.095) t=vec3(.3,.26,.2); if(d==k.z){ if(abs(h.x-(vC.y-.6)*.2)<.028&&h.y<.045) t=vec3(.16,.1,.06); if(abs(h.x+(vC.x-.8)*.18)<.022&&abs(h.y-.02)<.022) t=vec3(.12,.16,.2)+vec3(.25,.14,.05)*step(.8,vC.x); } }
   float ao=smoothstep(0.,.05,.12-abs(h.y))*.4+.6; ao*=mix(1.,.28,h.z/.4); c=t*ao*(vec3(.5,.45,.42)+vec3(1.6,1.,.55)*max(0.,dot(n,uSun))*s*exp(-h.z*7.)+vec3(1.3,.7,.28)*step(1.05,vC.x)*(1.-h.z)); c*=.55+.45*smoothstep(w,w+.05,edge); } }
 else { vec3 q=vec3(vU.xy,L); bool fac=L<6.5, shop=L==9.; if(!(fac||shop||L==11.)||abs(n.y)>.9){ vec3 t=texture(uW,q).rgb; c=day(t*vC,n,s); }
  else { // a wall with its true relief: the windows lie deep in it, and behind the glass there is a room
   vec2 u=vU.xy*(fac?2.:1.), dx=dFdx(u), dy=dFdy(u); float R=fac?L:shop?7.:8., lod=log2(max(length(dx),length(dy))*1024.+.001); vec3 T=normalize(cross(vec3(0.,1.,0.),n)), B=cross(n,T), t=textureGrad(uW,vec3(u,L),dx,dy).rgb, m=textureGrad(uN,vec3(u,R),dx,dy).rgb; vec2 k=(m.rg*2.-1.)*1.05; vec3 nn=normalize(T*k.x+B*k.y+n*sqrt(max(.06,1.-dot(k,k))));
   if(L==11.||lod>6.||m.b<.25) c=day(t*vC,nn,s); else { vec3 r=vec3(dot(v,T),dot(v,B),max(.12,-dot(v,n))), ls=vec3(dot(uSun,T),dot(uSun,B),dot(uSun,n)); vec2 sc=vec2(fac?1.2097:.6048,1.0417); float dp=L<4.5&&fac?.019:shop?.013:L<5.5?.012:.003; vec2 u1=u+r.xy/r.z*dp*sc; vec3 m1=textureGrad(uN,vec3(u1,R),dx,dy).rgb;
    if(m1.b<.25) c=day(vec3(.42,.37,.3)*vC,n,s*.3)*.75;
    else { float sh=ls.z>.05?smoothstep(.15,.35,textureGrad(uN,vec3(u1+ls.xy/ls.z*dp*sc,R),dx,dy).b)*s:0.; vec3 fr=day(textureGrad(uW,vec3(u1,L),dx,dy).rgb*vC,n,sh), gl=pane(u1,L,r,v,n,sh,fac); c=mix(fr,gl,smoothstep(.55,.85,m1.b)); } }
   if(lod>4.&&L!=11.){ vec3 a=day(t*vC,n,s); vec3 w=reflect(v,n); a=mix(a,mirror(w,0.),smoothstep(.2,.9,m.b)*(L>4.5&&fac?.36:.12)); if(fac) a+=vec3(1.1,.62,.26)*step(.76,h2(floor(u*4.)+L))*smoothstep(.3,.8,m.b)*.36; c=mix(c,a,smoothstep(4.,6.,lod)); } } }
 gl_FragColor=vec4(air(c,vP),1.);
#include <colorspace_fragment>
}`}),w=new qt;e.add(w);let M=R=>(R.matrixAutoUpdate=!1,R.updateMatrix(),R),m=(R,P,O={})=>new cn({side:O.side||Hn,uniforms:{...x,...O.u},vertexShader:"uniform float uT; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; "+R,fragmentShader:`precision highp sampler2DShadow; precision highp sampler2DArray; uniform sampler2D uR,uM; uniform sampler2DArray uW; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; ${Op}
#include <common>
void main(){ vec3 c; ${P} gl_FragColor=vec4(air(c,vP),1.);
#include <colorspace_fragment>
}`});o.anisotropy=8,o.minFilter=Qn;let p=new vt(new An(400,400).rotateX(-Math.PI/2),m("void main(){ vP=position; vN=vec3(0.,1.,0.); vC=vec4(1.); vU=vec2(position.x/8.,position.z/5.2)+vec2(.5,.5); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",`vec3 t=texture2D(uR,vU).rgb, v=normalize(vP-uCam); float far=distance(vP,uCam); vec2 q=(fract(vU)-.5)*vec2(8.,5.2), e=abs(q)-vec2(3.4,1.95), hs=max(abs(q)-vec2(3.1,1.6533),0.); float walk=step(max(e.x,e.y),0.), near=1.-smoothstep(3.,14.,far);
 // fine grain of asphalt and paving that the big picture cannot hold
 vec3 g=texture(uW,vec3(vP.xz*2.6,walk>.5?8.:12.)).rgb; float l=dot(g,vec3(.33))/(walk>.5?.42:.2); t*=mix(1.,clamp(l,.3,1.9),near*.85); float n1=ns(vP.xz*1.7)*.65+ns(vP.xz*6.3)*.35, big=ns(vP.xz*.35); t*=.78+.4*n1; t=mix(t,vec3(dot(t,vec3(.33)))*vec3(.97,.98,1.04),(1.-walk)*.45);
 float ao=1.-.55*exp(-length(hs)*9.), curb=smoothstep(.0,.035,abs(max(e.x,e.y)))*.45+.55; float s=lit(vP); c=day(t*.82,vec3(0.,1.,0.),s)*ao*mix(1.,curb,near);
 // last rain: wet asphalt mirrors the houses and the sky
 float wet=(1.-walk)*smoothstep(.62,.72,n1*.6+big*.5), sheen=(1.-walk)*.22; vec3 n=normalize(vec3((ns(vP.xz*40.)-.5)*.05,1.,(ns(vP.zx*43.)-.5)*.05)), r=reflect(v,n); vec2 dd=(sign(r.xz)*vec2(.9,.94)+vec2(0.))/max(abs(r.xz),vec2(.001)); float hit=min(abs(dd.x),abs(dd.y))*r.y; vec3 m=mix(vec3(.13,.105,.095)*(.7+.6*step(.5,fract(hit*4.2)))+vec3(.5,.26,.1)*step(.75,h2(floor(vec2(vP.x+vP.z,hit)*4.))),mirror(r,s),smoothstep(1.3,1.9,hit)); float fr=.05+.8*pow(1.-max(0.,-v.y),4.); c=mix(c*mix(1.,.55,wet),m,(wet*.85+sheen*(1.-wet))*fr);`,{u:{uR:{value:o},uW:{value:S}}}));p.frustumCulled=!1,w.add(M(p));let N=new vt(new ui(1,48,32),new cn({uniforms:{uS:{value:l}},side:pn,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*300.,1.)); }",fragmentShader:"uniform sampler2D uS; varying vec3 d; void main(){ vec3 v=normalize(d); float u=atan(v.z,v.x)/6.2831853+.5, y=clamp((degrees(asin(v.y))+11.25)/101.25,.002,.998); gl_FragColor=vec4(textureGrad(uS,vec2(u,1.-y),vec2(0.),vec2(0.)).rgb,1.); }"}));N.frustumCulled=!1,N.renderOrder=1,w.add(N),l.wrapS=ci,l.generateMipmaps=!1,l.minFilter=Vt;let C=new Bi(f.px,f.w,f.h,Gn,ti);C.mapping=Qs,C.flipY=!1,C.minFilter=C.magFilter=Vt,C.needsUpdate=!0;{let R=f.w*4,P=new Uint16Array(f.px.length);for(let O=0;O<f.h;O++)P.set(f.px.subarray(O*R,O*R+R),(f.h-1-O)*R);C.image.data=P}let E=new Qr(s);e.environment=E.fromEquirectangular(C).texture,e.environmentIntensity=.8;let F=new Js("#ffcf9c",5.2);F.position.copy(Oc).multiplyScalar(10),e.add(F);let L=new Ws,V=new Yt({side:Lt,colorWrite:!1});L.overrideMaterial=V,L.matrixWorldAutoUpdate=!1;let U={U:x,mat:b,flat:m,cars:u,paint:h,wall:S,ground:0,solids:new Set,dirty:!0,light:F,sun:Oc,haze:x.uHaze.value,update(R,P){x.uT.value=R,x.uCam.value.copy(P)},shade(){if(!U.dirty)return;U.dirty=!1;let R=s.xr.enabled,P=s.getRenderTarget();s.xr.enabled=!1;let O=[...U.solids],H=O.map(W=>W.parent);O.forEach(W=>{W.parent=L}),L.children=O,s.setRenderTarget(v),s.clear(),s.render(L,T),s.setRenderTarget(P),s.xr.enabled=R,O.forEach((W,X)=>{W.parent=H[X]}),L.children=[]}};return U}async function Hp(s){let e=Ts("arm"),t=Ts("hair"),n=await Ii("arm.webp"),i=await Ii("skin_n.webp",{srgb:!1,repeat:11}),r=[],a=(x,d,S)=>{let _=new wt,b=M=>{let m=new Float32Array(M);if(d)for(let p=0;p<m.length;p+=3)m[p]*=-1;return new Tt(m,3)};_.setAttribute("position",b(x.pos)),_.setAttribute("normal",b(x.nor)),S?(_.setAttribute("pos2",b(x.pos2)),_.setAttribute("nor2",b(x.nor2)),_.setAttribute("uv",new Tt(x.uv,2))):_.setAttribute("color",new Tt(x.col,4,!0));let w=x.idx.slice();if(d)for(let M=0;M<w.length;M+=3)[w[M],w[M+1]]=[w[M+1],w[M]];return _.setIndex(new Tt(w,1)),_};for(let x of[!0,!1]){let d={uHand:{value:new Je},uArm:{value:new Je},uFist:{value:0}},S=(w,M)=>(w.onBeforeCompile=m=>{Object.assign(m.uniforms,d),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uHand,uArm; uniform float uFist; ${M?"attribute vec3 pos2,nor2;":"varying vec3 vRoot;"}`).replace("#include <beginnormal_vertex>",`float kw=smoothstep(-.03,.075,position.z); vec3 n0=${M?"mix(nor2,normal,uFist)":"normal"}; vec3 objectNormal=normalize(mix(mat3(uHand)*n0,mat3(uArm)*n0,kw));`).replace("#include <begin_vertex>",`vec3 p0=${M?"mix(pos2,position,uFist)":"position"}; vec3 transformed=mix((uHand*vec4(p0,1.)).xyz,(uArm*vec4(p0,1.)).xyz,kw);`),m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`if(length(vViewPosition)<.25+.025*fract(sin(dot(floor(gl_FragCoord.xy*.5),vec2(12.9898,78.233)))*43758.5453)) discard;
#include <map_fragment>`),M||(m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <color_fragment>","diffuseColor.rgb*=vColor.rgb*vColor.rgb;"))},w.customProgramCacheKey=()=>"arm"+M,w),_=new vt(a(e,x,!0),S(new Rn({map:n,normalMap:i,normalScale:new Se(1.3,1.3),color:"#94837c",roughness:.62}),!0)),b=new vt(a(t,x,!1),S(new Rn({vertexColors:!0,roughness:.55,side:Lt,envMapIntensity:.6}),!1));for(let w of[b,_])w.frustumCulled=!1,w.matrixAutoUpdate=!1,w.visible=!1,s.add(w);r.push({left:x,side:x?-1:1,u:d,skin:_,hair:b,pos:Z(0,1,-.3),quat:new ft,fist:0,want:1,knuckle:Z(),last:Z(),vel:Z(),hist:[],elbow:Z(),wrist:Z(),on:!1,rest:0})}let o=Z(0,-.035,-.17),l=Z(0,-.03,-.25),u=Z(),h=new ft,c=Z(),f=Z(),g=Z(),v=Z(),T=new wn;return{L:r,update(x,d,S,_){x.fist+=ke(x.want-x.fist,-d*9,d*9),x.u.uFist.value=x.fist,x.wrist.copy(o).negate().applyQuaternion(x.quat).add(x.pos),x.u.uHand.value.compose(x.wrist,x.quat,Z(1,1,1)),u.set(0,0,1).applyQuaternion(x.quat),T.setFromQuaternion(_,"YXZ"),c.set(x.side*.26,-.42,.12).applyAxisAngle(Z(0,1,0),T.y).add(S).sub(x.wrist).normalize(),v.copy(u).multiplyScalar(.45).addScaledVector(c,.75).normalize(),g.set(0,1,0).applyQuaternion(x.quat),f.crossVectors(g,v).normalize(),g.crossVectors(v,f),x.u.uArm.value.makeBasis(f,g,v).setPosition(x.wrist),x.elbow.copy(x.wrist).addScaledVector(v,.56),x.last.copy(x.knuckle),x.knuckle.copy(l).applyQuaternion(x.quat).add(x.wrist),x.hist.push([x.knuckle.clone(),d]),x.hist.length>4&&x.hist.shift();let b=0;for(let w=1;w<x.hist.length;w++)b+=x.hist[w][1];b>0&&x.vel.copy(x.knuckle).sub(x.hist[0][0]).divideScalar(b),x.skin.visible=x.hair.visible=x.on}}}var Lh={right:new ft().setFromRotationMatrix(new Je().makeBasis(Z(0,0,1),Z(1,0,0),Z(0,1,0))),left:new ft().setFromRotationMatrix(new Je().makeBasis(Z(0,0,-1),Z(-1,0,0),Z(0,1,0)))};var At=(s,e)=>s+Math.random()*(e-s),Xi=new It,zc=new Je().makeScale(0,0,0);async function Vp(s,e){let n=await Ii("boom.webp",{srgb:!1}),i=new An(1,1),r=new eo;n.generateMipmaps=!1,n.minFilter=Vt,r.index=i.index,r.setAttribute("position",i.attributes.position);let a=new En(new Float32Array(336),4),o=new En(new Float32Array(336),4);for(let _ of[a,o])_.setUsage(Vi);r.setAttribute("iP",a),r.setAttribute("iD",o),r.instanceCount=0;let l=new vt(r,new cn({transparent:!0,depthWrite:!1,blending:zl,blendSrc:kl,blendDst:so,uniforms:{uB:{value:n},...e.U},vertexShader:"attribute vec4 iP,iD; uniform vec3 uCam; varying vec2 u; varying vec4 k; varying vec3 vP; void main(){ vec3 f=normalize(uCam-iP.xyz), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); float c=cos(iD.y),s=sin(iD.y); vec2 p=mat2(c,s,-s,c)*position.xy; u=position.xy+.5; k=iD; vP=iP.xyz+(r*p.x+o*p.y)*iP.w; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`uniform sampler2D uB; uniform vec3 uHaze,uCam; varying vec2 u; varying vec4 k; varying vec3 vP;
#include <common>
vec4 fr(float i){ return texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+vec2(u.x,1.-u.y)*.96+.02)*.125); } void main(){ float i=floor(k.x); vec4 t=mix(fr(i),fr(min(63.,i+1.)),k.x-i); float a=t.a*k.z; if(a<.012) discard; float du=step(k.w,-.5); float g=t.g*max(0.,k.w); vec3 alb=mix(vec3(.03),vec3(.13,.12,.115),smoothstep(10.,50.,k.x)); alb=mix(alb,mix(vec3(.36,.31,.26),vec3(.62,.68,.74),step(k.w,-1.5)),du); vec3 c=alb*(vec3(5.2,2.9,1.3)*pow(t.r,1.3)*1.2+uHaze*(t.b*.9+.15)); c+=vec3(pow(g,1.5)*8.,pow(g,2.4)*3.2,pow(g,4.4)*1.2)+vec3(.9,.25,.04)*g*(1.-t.r)*1.2; float d=distance(vP,uCam); c=mix(c,uHaze,1.-exp(-d*.02)); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a,a); }`}));l.frustumCulled=!1,l.renderOrder=6,s.add(l);let u=[],h=(_,b,w)=>{let M=new $n(b,w,_);M.frustumCulled=!1,M.instanceMatrix.setUsage(Vi);for(let m=0;m<_;m++)M.setMatrixAt(m,zc);return M.setColorAt(0,new qe),s.add(M),{I:M,n:_,i:0,L:[]}},c=h(110,new yn(.3,1,1,4),new Yt),f=(()=>{let _=new wt;return _.setAttribute("position",new pt([-1,0,-.5,.2,.25,-.6,1,0,.1,.4,-.2,.6,-.7,.15,.5],3)),_.setIndex([0,1,4,1,3,4,1,2,3]),_.computeVertexNormals(),h(90,_,new Rn({roughness:.5,metalness:.3,side:Lt}))})(),g=h(48,new yn(.6,1,1,5),new Yt({color:new qe(9,6,2.2)})),v=new qe,T=Z(0,1,0),x=Z(),d=(_,b,w,M,m,p)=>{let N=_.i++%_.n;_.L[N]={p:b.clone(),v:w,life:M,max:M,s:m,r:Z(At(0,6),At(0,6),At(0,6)),w:Z(At(-9,9),At(-9,9),At(-9,9))},_.I.setColorAt(N,v.set(p)),_.I.instanceColor&&(_.I.instanceColor.needsUpdate=!0)},S=(_,b,w,M,m,p,N={})=>{u.length>=84&&u.shift(),u.push({p:_.clone(),s0:b,s1:w,f0:M,f1:m,life:p,t:-(N.wait||0),v:N.v||Z(),r:At(0,6.28),a:N.a??1,heat:(N.heat??1)-(N.white||0)})};return{cloud:S,bullets:g,OFF:zc,boom(_,b=1,w=Z()){for(let M=0;M<4;M++)S(Z(At(-1,1),At(-.8,1),At(-1,1)).multiplyScalar(.16*b).add(_),.22*b,At(.5,.75)*b,1,44,At(1,1.5),{v:w.clone().multiplyScalar(.12).add(Z(0,.25,0)),wait:M*.03});S(_,.35*b,.55*b,0,12,.22,{heat:1.15})},burst(_,b,w,M=26,m=1){for(let p=0;p<M;p++)x.set(At(-1,1),At(-.7,1),At(-1,1)).normalize(),d(c,_,x.clone().multiplyScalar(At(1,4.5)*m).addScaledVector(b,At(.1,.7)),At(.25,.8),At(.0012,.0026),new qe(9,4.5,1.4));if(w)for(let p=0;p<M*.7;p++)x.set(At(-1,1),At(-.5,1),At(-1,1)),d(f,_,x.clone().multiplyScalar(At(.4,2)*m).addScaledVector(b,At(.1,.8)),At(1.2,2.6),At(.006,.024),w[p%w.length])},dust(_,b=1,w=Z(),M=0){S(_,.18*b,At(.5,.75)*b,20,62,At(1.5,2.6),{v:w.clone().multiplyScalar(.2).add(Z(At(-.06,.06),At(.02,.14),At(-.06,.06))),heat:-1,a:.62,wait:M})},water(_,b=1){S(Z(_.x,.05,_.z),.06,.3*b,22,58,.75,{v:Z(At(-.12,.12),1.15*b,At(-.12,.12)),heat:-1,a:.75,white:1})},smoke(_,b,w=1){S(_,.1*w,.34*w,18,60,1.6,{v:b.clone().multiplyScalar(.1).add(Z(0,.12,0)),heat:0,a:.75})},update(_,b){for(let M=u.length-1;M>=0;M--){let m=u[M];if(m.t+=_/m.life,m.t>=1){u.splice(M,1);continue}m.p.addScaledVector(m.v,_),m.z=m.p.distanceToSquared(b)}let w=u.filter(M=>M.t>=0).sort((M,m)=>m.z-M.z);w.forEach((M,m)=>{let p=1-(1-M.t)**2.2,N=_n(M.s0,M.s1,p),C=ke((Math.sqrt(M.z)-N*.5)*5,.12,1);a.setXYZW(m,M.p.x,M.p.y,M.p.z,N),o.setXYZW(m,_n(M.f0,M.f1,M.t),M.r,M.a*C*ke((1-M.t)*4),M.heat)}),r.instanceCount=w.length,a.needsUpdate=o.needsUpdate=!0,c.L.forEach((M,m)=>{if(M.life<=0)return;if(M.life-=_,M.life<=0)return c.I.setMatrixAt(m,zc);M.v.y-=5*_,M.v.multiplyScalar(1-_*1.6),M.p.addScaledVector(M.v,_);let p=M.v.length();Xi.position.copy(M.p),Xi.quaternion.setFromUnitVectors(T,x.copy(M.v).divideScalar(p||1));let N=M.s*M.life/M.max;Xi.scale.set(N,.006+p*.016,N),Xi.updateMatrix(),c.I.setMatrixAt(m,Xi.matrix)}),c.I.instanceMatrix.needsUpdate=!0,f.L.forEach((M,m)=>{if(!(M.life<=0)){if(M.life-=_,M.life<=0)return f.I.setMatrixAt(m,zc);M.v.y-=4*_,M.v.multiplyScalar(1-_*.8),M.p.addScaledVector(M.v,_),Xi.position.copy(M.p),Xi.rotation.set(M.r.x+=M.w.x*_,M.r.y+=M.w.y*_,M.r.z+=M.w.z*_),Xi.scale.setScalar(M.s*Math.min(1,M.life*3)),Xi.updateMatrix(),f.I.setMatrixAt(m,Xi.matrix)}}),f.I.instanceMatrix.needsUpdate=!0}}}var Ne,Fn,na={},Hc,qi,nr=0,Gp=0,Wp=["boom1","boom2","heli","plane","shot"],zy=Promise.all(Wp.map(s=>fetch(`assets/${s}.mp3`).then(e=>e.arrayBuffer()).catch(()=>null))),vn=(s,e=1.4)=>{let t=Ne.createPanner();return t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.connect(Fn),t.move=n=>{t.positionX.value=n.x,t.positionY.value=n.y,t.positionZ.value=n.z},t.move(s),t},Gt=(s,e,t,n,i,r="lowpass",a=0)=>{let o=Ne.currentTime+a,l=Ne.createBufferSource(),u=Ne.createBiquadFilter(),h=Ne.createGain();l.buffer=Hc,u.type=r,u.frequency.setValueAtTime(e,o),u.frequency.exponentialRampToValueAtTime(t,o+n),h.gain.setValueAtTime(i,o),h.gain.exponentialRampToValueAtTime(.001,o+n),l.connect(u).connect(h).connect(s),l.start(o,Math.random()),l.stop(o+n)},$t=(s,e,t,n,i,r="sine",a=0)=>{let o=Ne.currentTime+a,l=Ne.createOscillator(),u=Ne.createGain();l.type=r,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(t,o+n),u.gain.setValueAtTime(i,o),u.gain.exponentialRampToValueAtTime(.001,o+n),l.connect(u).connect(s),l.start(o),l.stop(o+n)},kc=(s,e,t,n=1,i=0)=>{if(!na[s])return;let r=Ne.createBufferSource(),a=Ne.createGain();r.buffer=na[s],r.playbackRate.value=n,a.gain.value=t,r.connect(a).connect(e),r.start(Ne.currentTime+i)},_e={async start(){if(Ne)return Ne.resume();Ne=new AudioContext;let s=Ne.createDynamicsCompressor();Fn=Ne.createGain(),Fn.gain.value=.9,Fn.connect(s).connect(Ne.destination),Hc=Ne.createBuffer(1,Ne.sampleRate*3,Ne.sampleRate);let e=Hc.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=Math.random()*2-1;let t=Ne.createBufferSource(),n=Ne.createBiquadFilter(),i=Ne.createGain(),r=Ne.createOscillator(),a=Ne.createGain();t.buffer=Hc,t.loop=!0,n.type="bandpass",n.frequency.value=330,n.Q.value=.5,i.gain.value=.07,r.frequency.value=.13,a.gain.value=.03,r.connect(a).connect(i.gain),t.connect(n).connect(i).connect(Fn),t.start(),r.start(),(await zy).forEach((o,l)=>o&&Ne.decodeAudioData(o).then(u=>na[Wp[l]]=u,()=>{}))},ears(s,e,t){if(!Ne)return;let n=Ne.listener;n.positionX?(n.positionX.value=s.x,n.positionY.value=s.y,n.positionZ.value=s.z,n.forwardX.value=e.x,n.forwardY.value=e.y,n.forwardZ.value=e.z,n.upX.value=t.x,n.upY.value=t.y,n.upZ.value=t.z):(n.setPosition(s.x,s.y,s.z),n.setOrientation(e.x,e.y,e.z,t.x,t.y,t.z))},engine(s,e){if(!Ne||!na[s])return null;let t=vn(e,1.1),n=Ne.createBufferSource(),i=Ne.createGain();return n.buffer=na[s],n.loop=!0,n.playbackRate.value=s==="plane"?1.15+Math.random()*.2:1,i.gain.value=.55,n.connect(i).connect(t),n.start(0,Math.random()*na[s].duration),{move:(r,a)=>{t.move(r),a&&(n.playbackRate.value=a)},stop:()=>{i.gain.setTargetAtTime(0,Ne.currentTime,.05),n.stop(Ne.currentTime+.3),setTimeout(()=>t.disconnect(),500)}}},smash(s,e=1){if(!Ne)return;let t=vn(s,3);$t(t,150,34,.28,1.3*e),Gt(t,5200,300,.3,.9*e);for(let n of[412,633,1120,1730])$t(t,n*(1+Math.random()*.1),n*.92,.25+Math.random()*.3,.13*e,"triangle",.01);kc("boom1",t,.95*e,1.05,.03)},bump(s){if(!Ne)return;let e=vn(s,2);$t(e,120,50,.14,.7),Gt(e,1800,300,.12,.4)},clang(s){if(!Ne)return;let e=vn(s,1.5);$t(e,900+Math.random()*500,500,.09,.25,"triangle"),Gt(e,4e3,1200,.05,.3,"highpass")},hurt(){Ne&&($t(Fn,95,42,.3,.8),Gt(Fn,700,90,.25,.6))},fall(s,e){Ne&&kc("boom2",vn(s,9),1,.85,e)},gun(s){Ne&&kc("shot",vn(s,2.2),.5,.95+Math.random()*.15)},woosh(s){Ne&&Gt(vn(s,1),400,1400,.16,.25,"bandpass")},howl(){if(!Ne)return;let s=Ne.currentTime,e=Ne.createBiquadFilter(),t=Ne.createGain(),n=Ne.createWaveShaper(),i=new Float32Array(256);for(let r=0;r<256;r++)i[r]=Math.tanh((r/128-1)*5);n.curve=i,e.type="lowpass",e.Q.value=3,e.frequency.setValueAtTime(300,s),e.frequency.linearRampToValueAtTime(1150,s+.35),e.frequency.linearRampToValueAtTime(240,s+1.7),t.gain.setValueAtTime(.001,s),t.gain.linearRampToValueAtTime(.75,s+.15),t.gain.setValueAtTime(.75,s+.9),t.gain.exponentialRampToValueAtTime(.001,s+1.9),n.connect(e).connect(t).connect(Fn);for(let r of[1,1.51,2.02]){let a=Ne.createOscillator(),o=Ne.createOscillator(),l=Ne.createGain();a.type="sawtooth",a.frequency.setValueAtTime(62*r,s),a.frequency.linearRampToValueAtTime(104*r,s+.35),a.frequency.linearRampToValueAtTime(48*r,s+1.8),o.frequency.value=23+r*5,l.gain.value=14*r,o.connect(l).connect(a.frequency),a.connect(n),a.start(s),o.start(s),a.stop(s+1.9),o.stop(s+1.9)}Gt(Fn,900,200,1.6,.5,"bandpass")},beast(s,e=1){if(!Ne)return;let t=Ne.currentTime,n=.7+e,i=vn(s,4),r=Ne.createBiquadFilter(),a=Ne.createBiquadFilter(),o=Ne.createGain(),l=Ne.createWaveShaper(),u=new Float32Array(256);for(let h=0;h<256;h++)u[h]=Math.tanh((h/128-1)*7);l.curve=u,r.type="lowpass",r.Q.value=4,r.frequency.setValueAtTime(240,t),r.frequency.linearRampToValueAtTime(900+e*500,t+n*.28),r.frequency.linearRampToValueAtTime(200,t+n),a.type="peaking",a.frequency.setValueAtTime(420,t),a.frequency.linearRampToValueAtTime(760,t+n*.4),a.frequency.linearRampToValueAtTime(300,t+n),a.gain.value=12,a.Q.value=2,o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.95*Math.min(1.2,e),t+.12),o.gain.setValueAtTime(.8*Math.min(1.2,e),t+n*.6),o.gain.exponentialRampToValueAtTime(.001,t+n),l.connect(r).connect(a).connect(o).connect(i);for(let[h,c]of[[1,27],[1.34,31],[2.7,43]]){let f=Ne.createOscillator(),g=Ne.createOscillator(),v=Ne.createGain();f.type="sawtooth",f.frequency.setValueAtTime(48*h,t),f.frequency.linearRampToValueAtTime(92*h,t+n*.3),f.frequency.linearRampToValueAtTime(34*h,t+n),g.type="square",g.frequency.value=c,v.gain.value=20*h,g.connect(v).connect(f.frequency),f.connect(l),f.start(t),g.start(t),f.stop(t+n),g.stop(t+n)}Gt(i,1500,320,n,.7*e,"bandpass"),Gt(i,180,60,n*1.1,1.1*e)},thump(s,e=1){if(!Ne)return;let t=vn(s,2.4);$t(t,135,38,.22,1.3*e),Gt(t,1500,160,.16,.8*e)},snap(s){if(!Ne)return;let e=vn(s,2);$t(e,260,70,.1,.9,"square"),Gt(e,5200,900,.09,.9)},squish(s){if(!Ne)return;let e=vn(s,1.2);Gt(e,1700,260,.13,.55,"bandpass"),$t(e,230,70,.12,.45)},chest(){Ne&&($t(Fn,120,52,.16,.9),Gt(Fn,500,90,.08,.4))},cannon(s){if(!Ne)return;let e=vn(s,3);kc("boom2",e,1,1.5),$t(e,130,34,.3,1),Gt(e,3e3,200,.25,.7)},good(){Ne&&[392,523,659,784].forEach((s,e)=>$t(Fn,s,s,.35,.22,"triangle",e*.09))},step(s,e=1){if(!Ne)return;let t=vn(s,2);$t(t,62,30,.3,.9*e),Gt(t,380,60,.22,.5*e)},crunch(s,e=1){if(!Ne)return;let t=vn(s,1.6);Gt(t,3400,500,.16,.7*e);for(let n of[310,520,870,1390])$t(t,n*(1+Math.random()*.3),n*.55,.1+Math.random()*.16,.16*e,"square",Math.random()*.05);$t(t,110,45,.16,.7*e),Gt(t,7e3,5200,.3,.16*e,"highpass",.04)},wall(s,e=1){if(!Ne)return;let t=vn(s,2.2);$t(t,92,30,.34,1.2*e),Gt(t,2400,160,.5,.9*e),Gt(t,900,90,1.1,.5*e,"lowpass",.1);for(let n=0;n<6;n++)Gt(t,1900+Math.random()*2500,500,.05,.35*e,"bandpass",.15+Math.random()*.8);Gt(t,8e3,6e3,.35,.14*e,"highpass",.03)},roar(s,e=1){if(!Ne)return;let t=vn(s,5);Gt(t,260,60,3.4,1.5*e),Gt(t,1300,140,2.6,.55*e),$t(t,44,24,2.6,1.1*e)},music(s,e){if(!Ne)return;if(!e){nr=0;return}qi||(qi=Ne.createGain(),qi.gain.value=.34,qi.connect(Fn));let t=Ne.currentTime;for((!nr||nr<t-.5)&&(nr=t+.1);nr<t+.16;){let n=Gp++%16,i=Math.floor(Gp/16)%4,r=Math.max(0,nr-t),a=(o,l,u=.3)=>{$t(qi,o,o*.42,u,l,"sine",r),Gt(qi,700,90,.07,l*.4,"lowpass",r)};if(n===0&&a(88,1.2,.5),(n===6||n===10)&&a(74,.8),s>.25&&((n===3||n===14)&&a(110,.6,.2),n%4===2&&Gt(qi,6500,4200,.05,.22,"highpass",r)),s>.5){if(n%2===0){let o=[55,55,65.4,49][i]*(n===12?1.5:1);$t(qi,o,o*.99,.17,.42,"triangle",r),$t(qi,o*2,o*1.98,.12,.1,"sawtooth",r)}(n===13||n===15)&&a(150,.5,.14)}if(s>.75&&(n===0||n===11))for(let o of[1,1.5,2])$t(qi,[110,110,130.8,98][i]*o,[110,110,130.8,98][i]*o*.985,n?.22:.5,.13,"sawtooth",r);nr+=60/(92+s*26)/4}},scream(s){if(!Ne)return;let e=vn(s,2);for(let t=0;t<5;t++){let n=Ne.currentTime+Math.random()*.5,i=520+Math.random()*620,r=.35+Math.random()*.6,a=Ne.createOscillator(),o=Ne.createOscillator(),l=Ne.createGain(),u=Ne.createBiquadFilter(),h=Ne.createGain();a.type="sawtooth",a.frequency.setValueAtTime(i*.8,n),a.frequency.linearRampToValueAtTime(i*1.25,n+r*.3),a.frequency.linearRampToValueAtTime(i*.75,n+r),o.frequency.value=6+Math.random()*3,l.gain.value=22,o.connect(l).connect(a.frequency),u.type="bandpass",u.frequency.value=1100+Math.random()*900,u.Q.value=2.2,h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(.13,n+.06),h.gain.exponentialRampToValueAtTime(.001,n+r),a.connect(u).connect(h).connect(e),a.start(n),o.start(n),a.stop(n+r),o.stop(n+r)}},spray(s){if(Ne){let e=vn(s,1.6);Gt(e,5200,2600,9,.4,"highpass"),Gt(e,900,500,9,.22,"bandpass")}},drum(){if(Ne)for(let s=0;s<4;s++)$t(Fn,105,44,.22,.8,"sine",s*.17)},end(){Ne&&$t(Fn,220,55,1.2,.5,"triangle")}};var sn=(s,e)=>s+Math.random()*(e-s),ia=Z(0,1,0),ky=new ft,fi=Z(),jt=Z(),Xp=Z(),qp=new Je,Yp=(s,e,t)=>{qp.lookAt(Z(),e,ia),s.quaternion.setFromRotationMatrix(qp).multiply(ky.setFromAxisAngle(Z(0,0,1),t))},Hy={plane:[[Z(0,.01,-.02),Z(.05,.06,.3)],[Z(0,.015,-.155),Z(.36,.07,.07)]],heli:[[Z(0,.1,0),Z(.09,.1,.22)],[Z(0,.11,.35),Z(.04,.06,.2)],[Z(0,.2,.01),Z(.3,.02,.3)]]},Vy={plane:["#c9a93a","#2c6ea0","#b8b4a8","#3c3834"],heli:["#4a5320","#77786e","#23251f"]};async function Zp(s,e,t,n){let i={},r={},a={plane:["body","tail","wing"],heli:["body","tail"]};for(let d of["plane","heli"]){r[d]=new Rn({map:await Ii(d+".webp"),roughness:d==="plane"?.42:.7,metalness:.08,side:Lt});for(let S of a[d]){let _=Ts(`${d}_${S}`),b=new wt;b.setAttribute("position",new Tt(_.pos,3)),b.setAttribute("normal",new Tt(_.nor,3)),b.setAttribute("uv",new Tt(_.uv,2)),b.setIndex(new Tt(_.idx,1)),b.computeBoundingBox();let w=b.boundingBox.getCenter(Z());b.translate(-w.x,-w.y,-w.z),i[d+S]=[b,w]}}let o=(d,S,_)=>{let b=Object.assign(document.createElement("canvas"),{width:128,height:128}),w=b.getContext("2d");w.translate(64,64);for(let m=0;m<120;m++)w.fillStyle=`rgba(${S},${.12+.3*Math.abs(Math.cos(m/120*Math.PI*_))**10})`,w.beginPath(),w.moveTo(0,0),w.arc(0,0,63,m/120*6.2832,(m+1.1)/120*6.2832),w.fill();let M=new wi(b);return M.colorSpace=Ht,[new Ys(d,28),new Yt({map:M,transparent:!0,depthWrite:!1,side:Lt,color:"#9a8878"})]},l=o(.098,"60,45,34",2),u=o(.49,"30,30,30",2),h=[],c=[],f=[],g=[],v={L:h,wrecks:c,bul:f,flying:g,fwd:Z(0,0,-1)},T=d=>{let S=new qt;S.userData.parts=a[d].map(b=>{let[w,M]=i[d+b],m=new vt(w,r[d]);return m.position.copy(M),m.name=b,S.add(m),m});let _=new vt(...d==="plane"?l:u);return d==="plane"?_.position.set(0,.009,-.246):(_.rotation.x=-Math.PI/2,_.position.set(0,.2,.015)),_.renderOrder=4,S.add(_),S.userData.spin=_,S},x=(d,S,_)=>{let b=Z(0,d.kind==="plane"?.04:.02,-.26).applyQuaternion(d.g.quaternion).add(d.p),w=S.clone().sub(b).normalize().multiplyScalar(_);f.push({p:b,v:w,life:5,who:d}),_e.gun(b),e.cloud(b,.05,.1,2,10,.08)};return Object.assign(v,{clear(){for(let d of h)s.remove(d.g),d.snd?.stop();h.length=0,f.length=0;for(let d of g)s.remove(d.g);g.length=0},shell(d,S,_,b=0){f.push({p:d.clone(),v:S.clone(),life:7,big:!0,who:_,g:b,s:0})},grab(d,S){let _=-1,b=S;if(h.forEach((M,m)=>{let p=M.p.distanceTo(d);p<b&&(b=p,_=m)}),_<0)return null;let w=h[_];return h.splice(_,1),w.snd?.stop(),w},hurl(d,S){d.v.copy(S),d.t=0,d.ax=Z(sn(-1,1),sn(-1,1),sn(-1,1)).normalize(),g.push(d)},add(d,S,_,b=0){let w=0;for(let p=0;p<14;p++){w=-b+sn(-.9,.9);let N=!0;for(let C=3;C<16&&N;C+=1)n.solid(fi.set(Math.sin(w)*C+_.x,3.5,-Math.cos(w)*C+_.z),.25)&&(N=!1);if(N)break}let M=T(d),m={kind:d,g:M,p:Z(Math.sin(w)*15+_.x,sn(3.6,5),-Math.cos(w)*15+_.z),v:Z(),roll:0,t:0,mode:"come",side:Math.random()<.5?-1:1,next:sn(1,2),gone:0,hp:1,wave:S,passes:0,shy:0};return m.goal=Z(),m.v.copy(_).sub(m.p).normalize().multiplyScalar(5),h.push(m),s.add(M),m.snd=_e.engine(d,m.p),this.aim(m,_),m},aim(d,S){let _=fi.copy(d.p).sub(S).setY(0).normalize(),b=jt.crossVectors(_,ia);if(d.goal.copy(S).addScaledVector(_,d.kind==="plane"?.45:.78).addScaledVector(b,d.side*(d.kind==="plane"?sn(.42,.6):sn(0,.3))),d.goal.y=S.y+(d.kind==="plane"?sn(-.32,.08):sn(-.42,-.2)),d.goal.y=Math.max(.75,d.goal.y),d.off=(d.off||Z()).copy(d.goal).sub(S),d.kind==="heli"||n.solid(d.goal,.3)){let w=-1;for(let M=0;M<18;M++){let m=Math.random()*6.283,p=d.kind==="plane"?.66:.78;jt.set(Math.sin(m)*p,d.off.y,-Math.cos(m)*p);let N=!n.solid(fi.copy(S).add(jt),.3),C=(N?2:0)+jt.dot(_)*.4+Math.min(.62,jt.dot(v.fwd))*3.4+Math.random()*.4;C>w&&(w=C,d.off.copy(jt))}}},update(d,S,_,b,w){for(let m=h.length-1;m>=0;m--){let p=h[m],N=p.p.distanceTo(_),C=1+Math.min(1,p.wave*.07);p.t+=d,p.shy-=d,p.goal.copy(_).add(p.off);let E=fi,F;if(p.kind==="plane"){if(p.mode==="come"){F=_n(1.05,4.6,ke((N-1.2)/5))*(N<2?1:C),E.copy(p.goal);let V=Math.hypot(p.goal.x-p.p.x,p.goal.z-p.p.z);E.y=_n(p.goal.y,3.3,ke((V-1.1)/2.6)),E.sub(p.p);let U=E.dot(p.v);(E.length()<.16||N<1.4&&U<0)&&(p.mode="pass",p.out=p.v.clone().normalize(),p.passT=0,_e.woosh(p.p)),E.normalize().multiplyScalar(F)}else{p.passT+=d;let V=p.out;if(F=_n(1.3,4.6,ke((p.passT-.5)/1.5)),E.copy(V).setY(.75+(p.p.y>3.6?-.7:0)).normalize().multiplyScalar(F),p.passT>1.7){if(p.out.lerp(jt.copy(_).addScaledVector(v.fwd,7.5).addScaledVector(Xp.crossVectors(v.fwd,ia),p.side*1.5).sub(p.p).setY(0).normalize(),Math.min(1,d*1.8)).normalize(),N>5.5&&(jt.copy(p.p).sub(_).normalize().dot(v.fwd)>.35||p.passT>8)){if(p.passes++,p.passes>7){this.drop(m),w.away(p);continue}p.mode="come",p.side*=-1,this.aim(p,_)}N>20&&(p.mode="come",this.aim(p,_))}}p.v.lerp(E,1-Math.exp(-d*(N<3?7:2.2)));let L=jt.copy(p.v).cross(E).y;p.roll+=(ke(L*.12+(p.mode==="pass"&&p.passT<.7?p.side*.45:0),-.9,.9)-p.roll)*Math.min(1,d*3),p.p.addScaledVector(p.v,d),Yp(p.g,p.v,p.roll)}else{let L=p.mode==="come"?1.7:0;if(p.mode==="come"){if((p.wayT=(p.wayT||0)-d)<0){p.wayT=.5;let R=-9,P=p.way||p.p.clone().sub(_).setY(0).normalize();p.way=p.way||Z();let O=P.x,H=P.z;for(let W=0;W<24;W++){let X=W/24*6.283,ie=Math.sin(X),de=Math.cos(X),J=0;for(let be of[.8,1.25,1.7,2.4,3.2]){if(n.solid(Xp.set(_.x+ie*be,2.3,_.z+de*be),.28))break;J++}let te=Math.min(J,4)+(ie*v.fwd.x+de*v.fwd.z)*1.5+(ie*P.x+de*P.z)*.5;te>R&&(R=te,O=ie,H=de)}p.way.set(O,0,H)}E.copy(p.way).multiplyScalar(N>4.5?3:L).add(_),E.y=(N>4.5?3.3:2.5)+Math.sin(S+p.side)*.15,p.hover=(p.hover||0)+(N<3.6?d:0),p.hover>.8&&(p.mode="near",p.nearT=0,this.aim(p,_))}else if(p.mode==="near"){E.copy(p.goal),Math.hypot(p.goal.x-p.p.x,p.goal.z-p.p.z)>.7&&(E.y=2.3),E.x+=Math.sin(S*1.7+p.side)*.08,E.y+=Math.sin(S*2.3)*.05,p.nearT+=d;{let R=p.p.x-_.x,P=p.p.z-_.z,O=Math.hypot(R,P)||1;if(p.lost=p.off.dot(v.fwd)<.5?(p.lost||0)+d:0,p.lost>.7&&(p.lost=0,this.aim(p,_),p.goal.copy(_).add(p.off),E.copy(p.goal)),(R*p.off.x+P*p.off.z)/O<.3){let W=Math.sign(R*p.off.z-P*p.off.x)||1;E.set(_.x+(R/O*.5-P/O*W)*.95,p.goal.y+.15,_.z+(P/O*.5+R/O*W)*.95)}O<.6&&(E.x+=R/O*.5,E.z+=P/O*.5)}p.nearT>18&&(p.mode="back",p.backT=0,p.passes++,p.passes>2&&(p.leave=!0))}else{if(E.copy(p.p).sub(_).setY(0).normalize().multiplyScalar(p.leave?40:2.6).add(_),E.y=p.leave?7:2.6,p.backT+=d,p.leave&&N>24){this.drop(m),w.away(p);continue}!p.leave&&p.backT>2&&(p.mode="come",p.hover=.3)}E.sub(p.p);let V=E.length();E.multiplyScalar(Math.min(p.mode==="near"?2.6:4.5,V*(p.mode==="near"?1.7:1.4))/(V||1)),p.shy>0&&E.copy(p.v),p.v.lerp(E,1-Math.exp(-d*(p.mode==="near"?5:2.4))),p.p.addScaledVector(p.v,d),jt.copy(_).sub(p.p).setY(0).normalize(),p.mode==="near"&&jt.applyAxisAngle(ia,p.side*.9),p.leave&&jt.copy(p.v).setY(0);let U=p.fw||=jt.clone();U.lerp(jt,1-Math.exp(-d*2.5)).normalize(),Yp(p.g,U,ke(-p.v.dot(fi.crossVectors(U,ia))*.12,-.4,.4)),p.g.rotateX(ke(-p.v.dot(U)*.05,-.35,.35))}if(p.g.position.copy(p.p),p.g.userData.spin.rotateZ(d*27),p.snd?.move(p.p,p.kind==="plane"?1.2-ke(p.v.dot(fi.copy(p.p).sub(_).normalize())*.02,-.2,.2):0),p.p.y<4.6&&n.solid(p.p,.1))if(p.kind==="heli"&&(p.shy<=0||p.soft))jt.copy(_).sub(p.p).setY(0).normalize().multiplyScalar(1.3),p.v.x=jt.x,p.v.z=jt.z,p.v.y=Math.max(p.v.y,.5);else{w.into(p),this.smash(m,p.p.clone(),p.v.clone(),w,null);continue}if(p.next-=d,p.next<0&&(p.kind==="plane"&&p.mode==="come"&&N>2.4&&N<6.5||p.kind==="heli"&&N<4&&(p.mode==="come"||p.mode==="near"&&p.nearT>3))){p.burst=(p.burst||0)+1,p.next=p.burst%3?.16:sn(2.4,3.6)/C;let L=.16+.5/(1+p.wave*.25);x(p,fi.copy(_).add(jt.set(sn(-L,L),sn(-L-.2,L*.6),sn(-L,L))),4.6)}if(p.shy<=0&&N<2.2)for(let L of b){if(!L.on||L.rest>0)continue;let V=4,U=null;for(let O=1;O<=V&&!U;O++){let H=fi.copy(L.last).lerp(L.knuckle,O/V),W=p.g.worldToLocal(jt.copy(H));for(let[X,ie]of Hy[p.kind]){let de=Math.max(0,Math.abs(W.x-X.x)-ie.x),J=Math.max(0,Math.abs(W.y-X.y)-ie.y),te=Math.max(0,Math.abs(W.z-X.z)-ie.z);if(de*de+J*J+te*te<.0095){U=H.clone();break}}}if(!U)continue;let R=L.vel.length(),P=fi.copy(L.vel).sub(p.v).length();if(R>1.15||R>.6&&P>2.4){L.rest=.12,this.smash(m,U,L.vel,w,L);break}p.soft=R<.8,p.shy=p.soft?.15:.45,L.rest=.2,p.v.addScaledVector(L.vel,.9).addScaledVector(fi.copy(p.p).sub(_).normalize(),p.soft?.3:.8),_e.bump(U),e.burst(U,L.vel,null,6,.5),w.touch(L);break}}let M=0;for(let m=f.length-1;m>=0;m--){let p=f[m],N=fi.copy(p.p);p.life-=d,p.g&&(p.v.y-=p.g*d),p.p.addScaledVector(p.v,d),p.big&&(p.s-=d)<0&&(p.s=.09,e.smoke(p.p,p.v,.55));let C=p.life<0||p.p.y<.03||!!n.solid(p.p);p.big&&(p.back&&w.strike(p.p))&&(C=!0),p.big&&C&&w.shell(p.p,p);for(let E of b)if(E.on&&!C&&!p.back)for(let[F,L,V]of[[E.wrist,E.knuckle,.12],[E.wrist,E.elbow,.11]]){let U=jt.copy(L).sub(F),R=ke(p.p.clone().sub(F).dot(U)/U.lengthSq());if(p.p.distanceTo(U.multiplyScalar(R).add(F))<V+(p.big?.13:.06)){if(p.big&&E.vel.length()>.9){p.back=!0,p.g=0,p.life=5;let P=p.who&&!p.who.gone?p.who.p.clone().sub(p.p):E.vel.clone();p.v.copy(P.normalize().multiplyScalar(7)),w.parry(E,p);break}C=!0,p.big&&w.shell(p.p,p),e.burst(p.p,p.v.clone().multiplyScalar(-.15),null,7,.6),_e.clang(p.p),w.block(E);break}}if(!C&&!p.back){let E=jt.copy(_);E.y-=.12;let F=p.p.clone().sub(N),L=ke(E.clone().sub(N).dot(F)/(F.lengthSq()||1));N.clone().addScaledVector(F,L).distanceTo(E)<.3&&(C=!0,w.hurt(p))}if(C){f.splice(m,1);continue}if(M<e.bullets.n){let E=v.o||=new It;E.position.copy(p.p),E.quaternion.setFromUnitVectors(ia,jt.copy(p.v).normalize()),p.big?E.scale.set(.022,.12,.022):E.scale.set(.006,.22,.006),E.updateMatrix(),e.bullets.I.setMatrixAt(M++,E.matrix)}}for(let m=M;m<(v.was||0);m++)e.bullets.I.setMatrixAt(m,e.OFF);v.was=M,e.bullets.I.instanceMatrix.needsUpdate=!0;for(let m=g.length-1;m>=0;m--){let p=g[m];p.t+=d,p.v.y-=2.6*d,p.p.addScaledVector(p.v,d),p.g.position.copy(p.p),p.g.rotateOnAxis(p.ax,d*4),(n.solid(p.p,.1)||p.p.y<.06||p.t>6)&&(s.remove(p.g),g.splice(m,1),w.crashed(p))}for(let m=c.length-1;m>=0;m--){let p=c[m];p.t+=d,p.v.y-=2.8*d,p.main&&p.t>.12&&!p.bang&&n.solid(p.m.position,.12)&&(p.bang=1,w.wreck(p.m.position,p.v),p.v.multiplyScalar(.35)),p.m.position.addScaledVector(p.v,d),p.m.rotateOnAxis(p.ax,p.w*d),p.s-=d,p.s<0&&p.t<2.2&&(p.s=p.main?.07:.13,e.smoke(p.m.position,p.v,p.main?1.1:.7)),(!p.main&&p.t>3||p.m.position.y<.08)&&(p.main&&(e.boom(p.m.position,1.5),_e.fall(p.m.position,0),w.wreck(p.m.position,p.v)),s.remove(p.m),c.splice(m,1))}},drop(d){let S=h[d];s.remove(S.g),S.snd?.stop(),h.splice(d,1)},smash(d,S,_,b,w){let M=h[d],m=M.g,p=_.clone().clampLength(1.5,7);m.updateMatrixWorld(!0);for(let N of m.userData.parts){s.attach(N);let C=N.name==="body"?1:1.25;c.push({m:N,main:N.name==="body",v:M.v.clone().multiplyScalar(.35).addScaledVector(p,C*.75).add(Z(sn(-.8,.8),sn(.6,1.7),sn(-.8,.8))),ax:Z(sn(-1,1),sn(-1,1),sn(-1,1)).normalize(),w:sn(4,10),t:0,s:0})}e.boom(fi.copy(S).addScaledVector(p,.05).clone(),.85,p.clone()),e.burst(S,p,Vy[M.kind],34,1),_e.smash(S),this.drop(d),b.kill(M,w,_.length())}}),v}var mt=.41333,Rt=.24,Wn=8,Xn=5.2,ni=5,pi=7,un=ni*Wn/2,hn=pi*Xn/2,Gy=s=>()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},di=(s,e,t)=>{let n=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},Mo=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Gc=[[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],yo=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.k=0}quad(e,t,n,i,r,a=1){for(let o=0;o<4;o++){let l=e[o],u=a*(.55+.45*ke(l[1]/1.1));this.p.push(l[0],l[1],l[2]),this.n.push(t[0]*127,t[1]*127,t[2]*127,0),this.u.push(n[o*2],n[o*2+1]),this.c.push(ke(i[0]*u/1.3)*255,ke(i[1]*u/1.3)*255,ke(i[2]*u/1.3)*255,r)}this.k++}box(e,t,n,i,r,a,o,l,u=.6,h=!1){let c=[e,i],f=[t,r],g=[n,a];Mo.forEach((v,T)=>{if(T===3&&!h)return;let x=Gc[T].map(S=>[c[S[0]],f[S[1]],g[S[2]]]),d=x.flatMap(S=>v[0]?[S[2]/u,S[1]/u]:v[1]?[S[0]/u,S[2]/u]:[S[0]/u,S[1]/u]);this.quad(x,v,d,o,l)})}geo(){let e=new wt;e.setAttribute("position",new Tt(new Float32Array(this.p),3)),e.setAttribute("nor",new Tt(new Int8Array(this.n),4,!0)),e.setAttribute("uv",new Tt(new Float32Array(this.u),2)),e.setAttribute("col",new Tt(new Uint8Array(this.c),4,!0));let t=new(this.k*4>65535?Uint32Array:Uint16Array)(this.k*6);for(let n=0;n<this.k;n++){let i=n*4,r=n*6;t[r]=i,t[r+1]=i+1,t[r+2]=i+2,t[r+3]=i,t[r+4]=i+2,t[r+5]=i+3}return e.setIndex(new Tt(t,1)),e.computeBoundingSphere(),e}},Wy=20,Xy=21,Dh=11,qy=[[.006,-.03,.035],[.006,.05,.2],[.036,.058,.207],[.043,.083,.236],[.002,.092,.247],[.002,.108,.3],[-.028,.108,.34],[-.028,0,.45]],Yy=[[.004,-.018,.64],[.014,-.012,.645],[.014,.035,.66],[-.018,.035,.67],[-.018,0,.69]],Kp=[[0,-.022,.27],[.02,-.014,.29],[.022,.008,.32],[0,.014,.33]],Vc=(s,e,t,n,i,r,a,o=1,l=1)=>{let u=Math.hypot(n[0]-t[0],n[1]-t[1])||1,h=(n[0]-t[0])/u,c=(n[1]-t[1])/u,f=(T,x)=>x?[n[0]+i[0]*T+h*T*l,n[1]+i[2]*T+c*T*l]:[t[0]+i[0]*T-h*T*o,t[1]+i[2]*T-c*T*o],g=(t[0]*Math.abs(h)+t[1]*Math.abs(c))/.36,v=g+u/.36;for(let T=0;T<e.length-1;T++){let[x,d,S]=e[T],[_,b,w]=e[T+1],M=f(x,0),m=f(x,1),p=f(_,1),N=f(_,0),C=Math.hypot(_-x,b-d)||1;s.quad([[M[0],r+d,M[1]],[m[0],r+d,m[1]],[p[0],r+b,p[1]],[N[0],r+b,N[1]]],[i[0]*(b-d)/C,-(_-x)/C,i[2]*(b-d)/C],[g,S,v,S,v,w,g,w],a,Dh)}},Jp=(s,e,t,n,i,r,a,o,l,u,h,c,f=8)=>{for(let g of[0,1,4,5]){let v=Gc[g].map(T=>[T[0]?i:e,T[1]?r:t,T[2]?a:n]);s.quad(v,Mo[g],[0,u,l,u,l,h,0,h],c,o)}s.quad(Gc[2].map(g=>[g[0]?i:e,r,g[2]?a:n]),Mo[2],[0,0,.3,0,.3,.3,0,.3],c,f)},Zy=(s,e,t,n,i)=>{let a=i*1.9,o=t+i*1.1,l=[.95,.85,.74],u=(h,c,f)=>[e+Math.cos(h/10*6.2832)*c,f,n+Math.sin(h/10*6.2832)*c];for(let h=0;h<10;h++){let c=(h+.5)/10*6.2832,f=[Math.cos(c),0,Math.sin(c)];s.quad([u(h+1,i,o),u(h,i,o),u(h,i*.95,o+a),u(h+1,i*.95,o+a)],f,[h/5,.755,(h+1)/5,.755,(h+1)/5,.995,h/5,.995],l,Dh,1.1),s.quad([u(h+1,i*1.12,o+a-.004),u(h,i*1.12,o+a-.004),u(h,.003,o+a+i*.75),u(h+1,.003,o+a+i*.75)],[f[0]*.55,.83,f[2]*.55],[0,0,.1,0,.1,.1,0,.1],[.5,.44,.4],8)}for(let[h,c]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.box(e+h*i*.66-.007,t,n+c*i*.66-.007,e+h*i*.66+.007,o,n+c*i*.66+.007,[.16,.14,.13],8);s.box(e-i*.95,o-.012,n-i*.95,e+i*.95,o,n+i*.95,[.2,.16,.13],8,.6,!0)},us=(s,e,t,n)=>e>=0&&t>=0&&n>=0&&e<s.nx&&t<s.ny&&n<s.nz&&s.cells[e+s.nx*(n+s.nz*t)]===1;function Nh(s,e,t){let{x:n,z:i,nx:r,ny:a,nz:o,l,col:u,a:h,s:c,row:f}=e,g=n+r*mt,v=i+o*mt,T=a*Rt,x=e.y0||0,d=l>4?[.62,.65,.68]:[u[0]*1.12,u[1]*1.08,u[2]*1],S=l>4?Yy:qy,_=(M,m)=>[h,c,h+M/4,c,h+M/4,c+m/8,h,c+m/8],b=(M,m)=>[M/4,f/4+.004,(M+m)/4,f/4+.004,(M+m)/4,f/4+.246,M/4,f/4+.246];if(!e.hurt){let M=[[[n,v],[g,v],[0,0,1],r],[[g,i],[n,i],[0,0,-1],r],[[g,v],[g,i],[1,0,0],o],[[n,i],[n,v],[-1,0,0],o]];for(let[m,p,N,C]of M){s.quad([[m[0],0,m[1]],[p[0],0,p[1]],[p[0],Rt,p[1]],[m[0],Rt,m[1]]],N,b(h*4,C),[1,1,1],9,1.4);let E=Math.min(a,6);if(s.quad([[m[0],Rt,m[1]],[p[0],Rt,p[1]],[p[0],E*Rt,p[1]],[m[0],E*Rt,m[1]]],N,_(C,E-1),u,l),a>E){let F=_(C,a-E),L=(E-1)/8;for(let V of[1,3,5,7])F[V]+=L;s.quad([[m[0],E*Rt,m[1]],[p[0],E*Rt,p[1]],[p[0],T,p[1]],[m[0],T,m[1]]],N,F,u,l)}}s.quad([[n,T,v],[g,T,v],[g,T,i],[n,T,i]],[0,1,0],[n,v,g,v,g,i,n,i].map(m=>m*1.6),[.8,.78,.75],7);for(let[m,p,N]of M)Vc(s,t?S.slice(0,5):S,m,p,N,T,d);if(t)return;if(l<5)for(let[m,p,N]of M)Vc(s,Kp,m,p,N,Rt,d),a>5&&Vc(s,Kp,m,p,N,Rt*(a-1),d);for(let[m,p,N,C]of M)for(let E=0;E<C;E++){if(di(e.id,E,N[0]*3+N[2])>.55)continue;let F=(E+.07)/C,L=(E+.93)/C,V=(R,P,O)=>[m[0]+(p[0]-m[0])*R+N[0]*P,O,m[1]+(p[1]-m[1])*R+N[2]*P],U=$p[Math.floor(di(e.id,E,5)*$p.length)];s.quad([V(F,.062,.138),V(L,.062,.138),V(L,.004,.17),V(F,.004,.17)],[N[0]*.5,.86,N[2]*.5],[0,.51,1,.51,1,.6,0,.6],U,13,1.35),s.quad([V(F,.062,.124),V(L,.062,.124),V(L,.062,.138),V(F,.062,.138)],N,[0,.5,1,.5,1,.51,0,.51],U,13,1.2)}if(e.junk.forEach(([m,p,N,C,E],F)=>F?Jp(s,m,T,p,m+N*.8,T+E*.6,p+C*.8,Dh,.25,.627,.748,[1,1,1]):(Jp(s,m,T,p,m+N,T+E+.05,p+C,10,1.2,0,.9,[u[0],u[1]*.95,u[2]*.9]),s.box(m-.01,T+E+.05,p-.01,m+N+.01,T+E+.062,p+C+.01,d,8,.6,!0))),l<5&&r>2&&a<15&&di(e.id,3,1)<.55&&Zy(s,n+r*mt*(.3+.4*di(e.id,4,1)),T,i+o*mt*(.35+.3*di(e.id,5,1)),.085+.035*di(e.id,6,1)),e.fire&&l<5)for(let m=1;m<a-1;m++){let p=e.fire,N=e.front>0?v:i,C=e.front,E=.2,F=m*Rt+.01,L=.075,V=[.1,.09,.085];s.box(p,F,Math.min(N,N+C*L),p+E,F+.008,Math.max(N,N+C*L),V,8,.6,!0);let U=N+C*L;s.box(p,F+.05,Math.min(U,U-C*.005),p+E,F+.056,Math.max(U,U-C*.005),V,8);for(let R=0;R<=4;R++)s.box(p+R*E/4-.002,F,Math.min(U,U-C*.004),p+R*E/4+.002,F+.055,Math.max(U,U-C*.004),V,8);if(m<a-2){let R=p+.03,P=p+E-.03,[O,H]=m%2?[R,P]:[P,R],W=N+C*.03,X=N+C*.055;s.quad([[O,F,W],[O,F,X],[H,F+Rt,X],[H,F+Rt,W]],[0,1,0],[0,0,.1,0,.1,.1,0,.1],V,8),s.quad([[O,F,X],[O,F,W],[H,F+Rt,W],[H,F+Rt,X]],[0,-1,0],[0,0,.1,0,.1,.1,0,.1],V,8)}}return}let w=(M,m,p)=>{let N=0;for(let V=0;V<8;V++){let U=M-(V&1),R=m-(V>>1&1),P=p-(V>>2);if(U>=0&&R>=0&&P>=0&&U<r&&R<a&&P<o&&!us(e,U,R,P)){N=1;break}}let C=n+M*mt,E=x+m*Rt,F=i+p*mt;if(!N)return[C,E,F];let L=e.id*17;return[C+(di(M+L,m,p)-.5)*.13,Math.max(x,E+(m?di(M,m+L,p+5)-.5:0)*.1),F+(di(M,m+9,p+L)-.5)*.13]};for(let M=0;M<a;M++)for(let m=0;m<o;m++)for(let p=0;p<r;p++)if(us(e,p,M,m))for(let N=0;N<6;N++){let C=Mo[N],E=p+C[0],F=M+C[1],L=m+C[2];if(us(e,E,F,L)||F<0&&!e.y0)continue;let V=Gc[N].map(R=>w(p+R[0],M+R[1],m+R[2])),U=E<0||L<0||E>=r||L>=o;if(N===2&&F>=e.full)s.quad(V,C,V.flatMap(R=>[R[0]*1.6,R[2]*1.6]),[.8,.78,.75],7);else if(N===2||N===3)s.quad(V,C,V.flatMap(R=>[R[0]/mt,R[2]/mt]),[1,1,1],Xy);else if(!U)s.quad(V,C,[0,0,1,0,1,1,0,1],[.35+di(p+e.id,M,m),di(M,m+e.id,p),di(m,p,M+e.id)],Wy,1.2);else{let R=N===4?p:N===5?r-1-p:N===0?o-1-m:m,P=(us(e,p+(C[0]?0:1),M,m+(C[0]?1:0))?0:.12)+(us(e,p,M+1,m)||M===a-1?0:.15),O=M+(e.lift||0);if(O===0)s.quad(V,C,b(h*4+R,1),[1,1,1],9,1.4-P);else{let H=h+R/4,W=c+(O-1)/8;s.quad(V,C,[H,W,H+.25,W,H+.25,W+.125,H,W+.125],u,l,1-P)}if(M===a-1&&a+(e.lift||0)>=e.full){let H=V[3],W=V[2],X=V[2][1],ie=N===4?p===0:N===5?p===r-1:N===0?m===o-1:m===0,de=N===4?p===r-1:N===5?p===0:N===0?m===0:m===o-1;Vc(s,S,[H[0],H[2]],[W[0],W[2]],C,X,d,ie?1:0,de?1:0)}}}}var $p=[[1,.25,.2],[.25,.55,.4],[.95,.8,.55],[.3,.4,.65],[.85,.5,.2],[.6,.25,.35]],Ky=()=>{let s=Gy(41),e=[],t=[],n=0;for(let i=-9;i<pi+9;i++)for(let r=-6;r<ni+6;r++){let a=r>=0&&i>=0&&r<ni&&i<pi,o=(r+.5)*Wn-un,l=(i+.5)*Xn-hn,u=Math.hypot(o,l),h={cx:o,cz:l,list:[],inside:a};if(!(u>62)){for(let c of[0,1]){let f=0;for(;f<15;){let g=2+Math.floor(s()*3);15-f-g<2&&(g=15-f);let v=s(),T=5+Math.floor(s()**1.3*6);v>.8&&g>2&&(T=11+Math.floor(s()*8)),a||(T=Math.round(6+s()*10+(v>.7?12+s()*40:0)*ke((u-18)/20)));let x=4,d=o-7.5*mt+f*mt,S=l+(c?0:-4*mt),_=T>8?[2,3,5,6,1,2][Math.floor(s()*6)]:[0,1,2,3,4,0,1,4,5][Math.floor(s()*9)],b=.8+s()*.4,w=(s()-.5)*.1,M={id:n++,x:d,z:S,nx:g,ny:T,nz:x,full:T,l:_,col:[b*(1+w),b,b*(1-w)],a:Math.floor(s()*4)/4,s:Math.floor(s()*8)/8,row:Math.floor(s()*4),cells:null,hurt:!1,junk:[],block:h,front:c?1:-1,y0:0,fire:0};if(a){M.cells=new Uint8Array(g*T*x).fill(1);for(let m=0;m<2+s()*3;m++){let p=.08+s()*.22,N=.08+s()*.2;M.junk.push([d+.1+s()*(g*mt-p-.2),S+.1+s()*(x*mt-N-.2),p,N,.06+s()*.16])}s()<.45&&(M.fire=d+.1+s()*(g*mt-.4))}h.list.push(M),f+=g}}(a?e:t).push(h)}}return{blocks:e,outer:t}};function jp(s,e,t,n){let{blocks:i,outer:r}=Ky(),a=[],o=new Set,l=new qt;s.add(l);let u=0,h=0,c=e.solids,f=d=>{let S=new yo;for(let b of d.list)b.ny&&Nh(S,b);let _=S.geo();d.mesh?(d.mesh.geometry.dispose(),d.mesh.geometry=_):(d.mesh=new vt(_,t),d.mesh.matrixAutoUpdate=!1,l.add(d.mesh),c.add(d.mesh)),d.mesh.visible=S.k>0},g=()=>{h=u=0;for(let d of a)s.remove(d.m);a.length=0;for(let d of i){for(let S of d.list)S.ny=S.full,S.cells=new Uint8Array(S.nx*S.ny*S.nz).fill(1),S.hurt=!1,S.dead=!1,u+=S.cells.length;f(d)}e.dirty=!0};g();{let d={};for(let S of r){let _=Math.floor((Math.atan2(S.cx,S.cz)/Math.PI+1)*8)%16;(d[_]||=[]).push(S)}for(let S of Object.values(d)){let _=new yo;for(let w of S)for(let M of w.list)Nh(_,M,Math.hypot(w.cx,w.cz)>30);let b=new vt(_.geo(),t);b.matrixAutoUpdate=!1,l.add(b),c.add(b)}}let v=(d,S,_)=>{let b=[],w=Math.floor((d-_+un)/Wn),M=Math.floor((d+_+un)/Wn),m=Math.floor((S-_+hn)/Xn),p=Math.floor((S+_+hn)/Xn);for(let N=Math.max(0,m);N<=Math.min(pi-1,p);N++)for(let C=Math.max(0,w);C<=Math.min(ni-1,M);C++)for(let E of i[N*ni+C].list)!E.dead&&d+_>E.x&&S+_>E.z&&d-_<E.x+E.nx*mt&&S-_<E.z+E.nz*mt&&b.push(E);return b};i.sort((d,S)=>d.cz-S.cz||d.cx-S.cx);let T=(d,S,_,b)=>Z(d.x+(S+.5)*mt,(d.y0||0)+(_+.5)*Rt,d.z+(b+.5)*mt),x={near:v,falls:a,blocks:i,top(d,S,_){let b=0;for(let w of v(d,S,.06)){let M=Math.floor((d-w.x)/mt),m=Math.floor((S-w.z)/mt);if(!(M<0||m<0||M>=w.nx||m>=w.nz)){for(let p=Math.min(w.ny-1,Math.floor(_/Rt+.01)-1);p>=0;p--)if(us(w,M,p,m)){b=Math.max(b,(p+1)*Rt);break}}}return b},fresh:g,share:()=>h/u,solid(d,S=0,_=0){if(d.y>4.6||Math.abs(d.x)>un||Math.abs(d.z)>hn)return null;for(let b of v(d.x,d.z,S))if(!(d.y-S>b.ny*Rt))for(let w=Math.max(0,Math.floor((d.z-S-b.z)/mt));w<=Math.min(b.nz-1,Math.floor((d.z+S-b.z)/mt));w++)for(let M=Math.max(0,Math.floor((d.x-S-b.x)/mt));M<=Math.min(b.nx-1,Math.floor((d.x+S-b.x)/mt));M++)for(let m=Math.max(_,Math.floor((d.y-S)/Rt));m<=Math.min(b.ny-1,Math.floor((d.y+S)/Rt));m++){if(!us(b,M,m,w))continue;let p=Math.max(b.x+M*mt-d.x,0,d.x-b.x-(M+1)*mt),N=Math.max(b.z+w*mt-d.z,0,d.z-b.z-(w+1)*mt),C=Math.max(m*Rt-d.y,0,d.y-(m+1)*Rt);if(p*p+C*C+N*N<=S*S)return b}return null},hit(d,S,_,b){let w=0;for(let M of v(d.x,d.z,S)){if(d.y-S>M.ny*Rt)continue;let m=0;for(let p=0;p<M.ny;p++)for(let N=0;N<M.nz;N++)for(let C=0;C<M.nx;C++){if(!us(M,C,p,N))continue;let E=Math.max(M.x+C*mt-d.x,0,d.x-M.x-(C+1)*mt),F=Math.max(M.z+N*mt-d.z,0,d.z-M.z-(N+1)*mt),L=Math.max(p*Rt-d.y,0,d.y-(p+1)*Rt);E*E+L*L+F*F>S*S||(M.cells[C+M.nx*(N+M.nz*p)]=0,m++,n.crumb(T(M,C,p,N),_,M,b))}m&&(h+=m,w+=m,M.hurt=!0,o.add(M.block),this.stand(M))}return w},stand(d){let{nx:S,ny:_,nz:b,cells:w}=d,M=S*b,m=new Uint8Array(w.length),p=[],N=_;for(let R=0;R<_;R++){let P=0;for(let O=0;O<M;O++)P+=w[R*M+O];if(P<M*.79){N=R;break}}for(let R=0;R<M;R++)w[R]&&(m[R]=1,p.push(R));for(;p.length;){let R=p.pop(),P=Math.floor(R/M),O=Math.floor(R%M/S),H=R%S;for(let[W,X,ie]of Mo){let de=P+X;if(!(de>N)&&us(d,H+W,de,O+ie)){let J=H+W+S*(O+ie+b*de);m[J]||(m[J]=1,p.push(J))}}}let C=_,E=0;for(let R=0;R<w.length;R++)w[R]&&!m[R]&&(C=Math.min(C,Math.floor(R/M)),E++);if(!E)return this.trim(d);let F={...d,junk:[],hurt:!0,cells:new Uint8Array(M*(_-C)),ny:_-C,lift:C,full:_,y0:C*Rt,src:d,v:0,tilt:0,ax:Math.random()-.5,az:Math.random()-.5,n:E},L=0,V=0,U=0;for(let R=0;R<M;R++)C&&!w[(C-1)*M+R]&&(L+=R%S-(S-1)/2,V+=Math.floor(R/S)-(b-1)/2,U++);U&&(F.ax+=V/U*.9,F.az-=L/U*.9);for(let R=C*M;R<w.length;R++)w[R]&&!m[R]&&(F.cells[R-C*M]=1,w[R]=0);if(h+=E,E<5){for(let R=0;R<F.cells.length;R++)F.cells[R]&&n.crumb(T(F,R%S,Math.floor(R/M),Math.floor(R%M/S)),Z(),d);this.trim(d);return}this.trim(d),F.m=new vt(new wt,t),F.c=Z(F.x+S*mt/2,F.y0,F.z+b*mt/2),this.shape(F),s.add(F.m),a.push(F),n.collapse(F,E)},shape(d){let S=new yo,_=d.x,b=d.z,w=d.y0;d.x=-d.nx*mt/2,d.z=-d.nz*mt/2,d.y0=1e-6,Nh(S,d),d.x=_,d.z=b,d.y0=w,d.m.geometry.dispose(),d.m.geometry=S.geo()},trim(d){let S=d.nx*d.nz;for(;d.ny>0&&!d.cells.subarray((d.ny-1)*S,d.ny*S).some(_=>_);)d.ny--;d.ny||(d.dead=!0)},update(d){for(let S=a.length-1;S>=0;S--){let _=a[S],b=_.src,w=_.nx*_.nz,M=b.ny*Rt;_.v+=1.9*d,_.y0-=_.v*d,_.tilt=Math.min(.3,_.tilt+d*(.05+_.v*.09));let m=Math.hypot(_.ax,_.az)||1;if(_.m.position.set(_.c.x,_.y0,_.c.z),_.m.rotation.set(_.ax/m*_.tilt,0,_.az/m*_.tilt),_.y0<M-Rt*.5){for(let p=0;p<w;p++)_.cells[p]&&(p%_.nx===0||p%_.nx===_.nx-1||p<_.nx||p>=w-_.nx)&&n.crumb(Z(_.x+(p%_.nx+.5)*mt,Math.max(.06,M),_.z+(Math.floor(p/_.nx)+.5)*mt),Z((p%_.nx-(_.nx-1)/2)*.5,.5,(Math.floor(p/_.nx)-(_.nz-1)/2)*.5),b,!0);if(n.thud(Z(_.c.x,M,_.c.z),_),_.cells=_.cells.slice(w),_.ny--,_.lift++,_.y0+=Rt,_.v*=.62,b.ny){let p=b.ny-1;for(let N=0;N<w;N++)b.cells[p*w+N]&&(b.cells[p*w+N]=0,h++);b.hurt=!0,x.trim(b),o.add(b.block)}if(_.ny<=0||!_.cells.some(p=>p)){s.remove(_.m),_.m.geometry.dispose(),a.splice(S,1),n.down(_);continue}x.shape(_)}}if(o.size){let S=0;for(let _ of o)if(f(_),o.delete(_),++S>1)break;e.dirty=!0}}};return x}var Bt=(s,e)=>s+Math.random()*(e-s),Qt=new It,fb=new Je().makeScale(0,0,0),Qp=1/15,hs=Z(),fs=Z(),sa=new ft,ws=Z(),Uh=2.6,Jy=["taxi","cop","sedan","wagon","pick","amb","tank","gas","zep1"],em=["#8d2f26","#2f4c6b","#3c4a3a","#c9c2b0","#23262b","#9a8a68","#6d7f8a","#5c2b3a","#dedbd2","#a55a2a"];function tm(s,e,t,n){let r=`attribute vec4 tint; void main(){ vec3 p=position; float k=fract(tint.a), big=tint.a; if(big>.01){ vec3 s=sin(p.yzx*6.3+tint.r*9.)*cos(p.zxy*5.1+tint.g*7.); p.y*=1.-.62*big; p.y+=s.y*.1*big*step(.3,position.y); p.xz*=1.+.1*big; p+=s*.055*big; } vec4 w=instanceMatrix*vec4(p*${Qp.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; if(big>.01) vN+=sin(position*3.7+tint.rgb*9.)*.28*big*length(instanceMatrix[0].xyz); vC=tint; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,o=e.flat(r,"vec3 n=normalize(vN); vec3 t=texture2D(uR,vU).rgb; float m=smoothstep(.4,.7,texture2D(uM,vU).r); t=mix(t,t*vC.rgb*1.9,m); t*=1.-.35*vC.a; vec3 v=normalize(vP-uCam), r=reflect(v,n); float s=lit(vP+n*.02); c=day(t,n,s)*mix(.35,1.,smoothstep(0.,.045,vP.y)); float lum=dot(t,vec3(.33)), f=(.04+.5*pow(1.-max(0.,-dot(v,n)),4.))*(1.-.7*vC.a); vec3 sk=mix(uHaze*.8,vec3(.4,.46,.66),smoothstep(.0,.7,r.y)); sk=mix(vec3(.08,.07,.07),sk,smoothstep(-.05,.18,r.y)); sk+=vec3(20.,12.,6.)*pow(max(0.,dot(r,uSun)),160.)*s; c=mix(c,sk,f);",{u:{uR:{value:e.cars},uM:{value:e.paint}},side:Lt}),l=(F,L,V)=>{let U=new $n(F,V,L);U.frustumCulled=!1,U.instanceMatrix.setUsage(Vi);let R=new En(new Float32Array(L*4),4);return R.setUsage(Vi),F.setAttribute("tint",R),U.count=0,s.add(U),{I:U,t:R}},u=F=>{let L=Ts(F),V=new wt;return V.setAttribute("position",new Tt(L.pos,3)),V.setAttribute("normal",new Tt(L.nor,3)),V.setAttribute("uv",new Tt(L.uv,2)),V},h=Jy.map((F,L)=>[l(u(`${L<6?"car_":""}${F}_near`),26,o),l(u(`${L<6?"car_":""}${F}_far`),52,o)]),c=(()=>{let F=[],L=[],V=[],U=(O,H,W,X,ie)=>{O.index&&(O=O.toNonIndexed()),O.computeVertexNormals();let de=O.attributes.position,J=O.attributes.normal;for(let te=0;te<de.count;te++)F.push(de.getX(te)+H,de.getY(te)+W,de.getZ(te)+X),ie?(hs.set(de.getX(te),de.getY(te)+.3,de.getZ(te)).normalize(),L.push(hs.x,hs.y,hs.z)):L.push(J.getX(te),J.getY(te),J.getZ(te)),V.push(ie,0)};U(new yn(.09,.17,3.2,6),0,1.6,0,0);for(let O=0;O<5;O++){let H=O*2.5,W=new yn(.025,.07,1.9,4).translate(0,.95,0).rotateZ(.62).rotateY(H);U(W,0,2.5+O*.22,0,0)}let R=(O,H)=>{let W=Math.sin(O*91.7+H*47.3)*43758.5;return W-Math.floor(W)};for(let O=0;O<46;O++){let H=R(O,1)*6.283,W=R(O,2)*2-1,X=.75+.55*R(O,3),ie=Math.sqrt(1-W*W)*X*1.35,de=Math.cos(H)*ie,J=4.2+W*X*1.35,te=Math.sin(H)*ie,be=new An(1.75,1.75).toNonIndexed();sa.setFromEuler(new wn(R(O,4)*6.28,R(O,5)*6.28,R(O,6)*6.28)),be.applyQuaternion(sa);let Pe=be.attributes.position,ve=be.attributes.uv;for(let Oe=0;Oe<Pe.count;Oe++)F.push(Pe.getX(Oe)+de,Pe.getY(Oe)+J,Pe.getZ(Oe)+te),hs.set(de+Pe.getX(Oe)*.5,J-3.7+Pe.getY(Oe)*.5,te+Pe.getZ(Oe)*.5).normalize(),L.push(hs.x,hs.y,hs.z),V.push(1+ve.getX(Oe)*.98,ve.getY(Oe))}let P=new wt;return P.setAttribute("position",new pt(F,3)),P.setAttribute("normal",new pt(L,3)),P.setAttribute("uv",new pt(V,2)),P})(),f=(()=>{let F=Object.assign(document.createElement("canvas"),{width:256,height:256}),L=F.getContext("2d"),V=7,U=()=>(V=V*16807%2147483647)/2147483647;L.lineCap="round";for(let P=0;P<9;P++){L.save(),L.translate(128,128),L.rotate(P/9*6.283+U()*.4);let O=62+U()*48;L.strokeStyle="rgb(70,60,60)",L.lineWidth=2.5,L.beginPath(),L.moveTo(0,0),L.lineTo(O,0),L.stroke();for(let H=12;H<O+8;H+=8)for(let W of[-1,1]){L.save(),L.translate(H,0),L.rotate(W*(.65+U()*.5));let X=95+U()*160;L.fillStyle=`rgb(${X},${X},${X})`,L.beginPath(),L.ellipse(11,0,11+U()*4,5+U()*2,0,0,7),L.fill(),L.strokeStyle="rgba(0,0,0,.35)",L.lineWidth=1,L.beginPath(),L.moveTo(0,0),L.lineTo(20,0),L.stroke(),L.restore()}L.restore()}let R=new wi(F);return R.anisotropy=4,R})(),g=l(new An(1,1).rotateX(-Math.PI/2),420,new cn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec4 tint; varying vec2 u; varying float a; void main(){ u=uv*2.-1.; a=tint.a; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; varying float a; void main(){ vec2 q=max(abs(u)-.45,0.)/.55; gl_FragColor=vec4(.012,.01,.012,a*pow(max(0.,1.-length(q)),1.6)); }"}));g.I.renderOrder=2;let v=[[.2,.42],[.2,.42],[.2,.42],[.2,.42],[.21,.45],[.23,.48],[.32,.6],[.26,.7]],T=l(c,170,e.flat(`attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*${Qp.toFixed(5)},1.); if(uv.x>.5) w.xyz+=sin(uT*1.3+w.xyz*4.)*.004*(position.y-2.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=vec4(tint.rgb,step(.99,uv.x)); vU=uv-vec2(1.,0.); gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); vec4 k=texture2D(uR,vU); if(vC.a>.5&&k.a<.38) discard; vec3 t=vC.a>.5?vC.rgb*(.25+1.25*k.r):vec3(.12,.085,.06); float s=mix(.3,1.,lit(vP+n*.05)); c=day(t,n,s)*mix(.55,1.,clamp((vP.y-.18)*6.,0.,1.)); if(vC.a>.5){ vec3 v=normalize(vP-uCam); c+=t*vec3(3.4,2.6,.9)*pow(max(0.,dot(v,uSun)),3.)*s*.7; }",{side:Lt,u:{uR:{value:f}}})),x=230,d=(()=>{let F=new Ai(1,1,1,2,2,2).toNonIndexed(),L=F.attributes.position;for(let V=0;V<L.count;V++){let U=L.getX(V),R=L.getY(V),P=L.getZ(V),O=H=>{let W=Math.sin(U*12.9+R*78.2+P*37.7+H)*43758.5;return W-Math.floor(W)-.5};L.setXYZ(V,U+O(1)*.32,R+O(2)*.32,P+O(3)*.32)}return F.computeVertexNormals(),F})(),S=l(d,x,e.flat("attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=tint; vU=(abs(normal.y)>.6?position.xz:abs(normal.x)>.5?position.zy:position.xy)*.22+tint.xy; gl_Position=projectionMatrix*viewMatrix*w; }","vec3 n=normalize(vN); vec3 t=texture(uW,vec3(vU,vC.a)).rgb*mix(.6,1.1,vC.z); c=day(t,n,lit(vP+n*.02))*mix(.4,1.,smoothstep(0.,.05,vP.y));",{u:{uW:{value:e.wall}}})),_=[],b=0;{let F=e.flat("attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*vec3(.3,.22,.26),1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=tint; vU=(abs(normal.y)>.6?position.xz:abs(normal.x)>.5?position.zy:position.xy)*.5+tint.xy; gl_Position=projectionMatrix*viewMatrix*w; }","vec3 n=normalize(vN); float k=step(.5,fract(sin(dot(floor(vU*2.+n.xy*2.),vec2(12.9,78.2)))*437.5)); vec3 t=texture(uW,vec3(vU,mix(10.,8.,k))).rgb; c=day(t,n,lit(vP+n*.02))*mix(.4,1.,smoothstep(0.,.05,vP.y));",{u:{uW:{value:e.wall}}}),L=d.clone(),V=d.clone();h.push([l(L,26,F),l(V,26,F)])}let w=[],M=[],m={cars:w,woods:M,bits:_,held:[null,null]},p=F=>F.rgb,N=F=>{F.ns?(F.p.x=-un+F.line*Wn+F.dir*-.27,F.a=F.dir>0?0:Math.PI):(F.p.z=-hn+F.line*Xn+F.dir*.27,F.a=F.dir>0?Math.PI/2:-Math.PI/2)};m.fresh=()=>{w.length=M.length=0,_.length=0,b=0,S.I.count=0,m.held=[null,null];let F=L=>{let V=L.t??[0,2,3,4,2,0,3,2,4,1,5][Math.floor(Math.random()*11)];if(w.filter(R=>R.t===V).length>=26)return;let U=new qe(em[Math.floor(Math.random()*em.length)]);w.push({v:Z(),w:Z(),q:new ft,hurt:0,st:"drive",sp:0,...L,t:V,rgb:[U.r,U.g,U.b]})};for(let L=0;L<=ni;L++)for(let V=-hn+.4;V<hn;V+=Bt(.8,1.8))F({ns:!0,line:L,dir:Math.random()<.5?1:-1,p:Z(0,0,V),max:Bt(.35,.7)});for(let L=0;L<=pi;L++)for(let V=-un+.4;V<un;V+=Bt(.9,2.2))F({ns:!1,line:L,dir:Math.random()<.5?1:-1,p:Z(V,0,0),max:Bt(.35,.7)});for(let L of w)N(L);for(let L of t.blocks)for(let V of[-1,1])for(let U=-2.9;U<2.9;U+=.46)if(Math.random()<.3){F({st:"still",p:Z(L.cx+U,0,L.cz+V*2.04)});let R=w[w.length-1];R.a=V>0?-Math.PI/2:Math.PI/2}for(let L of w)L.a===void 0&&N(L);[...t.blocks].sort(()=>Math.random()-.5).slice(0,20).forEach((V,U)=>{let R=U%2?1:-1,P=Bt(-2.2,2.2);for(let O=w.length-1;O>=0;O--){let H=w[O];H.st==="still"&&Math.abs(H.p.x-V.cx-P)<.52&&Math.abs(H.p.z-V.cz-R*2.05)<.1&&w.splice(O,1)}F({t:7,st:"still",p:Z(V.cx+P,0,V.cz+R*2.05),a:R>0?-Math.PI/2:Math.PI/2})});for(let L of t.blocks)for(let V of[-1,1])for(let U=-2.95;U<3;U+=.85)Math.random()<.55&&M.length<165&&M.push({p:Z(L.cx+U+Bt(-.1,.1),0,L.cz+V*1.82),a:Bt(0,6),s:Bt(.55,.95),rgb:[Bt(.1,.26),Bt(.17,.25),Bt(.03,.06)],q:new ft,v:Z(),w:Z(),st:"still"})},m.crumb=(F,L,V,U)=>{let R=U?1:2;for(let P=0;P<R;P++){let O=_[b%x]||={p:Z(),v:Z(),w:Z(),q:new ft};b++,O.p.copy(F).add(Z(Bt(-.12,.12),Bt(-.06,.06),Bt(-.12,.12))),O.v.copy(L).multiplyScalar(Bt(.3,.75)).add(Z(Bt(-.5,.5),Bt(.1,.9),Bt(-.5,.5))),O.w.set(Bt(-6,6),Bt(-6,6),Bt(-6,6));let H=Bt(.05,.15);O.s=[H*Bt(.8,1.7),H*Bt(.4,.9),H*Bt(.7,1.3)],O.c=[Math.random(),Math.random(),Math.random(),V.l<5&&V.l!==2&&Math.random()<.5?10:8],O.live=!0}};let C=(F,L)=>{F.hurt=Math.max(F.hurt,ke(L*.22,.25,.8))};m.fling=(F,L)=>{(F.st==="drive"||F.st==="still"||F.st==="hunt")&&(F.q.setFromAxisAngle(ws.set(0,1,0),F.a||0),F.p.y=Math.max(F.p.y,.03)),F.st="loose",F.v.copy(L),F.w.set(Bt(-1,1),Bt(-1,1),Bt(-1,1)).multiplyScalar(2+L.length()*1.6),F.hot=0},m.find=(F,L,V=w)=>{let U=null,R=L;for(let P of V){if(P.gone||P.st==="held"||P.st==="sky")continue;let O=hs.copy(P.p).setY(P.p.y+.04).distanceTo(F);O<R&&(R=O,U=P)}return U},m.step=(F,L)=>F.hurt<.95?(F.hurt=1,F.st=F.st==="loose"?"loose":"wreck",F.a!==void 0&&F.st==="wreck"&&F.q.setFromAxisAngle(ws.set(0,1,0),F.a),!0):!1;let E=0;return m.update=(F,L,V)=>{E++;for(let R=0;R<w.length;R++){let P=w[R];if(!P.gone){if(P.st==="drive"){let O=P.dir,H=P.ns?"z":"x",W=P.ns?hn:un,X=P.want??P.max;if((R+E)%6===0){X=P.max;let ie=L.x-P.p.x,de=L.z-P.p.z;(P.ns?Math.abs(ie):Math.abs(de))<.4&&(P.ns?de:ie)*O>-.1&&(P.ns?de:ie)*O<1.3&&(X=0);for(let J of w){if(J===P||J.gone||J.st==="held")continue;let te=P.ns?J.p.x-P.p.x:J.p.z-P.p.z,be=(J.p[H]-P.p[H])*O;Math.abs(te)<.16&&be>0&&be<.55&&J.p.y<.3&&!(J.st==="drive"&&J.ns!==P.ns&&be<.2)&&(X=Math.min(X,J.st==="drive"&&J.ns===P.ns&&be>.42?J.sp:0))}P.want=X}P.sp+=ke(X-P.sp,-F*2.2,F*.5),P.p[H]+=P.sp*O*F,P.p[H]*O>W&&(P.p[H]=-W*O)}else if(P.st==="loose"){P.v.y-=Uh*F,P.v.multiplyScalar(1-F*.15),P.p.addScaledVector(P.v,F);let O=P.w.length();O>.01&&P.q.premultiply(sa.setFromAxisAngle(ws.copy(P.w).divideScalar(O),O*F));let H=P.v.length();if(H>.9&&!P.dud&&t.solid(fs.copy(P.p).setY(P.p.y+.04),.1)){if(C(P,H),V.crash(P,H,!0),P.thrown&&H>1.6){P.gone=!0;continue}P.v.multiplyScalar(-.25)}if(P.p.y<.02){if(P.p.y=.02,P.v.y<-.5&&(C(P,H),V.crash(P,H,!1),P.thrown&&H>2.2)){P.gone=!0;continue}if(P.v.y=Math.abs(P.v.y)*.28,P.v.x*=.7,P.v.z*=.7,P.w.multiplyScalar(.6),H<.35){P.st="wreck",P.thrown=!1,fs.set(0,1,0).applyQuaternion(P.q);let W=Math.abs(fs.y)>.5?Z(0,Math.sign(fs.y),0):fs.clone().setY(0).normalize();P.q.premultiply(sa.setFromUnitVectors(fs,W)),P.p.y=Math.abs(W.y)<.5?.06:W.y<0?.1*(1-P.hurt*.5):0}}(Math.abs(P.p.x)>60||Math.abs(P.p.z)>60)&&(P.gone=!0)}}}h.forEach(R=>R.forEach(P=>P.I.count=0));for(let R of w){if(R.gone)continue;let P=Math.hypot(R.p.x-L.x,R.p.z-L.z);if(P>26&&R.st!=="sky")continue;let O=h[R.t][P<4.4||R.st==="held"||R.st==="sky"?0:1],H=O.I.count;H>=O.I.instanceMatrix.count||(Qt.position.copy(R.p),R.st==="drive"||R.st==="still"||R.st==="hunt"?Qt.quaternion.setFromAxisAngle(ws.set(0,1,0),R.a):Qt.quaternion.copy(R.q),Qt.scale.setScalar(1),Qt.updateMatrix(),O.I.setMatrixAt(H,Qt.matrix),O.t.setXYZW(H,...R.rgb,R.hurt),O.I.count++)}h.forEach(R=>R.forEach(P=>{P.I.visible=P.I.count>0,P.I.instanceMatrix.needsUpdate=P.t.needsUpdate=!0}));{let R=0,P=(O,H,W,X,ie,de)=>{R>=420||(Qt.position.set(O,.005,H),Qt.quaternion.setFromAxisAngle(ws.set(0,1,0),W),Qt.scale.set(X,1,ie),Qt.updateMatrix(),g.I.setMatrixAt(R,Qt.matrix),g.t.setXYZW(R++,0,0,0,de))};for(let O of w){if(O.gone||O.st==="held"||O.st==="sky"||O.p.y>1||Math.hypot(O.p.x-L.x,O.p.z-L.z)>14)continue;let H=v[O.t]||[.3,.3],W=O.a||0;O.st!=="drive"&&O.st!=="still"&&O.st!=="hunt"&&(fs.set(0,0,1).applyQuaternion(O.q),W=Math.atan2(fs.x,fs.z)),P(O.p.x,O.p.z,W,H[0]+O.p.y*.3,H[1]+O.p.y*.3,.85*(1-Math.min(1,O.p.y)))}for(let O of M)!O.gone&&O.st==="still"&&Math.hypot(O.p.x-L.x,O.p.z-L.z)<9&&P(O.p.x,O.p.z,0,.42*O.s,.42*O.s,.55);for(let O of m.men||[])!O.st&&Math.hypot(O.p.x-L.x,O.p.z-L.z)<5&&P(O.p.x,O.p.z,0,.075,.075,.6);for(let O of m.air||[]){let H=O.p.y,W=O.kind==="heli"?.9:.7;H<5&&P(O.p.x,O.p.z,0,W+H*.1,W+H*.1,.5*(1-H/6))}g.I.count=R,g.I.instanceMatrix.needsUpdate=g.t.needsUpdate=!0}let U=0;for(let R of M)if(!R.gone){if(R.st==="loose"&&(R.v.y-=Uh*F,R.p.addScaledVector(R.v,F),R.q.premultiply(sa.setFromAxisAngle(ws.copy(R.w).normalize(),R.w.length()*F)),R.p.y<-.4)){R.gone=!0;continue}Math.hypot(R.p.x-L.x,R.p.z-L.z)>11||(Qt.position.copy(R.p),R.st==="loose"?Qt.quaternion.copy(R.q):Qt.quaternion.setFromAxisAngle(ws.set(0,1,0),R.a),Qt.scale.setScalar(R.s),Qt.updateMatrix(),T.I.setMatrixAt(U,Qt.matrix),T.t.setXYZW(U++,...R.rgb,1))}T.I.count=U,T.I.instanceMatrix.needsUpdate=T.t.needsUpdate=!0;for(let R=0;R<_.length;R++){let P=_[R];if(!P.live)continue;P.v.y-=Uh*F,P.p.addScaledVector(P.v,F);let O=P.w.length();O>.01&&P.q.premultiply(sa.setFromAxisAngle(ws.copy(P.w).divideScalar(O),O*F));let H=P.s[1]*.35;P.p.y<H&&(P.p.y=H,P.v.y=Math.abs(P.v.y)*.2,P.v.x*=.6,P.v.z*=.6,P.w.multiplyScalar(.5),P.v.lengthSq()<.01&&(P.live=!1)),Qt.position.copy(P.p),Qt.quaternion.copy(P.q),Qt.scale.set(...P.s),Qt.updateMatrix(),S.I.setMatrixAt(R,Qt.matrix),S.t.setXYZW(R,...P.c)}S.I.count=_.length,S.I.instanceMatrix.needsUpdate=S.t.needsUpdate=!0},m.add=F=>{let L={v:Z(),w:Z(),q:new ft,hurt:0,sp:0,rgb:[.5,.5,.5],...F};return w.push(L),L},m}var Es=(s,e)=>s+Math.random()*(e-s),rn=Z(),ds=Z(),$y=new ft,jy=Z(0,1,0),So=(s,e)=>Z(-un+s*Wn,0,-hn+e*Xn);function nm(s,e,t,n,i){let r={tanks:[],ship:null};r.clear=()=>{r.tanks.length=0,r.ship=null},r.tank=o=>{let l=[];for(let c=0;c<=ni;c++)for(let f=0;f<=pi;f++){let g=So(c,f),v=Math.hypot(g.x-o.x,g.z-o.z);v>6&&v<17&&!r.tanks.some(T=>T.p.distanceTo(g)<2)&&l.push([c,f])}if(!l.length)return null;let u=l[Math.floor(Math.random()*l.length)],h=e.add({t:6,st:"hunt",p:So(...u),a:Es(0,6),n:u,fire:Es(1.5,3)});return r.tanks.push(h),h},r.raise=o=>(r.ship=e.add({t:8,st:"sky",p:Z(o.x+16,5.1,o.z-14),a:0,hp:6,drop:4,turn:Math.random()*6,y:0}),r.ship),r.strike=(o,l=1)=>{let u=r.ship;if(!u||u.hp<=0)return!1;ds.set(0,0,1).applyQuaternion(u.q),rn.copy(o).sub(u.p),rn.y-=.4;let h=ke(rn.dot(ds),-1.8,1.8);return rn.addScaledVector(ds,-h).length()>.56?!1:(u.hp-=l,u.hot=1.2,n.boom(o.clone(),1.1),_e.smash(o),i.shipHit(u),u.hp<=0&&(u.v.set(0,.1,0).addScaledVector(ds,.9),u.t0=0,i.shipDown(u)),!0)};let a=(o,l,u)=>{let h=(l-o.a)%(Math.PI*2);return h>Math.PI&&(h-=Math.PI*2),h<-Math.PI&&(h+=Math.PI*2),o.a+=ke(h,-u,u),Math.abs(h)};return r.update=(o,l,u)=>{for(let c=r.tanks.length-1;c>=0;c--){let f=r.tanks[c];if(f.gone||f.st!=="hunt"){f.scored||i.tank(f),r.tanks.splice(c,1);continue}f.fire-=o;let g=Math.hypot(l.x-f.p.x,l.z-f.p.z),v=g<4.6&&u;if(v)for(let T=1;T<9&&v;T++)s.solid(rn.copy(f.p).setY(.17).lerp(ds.copy(l).setY(Math.max(.3,l.y-.25)),T/9))&&(v=!1);if(v){let T=a(f,Math.atan2(l.x-f.p.x,l.z-f.p.z),o*1.1);if(g>2.6&&f.p.addScaledVector(rn.set(Math.sin(f.a),0,Math.cos(f.a)),s.solid(ds.copy(f.p).addScaledVector(rn,.5).setY(.1),.1)?0:o*.16),T<.12&&f.fire<0){f.fire=Es(3,4.6);let x=rn.set(Math.sin(f.a),0,Math.cos(f.a)).multiplyScalar(.3).add(f.p).setY(.17).clone(),d=l.clone().add(Z(0,-.2,0)).sub(x).normalize().multiplyScalar(2.7);t.shell(x,d,f),n.boom(x,.35,d),_e.cannon(x),f.p.addScaledVector(d,-.012)}f.to=null}else{if(!f.to){let d=null,S=1e9,_=[Math.round((f.p.x+un)/Wn),Math.round((f.p.z+hn)/Xn)],b=So(..._);if(Math.hypot(b.x-f.p.x,b.z-f.p.z)>.3)d=_;else for(let[M,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=[_[0]+M,_[1]+m];if(p[0]<0||p[1]<0||p[0]>ni||p[1]>pi)continue;let N=So(...p),C=Math.hypot(N.x-l.x,N.z-l.z)+Math.random()*3;C<S&&(S=C,d=p)}f.to=d}let T=So(...f.to);rn.copy(T).sub(f.p).setY(0);let x=rn.length();x<.06?f.to=null:a(f,Math.atan2(rn.x,rn.z),o*1.6)<.3&&f.p.addScaledVector(rn.divideScalar(x),Math.min(x,o*.5))}for(let T of e.cars)T!==f&&!T.gone&&T.t<6&&T.hurt<.95&&T.p.y<.1&&(T.st==="drive"||T.st==="still")&&Math.hypot(T.p.x-f.p.x,T.p.z-f.p.z)<.27&&(e.step(T),T.p.distanceTo(l)<5&&_e.crunch(T.p,.5))}let h=r.ship;if(h)if(h.hot=Math.max(0,(h.hot||0)-o),h.hp>0){h.turn+=o*.16,rn.set(l.x+Math.sin(h.turn)*2.4,4.5+Math.sin(h.turn*3)*.15+Math.max(0,l.y-3.2),l.z+Math.cos(h.turn)*2.4).sub(h.p);let c=rn.length();if(h.v.lerp(rn.multiplyScalar(Math.min(1.5,c*.5)/(c||1)),1-Math.exp(-o)),h.p.addScaledVector(h.v,o),h.v.lengthSq()>.001&&a(h,Math.atan2(h.v.x,h.v.z),o*.5),h.q.setFromAxisAngle(jy,h.a),h.drop-=o,h.drop<0&&u&&Math.hypot(h.p.x-l.x,h.p.z-l.z)<4.6){h.drop=Es(2.4,3.6);let f=h.p.clone();f.y-=.1;let g=2.1,v=Z((l.x-f.x)/g,(l.y-.2-f.y)/g+.5*1.1*g,(l.z-f.z)/g);t.shell(f,v,h,1.1),_e.woosh(f)}(h.hp<4||h.hot>0)&&(h.y-=o)<0&&(h.y=.12,n.smoke(Z(Es(-.2,.2),.5,Es(-1.3,1.3)).applyQuaternion(h.q).add(h.p),h.v,1.9))}else{if(h.t0+=o,h.v.y-=.36*o,h.p.addScaledVector(h.v,o),h.q.multiply($y.setFromAxisAngle(rn.set(1,0,.3).normalize(),o*.16)),h.hurt=Math.min(.5,h.t0*.12),(h.y-=o)<0){h.y=.13,ds.set(0,.3,Es(-1.8,1.8)).applyQuaternion(h.q).add(h.p),n.boom(ds.clone(),Es(.8,1.7));for(let c of[-1.6,-.8,0,.8,1.6])rn.set(0,.3,c).applyQuaternion(h.q).add(h.p),s.solid(rn,.4)&&(s.hit(rn.clone(),.5,h.v.clone().add(Z(0,-.5,0)),!0),_e.wall(rn,.8))}if(h.p.y<.1){h.gone=!0;for(let c of[-1.6,-.8,0,.8,1.6])i.big(ds.set(0,.2,c).applyQuaternion(h.q).add(h.p).clone(),c);r.ship=null,i.shipEnd(h)}}},r}var an=(s,e)=>s+Math.random()*(e-s),In=new It,ii=Z(),im=new ft,sm=Z(0,1,0),rm=s=>s[Math.floor(Math.random()*s.length)],Qy=["#8d2f26","#2f4c6b","#3c4a3a","#c9c2b0","#23262b","#9a8a68","#a55a2a","#5c2b3a","#d8a23a","#4a6f7a"].map(s=>new qe(s));function am(s,e,t,n,i,r){let o=.06666666666666667,l=3.42,u=1.75,h=4*(l+u),c=[],f=[],g=[],v=U=>{let R=[],P=[],O=[];for(let[W,X,ie]of U){let de=W.index?W.toNonIndexed():W;R.push(...de.attributes.position.array),P.push(...de.attributes.normal.array);for(let J=0;J<de.attributes.position.count;J++)O.push(X,ie)}let H=new wt;return H.setAttribute("position",new pt(R,3)),H.setAttribute("normal",new pt(P,3)),H.setAttribute("uv",new pt(O,2)),H},T=(U,R,P)=>{let O=new $n(U,P,R);O.frustumCulled=!1,O.instanceMatrix.setUsage(Vi);let H=new En(new Float32Array(R*4),4);return H.setUsage(Vi),U.setAttribute("tint",H),O.count=0,s.add(O),{I:O,t:H}},x=(U,R,P,O,H,W)=>[new yn(P,P*.75,O,4,1,!0).translate(U,R-O/2,0),H,W],d=v([[new yn(.21,.17,.62,7).scale(1,1,.62).translate(0,1.15,0),0,0],[new ui(.21,7,4).scale(1,.5,.62).translate(0,1.45,0),0,0],[new ui(.125,6,4).translate(0,1.66,.01),1,0],[new ui(.14,7,4,0,6.3,0,1.5).translate(0,1.68,-.015),3,0],x(-.1,.88,.085,.86,2,1),x(.1,.88,.085,.86,2,2),x(-.25,1.44,.055,.6,0,3),x(.25,1.44,.055,.6,0,4)]),S=T(d,130,e.flat(`attribute vec4 tint; void main(){ vec3 p=position, n=normal; float run=floor(tint.a), t=uT*(run>.5?15.:7.)+fract(tint.a)*40., a=0., y0=.88; if(uv.y>2.5) y0=1.44; if(uv.y>.5) a=sin(t+(uv.y==1.||uv.y==4.?0.:3.1416))*(run>.5?.95:.45); if(run>.5&&uv.y>2.5) a+=2.5; if(run>1.5) a=uv.y>2.5?2.3:(uv.y==1.?.35:-.35); if(uv.y>.5){ float c=cos(a), s=sin(a); p.yz=vec2((p.y-y0)*c-p.z*s+y0,(p.y-y0)*s+p.z*c); n.yz=mat2(c,s,-s,c)*n.yz; } if(run<1.5) p.y+=abs(sin(t))*(run>.5?.1:.03); if(run>.5&&run<1.5&&uv.y<2.5) p.z+=p.y*.13; vec4 w=instanceMatrix*vec4(p*${o.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*n; float h=fract(tint.a*7.3); vC=vec4(uv.x<.5?tint.rgb:uv.x<1.5?mix(vec3(.62,.36,.24),vec3(.22,.11,.07),step(.6,h)):uv.x<2.5?tint.bgr*.3+vec3(.03):vec3(.05,.03,.02)*(1.+h*3.),1.); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); c=day(vC.rgb,n,lit(vP+n*.01));")),_=v([[new yn(.06,.11,6.2,6).translate(0,3.1,0),0,0],[new Ai(1.5,.07,.07).translate(.7,6.2,0),0,0],[new Ai(.6,.13,.26).translate(1.45,6.14,0),1,0],[new yn(.17,.2,.5,6).translate(0,.25,0),0,0]]),b=v([[new yn(.15,.18,.7,7).translate(0,.35,0),2,0],[new ui(.17,7,4,0,6.3,0,1.6).translate(0,.68,0),2,0],[new yn(.08,.08,.56,6).rotateZ(1.57).translate(0,.48,0),2,0]]),w=e.flat(`attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*${o.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=vec4(uv.x<.5?vec3(.05,.07,.06):uv.x<1.5?vec3(.5,.46,.36):vec3(.5,.06,.03),tint.a); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); c=day(vC.rgb,n,lit(vP+n*.02));"),M=T(_,150,w),m=T(b,40,w),p={P:c,lamps:f,taps:g},N=(U,R,P,O=0)=>{R=(R%h+h)%h;let H=2*l,W=2*u,X=l+O,ie=u+O;return R<H?P.set(U.cx-l+R,0,U.cz+ie):R<H+W?P.set(U.cx+X,0,U.cz+u-(R-H)):R<2*H+W?P.set(U.cx+l-(R-H-W),0,U.cz-ie):P.set(U.cx-X,0,U.cz-u+(R-2*H-W)),P},C=(U,R,P)=>{for(let O=0;O<12;O++){U.B=rm(t.blocks),U.s=an(0,h),N(U.B,U.s,U.p,U.off);let H=Math.hypot(U.p.x-R.x,U.p.z-R.z);if(H<9&&(P?H>.8:H>4.5))break}U.run=0,U.y=0,U.st=0,U.hand=null};p.fresh=U=>{c.length=f.length=g.length=0;for(let R=0;R<95;R++){let P={p:Z(),v:Z(),off:an(-.05,.06),dir:Math.random()<.5?1:-1,sp:an(.07,.11),a:0,c:rm(Qy),id:an(.02,.98),calm:0};C(P,U,!0),c.push(P)}for(let R of t.blocks){for(let[P,O]of[[1.6,-Math.PI/2],[5.2,-Math.PI/2],[2*l+2*u+1.6,Math.PI/2],[2*l+2*u+5.2,Math.PI/2]])f.push({p:N(R,P,Z(),.14),a:O,q:new ft,st:0,v:0});g.push({p:N(R,an(.5,2*l-.5),Z(),.12),a:an(0,6),q:new ft,st:0,water:0})}},p.empty=(U,R=5)=>{if(U.fled)return;U.fled=!0;let P=0;for(let O of c){if(P>=R)break;if(O.st||O.run&&O.calm>1||O.seen)continue;let H=U.nx*mt;O.p.set(U.x+an(.1,H-.1),0,U.z+(U.front>0?U.nz*mt+.06:-.06)),O.run=1,O.calm=an(5,8),O.v.set(an(-.5,.5),0,U.front),O.B=U.block,P++}P&&_e.scream(ii.set(U.x,.2,U.z))};let E=U=>{U.st=1,U.t=9,U.p.y=0,U.tilt=an(-.2,.2)};p.squash=(U,R,P,O=!0)=>{let H=0;if(U.y>.42)return 0;let W=P.lengthSq()>1;for(let X of c)X.st||Math.hypot(X.p.x-U.x,X.p.z-U.z)>R||(W?(X.st=2,X.p.y=.05,X.v.copy(P).multiplyScalar(an(.6,.95)).setY(Math.max(.8,P.y*.4)+an(.5,1.3)),X.spin=an(8,16),X.t=0):E(X),n.dust(Z(X.p.x,.06,X.p.z),.28),_e.squish(X.p),O&&r(X),H++);return H&&L<.5&&(L=1.5,_e.scream(U)),H},p.pick=U=>{if(U.pos.y>.5)return null;let R=null,P=.2;for(let O of c){if(O.st)continue;let H=Math.hypot(O.p.x-U.pos.x,O.p.z-U.pos.z);H<P&&(P=H,R=O)}return R?(R.st=3,R.hand=U,_e.scream(U.pos),R):null},p.drop=(U,R)=>{U.st=2,U.hand=null,U.v.copy(R),U.spin=an(6,12),U.t=0,r(U)};let F=(U,R)=>{U.st||(U.st=1,U.v=.4,U.ax=Z(R.z,0,-R.x).normalize(),U.k=0,U.ax.lengthSq()||U.ax.set(1,0,0))};p.strike=(U,R,P)=>{let O=0;for(let H of f)!H.st&&Math.hypot(H.p.x-U.x,H.p.z-U.z)<R&&U.y<.5&&(F(H,P.lengthSq()?P:ii.copy(H.p).sub(U)),n.burst(Z(H.p.x,.4,H.p.z),Z(),null,12,.5),_e.clang(H.p),O++);for(let H of g)!H.st&&U.y<.35&&Math.hypot(H.p.x-U.x,H.p.z-U.z)<R&&(H.st=1,H.water=11,H.v=Z(P.x*.4+an(-.4,.4),2.2,P.z*.4+an(-.4,.4)),H.o=H.p.clone(),H.p=H.p.clone(),_e.clang(H.p),_e.spray(H.o),i(),O++);return O};let L=0,V=0;return p.update=(U,R,P)=>{L-=U;let O=0;for(let W=0;W<c.length;W++){let X=c[W],ie=X.p.x-R.x,de=X.p.z-R.z,J=Math.hypot(ie,de)||.01;if(X.seen=J<4.5,X.st?X.st===1?(X.t-=U)<0&&C(X,R):X.st===2?(X.t+=U,X.v.y-=3.4*U,X.p.addScaledVector(X.v,U),t.solid(X.p,.03)&&(X.v.x*=-.2,X.v.z*=-.2,X.p.addScaledVector(X.v,U*2)),(X.p.y<.01||X.t>6)&&(_e.squish(X.p),n.dust(Z(X.p.x,.05,X.p.z),.25),E(X))):X.p.set(0,-.13,-.05).applyQuaternion(X.hand.quat).add(X.hand.pos):!X.run&&J<2.1&&P&&(X.run=1,X.calm=an(4,7),X.v.set(ie/J,0,de/J).applyAxisAngle(sm,an(-.5,.5)),J<1.8&&O++),!X.st)if(X.run){X.calm-=U,J<1.6&&(X.calm=Math.max(X.calm,3),ii.set(ie/J,0,de/J),X.v.lerp(ii,ke(U*(J<.5?14:3)))),X.v.setY(0).normalize();let be=J<.45?.66:J<1.2?.55:.42;ii.copy(X.p).addScaledVector(X.v,.12).setY(.08),t.solid(ii,.02)&&(!t.solid(ii.copy(X.p).setY(.08).add(Z(X.v.x*.12,0,0)),.02)?X.v.set(Math.sign(X.v.x)||1,0,0):X.v.set(0,0,t.solid(ii.copy(X.p).setY(.08).add(Z(0,0,X.v.z*.12)),.02)?-Math.sign(X.v.z)||1:Math.sign(X.v.z)||1)),X.p.addScaledVector(X.v,be*U);let ve=(Math.atan2(X.v.x,X.v.z)-X.a)%6.2832;ve>Math.PI&&(ve-=6.2832),ve<-Math.PI&&(ve+=6.2832),X.a+=ve*ke(U*9),(X.calm<0&&J>3.6||J>10)&&C(X,R)}else{X.s+=X.dir*X.sp*U;let be=X.p.x,Pe=X.p.z;N(X.B,X.s,X.p,X.off),(X.p.x!==be||X.p.z!==Pe)&&(X.a=Math.atan2(X.p.x-be,X.p.z-Pe)),J>11&&C(X,R)}let te=S;In.position.copy(X.p),X.st===1?(In.position.y=.006,In.rotation.set(-Math.PI/2,X.a,0,"YXZ"),In.scale.set(1.45,1.3,.22),X.t<1&&In.scale.multiplyScalar(Math.max(.01,X.t))):X.st===2?(In.rotation.set(X.t*X.spin,X.a,0,"YXZ"),In.scale.setScalar(1.12)):(In.rotation.set(0,X.a,0),In.scale.setScalar(J>11?0:1.12)),In.updateMatrix(),te.I.setMatrixAt(W,In.matrix),te.t.setXYZW(W,X.c.r,X.c.g,X.c.b,(X.st===1?2:X.st?1:X.run)+X.id)}S.I.count=c.length,S.I.instanceMatrix.needsUpdate=S.t.needsUpdate=!0,O>1&&L<0&&(L=an(2.5,5),_e.scream(ii.set(R.x+an(-1,1),.2,R.z+an(-1,1))));let H=(W,X,ie)=>{let de=0;for(let J of X)J.st&&ie(J),!(J.gone||Math.hypot(J.p.x-R.x,J.p.z-R.z)>12)&&(In.position.copy(J.p),In.quaternion.copy(J.q).multiply(im.setFromAxisAngle(sm,J.a)),In.scale.setScalar(1),In.updateMatrix(),W.I.setMatrixAt(de++,In.matrix));W.I.count=de,W.I.instanceMatrix.needsUpdate=!0};H(M,f,W=>{W.k>=1.5||(W.v+=U*5,W.k=Math.min(1.5,W.k+W.v*U),W.q.setFromAxisAngle(W.ax,W.k),W.k>=1.5&&(ii.set(0,.4,0).applyQuaternion(W.q).add(W.p),n.burst(ii.clone(),Z(),["#26282a"],18,.6),_e.clang(ii)))}),H(m,g,W=>{W.gone||(W.v.y-=2.6*U,W.p.addScaledVector(W.v,U),W.q.multiply(im.setFromAxisAngle(ii.set(1,0,.4).normalize(),U*9)),W.p.y<-.05&&(W.gone=!0)),W.water>0&&(W.water-=U,(W.w=(W.w||0)-U)<0&&Math.hypot(W.o.x-R.x,W.o.z-R.z)<8&&(W.w=.09,n.water(W.o,ke(W.water/3,.3,1))))})},p}var eM=new Float64Array(1),Rb=new Int32Array(eM.buffer);function Fh(s,e){if(e===oh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===$r||e===po){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===$r)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function om(s){let e=new Map,t=new Map,n=s.clone();return lm(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function lm(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)lm(s.children[n],e.children[n],t)}var Wc=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Xc(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xc(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new sf(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let u=os.extractUrlBase(e);a=os.resolveURL(u,this.path)}else a=os.extractUrlBase(e);this.manager.itemStart(e);let o=function(u){i?i(u):console.error(u),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Gr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(u){try{r.parse(u,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===dm){try{a[St.KHR_BINARY_GLTF]=new rf(e)}catch(c){i&&i(c);return}r=JSON.parse(a[St.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new ff(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let c=this.pluginCallbacks[h](u);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[c.name]=c,a[c.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let c=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(c){case St.KHR_MATERIALS_UNLIT:a[c]=new Hh;break;case St.KHR_DRACO_MESH_COMPRESSION:a[c]=new af(r,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:a[c]=new of;break;case St.KHR_MESH_QUANTIZATION:a[c]=new lf;break;default:f.indexOf(c)>=0&&o[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}u.setExtensions(a),u.setPlugins(o),u.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function tM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Kt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kh=class{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],u,h=new qe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ln);let c=l.range!==void 0?l.range:0;switch(l.type){case"directional":u=new Js(h),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Qa(h),u.distance=c;break;case"spot":u=new ja(h),u.distance=c,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,u.angle=l.spot.outerConeAngle,u.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return u.position.set(0,0,0),Yi(u,l),l.intensity!==void 0&&(u.intensity=l.intensity),u.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(u),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Hh=class{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,n){let i=[];e.color=new qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ln),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(i)}},Vh=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Gh=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(r,r)}return Promise.all(i)}},Wh=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Xh=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},qh=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Yh=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Zh=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Kh=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(r[0],r[1],r[2],Ln),Promise.all(i)}},Jh=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},$h=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(r[0],r[1],r[2],Ln),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(i)}},jh=class{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Qh=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},ef=class{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},tf=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let u=n.options.manager.getHandler(o.uri);u!==null&&(l=u)}return n.loadTextureImage(e,a.source,l)}},nf=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let u=n.options.manager.getHandler(o.uri);u!==null&&(l=u)}return n.loadTextureImage(e,a.source,l)}},Xc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,u=i.byteLength||0,h=i.count,c=i.byteStride,f=new Uint8Array(o,l,u);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,c,f,i.mode,i.filter).then(function(g){return g.buffer}):a.ready.then(function(){let g=new ArrayBuffer(h*c);return a.decodeGltfBuffer(new Uint8Array(g),h,c,f,i.mode,i.filter),g})})}else return null}},sf=class{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let u of i.primitives)if(u.mode!==mi.TRIANGLES&&u.mode!==mi.TRIANGLE_STRIP&&u.mode!==mi.TRIANGLE_FAN&&u.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let u in a)o.push(this.parser.getDependency("accessor",a[u]).then(h=>(l[u]=h,l[u])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(u=>{let h=u.pop(),c=h.isGroup?h.children:[h],f=u[0].count,g=[];for(let v of c){let T=new Je,x=new K,d=new ft,S=new K(1,1,1),_=new $n(v.geometry,v.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,w),l.SCALE&&S.fromBufferAttribute(l.SCALE,w),_.setMatrixAt(w,T.compose(x,d,S));let b=null;for(let w in l)if(w==="_COLOR_0"){let M=l[w];_.instanceColor=new En(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(b===null){let m=_.geometry;b=new wt,b.name=m.name;for(let p in m.attributes)b.setAttribute(p,m.attributes[p]);for(let p in m.morphAttributes)b.morphAttributes[p]=m.morphAttributes[p];m.index!==null&&b.setIndex(m.index),b.morphTargetsRelative=m.morphTargetsRelative;for(let p of m.groups)b.addGroup(p.start,p.count,p.materialIndex);m.boundingBox!==null&&(b.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(b.boundingSphere=m.boundingSphere.clone()),b.drawRange.start=m.drawRange.start,b.drawRange.count=m.drawRange.count,b.userData=Object.assign({},m.userData),_.geometry=b}let M=l[w];b.setAttribute(w,new En(M.array,M.itemSize,M.normalized))}It.prototype.copy.call(_,v),this.parser.assignFinalMaterial(_),g.push(_)}return h.isGroup?(h.clear(),h.add(...g),h):g[0]}))}},dm="glTF",bo=12,cm={JSON:1313821514,BIN:5130562},rf=class{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==dm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-bo,r=new DataView(e,bo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===cm.JSON){let u=new Uint8Array(e,bo+a,o);this.content=n.decode(u)}else if(l===cm.BIN){let u=bo+a;this.body=e.slice(u,u+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},af=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},u={};for(let h in a){let c=uf[h]||h.toLowerCase();o[c]=a[h]}for(let h in e.attributes){let c=uf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],g=ra[f.componentType];u[c]=g.name,l[c]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(c,f){i.decodeDracoFile(h,function(g){for(let v in g.attributes){let T=g.attributes[v],x=l[v];x!==void 0&&(T.normalized=x)}c(g)},o,u,Ln,f)})})}},of=class{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},lf=class{constructor(){this.name=St.KHR_MESH_QUANTIZATION}},qc=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,u=o*3,h=i-t,c=(n-t)/h,f=c*c,g=f*c,v=e*u,T=v-u,x=-2*g+3*f,d=g-f,S=1-x,_=d-f+c;for(let b=0;b!==o;b++){let w=a[T+b+o],M=a[T+b+l]*h,m=a[v+b+o],p=a[v+b]*h;r[b]=S*w+_*M+x*m+d*p}return r}},nM=new ft,cf=class extends qc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return nM.fromArray(r).normalize().toArray(r),r}},mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ra={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},um={9728:Ut,9729:Vt,9984:Kr,9985:Hl,9986:ao,9987:Qn},hm={33071:ai,33648:Ar,10497:ci},Oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iM={CUBICSPLINE:void 0,LINEAR:Hs,STEP:ks},Bh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),s.DefaultMaterial}function ir(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rM(s,e,t){let n=!1,i=!1,r=!1;for(let u=0,h=e.length;u<h;u++){let c=e[u];if(c.POSITION!==void 0&&(n=!0),c.NORMAL!==void 0&&(i=!0),c.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let u=0,h=e.length;u<h;u++){let c=e[u];if(n){let f=c.POSITION!==void 0?t.getDependency("accessor",c.POSITION):s.attributes.position;a.push(f)}if(i){let f=c.NORMAL!==void 0?t.getDependency("accessor",c.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=c.COLOR_0!==void 0?t.getDependency("accessor",c.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(u){let h=u[0],c=u[1],f=u[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=c),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function aM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function oM(s){let e,t=s.extensions&&s.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zh(t.attributes):e=s.indices+":"+zh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+zh(s.targets[n]);return e}function zh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function hf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function lM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var cM=new Je,ff=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Ja(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new to(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ir(r,o,i),Yi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[u,h]of a.children.entries())r(h,o.children[u])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(os.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Oh[i.type],o=ra[i.componentType],l=i.normalized===!0,u=new o(i.count*a);return Promise.resolve(new Tt(u,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Oh[i.type],u=ra[i.componentType],h=u.BYTES_PER_ELEMENT,c=h*l,f=i.byteOffset||0,g=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,v=i.normalized===!0,T,x;if(g&&g!==c){let d=Math.floor(f/g),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,_=t.cache.get(S);_||(T=new u(o,d*g,i.count*g/h),_=new Ur(T,g/h),t.cache.add(S,_)),x=new Fr(_,l,f%g/h,v)}else o===null?T=new u(i.count*l):T=new u(o,f,i.count*l),x=new Tt(T,l,v);if(i.sparse!==void 0){let d=Oh.SCALAR,S=ra[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,w=new S(a[1],_,i.sparse.count*d),M=new u(a[2],b,i.sparse.count*l);o!==null&&(x=new Tt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let m=0,p=w.length;m<p;m++){let N=w[m];if(x.setX(N,M[m*l]),l>=2&&x.setY(N,M[m*l+1]),l>=3&&x.setZ(N,M[m*l+2]),l>=4&&x.setW(N,M[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=v}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let u=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=um[f.magFilter]||Vt,h.minFilter=um[f.minFilter]||Qn,h.wrapS=hm[f.wrapS]||ci,h.wrapT=hm[f.wrapT]||ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ut&&h.minFilter!==Vt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=u,u}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",u=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(g,v){t.parse(f,g,v)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){u=!0;let g=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(g),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(g,v){let T=g;t.isImageBitmapLoader===!0&&(T=function(x){let d=new nn(x);d.needsUpdate=!0,g(d)}),t.load(os.resolveURL(f,r.path),T,void 0,v)})})}let c=h.then(function(f){return u===!0&&o.revokeObjectURL(l),Yi(f,a),f.userData.mimeType=a.mimeType||lM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=c,c}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[St.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new zr,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Br,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Rn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},u=[];if(l[St.KHR_MATERIALS_UNLIT]){let c=i[St.KHR_MATERIALS_UNLIT];a=c.getMaterialType(),u.push(c.extendParams(o,r,t))}else{let c=r.pbrMetallicRoughness||{};if(o.color=new qe(1,1,1),o.opacity=1,Array.isArray(c.baseColorFactor)){let f=c.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Ln),o.opacity=f[3]}c.baseColorTexture!==void 0&&u.push(t.assignTexture(o,"map",c.baseColorTexture,Ht)),o.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,o.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(o,"metalnessMap",c.metallicRoughnessTexture)),u.push(t.assignTexture(o,"roughnessMap",c.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Lt);let h=r.alphaMode||Bh.OPAQUE;if(h===Bh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Bh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Yt&&(u.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Se(1,1),r.normalTexture.scale!==void 0)){let c=r.normalTexture.scale;o.normalScale.set(c,c)}if(r.occlusionTexture!==void 0&&a!==Yt&&(u.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Yt){let c=r.emissiveFactor;o.emissive=new qe().setRGB(c[0],c[1],c[2],Ln)}return r.emissiveTexture!==void 0&&a!==Yt&&u.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(u).then(function(){let c=new a(o);return r.name&&(c.name=r.name),Yi(c,r),t.associations.set(c,{materials:e}),r.extensions&&ir(i,c,r),c})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return fm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let u=e[o],h=oM(u),c=i[h];if(c)a.push(c.promise);else{let f;u.extensions&&u.extensions[St.KHR_DRACO_MESH_COMPRESSION]?f=r(u):f=fm(new wt,u,t),u.mode===mi.TRIANGLE_STRIP?f=f.then(g=>Fh(g,po)):u.mode===mi.TRIANGLE_FAN&&(f=f.then(g=>Fh(g,$r))),i[h]={primitive:u,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,u=a.length;l<u;l++){let h=a[l].material===void 0?sM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let u=l.slice(0,l.length-1),h=l[l.length-1],c=[];for(let g=0,v=h.length;g<v;g++){let T=h[g],x=a[g],d,S=u[g];if(x.mode===mi.TRIANGLES||x.mode===mi.TRIANGLE_STRIP||x.mode===mi.TRIANGLE_FAN||x.mode===void 0){let _=r.isSkinnedMesh===!0,b=T.hasAttribute("skinIndex")&&T.hasAttribute("skinWeight");_&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),d=_&&b?new Aa(T,S):new vt(T,S),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(x.mode===mi.LINES)d=new Ca(T,S);else if(x.mode===mi.LINE_STRIP)d=new qs(T,S);else if(x.mode===mi.LINE_LOOP)d=new Ia(T,S);else if(x.mode===mi.POINTS)d=new Pa(T,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(d.geometry.morphAttributes).length>0&&aM(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Yi(d,r),x.extensions&&ir(i,d,x),t.assignFinalMaterial(d),c.push(d)}for(let g=0,v=c.length;g<v;g++)t.associations.set(c[g],{meshes:e,primitives:g});if(c.length===1)return r.extensions&&ir(i,c[0],r),c[0];let f=new qt;r.extensions&&ir(i,f,r),t.associations.set(f,{meshes:e});for(let g=0,v=c.length;g<v;g++)f.add(c[g]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new dn(Cc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new as(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let u=0,h=a.length;u<h;u++){let c=a[u];if(c){o.push(c);let f=new Je;r!==null&&f.fromArray(r.array,u*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new Ra(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],u=[],h=[];for(let c=0,f=i.channels.length;c<f;c++){let g=i.channels[c],v=i.samplers[g.sampler],T=g.target,x=T.node,d=i.parameters!==void 0?i.parameters[v.input]:v.input,S=i.parameters!==void 0?i.parameters[v.output]:v.output;T.node!==void 0&&(a.push(this.getDependency("node",x)),o.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",S)),u.push(v),h.push(T))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(u),Promise.all(h)]).then(function(c){let f=c[0],g=c[1],v=c[2],T=c[3],x=c[4],d=[];for(let _=0,b=f.length;_<b;_++){let w=f[_],M=g[_],m=v[_],p=T[_],N=x[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let C=n._createAnimationTracks(w,M,m,p,N);if(C)for(let E=0;E<C.length;E++)d.push(C[E])}let S=new Ks(r,void 0,d);return Yi(S,i),S})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,u=i.weights.length;l<u;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let u=0,h=o.length;u<h;u++)a.push(n.getDependency("node",o[u]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(u){let h=u[0],c=u[1],f=u[2];f!==null&&h.traverse(function(g){g.isSkinnedMesh&&g.bind(f,cM)});for(let g=0,v=c.length;g<v;g++)h.add(c[g]);if(h.userData.pivot!==void 0&&c.length>0){let g=h.userData.pivot,v=c[0];h.pivot=new K().fromArray(g),h.position.x-=g[0],h.position.y-=g[1],h.position.z-=g[2],v.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(u){return i._getNodeRef(i.cameraCache,r.camera,u)})),i._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){o.push(u)}),this.nodeCache[e]=Promise.all(o).then(function(u){let h;if(r.isBone===!0?h=new Or:u.length>1?h=new qt:u.length===1?h=u[0]:h=new It,h!==u[0])for(let c=0,f=u.length;c<f;c++)h.add(u[c]);if(r.name&&(h.userData.name=r.name,h.name=a),Yi(h,r),r.extensions&&ir(n,h,r),r.matrix!==void 0){let c=new Je;c.fromArray(r.matrix),h.applyMatrix4(c)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let c=i.associations.get(h);i.associations.set(h,{...c})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new qt;n.name&&(r.name=i.createUniqueName(n.name)),Yi(r,n),n.extensions&&ir(t,r,n);let a=n.nodes||[],o=[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,c=l.length;h<c;h++){let f=l[h];f.parent!==null?r.add(om(f)):r.add(f)}let u=h=>{let c=new Map;for(let[f,g]of i.associations)(f instanceof zn||f instanceof nn)&&c.set(f,g);return h.traverse(f=>{let g=i.associations.get(f);g!=null&&c.set(f,g)}),c};return i.associations=u(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function u(g){g.morphTargetInfluences&&l.push(g.name?g.name:g.uuid)}As[r.path]===As.weights?(u(e),e.isGroup&&e.children.forEach(u)):l.push(o);let h;switch(As[r.path]){case As.weights:h=is;break;case As.rotation:h=ss;break;case As.translation:case As.scale:h=Ms;break;default:n.itemSize===1?h=is:h=Ms;break}let c=i.interpolation!==void 0?iM[i.interpolation]:Hs,f=this._getArrayFromAccessor(n);for(let g=0,v=l.length;g<v;g++){let T=new h(l[g]+"."+As[r.path],t.array,f,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(T),a.push(T)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hf(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ss?cf:qc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function uM(s,e,t){let n=e.attributes,i=new Jn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,u=o.max;if(l!==void 0&&u!==void 0){if(i.set(new K(l[0],l[1],l[2]),new K(u[0],u[1],u[2])),o.normalized){let h=hf(ra[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new K,l=new K;for(let u=0,h=r.length;u<h;u++){let c=r[u];if(c.POSITION!==void 0){let f=t.json.accessors[c.POSITION],g=f.min,v=f.max;if(g!==void 0&&v!==void 0){if(l.setX(Math.max(Math.abs(g[0]),Math.abs(v[0]))),l.setY(Math.max(Math.abs(g[1]),Math.abs(v[1]))),l.setZ(Math.max(Math.abs(g[2]),Math.abs(v[2]))),f.normalized){let T=hf(ra[f.componentType]);l.multiplyScalar(T)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Bn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function fm(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=uf[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Mt.workingColorSpace!==Ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Mt.workingColorSpace}" not supported.`),Yi(s,e),uM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?rM(s,e.targets,t):s})}var To=(s,e)=>s+Math.random()*(e-s),hM=.285,On=Z(),fM=Z(),Yc=Z(),pm=new ft,df=new ft,mm=Z(0,1,0),gm=Z(),pf=(s,e)=>Z(-un+s*Wn,0,-hn+e*Xn);async function xm(s,e,t,n,i,r,a,o){let l=await new Promise((ne,xe)=>new Wc().load("assets/rex.glb",ne,void 0,xe)),u=new qt,h={},c=l.animations[0],f=new no(l.scene),g={value:0};u.add(l.scene),u.scale.setScalar(hM),u.visible=!1,s.add(u);let v=new Bi(new Uint8Array([255,255,255,255]),1,1);v.needsUpdate=!0;let T=`
#include <skinning_pars_vertex>
varying vec3 vO; void main(){
#include <skinbase_vertex>
 mat4 B=bindMatrixInverse*(skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW)*bindMatrix; vec4 w=modelMatrix*B*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(B)*normal); vC=vec4(1.); vU=uv; vO=(bindMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;l.scene.traverse(ne=>{if(ne.isBone&&(h[ne.name]=ne),!ne.isSkinnedMesh)return;let xe=ne.material,De=!!xe.normalMap;ne.frustumCulled=!1,ne.material=e.flat(T,(De?"vec3 n=normalize(vN), px=dFdx(vP), py=dFdy(vP), b=texture2D(uM,vU).xyz*2.-1.; vec2 ux=dFdx(vU), uy=dFdy(vU); vec3 t=normalize(px*uy.y-py*ux.y+1e-6), k=normalize(cross(n,t)); if(dot(k,py*ux.x-px*uy.x)<0.) k=-k; n=normalize(n+(t*b.x+k*b.y)*.9); vec3 a=texture2D(uR,vU).rgb;":xe.map?"vec3 n=normalize(vN), a=texture2D(uR,vU).rgb;":"vec3 n=normalize(vN), a=mix(vec3(.05,.042,.035),vec3(.5,.42,.29),uTeeth);")+" float sh=lit(vP+n*.03); c=day(a,n,sh); vec3 v=normalize(vP-uCam), r=reflect(v,n); c+=vec3(1.5,1.,.6)*pow(max(0.,dot(r,uSun)),18.)*.16*sh+uHaze*.07*pow(1.-max(0.,-dot(v,n)),3.); c=mix(c,vec3(1.5,.5,.3),uHot*.3);",{side:De?Hn:Lt,u:{uR:{value:xe.map||v},uM:{value:xe.normalMap||v},uHot:g,uTeeth:{value:.75}}}),ne.material.fragmentShader=ne.material.fragmentShader.replace("uniform sampler2D uR,uM;","uniform sampler2D uR,uM; uniform float uHot,uTeeth;")});let x=ne=>Object.entries(h).find(([xe])=>xe.includes(ne))[1],d={head:x("_Head_"),jaw:x("_Jew_"),neck:x("_Spine_020"),chest:x("_Chest_"),hips:x("_Pelvis_"),t1:x("_Tail2_"),t2:x("_Tail4_"),t3:x("_Tail6_"),t4:x("_Tail8_")},S=[["head",.23],["neck",.2],["chest",.27],["hips",.27],["t1",.17],["t2",.13],["t3",.11],["t4",.1]].map(([ne,xe])=>({k:ne,r:xe,p:Z()})),_=S[0].p,b=Z(),w=(ne,xe,De)=>{let Q=f.clipAction(Ya.subclip(c,"c"+ne,Math.round(ne*30),Math.round(xe*30),30));return De||(Q.setLoop(wc),Q.clampWhenFinished=!0),Q},M={walk:w(0,1.2,!0),roar:w(2.4,3.95),whip:w(6,8.05),fall:w(4.2,5.73),stag:w(8.1,8.33)},m=null,p=(ne,xe=1,De=.2)=>{let Q=M[ne];return m===Q&&ne==="walk"||(Q.reset().setEffectiveWeight(1).setEffectiveTimeScale(xe).play(),m&&m!==Q?Q.crossFadeFrom(m,De,!1):m!==Q&&Q.fadeIn(.01),m=Q),Q},N=(()=>{let ne=Object.assign(document.createElement("canvas"),{width:64,height:64}),xe=ne.getContext("2d"),De=xe.createRadialGradient(32,32,2,32,32,32);De.addColorStop(0,"rgba(0,0,0,.62)"),De.addColorStop(1,"rgba(0,0,0,0)"),xe.fillStyle=De,xe.fillRect(0,0,64,64);let Q=new vt(new An(1,1).rotateX(-Math.PI/2),new Yt({map:new wi(ne),transparent:!0,depthWrite:!1}));return Q.visible=!1,Q.renderOrder=2,s.add(Q),Q})(),C=a(1.1,.2,660);C.visible=!1,C.renderOrder=7,s.add(C);let E={on:!1,p:Z(),a:0,hp:0,max:16,st:"",t:0,head:_,snout:b,bones:d,held:[null,null]},F=0,L=0,V=0,U=0,R=0,P=0,O=0,H=0,W=0,X=null,ie=0,de=0,J=0,te=0,be="",Pe=ne=>{E.st=ne,E.t=0,E.pause=To(1.2,2.2)},ve=(ne,xe)=>{let De=(ne-E.a)%(Math.PI*2);return De>Math.PI&&(De-=Math.PI*2),De<-Math.PI&&(De+=Math.PI*2),E.a+=ke(De,-xe,xe),De},Oe=(ne,xe,De)=>{Math.abs(De)<.001||(ne.parent.getWorldQuaternion(df),pm.setFromAxisAngle(xe,De),ne.quaternion.premultiply(df.clone().invert().multiply(pm).multiply(df)),ne.updateWorldMatrix(!1,!0))};E.come=(ne,xe=16)=>{let De=[];for(let Q=0;Q<=ni;Q++)for(let ce=0;ce<=pi;ce++){let ue=pf(Q,ce),Ue=Math.hypot(ue.x-ne.x,ue.z-ne.z);Ue>6.5&&Ue<13&&De.push(ue)}return De.length?(E.p.copy(De[Math.floor(Math.random()*De.length)]),E.a=Math.atan2(ne.x-E.p.x,ne.z-E.p.z),Object.assign(E,{on:!0,hp:xe,max:xe,held:[null,null]}),u.visible=N.visible=!0,P=0,R=0,F=0,X=null,be="",m=null,f.stopAllAction(),Pe("come"),p("walk"),_e.beast(E.p.clone().setY(1),1.2),!0):!1},E.away=()=>{E.on=!1,u.visible=N.visible=C.visible=!1,E.held=[null,null]};let it=(ne,xe,De)=>{E.hp-=ne,R+=ne,g.value=1,r.dust(xe.clone(),.5+ne*.1,Z(De.x*.2,.3,De.z*.2)),_e.thump(xe,ke(.6+ne*.15,.6,1.4)),E.p.addScaledVector(On.copy(De).setY(0).clampLength(0,1),.05*ne),o.hit(ne,xe),E.hp<=0?(Pe("die"),p("fall",1,.12),_e.beast(_,1.4),E.held=[null,null],o.down(E)):F<=0&&(R>=4.5||ne>=4||E.st==="wind"&&ne>=1.6)&&(R=0,F=3.2,E.held=[null,null],Pe("stag"),p("stag",.8,.1),_e.beast(_,.55))};return E.hit=(ne,xe,De=gm,Q=0)=>{if(!E.on||E.st==="die")return!1;for(let ce of S)if(ce.p.distanceTo(ne)<ce.r+Q||ce.k==="head"&&b.distanceTo(ne)<.18+Q)return it(xe*(ce.k==="head"?1.4:ce.k[0]==="t"?.6:1),ne,De),!0;return!1},E.blast=(ne,xe,De)=>{if(!E.on||E.st==="die")return;Math.hypot(E.p.x-ne.x,E.p.z-ne.z)<xe+.3&&it(De,Z(E.p.x,.7,E.p.z),On.set(E.p.x-ne.x,0,E.p.z-ne.z).normalize().clone())},E.grab=ne=>!E.on||E.st==="die"||Math.min(ne.pos.distanceTo(_),ne.pos.distanceTo(b))>.36?!1:(E.held[ne.left?0:1]=ne,_e.crunch(ne.pos,.4),E.held[0]&&E.held[1]&&(Pe("held"),p("walk",1,.15),te=E.held[0].pos.distanceTo(E.held[1].pos),o.hold(),_e.beast(_,.7)),!0),E.free=ne=>{let xe=ne.left?0:1;E.held[xe]===ne&&(E.held[xe]=null,E.st==="held"&&Pe("rest"))},E.update=(ne,xe,De)=>{if(!E.on)return;E.t+=ne,U-=ne,F-=ne,R=Math.max(0,R-ne*.7),g.value=Math.max(0,g.value-ne*4);let Q=xe.x-E.p.x,ce=xe.z-E.p.z,ue=Math.hypot(Q,ce),Ue=Math.atan2(Q,ce),me=0,Qe=1;de=.12,J=0;let Ge=0;if(E.st==="come"||E.st==="rest"){let ze=Ue;if(ue>2.7){let Y=!0;for(let gt=1;gt<8&&Y;gt++)t.solid(On.set(E.p.x+Q*gt/8,.6,E.p.z+ce*gt/8))&&(Y=!1);if(Y)X=null;else{if(!X||Math.hypot(X.x-E.p.x,X.z-E.p.z)<.35){let gt=null,We=1e9,Ct=Math.round((E.p.x+un)/Wn),ye=Math.round((E.p.z+hn)/Xn),Dt=pf(Ct,ye);if(Math.hypot(Dt.x-E.p.x,Dt.z-E.p.z)>.5)gt=Dt;else for(let[Ye,$e]of[[1,0],[-1,0],[0,1],[0,-1]]){let z=Ct+Ye,I=ye+$e;if(z<0||I<0||z>ni||I>pi)continue;let $=pf(z,I),ae=Math.hypot($.x-xe.x,$.z-xe.z)+Math.random();ae<We&&(We=ae,gt=$)}X=gt}X&&(ze=Math.atan2(X.x-E.p.x,X.z-E.p.z))}}else X=null;Ge=ve(ze,ne*(ue<2.7?1.5:1.9)),ue>1.95?me=Math.abs(Ge)>.9?.15:ue>4?.95:.62:ue<1.5&&(me=.4,Qe=-1),(E.st!=="rest"||E.t>E.pause-P*.5)&&(E.st==="rest"&&Pe("come"),ue<2.15&&Math.abs(Ge)<.45&&De?Math.random()<.3&&be!=="whip"?(be="whip",Pe("whip"),p("whip",1.15),_e.beast(_,.5),E.done=!1):(be="bite",Pe("wind"),_e.beast(_,.8)):E.t>5&&ue>3&&Math.random()<ne*.25&&(Pe("roar"),p("roar",1),_e.beast(_,1.3)))}else if(E.st==="wind")ve(Ue,ne*2.2),de=.75,J=-.34,E.t>.8-P*.2&&(Pe("bite"),E.done=!1);else if(E.st==="bite")ve(Ue,ne*2.5),de=E.t<.2?.85:-.05,J=ke((_.y-xe.y+.12)*.9,-.15,.75),me=E.t<.22?2.1:0,ue<1.3&&(me=0),!E.done&&E.t>.17&&(E.done=!0,_e.snap(b),Math.min(b.distanceTo(xe),_.distanceTo(xe))<.72&&De&&o.bite(11)),E.t>.5&&Pe("rest");else if(E.st==="whip"){if(de=.4,E.t>.95&&E.t<1.6&&(ie-=ne)<0){ie=.12;for(let ze of S.slice(5))ze.p.y<4&&t.solid(ze.p,.1)&&t.hit(ze.p.clone(),.3,On.set(To(-2,2),.8,To(-2,2)).clone())}!E.done&&E.t>1.25&&(E.done=!0,_e.woosh(S[6].p),ue<2.05&&De&&o.bite(8)),E.t>1.75&&(Pe("rest"),p("walk",1,.3))}else if(E.st==="roar")de=.5,E.t>1.7&&(Pe("come"),p("walk",1,.35));else if(E.st==="stag")me=.7,Qe=-1,de=.5,J=-.3,E.t>.55&&(Pe("rest"),p("walk",1,.35));else if(E.st==="held"){let[ze,Y]=E.held;if(!ze||!Y)Pe("rest");else{let gt=ze.pos.distanceTo(Y.pos),We=ke((gt-te)/.24);de=.35+We*.9,On.copy(ze.pos).add(Y.pos).multiplyScalar(.5).sub(b),E.p.x+=On.x*ke(ne*7),E.p.z+=On.z*ke(ne*7),J=ke(-On.y*1.5,-.5,.8),ve(Ue+Math.sin(E.t*23)*.12,ne*3),o.strain(We),We>=1?(_e.crunch(b,1.4),E.held=[null,null],o.crack(),it(7,b.clone(),On.set(-Q,0,-ce).normalize().clone())):E.t>4&&(E.held=[null,null],Pe("wind"))}}else if(E.st==="die"&&(de=.7,!E.done2&&E.t>.95&&(E.done2=!0,o.fell(E.p.clone())),E.t>7&&(E.p.y-=ne*.22,E.t>11))){E.done2=!1,E.p.y=0,E.away();return}if(E.st!=="die"&&(E.done2=!1),P=1-E.hp/E.max,L=_n(L,me*Qe*(1+P*.25),1-Math.exp(-ne*(E.st==="bite"?16:5))),E.st!=="die"&&(E.p.x=ke(E.p.x+Math.sin(E.a)*L*ne,-un,un),E.p.z=ke(E.p.z+Math.cos(E.a)*L*ne,-hn,hn)),m===M.walk&&M.walk.setEffectiveTimeScale(Math.abs(L)<.06?.12:L/.72),U<0&&E.st!=="die"){U=.22;for(let ze of[.15,.55,.95])On.set(E.p.x+Math.sin(E.a)*ze,.75,E.p.z+Math.cos(E.a)*ze),t.solid(On,.16)&&(t.hit(On.clone(),.34,Z(Math.sin(E.a)*1.6,.6,Math.cos(E.a)*1.6)),_e.wall(On,.7),L*=.6);for(let ze of n.cars)!ze.gone&&ze.t<8&&(ze.st==="drive"||ze.st==="still"||ze.st==="hunt")&&Math.hypot(ze.p.x-E.p.x,ze.p.z-E.p.z)<.3&&n.step(ze)&&_e.crunch(ze.p,.8);i.squash(E.p,.24,gm,!1)}V+=Math.abs(L)*ne,V>.43&&(V=0,_e.step(E.p,1.2),ue<5&&o.shake(ke(.5-ue*.1,.05,.4)),r.dust(Z(E.p.x+To(-.15,.15),.04,E.p.z+To(-.15,.15)),.5)),u.position.copy(E.p),u.rotation.y=E.a+Math.PI,f.update(ne),u.updateMatrixWorld(!0);let ht=E.st==="die"||E.st==="whip"||E.st==="roar",ct=(Ue-E.a)%(Math.PI*2);ct>Math.PI&&(ct-=Math.PI*2),ct<-Math.PI&&(ct+=Math.PI*2),O=_n(O,ht?0:ke(ct,-.8,.8),1-Math.exp(-ne*6)),H=_n(H,ht?0:J,1-Math.exp(-ne*(E.st==="bite"?22:9))),W=_n(W,de,1-Math.exp(-ne*20)),Yc.set(Math.cos(E.a),0,-Math.sin(E.a)),Oe(d.neck,mm,O*.55),Oe(d.neck,Yc,H*.7),Oe(d.head,mm,O*.35),Oe(d.head,Yc,H*.3),E.st!=="roar"&&E.st!=="whip"&&Oe(d.jaw,Yc,W*.55);for(let ze of S)ze.p.setFromMatrixPosition(d[ze.k].matrixWorld);fM.set(0,0,0),b.copy(_).addScaledVector(On.set(Math.sin(E.a+O*.9),-H*.8-.1,Math.cos(E.a+O*.9)),.24),_.addScaledVector(On,.06),N.position.set(E.p.x-Math.sin(E.a)*.15,.014,E.p.z-Math.cos(E.a)*.15),N.rotation.y=E.a,N.scale.set(.95,1,2.5),N.material.opacity=E.st==="die"?ke(1-(E.t-7)/3):1,C.visible=E.st!=="die"&&ue<9,C.visible&&(C.draw([Math.ceil(E.hp)].join(),(ze,Y,gt)=>{ze.fillStyle="rgba(30,20,16,.72)",ze.beginPath(),ze.roundRect(4,4,Y-8,gt-8,26),ze.fill(),ze.fillStyle="#ffe9c8",ze.font="46px Secular, sans-serif",ze.fillText("\u05D4\u05D3\u05D9\u05E0\u05D5\u05D6\u05D0\u05D5\u05E8",Y/2,gt*.32),ze.fillStyle="rgba(255,255,255,.18)",ze.fillRect(Y*.06,gt*.62,Y*.88,gt*.2),ze.fillStyle="#e2482c";let We=ke(E.hp/E.max);ze.fillRect(Y*.06+Y*.88*(1-We),gt*.62,Y*.88*We,gt*.2)}),C.position.set(_.x,_.y+.42,_.z),C.lookAt(xe),C.scale.setScalar(ke(ue*.28,.45,1.6)))},E}function _m(s,e,t,n,i,r){let o=[],l=new It,u=Z(),h=Z(),c={L:o},f=new Xa(.036,1),g=f.attributes.position;for(let x=0;x<g.count;x++){let d=Math.sin(g.getX(x)*913+g.getY(x)*577+g.getZ(x)*311)*4375.5,S=.8+.4*(d-Math.floor(d));g.setXYZ(x,g.getX(x)*S,g.getY(x)*S,g.getZ(x)*S)}f.computeVertexNormals();let v=new $n(f,new Rn({color:"#3a2a22",roughness:.9,emissive:"#ff3a08",emissiveIntensity:.75,flatShading:!0}),16);v.frustumCulled=!1,v.count=0,s.add(v);let T=()=>{let x=new qt,d=new Yt({color:new qe(5,1.5,.2),transparent:!0,opacity:.95,depthTest:!1,side:Lt}),S=new vt(new Ys(.012,12),d),_=new qt;for(let b=0;b<4;b++)_.add(new vt(new qa(.16,.185,10,1,b*Math.PI/2+.3,.97),d));return x.add(S,_),x.traverse(b=>b.renderOrder=9),x.visible=!1,x.ring=_,x.dot=S,s.add(x),x};return c.marks=[T(),T()],c.lock=(x,d,S=.9,_=13)=>{let b=null,w=-1;for(let M of i()){let m=u.copy(M.p).sub(x).length();if(m>_||m<.05)continue;let p=u.dot(d)/m,N=m<1.2?.08:0;if(p>S-N){let C=p-m*.003;C>w&&(w=C,b=M)}}return b},c.fire=(x,d,S)=>{if(o.length>=16)return;let _=c.lock(x,d);o.push({p:x.clone(),v:d.clone().multiplyScalar(9),to:_,t:0,s:0,big:S}),n.cloud(x,.05,.2,1,12,.14,{heat:1.2}),n.burst(x,d.clone().multiplyScalar(3),null,6,.4),_e.woosh(x),_e.cannon(x)},c.aim=(x,d,S,_,b)=>{let w=c.marks[x];if(w.visible=b,!b)return;let M=c.lock(d,S);if(M)h.copy(M.p);else{let m=1;for(;m<7&&!(t.solid(h.copy(d).addScaledVector(S,m))||h.y<0);m+=.4);h.copy(d).addScaledVector(S,m)}w.position.copy(h),w.lookAt(_),w.ring.visible=!!M,w.ring.rotation.z+=.04,w.scale.setScalar(ke(h.distanceTo(_)*.42,.55,3))},c.clear=()=>{o.length=0},c.update=x=>{let d=0;for(let S=o.length-1;S>=0;S--){let _=o[S];if(_.t+=x,_.to&&!_.to.gone()){u.copy(_.to.p).sub(_.p);let w=u.length()||1;u.multiplyScalar(9/w),_.v.lerp(u,1-Math.exp(-x*(6+14*ke(1.5-w)))).setLength(9)}else _.v.y-=.6*x;let b=_.t>2.2;for(let w=0;w<3&&!b;w++)_.p.addScaledVector(_.v,x/3),b=r(_);(_.s-=x)<0&&(_.s=.022,n.cloud(_.p,_.big?.14:.1,.03,2,20,.24,{heat:1})),b&&o.splice(S,1)}for(let S of o)l.position.copy(S.p),l.rotation.set(S.t*13,S.t*9,0),l.scale.setScalar(S.big?1.8:1.15),l.updateMatrix(),v.setMatrixAt(d++,l.matrix);v.count=d,v.instanceMatrix.needsUpdate=!0},c}var si=s=>document.getElementById(s),Wt=(s,e)=>s+Math.random()*(e-s),Nt=new Dc({antialias:!0,powerPreference:"high-performance"}),xn=new Ws,ps=new dn(74,innerWidth/innerHeight,.05,700),Ft=new qt;Nt.toneMapping=hi;Nt.outputColorSpace=Ht;Nt.setPixelRatio(Math.min(devicePixelRatio,1.5));Nt.setSize(innerWidth,innerHeight);Nt.xr.enabled=!0;Nt.xr.setReferenceSpaceType("local-floor");Nt.xr.setFoveation(1);Nt.setClearColor("#c9a184");document.body.prepend(Nt.domElement);xn.add(Ft);Ft.add(ps);addEventListener("resize",()=>{Nt.xr.isPresenting||(ps.aspect=innerWidth/innerHeight,ps.updateProjectionMatrix(),Nt.setSize(innerWidth,innerHeight))});var Zc=[],aa=s=>{let e=String(s?.message||s).slice(0,300);if(Zc.length>3||Zc.includes(e))return;Zc.push(e),console.error(s);let t=document.getElementById("fault")||document.getElementById("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=Zc.join(" | ")};Nt.debug.onShaderError=(s,e,t,n)=>aa("shader: "+(s.getShaderInfoLog(t)||"")+(s.getShaderInfoLog(n)||"")+(s.getProgramInfoLog(e)||""));Nt.domElement.addEventListener("webglcontextlost",()=>aa("graphics memory lost"));addEventListener("error",s=>aa(s.error||s.message));addEventListener("unhandledrejection",s=>aa(s.reason));var wo=(s,e,t)=>{let n=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/s)}),i=n.getContext("2d"),r=new wi(n);r.colorSpace=Ht,r.anisotropy=4;let a=new vt(new An(s,e),new Yt({map:r,transparent:!0,side:Lt})),o="";return a.draw=(l,u)=>{l!==o&&(o=l,i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n.width,n.height),i.direction="rtl",i.textAlign="center",i.textBaseline="middle",u(i,n.width,n.height),r.needsUpdate=!0)},a},qn=(s,e)=>s.font=`${e}px Secular, sans-serif`,dM=(s,e,t)=>{s.fillStyle="#3a2c25",s.fillRect(0,0,e,t),s.fillStyle="#f0e2c6",s.fillRect(e*.02,e*.02,e*.96,t-e*.04)},pM=[[0,"\u05D2\u05D5\u05E8"],[3e3,"\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05E6\u05E2\u05D9\u05E8\u05D4"],[9e3,"\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05D6\u05D5\u05E2\u05DE\u05EA"],[2e4,"\u05D0\u05D9\u05DE\u05EA \u05D4\u05E9\u05DB\u05D5\u05E0\u05D4"],[4e4,"\u05DE\u05DC\u05DA \u05D4\u05E8\u05D7\u05D5\u05D1"],[8e4,"\u05DE\u05DC\u05DA \u05D4\u05E2\u05D9\u05E8"],[15e4,"\u05D0\u05D2\u05D3\u05D4"]],Kc=-.42,vm=1.62;(async()=>{await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]);let s=await kp(Nt,xn,y=>si("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.round(y*100)}%`),e=await Hp(xn),t=await Vp(xn,s),n,i,r,a,o,l,u=null,h=null,c={fury:0,rage:0,goal:null,alt:0,vy:0,boss:7e3,on:!1,score:0,best:+(localStorage.getItem("kong-best2")||0),hp:100,level:0,wait:0,chain:0,chainT:0,houses:0,men:0,cars:0,air:0,head:Z(0,vm+Kc,0),t:0},f=wo(.74,.44,740),g=wo(.46,.17,736),v=wo(1.2,.24,900);xn.add(f,g,v),g.renderOrder=7,g.material.depthTest=!1,v.visible=!1,v.renderOrder=8,v.material.depthTest=!1;let T=new vt(new ui(.2,16,12),new cn({uniforms:{a:{value:0},w:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,side:pn,vertexShader:"varying vec3 p; void main(){ p=(modelViewMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float a,w; varying vec3 p; void main(){ float e=1.-max(0.,-normalize(p).z), k=w*smoothstep(.2,.42,e), h=a*smoothstep(.02,.45,e); gl_FragColor=vec4(.55*h,.02*h,.01*h,1.)*1.; gl_FragColor.a=max(k,h); }"}));T.renderOrder=20,T.visible=!1,xn.add(T);let x=0,d=0,S=0,_=y=>{v.draw(y,(A,k,G)=>{qn(A,120);let ee=A.measureText(y).width;ee>k*.92&&qn(A,120*k*.92/ee),A.lineJoin="round",A.lineWidth=16,A.strokeStyle="#2a1712",A.strokeText(y,k/2,G/2),A.fillStyle="#ffe2ae",A.fillText(y,k/2,G/2)}),d=1.8},b=()=>(te.share()*100).toFixed(1)+"%",w=()=>f.draw([c.t,c.score,c.best].join(),(y,A,k)=>{dM(y,A,k),y.fillStyle="#3a2420",c.t?(qn(y,96),y.fillText(c.score.toLocaleString("en"),A/2,k*.17),qn(y,38),y.fillStyle="#7a4a34",y.fillText("\u05D3\u05E8\u05D2\u05D4: "+pM.filter(G=>c.score>=G[0]).pop()[1],A/2,k*.37),y.fillStyle="#3a2420",y.fillText(`\u05D1\u05EA\u05D9\u05DD ${c.houses} \xB7 \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA ${c.cars} \xB7 \u05D0\u05E0\u05E9\u05D9\u05DD ${c.men} \xB7 \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1 ${c.air}`,A/2,k*.52),y.fillText(`\u05D4\u05E8\u05E1\u05EA ${b()} \u05DE\u05D4\u05E2\u05D9\u05E8 \xB7 \u05E9\u05D9\u05D0 ${c.best.toLocaleString("en")}`,A/2,k*.62),qn(y,44),y.fillStyle="#b0402a",y.fillText("\u05D0\u05D2\u05E8\u05D5\u05E3 \u05DC\u05E9\u05DC\u05D8, \u05D5\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD",A/2,k*.84)):(qn(y,80),y.fillText("\u05D4\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05D1\u05E2\u05D9\u05E8",A/2,k*.2),qn(y,44),y.fillText("\u05EA\u05DF \u05D0\u05D2\u05E8\u05D5\u05E3 \u05DC\u05E9\u05DC\u05D8 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC",A/2,k*.43),qn(y,29),y.fillStyle="#7a4a34",y.fillStyle="#b0402a",qn(y,34),y.fillText("\u05D4\u05D4\u05D3\u05E7 (\u05D0\u05E6\u05D1\u05E2 \u05DE\u05D5\u05E8\u05D4): \u05D9\u05D5\u05E8\u05D9\u05DD \u05E1\u05DC\u05E2\u05D9\u05DD \u05D1\u05D5\u05E2\u05E8\u05D9\u05DD",A/2,k*.575),qn(y,29),y.fillStyle="#7a4a34",y.fillText("\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D4\u05E6\u05D3: \u05EA\u05D5\u05E4\u05E1\u05D9\u05DD, \u05DE\u05D8\u05E4\u05E1\u05D9\u05DD, \u05EA\u05D5\u05DC\u05E9\u05D9\u05DD \u05DE\u05E7\u05D9\u05E8",A/2,k*.695),y.fillText("A \u05D0\u05D5 X: \u05E7\u05E4\u05D9\u05E6\u05D4 \xB7 \u05D4\u05D7\u05E5 \u05D4\u05D6\u05D4\u05D5\u05D1 \u05DE\u05E8\u05D0\u05D4 \u05DC\u05D0\u05DF",A/2,k*.8),y.fillText("\u05DB\u05E9\u05D4\u05E4\u05E1 \u05D4\u05D6\u05D4\u05D5\u05D1 \u05DE\u05DC\u05D0: \u05EA\u05D5\u05E4\u05E4\u05D9\u05DD \u05E2\u05DC \u05D4\u05D7\u05D6\u05D4",A/2,k*.9))}),M=()=>g.draw([c.score,Math.ceil(c.hp),c.houses,Math.round(c.fury*40),Math.ceil(c.rage),c.goal?.text,c.goal?.have].join(),(y,A,k)=>{y.fillStyle="rgba(30,20,16,.72)",y.beginPath(),y.roundRect(4,4,A-8,k-8,34),y.fill(),y.fillStyle="#ffe9c8",qn(y,66),y.fillText(c.score.toLocaleString("en"),A*.7,k*.2),qn(y,44),y.fillText("\u05D1\u05EA\u05D9\u05DD "+c.houses,A*.27,k*.2),c.goal&&(qn(y,40),y.fillStyle="#ffd36a",y.fillText(c.goal.text+(c.goal.need>1?` (${c.goal.have}/${c.goal.need})`:""),A/2,k*.46)),y.fillStyle="rgba(255,255,255,.18)",y.fillRect(A*.07,k*.64,A*.86,k*.1),y.fillRect(A*.07,k*.8,A*.86,k*.1);let G=c.rage>0?Math.min(1,c.rage/(me.rage?20:12)):c.fury;y.fillStyle=c.rage>0?"#ff5a1e":"#ffb82e",y.fillRect(A*.07+A*.86*(1-G),k*.8,A*.86*G,k*.1),y.fillStyle=c.hp>35?"#86b84e":"#e2482c",y.fillRect(A*.07+A*.86*(1-c.hp/100),k*.64,A*.86*c.hp/100,k*.1)}),m=[0,1,2,3,4].map(()=>{let y=wo(.5,.16,320);return y.visible=!1,y.renderOrder=7,y.material.depthTest=!1,y.t=0,xn.add(y),y}),p=0,N=(y,A)=>{if(!c.on||A<40)return;let k=m[p++%m.length];k.draw("+"+A,(G,ee,pe)=>{qn(G,84),G.lineJoin="round",G.lineWidth=14,G.strokeStyle="#2a1712",G.direction="ltr",G.strokeText("+"+A,ee/2,pe/2),G.fillStyle="#ffd36a",G.fillText("+"+A,ee/2,pe/2)}),k.position.copy(y),k.position.y+=.15,k.t=1.3},C=new Yt({color:new qe(3.4,1.7,.25)}),E=new vt((()=>{let y=new Hr;return y.moveTo(0,.05),y.lineTo(.032,.002),y.lineTo(.012,.002),y.lineTo(.012,-.04),y.lineTo(-.012,-.04),y.lineTo(-.012,.002),y.lineTo(-.032,.002),new Wa(y,{depth:.008,bevelEnabled:!1}).rotateX(-Math.PI/2)})(),C),F=new vt(new Ua(.11,.24,4).rotateX(Math.PI),C);E.visible=F.visible=!1,E.renderOrder=8,xn.add(E,F);let L=Z(),V=0,U=!1,R=()=>{let y=c.goal?.key,A=null,k=1e9,G=(ee,pe,Me)=>{let Ae=Math.hypot(ee-c.head.x,Me-c.head.z);Ae<k&&(k=Ae,A=[ee,pe,Me])};if(y==="gas")for(let ee of n.cars)ee.t===7&&!ee.gone&&!ee.lit&&G(ee.p.x,ee.p.y+.45,ee.p.z);else if(y==="tank"||y==="parry")for(let ee of r.tanks)G(ee.p.x,.5,ee.p.z);else if(y==="air"||y==="bull"||y==="catch"||y==="shoot")for(let ee of i.L)G(ee.p.x,ee.p.y+.4,ee.p.z);else if(y==="rex")o.on&&G(o.p.x,1.6,o.p.z);else if(y==="men")for(let ee of a.P)ee.st||G(ee.p.x,.3,ee.p.z);else if(y==="tap")for(let ee of a.taps)ee.st||G(ee.p.x,.35,ee.p.z);else if(y==="tower"||y==="roof")for(let ee of te.blocks)for(let pe of ee.list)!pe.dead&&(y==="tower"?pe.full>=11&&pe.ny>1:pe.ny>=9&&pe.ny<14)&&G(pe.x+pe.nx*.2067,pe.ny*.24+.35,pe.z+pe.nz*.2067);U=!!A,A&&L.set(...A)},P=0,O=0,H=(y=.9)=>{O>0||(P=y,O=11)},W=(y,A,k)=>{let G=Nt.xr.getSession();if(G&&y)for(let ee of G.inputSources)ee.handedness===(y.left?"left":"right")&&ee.gamepad?.hapticActuators?.[0]?.pulse?.(A,k)},X=(y,A)=>e.L.forEach(k=>W(k,y,A)),ie=(y,A=0)=>{c.on&&(c.score+=Math.round(y),c.rage<=0&&c.fury<1&&(c.fury=Math.min(1,c.fury+y/2600))===1&&(_("\u05EA\u05D5\u05E4\u05E3 \u05E2\u05DC \u05D4\u05D7\u05D6\u05D4!"),_e.good()),c.hp=Math.min(100,c.hp+A))},de=y=>y.distanceTo(c.head),J=0,te=jp(xn,s,s.mat,{crumb(y,A,k,G){n?.crumb(y,A,k,G),de(y)<14&&J<7&&(J++,t.dust(y,G?.9:.6,A)),G||ie(10,.3),de(y)<6&&a?.empty(k.src||k)},collapse(y,A){_e.roar(y.c,ke(A/60,.5,1.2)),c.heat=Math.min(1,(c.heat||0)+.3),A>100&&de(y.c)<5&&H()},thud(y,A){for(let k=0;k<5;k++)t.dust(Z(y.x+Wt(-.5,.5)*A.nx*.5,Math.max(.1,y.y),y.z+Wt(-.8,.8)),Wt(1.2,1.9),Z(Wt(-1.5,1.5),.3,Wt(-1.5,1.5)),k*.05);_e.wall(y,.9),de(y)<6&&X(.5,60)},down(y){y.src.scored||(y.src.scored=y.src.ny<2,y.src.scored&&(c.houses++,it("house"),y.src.full>=11&&it("tower"),ie(200+y.full*25,6),N(Z(y.c.x,1,y.c.z),200+y.full*25),c.on&&(be(),_(c.chain>1?"\u05E8\u05E6\u05E3 "+c.chain:"\u05D1\u05E0\u05D9\u05D9\u05DF \u05E0\u05E4\u05DC"))));for(let A=0;A<6;A++)t.dust(Z(y.c.x+Wt(-1,1),.2,y.c.z+Wt(-1,1)),2.2,Z(Wt(-2,2),.2,Wt(-2,2)),A*.07);X(.8,160)}}),be=()=>{c.chain=c.chainT>0?c.chain+1:1,c.chainT=4,ie(40*(c.chain-1))};n=tm(xn,s,te,t),a=am(xn,s,te,t,()=>{it("tap"),ie(60)},()=>{c.men++,it("men"),ie(20,1)}),i=await Zp(xn,t,s,te);let Pe=[["men","\u05DC\u05DE\u05E2\u05D5\u05DA 12 \u05D0\u05E0\u05E9\u05D9\u05DD",12],["cars","\u05DC\u05DE\u05E2\u05D5\u05DA 6 \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA",6],["house","\u05DC\u05D4\u05E4\u05D9\u05DC 3 \u05D1\u05EA\u05D9\u05DD",3],["tower","\u05DC\u05D4\u05E4\u05D9\u05DC \u05DE\u05D2\u05D3\u05DC \u05D2\u05D1\u05D5\u05D4",1],["air","\u05DC\u05D4\u05E4\u05D9\u05DC 3 \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1",3],["shoot","\u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D4\u05E4\u05D9\u05DC 3 \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1",3],["bull","\u05DC\u05D6\u05E8\u05D5\u05E7 \u05DE\u05DB\u05D5\u05E0\u05D9\u05EA \u05E2\u05DC \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1",1],["tank","\u05DC\u05E8\u05E1\u05E7 2 \u05D8\u05E0\u05E7\u05D9\u05DD",2],["gas","\u05DC\u05E4\u05D5\u05E6\u05E5 2 \u05DE\u05DB\u05DC\u05D9\u05D5\u05EA \u05D3\u05DC\u05E7",2],["roof","\u05DC\u05D8\u05E4\u05E1 \u05DC\u05D2\u05D2 \u05D2\u05D1\u05D5\u05D4",1],["slam","\u05DC\u05E7\u05E4\u05D5\u05E5 \u05DE\u05D2\u05D2 \u05DC\u05E8\u05D7\u05D5\u05D1",1],["parry","\u05DC\u05D4\u05D7\u05D6\u05D9\u05E8 \u05E4\u05D2\u05D6 \u05D1\u05D0\u05D2\u05E8\u05D5\u05E3",1],["catch","\u05DC\u05EA\u05E4\u05D5\u05E1 \u05DE\u05D8\u05D5\u05E1 \u05D0\u05D5 \u05DE\u05E1\u05D5\u05E7 \u05D1\u05D9\u05D3",1],["rip","\u05DC\u05EA\u05DC\u05D5\u05E9 \u05D7\u05EA\u05D9\u05DB\u05D4 \u05DE\u05D1\u05E0\u05D9\u05D9\u05DF",1],["tap","\u05DC\u05E9\u05D1\u05D5\u05E8 3 \u05D1\u05E8\u05D6\u05D9 \u05DB\u05D9\u05D1\u05D5\u05D9",3]],ve="",Oe=()=>{let y=Pe.filter(k=>k[0]!==ve&&(c.t>60||!["tank","parry","air","shoot","bull","catch","slam"].includes(k[0]))),A=y[Math.floor(Math.random()*y.length)];ve=A[0],c.goal={key:A[0],text:A[1],need:A[2],have:0}},it=y=>{let A=c.goal;if(!(!c.on||!A||A.key!==y||A.have>=A.need)&&++A.have===A.need){c.goal=null,c.pause=2.5,c.tasks=(c.tasks||0)+1,ie(750,30),c.rage<=0&&(c.fury=Math.min(1,c.fury+.35));let k=Ue.find(G=>!me[G[0]]);k?(me[k[0]]=!0,_(k[1])):_("\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D4\u05D5\u05E9\u05DC\u05DE\u05D4! +750"),_e.good(),H(.6)}},ne=(y,A=1,k=Z())=>{t.boom(y,A,k),t.burst(y,k,["#33302c","#6a6a68","#8d2f26"],20,.7)},xe=(y,A)=>{if(!(y.scored||y.t===9)){if(y.scored=!0,y.t===6){it("tank"),ie(400,8),N(y.p,400),c.on&&_("\u05D8\u05E0\u05E7!"),ne(y.p.clone().setY(y.p.y+.1),1.1);return}if(y.t===7)return Q(y,.02);c.cars++,it("cars"),ie(A,2),N(y.p,A)}},De=[],Q=(y,A)=>{y.lit||(y.lit=!0,y.scored=!0,De.push([y,A]))},ce=(y,A,k=1)=>{me.quake&&(A*=1.45,k*=1.2);for(let G=0;G<9;G++){let ee=G/9*6.283;t.dust(Z(y.x+Math.sin(ee)*A*.4,y.y+.05,y.z+Math.cos(ee)*A*.4),1.1*k,Z(Math.sin(ee)*4,.3,Math.cos(ee)*4))}_e.step(y,1.3),_e.wall(y,.5),X(1,140),a.strike(y,A*.7,Z());for(let G of a.P)!G.st&&Math.hypot(G.p.x-y.x,G.p.z-y.z)<A&&a.squash(G.p,.01,Z(G.p.x-y.x,1.2,G.p.z-y.z).normalize().multiplyScalar(2.2));o.on&&A<2.9&&o.blast(y,A*.55,.8*k);for(let G of n.cars){if(G.gone||G.st==="held"||G.st==="sky"||Math.abs(G.p.y-y.y)>.6)continue;let ee=Math.hypot(G.p.x-y.x,G.p.z-y.z);if(ee>A)continue;let pe=1-ee/A;G.t===6&&pe<.3||(n.fling(G,Z((G.p.x-y.x)/(ee+.1),0,(G.p.z-y.z)/(ee+.1)).multiplyScalar(1.6*k*(.4+pe)).add(Z(0,.9+1.5*pe*k,0))),G.hurt=Math.max(G.hurt,.35),xe(G,50))}for(let G of n.woods)G.st==="still"&&Math.hypot(G.p.x-y.x,G.p.z-y.z)<A&&(G.st="loose",G.q.setFromAxisAngle(Z(0,1,0),G.a),G.v.set((G.p.x-y.x)*1.5,1.6,(G.p.z-y.z)*1.5),G.w.set(Wt(-4,4),0,Wt(-4,4)))},ue=y=>{y.gone=!0;let A=y.p.clone().setY(Math.max(.1,y.p.y+.1));c.cars++,it("gas"),ie(300,5),N(A,300);for(let k=0;k<3;k++)t.boom(Z(Wt(-.3,.3),.15+k*.22,Wt(-.3,.3)).add(A),2.3-k*.35,Z(0,1.4,0));t.burst(A,Z(0,1.5,0),["#33302c","#a8a8a6","#8d2f26"],34,1.4),_e.smash(A,1.2),_e.fall(A,0),te.hit(A.clone().setY(.4),.72,Z(0,1.2,0)),o.blast(A,1.3,4),ce(A,1.5,1.1);for(let k of n.cars)k.t===7&&!k.gone&&k.p.distanceTo(A)<2.4&&Q(k,.35);for(let k=i.L.length-1;k>=0;k--)i.L[k].p.distanceTo(A)<1.5&&i.smash(k,i.L[k].p.clone(),Z(0,3,0),We,null);A.distanceTo(c.head)<1.2&&c.on&&(x=.7,c.hp-=4)},Ue=[["fist","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D0\u05D2\u05E8\u05D5\u05E3 \u05E2\u05E0\u05E7"],["jump","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05E7\u05E4\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05D1\u05D0\u05D5\u05D5\u05D9\u05E8"],["quake","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05DE\u05DB\u05EA \u05E7\u05E8\u05E7\u05E2 \u05D0\u05D3\u05D9\u05E8\u05D4"],["throw","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D6\u05E8\u05D9\u05E7\u05D4 \u05DE\u05EA\u05E4\u05D5\u05E6\u05E6\u05EA"],["rage","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D6\u05E2\u05DD \u05D0\u05E8\u05D5\u05DA"]],me={},Qe=!1,Ge=(y,A)=>{let k=te.solid(A,.17),G=Z().copy(c.head).sub(A).setY(.2).normalize().multiplyScalar(.6);if(!k||!te.hit(A,.13,G))return!1;let ee=n.cars.filter(Me=>Me.t===9&&!Me.gone&&Me.st!=="held");ee.length>9&&(ee[0].gone=!0);let pe=n.add({t:9,st:"loose",p:y.pos.clone(),a:0,rgb:[Math.random(),Math.random(),.5]});return se(y,pe),pe.scored=!0,_e.wall(A,.9),t.dust(A.clone(),.9),W(y,1,180),it("rip"),ie(80),N(A,80),!0},ht={crash(y,A,k){if(y.t===9){if(A>1.3){for(let G=0;G<4;G++)n.crumb(y.p,y.v.clone().multiplyScalar(.3),{l:0});t.dust(y.p.clone(),1.3),_e.wall(y.p,.8),k&&te.hit(y.p,y.thrown?.5:.2,y.v.clone().multiplyScalar(.5)),y.thrown&&me.throw&&ce(y.p.clone().setY(0),1.2,1),y.thrown&&(y.gone=!0)}return}if(y.t===7)return Q(y,.02);_e.crunch(y.p,ke(A*.4,.4,1.2)),t.burst(y.p,y.v,["#26282a","#9aa0a2"],12,.6),xe(y,50),y.thrown&&A>1.6?(ne(y.p.clone().setY(y.p.y+.08),.8),_e.smash(y.p,.7),me.throw&&(t.boom(y.p.clone(),1.8),ce(y.p.clone().setY(0),1.3,1)),k&&(te.hit(y.p,me.throw?.62:.34,y.v.clone().multiplyScalar(.5)),_e.wall(y.p,.8))):k&&A>2&&te.hit(y.p,.16,y.v.clone().multiplyScalar(.4))}},ct=()=>{Ft.position.set(-un+2*Wn,Kc,-hn+4*Xn+.2),Ft.rotation.y=0,c.alt=c.vy=0,u=h=null;for(let y of e.L)y.climb=null},ze=Z(),Y=()=>{i.clear(),l.clear(),r.clear(),o.away(),De.length=0;for(let y of[0,1])n.held[y]&&re(e.L[y],Z());for(let y of e.L)y.craft&&xn.remove(y.craft.g),y.craft=null,y.man=null,y.rex=!1;if(c.t){te.fresh(),n.fresh();for(let y of te.blocks)for(let A of y.list)A.scored=A.fled=!1;a.fresh(c.head)}Object.assign(c,{on:!0,score:0,hp:100,level:0,wait:14,chain:0,chainT:0,houses:0,men:0,cars:0,air:0,t:.01,fury:0,rage:0,boss:7e3,tasks:0,tankT:6,heat:0,rexAt:3200,rexes:0});for(let y in me)delete me[y];Oe(),f.visible=!1,M(),_("\u05DC\u05D4\u05E8\u05D5\u05E1!"),_e.drum()},gt=()=>{c.on=!1,i.clear(),l.clear(),c.goal=null,c.rage=0;for(let y of r.tanks)y.gone=!0;r.ship&&(r.ship.gone=!0),r.clear(),o.away(),c.score>c.best&&(c.best=c.score,localStorage.setItem("kong-best2",c.best)),_e.end(),w(),f.visible=!0,f.position.y=3,c.lock=1.5,_("\u05E0\u05D2\u05DE\u05E8")};for(let y of e.L)y.hair.geometry.setDrawRange(0,Math.floor(y.hair.geometry.index.count/3*.65)*3);ct(),n.fresh(),a.fresh(c.head);let We={kill(y,A,k){c.air++,it("air"),be(),ie(y.kind==="heli"?400:300,8),N(y.p,(y.kind==="heli"?400:300)+(A?250:0)),A&&ie(250),c.heat=Math.min(1,(c.heat||0)+.25),c.on&&_(y.kind==="heli"?"\u05DE\u05E1\u05D5\u05E7!":"\u05DE\u05D8\u05D5\u05E1!"),W(A,1,130)},away(){},into(y){te.hit(y.p,.3,y.v.clone().multiplyScalar(.4)),_e.wall(y.p)},wreck(y,A){te.hit(y,.3,A.clone().multiplyScalar(.4));let k=n.find(y,.4);k&&(n.fling(k,Z(Wt(-1,1),1.6,Wt(-1,1))),k.hurt=.8,xe(k,50))},block(y){W(y,.35,30)},touch(y){W(y,.4,40)},hurt(){c.on&&(c.hp-=3+Math.min(5,c.level*.25),x=1,_e.hurt(),X(.5,60))}};Object.assign(We,{shell(y,A){t.boom(y.clone(),.8),_e.smash(y,.6),(A.back||y.distanceTo(c.head)>.9)&&te.hit(y,.3,A.v.clone().multiplyScalar(.3))},strike(y){if(r.strike(y,2)||o.hit(y,2.5,Z(),.15))return!0;for(let k=i.L.length-1;k>=0;k--)if(i.L[k].p.distanceTo(y)<.38)return i.smash(k,y.clone(),Z(0,2,0),We,null),!0;let A=n.find(y,.3);return A&&A.t!==7?(n.fling(A,Z(Wt(-1,1),2.2,Wt(-1,1))),A.hurt=.9,xe(A,60),!0):A?(Q(A,.02),!0):!1},parry(y){it("parry"),ie(100),c.on&&_("\u05D4\u05D7\u05D6\u05E8\u05EA!"),_e.smash(y.knuckle,.6),W(y,1,120)},crashed(y){te.hit(y.p,.55,y.v.clone().multiplyScalar(.4)),ne(y.p.clone(),1.5),_e.smash(y.p),_e.wall(y.p);let A=n.find(y.p,.5);A&&(n.fling(A,Z(Wt(-1,1),1.8,Wt(-1,1))),xe(A,50)),We.kill(y,null,0),r.strike(y.p,2),o.hit(y.p,3,y.v,.25)}});{let y=We.hurt;We.hurt=A=>{y(),A?.big&&c.on&&(c.hp-=6,We.shell(A.p,A))}}r=nm(te,n,i,t,{tank(y){xe(y,0)},shipHit(y){ie(250,3),y.hp>0&&c.on&&_("\u05E4\u05D2\u05D9\u05E2\u05D4! \u05E0\u05E9\u05D0\u05E8\u05D5 "+Math.max(1,Math.ceil(y.hp))),X(.6,90)},shipDown(){O=0,H(1.4),_("\u05D4\u05D9\u05D0 \u05E0\u05D5\u05E4\u05DC\u05EA!"),_e.howl()},big(y){for(let A=0;A<2;A++)t.boom(y.clone().add(Z(Wt(-.3,.3),A*.3,Wt(-.3,.3))),2.4,Z(0,1.5,0));te.hit(y,.8,Z(0,1.5,0)),_e.fall(y,Math.random()*.3)},shipEnd(y){ce(y.p.clone().setY(0),3,1.3),ie(3e3,60),c.fury=1,c.boss=c.score+12e3,_("\u05E1\u05E4\u05D9\u05E0\u05EA \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4! +3000"),_e.good()}}),o=await xm(xn,s,te,n,a,t,wo,{hit(y,A){ie(y*40,1),N(A,Math.round(y)*40),X(.6,60)},hold(){_("\u05EA\u05E7\u05E8\u05E2 \u05DC\u05D5 \u05D0\u05EA \u05D4\u05DC\u05E1\u05EA!")},strain(y){X(.25+y*.7,30)},crack(){H(1),X(1,220),_("\u05E7\u05E8\u05D0\u05E7!")},shake(y){X(y,35)},bite(y){if(!c.on)return;let A=e.L.filter(k=>k.on&&k.pos.distanceTo(o.snout)<.3).length;c.hp-=y*(A?.35:1),x=A?.5:1,_e.hurt(),X(1,150),A&&_("\u05D7\u05E1\u05DE\u05EA!")},down(){O=0,H(1.6),_("\u05E0\u05D9\u05E6\u05D7\u05EA \u05D0\u05EA \u05D4\u05D3\u05D9\u05E0\u05D5\u05D6\u05D0\u05D5\u05E8!")},fell(y){ce(y.setY(0),1.8,1.1),ie(4e3,100),N(y.clone().setY(1),4e3),it("rex"),c.fury=Math.max(c.fury,.8),c.rexes++,c.rexAt=c.score+14e3,_e.good()}}),n.men=a.P,n.air=i.L,l=_m(xn,s,te,t,()=>{let y=i.L.map(A=>({p:A.p,v:A.v,gone:()=>!i.L.includes(A)}));for(let A of r.tanks)A.gone||y.push({p:A.p.clone().setY(A.p.y+.08),gone:()=>A.gone});if(r.ship?.hp>0){let A=r.ship;y.push({p:A.p.clone().setY(A.p.y+.4),gone:()=>A.hp<=0})}return o.on&&o.st!=="die"&&y.push({p:o.head,gone:()=>!o.on||o.st==="die"}),y},y=>{let A=y.p,k=y.big?1.6:1,G=(pe=.55)=>(t.boom(A.clone(),pe*k,Z(0,.4,0)),t.burst(A,y.v.clone().multiplyScalar(-.15),["#3a2a22","#6a4a34"],12,.7),de(A)<9&&_e.smash(A,.45),!0);for(let pe=i.L.length-1;pe>=0;pe--)if(i.L[pe].p.distanceTo(A)<.32)return i.smash(pe,A.clone(),y.v.clone().multiplyScalar(.5),We,null),it("shoot"),!0;if(r.strike(A,.75*k)||o.hit(A,.8*k,y.v,.1))return G(.8);let ee=n.find(A,.2);return ee?(ee.t===7?Q(ee,.02):(n.fling(ee,y.v.clone().multiplyScalar(.16).add(Z(0,1.3,0))),ee.hurt=Math.max(ee.hurt,.7),xe(ee,50)),G(.8)):te.solid(A,.03)?(te.hit(A,.045*k,y.v.clone().multiplyScalar(.25)),_e.wall(A,.6),G()):A.y<.03?(a.squash(A.clone().setY(.05),.22,Z(0,1.2,0)),a.strike(A,.2,y.v),G()):!1});let ye=(y,A)=>{let k=A.length();if(ye.o=null,k<1.2)return A;let G=l.lock(y,j.copy(A).divideScalar(k),.84,9);if(!G)return A;ye.o=G;let ee=Math.max(k,5.5),pe=G.p.distanceTo(y)/ee;return G.p.clone().addScaledVector(G.v||Z(),pe*.8).sub(y).divideScalar(pe).add(Z(0,1.3*pe,0))},Dt=(y,A)=>{if(!c.on||y.shotT>0)return;let k=y.left?0:1;if(y.shotT=c.rage>0?.17:.3,y.craft)return y.shotT=.6,Re(y,A.clone().multiplyScalar(7));if(n.held[k])return y.shotT=.6,re(y,A.clone().multiplyScalar(7));y.climb||y.man||y.rex||(y.want=1,l.fire(y.knuckle.clone().addScaledVector(A,.08),A,me.fist||c.rage>0),W(y,.6,45))},Ye=()=>{if(!(!c.on||c.fury<1||c.rage>0)){c.rage=me.rage?20:12,c.fury=0,c.hp=100,_e.howl(),_("\u05D6\u05E2\u05DD!"),ce(Z(c.head.x,c.alt,c.head.z),2.8,1.5);for(let y=i.L.length-1;y>=0;y--)i.L[y].p.distanceTo(c.head)<2.6&&i.smash(y,i.L[y].p.clone(),i.L[y].p.clone().sub(c.head).normalize().multiplyScalar(4),We,null)}},$e=()=>{if(!c.ground&&!h&&me.jump&&!Qe){Qe=!0,c.vy=3.1,_e.woosh(c.head),t.dust(Z(c.head.x,c.alt,c.head.z),.8);return}c.ground&&(Qe=!1,c.vy=3.1,c.ground=!1,_e.woosh(c.head))},z=[0,1].map(y=>{let A=Nt.xr.getControllerGrip(y);return A.addEventListener("connected",k=>{A.userData.side=k.data.handedness,A.userData.src=k.data}),A.addEventListener("disconnected",()=>{A.userData.side=null,A.userData.src=null}),Ft.add(A),A}),I=[0,1].map(y=>{let A=Nt.xr.getController(y);return Ft.add(A),A}),$={},ae={yaw:0,pitch:-.12,punch:[0,0],on:!1,gT:0};addEventListener("mousemove",y=>{ae.on&&document.pointerLockElement&&(ae.yaw-=y.movementX*.0022,ae.pitch=ke(ae.pitch-y.movementY*.0022,-1.3,1.2))});let oe=y=>{if(ae.on){if(e.L[y].craft)return Re(e.L[y],Z(0,.1,-1).applyQuaternion(Fe).multiplyScalar(6));if(n.held[y])return re(e.L[y],Z(0,.12,-1).applyQuaternion(Fe).multiplyScalar(5.5));ae.punch[y]<=0&&(ae.punch[y]=1)}};Nt.domElement.addEventListener("mousedown",y=>{ae.on&&!document.pointerLockElement&&Nt.domElement.requestPointerLock?.()?.catch?.(()=>{}),oe(y.button===2?1:0)}),addEventListener("contextmenu",y=>y.preventDefault()),addEventListener("keydown",y=>{if($[y.code]=!0,y.code==="KeyQ"&&ae.on&&Ye(),y.code==="KeyE"&&ae.on){let A=n.held[1]||e.L[1].craft?0:1,k=i.grab(j.set(0,0,-.9).applyQuaternion(Fe).add(c.head),1);if(k)return we(e.L[A],k);let G=n.find(Z(0,-.75,-.7).applyEuler(new wn(0,ae.yaw,0)).add(c.head),.8);if(n.held[A])return;if(G)se(e.L[A],G);else for(let ee=1;ee<7;ee++)if(te.solid(j.set(0,0,-.2*ee).applyQuaternion(Fe).add(c.head),.08)){Ge(e.L[A],j.clone());break}}}),addEventListener("keyup",y=>{$[y.code]=!1}),addEventListener("blur",()=>{for(let y in $)$[y]=!1});let we=(y,A)=>{y.craft=A,A.hq=y.quat.clone().invert().multiply(A.g.quaternion),_e.crunch(y.pos),W(y,1,120),it("catch"),_(A.kind==="heli"?"\u05EA\u05E4\u05E1\u05EA \u05DE\u05E1\u05D5\u05E7!":"\u05EA\u05E4\u05E1\u05EA \u05DE\u05D8\u05D5\u05E1!")},Re=(y,A)=>{let k=y.craft;y.craft=null,i.hurl(k,ye(k.p,A)),k.mark=ye.o,_e.woosh(y.pos)},se=(y,A)=>{n.held[y.left?0:1]=A,(A.st==="drive"||A.st==="still")&&A.q.setFromAxisAngle(Z(0,1,0),A.a),A.st="held",A.hq=y.quat.clone().invert().multiply(A.q),A.hurt=Math.max(A.hurt,.12),_e.crunch(y.pos,.5),W(y,.7,60)},re=(y,A)=>{let k=y.left?0:1,G=n.held[k];G&&(n.held[k]=null,A=ye(G.p,A),n.fling(G,A),G.mark=ye.o,G.thrown=A.length()>1.2,G.thrown&&_e.woosh(y.pos))},Ce=new wn,Fe=new ft,q=new ft,j=Z(),fe=Z(),ge=Z(),Le=Z(),Te=Z(),et=Z(),le=Z(),at=Z(),Ve=Z(),Ee=Z(),je=Z(),Jt=new URLSearchParams(location.search).get("q"),Mn=ke(+(Jt??localStorage.getItem("kong-q")??0)|0,0,2),sr=1,Yn=0,oa=0,Rs=0,Zi=0,gi=0,Cs=0,rr=!1,ar=0,ms=1,xi=0,or=Z(),Pi=0,lr=0,Is={},cr=1,Jc=new URLSearchParams(location.search).has("fps"),Li=()=>{Ft.updateMatrixWorld(!0),c.head.copy(ps.position).applyMatrix4(Ft.matrixWorld),Fe.copy(Ft.quaternion).multiply(ps.quaternion)},Ps=(y,A)=>Math.abs(y)<un+.3&&Math.abs(A)<hn+.3&&!te.solid(Ee.set(y,c.alt+.52,A),.2,Math.floor((c.alt+.02)/.24)+2)&&!te.solid(Ee.set(y,c.alt+1,A),.2,Math.floor((c.alt+.02)/.24)+2),Eo=y=>{Li(),j.copy(c.head),Ft.rotation.y+=y,Li(),Ft.position.x+=j.x-c.head.x,Ft.position.z+=j.z-c.head.z;for(let A of e.L)A.hist.length=0};function D(y){let A=ke((y-oa)/1e3||.014,.001,.05),k=y-oa;oa=y,Yn+=A,J=0;let G=Nt.xr.isPresenting;if(G&&k<200){if(Rs=_n(Rs,k,.01),Rs>15.2&&Yn>6&&Zi<4)if(Zi++,Rs=13,Zi===1)Nt.xr.setFoveation(1),localStorage.setItem("kong-q",Math.min(2,Mn+1));else if(Zi===2)sr=.82;else for(let B of e.L)B.hair.geometry.setDrawRange(0,Math.floor(B.hair.geometry.index.count/3*.65/2**(Zi-2))*3);if(gi++,(Cs+=k)>1e3&&(c.fps=Math.round(gi/Cs*1e3),gi=Cs=0,Jc&&_(c.fps+" / "+Zi+" / "+Mn)),sr<1)try{for(let B of Nt.xr.getFrame().getViewerPose(Nt.xr.getReferenceSpace())?.views||[])B.requestViewportScale?.(sr)}catch{}}let ee=0,pe=0,Me=0;if(G){for(let B of z){let he=B.userData.src?.gamepad?.axes;if(!he)continue;let He=he[2]||0,rt=he[3]||0;B.userData.side==="left"?(ee=He,pe=rt):Me=He}Math.abs(Me)>.6?rr||(Eo(-Math.sign(Me)*Math.PI/6),rr=!0):Math.abs(Me)<.3&&(rr=!1)}else ps.position.set(0,vm,0),ps.rotation.set(ae.pitch,0,0),Ft.rotation.y=ae.yaw,ee=($.KeyD||$.ArrowRight?1:0)-($.KeyA||$.ArrowLeft?1:0),pe=($.KeyS||$.ArrowDown?1:0)-($.KeyW||$.ArrowUp?1:0);for(let B of G?z:[]){let he=B.userData.src?.gamepad?.buttons;if(!he)continue;let He=B.userData.side,rt=!!he[4]?.pressed,Ie=!!he[5]?.pressed;rt&&!Is[He+"a"]&&$e(),Ie&&!Is[He+"b"]&&Ye(),Is[He+"a"]=rt,Is[He+"b"]=Ie}{Li();let B=!1;if(!G&&$.Space&&(j.set(0,0,-1).applyAxisAngle(Z(0,1,0),ae.yaw).multiplyScalar(.42).add(c.head).setY(c.alt+.6),te.solid(j,.1)?(B=!0,c.vy=1.5):$e()),u){let he=u.t,He=Math.min(1,he+A/.5),rt=zt=>zt*zt*(3-2*zt),Ie=rt(ke(He*2-1))-rt(ke(he*2-1));u.t=He,c.alt=_n(u.y0,u.y1+.02,rt(Math.min(1,He*1.6))),Ft.position.x+=u.x*Ie,Ft.position.z+=u.z*Ie,c.vy=0,xi=c.alt,c.ground=!1,ee=pe=0,He>=1&&(u=null),Li(),Ve.copy(c.head)}else if(h)c.vy=0,xi=c.alt,c.ground=!1;else{let he=te.top(c.head.x,c.head.z,c.alt+.55);if(c.alt<.3&&he<=.5&&(he=0),c.alt>he+.012||c.vy>0){if(B||(c.vy-=4.8*A),c.alt+=c.vy*A,xi=Math.max(xi,c.alt),c.ground=!1,c.vy<=0&&c.alt<=he){let He=xi-he,rt=-c.vy;if(c.alt=he,c.vy=0,c.ground=!0,or.set(0,0,0),He>.55){let Ie=Z(c.head.x,he,c.head.z);ce(Ie,ke(.6+He*.55,.7,2.6),ke(.5+He*.3,.6,1.5)),he>0&&He>.9&&te.hit(Ie,.5,Z(0,1,0)),He>1.5&&(it("slam"),ie(200),_("\u05E0\u05D7\u05D9\u05EA\u05D4!"))}else rt>.5&&_e.step(Z(c.head.x,he,c.head.z));xi=he}}else c.alt=Math.min(he,c.alt+A*3.2),c.alt>he&&(c.alt=he),c.ground=!0,c.vy=0,xi=c.alt,he>2.1&&it("roof")}Ft.position.y=Kc+c.alt,h&&(ee=pe=0)}Li(),ge.set(0,0,-1).applyQuaternion(Fe);let Ae=Math.atan2(-ge.x,-ge.z),Ze=Math.hypot(ee,pe);at.set(0,0,0),Ze>.15&&at.set(ee,0,pe).multiplyScalar(Math.min(1,Ze)/Ze*(c.rage>0?2.1:1.6)).applyAxisAngle(Z(0,1,0),Ae),!c.ground&&!h&&at.add(or),le.lerp(at,1-Math.exp(-A*9));let tt=Ft.position.x,bt=Ft.position.z;if(le.lengthSq()>1e-4){let B=c.head.x,he=c.head.z,He=!Ps(B,he),rt=B+le.x*A,Ie=he+le.z*A;(Ps(rt,he)||He)&&(Ft.position.x+=le.x*A),(Ps(Ft.position.x-tt+B,Ie)||He)&&(Ft.position.z+=le.z*A)}Li(),u||Ps(c.head.x,c.head.z)?Ve.copy(c.head):Ve.lengthSq()&&Ve.distanceTo(c.head)<.6&&(Ft.position.x+=(Ve.x-c.head.x)*.3,Ft.position.z+=(Ve.z-c.head.z)*.3,Li()),je.set(Ft.position.x-tt,0,Ft.position.z-bt);let Xe=je.length()/A;if(c.ground&&(ar+=je.length()),S=_n(S,G?ke((Xe+Math.abs(c.vy)*.7)/1.6)*.7:0,1-Math.exp(-A*6)),Ee.set(c.head.x,c.alt+.1,c.head.z),ar>.62&&(ar=0,_e.step(Ee,.8),X(.18,25),t.dust(Ee.clone().add(Z(Wt(-.15,.15),0,Wt(-.15,.15))),.45)),(Xe>.15||Yn<1)&&c.alt<.15){for(let B of n.cars)!B.gone&&B.st!=="held"&&B.st!=="sky"&&B.hurt<.95&&Math.hypot(B.p.x-c.head.x,B.p.z-c.head.z)<.24&&B.p.y<.2&&n.step(B)&&(_e.crunch(B.p),t.burst(B.p,Z(0,.5,0),["#26282a","#9aa0a2"],14,.5),X(.6,70),xe(B,50));for(let B of n.woods)B.st==="still"&&Math.hypot(B.p.x-c.head.x,B.p.z-c.head.z)<.24&&(B.st="loose",B.v.set(je.x/A,.5,je.z/A),B.w.set(je.z,0,-je.x).normalize().multiplyScalar(3),B.q.setFromAxisAngle(Z(0,1,0),B.a),ie(5));Xe>.15&&(a.strike(Ee,.17,je),a.squash(Ee,.23,Z())&&X(.35,35)),te.solid(Ee,.2)&&(te.hit(Ee,.22,Z(je.x/A,.6,je.z/A).multiplyScalar(.6)),_e.wall(Ee,.4))}Le.set(0,1,0).applyQuaternion(Fe),ge.set(0,0,-1).applyQuaternion(Fe),_e.ears(c.head,ge,Le),s.update(Yn,c.head);{let B=1;for(let he=1;he<7;he++)if(te.solid(j.copy(c.head).addScaledVector(s.sun,he*.45))){B=.16;break}ms=_n(ms,B,1-Math.exp(-A*5)),s.light.intensity=5.2*ms}for(let B of e.L){B.rest-=A;let he=B.left?0:1,He=n.held[he],rt=!1;if(G){let ut=z.find(ot=>ot.userData.side===(B.left?"left":"right"));if(B.on=!!ut?.visible,B.on){ut.updateMatrixWorld(),B.pos.setFromMatrixPosition(ut.matrixWorld),B.quat.setFromRotationMatrix(ut.matrixWorld).multiply(B.left?Lh.left:Lh.right);let ot=ut.userData.src?.gamepad?.buttons,en=ot?.[1]?.value||0,Xt=ot?.[0]?.value||0,on=I[z.indexOf(ut)];on.updateMatrixWorld(),B.dir=(B.dir||Z()).set(0,0,-1).applyQuaternion(q.setFromRotationMatrix(on.matrixWorld));let xt=Xt>.5&&!He&&!B.craft&&en<.5&&(B.climb||B.grab||(!B.trWas||!c.ground)&&te.solid(B.pos,.15));B.trWas=Xt>.5,rt=en>.5||!!xt,B.fire=Xt>.5&&!xt,B.want=He?.55:Math.max(.35,en,Xt),!He&&B.vel.length()>1.4&&(B.want=1)}}else{B.on=ae.on;let ut=ae.punch[he];ut>0&&(ae.punch[he]=ut-A*3.4);let ot=ut>0?Math.sin(ke(1-ut)**.62*Math.PI):0;if(et.set(B.side*.3,-.36+Math.sin(Yn*1.6+he)*.008,-.5),fe.set(B.side*.04,-.04,-1),ut>.55){let en=1.5;for(let Xt of[...i.L.map(on=>on.p),...o.on&&o.st!=="die"?[o.head,o.snout]:[],...f.visible?[f.position]:[]]){Te.copy(Xt).sub(c.head);let on=Te.length();on<en&&Te.normalize().dot(ge)>.72&&(en=on,ae.goal=Te.clone().multiplyScalar(Math.min(on+.12,1.35)).applyQuaternion(Fe.clone().invert()),ae.gT=.35)}}(ae.gT-=A)>0&&ae.goal&&fe.copy(ae.goal),Te.copy(et).lerp(fe,ot),B.pos.copy(Te).applyQuaternion(Fe).add(c.head),Ce.set(.12+ot*.1,B.side*.2+B.side*ot*.1,B.side*-1+B.side*ot*.6),B.quat.copy(Fe).multiply(q.setFromEuler(Ce)),B.want=He?.5:1,rt=!!He,B.dir=(B.dir||Z()).copy(ge),B.fire=!!$.KeyF&&B.on&&(Yn*3.4|0)%2===he}if(e.update(B,A,c.head,Fe),B.shotT=(B.shotT||0)-A,l.aim(he,G?B.pos:c.head,B.dir||ge,c.head,c.on&&B.on&&!B.climb&&(G||he===1)),B.fire&&(Dt(B,G?B.dir:j.copy(c.head).addScaledVector(ge,5).sub(B.knuckle).normalize().clone()),He&&!n.held[he])){B.grab=!0;continue}B.vel.x-=je.x/A,B.vel.z-=je.z/A;let Ie=B.vel.length();if(B.man){G||(rt=!0),rt||(a.drop(B.man,B.vel.clone().multiplyScalar(1.9)),B.man=null),B.grab=rt;continue}if(B.rex){if(rt&&o.held[he]===B){B.grab=!0;continue}o.free(B),B.rex=!1,B.grab=rt}if(B.craft){let ut=B.craft;ut.p.copy(Z(0,-.09,-.1).applyQuaternion(B.quat).add(B.pos)),ut.g.position.copy(ut.p),ut.g.quaternion.copy(B.quat).multiply(ut.hq),ut.g.userData.spin.rotateZ(A*9),ut.v.copy(B.vel),G||(rt=!0),te.solid(ut.p,.12)&&Ie>1.1?(B.craft=null,xn.remove(ut.g),We.crashed(ut),W(B,1,200)):rt||Re(B,B.vel.clone().multiplyScalar(1.9)),B.grab=rt;continue}if(B.climb)if(!rt||!te.solid(B.climb,.17))B.climb=null,h===B&&(h=e.L.find(ut=>ut.climb)||null,h?h.climb=h.pos.clone():(c.vy=ke(B.push.y*1.15,-1,3.4),or.set(ke(B.push.x,-1.6,1.6),0,ke(B.push.z,-1.6,1.6))));else{if(c.alt<.3&&Te.copy(B.pos).sub(B.climb).setY(0).length()>.17&&Te.dot(j.copy(c.head).sub(B.climb).setY(0))>0){let ut=B.climb.clone();if(B.climb=null,h=e.L.find(ot=>ot.climb)||null,h&&(h.climb=h.pos.clone()),Ge(B,ut)){B.grab=!0;continue}}if(B.climb&&h===B){j.copy(B.climb).sub(B.pos).clampLength(0,.25),c.alt=Math.max(0,c.alt+j.y),Ft.position.y=Kc+c.alt;let ut=c.head.x,ot=c.head.z;if(c.alt>.3){let en=B.climb.x-ut,Xt=B.climb.z-ot,on=Math.hypot(en,Xt)||1,xt=B.climb.x+en/on*.2,tn=B.climb.z+Xt/on*.2,Sn=te.top(xt,tn,c.alt+1.15);if(Sn>c.alt+.1&&Sn-c.alt<.85&&B.climb.y>Sn-.32&&B.pos.y<c.head.y-.12){u={t:0,x:xt-ut,z:tn-ot,y0:c.alt,y1:Sn};for(let kt of e.L)kt.climb=null;h=null,B.grab=!0,_e.woosh(B.pos),W(B,.8,90);continue}}c.alt>.3&&Ps(ut+j.x,ot+j.z)&&(Ft.position.x+=j.x,Ft.position.z+=j.z),B.push.lerp(Te.copy(j).divideScalar(A),.3),Li(),Ve.copy(c.head)}B.grab=rt;continue}if(He){He.p.copy(Z(0,-.07,-.06).applyQuaternion(B.quat).add(B.pos)),He.q.copy(B.quat).multiply(He.hq),He.p.sub(Z(0,.045,0).applyQuaternion(He.q)),rt||re(B,B.vel.clone().multiplyScalar(1.9)),B.grab=rt;continue}if(rt&&!u&&!B.grab&&G&&o.grab(B)){B.rex=B.grab=!0,W(B,.8,80);continue}if(rt&&!u&&(!B.grab||!c.ground)&&G){let ut=!B.grab&&i.grab(B.pos,.34);if(ut){we(B,ut),B.grab=!0;continue}let ot=te.solid(B.pos,.13),en=B.grab||h&&ot?null:n.find(B.pos,ot?.26:.3)||B.pos.y<(ot?.5:.75)&&n.find(j.copy(B.pos).setY(.06),.36);if(ot&&!en){B.climb=B.pos.clone(),B.push=Z(),h=B,B.grab=!0,c.ground=!1,_e.crunch(B.pos,.35),W(B,.5,50),t.dust(B.pos.clone(),.35);continue}if(en){se(B,en),B.grab=!0;continue}if(!B.grab&&!ot){let Xt=a.pick(B);if(Xt){B.man=Xt,B.grab=!0,W(B,.4,40);continue}}}if(B.grab=rt,!B.on||Ie<.9)continue;if(B.rest<=0&&Ie>1&&r.strike(B.knuckle,1)&&(B.rest=.3,W(B,1,160)),B.rest<=0&&Ie>1.1&&o.hit(B.knuckle,ke(Ie*.4,.6,1.5)*(c.rage>0?1.8:1)*(me.fist?1.35:1),B.vel,.08)){B.rest=.34,W(B,1,140);continue}B.rest<=0&&B.vel.y<-1.7&&B.knuckle.y<c.alt+.17&&c.on&&(B.rest=.35,ce(Z(B.knuckle.x,c.alt,B.knuckle.z),c.rage>0?1.7:.95,.8));let zt=n.find(B.knuckle,.19);zt&&B.rest<.05&&(n.fling(zt,B.vel.clone().multiplyScalar(1.15).add(Z(0,.9,0))),zt.hurt=Math.max(zt.hurt,.45),zt.dud=!1,_e.crunch(zt.p),t.burst(B.knuckle,B.vel,["#26282a","#9aa0a2"],16,.7),W(B,.9,80),xe(zt,60),B.rest=.12),Ie>1.6&&B.knuckle.y<.42&&a.squash(B.knuckle,.15,B.vel)&&W(B,.5,40),a.strike(B.knuckle,.16,B.vel);let yt=n.find(B.knuckle,.3,n.woods);if(yt&&yt.st==="still"&&(yt.st="loose",yt.q.setFromAxisAngle(Z(0,1,0),yt.a),yt.v.copy(B.vel).multiplyScalar(.7).add(Z(0,.6,0)),yt.w.set(B.vel.z,0,-B.vel.x).normalize().multiplyScalar(5),ie(5)),B.rest<=0&&Ie>(h?2.8:1.05))for(let ut of[.5,1]){j.copy(B.last).lerp(B.knuckle,ut);let ot=te.solid(j,.06);if(ot){let en=c.head.x<ot.x||c.head.x>ot.x+ot.nx*.41333,Xt=c.head.z<ot.z||c.head.z>ot.z+ot.nz*.41333;if((!en&&!Xt?Ie:Math.max(en?Math.abs(B.vel.x):0,Xt?Math.abs(B.vel.z):0))<(h?2.4:.95))break;te.hit(j.addScaledVector(B.vel,.05/Ie),ke(.12+Ie*.05,.17,.36)*(c.rage>0?1.7:1)*(me.fist?1.4:1),B.vel.clone().clampLength(0,4).multiplyScalar(.7))&&(B.rest=.1,_e.wall(B.knuckle,ke(Ie*.3,.5,1.1)),t.burst(B.knuckle,B.vel.clone().multiplyScalar(-.2),["#9a8d7c","#6d4a3c","#b9c4c8"],12,.6),W(B,1,110));break}}}for(let B of[...n.cars,...i.flying])if(B.mark&&!B.gone&&(B.st==="loose"||B.kind)){let he=j.copy(B.mark.p).sub(B.p).length(),He=B.v.length();B.mark.gone()||He<2?B.mark=null:B.v.lerp(j.multiplyScalar(He/(he||1)).add(Z(0,.5,0)),1-Math.exp(-A*(3+9*ke(1.5-he))))}for(let B=i.flying.length-1;B>=0;B--){let he=i.flying[B];for(let He=i.L.length-1;He>=0;He--)if(i.L[He].p.distanceTo(he.p)<.42){i.smash(He,i.L[He].p.clone(),he.v.clone(),We,null),ie(200),H(.7),_("\u05D1\u05D5\u05DC!"),it("bull"),xn.remove(he.g),i.flying.splice(B,1),We.crashed(he);break}}for(let B of n.cars)if(B.st==="loose"&&!B.gone&&B.v.lengthSq()>1){for(let he=i.L.length-1;he>=0;he--)if(i.L[he].p.distanceTo(B.p)<.36){B.gone=!0,xe(B,50),ne(B.p.clone(),1),i.smash(he,i.L[he].p.clone(),B.v.clone(),We,null),ie(200),H(.7),_("\u05D1\u05D5\u05DC!"),it("bull");break}}for(let B of n.cars)B.st==="loose"&&B.thrown&&!B.gone&&(r.strike(B.p,1)||o.hit(B.p,B.t===9?3:2.5,B.v,.12))&&(B.gone=!0,xe(B,50),ne(B.p.clone(),.9));{j.set(-Math.sin(Ae)*.14,-.36,-Math.cos(Ae)*.14).add(c.head);let B=e.L.filter(he=>he.on&&he.pos.distanceTo(j)<.27&&he.vel.length()>.45);Pi=Math.max(0,Pi-A),B.length&&Pi<=0&&G&&!e.L.some(he=>he.craft||he.climb||n.held[he.left?0:1])&&(Pi=.16,lr++,c.bt=1.1,_e.chest(),W(B[0],.7,50),lr>=4&&c.fury>=1&&(lr=0,Ye())),(c.bt=(c.bt||0)-A)<0&&(lr=0)}for(let B=De.length-1;B>=0;B--)if((De[B][1]-=A)<0){let he=De[B][0];De.splice(B,1),he.gone||(n.held[0]===he&&(n.held[0]=null),n.held[1]===he&&(n.held[1]=null),ue(he))}if(c.lock>0&&(c.lock-=A),f.visible&&(j.set(Math.sin(Ae)*-.82,c.head.y-.18,Math.cos(Ae)*-.82).add(ze.set(c.head.x,0,c.head.z)),(!c.set||f.position.distanceTo(j)>.55)&&(c.set=j.clone()),f.position.lerp(c.set,1-Math.exp(-A*6)),f.lookAt(c.head.x,f.position.y+.05,c.head.z),!(c.lock>0))){for(let B of e.L)if(B.on&&B.vel.length()>.8&&f.worldToLocal(Te.copy(B.knuckle))&&Math.abs(Te.x)<.42&&Math.abs(Te.y)<.3&&Math.abs(Te.z)<.13){_e.smash(B.knuckle,.5),t.burst(B.knuckle,B.vel,["#f0e2c6","#3a2c25","#7a4a34"],30,.8),W(B,1,120),Y();break}}c.on&&(c.t+=A,c.chainT-=A,c.rage=Math.max(0,c.rage-A),!c.goal&&(c.pause=(c.pause||0)-A)<0&&Oe(),c.score>800&&(c.tankT-=A)<0&&(c.tankT=Wt(7,12),r.tanks.length<Math.min(4,1+Math.floor(c.level/2))&&r.tank(c.head)),!o.on&&!r.ship&&c.score>c.rexAt&&o.come(c.head,26+c.rexes*10)&&(_("\u05D3\u05D9\u05E0\u05D5\u05D6\u05D0\u05D5\u05E8 \u05E2\u05E0\u05E7 \u05D1\u05E2\u05D9\u05E8!"),_e.drum(),c.goal={key:"rex",text:"\u05DC\u05E0\u05E6\u05D7 \u05D0\u05EA \u05D4\u05D3\u05D9\u05E0\u05D5\u05D6\u05D0\u05D5\u05E8",need:1,have:0}),!r.ship&&!o.on&&c.score>c.boss&&(r.raise(c.head),_("\u05E1\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8 \u05DE\u05EA\u05E7\u05E8\u05D1\u05EA!"),_e.drum()),c.level=Math.floor(c.score/2500),c.wait-=A,c.wait<=0&&c.score>300&&(i.L.length<(o.on?1:Math.min(4,1+Math.floor(c.level*.7)))&&(i.add(Math.random()<.55?"heli":"plane",c.level,c.head,Ae),c.told||(c.told=!0,_("\u05D4\u05D4\u05D3\u05E7 \u05D9\u05D5\u05E8\u05D4!"))),c.wait=Wt(4,8)/(1+Math.min(c.level,9)*.12))),P-=A,O-=A,cr=_n(cr,P>0?.28:1,1-Math.exp(-A*(P>0?18:5)));let st=A*cr;c.heat=Math.max(0,(c.heat||0)-A*.06),_e.music(ke(Math.max(c.heat,i.L.length*.22+r.tanks.length*.12,c.rage>0?1:0,r.ship||o.on?.9:0)),c.on),te.update(st),n.update(st,c.head,ht),r.update(st,c.head,c.on),a.update(st,c.head,c.on),o.update(st,c.head,c.on),l.update(st),i.fwd.set(-Math.sin(Ae),0,-Math.cos(Ae)),i.update(st,Yn,c.head,e.L,We),c.on&&c.hp<=0?(c.hp=0,M(),gt()):c.on&&(c.due=(c.due||0)-A)<0&&(c.due=.15,M()),t.update(st,c.head),(V-=A)<0&&(V=.3,R()),g.visible=c.on,j.set(-Math.sin(Ae)*.8,0,-Math.cos(Ae)*.8).add(c.head),j.y=c.head.y-.47,g.position.lerp(j,g.position.distanceTo(j)>1?1:1-Math.exp(-A*9)),g.lookAt(c.head);{let B=c.on&&U&&!!c.goal;E.visible=F.visible=B,B&&(F.position.lerp(j.copy(L).setY(L.y+.12+Math.sin(Yn*4)*.06),F.position.distanceTo(j)>2?1:.2),F.rotation.y=Yn*2,F.scale.setScalar(ke(de(F.position)*.28,.6,2.6)),E.position.copy(g.position),E.position.y+=.115,E.rotation.y=Math.atan2(-(L.x-c.head.x),-(L.z-c.head.z)));for(let he of m)he.visible=(he.t-=A)>0,he.visible&&(he.position.y+=A*.3,he.lookAt(c.head),he.scale.setScalar(ke(de(he.position)*.55,.45,3)),he.material.opacity=ke(he.t*3))}d-=A,v.visible=d>0,v.visible&&(j.copy(ge).setY(0).normalize().multiplyScalar(1.9).add(c.head),j.y+=.5,v.position.lerp(j,d>1.7?1:.12),v.lookAt(c.head),v.material.opacity=ke(d*2)),x=Math.max(0,x-A*1.8),T.visible=x>0||S>.02,T.material.uniforms.a.value=x*.8,T.material.uniforms.w.value=S,T.position.copy(c.head),(c.sh=(c.sh||0)-A)<0&&s.dirty&&(c.sh=.12,s.shade()),Nt.render(xn,ps)}w(),M(),Nt.setAnimationLoop(D),si("say").textContent="\u05D0\u05EA\u05D4 \u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05E2\u05E0\u05E7\u05D9\u05EA \u05D1\u05E2\u05D9\u05E8 \u05E6\u05E4\u05D5\u05E4\u05D4. \u05D4\u05D5\u05E8\u05E1\u05D9\u05DD \u05D1\u05EA\u05D9\u05DD, \u05DE\u05D5\u05E2\u05DB\u05D9\u05DD \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD, \u05D9\u05D5\u05E8\u05D9\u05DD \u05E1\u05DC\u05E2\u05D9\u05DD \u05D1\u05D5\u05E2\u05E8\u05D9\u05DD \u05E2\u05DC \u05DE\u05E1\u05D5\u05E7\u05D9\u05DD \u05D5\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD, \u05D5\u05E0\u05DC\u05D7\u05DE\u05D9\u05DD \u05D1\u05D3\u05D9\u05E0\u05D5\u05D6\u05D0\u05D5\u05E8 \u05E2\u05E0\u05E7. \u05DB\u05DC \u05DE\u05E9\u05D9\u05DE\u05D4 \u05E0\u05D5\u05EA\u05E0\u05EA \u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9.",si("how").textContent="\u05D1\u05DE\u05D7\u05E9\u05D1: W A S D \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD, \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DE\u05E1\u05EA\u05DB\u05DC, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05E9\u05DE\u05D0\u05DC\u05D9\u05EA \u05D5\u05D9\u05DE\u05E0\u05D9\u05EA \u05D4\u05DF \u05D4\u05D0\u05D2\u05E8\u05D5\u05E4\u05D9\u05DD, F \u05D9\u05D5\u05E8\u05D4, E \u05EA\u05D5\u05E4\u05E1 \u05DE\u05DB\u05D5\u05E0\u05D9\u05EA, \u05DE\u05D8\u05D5\u05E1 \u05D0\u05D5 \u05D7\u05EA\u05D9\u05DB\u05EA \u05E7\u05D9\u05E8 \u05D5\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D6\u05D5\u05E8\u05E7\u05EA, \u05E8\u05D5\u05D5\u05D7 \u05E7\u05D5\u05E4\u05E5 \u05D5\u05DE\u05D8\u05E4\u05E1, Q \u05D6\u05E2\u05DD.",si("pc").disabled=!1,si("pc").onclick=()=>{_e.start(),ae.on=!0,si("page").hidden=!0,si("page").style.display="none",Nt.domElement.requestPointerLock?.()?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(si("vr").hidden=!1,si("vr").disabled=!1,si("vr").onclick=async()=>{_e.start();let y;try{y=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(A){return aa(A)}si("page").style.display="none",ae.on=!1,y.addEventListener("end",()=>{si("page").style.display=""});try{Nt.xr.setFramebufferScaleFactor([1.2,1.08,1][Mn]),await Nt.xr.setSession(y),Nt.xr.setFoveation([.5,.8,1][Mn])}catch(A){aa(A),y.end().catch(()=>{});return}try{y.supportedFrameRates?.includes(72)&&y.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}}),window.kong={B:l,shoot:Dt,R:o,N:a,P:me,rip:Ge,did:it,tick:D,G:c,H:e,F:i,S:n,T:te,fx:t,r:Nt,cam:ps,rig:Ft,scene:xn,pc:ae,keys:$,W:s,A:r,start:Y,ev:We,sign:f,take:se,toss:re,seize:we,fly:Re,roar:Ye,jump:$e,shock:ce,burn:Q,nextTask:Oe,info:()=>({climber:h,peak:xi})}})().catch(s=>{si("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(s)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
