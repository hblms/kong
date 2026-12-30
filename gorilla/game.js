(()=>{var of=0,Ou=1,lf=2;var Qa=1,cf=2,Gr=3,Vn=0,un=1,Bt=2,Ks=0,Wr=1,Bu=2,zu=3,ku=4,Ol=5;var Js=100,uf=101,hf=102,df=103,ff=104,pf=200,Bl=201,mf=202,gf=203,Hu=204,eo=205,xf=206,_f=207,yf=208,vf=209,Mf=210,Sf=211,bf=212,Tf=213,Ef=214,rl=0,al=1,ol=2,Sr=3,ll=4,cl=5,ul=6,hl=7,Vu=0,wf=1,Af=2,hi=0,Gu=1,Wu=2,Xu=3,qu=4,Yu=5,Zu=6,Ku=7,bu="attached",Rf="detached",Ju=300,ls=301,bs=302,$s=303,to=304,ci=1e3,ai=1001,br=1002,Ut=1003,Xr=1004;var no=1005;var Gt=1006,zl=1007;var di=1008;var Gn=1009,$u=1010,ju=1011,qr=1012,kl=1013,Qn=1014,Nn=1015,ei=1016,Hl=1017,Vl=1018,js=1020,Qu=35902,eh=35899,th=1021,nh=1022,Wn=1023,Ui=1026,zi=1027,Gl=1028,Wl=1029,Ts=1030,Xl=1031;var ql=1033,io=33776,so=33777,ro=33778,ao=33779,Yl=35840,Zl=35841,Kl=35842,Jl=35843,$l=36196,jl=37492,Ql=37496,ec=37488,tc=37489,oo=37490,nc=37491,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,lc=37813,cc=37814,uc=37815,hc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,xc=36492,_c=36494,yc=36495,vc=36283,Mc=36284,lo=36285,Sc=36286,bc=2200,Cf=2201,If=2202,zs=2300,ks=2301,il=2302,Tu=2303,Fs=2400,Os=2401,_a=2402,Tc=2500,ih=2501,sh=0,co=1,Yr=2,Pf=3200;var Ec=0,Lf=1,cs="",Ht="srgb",In="srgb-linear",ya="linear",Dt="srgb";var sl=7680;var Nf=519,Df=512,Uf=513,Ff=514,uo=515,Of=516,Bf=517,rh=518,ah=519,oh=35044,ki=35048;var lh="300 es",oi=2e3,Tr=2001;function dm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var fm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fm.Float16Array=Float16Array);function zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kf(){let i=Er("canvas");return i.style.display="block",i}var dd={},wr=null;function va(...i){let e="THREE."+i.shift();wr?wr("log",e,...i):console.log(e,...i)}function Hf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=Hf(i);let e="THREE."+i.shift();if(wr)wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=Hf(i);let e="THREE."+i.shift();if(wr)wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function li(...i){let e=i.join(" ");e in dd||(dd[e]=!0,Qe(...i))}function Vf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gf={[rl]:rl,[ol]:ul,[ll]:ll,[Sr]:cl,[al]:al,[ul]:ol,[hl]:hl,[cl]:Sr},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=1234567,pa=Math.PI/180,Hs=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function ch(i,e){return(i%e+e)%e}function pm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function mm(i,e,t){return i!==e?(t-i)/(e-i):0}function ma(i,e,t){return(1-t)*i+t*e}function gm(i,e,t,n){return ma(i,e,1-Math.exp(-t*n))}function xm(i,e=1){return e-Math.abs(ch(i,e*2)-e)}function _m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mm(i,e){return i+Math.random()*(e-i)}function Sm(i){return i*(.5-Math.random())}function bm(i){i!==void 0&&(fd=i);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tm(i){return i*pa}function Em(i){return i*Hs}function wm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Am(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ho(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),u=r((e+n)/2),l=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),m=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*l,c*d,c*h,o*u);break;case"YZY":i.set(c*h,o*l,c*d,o*u);break;case"ZXZ":i.set(c*d,c*h,o*l,o*u);break;case"XZX":i.set(o*l,c*_,c*m,o*u);break;case"YXY":i.set(c*m,o*l,c*_,o*u);break;case"ZYZ":i.set(c*_,c*m,o*l,o*u);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ac={DEG2RAD:pa,RAD2DEG:Hs,generateUUID:Ai,clamp:xt,euclideanModulo:ch,mapLinear:pm,inverseLerp:mm,lerp:ma,damp:gm,pingpong:xm,smoothstep:_m,smootherstep:ym,randInt:vm,randFloat:Mm,randFloatSpread:Sm,seededRandom:bm,degToRad:Tm,radToDeg:Em,isPowerOfTwo:wm,ceilPowerOfTwo:Am,floorPowerOfTwo:ho,setQuaternionFromProperEuler:Rm,normalize:hh,denormalize:uh},Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],u=n[s+1],l=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],_=r[a+2],T=r[a+3];if(d!==T||c!==h||u!==m||l!==_){let x=c*h+u*m+l*_+d*T;x<0&&(h=-h,m=-m,_=-_,T=-T,x=-x);let f=1-o;if(x<.9995){let v=Math.acos(x),y=Math.sin(v);f=Math.sin(f*v)/y,o=Math.sin(o*v)/y,c=c*f+h*o,u=u*f+m*o,l=l*f+_*o,d=d*f+T*o}else{c=c*f+h*o,u=u*f+m*o,l=l*f+_*o,d=d*f+T*o;let v=1/Math.sqrt(c*c+u*u+l*l+d*d);c*=v,u*=v,l*=v,d*=v}}e[t]=c,e[t+1]=u,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],u=n[s+2],l=n[s+3],d=r[a],h=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+l*d+c*m-u*h,e[t+1]=c*_+l*h+u*d-o*m,e[t+2]=u*_+l*m+o*h-c*d,e[t+3]=l*_-o*d-c*h-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(n/2),l=o(s/2),d=o(r/2),h=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=h*l*d+u*m*_,this._y=u*m*d-h*l*_,this._z=u*l*_+h*m*d,this._w=u*l*d-h*m*_;break;case"YXZ":this._x=h*l*d+u*m*_,this._y=u*m*d-h*l*_,this._z=u*l*_-h*m*d,this._w=u*l*d+h*m*_;break;case"ZXY":this._x=h*l*d-u*m*_,this._y=u*m*d+h*l*_,this._z=u*l*_+h*m*d,this._w=u*l*d-h*m*_;break;case"ZYX":this._x=h*l*d-u*m*_,this._y=u*m*d+h*l*_,this._z=u*l*_-h*m*d,this._w=u*l*d+h*m*_;break;case"YZX":this._x=h*l*d+u*m*_,this._y=u*m*d+h*l*_,this._z=u*l*_-h*m*d,this._w=u*l*d-h*m*_;break;case"XZY":this._x=h*l*d-u*m*_,this._y=u*m*d-h*l*_,this._z=u*l*_+h*m*d,this._w=u*l*d+h*m*_;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],u=t[2],l=t[6],d=t[10],h=n+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(l-c)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(l-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+l)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(c+l)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,u=t._z,l=t._w;return this._x=n*l+a*o+s*u-r*c,this._y=s*l+a*c+r*o-n*u,this._z=r*l+a*u+n*c-s*o,this._w=a*l-n*o-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let u=Math.acos(o),l=Math.sin(u);c=Math.sin(c*u)/l,t=Math.sin(t*u)/l,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,u=2*(a*s-o*n),l=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*u+a*d-o*l,this.y=n+c*l+o*u-r*d,this.z=s+c*d+r*l-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new Z,pd=new ft,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,u)}set(e,t,n,s,r,a,o,c,u){let l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],l=n[4],d=n[7],h=n[2],m=n[5],_=n[8],T=s[0],x=s[3],f=s[6],v=s[1],y=s[4],S=s[7],E=s[2],M=s[5],g=s[8];return r[0]=a*T+o*v+c*E,r[3]=a*x+o*y+c*M,r[6]=a*f+o*S+c*g,r[1]=u*T+l*v+d*E,r[4]=u*x+l*y+d*M,r[7]=u*f+l*S+d*g,r[2]=h*T+m*v+_*E,r[5]=h*x+m*y+_*M,r[8]=h*f+m*S+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8];return t*a*l-t*o*u-n*r*l+n*o*c+s*r*u-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8],d=l*a-o*u,h=o*c-l*r,m=u*r-a*c,_=t*d+n*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=d*T,e[1]=(s*u-l*n)*T,e[2]=(o*n-s*a)*T,e[3]=h*T,e[4]=(l*t-s*c)*T,e[5]=(s*r-o*t)*T,e[6]=m*T,e[7]=(n*c-u*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*o)+a+e,-s*u,s*c,-s*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new lt,md=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){let i={enabled:!0,workingColorSpace:In,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[In]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var _t=Cm();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=Er("canvas")),ar.width=e.width,ar.height=e.height;let s=ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Im=0,Ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jc(s[a].image)):r.push(Jc(s[a]))}else r=Jc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var Pm=0,$c=new Z,en=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=Gt,a=di,o=Wn,c=Gn,u=i.DEFAULT_ANISOTROPY,l=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ai(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Ju;en.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,u=c[0],l=c[4],d=c[8],h=c[1],m=c[5],_=c[9],T=c[2],x=c[6],f=c[10];if(Math.abs(l-h)<.01&&Math.abs(d-T)<.01&&Math.abs(_-x)<.01){if(Math.abs(l+h)<.1&&Math.abs(d+T)<.1&&Math.abs(_+x)<.1&&Math.abs(u+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(u+1)/2,S=(m+1)/2,E=(f+1)/2,M=(l+h)/4,g=(d+T)/4,p=(_+x)/4;return y>S&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=g/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=p/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=p/r),this.set(n,s,r,t),this}let v=Math.sqrt((x-_)*(x-_)+(d-T)*(d-T)+(h-l)*(h-l));return Math.abs(v)<.001&&(v=1),this.x=(x-_)/v,this.y=(d-T)/v,this.z=(h-l)/v,this.w=Math.acos((u+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vs=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var et=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,u,l,d,h,m,_,T,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,u,l,d,h,m,_,T,x)}set(e,t,n,s,r,a,o,c,u,l,d,h,m,_,T,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=u,f[6]=l,f[10]=d,f[14]=h,f[3]=m,f[7]=_,f[11]=T,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),u=Math.sin(s),l=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*l,m=a*d,_=o*l,T=o*d;t[0]=c*l,t[4]=-c*d,t[8]=u,t[1]=m+_*u,t[5]=h-T*u,t[9]=-o*c,t[2]=T-h*u,t[6]=_+m*u,t[10]=a*c}else if(e.order==="YXZ"){let h=c*l,m=c*d,_=u*l,T=u*d;t[0]=h+T*o,t[4]=_*o-m,t[8]=a*u,t[1]=a*d,t[5]=a*l,t[9]=-o,t[2]=m*o-_,t[6]=T+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*l,m=c*d,_=u*l,T=u*d;t[0]=h-T*o,t[4]=-a*d,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*l,t[9]=T-h*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*l,m=a*d,_=o*l,T=o*d;t[0]=c*l,t[4]=_*u-m,t[8]=h*u+T,t[1]=c*d,t[5]=T*u+h,t[9]=m*u-_,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,m=a*u,_=o*c,T=o*u;t[0]=c*l,t[4]=T-h*d,t[8]=_*d+m,t[1]=d,t[5]=a*l,t[9]=-o*l,t[2]=-u*l,t[6]=m*d+_,t[10]=h-T*d}else if(e.order==="XZY"){let h=a*c,m=a*u,_=o*c,T=o*u;t[0]=c*l,t[4]=-d,t[8]=u*l,t[1]=h*d+T,t[5]=a*l,t[9]=m*d-_,t[2]=_*d-m,t[6]=o*l,t[10]=T*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lm,e,Nm)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),xs.crossVectors(n,Zn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),xs.crossVectors(n,Zn)),xs.normalize(),Eo.crossVectors(Zn,xs),s[0]=xs.x,s[4]=Eo.x,s[8]=Zn.x,s[1]=xs.y,s[5]=Eo.y,s[9]=Zn.y,s[2]=xs.z,s[6]=Eo.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],l=n[1],d=n[5],h=n[9],m=n[13],_=n[2],T=n[6],x=n[10],f=n[14],v=n[3],y=n[7],S=n[11],E=n[15],M=s[0],g=s[4],p=s[8],A=s[12],w=s[1],b=s[5],O=s[9],P=s[13],N=s[2],I=s[6],F=s[10],V=s[14],G=s[3],B=s[7],X=s[11],z=s[15];return r[0]=a*M+o*w+c*N+u*G,r[4]=a*g+o*b+c*I+u*B,r[8]=a*p+o*O+c*F+u*X,r[12]=a*A+o*P+c*V+u*z,r[1]=l*M+d*w+h*N+m*G,r[5]=l*g+d*b+h*I+m*B,r[9]=l*p+d*O+h*F+m*X,r[13]=l*A+d*P+h*V+m*z,r[2]=_*M+T*w+x*N+f*G,r[6]=_*g+T*b+x*I+f*B,r[10]=_*p+T*O+x*F+f*X,r[14]=_*A+T*P+x*V+f*z,r[3]=v*M+y*w+S*N+E*G,r[7]=v*g+y*b+S*I+E*B,r[11]=v*p+y*O+S*F+E*X,r[15]=v*A+y*P+S*V+E*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],u=e[13],l=e[2],d=e[6],h=e[10],m=e[14],_=e[3],T=e[7],x=e[11],f=e[15],v=c*m-u*h,y=o*m-u*d,S=o*h-c*d,E=a*m-u*l,M=a*h-c*l,g=a*d-o*l;return t*(T*v-x*y+f*S)-n*(_*v-x*E+f*M)+s*(_*y-T*E+f*g)-r*(_*S-T*M+x*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],u=e[6],l=e[10];return t*(a*l-o*u)-n*(r*l-o*c)+s*(r*u-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8],d=e[9],h=e[10],m=e[11],_=e[12],T=e[13],x=e[14],f=e[15],v=t*o-n*a,y=t*c-s*a,S=t*u-r*a,E=n*c-s*o,M=n*u-r*o,g=s*u-r*c,p=l*T-d*_,A=l*x-h*_,w=l*f-m*_,b=d*x-h*T,O=d*f-m*T,P=h*f-m*x,N=v*P-y*O+S*b+E*w-M*A+g*p;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/N;return e[0]=(o*P-c*O+u*b)*I,e[1]=(s*O-n*P-r*b)*I,e[2]=(T*g-x*M+f*E)*I,e[3]=(h*M-d*g-m*E)*I,e[4]=(c*w-a*P-u*A)*I,e[5]=(t*P-s*w+r*A)*I,e[6]=(x*S-_*g-f*y)*I,e[7]=(l*g-h*S+m*y)*I,e[8]=(a*O-o*w+u*p)*I,e[9]=(n*w-t*O-r*p)*I,e[10]=(_*M-T*S+f*v)*I,e[11]=(d*S-l*M-m*v)*I,e[12]=(o*A-a*b-c*p)*I,e[13]=(t*b-n*A+s*p)*I,e[14]=(T*y-_*E-x*v)*I,e[15]=(l*E-d*y+h*v)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,u=r*a,l=r*o;return this.set(u*a+n,u*o-s*c,u*c+s*o,0,u*o+s*c,l*o+n,l*c-s*a,0,u*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,u=r+r,l=a+a,d=o+o,h=r*u,m=r*l,_=r*d,T=a*l,x=a*d,f=o*d,v=c*u,y=c*l,S=c*d,E=n.x,M=n.y,g=n.z;return s[0]=(1-(T+f))*E,s[1]=(m+S)*E,s[2]=(_-y)*E,s[3]=0,s[4]=(m-S)*M,s[5]=(1-(h+f))*M,s[6]=(x+v)*M,s[7]=0,s[8]=(_+y)*g,s[9]=(x-v)*g,s[10]=(1-(h+T))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),c=or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let u=1/a,l=1/o,d=1/c;return xi.elements[0]*=u,xi.elements[1]*=u,xi.elements[2]*=u,xi.elements[4]*=l,xi.elements[5]*=l,xi.elements[6]*=l,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=oi,c=!1){let u=this.elements,l=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),_,T;if(c)_=r/(a-r),T=a*r/(a-r);else if(o===oi)_=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===Tr)_=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=oi,c=!1){let u=this.elements,l=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),_,T;if(c)_=1/(a-r),T=a/(a-r);else if(o===oi)_=-2/(a-r),T=-(a+r)/(a-r);else if(o===Tr)_=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new Z,xi=new et,Lm=new Z(0,0,0),Nm=new Z(1,1,1),xs=new Z,Eo=new Z,Zn=new Z,xd=new et,_d=new ft,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],l=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,m),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dm=0,yd=new Z,lr=new ft,Zi=new et,wo=new Z,sa=new Z,Um=new Z,Fm=new ft,vd=new Z(1,0,0),Md=new Z(0,1,0),Sd=new Z(0,0,1),bd={type:"added"},Om={type:"removed"},cr={type:"childadded",child:null},jc={type:"childremoved",child:null},Qc=!0,eu=!0,Ft=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new On,n=new ft,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new lt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=Qc,this.matrixWorldAutoUpdate=eu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(vd,e)}rotateY(e){return this.rotateOnAxis(Md,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return yd.copy(e).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vd,e)}translateY(e){return this.translateOnAxis(Md,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wo.copy(e):wo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(sa,wo,this.up):Zi.lookAt(wo,sa,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Zi),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bd),cr.child=e,this.dispatchEvent(cr),cr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Om),jc.child=e,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bd),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){let d=c[u];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),u=a(e.textures),l=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let u in o){let l=o[u];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eu=e}};Ft.DEFAULT_UP=new Z(0,1,0);var Qt=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let T of e.hand.values()){let x=t.getJointPose(T,n),f=this._getHandJoint(u,T);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let l=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=l.position.distanceTo(d.position),m=.02,_=.005;u.inputState.pinching&&h>m+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=m-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function tu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=ch(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=tu(a,r,e+1/3),this.g=tu(a,r,e),this.b=tu(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return _t.workingToColorSpace(Sn.copy(this),e),Math.round(xt(Sn.r*255,0,255))*65536+Math.round(xt(Sn.g*255,0,255))*256+Math.round(xt(Sn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,u,l=(o+a)/2;if(o===a)c=0,u=0;else{let d=a-o;switch(u=l<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=u,e.l=l,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Ht){_t.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(Ps),_i.s===0&&(_i.h=Ps.h),Ps.s===0&&(Ps.h=_i.h);let n=ma(_i.h,Ps.h,t),s=ma(_i.s,Ps.s,t),r=ma(_i.l,Ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new je;je.NAMES=Wf;var Gs=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new Z,Ki=new Z,nu=new Z,Ji=new Z,ur=new Z,hr=new Z,Td=new Z,iu=new Z,su=new Z,ru=new Z,au=new Pt,ou=new Pt,lu=new Pt,Sa=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),Ki.subVectors(n,t),nu.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(Ki),c=yi.dot(nu),u=Ki.dot(Ki),l=Ki.dot(nu),d=a*u-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(u*c-o*l)*h,_=(a*l-o*c)*h;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ji.x),c.addScaledVector(a,Ji.y),c.addScaledVector(o,Ji.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return au.setScalar(0),ou.setScalar(0),lu.setScalar(0),au.fromBufferAttribute(e,t),ou.fromBufferAttribute(e,n),lu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(au,r.x),a.addScaledVector(ou,r.y),a.addScaledVector(lu,r.z),a}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),Ki.subVectors(e,t),yi.cross(Ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),yi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ur.subVectors(s,n),hr.subVectors(r,n),iu.subVectors(e,n);let c=ur.dot(iu),u=hr.dot(iu);if(c<=0&&u<=0)return t.copy(n);su.subVectors(e,s);let l=ur.dot(su),d=hr.dot(su);if(l>=0&&d<=l)return t.copy(s);let h=c*d-l*u;if(h<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),t.copy(n).addScaledVector(ur,a);ru.subVectors(e,r);let m=ur.dot(ru),_=hr.dot(ru);if(_>=0&&m<=_)return t.copy(r);let T=m*u-c*_;if(T<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(n).addScaledVector(hr,o);let x=l*_-m*d;if(x<=0&&d-l>=0&&m-_>=0)return Td.subVectors(r,s),o=(d-l)/(d-l+(m-_)),t.copy(s).addScaledVector(Td,o);let f=1/(x+T+h);return a=T*f,o=h*f,t.copy(n).addScaledVector(ur,a).addScaledVector(hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ra),Ro.subVectors(this.max,ra),dr.subVectors(e.a,ra),fr.subVectors(e.b,ra),pr.subVectors(e.c,ra),!cu(zm,dr,fr,pr,Ro)))return!1;_s.subVectors(fr,dr),ys.subVectors(pr,fr),Ls.subVectors(dr,pr);let t=[0,-_s.z,_s.y,0,-ys.z,ys.y,0,-Ls.z,Ls.y,_s.z,0,-_s.x,ys.z,0,-ys.x,Ls.z,0,-Ls.x,-_s.y,_s.x,0,-ys.y,ys.x,0,-Ls.y,Ls.x,0];return cu(t,dr,fr,pr,Ro)?(Co.crossVectors(_s,ys),t=[Co.x,Co.y,Co.z],cu(t,dr,fr,pr,Ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],vi=new Z,Ao=new Jn,dr=new Z,fr=new Z,pr=new Z,_s=new Z,ys=new Z,Ls=new Z,ra=new Z,Ro=new Z,Co=new Z,Ns=new Z,zm=[1,0,0,0,1,0,0,0,1];function cu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),c=e.dot(Ns),u=t.dot(Ns),l=n.dot(Ns);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>o)return!1}return!0}var rn=new Z,Io=new Ee,km=0,bt=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:km++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oh,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hh(e,this.array)}};var Cr=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ir=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hm=new Jn,aa=new Z,uu=new Z,Bn=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(uu)),this.expandByPoint(aa.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vm=0,ri=new et,hu=new Ft,mr=new Z,Kn=new Jn,oa=new Jn,Li=new Z,Po=new Z,Lo=new Z,Rt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dm(e)?Ir:Cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Po.addVectors(this.boundingBox.min,Kn.min),Lo.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Po),this.boundingBox.expandByPoint(Lo)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Po.addVectors(Kn.min,oa.min),Lo.addVectors(Kn.max,oa.max),Kn.expandByPoint(Po),Kn.expandByPoint(Lo)):(Kn.expandByPoint(oa.min),Kn.expandByPoint(oa.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Li));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)Li.fromBufferAttribute(o,u),c&&(mr.fromBufferAttribute(e,u),Li.add(mr)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],u=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new Z,c[A]=new Z;let l=new Z,d=new Z,h=new Z,m=new Ee,_=new Ee,T=new Ee,x=new Z,f=new Z;function v(A,w,b){u[A]=u[w]=u[b]=1,l.fromBufferAttribute(n,A),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,w),T.fromBufferAttribute(r,b),d.sub(l),h.sub(l),_.sub(m),T.sub(m);let O=1/(_.x*T.y-T.x*_.y);isFinite(O)&&(x.copy(d).multiplyScalar(T.y).addScaledVector(h,-_.y).multiplyScalar(O),f.copy(h).multiplyScalar(_.x).addScaledVector(d,-T.x).multiplyScalar(O),o[A].add(x),o[w].add(x),o[b].add(x),c[A].add(f),c[w].add(f),c[b].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,w=y.length;A<w;++A){let b=y[A],O=b.start,P=b.count;for(let N=O,I=Math.min(e.count,O+P);N<I;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new Z,E=new Z,M=new Z,g=new Z;function p(A){M.fromBufferAttribute(s,A),g.copy(M);let w=o[A];S.copy(w),S.sub(M.multiplyScalar(M.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),E.crossVectors(g,w);let O=E.dot(c[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,O)}for(let A=0,w=n.count;A<w;++A)u[A]&&p(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,c=new Z,u=new Z,l=new Z,d=new Z;if(e)for(let h=0,m=e.count;h<m;h+=3){let _=e.getX(h+0),T=e.getX(h+1),x=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,x),l.subVectors(a,r),d.subVectors(s,r),l.cross(d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,x),o.add(l),c.add(l),u.add(l),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),l.subVectors(a,r),d.subVectors(s,r),l.cross(d),n.setXYZ(h+0,l.x,l.y,l.z),n.setXYZ(h+1,l.x,l.y,l.z),n.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(o,c){let u=o.array,l=o.itemSize,d=o.normalized,h=new u.constructor(c.length*l),m=0,_=0;for(let T=0,x=c.length;T<x;T++){o.isInterleavedBufferAttribute?m=c[T]*o.data.stride+o.offset:m=c[T]*l;for(let f=0;f<l;f++)h[_++]=u[m++]}return new bt(h,l,d)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],u=e(c,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let c=[],u=r[o];for(let l=0,d=u.length;l<d;l++){let h=u[l],m=e(h,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let u=n[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],l=[];for(let d=0,h=u.length;d<h;d++){let m=u[d];l.push(m.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let l=s[u];this.setAttribute(u,l.clone(t))}let r=e.morphAttributes;for(let u in r){let l=[],d=r[u];for(let h=0,m=d.length;h<m;h++)l.push(d[h].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,l=a.length;u<l;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oh,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ed(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Cn=new Z,Lr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?wc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hh(e,this.data.array)}},du=new Z,Gm=new Z,Wm=new lt,Mi=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=du.subVectors(n,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wm.getNormalMatrix(e),s=this.coplanarPoint(du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xm=0,zn=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Wr,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=eo,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sl,this.stencilZFail=sl,this.stencilZPass=sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ji=new Z,fu=new Z,No=new Z,Do=new Z,Ws=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fu.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(fu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(No),o=Do.dot(this.direction),c=-Do.dot(No),u=Do.lengthSq(),l=Math.abs(1-a*a),d,h,m,_;if(l>0)if(d=a*c-o,h=a*o-c,_=r*l,d>=0)if(h>=-_)if(h<=_){let T=1/l;d*=T,h*=T,m=d*(d+a*h+2*o)+h*(a*d+h+2*c)+u}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*c)+u;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*c)+u;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+u):h<=_?(d=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+u):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+u);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fu).addScaledVector(No,h),m}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,u=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(n=(e.min.x-h.x)*u,s=(e.max.x-h.x)*u):(n=(e.max.x-h.x)*u,s=(e.min.x-h.x)*u),l>=0?(r=(e.min.y-h.y)*l,a=(e.max.y-h.y)*l):(r=(e.max.y-h.y)*l,a=(e.min.y-h.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,u=o.y,l=o.z,d=e.x-a.x,h=e.y-a.y,m=e.z-a.z,_=t.x-a.x,T=t.y-a.y,x=t.z-a.z,f=n.x-a.x,v=n.y-a.y,y=n.z-a.z,S=Math.abs(c),E=Math.abs(u),M=Math.abs(l),g,p,A,w,b,O,P,N,I,F,V,G;if(S>=E&&S>=M?(A=c,O=d,I=_,G=f,c>=0?(g=u,p=l,w=h,b=m,P=T,N=x,F=v,V=y):(g=l,p=u,w=m,b=h,P=x,N=T,F=y,V=v)):E>=M?(A=u,O=h,I=T,G=v,u>=0?(g=l,p=c,w=m,b=d,P=x,N=_,F=y,V=f):(g=c,p=l,w=d,b=m,P=_,N=x,F=f,V=y)):(A=l,O=m,I=x,G=y,l>=0?(g=c,p=u,w=d,b=h,P=_,N=T,F=f,V=v):(g=u,p=c,w=h,b=d,P=T,N=_,F=v,V=f)),A===0)return null;let B=g/A,X=p/A,z=1/A,ce=w-B*O,we=b-X*O,q=P-B*I,Ae=N-X*I,Oe=F-B*G,Be=V-X*G,ye=Oe*Ae-Be*q,ze=ce*Be-we*Oe,wt=q*we-Ae*ce;if(s){if(ye<0||ze<0||wt<0)return null}else if((ye<0||ze<0||wt<0)&&(ye>0||ze>0||wt>0))return null;let te=ye+ze+wt;if(te===0)return null;let _e=z*(ye*O+ze*I+wt*G);return(te>0?_e<0:_e>0)?null:this.at(_e/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wd=new et,Ds=new Ws,Uo=new Bn,Ad=new Z,Fo=new Z,Oo=new Z,Bo=new Z,Rd=new Z,Cd=new Z,Id=new Z,zo=new Ee,ko=new Ee,Ho=new Ee,pu=new Pt,Vo=new Pt,Pd=new Z,Go=new Z,Tt=class extends Ft{constructor(e=new Rt,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Vo.setScalar(0);for(let u=0,l=a.length;u<l;u++){let d=c[u];d!==0&&(pu.fromBufferAttribute(a[u],t),o?Vo.addScaledVector(pu,d):Vo.addScaledVector(pu.sub(n),d))}n.add(Vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(Uo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Uo,Ad)===null||Ds.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(wd.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(wd),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,T=h.length;_<T;_++){let x=h[_],f=a[x.materialIndex],v=Math.max(x.start,m.start),y=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let S=v,E=y;S<E;S+=3){let M=o.getX(S),g=o.getX(S+1),p=o.getX(S+2);s=Wo(this,f,e,n,u,l,d,M,g,p),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),T=Math.min(o.count,m.start+m.count);for(let x=_,f=T;x<f;x+=3){let v=o.getX(x),y=o.getX(x+1),S=o.getX(x+2);s=Wo(this,a,e,n,u,l,d,v,y,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,T=h.length;_<T;_++){let x=h[_],f=a[x.materialIndex],v=Math.max(x.start,m.start),y=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let S=v,E=y;S<E;S+=3){let M=S,g=S+1,p=S+2;s=Wo(this,f,e,n,u,l,d,M,g,p),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),T=Math.min(c.count,m.start+m.count);for(let x=_,f=T;x<f;x+=3){let v=x,y=x+1,S=x+2;s=Wo(this,a,e,n,u,l,d,v,y,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function qm(i,e,t,n,s,r,a,o){let c;if(e.side===un?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Vn,o),c===null)return null;Go.copy(o),Go.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Go);return u<t.near||u>t.far?null:{distance:u,point:Go.clone(),object:i}}function Wo(i,e,t,n,s,r,a,o,c,u){i.getVertexAttribute("position",o,Fo),i.getVertexAttribute("position",c,Oo),i.getVertexAttribute("position",u,Bo);let l=qm(i,e,t,n,Fo,Oo,Bo,Pd);if(l){let d=new Z;Sa.getBarycoord(Pd,Fo,Oo,Bo,d),s&&(i.getVertexAttribute("uv",o,zo),i.getVertexAttribute("uv",c,ko),i.getVertexAttribute("uv",u,Ho),l.uv=new Ee().addScaledVector(zo,d.x).addScaledVector(ko,d.y).addScaledVector(Ho,d.z)),r&&(i.getVertexAttribute("uv1",o,zo),i.getVertexAttribute("uv1",c,ko),i.getVertexAttribute("uv1",u,Ho),l.uv1=new Ee().addScaledVector(zo,d.x).addScaledVector(ko,d.y).addScaledVector(Ho,d.z)),a&&(i.getVertexAttribute("normal",o,Rd),i.getVertexAttribute("normal",c,Cd),i.getVertexAttribute("normal",u,Id),l.normal=new Z().addScaledVector(Rd,d.x).addScaledVector(Cd,d.y).addScaledVector(Id,d.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let h={a:o,b:c,c:u,normal:new Z,materialIndex:0};Sa.getNormal(Fo,Oo,Bo,h.normal),l.face=h,l.barycoord=d}return l}var la=new Pt,Ld=new Pt,Nd=new Pt,Dd=new Pt,ca=new Pt,Xo=new Z,mu=new Bn,Ud=new et,gu=new Ws,ba=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bu,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xo),this.boundingBox.expandByPoint(Xo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xo),this.boundingSphere.expandByPoint(Xo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mu.copy(this.boundingSphere),mu.applyMatrix4(s),e.ray.intersectsSphere(mu)!==!1&&(Ud.copy(s).invert(),gu.copy(e.ray).applyMatrix4(Ud),!(this.boundingBox!==null&&gu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ca.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ca),n.x=ca.x,n.y=ca.y,n.z=ca.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ld.fromBufferAttribute(s.attributes.skinIndex,e),Nd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(la.copy(t),t.set(0,0,0,0)):(la.set(t.x,t.y,t.z,1),t.set(0,0,0)),la.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Nd.getComponent(r);if(a!==0){let o=Ld.getComponent(r);Dd.copy(la).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Dd,a)}}return t.isVector4&&(t.w=la.w),t.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fi=class extends en{constructor(e=null,t=1,n=1,s,r,a,o,c,u=Ut,l=Ut,d,h){super(null,a,o,c,u,l,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fd=new et,Ym=new et,Ta=class i{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ym;Fd.multiplyMatrices(o,t[r]),Fd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fi(t,e,e,Wn,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Qe("Skeleton: No bone found with UUID:",r),a=new Nr),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},bn=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new et,Od=new et,qo=[],Bd=new Jn,Zm=new et,ua=new Tt,ha=new Bn,Ti=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),Bd.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(Bd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),ha.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Od.multiplyMatrices(n,gr),ua.matrixWorld=Od,ua.raycast(e,qo);for(let a=0,o=qo.length;a<o;a++){let c=qo[a];c.instanceId=r,c.object=this,t.push(c)}qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fi(new Float32Array(s*this.count),s,this.count,Gl,Nn));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new Bn,Km=new Ee(.5,.5),Yo=new Z,Ms=class{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],u=r[3],l=r[4],d=r[5],h=r[6],m=r[7],_=r[8],T=r[9],x=r[10],f=r[11],v=r[12],y=r[13],S=r[14],E=r[15];if(s[0].setComponents(u-a,m-l,f-_,E-v).normalize(),s[1].setComponents(u+a,m+l,f+_,E+v).normalize(),s[2].setComponents(u+o,m+d,f+T,E+y).normalize(),s[3].setComponents(u-o,m-d,f-T,E-y).normalize(),n)s[4].setComponents(c,h,x,S).normalize(),s[5].setComponents(u-c,m-h,f-x,E-S).normalize();else if(s[4].setComponents(u-c,m-h,f-x,E-S).normalize(),t===oi)s[5].setComponents(u+c,m+h,f+x,E+S).normalize();else if(t===Tr)s[5].setComponents(c,h,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=Km.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yo.x=s.normal.x>0?e.max.x:e.min.x,Yo.y=s.normal.y>0?e.max.y:e.min.y,Yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new et,ml=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(zd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Dr=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new Z,xl=new Z,kd=new et,da=new Ws,Zo=new Bn,xu=new Z,Hd=new Z,Xs=class extends Ft{constructor(e=new Rt,t=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gl.fromBufferAttribute(t,s-1),xl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gl.distanceTo(xl);e.setAttribute("lineDistance",new yt(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;kd.copy(s).invert(),da.copy(e.ray).applyMatrix4(kd);let o=r/s.getMaxScaleOnAxis(),c=o*o,u=this.isLineSegments?2:1,l=n.index,h=n.attributes.position;if(l!==null){let m=Math.max(0,a.start),_=Math.min(l.count,a.start+a.count);for(let T=m,x=_-1;T<x;T+=u){let f=l.getX(T),v=l.getX(T+1),y=Ko(this,e,da,c,f,v,T);y&&t.push(y)}if(this.isLineLoop){let T=l.getX(_-1),x=l.getX(m),f=Ko(this,e,da,c,T,x,_-1);f&&t.push(f)}}else{let m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let T=m,x=_-1;T<x;T+=u){let f=Ko(this,e,da,c,T,T+1,T);f&&t.push(f)}if(this.isLineLoop){let T=Ko(this,e,da,c,_-1,m,_-1);T&&t.push(T)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ko(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(gl.fromBufferAttribute(o,s),xl.fromBufferAttribute(o,r),t.distanceSqToSegment(gl,xl,xu,Hd)>n)return;xu.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(xu);if(!(u<e.near||u>e.far))return{distance:u,point:Hd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Vd=new Z,Gd=new Z,Ea=class extends Xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vd.fromBufferAttribute(t,s),Gd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vd.distanceTo(Gd);e.setAttribute("lineDistance",new yt(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wa=class extends Xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ur=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wd=new et,Eu=new Ws,Jo=new Bn,$o=new Z,Aa=class extends Ft{constructor(e=new Rt,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Wd.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(Wd);let o=r/s.getMaxScaleOnAxis(),c=o*o,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=h,T=m;_<T;_++){let x=u.getX(_);$o.fromBufferAttribute(d,x),Xd($o,x,c,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=h,T=m;_<T;_++)$o.fromBufferAttribute(d,_),Xd($o,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xd(i,e,t,n,s,r,a){let o=Eu.distanceSqToPoint(i);if(o<t){let c=new Z;Eu.closestPointToPoint(i,c),c.applyMatrix4(n);let u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ra=class extends en{constructor(e=[],t=ls,n,s,r,a,o,c,u,l){super(e,t,n,s,r,a,o,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ts=class extends en{constructor(e,t,n,s,r,a,o,c,u){super(e,t,n,s,r,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends en{constructor(e,t,n=Qn,s,r,a,o=Ut,c=Ut,u,l=Ui,d=1){if(l!==Ui&&l!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ca=class extends Ei{constructor(e,t=Qn,n=ls,s,r,a=Ut,o=Ut,c,u=Ui){let l={width:e,height:e,depth:1},d=[l,l,l,l,l,l];super(e,e,t,n,s,r,a,o,c,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ia=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wi=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],l=[],d=[],h=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(d,2));function _(T,x,f,v,y,S,E,M,g,p,A){let w=S/g,b=E/p,O=S/2,P=E/2,N=M/2,I=g+1,F=p+1,V=0,G=0,B=new Z;for(let X=0;X<F;X++){let z=X*b-P;for(let ce=0;ce<I;ce++){let we=ce*w-O;B[T]=we*v,B[x]=z*y,B[f]=N,u.push(B.x,B.y,B.z),B[T]=0,B[x]=0,B[f]=M>0?1:-1,l.push(B.x,B.y,B.z),d.push(ce/g),d.push(1-X/p),V+=1}}for(let X=0;X<p;X++)for(let z=0;z<g;z++){let ce=h+z+I*X,we=h+z+I*(X+1),q=h+(z+1)+I*(X+1),Ae=h+(z+1)+I*X;c.push(ce,we,Ae),c.push(we,q,Ae),G+=6}o.addGroup(m,G,A),m+=G,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pa=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],u=new Z,l=new Ee;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let m=n+d/t*s;u.x=e*Math.cos(m),u.y=e*Math.sin(m),a.push(u.x,u.y,u.z),o.push(0,0,1),l.x=(a[h]/e+1)/2,l.y=(a[h+1]/e+1)/2,c.push(l.x,l.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tn=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let l=[],d=[],h=[],m=[],_=0,T=[],x=n/2,f=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(m,2));function v(){let S=new Z,E=new Z,M=0,g=(t-e)/n;for(let p=0;p<=r;p++){let A=[],w=p/r,b=w*(t-e)+e;for(let O=0;O<=s;O++){let P=O/s,N=P*c+o,I=Math.sin(N),F=Math.cos(N);E.x=b*I,E.y=-w*n+x,E.z=b*F,d.push(E.x,E.y,E.z),S.set(I,g,F).normalize(),h.push(S.x,S.y,S.z),m.push(P,1-w),A.push(_++)}T.push(A)}for(let p=0;p<s;p++)for(let A=0;A<r;A++){let w=T[A][p],b=T[A+1][p],O=T[A+1][p+1],P=T[A][p+1];(e>0||A!==0)&&(l.push(w,b,P),M+=3),(t>0||A!==r-1)&&(l.push(b,O,P),M+=3)}u.addGroup(f,M,0),f+=M}function y(S){let E=_,M=new Ee,g=new Z,p=0,A=S===!0?e:t,w=S===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,x*w,0),h.push(0,w,0),m.push(.5,.5),_++;let b=_;for(let O=0;O<=s;O++){let N=O/s*c+o,I=Math.cos(N),F=Math.sin(N);g.x=A*F,g.y=x*w,g.z=A*I,d.push(g.x,g.y,g.z),h.push(0,w,0),M.x=I*.5+.5,M.y=F*.5*w+.5,m.push(M.x,M.y),_++}for(let O=0;O<s;O++){let P=E+O,N=b+O;S===!0?l.push(N,N+1,P):l.push(N+1,N,P),p+=3}u.addGroup(f,p,S===!0?1:2),f+=p}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},La=class i extends Tn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_l=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),u(n),l(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new Z,S=new Z,E=new Z;for(let M=0;M<t.length;M+=3)m(t[M+0],y),m(t[M+1],S),m(t[M+2],E),c(y,S,E,v)}function c(v,y,S,E){let M=E+1,g=[];for(let p=0;p<=M;p++){g[p]=[];let A=v.clone().lerp(S,p/M),w=y.clone().lerp(S,p/M),b=M-p;for(let O=0;O<=b;O++)O===0&&p===M?g[p][O]=A:g[p][O]=A.clone().lerp(w,O/b)}for(let p=0;p<M;p++)for(let A=0;A<2*(M-p)-1;A++){let w=Math.floor(A/2);A%2===0?(h(g[p][w+1]),h(g[p+1][w]),h(g[p][w])):(h(g[p][w+1]),h(g[p+1][w+1]),h(g[p+1][w]))}}function u(v){let y=new Z;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(v),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function l(){let v=new Z;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let S=x(v)/2/Math.PI+.5,E=f(v)/Math.PI+.5;a.push(S,1-E)}_(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],S=a[v+2],E=a[v+4],M=Math.max(y,S,E),g=Math.min(y,S,E);M>.9&&g<.1&&(y<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function m(v,y){let S=v*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function _(){let v=new Z,y=new Z,S=new Z,E=new Z,M=new Ee,g=new Ee,p=new Ee;for(let A=0,w=0;A<r.length;A+=9,w+=6){v.set(r[A+0],r[A+1],r[A+2]),y.set(r[A+3],r[A+4],r[A+5]),S.set(r[A+6],r[A+7],r[A+8]),M.set(a[w+0],a[w+1]),g.set(a[w+2],a[w+3]),p.set(a[w+4],a[w+5]),E.copy(v).add(y).add(S).divideScalar(3);let b=x(E);T(M,w+0,v,b),T(g,w+2,y,b),T(p,w+4,S,b)}}function T(v,y,S,E){E<0&&v.x===1&&(a[y]=v.x-1),S.x===0&&S.z===0&&(a[y]=E/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,u;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let l=n[s],h=n[s+1]-l,m=(a-l)/h;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ee:new Z);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Z,s=[],r=[],a=[],o=new Z,c=new et;for(let m=0;m<=e;m++){let _=m/e;s[m]=this.getTangentAt(_,new Z)}r[0]=new Z,a[0]=new Z;let u=Number.MAX_VALUE,l=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),h<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(xt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(xt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fr=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,m=u-this.aY;c=h*l-m*d+this.aX,u=h*d+m*l+this.aY}return n.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends Fr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,u){s(a,o,u*(o-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,u,l,d){let h=(a-r)/u-(o-r)/(u+l)+(o-a)/l,m=(o-a)/l-(c-a)/(l+d)+(c-o)/d;h*=l,m*=l,s(a,o,h,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var qd=new Z,Yd=new Z,_u=new dh,yu=new dh,vu=new dh,vl=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let u,l;this.closed||o>0?u=s[(o-1)%r]:(Yd.subVectors(s[0],s[1]).add(s[0]),u=Yd);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=qd),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(u.distanceToSquared(d),m),T=Math.pow(d.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(l),m);T<1e-4&&(T=1),_<1e-4&&(_=T),x<1e-4&&(x=T),_u.initNonuniformCatmullRom(u.x,d.x,h.x,l.x,_,T,x),yu.initNonuniformCatmullRom(u.y,d.y,h.y,l.y,_,T,x),vu.initNonuniformCatmullRom(u.z,d.z,h.z,l.z,_,T,x)}else this.curveType==="catmullrom"&&(_u.initCatmullRom(u.x,d.x,h.x,l.x,this.tension),yu.initCatmullRom(u.y,d.y,h.y,l.y,this.tension),vu.initCatmullRom(u.z,d.z,h.z,l.z,this.tension));return n.set(_u.calc(c),yu.calc(c),vu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Jm(i,e){let t=1-i;return t*t*e}function $m(i,e){return 2*(1-i)*i*e}function jm(i,e){return i*i*e}function ga(i,e,t,n){return Jm(i,e)+$m(i,t)+jm(i,n)}function Qm(i,e){let t=1-i;return t*t*t*e}function eg(i,e){let t=1-i;return 3*t*t*i*e}function tg(i,e){return 3*(1-i)*i*i*e}function ng(i,e){return i*i*i*e}function xa(i,e,t,n,s){return Qm(i,e)+eg(i,t)+tg(i,n)+ng(i,s)}var Na=class extends $n{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,s.x,r.x,a.x,o.x),xa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends $n{constructor(e=new Z,t=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Z){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,s.x,r.x,a.x,o.x),xa(e,s.y,r.y,a.y,o.y),xa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends $n{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends $n{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends $n{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,s.x,r.x,a.x),ga(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends $n{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,s.x,r.x,a.x),ga(e,s.y,r.y,a.y),ga(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],u=s[a],l=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Zd(o,c.x,u.x,l.x,d.x),Zd(o,c.y,u.y,l.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},wu=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:vl,CubicBezierCurve:Na,CubicBezierCurve3:Ml,EllipseCurve:Fr,LineCurve:Da,LineCurve3:Sl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:bl,SplineCurve:Fa}),Tl=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let u=0;u<c.length;u++){let l=c[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new wu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Oa=class extends Tl{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Da(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ua(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Na(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let u=new Fr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);let l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Or=class extends Oa{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Oa().fromJSON(s))}return this}};function ig(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,u;if(n&&(r=lg(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let l=o,d=c;for(let h=t;h<s;h+=t){let m=i[h],_=i[h+1];m<o&&(o=m),_<c&&(c=_),m>l&&(l=m),_>d&&(d=_)}u=Math.max(l-o,d-c),u=u!==0?32767/u:0}return Ba(r,a,t,o,c,u,0),a}function Xf(i,e,t,n,s){let r;if(s===yg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Kd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Kd(a/n|0,i[a],i[a+1],r);return r&&Br(r,r.next)&&(ka(r),r=r.next),r}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Br(t,t.next)||Kt(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ba(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(r?rg(i,n,s,r):sg(i)){e.push(c.i,i.i,u.i),ka(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=ag(qs(i),e),Ba(i,e,t,n,s,r,2)):a===2&&og(i,e,t,n,s,r):Ba(qs(i),e,t,n,s,r,1);break}}}function sg(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,u=n.y,l=Math.min(s,r,a),d=Math.min(o,c,u),h=Math.max(s,r,a),m=Math.max(o,c,u),_=n.next;for(;_!==e;){if(_.x>=l&&_.x<=h&&_.y>=d&&_.y<=m&&fa(s,o,r,c,a,u,_.x,_.y)&&Kt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function rg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,c=r.x,u=a.x,l=s.y,d=r.y,h=a.y,m=Math.min(o,c,u),_=Math.min(l,d,h),T=Math.max(o,c,u),x=Math.max(l,d,h),f=Au(m,_,e,t,n),v=Au(T,x,e,t,n),y=i.prevZ,S=i.nextZ;for(;y&&y.z>=f&&S&&S.z<=v;){if(y.x>=m&&y.x<=T&&y.y>=_&&y.y<=x&&y!==s&&y!==a&&fa(o,l,c,d,u,h,y.x,y.y)&&Kt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=m&&S.x<=T&&S.y>=_&&S.y<=x&&S!==s&&S!==a&&fa(o,l,c,d,u,h,S.x,S.y)&&Kt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=f;){if(y.x>=m&&y.x<=T&&y.y>=_&&y.y<=x&&y!==s&&y!==a&&fa(o,l,c,d,u,h,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=m&&S.x<=T&&S.y>=_&&S.y<=x&&S!==s&&S!==a&&fa(o,l,c,d,u,h,S.x,S.y)&&Kt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ag(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Br(n,s)&&Yf(n,t,t.next,s)&&za(n,s)&&za(s,n)&&(e.push(n.i,t.i,s.i),ka(t),ka(t.next),t=i=s),t=t.next}while(t!==i);return qs(t)}function og(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gg(a,o)){let c=Zf(a,o);a=qs(a,a.next),c=qs(c,c.next),Ba(a,e,t,n,s,r,0),Ba(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,u=Xf(i,o,c,n,!1);u===u.next&&(u.steiner=!0),s.push(mg(u))}s.sort(cg);for(let r=0;r<s.length;r++)t=ug(s[r],t);return t}function cg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ug(i,e){let t=hg(i,e);if(!t)return e;let n=Zf(t,i);return qs(n,n.next),qs(t,t.next)}function hg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Br(i,t))return t;do{if(Br(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,u=a.y,l=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&qf(s<u?n:r,s,c,u,s<u?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);za(t,i)&&(d<l||d===l&&(t.x>a.x||t.x===a.x&&dg(a,t)))&&(a=t,l=d)}t=t.next}while(t!==o);return a}function dg(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function fg(i,e,t,n){let s=i;do s.z===0&&(s.z=Au(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pg(s)}function pg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Au(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function mg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function qf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function fa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&qf(i,e,t,n,s,r,a,o)}function gg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xg(i,e)&&(za(i,e)&&za(e,i)&&_g(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||Br(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Br(i,e){return i.x===e.x&&i.y===e.y}function Yf(i,e,t,n){let s=Qo(Kt(i,e,t)),r=Qo(Kt(i,e,n)),a=Qo(Kt(t,n,i)),o=Qo(Kt(t,n,e));return!!(s!==r&&a!==o||s===0&&jo(i,t,e)||r===0&&jo(i,n,e)||a===0&&jo(t,i,n)||o===0&&jo(t,e,n))}function jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qo(i){return i>0?1:i<0?-1:0}function xg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function za(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function _g(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zf(i,e){let t=Ru(i.i,i.x,i.y),n=Ru(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kd(i,e,t,n){let s=Ru(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ru(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cu=class{static triangulate(e,t,n=2){return ig(e,t,n)}},Bs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Jd(e),$d(n,e);let a=e.length;t.forEach(Jd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,$d(n,t[c]);let o=Cu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Jd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $d(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ha=class i extends Rt{constructor(e=new Or([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let u=e[o];a(u)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function a(o){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:vg,y,S=!1,E,M,g,p;if(f){y=f.getSpacedPoints(l),S=!0,h=!1;let ee=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(l,ee),M=new Z,g=new Z,p=new Z}h||(x=0,m=0,_=0,T=0);let A=o.extractPoints(u),w=A.shape,b=A.holes;!Bs.isClockWise(w)&&(w=w.reverse());for(let ee=0,pe=b.length;ee<pe;ee++){let de=b[ee];Bs.isClockWise(de)&&(b[ee]=de.reverse())}function P(ee){let de=10000000000000001e-36,Te=ee[0];for(let ve=1;ve<=ee.length;ve++){let nt=ve%ee.length,Ke=ee[nt],dt=Ke.x-Te.x,ut=Ke.y-Te.y,He=dt*dt+ut*ut,W=Math.max(Math.abs(Ke.x),Math.abs(Ke.y),Math.abs(Te.x),Math.abs(Te.y)),st=de*W*W;if(He<=st){ee.splice(nt,1),ve--;continue}Te=Ke}}P(w),b.forEach(P);let N=b.length,I=w;for(let ee=0;ee<N;ee++){let pe=b[ee];w=w.concat(pe)}function F(ee,pe,de){return pe||at("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(pe,de)}let V=w.length;function G(ee,pe,de){let Te,ve,nt,Ke=ee.x-pe.x,dt=ee.y-pe.y,ut=de.x-ee.x,He=de.y-ee.y,W=Ke*Ke+dt*dt,st=Ke*He-dt*ut;if(Math.abs(st)>Number.EPSILON){let tt=Math.sqrt(W),At=Math.sqrt(ut*ut+He*He),Me=pe.x-dt/tt,gt=pe.y+Ke/tt,Ue=de.x-He/At,rt=de.y+ut/At,U=((Ue-Me)*He-(rt-gt)*ut)/(Ke*He-dt*ut);Te=Me+Ke*U-ee.x,ve=gt+dt*U-ee.y;let R=Te*Te+ve*ve;if(R<=2)return new Ee(Te,ve);nt=Math.sqrt(R/2)}else{let tt=!1;Ke>Number.EPSILON?ut>Number.EPSILON&&(tt=!0):Ke<-Number.EPSILON?ut<-Number.EPSILON&&(tt=!0):Math.sign(dt)===Math.sign(He)&&(tt=!0),tt?(Te=-dt,ve=Ke,nt=Math.sqrt(W)):(Te=Ke,ve=dt,nt=Math.sqrt(W/2))}return new Ee(Te/nt,ve/nt)}let B=[];for(let ee=0,pe=I.length,de=pe-1,Te=ee+1;ee<pe;ee++,de++,Te++)de===pe&&(de=0),Te===pe&&(Te=0),B[ee]=G(I[ee],I[de],I[Te]);let X=[],z,ce=B.concat();for(let ee=0,pe=N;ee<pe;ee++){let de=b[ee];z=[];for(let Te=0,ve=de.length,nt=ve-1,Ke=Te+1;Te<ve;Te++,nt++,Ke++)nt===ve&&(nt=0),Ke===ve&&(Ke=0),z[Te]=G(de[Te],de[nt],de[Ke]);X.push(z),ce=ce.concat(z)}let we;if(x===0)we=Bs.triangulateShape(I,b);else{let ee=[],pe=[];for(let de=0;de<x;de++){let Te=de/x,ve=m*Math.cos(Te*Math.PI/2),nt=_*Math.sin(Te*Math.PI/2)+T;for(let Ke=0,dt=I.length;Ke<dt;Ke++){let ut=F(I[Ke],B[Ke],nt);ze(ut.x,ut.y,-ve),Te===0&&ee.push(ut)}for(let Ke=0,dt=N;Ke<dt;Ke++){let ut=b[Ke];z=X[Ke];let He=[];for(let W=0,st=ut.length;W<st;W++){let tt=F(ut[W],z[W],nt);ze(tt.x,tt.y,-ve),Te===0&&He.push(tt)}Te===0&&pe.push(He)}}we=Bs.triangulateShape(ee,pe)}let q=we.length,Ae=_+T;for(let ee=0;ee<V;ee++){let pe=h?F(w[ee],ce[ee],Ae):w[ee];S?(g.copy(E.normals[0]).multiplyScalar(pe.x),M.copy(E.binormals[0]).multiplyScalar(pe.y),p.copy(y[0]).add(g).add(M),ze(p.x,p.y,p.z)):ze(pe.x,pe.y,0)}for(let ee=1;ee<=l;ee++)for(let pe=0;pe<V;pe++){let de=h?F(w[pe],ce[pe],Ae):w[pe];S?(g.copy(E.normals[ee]).multiplyScalar(de.x),M.copy(E.binormals[ee]).multiplyScalar(de.y),p.copy(y[ee]).add(g).add(M),ze(p.x,p.y,p.z)):ze(de.x,de.y,d/l*ee)}for(let ee=x-1;ee>=0;ee--){let pe=ee/x,de=m*Math.cos(pe*Math.PI/2),Te=_*Math.sin(pe*Math.PI/2)+T;for(let ve=0,nt=I.length;ve<nt;ve++){let Ke=F(I[ve],B[ve],Te);ze(Ke.x,Ke.y,d+de)}for(let ve=0,nt=b.length;ve<nt;ve++){let Ke=b[ve];z=X[ve];for(let dt=0,ut=Ke.length;dt<ut;dt++){let He=F(Ke[dt],z[dt],Te);S?ze(He.x,He.y+y[l-1].y,y[l-1].x+de):ze(He.x,He.y,d+de)}}}Oe(),Be();function Oe(){let ee=s.length/3;if(h){let pe=0,de=V*pe;for(let Te=0;Te<q;Te++){let ve=we[Te];wt(ve[2]+de,ve[1]+de,ve[0]+de)}pe=l+x*2,de=V*pe;for(let Te=0;Te<q;Te++){let ve=we[Te];wt(ve[0]+de,ve[1]+de,ve[2]+de)}}else{for(let pe=0;pe<q;pe++){let de=we[pe];wt(de[2],de[1],de[0])}for(let pe=0;pe<q;pe++){let de=we[pe];wt(de[0]+V*l,de[1]+V*l,de[2]+V*l)}}n.addGroup(ee,s.length/3-ee,0)}function Be(){let ee=s.length/3,pe=0;ye(I,pe),pe+=I.length;for(let de=0,Te=b.length;de<Te;de++){let ve=b[de];ye(ve,pe),pe+=ve.length}n.addGroup(ee,s.length/3-ee,1)}function ye(ee,pe){let de=ee.length;for(;--de>=0;){let Te=de,ve=de-1;ve<0&&(ve=ee.length-1);for(let nt=0,Ke=l+x*2;nt<Ke;nt++){let dt=V*nt,ut=V*(nt+1),He=pe+Te+dt,W=pe+ve+dt,st=pe+ve+ut,tt=pe+Te+ut;te(He,W,st,tt)}}}function ze(ee,pe,de){c.push(ee),c.push(pe),c.push(de)}function wt(ee,pe,de){_e(ee),_e(pe),_e(de);let Te=s.length/3,ve=v.generateTopUV(n,s,Te-3,Te-2,Te-1);Fe(ve[0]),Fe(ve[1]),Fe(ve[2])}function te(ee,pe,de,Te){_e(ee),_e(pe),_e(Te),_e(pe),_e(de),_e(Te);let ve=s.length/3,nt=v.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);Fe(nt[0]),Fe(nt[1]),Fe(nt[3]),Fe(nt[1]),Fe(nt[2]),Fe(nt[3])}function _e(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function Fe(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Mg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wu[s.type]().fromJSON(s)),new i(n,e.options)}},vg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new Ee(r,a),new Ee(o,c),new Ee(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],u=e[n*3],l=e[n*3+1],d=e[n*3+2],h=e[s*3],m=e[s*3+1],_=e[s*3+2],T=e[r*3],x=e[r*3+1],f=e[r*3+2];return Math.abs(o-l)<Math.abs(a-u)?[new Ee(a,1-c),new Ee(u,1-d),new Ee(h,1-_),new Ee(T,1-f)]:[new Ee(o,1-c),new Ee(l,1-d),new Ee(m,1-_),new Ee(x,1-f)]}};function Mg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Va=class i extends _l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var jn=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),u=o+1,l=c+1,d=e/o,h=t/c,m=[],_=[],T=[],x=[];for(let f=0;f<l;f++){let v=f*h-a;for(let y=0;y<u;y++){let S=y*d-r;_.push(S,-v,0),T.push(0,0,1),x.push(y/o),x.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){let y=v+u*f,S=v+u*(f+1),E=v+1+u*(f+1),M=v+1+u*f;m.push(y,S,M),m.push(S,E,M)}this.setIndex(m),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(T,3)),this.setAttribute("uv",new yt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ui=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),u=0,l=[],d=new Z,h=new Z,m=[],_=[],T=[],x=[];for(let f=0;f<=n;f++){let v=[],y=f/n,S=a+y*o,E=e*Math.cos(S),M=Math.sqrt(e*e-E*E),g=0;f===0&&a===0?g=.5/t:f===n&&c===Math.PI&&(g=-.5/t);for(let p=0;p<=t;p++){let A=p/t,w=s+A*r;d.x=-M*Math.cos(w),d.y=E,d.z=M*Math.sin(w),_.push(d.x,d.y,d.z),h.copy(d).normalize(),T.push(h.x,h.y,h.z),x.push(A+g,1-y),v.push(u++)}l.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let y=l[f][v+1],S=l[f][v],E=l[f+1][v],M=l[f+1][v+1];(f!==0||a>0)&&m.push(y,S,M),(f!==n-1||c<Math.PI)&&m.push(S,E,M)}this.setIndex(m),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(T,3)),this.setAttribute("uv",new yt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(jd(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(jd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Qs(i[t]);for(let s in n)e[s]=n[s]}return e}function jd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Kf={clone:Qs,merge:En},bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},El=class extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kn=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends kn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wl=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Si(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Jf(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Iu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function $f(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function Eg(i,e,t,n,s=30){let r=i.clone();r.name=e;let a=[];for(let c=0;c<r.tracks.length;++c){let u=r.tracks[c],l=u.getValueSize(),d=[],h=[];for(let m=0;m<u.times.length;++m){let _=u.times[m]*s;if(!(_<t||_>=n)){d.push(u.times[m]);for(let T=0;T<l;++T)h.push(u.values[m*l+T])}}d.length!==0&&(u.times=Si(d,u.times.constructor),u.values=Si(h,u.values.constructor),a.push(u))}r.tracks=a;let o=1/0;for(let c=0;c<r.tracks.length;++c)o>r.tracks[c].times[0]&&(o=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*o);return r.resetDuration(),r}function wg(i,e=0,t=i,n=30){n<=0&&(n=30);let s=t.tracks.length,r=e/n;for(let a=0;a<s;++a){let o=t.tracks[a],c=o.ValueTypeName;if(c==="bool"||c==="string")continue;let u=i.tracks.find(function(f){return f.name===o.name&&f.ValueTypeName===c});if(u===void 0)continue;let l=0,d=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(l=d/3);let h=0,m=u.getValueSize();u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=m/3);let _=o.times.length-1,T;if(r<=o.times[0]){let f=l,v=d-l;T=o.values.slice(f,v)}else if(r>=o.times[_]){let f=_*d+l,v=f+d-l;T=o.values.slice(f,v)}else{let f=o.createInterpolant();f.evaluate(r),T=f.resultBuffer.slice()}c==="quaternion"&&new ft().fromArray(T).normalize().conjugate().toArray(T);let x=u.times.length;for(let f=0;f<x;++f)if(c==="quaternion")for(let v=0;v<m;v+=4){let y=f*m+v;ft.multiplyQuaternionsFlat(u.values,y,T,0,u.values,y)}else{let v=f*m+h,y=m-h*2;for(let S=0;S<y;++S)u.values[v+S]-=T[S]}}return i.blendMode=ih,i}var Ga=class{static convertArray(e,t){return Si(e,t)}static isTypedArray(e){return zf(e)}static hasTangents(e){return vr(e)}static getKeyframeOrder(e){return Jf(e)}static sortedArray(e,t,n){return Iu(e,t,n)}static flattenJSON(e,t,n,s){$f(e,t,n,s)}static subclip(e,t,n,s,r=30){return Eg(e,t,n,s,r)}static makeClipAdditive(e,t=0,n=e,s=30){return wg(e,t,n,s)}},Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fs,endingEnd:Fs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Os:r=e,o=2*t-n;break;case _a:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Os:a=e,c=2*n-t;break;case _a:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let u=(n-t)*.5,l=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(c-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,l=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),T=_*_,x=T*_,f=-h*x+2*h*T-h*_,v=(1+h)*x+(-1.5-2*h)*T+(-.5+h)*_+1,y=(-1-m)*x+(1.5+m)*T+.5*_,S=m*x-m*T;for(let E=0;E!==o;++E)r[E]=f*a[l+E]+v*a[u+E]+y*a[c+E]+S*a[d+E];return r}},Wa=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,l=(n-t)/(s-t),d=1-l;for(let h=0;h!==o;++h)r[h]=a[u+h]*d+a[c+h]*l;return r}},Cl=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Il=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,l=this.inTangents,d=this.outTangents;if(!l||!d){let _=(n-t)/(s-t),T=1-_;for(let x=0;x!==o;++x)r[x]=a[u+x]*T+a[c+x]*_;return r}let h=o*2,m=e-1;for(let _=0;_!==o;++_){let T=a[u+_],x=a[c+_],f=m*h+_*2,v=d[f],y=d[f+1],S=e*h+_*2,E=l[S],M=l[S+1],g=Rg(n,t,v,E,s);r[_]=jf(g,T,y,M,x)}return r}};function jf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ag(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=jf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Ag(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Si(t,this.TimeBufferType),this.values=Si(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Si(e.times,Array),values:Si(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),vr(e.settings)&&(n.settings={inTangents:Si(e.settings.inTangents,Array),outTangents:Si(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case ks:t=this.InterpolantFactoryMethodLinear;break;case il:t=this.InterpolantFactoryMethodSmooth;break;case Tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return ks;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;vr(this.settings)&&(Qd(this.settings.inTangents,e),Qd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;vr(this.settings)&&(ef(this.settings.inTangents,e),ef(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){at("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&zf(s))for(let o=0,c=s.length;o!==c;++o){let u=s[o];if(isNaN(u)){at("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===il,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,u=e[o],l=e[o+1];if(u!==l&&(o!==1||u!==e[0]))if(s)c=!0;else{let d=o*n,h=d-n,m=d+n;for(let _=0;_!==n;++_){let T=t[d+_];if(T!==t[h+_]||T!==t[m+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,u=0;u!==n;++u)t[c+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,vr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ef(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=ks;var ns=class extends Hn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=zs;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="color";var is=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};is.prototype.ValueTypeName="number";var Pl=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),u=e*o;for(let l=u+o;u!==l;u+=4)ft.slerpFlat(r,0,a,u-o,a,u,c);return r}},ss=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Hn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=zs;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Ss.prototype.ValueTypeName="vector";var Ys=class{constructor(e="",t=-1,n=[],s=Tc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Ig(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Hn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],u=[];c.push((o+r-1)%r,o,(o+1)%r),u.push(0,1,0);let l=Jf(c);c=Iu(c,1,l),u=Iu(u,1,l),!s&&c[0]===0&&(c.push(r),u.push(u[0])),a.push(new is(".morphTargetInfluences["+t[o].name+"]",c,u).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let u=e[o],l=u.name.match(r);if(l&&l.length>1){let d=l[1],h=s[d];h||(s[d]=h=[]),h.push(u)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Cg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return Ss;case"color":return Xa;case"quaternion":return ss;case"bool":case"boolean":return ns;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ig(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Cg(i.type);if(i.times===void 0){let n=[],s=[];$f(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),vr(i.settings)&&(t.settings={inTangents:Si(i.settings.inTangents,Float32Array),outTangents:Si(i.settings.outTangents,Float32Array)}),t}var Di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(tf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!tf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function tf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ll=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,d){return u.push(l,d),this},this.removeHandler=function(l){let d=u.indexOf(l);return d!==-1&&u.splice(d,2),this},this.getHandler=function(l){for(let d=0,h=u.length;d<h;d+=2){let m=u[d],_=u[d+1];if(m.global&&(m.lastIndex=0),m.test(l))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new Ll,Bi=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi={},Pu=class extends Error{constructor(e,t){super(e),this.response=t}},zr=class extends Bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Qi[e]!==void 0){Qi[e].push({onLoad:t,onProgress:n,onError:s});return}Qi[e]=[],Qi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&Qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let l=Qi[e],d=u.body.getReader(),h=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),m=h?parseInt(h):0,_=m!==0,T=0,x=new ReadableStream({start(f){v();function v(){d.read().then(({done:y,value:S})=>{if(y)f.close();else{T+=S.byteLength;let E=new ProgressEvent("progress",{lengthComputable:_,loaded:T,total:m});for(let M=0,g=l.length;M<g;M++){let p=l[M];p.onProgress&&p.onProgress(E)}f.enqueue(S),v()}},y=>{f.error(y)})}}});return new Response(x)}else throw new Pu(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(c){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(l=>new DOMParser().parseFromString(l,o));case"json":return u.json();default:if(o==="")return u.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(h);return u.arrayBuffer().then(_=>m.decode(_))}}}).then(u=>{Di.add(`file:${e}`,u);let l=Qi[e];delete Qi[e];for(let d=0,h=l.length;d<h;d++){let m=l[d];m.onLoad&&m.onLoad(u)}}).catch(u=>{let l=Qi[e];if(l===void 0)throw this.manager.itemError(e),u;delete Qi[e];for(let d=0,h=l.length;d<h;d++){let m=l[d];m.onError&&m.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=new WeakMap,Nl=class extends Bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=xr.get(a);d===void 0&&(d=[],xr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Er("img");function c(){l(),t&&t(this);let d=xr.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onLoad&&m.onLoad(this)}xr.delete(this),r.manager.itemEnd(e)}function u(d){l(),s&&s(d),Di.remove(`image:${e}`);let h=xr.get(this)||[];for(let m=0;m<h.length;m++){let _=h[m];_.onError&&_.onError(d)}xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Di.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var qa=class extends Bi{constructor(e){super(e)}load(e,t,n,s){let r=new en,a=new Nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},kr=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Mu=new et,nf=new Z,sf=new Z,Hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(nf),sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(Mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},el=new Z,tl=new ft,Ni=new Z,Ya=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(el,tl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(el,tl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vs=new Z,rf=new Ee,af=new Ee,cn=class extends Ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,rf,af),t.subVectors(af,rf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lu=class extends Hr{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Za=class extends kr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Nu=class extends Hr{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Ka=class extends kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},as=class extends Ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Du=class extends Hr{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ja=class extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Su=new WeakMap,$a=class extends Bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(u=>{Su.has(a)===!0?(s&&s(Su.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(u),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(u){return Di.add(`image-bitmap:${e}`,u),t&&t(u),r.manager.itemEnd(e),u}).catch(function(u){s&&s(u),Su.set(c,u),Di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Di.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _r=-90,yr=1,Vr=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(_r,yr,e,t);s.layers=this.layers,this.add(s);let r=new cn(_r,yr,e,t);r.layers=this.layers,this.add(r);let a=new cn(_r,yr,e,t);a.layers=this.layers,this.add(a);let o=new cn(_r,yr,e,t);o.layers=this.layers,this.add(o);let c=new cn(_r,yr,e,t);c.layers=this.layers,this.add(c);let u=new cn(_r,yr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let u of t)this.remove(u);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,u,l]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(d,h,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Dl=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ul=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,u=t+t;c!==u;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){ft.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;ft.multiplyQuaternionsFlat(e,a,e,t,e,n),ft.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},ph="\\[\\]\\.:\\/",Pg=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Lg="[^"+ph.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",mh),Dg=/(WCOD+)?/.source.replace("WCOD",Lg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Og=new RegExp("^"+Ng+Dg+Ug+Fg+"$"),Bg=["material","materials","bones","map"],nl=["__proto__","constructor","prototype"],Uu=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(e){let t=Og.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(nl.includes(n)||nl.includes(t.objectIndex)||nl.includes(s)||nl.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===u){u=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;at("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Uu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Fs,endingEnd:Fs};for(let u=0;u!==a;++u){let l=r[u].createInterpolant(null);o[u]=l,l.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Cf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,u=o.sampleValues;return c[0]=r,c[1]=r+n,u[0]=e/a,u[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,u=this._propertyBindings;switch(this.blendMode){case ih:for(let l=0,d=c.length;l!==d;++l)c[l].evaluate(a),u[l].accumulateAdditive(o);break;case Tc:default:for(let l=0,d=c.length;l!==d;++l)c[l].evaluate(a),u[l].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===If;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===bc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let u=e<0;this._setEndings(u,!u,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=Os,s.endingEnd=Os):(e?s.endingStart=this.zeroSlopeAtStart?Os:Fs:s.endingStart=_a,t?s.endingEnd=this.zeroSlopeAtEnd?Os:Fs:s.endingEnd=_a),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let c=0,u=o.length;c!==u;++c)o[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},zg=new Float32Array(1),ja=class extends bi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,u=this._bindingsByRootAndName,l=u.get(c);l===void 0&&(l=new Map,u.set(c,l));for(let d=0;d!==r;++d){let h=s[d],m=h.name,_=l.get(m);if(_!==void 0)++_.referenceCount,a[d]=_;else{if(_=a[d],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,c,m));continue}let T=t&&t._propertyBindings[d].binding.parsedPath;_=new Ul(Ot.create(n,m,T),h.ValueTypeName,h.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,c,m),a[d]=_}o[d].resultBuffer=_.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),c=o.knownActions,u=c[c.length-1],l=e._byClipCacheIndex;u._byClipCacheIndex=l,c[l]=u,c.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,h=(e._localRoot||this._root).uuid;d.delete(h),c.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),c=t[t.length-1],u=e._cacheIndex;c._cacheIndex=u,t[u]=c,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Wa(new Float32Array(2),new Float32Array(2),1,zg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ys.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip.get(o),u=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Tc),c!==void 0){let d=c.actionByRoot.get(r);if(d!==void 0&&d.blendMode===n)return d;u=c.knownActions[0],a===null&&(a=u._clip)}if(a===null)return null;let l=new Fl(this,a,t,n);return this._bindAction(l,u),this._addInactiveAction(l,o,r),l}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ys.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let u=0;u!==n;++u)t[u]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let u=0;u!==c;++u)o[u].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let u=a[o];this._deactivateAction(u);let l=u._cacheIndex,d=t[t.length-1];u._cacheIndex=null,u._byClipCacheIndex=null,d._cacheIndex=l,t[l]=d,t.pop(),this._removeInactiveBindingsForAction(u)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Fu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function gh(i,e,t,n){let s=kg(n);switch(t){case th:return i*e;case Gl:return i*e/s.components*s.byteLength;case Wl:return i*e/s.components*s.byteLength;case Ts:return i*e*2/s.components*s.byteLength;case Xl:return i*e*2/s.components*s.byteLength;case nh:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case ql:return i*e*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Jl:return Math.max(i,16)*Math.max(e,8)/4;case Yl:case Kl:return Math.max(i,8)*Math.max(e,8)/2;case $l:case jl:case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ql:case oo:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xc:case _c:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lo:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kg(i){switch(i){case Gn:case $u:return{byteLength:1,components:1};case qr:case ju:case ei:return{byteLength:2,components:1};case Hl:case Vl:return{byteLength:2,components:4};case Qn:case kl:case Nn:return{byteLength:4,components:1};case Qu:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vg(i){let e=new WeakMap;function t(c,u){let l=c.array,d=c.usage,h=l.byteLength,m=i.createBuffer();i.bindBuffer(u,m),i.bufferData(u,l,d),c.onUploadCallback();let _;if(l instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)_=i.HALF_FLOAT;else if(l instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)_=i.SHORT;else if(l instanceof Uint32Array)_=i.UNSIGNED_INT;else if(l instanceof Int32Array)_=i.INT;else if(l instanceof Int8Array)_=i.BYTE;else if(l instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:_,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,u,l){let d=u.array,h=u.updateRanges;if(i.bindBuffer(l,c),h.length===0)i.bufferSubData(l,0,d);else{h.sort(s);let m=0;for(let _=1;_<h.length;_++){let T=h[m],x=h[_];x.start<=T.start+T.count+1?T.count=Math.max(T.count,x.start+x.count-T.start):(++m,h[m]=x)}h.length=m+1;for(let _=0,T=h.length;_<T;_++){let x=h[_];i.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(c,u){return c.start-u.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=e.get(c);u&&(i.deleteBuffer(u.buffer),e.delete(c))}function o(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=e.get(c);if(l===void 0)e.set(c,t(c,u));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,u),l.version=c.version}}return{get:r,remove:a,update:o}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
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
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kg=`#ifdef USE_AOMAP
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
#endif`,Jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,d0=`#define PI 3.141592653589793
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
} // validated`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,I0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,D0=`#ifdef USE_ANISOTROPY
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,k0=`uniform sampler2D dfgLUT;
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
}`,H0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j0=`#if defined( USE_POINTS_UV )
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
#endif`,Q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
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
#endif`,rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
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
#endif`,dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#ifdef USE_TRANSMISSION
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform float backgroundBlurriness;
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`#include <common>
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
}`,Kx=`#if DEPTH_PACKING == 3200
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
}`,Jx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`uniform float scale;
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
}`,t_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define LAMBERT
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
}`,a_=`#define MATCAP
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
}`,o_=`#define MATCAP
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
}`,l_=`#define NORMAL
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
}`,c_=`#define NORMAL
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
}`,u_=`#define PHONG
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
}`,h_=`#define PHONG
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
}`,d_=`#define STANDARD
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
}`,f_=`#define STANDARD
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
}`,p_=`#define TOON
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
}`,m_=`#define TOON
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
}`,g_=`uniform float size;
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
}`,x_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,y_=`uniform vec3 color;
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
}`,v_=`uniform float rotation;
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
}`,M_=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Gg,alphahash_pars_fragment:Wg,alphamap_fragment:Xg,alphamap_pars_fragment:qg,alphatest_fragment:Yg,alphatest_pars_fragment:Zg,aomap_fragment:Kg,aomap_pars_fragment:Jg,batching_pars_vertex:$g,batching_vertex:jg,begin_vertex:Qg,beginnormal_vertex:e0,bsdfs:t0,iridescence_fragment:n0,bumpmap_pars_fragment:i0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:o0,color_fragment:l0,color_pars_fragment:c0,color_pars_vertex:u0,color_vertex:h0,common:d0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:x0,colorspace_fragment:_0,colorspace_pars_fragment:y0,envmap_fragment:v0,envmap_common_pars_fragment:M0,envmap_pars_fragment:S0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:D0,envmap_vertex:T0,fog_vertex:E0,fog_pars_vertex:w0,fog_fragment:A0,fog_pars_fragment:R0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:I0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:L0,lights_pars_begin:N0,lights_toon_fragment:U0,lights_toon_pars_fragment:F0,lights_phong_fragment:O0,lights_phong_pars_fragment:B0,lights_physical_fragment:z0,lights_physical_pars_fragment:k0,lights_fragment_begin:H0,lights_fragment_maps:V0,lights_fragment_end:G0,lightprobes_pars_fragment:W0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:Z0,map_fragment:K0,map_pars_fragment:J0,map_particle_fragment:$0,map_particle_pars_fragment:j0,metalnessmap_fragment:Q0,metalnessmap_pars_fragment:ex,morphinstance_vertex:tx,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:sx,morphtarget_vertex:rx,normal_fragment_begin:ax,normal_fragment_maps:ox,normal_pars_fragment:lx,normal_pars_vertex:cx,normal_vertex:ux,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:dx,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:xx,premultiplied_alpha_fragment:_x,project_vertex:yx,dithering_fragment:vx,dithering_pars_fragment:Mx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Tx,shadowmap_pars_vertex:Ex,shadowmap_vertex:wx,shadowmask_pars_fragment:Ax,skinbase_vertex:Rx,skinning_pars_vertex:Cx,skinning_vertex:Ix,skinnormal_vertex:Px,specularmap_fragment:Lx,specularmap_pars_fragment:Nx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Ux,transmission_fragment:Fx,transmission_pars_fragment:Ox,uv_pars_fragment:Bx,uv_pars_vertex:zx,uv_vertex:kx,worldpos_vertex:Hx,background_vert:Vx,background_frag:Gx,backgroundCube_vert:Wx,backgroundCube_frag:Xx,cube_vert:qx,cube_frag:Yx,depth_vert:Zx,depth_frag:Kx,distance_vert:Jx,distance_frag:$x,equirect_vert:jx,equirect_frag:Qx,linedashed_vert:e_,linedashed_frag:t_,meshbasic_vert:n_,meshbasic_frag:i_,meshlambert_vert:s_,meshlambert_frag:r_,meshmatcap_vert:a_,meshmatcap_frag:o_,meshnormal_vert:l_,meshnormal_frag:c_,meshphong_vert:u_,meshphong_frag:h_,meshphysical_vert:d_,meshphysical_frag:f_,meshtoon_vert:p_,meshtoon_frag:m_,points_vert:g_,points_frag:x_,shadow_vert:__,shadow_frag:y_,sprite_vert:v_,sprite_frag:M_},mo=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ks});r.uniforms.tEquirect.value=t;let a=new Tt(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=Gt),new Vr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ic=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new Tt(new wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ls||e.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pc(i,e,t){return new mo(i,{minFilter:di,generateMipmaps:e,type:ei,colorSpace:In,depthBuffer:t})}function Jr(i,e,t){return new mn({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:un,blending:Ks,depthTest:!1,depthWrite:!1})}function ep(i){return Jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tp(i){return Jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var S_=256,np=256,b_=512,yh=class{constructor(e){this._cubeMapGenerator=new Ic(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ho(6/r),16),S_),o=Math.min(2*a,np),c=2/o,u=2/a,l=Math.max(Math.sqrt(Math.max(r*r-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Pc(a,!1,!1),n.texture.minFilter=Gt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=T_());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(l*l),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ls||e.mapping===bs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ho(s),np),b_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function T_(){return Jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ke={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Vi={basic:{uniforms:En([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:En([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:En([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:En([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:En([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new je(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:En([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:En([ke.points,ke.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:En([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:En([ke.common,ke.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:En([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:En([ke.sprite,ke.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:En([ke.common,ke.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:En([ke.lights,ke.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Vi.physical={uniforms:En([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Rc={r:0,b:0,g:0},E_=new et,Sp=new lt;Sp.set(-1,0,0,0,1,0,0,0,1);function w_(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,c,u,l=null,d=0,h=null,m=new WeakMap,_=null;function T(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let g=M.mapping;(g===ls||g===bs||g===$s||g===to)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(E):M=e.get(M)}return M}function x(E){let M=E.background,g=m.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(E,g));let p=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==p){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;_===null&&(_=new yh(i)),g.renderTarget=_.fromTexture(M,p,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=p}return g.renderTarget.texture}function f(E){let M=!1,g=T(E);g===null?y(a,o):g&&g.isColor&&(y(g,1),M=!0);let p=i.xr.getEnvironmentBlendMode();p==="additive"?t.buffers.color.setClear(0,0,0,1,r):p==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,M){let g=T(M);g&&g.isCubeTexture?(u===void 0&&(u=new Tt(new wi(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Qs(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(p,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Sp),u.material.toneMapped=_t.getTransfer(g.colorSpace)!==Dt,(l!==g||d!==g.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,l=g,d=g.version,h=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Tt(new jn(2,2),new mn({name:"BackgroundMaterial",uniforms:Qs(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=_t.getTransfer(g.colorSpace)!==Dt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(l!==g||d!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,l=g,d=g.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function y(E,M){E.getRGB(Rc,fh(i)),t.buffers.color.setClear(Rc.r,Rc.g,Rc.b,M,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,y(a,o)},render:f,addToRenderList:v,dispose:S}}function A_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(b,O,P,N,I){let F=!1,V=d(b,N,P,O);r!==V&&(r=V,u(r.object)),F=m(b,N,P,I),F&&_(b,N,P,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,S(b,O,P,N),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return i.createVertexArray()}function u(b){return i.bindVertexArray(b)}function l(b){return i.deleteVertexArray(b)}function d(b,O,P,N){let I=N.wireframe===!0,F=n[O.id];F===void 0&&(F={},n[O.id]=F);let V=b.isInstancedMesh===!0?b.id:0,G=F[V];G===void 0&&(G={},F[V]=G);let B=G[P.id];B===void 0&&(B={},G[P.id]=B);let X=B[I];return X===void 0&&(X=h(c()),B[I]=X),X}function h(b){let O=[],P=[],N=[];for(let I=0;I<t;I++)O[I]=0,P[I]=0,N[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:N,object:b,attributes:{},index:null}}function m(b,O,P,N){let I=r.attributes,F=O.attributes,V=0,G=P.getAttributes();for(let B in G)if(G[B].location>=0){let z=I[B],ce=F[B];if(ce===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),z===void 0||z.attribute!==ce||ce&&z.data!==ce.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function _(b,O,P,N){let I={},F=O.attributes,V=0,G=P.getAttributes();for(let B in G)if(G[B].location>=0){let z=F[B];z===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(z=b.instanceColor));let ce={};ce.attribute=z,z&&z.data&&(ce.data=z.data),I[B]=ce,V++}r.attributes=I,r.attributesNum=V,r.index=N}function T(){let b=r.newAttributes;for(let O=0,P=b.length;O<P;O++)b[O]=0}function x(b){f(b,0)}function f(b,O){let P=r.newAttributes,N=r.enabledAttributes,I=r.attributeDivisors;P[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),I[b]!==O&&(i.vertexAttribDivisor(b,O),I[b]=O)}function v(){let b=r.newAttributes,O=r.enabledAttributes;for(let P=0,N=O.length;P<N;P++)O[P]!==b[P]&&(i.disableVertexAttribArray(P),O[P]=0)}function y(b,O,P,N,I,F,V){V===!0?i.vertexAttribIPointer(b,O,P,I,F):i.vertexAttribPointer(b,O,P,N,I,F)}function S(b,O,P,N){T();let I=N.attributes,F=P.getAttributes(),V=O.defaultAttributeValues;for(let G in F){let B=F[G];if(B.location>=0){let X=I[G];if(X===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){let z=X.normalized,ce=X.itemSize,we=e.get(X);if(we===void 0)continue;let q=we.buffer,Ae=we.type,Oe=we.bytesPerElement,Be=Ae===i.INT||Ae===i.UNSIGNED_INT||X.gpuType===kl;if(X.isInterleavedBufferAttribute){let ye=X.data,ze=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,wt=X.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let te=0;te<B.locationSize;te++)f(B.location+te,ye.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let te=0;te<B.locationSize;te++)x(B.location+te);i.bindBuffer(i.ARRAY_BUFFER,q);for(let te=0;te<B.locationSize;te++)y(B.location+te,ce/B.locationSize,Ae,z,ze*Oe,(wt+ce/B.locationSize*te)*Oe,Be)}else{if(X.isInstancedBufferAttribute){for(let ye=0;ye<B.locationSize;ye++)f(B.location+ye,X.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ye=0;ye<B.locationSize;ye++)x(B.location+ye);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ye=0;ye<B.locationSize;ye++)y(B.location+ye,ce/B.locationSize,Ae,z,ce*Oe,ce/B.locationSize*ye*Oe,Be)}}else if(V!==void 0){let z=V[G];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(B.location,z);break;case 3:i.vertexAttrib3fv(B.location,z);break;case 4:i.vertexAttrib4fv(B.location,z);break;default:i.vertexAttrib1fv(B.location,z)}}}}v()}function E(){A();for(let b in n){let O=n[b];for(let P in O){let N=O[P];for(let I in N){let F=N[I];for(let V in F)l(F[V].object),delete F[V];delete N[I]}}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let O=n[b.id];for(let P in O){let N=O[P];for(let I in N){let F=N[I];for(let V in F)l(F[V].object),delete F[V];delete N[I]}}delete n[b.id]}function g(b){for(let O in n){let P=n[O];for(let N in P){let I=P[N];if(I[b.id]===void 0)continue;let F=I[b.id];for(let V in F)l(F[V].object),delete F[V];delete I[b.id]}}}function p(b){for(let O in n){let P=n[O],N=b.isInstancedMesh===!0?b.id:0,I=P[N];if(I!==void 0){for(let F in I){let V=I[F];for(let G in V)l(V[G].object),delete V[G];delete I[F]}delete P[N],Object.keys(P).length===0&&delete n[O]}}}function A(){w(),a=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:p,releaseStatesOfProgram:g,initAttributes:T,enableAttribute:x,disableUnusedAttributes:v}}function R_(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,l){l!==0&&(i.drawArraysInstanced(n,c,u,l),t.update(u,n,l))}function o(c,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,l);let h=0;for(let m=0;m<l;m++)h+=u[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function C_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Wn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let p=g===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Gn&&g!==Nn&&!p&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",l=c(u);l!==u&&(Qe("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:E,samples:M}}function I_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Mi,o=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=l(d,h,0)},this.setState=function(d,h,m){let _=d.clippingPlanes,T=d.clipIntersection,x=d.clipShadows,f=i.get(d);if(!s||_===null||_.length===0||r&&!x)r?l(null):u();else{let v=r?0:n,y=v*4,S=f.clippingState||null;c.value=S,S=l(_,h,y,m);for(let E=0;E!==y;++E)S[E]=t[E];f.clippingState=S,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=v}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(d,h,m,_){let T=d!==null?d.length:0,x=null;if(T!==0){if(x=c.value,_!==!0||x===null){let f=m+T*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<f)&&(x=new Float32Array(f));for(let y=0,S=m;y!==T;++y,S+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(x,S),x[S+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}var ip=256,P_=3,L_=20,bp=256,Tp=16,N_=3,D_=new Z,U_=new je,Kr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ic(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=D_}=r,c=this._renderer;this._setSize(a);let u=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,m=c.autoClearDepth,_=c.autoClearStencil,T=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(e.background=c.getClearColor(U_));let x=new Vr(n,s,l);return x.position.copy(o),x.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=m,c.autoClearStencil=_,e.background=T,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ip,ho(e))}_fromTexture(e,t){e.mapping===ls||e.mapping===bs?this._setSize(e.image.length===0?ip:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pc(e,!1,!1),n=Math.log2(e)-P_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=F_(),this._integrationMaterial=O_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-N_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=B_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function F_(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bp}u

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
	`)}function O_(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function B_(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L_}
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
	`)}function z_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===$s||m===to)if(e.has(h)){let _=e.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let T=new mo(_.height);return T.fromEquirectangularTexture(i,h),e.set(h,T),h.addEventListener("dispose",u),o(T.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,_=m===$s||m===to,T=m===ls||m===bs;if(_||T){let x=t.get(h),f=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new Kr(i)),x=_?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let v=h.image;return _&&v&&v.height>0||T&&v&&c(v)?(n===null&&(n=new Kr(i)),x=_?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",l),x.texture):null}}}return h}function o(h,m){return m===$s?h.mapping=ls:m===to&&(h.mapping=bs),h}function c(h){let m=0,_=6;for(let T=0;T<_;T++)h[T]!==void 0&&m++;return m===_}function u(h){let m=h.target;m.removeEventListener("dispose",u);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function l(h){let m=h.target;m.removeEventListener("dispose",l);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function k_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function H_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(let x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let T=r.get(_);T&&(e.remove(T),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(_,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function l(_){let T=_.attributes;for(let x in T)e.update(T[x],i.ARRAY_BUFFER)}function d(_){let T=_.index,x=_.attributes.position,f=0;if(x===void 0)return;let v=T!==null?T.count:x.count-1,y=x.count>=65535?Ir:Cr,S=new y(Math.ceil(v/3)*6,1),E=S.array;if(T!==null){let g=T.array;f=T.version;for(let p=0,A=0;p<v;p+=3){let w=g[p+0],b=g[p+1],O=g[p+2];E[A++]=w,E[A++]=b,E[A++]=b,E[A++]=O,E[A++]=O,E[A++]=w}}else{f=x.version;for(let g=0,p=0;g<v;g+=3){let A=g+0,w=g+1,b=g+2;E[p++]=A,E[p++]=w,E[p++]=w,E[p++]=b,E[p++]=b,E[p++]=A}}S.version=f;let M=r.get(_);M&&e.remove(M),r.set(_,S)}function h(_){let T=r.get(_);if(T){let x=_.index;x!==null&&T.version<x.version&&d(_)}else d(_);return r.get(_)}function m(){for(let _ in s){let T=s[_].deref();T!==void 0&&c(T)}}return{get:u,update:l,getWireframeAttribute:h,dispose:m}}function V_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function u(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*a,m),t.update(h,n,m))}function l(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let T=0;for(let x=0;x<m;x++)T+=h[x];t.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=l}function G_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function W_(i,e,t){let n=new WeakMap,s=new Pt;function r(a,o,c){let u=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l!==void 0?l.length:0,h=n.get(o);if(h===void 0||h.count!==d){let A=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;m===!0&&(y=1),_===!0&&(y=2),T===!0&&(y=3);let S=o.attributes.position.count*y,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*E*4*d),g=new Vs(M,S,E,d);g.type=Nn,g.needsUpdate=!0;let p=y*4;for(let w=0;w<d;w++){let b=x[w],O=f[w],P=v[w],N=S*E*4*w;for(let I=0;I<b.count;I++){let F=I*p;m===!0&&(s.fromBufferAttribute(b,I),M[N+F+0]=s.x,M[N+F+1]=s.y,M[N+F+2]=s.z,M[N+F+3]=0),_===!0&&(s.fromBufferAttribute(O,I),M[N+F+4]=s.x,M[N+F+5]=s.y,M[N+F+6]=s.z,M[N+F+7]=0),T===!0&&(s.fromBufferAttribute(P,I),M[N+F+8]=s.x,M[N+F+9]=s.y,M[N+F+10]=s.z,M[N+F+11]=P.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new Ee(S,E)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let T=0;T<u.length;T++)m+=u[T];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function X_(i,e,t,n,s){let r=new WeakMap;function a(u){let l=s.render.frame,d=u.geometry,h=e.get(u,d);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){let m=u.skeleton;r.get(m)!==l&&(m.update(),r.set(m,l))}return h}function o(){r=new WeakMap}function c(u){let l=u.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}var q_={[Gu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[Xu]:"CINEON_TONE_MAPPING",[qu]:"ACES_FILMIC_TONE_MAPPING",[Zu]:"AGX_TONE_MAPPING",[Ku]:"NEUTRAL_TONE_MAPPING",[Yu]:"CUSTOM_TONE_MAPPING"};function Y_(i,e,t,n,s,r){let a=new Pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,u=null,l=new Rt;l.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new yt([0,2,0,0,2,0],2));let d=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Tt(l,d),m=new as(-1,1,1,-1,0,1),_=null,T=null,x=!1,f,v=null,y=[],S=!1,E=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),c!==null&&c.setSize(M,g);for(let p=0;p<y.length;p++){let A=y[p];A.setSize&&A.setSize(M,g)}},this.setEffects=function(M){y=M,S=y.length>0&&y[0].isRenderPass===!0;let g=a.width,p=a.height;y.length>0&&o===null&&(o=new Pn(g,p,{type:ei,depthBuffer:!1,stencilBuffer:!1}),c=new Pn(g,p,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&y.some(w=>w.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&u===null&&(u=new Ei(g,p),r===!0&&(u.format=zi,u.type=js)),a.dispose(),a.depthTexture=A?u:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let w=0;w<y.length;w++){let b=y[w];b.setSize&&b.setSize(g,p),A&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(M,g){if(x||M.toneMapping===hi&&y.length===0)return!1;if(v=g,g!==null){let p=g.width,A=g.height;(a.width!==p||a.height!==A)&&this.setSize(p,A)}return S===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=hi,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=f,x=!0;let g=performance.now(),p=(g-E)/1e3;E=g;let A=a,w=o;for(let b=0;b<y.length;b++){let O=y[b];O.enabled!==!1&&(O.render(M,w,A,p),O.needsSwap!==!1&&(A=w,w=w===o?c:o))}if(_!==M.outputColorSpace||T!==M.toneMapping){_=M.outputColorSpace,T=M.toneMapping,d.defines={},_t.getTransfer(_)===Dt&&(d.defines.SRGB_TRANSFER="");let b=q_[T];b&&(d.defines[b]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(v),M.render(h,m),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),l.dispose(),d.dispose()}}var Ep=new en,wp=new Ei(1,1),Ap=new Ca(1),Rp=new Vs,Cp=new pl,Ip=new Ra,sp=[],rp=[],ap=new Float32Array(16),op=new Float32Array(9),lp=new Float32Array(4);function $r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nc(i,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function j_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;lp.set(n),i.uniformMatrix2fv(this.addr,!1,lp),dn(t,n)}}function Q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;op.set(n),i.uniformMatrix3fv(this.addr,!1,op),dn(t,n)}}function ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;ap.set(n),i.uniformMatrix4fv(this.addr,!1,ap),dn(t,n)}}function ty(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function Dc(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dc(wp):r=Ep,t.setTexture2D(e||r,s)}function uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cp,s)}function hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dc(Ap):r=Ip,t.setTextureCube(e||r,s)}function dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rp,s)}function fy(i){switch(i){case 5126:return Z_;case 35664:return K_;case 35665:return J_;case 35666:return $_;case 35674:return j_;case 35675:return Q_;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return dy}}function py(i,e){i.uniform1fv(this.addr,e)}function my(i,e){let t=$r(e,this.size,2);i.uniform2fv(this.addr,t)}function gy(i,e){let t=$r(e,this.size,3);i.uniform3fv(this.addr,t)}function xy(i,e){let t=$r(e,this.size,4);i.uniform4fv(this.addr,t)}function _y(i,e){let t=$r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yy(i,e){let t=$r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vy(i,e){let t=$r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function My(i,e){i.uniform1iv(this.addr,e)}function Sy(i,e){i.uniform2iv(this.addr,e)}function by(i,e){i.uniform3iv(this.addr,e)}function Ty(i,e){i.uniform4iv(this.addr,e)}function Ey(i,e){i.uniform1uiv(this.addr,e)}function wy(i,e){i.uniform2uiv(this.addr,e)}function Ay(i,e){i.uniform3uiv(this.addr,e)}function Ry(i,e){i.uniform4uiv(this.addr,e)}function Cy(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Dc(wp):a=Ep;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Iy(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cp,r[a])}function Py(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Dc(Ap):a=Ip;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ly(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rp,r[a])}function Ny(i){switch(i){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return xy;case 35674:return _y;case 35675:return yy;case 35676:return vy;case 5124:case 35670:return My;case 35667:case 35671:return Sy;case 35668:case 35672:return by;case 35669:case 35673:return Ty;case 5125:return Ey;case 36294:return wy;case 36295:return Ay;case 36296:return Ry;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Ly}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fy(t.type)}},Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ny(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function cp(i,e){i.seq.push(e),i.map[e.id]=e}function Dy(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),a=xh.lastIndex,o=r[1],c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){cp(t,u===void 0?new vh(o,i,e):new Mh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Sh(o),cp(t,d)),t=d}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Dy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function up(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Uy=37297,Fy=0;function Oy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var hp=new lt;function By(i){_t._getMatrix(hp,_t.workingColorSpace,i);let e=`mat3( ${hp.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case ya:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Oy(i.getShaderSource(e),o)}else return r}function zy(i,e){let t=By(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ky={[Gu]:"Linear",[Wu]:"Reinhard",[Xu]:"Cineon",[qu]:"ACESFilmic",[Zu]:"AgX",[Ku]:"Neutral",[Yu]:"Custom"};function Hy(i,e){let t=ky[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cc=new Z;function Vy(){_t.getLuminanceCoefficients(Cc);let i=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function Wy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function po(i){return i!==""}function fp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(qy,Yy)}function Yy(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bh(t)}var Zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(i){return i.replace(Zy,Ky)}function Ky(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Jy={[Qa]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function $y(i){return Jy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jy={[bs]:"ENVMAP_MODE_REFRACTION"};function Qy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[Vu]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function nv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=$y(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Qy(t),d=tv(t),h=Gy(t),m=Wy(r),_=s.createProgram(),T,x,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(po).join(`
`),T.length>0&&(T+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(po).join(`
`),x.length>0&&(x+=`
`)):(T=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),x=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?pt.tonemapping_pars_fragment:"",t.toneMapping!==hi?Hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,zy("linearToOutputTexel",t.outputColorSpace),Vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),a=bh(a),a=fp(a,t),a=pp(a,t),o=bh(o),o=fp(o,t),o=pp(o,t),a=mp(a),o=mp(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,T=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,x=["#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=f+T+a,y=f+x+o,S=up(s,s.VERTEX_SHADER,v),E=up(s,s.FRAGMENT_SHADER,y);s.attachShader(_,S),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(w){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(E)||"",N=b.trim(),I=O.trim(),F=P.trim(),V=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,E);else{let B=dp(s,S,"vertex"),X=dp(s,E,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+B+`
`+X)}else N!==""?Qe("WebGLProgram: Program Info Log:",N):(I===""||F==="")&&(G=!1);G&&(w.diagnostics={runnable:V,programLog:N,vertexShader:{log:I,prefix:T},fragmentShader:{log:F,prefix:x}})}s.deleteShader(S),s.deleteShader(E),g=new Zr(s,_),p=Xy(s,_)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let p;this.getAttributes=function(){return p===void 0&&M(this),p};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,Uy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}var iv=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eh(e),t.set(e,n)),n}},Eh=class{constructor(e){this.id=iv++,this.code=e,this.usedTimes=0}};function sv(i){return i===Ts||i===oo||i===lo}function rv(i,e,t,n,s,r){let a=new Ma,o=new Th,c=new Set,u=[],l=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,p,A,w,b,O){let P=w.fog,N=b.geometry,I=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=e.get(g.envMap||I,F),G=h[g.type],B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&Qe("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,z=X!==void 0?X.length:0,ce=0;N.morphAttributes.position!==void 0&&(ce=1),N.morphAttributes.normal!==void 0&&(ce=2),N.morphAttributes.color!==void 0&&(ce=3);let we,q,Ae,Oe;if(G){let Ne=Vi[G];we=Ne.vertexShader,q=Ne.fragmentShader}else{we=g.vertexShader,q=g.fragmentShader;let Ne=o.getVertexShaderStage(g),ht=o.getFragmentShaderStage(g);o.update(g,Ne,ht),Ae=Ne.id,Oe=ht.id}let Be=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),ze=b.isInstancedMesh===!0,wt=b.isBatchedMesh===!0,te=!!g.map,_e=!!g.matcap,Fe=!!V,ee=Fe&&V.isPMREMTexture===!0,pe=!!g.aoMap,de=!!g.lightMap,Te=!!g.bumpMap&&g.wireframe===!1,ve=!!g.normalMap,nt=!!g.displacementMap,Ke=!!g.emissiveMap,dt=!!g.metalnessMap,ut=!!g.roughnessMap,He=g.anisotropy>0,W=g.clearcoat>0,st=g.diffuseRoughness>0,tt=g.dispersion>0,At=g.retroreflectivity>0,Me=g.iridescence>0,gt=g.sheen>0,Ue=g.transmission>0,rt=He&&!!g.anisotropyMap,U=W&&!!g.clearcoatMap,R=W&&!!g.clearcoatNormalMap,J=W&&!!g.clearcoatRoughnessMap,ue=st&&!!g.diffuseRoughnessMap,ae=Me&&!!g.iridescenceMap,me=Me&&!!g.iridescenceThicknessMap,Le=gt&&!!g.sheenColorMap,j=gt&&!!g.sheenRoughnessMap,re=!!g.specularMap,Se=!!g.specularColorMap,qe=!!g.specularIntensityMap,H=Ue&&!!g.transmissionMap,se=Ue&&!!g.thicknessMap,he=!!g.gradientMap,xe=!!g.alphaMap,Ce=g.alphaTest>0,Ie=!!g.alphaHash,Je=!!g.extensions,le=hi;g.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(le=i.toneMapping);let ct=ee?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ze={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:we,fragmentShader:q,defines:g.defines,customVertexShaderID:Ae,customFragmentShaderID:Oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:wt,batchingColor:wt&&b._colorsTexture!==null,instancing:ze,instancingColor:ze&&b.instanceColor!==null,instancingMorph:ze&&b.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:te,matcap:_e,envMap:Fe,envMapMode:Fe&&V.mapping,envMapPMREM:ee,envMapMaxLod:ee?ct.length-1:null,envMapSize:ee?ct[0].width:null,aoMap:pe,lightMap:de,bumpMap:Te,normalMap:ve,displacementMap:nt,emissiveMap:Ke,normalMapObjectSpace:ve&&g.normalMapType===Lf,normalMapTangentSpace:ve&&g.normalMapType===Ec,packedNormalMap:ve&&g.normalMapType===Ec&&sv(g.normalMap.format),metalnessMap:dt,roughnessMap:ut,anisotropy:He,anisotropyMap:rt,clearcoat:W,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:J,diffuseRoughness:st,diffuseRoughnessMap:ue,dispersion:tt,retroreflection:At,iridescence:Me,iridescenceMap:ae,iridescenceThicknessMap:me,sheen:gt,sheenColorMap:Le,sheenRoughnessMap:j,specularMap:re,specularColorMap:Se,specularIntensityMap:qe,transmission:Ue,transmissionMap:H,thicknessMap:se,gradientMap:he,opaque:g.transparent===!1&&g.blending===Wr&&g.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ce,alphaHash:Ie,combine:g.combine,mapUv:te&&m(g.map.channel),aoMapUv:pe&&m(g.aoMap.channel),lightMapUv:de&&m(g.lightMap.channel),bumpMapUv:Te&&m(g.bumpMap.channel),normalMapUv:ve&&m(g.normalMap.channel),displacementMapUv:nt&&m(g.displacementMap.channel),emissiveMapUv:Ke&&m(g.emissiveMap.channel),metalnessMapUv:dt&&m(g.metalnessMap.channel),roughnessMapUv:ut&&m(g.roughnessMap.channel),anisotropyMapUv:rt&&m(g.anisotropyMap.channel),clearcoatMapUv:U&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:R&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:me&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(g.sheenRoughnessMap.channel),specularMapUv:re&&m(g.specularMap.channel),specularColorMapUv:Se&&m(g.specularColorMap.channel),specularIntensityMapUv:qe&&m(g.specularIntensityMap.channel),transmissionMapUv:H&&m(g.transmissionMap.channel),thicknessMapUv:se&&m(g.thicknessMap.channel),alphaMapUv:xe&&m(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ve||He),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!N.attributes.uv&&(te||xe),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ce,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:te&&g.map.isVideoTexture===!0&&_t.getTransfer(g.map.colorSpace)===Dt,decodeVideoTextureEmissive:Ke&&g.emissiveMap.isVideoTexture===!0&&_t.getTransfer(g.emissiveMap.colorSpace)===Dt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Bt,flipSided:g.side===un,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Je&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&g.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function T(g){let p=[];if(g.shaderID?p.push(g.shaderID):(p.push(g.customVertexShaderID),p.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)p.push(A),p.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(x(p,g),f(p,g)),p.push(g.customProgramCacheKey),p.join()}function x(g,p){g.push(p.precision),g.push(p.outputColorSpace),g.push(p.envMapMode),g.push(p.envMapPMREM),g.push(p.envMapMaxLod),g.push(p.envMapSize),g.push(p.mapUv),g.push(p.alphaMapUv),g.push(p.lightMapUv),g.push(p.aoMapUv),g.push(p.bumpMapUv),g.push(p.normalMapUv),g.push(p.displacementMapUv),g.push(p.emissiveMapUv),g.push(p.metalnessMapUv),g.push(p.roughnessMapUv),g.push(p.anisotropyMapUv),g.push(p.clearcoatMapUv),g.push(p.clearcoatNormalMapUv),g.push(p.clearcoatRoughnessMapUv),g.push(p.diffuseRoughnessMapUv),g.push(p.iridescenceMapUv),g.push(p.iridescenceThicknessMapUv),g.push(p.sheenColorMapUv),g.push(p.sheenRoughnessMapUv),g.push(p.specularMapUv),g.push(p.specularColorMapUv),g.push(p.specularIntensityMapUv),g.push(p.transmissionMapUv),g.push(p.thicknessMapUv),g.push(p.combine),g.push(p.fogExp2),g.push(p.sizeAttenuation),g.push(p.morphTargetsCount),g.push(p.numSunLights),g.push(p.numDirLights),g.push(p.numPointLights),g.push(p.numSpotLights),g.push(p.numSpotLightMaps),g.push(p.numHemiLights),g.push(p.numRectAreaLights),g.push(p.numSunLightShadows),g.push(p.numDirLightShadows),g.push(p.numPointLightShadows),g.push(p.numSpotLightShadows),g.push(p.numSpotLightShadowsWithMaps),g.push(p.numLightProbeGrids),g.push(p.shadowMapType),g.push(p.toneMapping),g.push(p.numClippingPlanes),g.push(p.numClipIntersection),g.push(p.depthPacking)}function f(g,p){a.disableAll(),p.instancing&&a.enable(0),p.instancingColor&&a.enable(1),p.instancingMorph&&a.enable(2),p.matcap&&a.enable(3),p.envMap&&a.enable(4),p.normalMapObjectSpace&&a.enable(5),p.normalMapTangentSpace&&a.enable(6),p.clearcoat&&a.enable(7),p.iridescence&&a.enable(8),p.alphaTest&&a.enable(9),p.vertexColors&&a.enable(10),p.vertexAlphas&&a.enable(11),p.vertexUv1s&&a.enable(12),p.vertexUv2s&&a.enable(13),p.vertexUv3s&&a.enable(14),p.vertexTangents&&a.enable(15),p.anisotropy&&a.enable(16),p.alphaHash&&a.enable(17),p.batching&&a.enable(18),p.dispersion&&a.enable(19),p.retroreflection&&a.enable(24),p.diffuseRoughness&&a.enable(25),p.batchingColor&&a.enable(20),p.gradientMap&&a.enable(21),p.packedNormalMap&&a.enable(22),p.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),p.fog&&a.enable(0),p.useFog&&a.enable(1),p.flatShading&&a.enable(2),p.logarithmicDepthBuffer&&a.enable(3),p.reversedDepthBuffer&&a.enable(4),p.skinning&&a.enable(5),p.morphTargets&&a.enable(6),p.morphNormals&&a.enable(7),p.morphColors&&a.enable(8),p.premultipliedAlpha&&a.enable(9),p.shadowMapEnabled&&a.enable(10),p.doubleSided&&a.enable(11),p.flipSided&&a.enable(12),p.useDepthPacking&&a.enable(13),p.dithering&&a.enable(14),p.transmission&&a.enable(15),p.sheen&&a.enable(16),p.opaque&&a.enable(17),p.pointsUvs&&a.enable(18),p.decodeVideoTexture&&a.enable(19),p.decodeVideoTextureEmissive&&a.enable(20),p.alphaToCoverage&&a.enable(21),p.numLightProbeGrids>0&&a.enable(22),p.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let p=h[g.type],A;if(p){let w=Vi[p];A=Kf.clone(w.uniforms)}else A=g.uniforms;return A}function y(g,p){let A=l.get(p);return A!==void 0?++A.usedTimes:(A=new nv(i,p,g,s),u.push(A),l.set(p,A)),A}function S(g){if(--g.usedTimes===0){let p=u.indexOf(g);u[p]=u[u.length-1],u.pop(),l.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function M(){o.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:M}}function av(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ov(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _p(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,_,T,x,f){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:m,material:_,materialVariant:a(h),groupOrder:T,renderOrder:h.renderOrder,z:x,group:f},i[e]=v):(v.id=h.id,v.object=h,v.geometry=m,v.material=_,v.materialVariant=a(h),v.groupOrder=T,v.renderOrder=h.renderOrder,v.z=x,v.group=f),e++,v}function c(h,m,_,T,x,f,v){v.reversedDepth===!0&&(x=-x);let y=o(h,m,_,T,x,f);_.transmission>0?n.push(y):_.transparent===!0?s.push(y):t.push(y)}function u(h,m,_,T,x,f){let v=o(h,m,_,T,x,f);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function l(h,m){t.length>1&&t.sort(h||ov),n.length>1&&n.sort(m||xp),s.length>1&&s.sort(m||xp)}function d(){for(let h=e,m=i.length;h<m;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:u,finish:d,sort:l}}function lv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new _p,i.set(n,[a])):s>=r.length?(a=new _p,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function cv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new je};break;case"SpotLight":t={position:new Z,direction:new Z,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hv=0;function dv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fv(i){let e=new cv,t=uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new et,a=new et;function o(u){let l=0,d=0,h=0,m=0,_=0,T=0,x=0,f=0,v=0,y=0,S=0,E=0,M=0,g=0,p=0,A=0;u.sort(dv);for(let b=0,O=u.length;b<O;b++){let P=u[b],N=P.color,I=P.intensity,F=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ts?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)l+=N.r*I,d+=N.g*I,h+=N.b*I;else if(P.isSunLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[_]=X,n.sunShadowMap[_]=V;let z=B.getViewportCount();for(let ce=0;ce<z;ce++)n.sunShadowMatrix[T+ce]=B.getMatrix(ce),n.sunShadowCascade[T+ce]=B._cascadeData[ce];T+=z,_++}n.sun[m]=G,m++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,n.directionalShadow[x]=X,n.directionalShadowMap[x]=V,n.directionalShadowMatrix[x]=P.shadow.matrix,E++}n.directional[x]=G,x++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(N).multiplyScalar(I),G.distance=F,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;let B=P.shadow;if(P.map&&(n.spotLightMap[p]=P.map,p++,B.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=B.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=V,g++}v++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(N).multiplyScalar(I),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=G,y++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let B=P.shadow,X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,n.pointShadow[f]=X,n.pointShadowMap[f]=V,n.pointShadowMatrix[f]=P.shadow.matrix,M++}n.point[f]=G,f++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(I),G.groundColor.copy(P.groundColor).multiplyScalar(I),n.hemi[S]=G,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=d,n.ambient[2]=h;let w=n.hash;(w.sunLength!==m||w.directionalLength!==x||w.pointLength!==f||w.spotLength!==v||w.rectAreaLength!==y||w.hemiLength!==S||w.numSunShadows!==_||w.numDirectionalShadows!==E||w.numPointShadows!==M||w.numSpotShadows!==g||w.numSpotMaps!==p)&&(n.sun.length=m,n.directional.length=x,n.spot.length=v,n.rectArea.length=y,n.point.length=f,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+p-A,n.spotLightMap.length=p,n.numSpotLightShadowsWithMaps=A,w.sunLength=m,w.directionalLength=x,w.pointLength=f,w.spotLength=v,w.rectAreaLength=y,w.hemiLength=S,w.numSunShadows=_,w.numDirectionalShadows=E,w.numPointShadows=M,w.numSpotShadows=g,w.numSpotMaps=p,n.version=hv++)}function c(u,l){let d=0,h=0,m=0,_=0,T=0,x=0,f=l.matrixWorldInverse;for(let v=0,y=u.length;v<y;v++){let S=u[v];if(S.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),d++}else if(S.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),h++}else if(S.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),_++}else if(S.isRectAreaLight){let E=n.rectArea[T];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),T++}else if(S.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),m++}else if(S.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),x++}}}return{setup:o,setupView:c,state:n}}function yp(i){let e=new fv(i),t=[],n=[],s=[];function r(d){l.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function u(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function pv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yp(i),e.set(s,[o])):r>=a.length?(o=new yp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
}`,xv=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],_v=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],vp=new et,fo=new Z,_h=new Z;function yv(i,e,t){let n=new Ms,s=new Ee,r=new Ee,a=new Pt,o=new wl,c=new Al,u={},l=t.maxTextureSize,d={[Vn]:un,[un]:Vn,[Bt]:Bt},h=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let _=new Rt;_.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Tt(_,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let f=this.type;this.render=function(M,g,p){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===cf&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ks),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=f!==this.type;P&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(I=>I.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,I=M.length;N<I;N++){let F=M[N],V=F.shadow;if(V===void 0){Qe("WebGLShadowMap:",F,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let G=V.getFrameExtents();s.multiply(G),r.copy(V.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/G.x),s.x=r.x*G.x,V.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/G.y),s.y=r.y*G.y,V.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=B,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Gr){if(F.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Pn(s.x,s.y,{format:Ts,type:ei,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),V.map.texture.name=F.name+".shadowMap",V.map.depthTexture=new Ei(s.x,s.y,Nn),V.map.depthTexture.name=F.name+".shadowMapDepth",V.map.depthTexture.format=Ui,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut}else F.isPointLight?(V.map=new mo(s.x),V.map.depthTexture=new Ca(s.x,Qn)):(V.map=new Pn(s.x,s.y),V.map.depthTexture=new Ei(s.x,s.y,Qn)),V.map.depthTexture.name=F.name+".shadowMap",V.map.depthTexture.format=Ui,this.type===Qa?(V.map.depthTexture.compareFunction=B?rh:uo,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let X=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();F.isPointLight!==!0&&V.updateMatrices(F,p);let z=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:p.layers;for(let ce=0;ce<X;ce++){let we=V.getCamera(ce);if(F.isPointLight){let q=V.camera,Ae=V.matrix,Oe=F.distance||q.far;Oe!==q.far&&(q.far=Oe,q.updateProjectionMatrix()),fo.setFromMatrixPosition(F.matrixWorld),q.position.copy(fo),_h.copy(q.position),_h.add(xv[ce]),q.up.copy(_v[ce]),q.lookAt(_h),q.updateMatrixWorld(),Ae.makeTranslation(-fo.x,-fo.y,-fo.z),vp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(vp,q.coordinateSystem,q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(V.map),i.clear());let q=V.getViewport(ce);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),O.viewport(a)}n=V.getFrustum(ce),S(g,p,we,F,z,this.type)}V.isPointLightShadow!==!0&&this.type===Gr&&v(V,p),V.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(A,w,b)};function v(M,g){let p=e.update(T);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Pn(s.x,s.y,{format:Ts,type:ei}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,p,h,T,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,p,m,T,null)}function y(M,g,p,A){let w=null,b=p.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(b!==void 0)w=b;else if(w=p.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=w.uuid,P=g.uuid,N=u[O];N===void 0&&(N={},u[O]=N);let I=N[P];I===void 0&&(I=w.clone(),N[P]=I,g.addEventListener("dispose",E)),w=I}if(w.visible=g.visible,w.wireframe=g.wireframe,A===Gr?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:d[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,p.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=i.properties.get(w);O.light=p}return w}function S(M,g,p,A,w,b){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Gr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,M.matrixWorld);let N=e.update(M),I=M.material;if(Array.isArray(I)){let F=N.groups;for(let V=0,G=F.length;V<G;V++){let B=F[V],X=I[B.materialIndex];if(X&&X.visible){let z=y(M,X,A,b);M.onBeforeShadow(i,M,g,p,N,z,B),i.renderBufferDirect(p,null,N,z,M,B),M.onAfterShadow(i,M,g,p,N,z,B)}}}else if(I.visible){let F=y(M,I,A,b);M.onBeforeShadow(i,M,g,p,N,F,null),i.renderBufferDirect(p,null,N,F,M,null),M.onAfterShadow(i,M,g,p,N,F,null)}}let P=M.children;for(let N=0,I=P.length;N<I;N++)S(P[N],g,p,A,w,b)}function E(M){M.target.removeEventListener("dispose",E);for(let p in u){let A=u[p],w=M.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function vv(i,e){function t(){let H=!1,se=new Pt,he=null,xe=new Pt(0,0,0,0);return{setMask:function(Ce){he!==Ce&&!H&&(i.colorMask(Ce,Ce,Ce,Ce),he=Ce)},setLocked:function(Ce){H=Ce},setClear:function(Ce,Ie,Je,le,ct){ct===!0&&(Ce*=le,Ie*=le,Je*=le),se.set(Ce,Ie,Je,le),xe.equals(se)===!1&&(i.clearColor(Ce,Ie,Je,le),xe.copy(se))},reset:function(){H=!1,he=null,xe.set(-1,0,0,0)}}}function n(){let H=!1,se=!1,he=null,xe=null,Ce=null;return{setReversed:function(Ie){if(se!==Ie){let Je=e.get("EXT_clip_control");Ie?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),se=Ie;let le=Ce;Ce=null,this.setClear(le)}},getReversed:function(){return se},setTest:function(Ie){Ie?ye(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(Ie){he!==Ie&&!H&&(i.depthMask(Ie),he=Ie)},setFunc:function(Ie){if(se&&(Ie=Gf[Ie]),xe!==Ie){switch(Ie){case rl:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Ie}},setLocked:function(Ie){H=Ie},setClear:function(Ie){Ce!==Ie&&(Ce=Ie,se&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){H=!1,he=null,xe=null,Ce=null,se=!1}}}function s(){let H=!1,se=null,he=null,xe=null,Ce=null,Ie=null,Je=null,le=null,ct=null;return{setTest:function(Ze){H||(Ze?ye(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Ze){se!==Ze&&!H&&(i.stencilMask(Ze),se=Ze)},setFunc:function(Ze,Ne,ht){(he!==Ze||xe!==Ne||Ce!==ht)&&(i.stencilFunc(Ze,Ne,ht),he=Ze,xe=Ne,Ce=ht)},setOp:function(Ze,Ne,ht){(Ie!==Ze||Je!==Ne||le!==ht)&&(i.stencilOp(Ze,Ne,ht),Ie=Ze,Je=Ne,le=ht)},setLocked:function(Ze){H=Ze},setClear:function(Ze){ct!==Ze&&(i.clearStencil(Ze),ct=Ze)},reset:function(){H=!1,se=null,he=null,xe=null,Ce=null,Ie=null,Je=null,le=null,ct=null}}}let r=new t,a=new n,o=new s,c={},u=new WeakMap,l={},d={},h={},m=new WeakMap,_=[],T=null,x=!1,f=null,v=null,y=null,S=null,E=null,M=null,g=null,p=new je(0,0,0),A=0,w=!1,b=null,O=null,P=null,N=null,I=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=G>=2);let X=null,z={},ce=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),q=new Pt().fromArray(ce),Ae=new Pt().fromArray(we);function Oe(H,se,he,xe){let Ce=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(H,Ie),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<he;Je++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(se+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Ie}let Be={};Be[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),a.setFunc(Sr),ve(!1),nt(Ou),ye(i.CULL_FACE),de(Ks);function ye(H){l[H]!==!0&&(i.enable(H),l[H]=!0)}function ze(H){l[H]!==!1&&(i.disable(H),l[H]=!1)}function wt(H,se){return H===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===se&&h[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),h[i.DRAW_FRAMEBUFFER]=se,h[i.READ_FRAMEBUFFER]=se,!0):h[H]===se?!1:(i.bindFramebuffer(H,se),h[H]=se,!0)}function te(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),h[H]||null}function _e(H,se){let he=_,xe=!1;if(H){he=m.get(se),he===void 0&&(he=[],m.set(se,he));let Ce=H.textures;if(he.length!==Ce.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,Je=Ce.length;Ie<Je;Ie++)he[Ie]=i.COLOR_ATTACHMENT0+Ie;he.length=Ce.length,xe=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,xe=!0);xe&&i.drawBuffers(he)}function Fe(H){return T!==H?(i.useProgram(H),T=H,!0):!1}let ee={[Js]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};ee[df]=i.MIN,ee[ff]=i.MAX;let pe={[pf]:i.ZERO,[Bl]:i.ONE,[mf]:i.SRC_COLOR,[Hu]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[xf]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function de(H,se,he,xe,Ce,Ie,Je,le,ct,Ze){if(H===Ks){x===!0&&(ze(i.BLEND),x=!1);return}if(x===!1&&(ye(i.BLEND),x=!0),H!==Ol){if(H!==f||Ze!==w){if((v!==Js||E!==Js)&&(i.blendEquation(i.FUNC_ADD),v=Js,E=Js),Ze)switch(H){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bu:i.blendFunc(i.ONE,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ku:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",H);break}else switch(H){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zu:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ku:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",H);break}y=null,S=null,M=null,g=null,p.set(0,0,0),A=0,f=H,w=Ze}return}Ce=Ce||se,Ie=Ie||he,Je=Je||xe,(se!==v||Ce!==E)&&(i.blendEquationSeparate(ee[se],ee[Ce]),v=se,E=Ce),(he!==y||xe!==S||Ie!==M||Je!==g)&&(i.blendFuncSeparate(pe[he],pe[xe],pe[Ie],pe[Je]),y=he,S=xe,M=Ie,g=Je),(le.equals(p)===!1||ct!==A)&&(i.blendColor(le.r,le.g,le.b,ct),p.copy(le),A=ct),f=H,w=!1}function Te(H,se){H.side===Bt?ze(i.CULL_FACE):ye(i.CULL_FACE);let he=H.side===un;se&&(he=!he),ve(he),H.blending===Wr&&H.transparent===!1?de(Ks):de(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let xe=H.stencilWrite;o.setTest(xe),xe&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),dt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function nt(H){H!==of?(ye(i.CULL_FACE),H!==O&&(H===Ou?i.cullFace(i.BACK):H===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),O=H}function Ke(H){H!==P&&(V&&i.lineWidth(H),P=H)}function dt(H,se,he){H?(ye(i.POLYGON_OFFSET_FILL),(N!==se||I!==he)&&(N=se,I=he,a.getReversed()&&(se=-se,he=-he),i.polygonOffset(se,he))):ze(i.POLYGON_OFFSET_FILL)}function ut(H){H?ye(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function He(H){H===void 0&&(H=i.TEXTURE0+F-1),X!==H&&(i.activeTexture(H),X=H)}function W(H,se,he){he===void 0&&(X===null?he=i.TEXTURE0+F-1:he=X);let xe=z[he];xe===void 0&&(xe={type:void 0,texture:void 0},z[he]=xe),(xe.type!==H||xe.texture!==se)&&(X!==he&&(i.activeTexture(he),X=he),i.bindTexture(H,se||Be[H]),xe.type=H,xe.texture=se)}function st(){let H=z[X];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function Me(){try{i.texSubImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function gt(){try{i.texSubImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function U(){try{i.texStorage2D(...arguments)}catch(H){at("WebGLState:",H)}}function R(){try{i.texStorage3D(...arguments)}catch(H){at("WebGLState:",H)}}function J(){try{i.texImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function ue(){try{i.texImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function ae(H){return d[H]!==void 0?d[H]:i.getParameter(H)}function me(H,se){d[H]!==se&&(i.pixelStorei(H,se),d[H]=se)}function Le(H){q.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),q.copy(H))}function j(H){Ae.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Ae.copy(H))}function re(H,se){let he=u.get(se);he===void 0&&(he=new WeakMap,u.set(se,he));let xe=he.get(H);xe===void 0&&(xe=i.getUniformBlockIndex(se,H.name),i.uniformBlockBinding(se,xe,xe),he.set(H,xe))}function Se(H,se,he){let Ce=u.get(se).get(H);c[Ce]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,he),c[Ce]=he)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},d={},X=null,z={},h={},c={},m=new WeakMap,_=[],T=null,x=!1,f=null,v=null,y=null,S=null,E=null,M=null,g=null,p=new je(0,0,0),A=0,w=!1,b=null,O=null,P=null,N=null,I=null,q.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:ze,bindFramebuffer:wt,getBoundFramebuffer:te,drawBuffers:_e,useProgram:Fe,setBlending:de,setMaterial:Te,setFlipSided:ve,setCullFace:nt,setLineWidth:Ke,setPolygonOffset:dt,setScissorTest:ut,activeTexture:He,bindTexture:W,unbindTexture:st,compressedTexImage2D:tt,compressedTexImage3D:At,texImage2D:J,texImage3D:ue,pixelStorei:me,getParameter:ae,updateUBOMapping:re,uniformBlockBinding:Se,texStorage2D:U,texStorage3D:R,texSubImage2D:Me,texSubImage3D:gt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:rt,scissor:Le,viewport:j,reset:qe}}function Mv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ee,l=new WeakMap,d=new Set,h,m=new WeakMap,_=new Set,T=new FinalizationRegistry(U=>_.delete(U)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(U,R){return x?new OffscreenCanvas(U,R):Er("canvas")}function v(U,R,J){let ue=1,ae=rt(U);if((ae.width>J||ae.height>J)&&(ue=J/Math.max(ae.width,ae.height)),ue<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let me=Math.floor(ue*ae.width),Le=Math.floor(ue*ae.height);h===void 0&&(h=f(me,Le));let j=R?f(me,Le):h;return j.width=me,j.height=Le,j.getContext("2d").drawImage(U,0,0,me,Le),Qe("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+me+"x"+Le+")."),j}else return"data"in U&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),U;return U}function y(U){return U.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function S(U){i.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(U,R,J,ue,ae,me=!1){if(U!==null){if(i[U]!==void 0)return i[U];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Le;ue&&(Le=e.get("EXT_texture_norm16"),Le||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=R;if(R===i.RED&&(J===i.FLOAT&&(j=i.R32F),J===i.HALF_FLOAT&&(j=i.R16F),J===i.UNSIGNED_BYTE&&(j=i.R8),J===i.UNSIGNED_SHORT&&Le&&(j=Le.R16_EXT),J===i.SHORT&&Le&&(j=Le.R16_SNORM_EXT)),R===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(j=i.R8UI),J===i.UNSIGNED_SHORT&&(j=i.R16UI),J===i.UNSIGNED_INT&&(j=i.R32UI),J===i.BYTE&&(j=i.R8I),J===i.SHORT&&(j=i.R16I),J===i.INT&&(j=i.R32I)),R===i.RG&&(J===i.FLOAT&&(j=i.RG32F),J===i.HALF_FLOAT&&(j=i.RG16F),J===i.UNSIGNED_BYTE&&(j=i.RG8),J===i.UNSIGNED_SHORT&&Le&&(j=Le.RG16_EXT),J===i.SHORT&&Le&&(j=Le.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(j=i.RG8UI),J===i.UNSIGNED_SHORT&&(j=i.RG16UI),J===i.UNSIGNED_INT&&(j=i.RG32UI),J===i.BYTE&&(j=i.RG8I),J===i.SHORT&&(j=i.RG16I),J===i.INT&&(j=i.RG32I)),R===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(j=i.RGB8UI),J===i.UNSIGNED_SHORT&&(j=i.RGB16UI),J===i.UNSIGNED_INT&&(j=i.RGB32UI),J===i.BYTE&&(j=i.RGB8I),J===i.SHORT&&(j=i.RGB16I),J===i.INT&&(j=i.RGB32I)),R===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),J===i.UNSIGNED_INT&&(j=i.RGBA32UI),J===i.BYTE&&(j=i.RGBA8I),J===i.SHORT&&(j=i.RGBA16I),J===i.INT&&(j=i.RGBA32I)),R===i.RGB&&(J===i.UNSIGNED_SHORT&&Le&&(j=Le.RGB16_EXT),J===i.SHORT&&Le&&(j=Le.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),R===i.RGBA){let re=me?ya:_t.getTransfer(ae);J===i.FLOAT&&(j=i.RGBA32F),J===i.HALF_FLOAT&&(j=i.RGBA16F),J===i.UNSIGNED_BYTE&&(j=re===Dt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Le&&(j=Le.RGBA16_EXT),J===i.SHORT&&Le&&(j=Le.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(U,R){let J;return U?R===null||R===Qn||R===js?J=i.DEPTH24_STENCIL8:R===Nn?J=i.DEPTH32F_STENCIL8:R===qr&&(J=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Qn||R===js?J=i.DEPTH_COMPONENT24:R===Nn?J=i.DEPTH_COMPONENT32F:R===qr&&(J=i.DEPTH_COMPONENT16),J}function p(U,R){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ut&&U.minFilter!==Gt?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function A(U){let R=new WeakRef(U);n.get(U).__ref=R,_.add(R),T.register(U,R,R)}function w(U){let R=n.get(U).__ref;R!==void 0&&(_.delete(R),T.unregister(R))}function b(U){P(U.target)}function O(U){N(U.target)}function P(U){U.removeEventListener("dispose",b),w(U),F(U),U.isVideoTexture&&l.delete(U),U.isHTMLTexture&&d.delete(U)}function N(U){U.removeEventListener("dispose",O),w(U),G(U)}function I(){for(let U of _){let R=U.deref();R!==void 0&&(R.isRenderTarget===!0?N(R):P(R))}_.clear(),d.clear()}function F(U){let R=n.get(U);if(R.__webglInit===void 0)return;let J=U.source,ue=m.get(J);if(ue){let ae=ue[R.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&V(U),Object.keys(ue).length===0&&m.delete(J)}n.remove(U)}function V(U){let R=n.get(U);i.deleteTexture(R.__webglTexture);let J=U.source,ue=m.get(J);delete ue[R.__cacheKey],a.memory.textures--}function G(U){let R=n.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();let J=U.depthTexture;if(J&&J.renderTarget===U&&P(J),U.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(R.__webglFramebuffer[ae]))for(let me=0;me<R.__webglFramebuffer[ae].length;me++)i.deleteFramebuffer(R.__webglFramebuffer[ae][me]);else i.deleteFramebuffer(R.__webglFramebuffer[ae]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ae])}else{if(Array.isArray(R.__webglFramebuffer))for(let ae=0;ae<R.__webglFramebuffer.length;ae++)i.deleteFramebuffer(R.__webglFramebuffer[ae]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ae=0;ae<R.__webglColorRenderbuffer.length;ae++)R.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ae]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ue=U.textures;for(let ae=0,me=ue.length;ae<me;ae++){let Le=n.get(ue[ae]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(ue[ae])}n.remove(U)}let B=0;function X(){B=0}function z(){return B}function ce(U){B=U}function we(){let U=B;return U>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,U}function q(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function Ae(U,R){let J=n.get(U);if(U.isVideoTexture&&gt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){let ue=U.image;if(ue===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{de(J,U,R);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+R)}function Oe(U,R){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){de(J,U,R);return}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+R)}function Be(U,R){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){de(J,U,R);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+R)}function ye(U,R){let J=n.get(U);if(U.version>0&&J.__version!==U.version){Te(J,U,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+R)}let ze={[ci]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[br]:i.MIRRORED_REPEAT},wt={[Ut]:i.NEAREST,[Xr]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[zl]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},te={[Df]:i.NEVER,[ah]:i.ALWAYS,[Uf]:i.LESS,[uo]:i.LEQUAL,[Ff]:i.EQUAL,[rh]:i.GEQUAL,[Of]:i.GREATER,[Bf]:i.NOTEQUAL};function _e(U,R){let J=R.magFilter,ue=R.minFilter;if(R.type===Nn&&R.format!==Ui&&R.format!==zi&&e.has("OES_texture_float_linear")===!1&&((J!==Ut||ue!==Ut&&ue!==Xr)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ut,ue=ue!==Ut&&ue!==Gt&&R.mipmaps.length>0?Xr:Ut),i.texParameteri(U,i.TEXTURE_WRAP_S,ze[R.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ze[R.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ze[R.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,wt[J]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,wt[ue]),R.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,te[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ut||R.minFilter!==no&&R.minFilter!==di||R.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Fe(U,R){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",b),A(R));let ue=R.source,ae=m.get(ue);ae===void 0&&(ae={},m.set(ue,ae));let me=q(R);if(me!==U.__cacheKey){ae[me]===void 0&&(ae[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ae[me].usedTimes++;let Le=ae[U.__cacheKey];Le!==void 0&&(ae[U.__cacheKey].usedTimes--,Le.usedTimes===0&&V(R)),U.__cacheKey=me,U.__webglTexture=ae[me].texture}return J}function ee(U,R,J){return Math.floor(Math.floor(U/J)/R)}function pe(U,R,J,ue){let me=U.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,J,ue,R.data);else{me.sort((qe,H)=>qe.start-H.start);let Le=0;for(let qe=1;qe<me.length;qe++){let H=me[Le],se=me[qe],he=H.start+H.count,xe=ee(se.start,R.width,4),Ce=ee(H.start,R.width,4);se.start<=he+1&&xe===Ce&&ee(se.start+se.count-1,R.width,4)===xe?H.count=Math.max(H.count,se.start+se.count-H.start):(++Le,me[Le]=se)}me.length=Le+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let qe=0,H=me.length;qe<H;qe++){let se=me[qe],he=Math.floor(se.start/4),xe=Math.ceil(se.count/4),Ce=he%R.width,Ie=Math.floor(he/R.width),Je=xe,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Ie,Je,le,J,ue,R.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function de(U,R,J){let ue=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ue=i.TEXTURE_3D);let ae=Fe(U,R),me=R.source;t.bindTexture(ue,U.__webglTexture,i.TEXTURE0+J);let Le=n.get(me);if(me.version!==Le.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let le=_t.getPrimaries(_t.workingColorSpace),ct=R.colorSpace===cs?null:_t.getPrimaries(R.colorSpace),Ze=R.colorSpace===cs||le===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let re=v(R.image,!1,s.maxTextureSize);re=Ue(R,re);let Se=r.convert(R.format,R.colorSpace),qe=r.convert(R.type),H=M(R.internalFormat,Se,qe,R.normalized,R.colorSpace,R.isVideoTexture);_e(ue,R);let se,he=R.mipmaps,xe=R.isVideoTexture!==!0,Ce=Le.__version===void 0||ae===!0,Ie=me.dataReady,Je=p(R,re);if(R.isDepthTexture)H=g(R.format===zi,R.type),Ce&&(xe?t.texStorage2D(i.TEXTURE_2D,1,H,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,H,re.width,re.height,0,Se,qe,null));else if(R.isDataTexture)if(he.length>0){xe&&Ce&&t.texStorage2D(i.TEXTURE_2D,Je,H,he[0].width,he[0].height);for(let le=0,ct=he.length;le<ct;le++)se=he[le],xe?Ie&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,se.width,se.height,Se,qe,se.data):t.texImage2D(i.TEXTURE_2D,le,H,se.width,se.height,0,Se,qe,se.data);R.generateMipmaps=!1}else xe?(Ce&&t.texStorage2D(i.TEXTURE_2D,Je,H,re.width,re.height),Ie&&pe(R,re,Se,qe)):t.texImage2D(i.TEXTURE_2D,0,H,re.width,re.height,0,Se,qe,re.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){xe&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,H,he[0].width,he[0].height,re.depth);for(let le=0,ct=he.length;le<ct;le++)if(se=he[le],R.format!==Wn)if(Se!==null)if(xe){if(Ie)if(R.layerUpdates.size>0){let Ze=gh(se.width,se.height,R.format,R.type);for(let Ne of R.layerUpdates){let ht=se.data.subarray(Ne*Ze/se.data.BYTES_PER_ELEMENT,(Ne+1)*Ze/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ne,se.width,se.height,1,Se,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,se.width,se.height,re.depth,Se,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,H,se.width,se.height,re.depth,0,se.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,se.width,se.height,re.depth,Se,qe,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,H,se.width,se.height,re.depth,0,Se,qe,se.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{xe&&Ce&&t.texStorage2D(i.TEXTURE_2D,Je,H,he[0].width,he[0].height);for(let le=0,ct=he.length;le<ct;le++)se=he[le],R.format!==Wn?Se!==null?xe?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,se.width,se.height,Se,se.data):t.compressedTexImage2D(i.TEXTURE_2D,le,H,se.width,se.height,0,se.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ie&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,se.width,se.height,Se,qe,se.data):t.texImage2D(i.TEXTURE_2D,le,H,se.width,se.height,0,Se,qe,se.data)}else if(R.isDataArrayTexture)if(xe){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,H,re.width,re.height,re.depth),Ie)if(R.layerUpdates.size>0){let le=gh(re.width,re.height,R.format,R.type);for(let ct of R.layerUpdates){let Ze=re.data.subarray(ct*le/re.data.BYTES_PER_ELEMENT,(ct+1)*le/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,re.width,re.height,1,Se,qe,Ze)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,qe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,H,re.width,re.height,re.depth,0,Se,qe,re.data);else if(R.isData3DTexture)xe?(Ce&&t.texStorage3D(i.TEXTURE_3D,Je,H,re.width,re.height,re.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,qe,re.data)):t.texImage3D(i.TEXTURE_3D,0,H,re.width,re.height,re.depth,0,Se,qe,re.data);else if(R.isFramebufferTexture){if(Ce)if(xe)t.texStorage2D(i.TEXTURE_2D,Je,H,re.width,re.height);else{let le=re.width,ct=re.height;for(let Ze=0;Ze<Je;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,H,le,ct,0,Se,qe,null),le>>=1,ct>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==le){le.appendChild(re),d.add(R),le.onpaint=ht=>{let Zt=ht.changedElements;for(let Rn of d)Zt.includes(Rn.image)&&(Rn.needsUpdate=!0)},le.requestPaint();return}let ct;try{ct=le.getElementImageDefaultSize(re)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;le.requestPaint();return}let Ze=Math.ceil(ct.width),Ne=Math.ceil(ct.height);if(Ze===0||Ne===0)return;(Ce||U.__width!==Ze||U.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ze,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Ze,U.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:Ze,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(xe&&Ce){let le=rt(he[0]);t.texStorage2D(i.TEXTURE_2D,Je,H,le.width,le.height)}for(let le=0,ct=he.length;le<ct;le++)se=he[le],xe?Ie&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se,qe,se):t.texImage2D(i.TEXTURE_2D,le,H,Se,qe,se);R.generateMipmaps=!1}else if(xe){if(Ce){let le=rt(re);t.texStorage2D(i.TEXTURE_2D,Je,H,le.width,le.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,qe,re)}else t.texImage2D(i.TEXTURE_2D,0,H,Se,qe,re);y(R)&&R.mipmapsAutoUpdate===!0&&S(ue),Le.__version=me.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Te(U,R,J){if(R.image.length!==6)return;let ue=Fe(U,R),ae=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+J);let me=n.get(ae);if(ae.version!==me.__version||ue===!0){t.activeTexture(i.TEXTURE0+J);let Le=_t.getPrimaries(_t.workingColorSpace),j=R.colorSpace===cs?null:_t.getPrimaries(R.colorSpace),re=R.colorSpace===cs||Le===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Se=R.isCompressedTexture||R.image[0].isCompressedTexture,qe=R.image[0]&&R.image[0].isDataTexture,H=[];for(let Ne=0;Ne<6;Ne++)!Se&&!qe?H[Ne]=v(R.image[Ne],!0,s.maxCubemapSize):H[Ne]=qe?R.image[Ne].image:R.image[Ne],H[Ne]=Ue(R,H[Ne]);let se=H[0],he=r.convert(R.format,R.colorSpace),xe=r.convert(R.type),Ce=M(R.internalFormat,he,xe,R.normalized,R.colorSpace),Ie=R.isVideoTexture!==!0,Je=me.__version===void 0||ue===!0,le=ae.dataReady,ct=p(R,se);_e(i.TEXTURE_CUBE_MAP,R);let Ze;if(R.isDepthTexture){if(Ce=g(R.format===zi,R.type),Je)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,se.width,se.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ce,se.width,se.height,0,he,xe,null)}else if(Se){Ie&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ce,se.width,se.height);for(let Ne=0;Ne<6;Ne++){Ze=H[Ne].mipmaps;for(let ht=0;ht<Ze.length;ht++){let Zt=Ze[ht];R.format!==Wn?he!==null?Ie?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,0,0,Zt.width,Zt.height,he,Zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,Ce,Zt.width,Zt.height,0,Zt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,0,0,Zt.width,Zt.height,he,xe,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,Ce,Zt.width,Zt.height,0,he,xe,Zt.data)}}}else{if(Ze=R.mipmaps,Ie&&Je){Ze.length>0&&ct++;let Ne=rt(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ce,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(qe){Ie?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,H[Ne].width,H[Ne].height,he,xe,H[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ce,H[Ne].width,H[Ne].height,0,he,xe,H[Ne].data);for(let ht=0;ht<Ze.length;ht++){let Rn=Ze[ht].image[Ne].image;Ie?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,0,0,Rn.width,Rn.height,he,xe,Rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,Ce,Rn.width,Rn.height,0,he,xe,Rn.data)}}else{Ie?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,he,xe,H[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ce,he,xe,H[Ne]);for(let ht=0;ht<Ze.length;ht++){let Zt=Ze[ht];Ie?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,0,0,he,xe,Zt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,Ce,he,xe,Zt.image[Ne])}}}y(R)&&R.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),me.__version=ae.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function ve(U,R,J,ue,ae,me){let Le=r.convert(J.format,J.colorSpace),j=r.convert(J.type),re=M(J.internalFormat,Le,j,J.normalized,J.colorSpace),Se=n.get(R),qe=n.get(J);if(qe.__renderTarget=R,!Se.__hasExternalTextures){let H=Math.max(1,R.width>>me),se=Math.max(1,R.height>>me);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,me,re,H,se,R.depth,0,Le,j,null):t.texImage2D(ae,me,re,H,se,0,Le,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Me(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ae,qe.__webglTexture,0,At(R)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ae,qe.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(U,R,J){if(i.bindRenderbuffer(i.RENDERBUFFER,U),R.depthBuffer){let ue=R.depthTexture,ae=ue&&ue.isDepthTexture?ue.type:null,me=g(R.stencilBuffer,ae),Le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(R),me,R.width,R.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(R),me,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,U)}else{let ue=R.textures;for(let ae=0;ae<ue.length;ae++){let me=ue[ae],Le=r.convert(me.format,me.colorSpace),j=r.convert(me.type),re=M(me.internalFormat,Le,j,me.normalized,me.colorSpace);Me(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(R),re,R.width,R.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(R),re,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,re,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(U,R,J){let ue=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(R.depthTexture);ae.__renderTarget=R;let me=ue?R.depthTexture.image[0]:R.depthTexture.image;(!ae.__webglTexture||me.width!==R.width||me.height!==R.height)&&(me.width=R.width,me.height=R.height,R.depthTexture.needsUpdate=!0),ue?ye(R.depthTexture,0):Ae(R.depthTexture,0);let Le=ae.__webglTexture,j=At(R),re=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Se=R.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ui)Me(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,Le,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,Le,0);else if(R.depthTexture.format===zi)Me(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,Le,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(U){let R=n.get(U),J=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let ue=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ue){let ae=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ue.removeEventListener("dispose",ae)};ue.addEventListener("dispose",ae),R.__depthDisposeCallback=ae}R.__boundDepthTexture=ue}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(J)for(let ue=0;ue<6;ue++)Ke(R.__webglFramebuffer[ue],U,ue);else U.texture.mipmaps.length>0?Ke(R.__webglFramebuffer[0],U,0):Ke(R.__webglFramebuffer,U,0);else if(J){R.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ue]),R.__webglDepthbuffer[ue]===void 0)R.__webglDepthbuffer[ue]=i.createRenderbuffer(),nt(R.__webglDepthbuffer[ue],U,!1);else{let ae=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=R.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,me)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),nt(R.__webglDepthbuffer,U,!1);else{let ae=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(U,R,J){let ue=n.get(U);R!==void 0&&ve(ue.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&dt(U)}function He(U){let R=U.texture,J=n.get(U),ue=n.get(R);U.addEventListener("dispose",O),A(U);let ae=U.textures,me=U.isWebGLCubeRenderTarget===!0,Le=ae.length>1;if(Le||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=R.version,a.memory.textures++),me){J.__webglFramebuffer=[];for(let j=0;j<6;j++)if(R.mipmaps.length>0){J.__webglFramebuffer[j]=[];for(let re=0;re<R.mipmaps.length;re++)J.__webglFramebuffer[j][re]=i.createFramebuffer()}else J.__webglFramebuffer[j]=i.createFramebuffer()}else{if(R.mipmaps.length>0){J.__webglFramebuffer=[];for(let j=0;j<R.mipmaps.length;j++)J.__webglFramebuffer[j]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Le)for(let j=0,re=ae.length;j<re;j++){let Se=n.get(ae[j]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&Me(U)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let j=0;j<ae.length;j++){let re=ae[j];J.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[j]);let Se=r.convert(re.format,re.colorSpace),qe=r.convert(re.type),H=M(re.internalFormat,Se,qe,re.normalized,re.colorSpace,U.isXRRenderTarget===!0),se=At(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,H,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,J.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(J.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),_e(i.TEXTURE_CUBE_MAP,R);for(let j=0;j<6;j++)if(R.mipmaps.length>0)for(let re=0;re<R.mipmaps.length;re++)ve(J.__webglFramebuffer[j][re],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,re);else ve(J.__webglFramebuffer[j],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(R)?S(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let j=0,re=ae.length;j<re;j++){let Se=ae[j],qe=n.get(Se),H=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(H=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,qe.__webglTexture),_e(H,Se),ve(J.__webglFramebuffer,U,Se,i.COLOR_ATTACHMENT0+j,H,0),y(Se)&&S(H)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(j=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ue.__webglTexture),_e(j,R),R.mipmaps.length>0)for(let re=0;re<R.mipmaps.length;re++)ve(J.__webglFramebuffer[re],U,R,i.COLOR_ATTACHMENT0,j,re);else ve(J.__webglFramebuffer,U,R,i.COLOR_ATTACHMENT0,j,0);y(R)?S(j):R.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&dt(U)}function W(U){let R=U.textures;for(let J=0,ue=R.length;J<ue;J++){let ae=R[J];if(y(ae)&&ae.mipmapsAutoUpdate===!0){let me=E(U),Le=n.get(ae).__webglTexture;t.bindTexture(me,Le),S(me),t.unbindTexture()}}}let st=[];function tt(U){if(U.samples>0){if(Me(U)===!1){let R=U.textures,J=U.width,ue=U.height,ae=i.COLOR_BUFFER_BIT,me=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(U),j=R.length>1;if(j)for(let Se=0;Se<R.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Se=0;Se<R.length;Se++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);let qe=n.get(R[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,J,ue,0,0,J,ue,ae,i.NEAREST),c===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+Se),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&st.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Se=0;Se<R.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);let qe=n.get(R[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let R=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function At(U){return Math.min(s.maxSamples,U.samples)}function Me(U){let R=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function gt(U){let R=a.render.frame;l.get(U)!==R&&(l.set(U,R),U.update())}function Ue(U,R){let J=U.colorSpace,ue=U.format,ae=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==In&&J!==cs&&(_t.getTransfer(J)===Dt?(ue!==Wn||ae!==Gn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",J)),R}function rt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(u.width=U.naturalWidth||U.width,u.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(u.width=U.displayWidth,u.height=U.displayHeight):(u.width=U.width,u.height=U.height),u}this.allocateTextureUnit=we,this.resetTextureUnits=X,this.getTextureUnits=z,this.setTextureUnits=ce,this.setTexture2D=Ae,this.setTexture2DArray=Oe,this.setTexture3D=Be,this.setTextureCube=ye,this.rebindTextures=ut,this.setupRenderTarget=He,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Me,this.dispose=I}function Sv(i,e){function t(n,s=cs){let r,a=_t.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$u)return i.BYTE;if(n===ju)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===nh)return i.RGB;if(n===Wn)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===ao)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===Kl||n===Jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===jl||n===Ql||n===ec||n===tc||n===oo||n===nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===jl)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ec)return r.COMPRESSED_R11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===_c||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===Mc||n===lo||n===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:bv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,u=null,l=null,d=null,h=null,m=null,_=null,T=typeof XRWebGLBinding<"u",x=new wh,f={},v=t.getContextAttributes(),y=null,S=null,E=[],M=[],g=new Ee,p=null,A=null,w=new cn;w.viewport=new Pt;let b=new cn;b.viewport=new Pt;let O=[w,b],P=new Dl,N=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Ae=E[q];return Ae===void 0&&(Ae=new Rr,E[q]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(q){let Ae=E[q];return Ae===void 0&&(Ae=new Rr,E[q]=Ae),Ae.getGripSpace()},this.getHand=function(q){let Ae=E[q];return Ae===void 0&&(Ae=new Rr,E[q]=Ae),Ae.getHandSpace()};function F(q){let Ae=M.indexOf(q.inputSource);if(Ae===-1)return;let Oe=E[Ae];Oe!==void 0&&(Oe.update(q.inputSource,q.frame,u||a),Oe.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",G);for(let q=0;q<E.length;q++){let Ae=M[q];Ae!==null&&(M[q]=null,E[q].disconnect(Ae))}N=null,I=null,x.reset();for(let q in f)delete f[q];if(e.setRenderTarget(y),m=null,h=null,d=null,s=null,S=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(p),e.setSize(g.width,g.height,!1),A!==null){let q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&T&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),p=e.getPixelRatio(),e.getSize(g),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Be=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=v.stencil?zi:Ui,Be=v.stencil?js:Qn);let ze={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ze),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Pn(h.textureWidth,h.textureHeight,{format:Wn,type:Gn,depthTexture:new Ei(h.textureWidth,h.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Oe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Pn(m.framebufferWidth,m.framebufferHeight,{format:Wn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(q){for(let Ae=0;Ae<q.removed.length;Ae++){let Oe=q.removed[Ae],Be=M.indexOf(Oe);Be>=0&&(M[Be]=null,E[Be].disconnect(Oe))}for(let Ae=0;Ae<q.added.length;Ae++){let Oe=q.added[Ae],Be=M.indexOf(Oe);if(Be===-1){for(let ze=0;ze<E.length;ze++)if(ze>=M.length){M.push(Oe),Be=ze;break}else if(M[ze]===null){M[ze]=Oe,Be=ze;break}if(Be===-1)break}let ye=E[Be];ye&&ye.connect(Oe)}}function B(q,Ae){Ae===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Ae.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Ae=q.near,Oe=q.far;x.texture!==null&&(x.depthNear>0&&(Ae=x.depthNear),x.depthFar>0&&(Oe=x.depthFar)),P.near=b.near=w.near=Ae,P.far=b.far=w.far=Oe,(N!==P.near||I!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,I=P.far),P.layers.mask=q.layers.mask|6,w.layers.mask=P.layers.mask&-5,b.layers.mask=P.layers.mask&-3;let Be=q.parent,ye=P.cameras;B(P,Be);for(let ze=0;ze<ye.length;ze++)B(ye[ze],Be);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),X(q,P,Be)};function X(q,Ae,Oe){Oe===null?q.matrix.copy(Ae.matrixWorld):(q.matrix.copy(Oe.matrixWorld),q.matrix.invert(),q.matrix.multiply(Ae.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Ae.projectionMatrix),q.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Hs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(q){return f[q]};let z=null;function ce(q,Ae){if(l=Ae.getViewerPose(u||a),_=Ae,l!==null){let Oe=l.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Be=!1;Oe.length!==P.cameras.length&&(P.cameras.length=0,Be=!0);for(let te=0;te<Oe.length;te++){let _e=Oe[te],Fe=null;if(m!==null)Fe=m.getViewport(_e);else{let pe=d.getViewSubImage(h,_e);Fe=pe.viewport,te===0&&(e.setRenderTargetTextures(S,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(S))}let ee=O[te];ee===void 0&&(ee=new cn,ee.layers.enable(te),ee.viewport=new Pt,O[te]=ee),ee.matrix.fromArray(_e.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(_e.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),te===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Be===!0&&P.cameras.push(ee)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){d=n.getBinding();let te=d.getDepthInformation(Oe[0]);te&&te.isValid&&te.texture&&x.init(te,s.renderState)}if(ye&&ye.includes("camera-access")&&T){e.state.unbindTexture(),d=n.getBinding();for(let te=0;te<Oe.length;te++){let _e=Oe[te].camera;if(_e){let Fe=f[_e];Fe||(Fe=new Ia,f[_e]=Fe);let ee=d.getCameraImage(_e);Fe.sourceTexture=ee}}}}for(let Oe=0;Oe<E.length;Oe++){let Be=M[Oe],ye=E[Oe];Be!==null&&ye!==void 0&&ye.update(Be,Ae,u||a)}z&&z(q,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),_=null}let we=new Mp;we.setAnimationLoop(ce),this.setAnimationLoop=function(q){z=q},this.dispose=function(){}}},Ev=new et,Pp=new lt;Pp.set(-1,0,0,0,1,0,0,0,1);function wv(i,e){function t(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,fh(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,v,y,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(x,f):f.isMeshLambertMaterial?(r(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(x,f),d(x,f)):f.isMeshPhongMaterial?(r(x,f),l(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(x,f),h(x,f),f.isMeshPhysicalMaterial&&m(x,f,S)):f.isMeshMatcapMaterial?(r(x,f),_(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),T(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(a(x,f),f.isLineDashedMaterial&&o(x,f)):f.isPointsMaterial?c(x,f,v,y):f.isSpriteMaterial?u(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,t(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===un&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,t(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===un&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,t(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,t(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let v=e.get(f),y=v.envMap,S=v.envMapRotation;y&&(x.envMap.value=y,x.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Pp),x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,x.aoMapTransform))}function a(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform))}function o(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function c(x,f,v,y){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*v,x.scale.value=y*.5,f.map&&(x.map.value=f.map,t(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function u(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function l(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function d(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function h(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function m(x,f,v){x.ior.value=f.ior,f.diffuseRoughness>0&&(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===un&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.retroreflectivity>0&&(x.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,f){f.matcap&&(x.matcap.value=f.matcap)}function T(x,f){let v=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Av(i,e,t,n){let s={},r={};function a(v,y){let S=y.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,y){let S=s[v.id];S===void 0&&(_(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",x));let E=y.program;n.updateUBOMapping(v,E);let M=e.render.frame;r[v.id]!==M&&(u(v),r[v.id]=M)}function c(v){let y=i.createBuffer(),S=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function u(v){let y=s[v.id],S=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,g=S.length;M<g;M++){let p=S[M];if(Array.isArray(p))for(let A=0,w=p.length;A<w;A++)l(p[A],M,A,E);else l(p,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(v,y,S,E){if(h(v,y,S,E)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let p=0;for(let A=0;A<g.length;A++){let w=g[A],b=T(w,!0);d(w,v.__data,p),p+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function d(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function h(v,y,S,E){let M=v.value,g=y+"_"+S;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);let p=E[g],A=!1;for(let w=0;w<M.length;w++)m(M[w],p,w)===!0&&(A=!0);return A}return m(M,E,g)}function m(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{let E=y[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function _(v){let y=v.uniforms,S=0,E=16;for(let g=0,p=y.length;g<p;g++){let A=Array.isArray(y[g])?y[g]:[y[g]];for(let w=0,b=A.length;w<b;w++){let O=A[w],P=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(y[g])||Array.isArray(O.value),I=S;for(let V=0,G=P.length;V<G;V++){let B=P[V],X=T(B,N),z=S%E,ce=z%X.boundary,we=z+ce;S+=ce,we!==0&&E-we<X.storage&&(S+=E-we),V===0&&(I=S),S+=X.storage}let F=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new F((S-I)/Float32Array.BYTES_PER_ELEMENT),O.__offset=I}}let M=S%E;return M>0&&(S+=E-M),v.__size=S,v.__cache={},this}function T(v,y){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(v){let y=v.target;y.removeEventListener("dispose",x),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var Rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function Cv(){return Hi===null&&(Hi=new Fi(Rv,16,16,Ts,ei),Hi.name="DFG_LUT",Hi.minFilter=Gt,Hi.magFilter=Gt,Hi.wrapS=ai,Hi.wrapT=ai,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Lc=class{constructor(e={}){let{canvas:t=kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Gn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let T=m,x=new Set([ql,Xl,Wl]),f=new Set([Gn,Qn,qr,js,Hl,Vl]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,g=[],p=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,b=!1,O=null,P=null,N=null,I=null;this._outputColorSpace=Ht;let F=0,V=0,G=null,B=-1,X=null,z=new Pt,ce=new Pt,we=null,q=new je(0),Ae=0,Oe=t.width,Be=t.height,ye=1,ze=null,wt=null,te=new Pt(0,0,Oe,Be),_e=new Pt(0,0,Oe,Be),Fe=!1,ee=new Ms,pe=new ml,de=!1,Te=!1,ve=new et,nt=new Z,Ke=new Pt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function He(){return G===null?ye:1}let W=n;function st(C,Y){return t.getContext(C,Y)}let tt,At,Me,gt,Ue,rt,U,R,J,ue,ae,me,Le,j,re,Se,qe,H,se,he,xe,Ce,Ie;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),W===null){let Y="webgl2";if(W=st(Y,C),W===null)throw st(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(C){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),at("WebGLRenderer: "+C.message),C}function Je(){tt=new k_(W),tt.init(),xe=new Sv(W,tt),At=new C_(W,tt,e,xe),Me=new vv(W,tt),At.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),P=W.createFramebuffer(),N=W.createFramebuffer(),I=W.createFramebuffer(),gt=new G_(W),Ue=new av,rt=new Mv(W,tt,Me,Ue,At,xe,gt),U=new z_(w),R=new Vg(W),Ce=new A_(W,R),J=new H_(W,R,gt,Ce),ue=new X_(W,J,R,Ce,gt),H=new W_(W,At,rt),re=new I_(Ue),ae=new rv(w,U,tt,At,Ce,re),me=new wv(w,Ue),Le=new lv,j=new pv(tt),qe=new w_(w,U,Me,ue,_,c),Se=new yv(w,ue,At),Ie=new Av(W,gt,At,Me),se=new R_(W,tt,gt),he=new V_(W,tt,gt),gt.programs=ae.programs,w.capabilities=At,w.extensions=tt,w.properties=Ue,w.renderLists=Le,w.shadowMap=Se,w.state=Me,w.info=gt}T!==Gn&&(A=new Y_(T,t.width,t.height,o,s,r));let le=new Ah(w,W);this.xr=le,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(C){C===void 0||C===ye||(ye=C,this.setSize(Oe,Be,!1))},this.getSize=function(C){return C.set(Oe,Be)},this.setSize=function(C,Y,ie=!0){if(le.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=C,Be=Y,t.width=Math.floor(C*ye),t.height=Math.floor(Y*ye),ie===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(Oe*ye,Be*ye).floor()},this.setDrawingBufferSize=function(C,Y,ie){Oe=C,Be=Y,ye=ie,t.width=Math.floor(C*ie),t.height=Math.floor(Y*ie),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(T===Gn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(te)},this.setViewport=function(C,Y,ie,$){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,Y,ie,$),Me.viewport(z.copy(te).multiplyScalar(He()).round())},this.getScissor=function(C){return C.copy(_e)},this.setScissor=function(C,Y,ie,$){C.isVector4?_e.set(C.x,C.y,C.z,C.w):_e.set(C,Y,ie,$),Me.scissor(ce.copy(_e).multiplyScalar(He()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(C){Me.setScissorTest(Fe=C)},this.setOpaqueSort=function(C){ze=C},this.setTransparentSort=function(C){wt=C},this.getClearColor=function(C){return C.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,ie=!0){let $=0;if(C){let Q=!1;if(G!==null){let Re=G.texture.format;Q=x.has(Re)}if(Q){let Re=G.texture.type,D=f.has(Re),ne=qe.getClearColor(),fe=qe.getClearAlpha(),Pe=ne.r,Ge=ne.g,ot=ne.b;D?(v[0]=Pe,v[1]=Ge,v[2]=ot,v[3]=fe,W.clearBufferuiv(W.COLOR,0,v)):(y[0]=Pe,y[1]=Ge,y[2]=ot,y[3]=fe,W.clearBufferiv(W.COLOR,0,y))}else $|=W.COLOR_BUFFER_BIT}Y&&($|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&($|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&W.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),A!==null&&A.dispose(),qe.dispose(),Le.dispose(),j.dispose(),rt.dispose(),Ue.dispose(),U.dispose(),ue.dispose(),J.dispose(),Ce.dispose(),Ie.dispose(),ae.dispose(),le.dispose(),le.removeEventListener("sessionstart",sr),le.removeEventListener("sessionend",Cs),si.stop()};function ct(C){C.preventDefault(),va("WebGLRenderer: Context Lost."),b=!0}function Ze(){va("WebGLRenderer: Context Restored."),b=!1;let C=gt.autoReset,Y=Se.enabled,ie=Se.autoUpdate,$=Se.needsUpdate,Q=Se.type;Je(),gt.autoReset=C,Se.enabled=Y,Se.autoUpdate=ie,Se.needsUpdate=$,Se.type=Q}function Ne(C){at("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ht(C){let Y=C.target;Y.removeEventListener("dispose",ht),Zt(Y)}function Zt(C){Rn(C),Ue.remove(C)}function Rn(C){let Y=Ue.get(C).programs;Y!==void 0&&(Y.forEach(function(ie){ae.releaseProgram(ie)}),(C.isShaderMaterial||C.isNodeMaterial)&&ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,ie,$,Q,Re){Y===null&&(Y=dt);let D=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,ne=ge(C,Y,ie,$,Q);Me.setMaterial($,D);let fe=ie.index,Pe=1;if($.wireframe===!0){if(fe=J.getWireframeAttribute(ie),fe===void 0)return;Pe=2}let Ge=ie.drawRange,ot=ie.attributes.position,We=Ge.start*Pe,Ve=(Ge.start+Ge.count)*Pe;Re!==null&&(We=Math.max(We,Re.start*Pe),Ve=Math.min(Ve,(Re.start+Re.count)*Pe)),fe!==null?(We=Math.max(We,0),Ve=Math.min(Ve,fe.count)):ot!=null&&(We=Math.max(We,0),Ve=Math.min(Ve,ot.count));let it=Ve-We;if(it<0||it===1/0)return;Ce.setup(Q,$,ne,ie,fe);let mt,St=se;if(fe!==null&&(mt=R.get(fe),St=he,St.setIndex(mt)),Q.isMesh)$.wireframe===!0?(Me.setLineWidth($.wireframeLinewidth*He()),St.setMode(W.LINES)):St.setMode(W.TRIANGLES);else if(Q.isLine){let Vt=$.linewidth;Vt===void 0&&(Vt=1),Me.setLineWidth(Vt*He()),Q.isLineSegments?St.setMode(W.LINES):Q.isLineLoop?St.setMode(W.LINE_LOOP):St.setMode(W.LINE_STRIP)}else Q.isPoints?St.setMode(W.POINTS):Q.isSprite&&St.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))St.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Vt=Q._multiDrawStarts,Ye=Q._multiDrawCounts,fn=Q._multiDrawCount,Et=fe?R.get(fe).bytesPerElement:1,Yi=Ue.get($).currentProgram.getUniforms();for(let vn=0;vn<fn;vn++)Yi.setValue(W,"_gl_DrawID",vn),St.render(Vt[vn]/Et,Ye[vn])}else if(Q.isInstancedMesh)St.renderInstances(We,it,Q.count);else if(ie.isInstancedBufferGeometry){let Vt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ye=Math.min(ie.instanceCount,Vt);St.renderInstances(We,it,Ye)}else St.render(We,it)};function ir(C,Y,ie,$){O!==null&&C.isNodeMaterial&&O.setObject($,C),de===!0&&re.setState(C,ie,!1),C.transparent===!0&&C.side===Bt&&C.forceSinglePass===!1?(C.side=un,C.needsUpdate=!0,ms(C,Y,$),C.side=Vn,C.needsUpdate=!0,ms(C,Y,$),C.side=Bt):ms(C,Y,$)}this.compile=function(C,Y,ie=null){ie===null&&(ie=C),O!==null&&O.renderStart(C,Y,ie),M=j.get(ie),M.init(Y),p.push(M),ie.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),C!==ie&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Te=this.localClippingEnabled,de=re.init(this.clippingPlanes,Te),de===!0&&re.setGlobalState(this.clippingPlanes,Y),O!==null&&Se.render(M.state.shadowsArray,ie,Y);let $=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Re=Q.material;if(Re)if(Array.isArray(Re))for(let D=0;D<Re.length;D++){let ne=Re[D];ir(ne,ie,Y,Q),$.add(ne)}else ir(Re,ie,Y,Q),$.add(Re)}),M=p.pop(),O!==null&&O.renderEnd(),$},this.compileAsync=function(C,Y,ie=null){let $=this.compile(C,Y,ie);return new Promise(Q=>{function Re(){if($.forEach(function(D){let fe=Ue.get(D).currentProgram;(fe===void 0||fe.isReady())&&$.delete(D)}),$.size===0){Q(C);return}setTimeout(Re,10)}tt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Rs=null;function Ii(C){Rs&&Rs(C)}function sr(){si.stop()}function Cs(){si.start()}let si=new Mp;si.setAnimationLoop(Ii),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(C){Rs=C,le.setAnimationLoop(C),C===null?si.stop():si.start()},le.addEventListener("sessionstart",sr),le.addEventListener("sessionend",Cs),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;O!==null&&O.renderStart(C,Y);let ie=le.enabled===!0&&le.isPresenting===!0,$=A!==null&&(G===null||ie)&&A.begin(w,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(Y),Y=le.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,Y,G),M=j.get(C,p.length),M.init(Y),M.state.textureUnits=rt.getTextureUnits(),p.push(M),ve.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?pe.setFromArrayCamera(Y):ee.setFromProjectionMatrix(ve,oi,Y.reversedDepth),Te=this.localClippingEnabled,de=re.init(this.clippingPlanes,Te),E=Le.get(C,g.length),E.init(),g.push(E),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let D=w.xr.getDepthSensingMesh();D!==null&&fs(D,Y,-1/0,w.sortObjects)}fs(C,Y,0,w.sortObjects),E.finish(),O!==null&&O.updateLights(M.state.lightsArray),w.sortObjects===!0&&E.sort(ze,wt),ut=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ut&&qe.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),de===!0&&re.beginShadows();let Q=M.state.shadowsArray;if(Se.render(Q,C,Y),de===!0&&re.endShadows(),($&&A.hasRenderPass())===!1){let D=E.opaque,ne=E.transmissive;if(M.setupLights(),Y.isArrayCamera){let fe=Y.cameras;if(ne.length>0)for(let Pe=0,Ge=fe.length;Pe<Ge;Pe++){let ot=fe[Pe];So(D,ne,C,ot)}ut&&qe.render(C);for(let Pe=0,Ge=fe.length;Pe<Ge;Pe++){let ot=fe[Pe];rr(E,C,ot,ot.viewport)}}else ne.length>0&&So(D,ne,C,Y),ut&&qe.render(C),rr(E,C,Y)}G!==null&&V===0&&(rt.updateMultisampleRenderTarget(G),rt.updateRenderTargetMipmap(G)),$&&A.end(w),C.isScene===!0&&C.onAfterRender(w,C,Y),Ce.resetDefaultState(),B=-1,X=null,p.pop(),p.length>0?(M=p[p.length-1],rt.setTextureUnits(M.state.textureUnits),de===!0&&re.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,O!==null&&O.renderEnd()};function fs(C,Y,ie,$){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let D=Y.isArrayCamera?pe:ee;if(!C.frustumCulled||C.intersectsFrustum(D)){$&&Ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ve);let ne=ue.update(C),fe=C.material;fe.visible&&E.push(C,ne,fe,ie,Ke.z,null,Y)}}else if(C.isMesh||C.isLine||C.isPoints){let D=Y.isArrayCamera?pe:ee;if(!C.frustumCulled||C.intersectsFrustum(D)){let ne=ue.update(C),fe=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ke.copy(C.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),Ke.copy(ne.boundingSphere.center)),Ke.applyMatrix4(C.matrixWorld).applyMatrix4(ve)),Array.isArray(fe)){let Pe=ne.groups;for(let Ge=0,ot=Pe.length;Ge<ot;Ge++){let We=Pe[Ge],Ve=fe[We.materialIndex];Ve&&Ve.visible&&E.push(C,ne,Ve,ie,Ke.z,We,Y)}}else fe.visible&&E.push(C,ne,fe,ie,Ke.z,null,Y)}}}let Re=C.children;for(let D=0,ne=Re.length;D<ne;D++)fs(Re[D],Y,ie,$)}function rr(C,Y,ie,$){let{opaque:Q,transmissive:Re,transparent:D}=C;M.setupLightsView(ie),de===!0&&re.setGlobalState(w.clippingPlanes,ie),$&&Me.viewport(z.copy($)),Q.length>0&&Yn(Q,Y,ie),Re.length>0&&Yn(Re,Y,ie),D.length>0&&Yn(D,Y,ie),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function So(C,Y,ie,$){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let We=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new Pn(1,1,{generateMipmaps:!0,type:We?ei:Gn,minFilter:di,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Re=M.state.transmissionRenderTarget[$.id],D=$.viewport||z;Re.setSize(D.z*w.transmissionResolutionScale,D.w*w.transmissionResolutionScale);let ne=w.getRenderTarget(),fe=w.getActiveCubeFace(),Pe=w.getActiveMipmapLevel();w.setRenderTarget(Re),w.getClearColor(q),Ae=w.getClearAlpha(),Ae<1&&w.setClearColor(16777215,.5),w.clear(),ut&&qe.render(ie);let Ge=w.toneMapping;w.toneMapping=hi;let ot=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),de===!0&&re.setGlobalState(w.clippingPlanes,$),Yn(C,ie,$),rt.updateMultisampleRenderTarget(Re),rt.updateRenderTargetMipmap(Re),tt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Ve=0,it=Y.length;Ve<it;Ve++){let mt=Y[Ve],{object:St,geometry:Vt,material:Ye,group:fn}=mt;if(Ye.side===Bt&&St.layers.test($.layers)){let Et=Ye.side;Ye.side=un,Ye.needsUpdate=!0,ps(St,ie,$,Vt,Ye,fn),Ye.side=Et,Ye.needsUpdate=!0,We=!0}}We===!0&&(rt.updateMultisampleRenderTarget(Re),rt.updateRenderTargetMipmap(Re))}w.setRenderTarget(ne,fe,Pe),w.setClearColor(q,Ae),ot!==void 0&&($.viewport=ot),w.toneMapping=Ge}function Yn(C,Y,ie){let $=Y.isScene===!0?Y.overrideMaterial:null;for(let Q=0,Re=C.length;Q<Re;Q++){let D=C[Q],{object:ne,geometry:fe,group:Pe}=D,Ge=D.material;Ge.allowOverride===!0&&$!==null&&(Ge=$),ne.layers.test(ie.layers)&&ps(ne,Y,ie,fe,Ge,Pe)}}function ps(C,Y,ie,$,Q,Re){O!==null&&Q.isNodeMaterial&&O.setObject(C,Q),C.onBeforeRender(w,Y,ie,$,Q,Re),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(w,Y,ie,$,C,Re),Q.transparent===!0&&Q.side===Bt&&Q.forceSinglePass===!1?(Q.side=un,Q.needsUpdate=!0,w.renderBufferDirect(ie,Y,$,Q,C,Re),Q.side=Vn,Q.needsUpdate=!0,w.renderBufferDirect(ie,Y,$,Q,C,Re),Q.side=Bt):w.renderBufferDirect(ie,Y,$,Q,C,Re),C.onAfterRender(w,Y,ie,$,Q,Re)}function bo(C){let Y=0;for(let ie of C)ie.texture!==null&&Y++;return Y}function ms(C,Y,ie){Y.isScene!==!0&&(Y=dt);let $=Ue.get(C),Q=M.state.lights,Re=M.state.shadowsArray,D=Q.state.version,ne=ae.getParameters(C,Q.state,Re,Y,ie,M.state.lightProbeGridArray),fe=ae.getProgramCacheKey(ne),Pe=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Y.environment:null,$.fog=Y.fog;let Ge=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=U.get(C.envMap||$.environment,Ge),$.envMapRotation=$.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Pe===void 0&&(C.addEventListener("dispose",ht),Pe=new Map,$.programs=Pe,$.programVariants=new Map);let ot=Pe.get(fe);if(ot!==void 0){if($.currentProgram===ot&&$.lightsStateVersion===D)return oe(C,ne),ot}else ne.uniforms=ae.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,ie,ne),C.onBeforeCompile(ne,w),ot=ae.acquireProgram(ne,fe),Pe.set(fe,ot),$.uniforms=ne.uniforms;let We=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(We.clippingPlanes=re.uniform),oe(C,ne),$.needsLights=Nt(C),$.lightsStateVersion=D,$.needsLights&&(We.ambientLightColor.value=Q.state.ambient,We.sunLights.value=Q.state.sun,We.sunLightShadows.value=Q.state.sunShadow,We.directionalLights.value=Q.state.directional,We.directionalLightShadows.value=Q.state.directionalShadow,We.spotLights.value=Q.state.spot,We.spotLightShadows.value=Q.state.spotShadow,We.rectAreaLights.value=Q.state.rectArea,We.ltc_1.value=Q.state.rectAreaLTC1,We.ltc_2.value=Q.state.rectAreaLTC2,We.pointLights.value=Q.state.point,We.pointLightShadows.value=Q.state.pointShadow,We.hemisphereLights.value=Q.state.hemi,We.sunShadowMatrix.value=Q.state.sunShadowMatrix,We.sunShadowCascade.value=Q.state.sunShadowCascade,We.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,We.spotLightMatrix.value=Q.state.spotLightMatrix,We.spotLightMap.value=Q.state.spotLightMap,We.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=bo(M.state.lightProbeGridArray),$.currentProgram=ot,$.uniformsList=null,ot}function L(C,Y,ie,$,Q){let Re=Ue.get(C),D=Re.currentProgram.id+","+$+","+Q,ne=Re.programVariants.get(D);return ne===void 0?(ne=ms(C,Y,ie),Re.programVariants.set(D,ne)):(Re.currentProgram=ne,Re.uniformsList=null,Re.outputColorSpace=$,Re.toneMapping=Q),ne}function k(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=Zr.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function oe(C,Y){let ie=Ue.get(C);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function ge(C,Y,ie,$,Q){Y.isScene!==!0&&(Y=dt),rt.resetTextureUnits();let Re=Y.fog,D=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?Y.environment:null,ne=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:_t.workingColorSpace,fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Pe=U.get($.envMap||D,fe),Ge=$.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ot=!!ie.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),We=!!ie.morphAttributes.position,Ve=!!ie.morphAttributes.normal,it=!!ie.morphAttributes.color,mt=hi;$.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(mt=w.toneMapping);let St=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Vt=St!==void 0?St.length:0,Ye=Ue.get($),fn=M.state.lights;if(de===!0&&(Te===!0||C!==X)){let Xt=C===X&&$.id===B;re.setState($,C,Xt)}let Et=!1,Yi=!1;$.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==fn.state.version||Q.isBatchedMesh&&Ye.batching===!1||!Q.isBatchedMesh&&Ye.batching===!0||Q.isBatchedMesh&&Ye.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ye.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ye.instancing===!1||!Q.isInstancedMesh&&Ye.instancing===!0||Q.isSkinnedMesh&&Ye.skinning===!1||!Q.isSkinnedMesh&&Ye.skinning===!0||Q.isInstancedMesh&&Ye.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ye.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ye.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ye.instancingMorph===!1&&Q.morphTexture!==null||Ye.envMap!==Pe||$.fog===!0&&Ye.fog!==Re||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==re.numPlanes||Ye.numIntersection!==re.numIntersection)||Ye.vertexAlphas!==Ge||Ye.vertexTangents!==ot||Ye.morphTargets!==We||Ye.morphNormals!==Ve||Ye.morphColors!==it||Ye.morphTargetsCount!==Vt||Ye.numLightProbeGrids!==bo(M.state.lightProbeGridArray)?Et=!0:(Ye.outputColorSpace!==ne||Ye.toneMapping!==mt)&&(Yi=!0):(Et=!0,Ye.__version=$.version);let vn=Ye.currentProgram;(Et===!0||Yi===!0)&&(vn=Yi===!0?L($,Y,Q,ne,mt):ms($,Y,Q),O&&$.isNodeMaterial&&O.onUpdateProgram($,vn,Ye));let To=!1,gs=!1,Is=!1,It=vn.getUniforms(),pn=Ye.uniforms;if(Me.useProgram(vn.program)&&(To=!0,gs=!0,Is=!0),$.id!==B&&(B=$.id,gs=!0),To||X!==C){Me.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),It.setValue(W,"projectionMatrix",C.projectionMatrix),It.setValue(W,"viewMatrix",C.matrixWorldInverse);let ln=It.map.cameraPosition;ln!==void 0&&ln.setValue(W,nt.setFromMatrixPosition(C.matrixWorld)),At.logarithmicDepthBuffer&&It.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&It.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),X!==C&&(X=C,gs=!0,Is=!0)}if(Ye.needsLights&&(fn.state.sunShadowMap.length>0&&It.setValue(W,"sunShadowMap",fn.state.sunShadowMap,rt),fn.state.directionalShadowMap.length>0&&It.setValue(W,"directionalShadowMap",fn.state.directionalShadowMap,rt),fn.state.spotShadowMap.length>0&&It.setValue(W,"spotShadowMap",fn.state.spotShadowMap,rt),fn.state.pointShadowMap.length>0&&It.setValue(W,"pointShadowMap",fn.state.pointShadowMap,rt)),Q.isSkinnedMesh){It.setOptional(W,Q,"bindMatrix"),It.setOptional(W,Q,"bindMatrixInverse");let Xt=Q.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),It.setValue(W,"boneTexture",Xt.boneTexture,rt))}Q.isBatchedMesh&&(It.setOptional(W,Q,"batchingTexture"),It.setValue(W,"batchingTexture",Q._matricesTexture,rt),It.setOptional(W,Q,"batchingIdTexture"),It.setValue(W,"batchingIdTexture",Q._indirectTexture,rt),It.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&It.setValue(W,"batchingColorTexture",Q._colorsTexture,rt));let gi=ie.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&H.update(Q,ie,vn),(gs||Ye.receiveShadow!==Q.receiveShadow)&&(Ye.receiveShadow=Q.receiveShadow,It.setValue(W,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&Y.environment!==null&&(pn.envMapIntensity.value=Y.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Cv()),gs){if(It.setValue(W,"toneMappingExposure",w.toneMappingExposure),Ye.needsLights&&$e(pn,Is),Re&&$.fog===!0&&me.refreshFogUniforms(pn,Re),me.refreshMaterialUniforms(pn,$,ye,Be,M.state.transmissionRenderTarget[C.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Xt=S,ln=0;for(let Pi of M.state.lightProbeGridArray)Pi.texture!==null&&(Xt.textures[ln]=Pi.texture,Xt.min[ln]=Pi.boundingBox.min,Xt.max[ln]=Pi.boundingBox.max,Xt.resolution[ln]=Pi.resolution,Xt.intensity[ln]=Pi.intensity,ln++);for(let Pi in Xt)Xt[Pi].length=ln;pn.probesSH.value=Xt.textures,pn.probesMin.value=Xt.min,pn.probesMax.value=Xt.max,pn.probesResolution.value=Xt.resolution,pn.probesIntensity.value=Xt.intensity}Zr.upload(W,k(Ye),pn,rt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Zr.upload(W,k(Ye),pn,rt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&It.setValue(W,"center",Q.center),It.setValue(W,"modelViewMatrix",Q.modelViewMatrix),It.setValue(W,"normalMatrix",Q.normalMatrix),It.setValue(W,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let Xt=$.uniformsGroups;for(let ln=0,Pi=Xt.length;ln<Pi;ln++){let hd=Xt[ln];Ie.update(hd,vn),Ie.bind(hd,vn)}}return vn}function $e(C,Y){C.ambientLightColor.needsUpdate=Y,C.sunLights.needsUpdate=Y,C.sunLightShadows.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Nt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,Y,ie){let $=Ue.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ue.get(C.texture).__webglTexture=Y,Ue.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ie,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let ie=Ue.get(C);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,ie=0){G=C,F=Y,V=ie;let $=null,Q=!1,Re=!1;if(C){let ne=Ue.get(C);if(ne.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(W.FRAMEBUFFER,ne.__webglFramebuffer),z.copy(C.viewport),ce.copy(C.scissor),we=C.scissorTest,Me.viewport(z),Me.scissor(ce),Me.setScissorTest(we),B=-1;return}else if(ne.__webglFramebuffer===void 0)rt.setupRenderTarget(C);else if(ne.__hasExternalTextures)rt.rebindTextures(C,Ue.get(C.texture).__webglTexture,Ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ge=C.depthTexture;if(ne.__boundDepthTexture!==Ge){if(Ge!==null&&Ue.has(Ge)&&(C.width!==Ge.image.width||C.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(C)}}let fe=C.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(Re=!0);let Pe=Ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Pe[Y])?$=Pe[Y][ie]:$=Pe[Y],Q=!0):C.samples>0&&rt.useMultisampledRTT(C)===!1?$=Ue.get(C).__webglMultisampledFramebuffer:Array.isArray(Pe)?$=Pe[ie]:$=Pe,z.copy(C.viewport),ce.copy(C.scissor),we=C.scissorTest}else z.copy(te).multiplyScalar(ye).round(),ce.copy(_e).multiplyScalar(ye).round(),we=Fe;if(ie!==0&&($=P),Me.bindFramebuffer(W.FRAMEBUFFER,$)&&Me.drawBuffers(C,$),Me.viewport(z),Me.scissor(ce),Me.setScissorTest(we),Q){let ne=Ue.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ne.__webglTexture,ie)}else if(Re){let ne=Y;for(let fe=0;fe<C.textures.length;fe++){let Pe=Ue.get(C.textures[fe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+fe,Pe.__webglTexture,ie,ne)}}else if(C!==null&&ie!==0){let ne=Ue.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ne.__webglTexture,ie)}B=-1};function Fn(C){let Y=Ue.get(C);return(Y.__readFormat!==C.format||Y.__readType!==C.type)&&(Y.__readFormat=C.format,Y.__readType=C.type,Y.__formatReadable=At.textureFormatReadable(C.format),Y.__typeReadable=At.textureTypeReadable(C.type)),Y}this.readRenderTargetPixels=function(C,Y,ie,$,Q,Re,D,ne=0){if(!(C&&C.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&D!==void 0&&(fe=fe[D]),Array.isArray(fe)&&(fe=fe[0]),fe){let Pe=Me.getBoundFramebuffer(W.READ_FRAMEBUFFER);Me.bindFramebuffer(W.READ_FRAMEBUFFER,fe);try{let Ge=C.textures[ne],ot=Ge.format,We=Ge.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ne);let Ve=Fn(Ge);if(Ve.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-$&&ie>=0&&ie<=C.height-Q&&W.readPixels(Y,ie,$,Q,xe.convert(ot),xe.convert(We),Re)}finally{Me.bindFramebuffer(W.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(C,Y,ie,$,Q,Re,D,ne=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&D!==void 0&&(fe=fe[D]),Array.isArray(fe)&&(fe=fe[0]),fe)if(Y>=0&&Y<=C.width-$&&ie>=0&&ie<=C.height-Q){let Pe=Me.getBoundFramebuffer(W.READ_FRAMEBUFFER);Me.bindFramebuffer(W.READ_FRAMEBUFFER,fe);let Ge=C.textures[ne],ot=Ge.format,We=Ge.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ne);let Ve=Fn(Ge);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,it),W.bufferData(W.PIXEL_PACK_BUFFER,Re.byteLength,W.STREAM_READ),W.readPixels(Y,ie,$,Q,xe.convert(ot),xe.convert(We),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(W.READ_FRAMEBUFFER,Pe);let mt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Vf(W,mt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,it),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Re),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(it),W.deleteSync(mt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,ie=0){let $=Math.pow(2,-ie),Q=Math.floor(C.image.width*$),Re=Math.floor(C.image.height*$),D=Y!==null?Y.x:0,ne=Y!==null?Y.y:0;rt.setTexture2D(C,0),Me.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ie,0,0,D,ne,Q,Re),Me.unbindTexture()},this.copyTextureToTexture=function(C,Y,ie=null,$=null,Q=0,Re=0){let D,ne,fe,Pe,Ge,ot,We,Ve,it,mt=C.isCompressedTexture?C.mipmaps[Re]:C.image;if(ie!==null)D=ie.max.x-ie.min.x,ne=ie.max.y-ie.min.y,fe=ie.isBox3?ie.max.z-ie.min.z:1,Pe=ie.min.x,Ge=ie.min.y,ot=ie.isBox3?ie.min.z:0;else{let It=Math.pow(2,-Q);D=Math.floor(C.width*It),ne=Math.floor(C.height*It),C.isDataArrayTexture?fe=mt.depth:C.isData3DTexture?fe=Math.floor(mt.depth*It):fe=1,Pe=0,Ge=0,ot=0}$!==null?(We=$.x,Ve=$.y,it=$.z):(We=0,Ve=0,it=0);let St=xe.convert(Y.format),Vt=xe.convert(Y.type),Ye;Y.isData3DTexture?(rt.setTexture3D(Y,0),Ye=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(rt.setTexture2DArray(Y,0),Ye=W.TEXTURE_2D_ARRAY):(rt.setTexture2D(Y,0),Ye=W.TEXTURE_2D),Me.activeTexture(W.TEXTURE0),Me.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),Me.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Me.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);let fn=Me.getParameter(W.UNPACK_ROW_LENGTH),Et=Me.getParameter(W.UNPACK_IMAGE_HEIGHT),Yi=Me.getParameter(W.UNPACK_SKIP_PIXELS),vn=Me.getParameter(W.UNPACK_SKIP_ROWS),To=Me.getParameter(W.UNPACK_SKIP_IMAGES);Me.pixelStorei(W.UNPACK_ROW_LENGTH,mt.width),Me.pixelStorei(W.UNPACK_IMAGE_HEIGHT,mt.height),Me.pixelStorei(W.UNPACK_SKIP_PIXELS,Pe),Me.pixelStorei(W.UNPACK_SKIP_ROWS,Ge),Me.pixelStorei(W.UNPACK_SKIP_IMAGES,ot);let gs=C.isDataArrayTexture||C.isData3DTexture,Is=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let It=Ue.get(C),pn=Ue.get(Y),gi=Ue.get(It.__renderTarget),Xt=Ue.get(pn.__renderTarget);Me.bindFramebuffer(W.READ_FRAMEBUFFER,gi.__webglFramebuffer),Me.bindFramebuffer(W.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let ln=0;ln<fe;ln++)gs&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ue.get(C).__webglTexture,Q,ot+ln),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ue.get(Y).__webglTexture,Re,it+ln)),W.blitFramebuffer(Pe,Ge,Pe+D,Ge+ne,We,Ve,We+D,Ve+ne,W.DEPTH_BUFFER_BIT,W.NEAREST);Me.bindFramebuffer(W.READ_FRAMEBUFFER,null),Me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||Ue.has(C)){let It=Ue.get(C),pn=Ue.get(Y);Me.bindFramebuffer(W.READ_FRAMEBUFFER,N),Me.bindFramebuffer(W.DRAW_FRAMEBUFFER,I);for(let gi=0;gi<fe;gi++)gs?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,It.__webglTexture,Q,ot+gi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,It.__webglTexture,Q),Is?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pn.__webglTexture,Re,it+gi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,pn.__webglTexture,Re),Q!==0?W.blitFramebuffer(Pe,Ge,Pe+D,Ge+ne,We,Ve,We+D,Ve+ne,W.COLOR_BUFFER_BIT,W.NEAREST):Is?W.copyTexSubImage3D(Ye,Re,We,Ve,it+gi,Pe,Ge,D,ne):W.copyTexSubImage2D(Ye,Re,We,Ve,Pe,Ge,D,ne);Me.bindFramebuffer(W.READ_FRAMEBUFFER,null),Me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Is?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Ye,Re,We,Ve,it,D,ne,fe,St,Vt,mt.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(Ye,Re,We,Ve,it,mt.width,mt.height,fe,St,mt.data):W.texSubImage3D(Ye,Re,We,Ve,it,D,ne,fe,St,Vt,mt):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Re,We,Ve,D,ne,St,Vt,mt.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Re,We,Ve,mt.width,mt.height,St,mt.data):W.texSubImage2D(W.TEXTURE_2D,Re,We,Ve,D,ne,St,Vt,mt);Me.pixelStorei(W.UNPACK_ROW_LENGTH,fn),Me.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Et),Me.pixelStorei(W.UNPACK_SKIP_PIXELS,Yi),Me.pixelStorei(W.UNPACK_SKIP_ROWS,vn),Me.pixelStorei(W.UNPACK_SKIP_IMAGES,To),Re===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&W.generateMipmap(Ye),Me.unbindTexture()},this.initRenderTarget=function(C){Ue.get(C).__webglFramebuffer===void 0&&rt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?rt.setTextureCube(C,0):C.isData3DTexture?rt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?rt.setTexture2DArray(C,0):rt.setTexture2D(C,0),Me.unbindTexture()},this.resetState=function(){F=0,V=0,G=null,Me.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Lp=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;pt.common+=`
`+Lp;pt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var K=(i=0,e=0,t=0)=>new Z(i,e,t),Xe=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gn=(i,e,t)=>i+(e-i)*t,Iv={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},Dp,Fc,Up,Es=i=>{let e=Dp[i],t={...e};for(let[n,[s,r,a]]of Object.entries(e.a))t[n]=new Iv[s](Fc,Up+r,a);return t},Oc=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return createImageBitmap(await e.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"})},Ri=async(i,{srgb:e=!0,repeat:t,flip:n=!1}={})=>{let s=new en(await Oc(i));return s.flipY=n,e&&(s.colorSpace=Ht),t&&(s.wrapS=s.wrapT=ci,s.repeat.setScalar(t)),s.anisotropy=4,s.needsUpdate=!0,s};async function Rh(i,e,t,n){let s=Object.assign(document.createElement("canvas"),{width:e,height:e}),r=s.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(e*e*4*i.length);i.forEach(([c,u,l],d)=>{r.setTransform(1,0,0,-1,0,e),r.drawImage(c,0,u,c.width,l,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,d*e*e*4)});let o=new Vs(a,e,e,i.length);return o.wrapS=o.wrapT=ci,o.minFilter=di,o.magFilter=Gt,o.generateMipmaps=!0,o.anisotropy=4,t&&(o.colorSpace=Ht),o.needsUpdate=!0,o}var Uc=K(Math.sin(-.84)*Math.cos(.62),Math.sin(.62),-Math.cos(-.84)*Math.cos(.62)),Np=`uniform highp sampler2DShadow uShade; uniform mat4 uSunM; uniform vec3 uSun,uHaze,uCam;
float lit(vec3 p){ vec4 q=uSunM*vec4(p,1.); vec3 s=q.xyz*.5+.5; if(s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.; return texture(uShade,vec3(s.xy,s.z-.0003)); }
vec3 air(vec3 c,vec3 p){ vec3 v=p-uCam; float d=length(v), a=1.-exp(-pow(d*.021,2.)-d*.006), g=pow(max(0.,dot(v/d,uSun)),6.); return mix(c,uHaze*(.92+vec3(.55,.32,.1)*g),a); }
vec3 day(vec3 alb,vec3 n,float s){ return alb*(vec3(5.2,3.3,1.85)*.62*max(0.,dot(n,uSun))*s+mix(vec3(.2,.16,.14),vec3(.56,.55,.63),n.y*.5+.5)+uHaze*.26*max(0.,dot(n,normalize(vec3(uSun.x,0.,uSun.z))))); }
`;async function Fp(i,e,t){let n=(()=>{let G=0;return B=>B.then(X=>(t(++G/19),X))})(),s=n(fetch("assets/shapes.bin").then(G=>{if(!G.ok)throw Error("shapes");return new Response(G.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})),r=Promise.all([...Array(11).keys()].map(G=>n(Oc(`wall${G}.webp`)))),[a,o,c,u,l,d]=await Promise.all([n(Oc("rough.webp")),n(Oc("light.webp")),n(Ri("road.webp",{repeat:1})),n(Ri("sky.webp",{srgb:!1})),n(Ri("cars.webp")),n(Ri("paint.webp",{srgb:!1}))]);Fc=await s;let h=new DataView(Fc).getUint32(0,!0);Dp=JSON.parse(new TextDecoder().decode(new Uint8Array(Fc,4,h))),Up=4+h+(4-h%4)%4;let m=Es("env"),_=2048,T=new Pn(_,_,{depthTexture:new Ei(_,_,Qn),minFilter:Ut,magFilter:Ut});T.depthTexture.compareFunction=uo,T.depthTexture.minFilter=T.depthTexture.magFilter=Gt;let x=new as(-27,27,19,-19,1,110);x.position.copy(Uc).multiplyScalar(55),x.lookAt(0,0,0),x.updateMatrixWorld(),x.updateProjectionMatrix();let f={uShade:{value:T.depthTexture},uSunM:{value:new et().multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse)},uSun:{value:Uc},uHaze:{value:K(...m.haze)},uCam:{value:K()},uT:{value:0}},v=await r,y=await Rh(v.map(G=>[G,0,G.height]),1024,!0),S=await Rh([...Array(11).keys()].map(G=>[a,G*512,512]),512,!1),E=await Rh([...Array(11).keys()].map(G=>[o,G*512,512]),256,!0);for(let G of[y,S,E])i.initTexture(G),G.image.data=null;let M=new mn({uniforms:{...f,uW:{value:y},uG:{value:S},uL:{value:E}},vertexShader:"attribute vec4 col; attribute vec3 nor; varying vec3 vP,vN,vC,vU; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*nor; vC=col.rgb*1.3; vU=vec3(uv,floor(col.a*255.+.5)); gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp sampler2DArray; precision highp sampler2DShadow; uniform sampler2DArray uW,uG,uL; varying vec3 vP,vN,vC,vU; ${Np}
#include <common>
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y); }
void main(){ vec3 n=normalize(vN), v=normalize(vP-uCam), c; float L=floor(vU.z+.5), s=lit(vP+n*.012);
 if(L>20.5){ vec2 u=vU.xy; vec3 t=texture(uW,vec3(u*.35,8.)).rgb; float q=ns(vP.xz*22.)*.6+ns(vP.xz*60.)*.4; t*=mix(.35,1.15,q); vec2 f=abs(fract(u)-.5); t=mix(t,t*vec3(.62,.48,.36),step(.5,h2(floor(u)+7.))*(.8+.2*step(.5,fract(u.x*9.)))); t=mix(t,texture(uW,vec3(u,10.)).rgb*.7,step(.475,max(f.x,f.y)+(q-.5)*.05)); c=day(t,n,s); if(n.y<0.) c*=.6; }
 else if(L>19.5){ // a broken wall: a rough edge of concrete and brick, and a room behind it
  vec2 u=vU.xy, e=min(u,1.-u); float q=ns(vP.xy*19.+vP.z*23.)*.6+ns(vP.xy*47.-vP.z*41.)*.4, edge=min(min(e.x*1.0,(1.-u.y)*.62),u.y*.62); float w=.05+q*.11;
  if(edge<w){ vec2 k=abs(n.x)>.5?vP.zy:vP.xy; vec3 t=min(e.y*.62,edge+.001)<edge+.0005?texture(uW,vec3(k*1.6,8.)).rgb*.95:texture(uW,vec3(k*2.2,10.)).rgb; t*=.55+.75*q; t*=mix(.45,1.,smoothstep(w,w-.05,edge)); c=day(t,n,s); }
  else { vec3 X=normalize(cross(vec3(0.,1.,0.),n)), r=vec3(dot(v,X),v.y,-dot(v,n)); r.z=max(r.z,.02); vec3 p=vec3((u.x-.5)*.41,(u.y-.5)*.24,0.), b=vec3(.205,.12,.4), k=vec3((sign(r.x)*b.x-p.x)/r.x,(sign(r.y)*b.y-p.y)/r.y,b.z/r.z); float d=min(k.x,min(k.y,k.z)); vec3 h=p+r*d; vec3 paper=mix(vec3(.5,.42,.3),mix(vec3(.28,.4,.38),vec3(.55,.3,.24),step(.5,vC.y)),step(.4,vC.z)); vec3 t; if(d==k.y) t=r.y<0.?vec3(.2,.13,.08)*(.7+.5*step(.5,fract(h.x*28.))):vec3(.5,.48,.44); else { vec2 w2=d==k.z?h.xy:h.zy; t=paper*(.85+.15*step(.5,fract(w2.x*40.))); if(w2.y<-.095) t=vec3(.3,.26,.2); if(d==k.z){ if(abs(h.x-(vC.y-.6)*.2)<.028&&h.y<.045) t=vec3(.16,.1,.06); if(abs(h.x+(vC.x-.8)*.18)<.022&&abs(h.y-.02)<.022) t=vec3(.12,.16,.2)+vec3(.25,.14,.05)*step(.8,vC.x); } }
   float ao=smoothstep(0.,.05,.12-abs(h.y))*.4+.6; ao*=mix(1.,.28,h.z/.4); c=t*ao*(vec3(.5,.45,.42)+vec3(1.6,1.,.55)*max(0.,dot(n,uSun))*s*exp(-h.z*7.)+vec3(1.3,.7,.28)*step(1.05,vC.x)*(1.-h.z)); c*=.55+.45*smoothstep(w,w+.05,edge); } }
 else { vec3 q=vec3(vU.xy,L), t=texture(uW,q).rgb; c=day(t*vC,n,s); if(L<6.5||L==9.){ float g=1.-texture(uG,q).r; g*=g; vec3 r=reflect(v,n); float f=.05+.6*pow(1.-max(0.,-dot(v,n)),4.); vec3 sk=mix(uHaze*1.1,vec3(.34,.4,.62),smoothstep(0.,.6,r.y)); sk=mix(vec3(.12,.1,.1),sk,smoothstep(-.12,.12,r.y)); sk+=vec3(16.,9.,4.)*pow(max(0.,dot(r,uSun)),220.)*s; c=mix(c,sk,g*f); c+=texture(uL,q).rgb*.6*g; } }
 gl_FragColor=vec4(air(c,vP),1.);
#include <colorspace_fragment>
}`}),g=new Qt;e.add(g);let p=G=>(G.matrixAutoUpdate=!1,G.updateMatrix(),G),A=(G,B,X={})=>new mn({side:X.side||Vn,uniforms:{...f,...X.u},vertexShader:"uniform float uT; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; "+G,fragmentShader:`precision highp sampler2DShadow; precision highp sampler2DArray; uniform sampler2D uR,uM; uniform sampler2DArray uW; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; ${Np}
#include <common>
void main(){ vec3 c; ${B} gl_FragColor=vec4(air(c,vP),1.);
#include <colorspace_fragment>
}`});c.anisotropy=8;let w=new Tt(new jn(400,400).rotateX(-Math.PI/2),A("void main(){ vP=position; vN=vec3(0.,1.,0.); vC=vec4(1.); vU=vec2(position.x/8.,position.z/5.2)+vec2(.5,.5); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }","vec3 t=texture2D(uR,vU).rgb; c=day(t*.8,vec3(0.,1.,0.),lit(vP));",{u:{uR:{value:c}}}));w.frustumCulled=!1,g.add(p(w));let b=new Tt(new ui(1,48,32),new mn({uniforms:{uS:{value:u}},side:un,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*300.,1.)); }",fragmentShader:"uniform sampler2D uS; varying vec3 d; void main(){ vec3 v=normalize(d); float u=atan(v.z,v.x)/6.2831853+.5, y=clamp((degrees(asin(v.y))+11.25)/101.25,.002,.998); gl_FragColor=vec4(textureGrad(uS,vec2(u,1.-y),vec2(0.),vec2(0.)).rgb,1.); }"}));b.frustumCulled=!1,b.renderOrder=1,g.add(b),u.wrapS=ci,u.generateMipmaps=!1,u.minFilter=Gt;let O=new Fi(m.px,m.w,m.h,Wn,ei);O.mapping=$s,O.flipY=!1,O.minFilter=O.magFilter=Gt,O.needsUpdate=!0;{let G=m.w*4,B=new Uint16Array(m.px.length);for(let X=0;X<m.h;X++)B.set(m.px.subarray(X*G,X*G+G),(m.h-1-X)*G);O.image.data=B}let P=new Kr(i);e.environment=P.fromEquirectangular(O).texture,e.environmentIntensity=.8;let N=new Zs("#ffcf9c",5.2);N.position.copy(Uc).multiplyScalar(10),e.add(N);let I=new Gs,F=new $t({side:Bt,colorWrite:!1});I.overrideMaterial=F,I.matrixWorldAutoUpdate=!1;let V={U:f,mat:M,flat:A,cars:l,paint:d,wall:y,ground:0,solids:new Set,dirty:!0,light:N,sun:Uc,haze:f.uHaze.value,update(G,B){f.uT.value=G,f.uCam.value.copy(B)},shade(){if(!V.dirty)return;V.dirty=!1;let G=i.xr.enabled,B=i.getRenderTarget();i.xr.enabled=!1;let X=[...V.solids],z=X.map(ce=>ce.parent);X.forEach(ce=>{ce.parent=I}),I.children=X,i.setRenderTarget(T),i.clear(),i.render(I,x),i.setRenderTarget(B),i.xr.enabled=G,X.forEach((ce,we)=>{ce.parent=z[we]}),I.children=[]}};return V}async function Op(i){let e=Es("arm"),t=Es("hair"),n=await Ri("arm.webp"),s=await Ri("skin_n.webp",{srgb:!1,repeat:11}),r=[],a=(x,f,v)=>{let y=new Rt,S=M=>{let g=new Float32Array(M);if(f)for(let p=0;p<g.length;p+=3)g[p]*=-1;return new bt(g,3)};y.setAttribute("position",S(x.pos)),y.setAttribute("normal",S(x.nor)),v?(y.setAttribute("pos2",S(x.pos2)),y.setAttribute("nor2",S(x.nor2)),y.setAttribute("uv",new bt(x.uv,2))):y.setAttribute("color",new bt(x.col,4,!0));let E=x.idx.slice();if(f)for(let M=0;M<E.length;M+=3)[E[M],E[M+1]]=[E[M+1],E[M]];return y.setIndex(new bt(E,1)),y};for(let x of[!0,!1]){let f={uHand:{value:new et},uArm:{value:new et},uFist:{value:0}},v=(E,M)=>(E.onBeforeCompile=g=>{Object.assign(g.uniforms,f),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uHand,uArm; uniform float uFist; ${M?"attribute vec3 pos2,nor2;":"varying vec3 vRoot;"}`).replace("#include <beginnormal_vertex>",`float kw=smoothstep(-.03,.075,position.z); vec3 n0=${M?"mix(nor2,normal,uFist)":"normal"}; vec3 objectNormal=normalize(mix(mat3(uHand)*n0,mat3(uArm)*n0,kw));`).replace("#include <begin_vertex>",`vec3 p0=${M?"mix(pos2,position,uFist)":"position"}; vec3 transformed=mix((uHand*vec4(p0,1.)).xyz,(uArm*vec4(p0,1.)).xyz,kw);`),g.fragmentShader=g.fragmentShader.replace("#include <map_fragment>",`if(length(vViewPosition)<.25+.025*fract(sin(dot(floor(gl_FragCoord.xy*.5),vec2(12.9898,78.233)))*43758.5453)) discard;
#include <map_fragment>`),M||(g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <color_fragment>","diffuseColor.rgb*=vColor.rgb*vColor.rgb;"))},E.customProgramCacheKey=()=>"arm"+M,E),y=new Tt(a(e,x,!0),v(new kn({map:n,normalMap:s,normalScale:new Ee(1.3,1.3),color:"#94837c",roughness:.62}),!0)),S=new Tt(a(t,x,!1),v(new kn({vertexColors:!0,roughness:.55,side:Bt,envMapIntensity:.6}),!1));for(let E of[S,y])E.frustumCulled=!1,E.matrixAutoUpdate=!1,E.visible=!1,i.add(E);r.push({left:x,side:x?-1:1,u:f,skin:y,hair:S,pos:K(0,1,-.3),quat:new ft,fist:0,want:1,knuckle:K(),last:K(),vel:K(),hist:[],elbow:K(),wrist:K(),on:!1,rest:0})}let o=K(0,-.035,-.17),c=K(0,-.03,-.25),u=K(),l=new ft,d=K(),h=K(),m=K(),_=K(),T=new On;return{L:r,update(x,f,v,y){x.fist+=Xe(x.want-x.fist,-f*9,f*9),x.u.uFist.value=x.fist,x.wrist.copy(o).negate().applyQuaternion(x.quat).add(x.pos),x.u.uHand.value.compose(x.wrist,x.quat,K(1,1,1)),u.set(0,0,1).applyQuaternion(x.quat),T.setFromQuaternion(y,"YXZ"),d.set(x.side*.26,-.42,.12).applyAxisAngle(K(0,1,0),T.y).add(v).sub(x.wrist).normalize(),_.copy(u).multiplyScalar(.45).addScaledVector(d,.75).normalize(),m.set(0,1,0).applyQuaternion(x.quat),h.crossVectors(m,_).normalize(),m.crossVectors(_,h),x.u.uArm.value.makeBasis(h,m,_).setPosition(x.wrist),x.elbow.copy(x.wrist).addScaledVector(_,.56),x.last.copy(x.knuckle),x.knuckle.copy(c).applyQuaternion(x.quat).add(x.wrist),x.hist.push([x.knuckle.clone(),f]),x.hist.length>4&&x.hist.shift();let S=0;for(let E=1;E<x.hist.length;E++)S+=x.hist[E][1];S>0&&x.vel.copy(x.knuckle).sub(x.hist[0][0]).divideScalar(S),x.skin.visible=x.hair.visible=x.on}}}var Ch={right:new ft().setFromRotationMatrix(new et().makeBasis(K(0,0,1),K(1,0,0),K(0,1,0))),left:new ft().setFromRotationMatrix(new et().makeBasis(K(0,0,-1),K(-1,0,0),K(0,1,0)))};var Lt=(i,e)=>i+Math.random()*(e-i),Wi=new Ft,Bc=new et().makeScale(0,0,0);async function Bp(i,e){let n=await Ri("boom.webp",{srgb:!1}),s=new jn(1,1),r=new Ja;n.generateMipmaps=!1,n.minFilter=Gt,r.index=s.index,r.setAttribute("position",s.attributes.position);let a=new bn(new Float32Array(336),4),o=new bn(new Float32Array(336),4);for(let y of[a,o])y.setUsage(ki);r.setAttribute("iP",a),r.setAttribute("iD",o),r.instanceCount=0;let c=new Tt(r,new mn({transparent:!0,depthWrite:!1,blending:Ol,blendSrc:Bl,blendDst:eo,uniforms:{uB:{value:n},...e.U},vertexShader:"attribute vec4 iP,iD; uniform vec3 uCam; varying vec2 u; varying vec4 k; varying vec3 vP; void main(){ vec3 f=normalize(uCam-iP.xyz), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); float c=cos(iD.y),s=sin(iD.y); vec2 p=mat2(c,s,-s,c)*position.xy; u=position.xy+.5; k=iD; vP=iP.xyz+(r*p.x+o*p.y)*iP.w; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`uniform sampler2D uB; uniform vec3 uHaze,uCam; varying vec2 u; varying vec4 k; varying vec3 vP;
#include <common>
vec4 fr(float i){ return texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+vec2(u.x,1.-u.y)*.96+.02)*.125); } void main(){ float i=floor(k.x); vec4 t=mix(fr(i),fr(min(63.,i+1.)),k.x-i); float a=t.a*k.z; if(a<.012) discard; float du=step(k.w,-.5); float g=t.g*max(0.,k.w); vec3 alb=mix(vec3(.03),vec3(.13,.12,.115),smoothstep(10.,50.,k.x)); alb=mix(alb,mix(vec3(.36,.31,.26),vec3(.62,.68,.74),step(k.w,-1.5)),du); vec3 c=alb*(vec3(5.2,2.9,1.3)*pow(t.r,1.3)*1.2+uHaze*(t.b*.9+.15)); c+=vec3(pow(g,1.5)*8.,pow(g,2.4)*3.2,pow(g,4.4)*1.2)+vec3(.9,.25,.04)*g*(1.-t.r)*1.2; float d=distance(vP,uCam); c=mix(c,uHaze,1.-exp(-d*.02)); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a,a); }`}));c.frustumCulled=!1,c.renderOrder=6,i.add(c);let u=[],l=(y,S,E)=>{let M=new Ti(S,E,y);M.frustumCulled=!1,M.instanceMatrix.setUsage(ki);for(let g=0;g<y;g++)M.setMatrixAt(g,Bc);return M.setColorAt(0,new je),i.add(M),{I:M,n:y,i:0,L:[]}},d=l(110,new Tn(.3,1,1,4),new $t),h=(()=>{let y=new Rt;return y.setAttribute("position",new yt([-1,0,-.5,.2,.25,-.6,1,0,.1,.4,-.2,.6,-.7,.15,.5],3)),y.setIndex([0,1,4,1,3,4,1,2,3]),y.computeVertexNormals(),l(90,y,new kn({roughness:.5,metalness:.3,side:Bt}))})(),m=l(48,new Tn(.6,1,1,5),new $t({color:new je(9,6,2.2)})),_=new je,T=K(0,1,0),x=K(),f=(y,S,E,M,g,p)=>{let A=y.i++%y.n;y.L[A]={p:S.clone(),v:E,life:M,max:M,s:g,r:K(Lt(0,6),Lt(0,6),Lt(0,6)),w:K(Lt(-9,9),Lt(-9,9),Lt(-9,9))},y.I.setColorAt(A,_.set(p)),y.I.instanceColor&&(y.I.instanceColor.needsUpdate=!0)},v=(y,S,E,M,g,p,A={})=>{u.length>=84&&u.shift(),u.push({p:y.clone(),s0:S,s1:E,f0:M,f1:g,life:p,t:-(A.wait||0),v:A.v||K(),r:Lt(0,6.28),a:A.a??1,heat:(A.heat??1)-(A.white||0)})};return{cloud:v,bullets:m,OFF:Bc,boom(y,S=1,E=K()){for(let M=0;M<4;M++)v(K(Lt(-1,1),Lt(-.8,1),Lt(-1,1)).multiplyScalar(.16*S).add(y),.22*S,Lt(.5,.75)*S,1,44,Lt(1,1.5),{v:E.clone().multiplyScalar(.12).add(K(0,.25,0)),wait:M*.03});v(y,.35*S,.55*S,0,12,.22,{heat:1.15})},burst(y,S,E,M=26,g=1){for(let p=0;p<M;p++)x.set(Lt(-1,1),Lt(-.7,1),Lt(-1,1)).normalize(),f(d,y,x.clone().multiplyScalar(Lt(1,4.5)*g).addScaledVector(S,Lt(.1,.7)),Lt(.25,.8),Lt(.0012,.0026),new je(9,4.5,1.4));if(E)for(let p=0;p<M*.7;p++)x.set(Lt(-1,1),Lt(-.5,1),Lt(-1,1)),f(h,y,x.clone().multiplyScalar(Lt(.4,2)*g).addScaledVector(S,Lt(.1,.8)),Lt(1.2,2.6),Lt(.006,.024),E[p%E.length])},dust(y,S=1,E=K(),M=0){v(y,.18*S,Lt(.5,.75)*S,20,62,Lt(1.5,2.6),{v:E.clone().multiplyScalar(.2).add(K(Lt(-.06,.06),Lt(.02,.14),Lt(-.06,.06))),heat:-1,a:.62,wait:M})},water(y,S=1){v(K(y.x,.05,y.z),.06,.3*S,22,58,.75,{v:K(Lt(-.12,.12),1.15*S,Lt(-.12,.12)),heat:-1,a:.75,white:1})},smoke(y,S,E=1){v(y,.1*E,.34*E,18,60,1.6,{v:S.clone().multiplyScalar(.1).add(K(0,.12,0)),heat:0,a:.75})},update(y,S){for(let M=u.length-1;M>=0;M--){let g=u[M];if(g.t+=y/g.life,g.t>=1){u.splice(M,1);continue}g.p.addScaledVector(g.v,y),g.z=g.p.distanceToSquared(S)}let E=u.filter(M=>M.t>=0).sort((M,g)=>g.z-M.z);E.forEach((M,g)=>{let p=1-(1-M.t)**2.2,A=gn(M.s0,M.s1,p),w=Xe((Math.sqrt(M.z)-A*.5)*5,.12,1);a.setXYZW(g,M.p.x,M.p.y,M.p.z,A),o.setXYZW(g,gn(M.f0,M.f1,M.t),M.r,M.a*w*Xe((1-M.t)*4),M.heat)}),r.instanceCount=E.length,a.needsUpdate=o.needsUpdate=!0,d.L.forEach((M,g)=>{if(M.life<=0)return;if(M.life-=y,M.life<=0)return d.I.setMatrixAt(g,Bc);M.v.y-=5*y,M.v.multiplyScalar(1-y*1.6),M.p.addScaledVector(M.v,y);let p=M.v.length();Wi.position.copy(M.p),Wi.quaternion.setFromUnitVectors(T,x.copy(M.v).divideScalar(p||1));let A=M.s*M.life/M.max;Wi.scale.set(A,.006+p*.016,A),Wi.updateMatrix(),d.I.setMatrixAt(g,Wi.matrix)}),d.I.instanceMatrix.needsUpdate=!0,h.L.forEach((M,g)=>{if(!(M.life<=0)){if(M.life-=y,M.life<=0)return h.I.setMatrixAt(g,Bc);M.v.y-=4*y,M.v.multiplyScalar(1-y*.8),M.p.addScaledVector(M.v,y),Wi.position.copy(M.p),Wi.rotation.set(M.r.x+=M.w.x*y,M.r.y+=M.w.y*y,M.r.z+=M.w.z*y),Wi.scale.setScalar(M.s*Math.min(1,M.life*3)),Wi.updateMatrix(),h.I.setMatrixAt(g,Wi.matrix)}}),h.I.instanceMatrix.needsUpdate=!0}}}var De,Dn,jr={},kc,Xi,er=0,zp=0,kp=["boom1","boom2","heli","plane","shot"],Pv=Promise.all(kp.map(i=>fetch(`assets/${i}.mp3`).then(e=>e.arrayBuffer()).catch(()=>null))),xn=(i,e=1.4)=>{let t=De.createPanner();return t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.connect(Dn),t.move=n=>{t.positionX.value=n.x,t.positionY.value=n.y,t.positionZ.value=n.z},t.move(i),t},Wt=(i,e,t,n,s,r="lowpass",a=0)=>{let o=De.currentTime+a,c=De.createBufferSource(),u=De.createBiquadFilter(),l=De.createGain();c.buffer=kc,u.type=r,u.frequency.setValueAtTime(e,o),u.frequency.exponentialRampToValueAtTime(t,o+n),l.gain.setValueAtTime(s,o),l.gain.exponentialRampToValueAtTime(.001,o+n),c.connect(u).connect(l).connect(i),c.start(o,Math.random()),c.stop(o+n)},jt=(i,e,t,n,s,r="sine",a=0)=>{let o=De.currentTime+a,c=De.createOscillator(),u=De.createGain();c.type=r,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(t,o+n),u.gain.setValueAtTime(s,o),u.gain.exponentialRampToValueAtTime(.001,o+n),c.connect(u).connect(i),c.start(o),c.stop(o+n)},zc=(i,e,t,n=1,s=0)=>{if(!jr[i])return;let r=De.createBufferSource(),a=De.createGain();r.buffer=jr[i],r.playbackRate.value=n,a.gain.value=t,r.connect(a).connect(e),r.start(De.currentTime+s)},be={async start(){if(De)return De.resume();De=new AudioContext;let i=De.createDynamicsCompressor();Dn=De.createGain(),Dn.gain.value=.9,Dn.connect(i).connect(De.destination),kc=De.createBuffer(1,De.sampleRate*3,De.sampleRate);let e=kc.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=Math.random()*2-1;let t=De.createBufferSource(),n=De.createBiquadFilter(),s=De.createGain(),r=De.createOscillator(),a=De.createGain();t.buffer=kc,t.loop=!0,n.type="bandpass",n.frequency.value=330,n.Q.value=.5,s.gain.value=.07,r.frequency.value=.13,a.gain.value=.03,r.connect(a).connect(s.gain),t.connect(n).connect(s).connect(Dn),t.start(),r.start(),(await Pv).forEach((o,c)=>o&&De.decodeAudioData(o).then(u=>jr[kp[c]]=u,()=>{}))},ears(i,e,t){if(!De)return;let n=De.listener;n.positionX?(n.positionX.value=i.x,n.positionY.value=i.y,n.positionZ.value=i.z,n.forwardX.value=e.x,n.forwardY.value=e.y,n.forwardZ.value=e.z,n.upX.value=t.x,n.upY.value=t.y,n.upZ.value=t.z):(n.setPosition(i.x,i.y,i.z),n.setOrientation(e.x,e.y,e.z,t.x,t.y,t.z))},engine(i,e){if(!De||!jr[i])return null;let t=xn(e,1.1),n=De.createBufferSource(),s=De.createGain();return n.buffer=jr[i],n.loop=!0,n.playbackRate.value=i==="plane"?1.15+Math.random()*.2:1,s.gain.value=.55,n.connect(s).connect(t),n.start(0,Math.random()*jr[i].duration),{move:(r,a)=>{t.move(r),a&&(n.playbackRate.value=a)},stop:()=>{s.gain.setTargetAtTime(0,De.currentTime,.05),n.stop(De.currentTime+.3),setTimeout(()=>t.disconnect(),500)}}},smash(i,e=1){if(!De)return;let t=xn(i,3);jt(t,150,34,.28,1.3*e),Wt(t,5200,300,.3,.9*e);for(let n of[412,633,1120,1730])jt(t,n*(1+Math.random()*.1),n*.92,.25+Math.random()*.3,.13*e,"triangle",.01);zc("boom1",t,.95*e,1.05,.03)},bump(i){if(!De)return;let e=xn(i,2);jt(e,120,50,.14,.7),Wt(e,1800,300,.12,.4)},clang(i){if(!De)return;let e=xn(i,1.5);jt(e,900+Math.random()*500,500,.09,.25,"triangle"),Wt(e,4e3,1200,.05,.3,"highpass")},hurt(){De&&(jt(Dn,95,42,.3,.8),Wt(Dn,700,90,.25,.6))},fall(i,e){De&&zc("boom2",xn(i,9),1,.85,e)},gun(i){De&&zc("shot",xn(i,2.2),.5,.95+Math.random()*.15)},woosh(i){De&&Wt(xn(i,1),400,1400,.16,.25,"bandpass")},howl(){if(!De)return;let i=De.currentTime,e=De.createBiquadFilter(),t=De.createGain(),n=De.createWaveShaper(),s=new Float32Array(256);for(let r=0;r<256;r++)s[r]=Math.tanh((r/128-1)*5);n.curve=s,e.type="lowpass",e.Q.value=3,e.frequency.setValueAtTime(300,i),e.frequency.linearRampToValueAtTime(1150,i+.35),e.frequency.linearRampToValueAtTime(240,i+1.7),t.gain.setValueAtTime(.001,i),t.gain.linearRampToValueAtTime(.75,i+.15),t.gain.setValueAtTime(.75,i+.9),t.gain.exponentialRampToValueAtTime(.001,i+1.9),n.connect(e).connect(t).connect(Dn);for(let r of[1,1.51,2.02]){let a=De.createOscillator(),o=De.createOscillator(),c=De.createGain();a.type="sawtooth",a.frequency.setValueAtTime(62*r,i),a.frequency.linearRampToValueAtTime(104*r,i+.35),a.frequency.linearRampToValueAtTime(48*r,i+1.8),o.frequency.value=23+r*5,c.gain.value=14*r,o.connect(c).connect(a.frequency),a.connect(n),a.start(i),o.start(i),a.stop(i+1.9),o.stop(i+1.9)}Wt(Dn,900,200,1.6,.5,"bandpass")},beast(i,e=1){if(!De)return;let t=De.currentTime,n=.7+e,s=xn(i,4),r=De.createBiquadFilter(),a=De.createBiquadFilter(),o=De.createGain(),c=De.createWaveShaper(),u=new Float32Array(256);for(let l=0;l<256;l++)u[l]=Math.tanh((l/128-1)*7);c.curve=u,r.type="lowpass",r.Q.value=4,r.frequency.setValueAtTime(240,t),r.frequency.linearRampToValueAtTime(900+e*500,t+n*.28),r.frequency.linearRampToValueAtTime(200,t+n),a.type="peaking",a.frequency.setValueAtTime(420,t),a.frequency.linearRampToValueAtTime(760,t+n*.4),a.frequency.linearRampToValueAtTime(300,t+n),a.gain.value=12,a.Q.value=2,o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.95*Math.min(1.2,e),t+.12),o.gain.setValueAtTime(.8*Math.min(1.2,e),t+n*.6),o.gain.exponentialRampToValueAtTime(.001,t+n),c.connect(r).connect(a).connect(o).connect(s);for(let[l,d]of[[1,27],[1.34,31],[2.7,43]]){let h=De.createOscillator(),m=De.createOscillator(),_=De.createGain();h.type="sawtooth",h.frequency.setValueAtTime(48*l,t),h.frequency.linearRampToValueAtTime(92*l,t+n*.3),h.frequency.linearRampToValueAtTime(34*l,t+n),m.type="square",m.frequency.value=d,_.gain.value=20*l,m.connect(_).connect(h.frequency),h.connect(c),h.start(t),m.start(t),h.stop(t+n),m.stop(t+n)}Wt(s,1500,320,n,.7*e,"bandpass"),Wt(s,180,60,n*1.1,1.1*e)},thump(i,e=1){if(!De)return;let t=xn(i,2.4);jt(t,135,38,.22,1.3*e),Wt(t,1500,160,.16,.8*e)},snap(i){if(!De)return;let e=xn(i,2);jt(e,260,70,.1,.9,"square"),Wt(e,5200,900,.09,.9)},squish(i){if(!De)return;let e=xn(i,1.2);Wt(e,1700,260,.13,.55,"bandpass"),jt(e,230,70,.12,.45)},chest(){De&&(jt(Dn,120,52,.16,.9),Wt(Dn,500,90,.08,.4))},cannon(i){if(!De)return;let e=xn(i,3);zc("boom2",e,1,1.5),jt(e,130,34,.3,1),Wt(e,3e3,200,.25,.7)},good(){De&&[392,523,659,784].forEach((i,e)=>jt(Dn,i,i,.35,.22,"triangle",e*.09))},step(i,e=1){if(!De)return;let t=xn(i,2);jt(t,62,30,.3,.9*e),Wt(t,380,60,.22,.5*e)},crunch(i,e=1){if(!De)return;let t=xn(i,1.6);Wt(t,3400,500,.16,.7*e);for(let n of[310,520,870,1390])jt(t,n*(1+Math.random()*.3),n*.55,.1+Math.random()*.16,.16*e,"square",Math.random()*.05);jt(t,110,45,.16,.7*e),Wt(t,7e3,5200,.3,.16*e,"highpass",.04)},wall(i,e=1){if(!De)return;let t=xn(i,2.2);jt(t,92,30,.34,1.2*e),Wt(t,2400,160,.5,.9*e),Wt(t,900,90,1.1,.5*e,"lowpass",.1);for(let n=0;n<6;n++)Wt(t,1900+Math.random()*2500,500,.05,.35*e,"bandpass",.15+Math.random()*.8);Wt(t,8e3,6e3,.35,.14*e,"highpass",.03)},roar(i,e=1){if(!De)return;let t=xn(i,5);Wt(t,260,60,3.4,1.5*e),Wt(t,1300,140,2.6,.55*e),jt(t,44,24,2.6,1.1*e)},music(i,e){if(!De)return;if(!e){er=0;return}Xi||(Xi=De.createGain(),Xi.gain.value=.34,Xi.connect(Dn));let t=De.currentTime;for((!er||er<t-.5)&&(er=t+.1);er<t+.16;){let n=zp++%16,s=Math.floor(zp/16)%4,r=Math.max(0,er-t),a=(o,c,u=.3)=>{jt(Xi,o,o*.42,u,c,"sine",r),Wt(Xi,700,90,.07,c*.4,"lowpass",r)};if(n===0&&a(88,1.2,.5),(n===6||n===10)&&a(74,.8),i>.25&&((n===3||n===14)&&a(110,.6,.2),n%4===2&&Wt(Xi,6500,4200,.05,.22,"highpass",r)),i>.5){if(n%2===0){let o=[55,55,65.4,49][s]*(n===12?1.5:1);jt(Xi,o,o*.99,.17,.42,"triangle",r),jt(Xi,o*2,o*1.98,.12,.1,"sawtooth",r)}(n===13||n===15)&&a(150,.5,.14)}if(i>.75&&(n===0||n===11))for(let o of[1,1.5,2])jt(Xi,[110,110,130.8,98][s]*o,[110,110,130.8,98][s]*o*.985,n?.22:.5,.13,"sawtooth",r);er+=60/(92+i*26)/4}},scream(i){if(!De)return;let e=xn(i,2);for(let t=0;t<5;t++){let n=De.currentTime+Math.random()*.5,s=520+Math.random()*620,r=.35+Math.random()*.6,a=De.createOscillator(),o=De.createOscillator(),c=De.createGain(),u=De.createBiquadFilter(),l=De.createGain();a.type="sawtooth",a.frequency.setValueAtTime(s*.8,n),a.frequency.linearRampToValueAtTime(s*1.25,n+r*.3),a.frequency.linearRampToValueAtTime(s*.75,n+r),o.frequency.value=6+Math.random()*3,c.gain.value=22,o.connect(c).connect(a.frequency),u.type="bandpass",u.frequency.value=1100+Math.random()*900,u.Q.value=2.2,l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.13,n+.06),l.gain.exponentialRampToValueAtTime(.001,n+r),a.connect(u).connect(l).connect(e),a.start(n),o.start(n),a.stop(n+r),o.stop(n+r)}},spray(i){if(De){let e=xn(i,1.6);Wt(e,5200,2600,9,.4,"highpass"),Wt(e,900,500,9,.22,"bandpass")}},drum(){if(De)for(let i=0;i<4;i++)jt(Dn,105,44,.22,.8,"sine",i*.17)},end(){De&&jt(Dn,220,55,1.2,.5,"triangle")}};var tn=(i,e)=>i+Math.random()*(e-i),Qr=K(0,1,0),Lv=new ft,Ci=K(),wn=K(),Hp=new et,Vp=(i,e,t)=>{Hp.lookAt(K(),e,Qr),i.quaternion.setFromRotationMatrix(Hp).multiply(Lv.setFromAxisAngle(K(0,0,1),t))},Nv={plane:[[K(0,.01,-.02),K(.05,.06,.3)],[K(0,.015,-.155),K(.36,.07,.07)]],heli:[[K(0,.1,0),K(.09,.1,.22)],[K(0,.11,.35),K(.04,.06,.2)],[K(0,.2,.01),K(.3,.02,.3)]]},Dv={plane:["#c9a93a","#2c6ea0","#b8b4a8","#3c3834"],heli:["#4a5320","#77786e","#23251f"]};async function Gp(i,e,t,n){let s={},r={},a={plane:["body","tail","wing"],heli:["body","tail"]};for(let f of["plane","heli"]){r[f]=new kn({map:await Ri(f+".webp"),roughness:f==="plane"?.42:.7,metalness:.08,side:Bt});for(let v of a[f]){let y=Es(`${f}_${v}`),S=new Rt;S.setAttribute("position",new bt(y.pos,3)),S.setAttribute("normal",new bt(y.nor,3)),S.setAttribute("uv",new bt(y.uv,2)),S.setIndex(new bt(y.idx,1)),S.computeBoundingBox();let E=S.boundingBox.getCenter(K());S.translate(-E.x,-E.y,-E.z),s[f+v]=[S,E]}}let o=(f,v,y)=>{let S=Object.assign(document.createElement("canvas"),{width:128,height:128}),E=S.getContext("2d");E.translate(64,64);for(let g=0;g<120;g++)E.fillStyle=`rgba(${v},${.12+.3*Math.abs(Math.cos(g/120*Math.PI*y))**10})`,E.beginPath(),E.moveTo(0,0),E.arc(0,0,63,g/120*6.2832,(g+1.1)/120*6.2832),E.fill();let M=new ts(S);return M.colorSpace=Ht,[new Pa(f,28),new $t({map:M,transparent:!0,depthWrite:!1,side:Bt,color:"#9a8878"})]},c=o(.098,"60,45,34",2),u=o(.49,"30,30,30",2),l=[],d=[],h=[],m=[],_={L:l,wrecks:d,bul:h,flying:m},T=f=>{let v=new Qt;v.userData.parts=a[f].map(S=>{let[E,M]=s[f+S],g=new Tt(E,r[f]);return g.position.copy(M),g.name=S,v.add(g),g});let y=new Tt(...f==="plane"?c:u);return f==="plane"?y.position.set(0,.009,-.246):(y.rotation.x=-Math.PI/2,y.position.set(0,.2,.015)),y.renderOrder=4,v.add(y),v.userData.spin=y,v},x=(f,v,y)=>{let S=K(0,f.kind==="plane"?.04:.02,-.26).applyQuaternion(f.g.quaternion).add(f.p),E=v.clone().sub(S).normalize().multiplyScalar(y);h.push({p:S,v:E,life:5,who:f}),be.gun(S),e.cloud(S,.05,.1,2,10,.08)};return Object.assign(_,{clear(){for(let f of l)i.remove(f.g),f.snd?.stop();l.length=0,h.length=0;for(let f of m)i.remove(f.g);m.length=0},shell(f,v,y,S=0){h.push({p:f.clone(),v:v.clone(),life:7,big:!0,who:y,g:S,s:0})},grab(f,v){let y=-1,S=v;if(l.forEach((M,g)=>{let p=M.p.distanceTo(f);p<S&&(S=p,y=g)}),y<0)return null;let E=l[y];return l.splice(y,1),E.snd?.stop(),E},hurl(f,v){f.v.copy(v),f.t=0,f.ax=K(tn(-1,1),tn(-1,1),tn(-1,1)).normalize(),m.push(f)},add(f,v,y,S=0){let E=-S+tn(-.9,.9),M=T(f),g={kind:f,g:M,p:K(Math.sin(E)*24+y.x,tn(3.6,5),-Math.cos(E)*24+y.z),v:K(),roll:0,t:0,mode:"come",side:Math.random()<.5?-1:1,next:tn(1,2),gone:0,hp:1,wave:v,passes:0,shy:0};return g.goal=K(),g.v.copy(y).sub(g.p).normalize().multiplyScalar(5),l.push(g),i.add(M),g.snd=be.engine(f,g.p),this.aim(g,y),g},aim(f,v){let y=Ci.copy(f.p).sub(v).setY(0).normalize(),S=wn.crossVectors(y,Qr);if(f.goal.copy(v).addScaledVector(y,f.kind==="plane"?.5:.84).addScaledVector(S,f.side*(f.kind==="plane"?tn(.42,.6):tn(0,.3))),f.goal.y=v.y+(f.kind==="plane"?tn(-.32,.08):tn(-.42,-.2)),f.goal.y=Math.max(.75,f.goal.y),f.off=(f.off||K()).copy(f.goal).sub(v),f.kind==="heli"||n.solid(f.goal,.3)){let E=-1;for(let M=0;M<10;M++){let g=Math.random()*6.283,p=f.kind==="plane"?.7:.92;wn.set(Math.sin(g)*p,f.off.y,-Math.cos(g)*p);let A=!n.solid(Ci.copy(v).add(wn),.3),w=(A?2:0)+wn.dot(y)*.8+Math.random()*.3;w>E&&(E=w,f.off.copy(wn))}}},update(f,v,y,S,E){for(let g=l.length-1;g>=0;g--){let p=l[g],A=p.p.distanceTo(y),w=1+Math.min(1,p.wave*.07);p.t+=f,p.shy-=f,p.goal.copy(y).add(p.off);let b=Ci,O;if(p.kind==="plane"){if(p.mode==="come"){O=gn(1.5,5,Xe((A-1.2)/6))*(A<2?1:w),b.copy(p.goal);let N=Math.hypot(p.goal.x-p.p.x,p.goal.z-p.p.z);b.y=gn(p.goal.y,3.3,Xe((N-1.1)/2.6)),b.sub(p.p);let I=b.dot(p.v);(b.length()<.16||A<1.4&&I<0)&&(p.mode="pass",p.out=p.v.clone().normalize(),p.passT=0,be.woosh(p.p)),b.normalize().multiplyScalar(O)}else{p.passT+=f;let N=p.out;if(O=gn(1.9,9,Xe((p.passT-.35)/1.5)),b.copy(N).setY(.75+(p.p.y>3.6?-.7:0)).normalize().multiplyScalar(O),p.passT>3.2){if(p.out.applyAxisAngle(Qr,f*1.5*p.side),A>15){if(p.passes++,p.passes>2){this.drop(g),E.away(p);continue}p.mode="come",p.side*=-1,this.aim(p,y)}A>34&&(p.mode="come",this.aim(p,y))}}p.v.lerp(b,1-Math.exp(-f*(A<3?7:2.2)));let P=wn.copy(p.v).cross(b).y;p.roll+=(Xe(P*.12+(p.mode==="pass"&&p.passT<.7?p.side*.45:0),-.9,.9)-p.roll)*Math.min(1,f*3),p.p.addScaledVector(p.v,f),Vp(p.g,p.v,p.roll)}else{let P=p.mode==="come"?2.6:0;if(p.mode==="come")b.copy(p.p).sub(y).setY(0).normalize().multiplyScalar(P).add(y),b.y=(A>4.5?3.3:2.5)+Math.sin(v+p.side)*.15,p.hover=(p.hover||0)+(A<3.6?f:0),p.hover>2.2&&(p.mode="near",p.nearT=0,this.aim(p,y));else if(p.mode==="near")b.copy(p.goal),Math.hypot(p.goal.x-p.p.x,p.goal.z-p.p.z)>.7&&(b.y=2.3),b.x+=Math.sin(v*1.7+p.side)*.08,b.y+=Math.sin(v*2.3)*.05,p.nearT+=f,p.nearT>5&&(p.mode="back",p.backT=0,p.passes++,p.passes>2&&(p.leave=!0));else{if(b.copy(p.p).sub(y).setY(0).normalize().multiplyScalar(p.leave?40:2.6).add(y),b.y=p.leave?7:2.6,p.backT+=f,p.leave&&A>24){this.drop(g),E.away(p);continue}!p.leave&&p.backT>2&&(p.mode="come",p.hover=1.4)}b.sub(p.p);let N=b.length();b.multiplyScalar(Math.min(p.mode==="near"?1.7:4.5,N*1.4)/(N||1)),p.shy>0&&b.copy(p.v),p.v.lerp(b,1-Math.exp(-f*2.4)),p.p.addScaledVector(p.v,f),wn.copy(y).sub(p.p).setY(0).normalize(),p.mode==="near"&&wn.applyAxisAngle(Qr,p.side*.9),p.leave&&wn.copy(p.v).setY(0);let I=p.fw||=wn.clone();I.lerp(wn,1-Math.exp(-f*2.5)).normalize(),Vp(p.g,I,Xe(-p.v.dot(Ci.crossVectors(I,Qr))*.12,-.4,.4)),p.g.rotateX(Xe(-p.v.dot(I)*.05,-.35,.35))}if(p.g.position.copy(p.p),p.g.userData.spin.rotateZ(f*27),p.snd?.move(p.p,p.kind==="plane"?1.2-Xe(p.v.dot(Ci.copy(p.p).sub(y).normalize())*.02,-.2,.2):0),p.p.y<4.6&&n.solid(p.p,.1)){E.into(p),this.smash(g,p.p.clone(),p.v.clone(),E,null);continue}if(p.next-=f,p.next<0&&(p.kind==="plane"&&p.mode==="come"&&A>2.4&&A<6.5||p.kind==="heli"&&p.mode==="come"&&A<4)){p.burst=(p.burst||0)+1,p.next=p.burst%3?.16:tn(2.4,3.6)/w;let P=.16+.5/(1+p.wave*.25);x(p,Ci.copy(y).add(wn.set(tn(-P,P),tn(-P-.2,P*.6),tn(-P,P))),4.6)}if(p.shy<=0&&A<2.2)for(let P of S){if(!P.on||P.rest>0)continue;let N=4,I=null;for(let G=1;G<=N&&!I;G++){let B=Ci.copy(P.last).lerp(P.knuckle,G/N),X=p.g.worldToLocal(wn.copy(B));for(let[z,ce]of Nv[p.kind]){let we=Math.max(0,Math.abs(X.x-z.x)-ce.x),q=Math.max(0,Math.abs(X.y-z.y)-ce.y),Ae=Math.max(0,Math.abs(X.z-z.z)-ce.z);if(we*we+q*q+Ae*Ae<.0095){I=B.clone();break}}}if(!I)continue;let F=P.vel.length(),V=Ci.copy(P.vel).sub(p.v).length();if(F>1.15||F>.6&&V>2.4){P.rest=.12,this.smash(g,I,P.vel,E,P);break}p.shy=.45,P.rest=.2,p.v.addScaledVector(P.vel,.9).addScaledVector(Ci.copy(p.p).sub(y).normalize(),.8),be.bump(I),e.burst(I,P.vel,null,6,.5),E.touch(P);break}}let M=0;for(let g=h.length-1;g>=0;g--){let p=h[g],A=Ci.copy(p.p);p.life-=f,p.g&&(p.v.y-=p.g*f),p.p.addScaledVector(p.v,f),p.big&&(p.s-=f)<0&&(p.s=.09,e.smoke(p.p,p.v,.55));let w=p.life<0||p.p.y<.03||!!n.solid(p.p);p.big&&(p.back&&E.strike(p.p))&&(w=!0),p.big&&w&&E.shell(p.p,p);for(let b of S)if(b.on&&!w&&!p.back)for(let[O,P,N]of[[b.wrist,b.knuckle,.12],[b.wrist,b.elbow,.11]]){let I=wn.copy(P).sub(O),F=Xe(p.p.clone().sub(O).dot(I)/I.lengthSq());if(p.p.distanceTo(I.multiplyScalar(F).add(O))<N+(p.big?.13:.06)){if(p.big&&b.vel.length()>.9){p.back=!0,p.g=0,p.life=5;let V=p.who&&!p.who.gone?p.who.p.clone().sub(p.p):b.vel.clone();p.v.copy(V.normalize().multiplyScalar(7)),E.parry(b,p);break}w=!0,p.big&&E.shell(p.p,p),e.burst(p.p,p.v.clone().multiplyScalar(-.15),null,7,.6),be.clang(p.p),E.block(b);break}}if(!w&&!p.back){let b=wn.copy(y);b.y-=.12;let O=p.p.clone().sub(A),P=Xe(b.clone().sub(A).dot(O)/(O.lengthSq()||1));A.clone().addScaledVector(O,P).distanceTo(b)<.3&&(w=!0,E.hurt(p))}if(w){h.splice(g,1);continue}if(M<e.bullets.n){let b=_.o||=new Ft;b.position.copy(p.p),b.quaternion.setFromUnitVectors(Qr,wn.copy(p.v).normalize()),p.big?b.scale.set(.022,.12,.022):b.scale.set(.006,.22,.006),b.updateMatrix(),e.bullets.I.setMatrixAt(M++,b.matrix)}}for(let g=M;g<(_.was||0);g++)e.bullets.I.setMatrixAt(g,e.OFF);_.was=M,e.bullets.I.instanceMatrix.needsUpdate=!0;for(let g=m.length-1;g>=0;g--){let p=m[g];p.t+=f,p.v.y-=2.6*f,p.p.addScaledVector(p.v,f),p.g.position.copy(p.p),p.g.rotateOnAxis(p.ax,f*4),(n.solid(p.p,.1)||p.p.y<.06||p.t>6)&&(i.remove(p.g),m.splice(g,1),E.crashed(p))}for(let g=d.length-1;g>=0;g--){let p=d[g];p.t+=f,p.v.y-=2.8*f,p.main&&p.t>.12&&!p.bang&&n.solid(p.m.position,.12)&&(p.bang=1,E.wreck(p.m.position,p.v),p.v.multiplyScalar(.35)),p.m.position.addScaledVector(p.v,f),p.m.rotateOnAxis(p.ax,p.w*f),p.s-=f,p.s<0&&p.t<2.2&&(p.s=p.main?.07:.13,e.smoke(p.m.position,p.v,p.main?1.1:.7)),(!p.main&&p.t>3||p.m.position.y<.08)&&(p.main&&(e.boom(p.m.position,1.5),be.fall(p.m.position,0),E.wreck(p.m.position,p.v)),i.remove(p.m),d.splice(g,1))}},drop(f){let v=l[f];i.remove(v.g),v.snd?.stop(),l.splice(f,1)},smash(f,v,y,S,E){let M=l[f],g=M.g,p=y.clone().clampLength(1.5,7);g.updateMatrixWorld(!0);for(let A of g.userData.parts){i.attach(A);let w=A.name==="body"?1:1.25;d.push({m:A,main:A.name==="body",v:M.v.clone().multiplyScalar(.35).addScaledVector(p,w*.75).add(K(tn(-.8,.8),tn(.6,1.7),tn(-.8,.8))),ax:K(tn(-1,1),tn(-1,1),tn(-1,1)).normalize(),w:tn(4,10),t:0,s:0})}e.boom(Ci.copy(v).addScaledVector(p,.05).clone(),.85,p.clone()),e.burst(v,p,Dv[M.kind],34,1),be.smash(v),this.drop(f),S.kill(M,E,y.length())}}),_}var vt=.41333,Ct=.24,Xn=8,qn=5.2,ti=5,fi=7,an=ti*Xn/2,on=fi*qn/2,Uv=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},ea=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},Ph=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Wp=[[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],go=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.k=0}quad(e,t,n,s,r,a=1){for(let o=0;o<4;o++){let c=e[o],u=a*(.55+.45*Xe(c[1]/1.1));this.p.push(c[0],c[1],c[2]),this.n.push(t[0]*127,t[1]*127,t[2]*127,0),this.u.push(n[o*2],n[o*2+1]),this.c.push(Xe(s[0]*u/1.3)*255,Xe(s[1]*u/1.3)*255,Xe(s[2]*u/1.3)*255,r)}this.k++}box(e,t,n,s,r,a,o,c,u=.6,l=!1){let d=[e,s],h=[t,r],m=[n,a];Ph.forEach((_,T)=>{if(T===3&&!l)return;let x=Wp[T].map(v=>[d[v[0]],h[v[1]],m[v[2]]]),f=x.flatMap(v=>_[0]?[v[2]/u,v[1]/u]:_[1]?[v[0]/u,v[2]/u]:[v[0]/u,v[1]/u]);this.quad(x,_,f,o,c)})}geo(){let e=new Rt;e.setAttribute("position",new bt(new Float32Array(this.p),3)),e.setAttribute("nor",new bt(new Int8Array(this.n),4,!0)),e.setAttribute("uv",new bt(new Float32Array(this.u),2)),e.setAttribute("col",new bt(new Uint8Array(this.c),4,!0));let t=new(this.k*4>65535?Uint32Array:Uint16Array)(this.k*6);for(let n=0;n<this.k;n++){let s=n*4,r=n*6;t[r]=s,t[r+1]=s+1,t[r+2]=s+2,t[r+3]=s,t[r+4]=s+2,t[r+5]=s+3}return e.setIndex(new bt(t,1)),e.computeBoundingSphere(),e}},Fv=20,Ov=21,us=(i,e,t,n)=>e>=0&&t>=0&&n>=0&&e<i.nx&&t<i.ny&&n<i.nz&&i.cells[e+i.nx*(n+i.nz*t)]===1;function Ih(i,e,t){let{x:n,z:s,nx:r,ny:a,nz:o,l:c,col:u,a:l,s:d,row:h}=e,m=n+r*vt,_=s+o*vt,T=a*Ct,x=e.y0||0,f=c>4?[.42,.44,.46]:[u[0]*.95,u[1]*.9,u[2]*.8],v=(E,M)=>[l,d,l+E/4,d,l+E/4,d+M/8,l,d+M/8],y=(E,M)=>[E/4,h/4+.004,(E+M)/4,h/4+.004,(E+M)/4,h/4+.246,E/4,h/4+.246];if(!e.hurt){let E=[[[n,_],[m,_],[0,0,1],r],[[m,s],[n,s],[0,0,-1],r],[[m,_],[m,s],[1,0,0],o],[[n,s],[n,_],[-1,0,0],o]];for(let[w,b,O,P]of E){i.quad([[w[0],0,w[1]],[b[0],0,b[1]],[b[0],Ct,b[1]],[w[0],Ct,w[1]]],O,y(l*4,P),[1,1,1],9,1.4);let N=Math.min(a,6);if(i.quad([[w[0],Ct,w[1]],[b[0],Ct,b[1]],[b[0],N*Ct,b[1]],[w[0],N*Ct,w[1]]],O,v(P,N-1),u,c),a>N){let I=v(P,a-N),F=(N-1)/8;for(let V of[1,3,5,7])I[V]+=F;i.quad([[w[0],N*Ct,w[1]],[b[0],N*Ct,b[1]],[b[0],T,b[1]],[w[0],T,w[1]]],O,I,u,c)}}i.quad([[n,T,_],[m,T,_],[m,T,s],[n,T,s]],[0,1,0],[n,_,m,_,m,s,n,s],[.8,.78,.75],7);let M=.03,g=.055,p=.035,A=T-.05;if(i.box(n-M,A,_-p,m+M,T+g,_+M,f,8,.6,!0),i.box(n-M,A,s-M,m+M,T+g,s+p,f,8,.6,!0),i.box(n-M,A,s+p,n+p,T+g,_-p,f,8,.6,!0),i.box(m-p,A,s+p,m+M,T+g,_-p,f,8,.6,!0),t)return;c<5&&(i.box(n-.018,Ct-.012,s-.018,m+.018,Ct+.02,_+.018,f,8,.6,!0),a>5&&i.box(n-.012,Ct*(a-1)-.01,s-.012,m+.012,Ct*(a-1)+.012,_+.012,f,8,.6,!0));for(let[w,b,O,P,N]of e.junk)i.box(w,T,b,w+O,T+N,b+P,[.62,.6,.56],8);if(e.fire&&c<5)for(let w=1;w<a-1;w++){let b=e.fire,O=e.front>0?_:s,P=e.front,N=.2,I=w*Ct+.01,F=.075,V=[.1,.09,.085];i.box(b,I,Math.min(O,O+P*F),b+N,I+.008,Math.max(O,O+P*F),V,8,.6,!0);let G=O+P*F;i.box(b,I+.05,Math.min(G,G-P*.005),b+N,I+.056,Math.max(G,G-P*.005),V,8);for(let B=0;B<=4;B++)i.box(b+B*N/4-.002,I,Math.min(G,G-P*.004),b+B*N/4+.002,I+.055,Math.max(G,G-P*.004),V,8);if(w<a-2){let B=b+.03,X=b+N-.03,[z,ce]=w%2?[B,X]:[X,B],we=O+P*.03,q=O+P*.055;i.quad([[z,I,we],[z,I,q],[ce,I+Ct,q],[ce,I+Ct,we]],[0,1,0],[0,0,.1,0,.1,.1,0,.1],V,8),i.quad([[z,I,q],[z,I,we],[ce,I+Ct,we],[ce,I+Ct,q]],[0,-1,0],[0,0,.1,0,.1,.1,0,.1],V,8)}}return}let S=(E,M,g)=>{let p=0;for(let P=0;P<8;P++){let N=E-(P&1),I=M-(P>>1&1),F=g-(P>>2);if(N>=0&&I>=0&&F>=0&&N<r&&I<a&&F<o&&!us(e,N,I,F)){p=1;break}}let A=n+E*vt,w=x+M*Ct,b=s+g*vt;if(!p)return[A,w,b];let O=e.id*17;return[A+(ea(E+O,M,g)-.5)*.13,Math.max(x,w+(M?ea(E,M+O,g+5)-.5:0)*.1),b+(ea(E,M+9,g+O)-.5)*.13]};for(let E=0;E<a;E++)for(let M=0;M<o;M++)for(let g=0;g<r;g++)if(us(e,g,E,M))for(let p=0;p<6;p++){let A=Ph[p],w=g+A[0],b=E+A[1],O=M+A[2];if(us(e,w,b,O)||b<0&&!e.y0)continue;let P=Wp[p].map(I=>S(g+I[0],E+I[1],M+I[2])),N=w<0||O<0||w>=r||O>=o;if(p===2&&b>=e.full)i.quad(P,A,P.flatMap(I=>[I[0],I[2]]),[.8,.78,.75],7);else if(p===2||p===3)i.quad(P,A,P.flatMap(I=>[I[0]/vt,I[2]/vt]),[1,1,1],Ov);else if(!N)i.quad(P,A,[0,0,1,0,1,1,0,1],[.35+ea(g+e.id,E,M),ea(E,M+e.id,g),ea(M,g,E+e.id)],Fv,1.2);else{let I=p===4?g:p===5?r-1-g:p===0?o-1-M:M,F=(us(e,g+(A[0]?0:1),E,M+(A[0]?1:0))?0:.12)+(us(e,g,E+1,M)||E===a-1?0:.15),V=E+(e.lift||0);if(V===0)i.quad(P,A,y(l*4+I,1),[1,1,1],9,1.4-F);else{let G=l+I/4,B=d+(V-1)/8;i.quad(P,A,[G,B,G+.25,B,G+.25,B+.125,G,B+.125],u,c,1-F)}if(E===a-1&&a+(e.lift||0)>=e.full){let G=P[3],B=P[2],X=.03,z=P[2][1];i.box(Math.min(G[0],B[0])-(A[0]<0?X:0),z-.05,Math.min(G[2],B[2])-(A[2]<0?X:0),Math.max(G[0],B[0])+(A[0]>0?X:0)+.001,z+.055,Math.max(G[2],B[2])+(A[2]>0?X:0)+.001,f,8,.6,!0)}}}}var Bv=()=>{let i=Uv(41),e=[],t=[],n=0;for(let s=-9;s<fi+9;s++)for(let r=-6;r<ti+6;r++){let a=r>=0&&s>=0&&r<ti&&s<fi,o=(r+.5)*Xn-an,c=(s+.5)*qn-on,u=Math.hypot(o,c),l={cx:o,cz:c,list:[],inside:a};if(!(u>62)){for(let d of[0,1]){let h=0;for(;h<15;){let m=2+Math.floor(i()*3);15-h-m<2&&(m=15-h);let _=i(),T=5+Math.floor(i()**1.3*6);_>.8&&m>2&&(T=11+Math.floor(i()*8)),a||(T=Math.round(6+i()*10+(_>.7?12+i()*40:0)*Xe((u-18)/20)));let x=4,f=o-7.5*vt+h*vt,v=c+(d?0:-4*vt),y=T>8?[2,3,5,6,1,2][Math.floor(i()*6)]:[0,1,2,3,4,0,1,4,5][Math.floor(i()*9)],S=.8+i()*.4,E=(i()-.5)*.1,M={id:n++,x:f,z:v,nx:m,ny:T,nz:x,full:T,l:y,col:[S*(1+E),S,S*(1-E)],a:Math.floor(i()*4)/4,s:Math.floor(i()*8)/8,row:Math.floor(i()*4),cells:null,hurt:!1,junk:[],block:l,front:d?1:-1,y0:0,fire:0};if(a){M.cells=new Uint8Array(m*T*x).fill(1);for(let g=0;g<2+i()*3;g++){let p=.08+i()*.22,A=.08+i()*.2;M.junk.push([f+.1+i()*(m*vt-p-.2),v+.1+i()*(x*vt-A-.2),p,A,.06+i()*.16])}i()<.45&&(M.fire=f+.1+i()*(m*vt-.4))}l.list.push(M),h+=m}}(a?e:t).push(l)}}return{blocks:e,outer:t}};function Xp(i,e,t,n){let{blocks:s,outer:r}=Bv(),a=[],o=new Set,c=new Qt;i.add(c);let u=0,l=0,d=e.solids,h=f=>{let v=new go;for(let S of f.list)S.ny&&Ih(v,S);let y=v.geo();f.mesh?(f.mesh.geometry.dispose(),f.mesh.geometry=y):(f.mesh=new Tt(y,t),f.mesh.matrixAutoUpdate=!1,c.add(f.mesh),d.add(f.mesh)),f.mesh.visible=v.k>0},m=()=>{l=u=0;for(let f of a)i.remove(f.m);a.length=0;for(let f of s){for(let v of f.list)v.ny=v.full,v.cells=new Uint8Array(v.nx*v.ny*v.nz).fill(1),v.hurt=!1,v.dead=!1,u+=v.cells.length;h(f)}e.dirty=!0};m();{let f={};for(let v of r){let y=Math.floor((Math.atan2(v.cx,v.cz)/Math.PI+1)*8)%16;(f[y]||=[]).push(v)}for(let v of Object.values(f)){let y=new go;for(let E of v)for(let M of E.list)Ih(y,M,Math.hypot(E.cx,E.cz)>30);let S=new Tt(y.geo(),t);S.matrixAutoUpdate=!1,c.add(S),d.add(S)}}let _=(f,v,y)=>{let S=[],E=Math.floor((f-y+an)/Xn),M=Math.floor((f+y+an)/Xn),g=Math.floor((v-y+on)/qn),p=Math.floor((v+y+on)/qn);for(let A=Math.max(0,g);A<=Math.min(fi-1,p);A++)for(let w=Math.max(0,E);w<=Math.min(ti-1,M);w++)for(let b of s[A*ti+w].list)!b.dead&&f+y>b.x&&v+y>b.z&&f-y<b.x+b.nx*vt&&v-y<b.z+b.nz*vt&&S.push(b);return S};s.sort((f,v)=>f.cz-v.cz||f.cx-v.cx);let T=(f,v,y,S)=>K(f.x+(v+.5)*vt,(f.y0||0)+(y+.5)*Ct,f.z+(S+.5)*vt),x={near:_,falls:a,blocks:s,top(f,v,y){let S=0;for(let E of _(f,v,.06)){let M=Math.floor((f-E.x)/vt),g=Math.floor((v-E.z)/vt);if(!(M<0||g<0||M>=E.nx||g>=E.nz)){for(let p=Math.min(E.ny-1,Math.floor(y/Ct+.01)-1);p>=0;p--)if(us(E,M,p,g)){S=Math.max(S,(p+1)*Ct);break}}}return S},fresh:m,share:()=>l/u,solid(f,v=0,y=0){if(f.y>4.6||Math.abs(f.x)>an||Math.abs(f.z)>on)return null;for(let S of _(f.x,f.z,v))if(!(f.y-v>S.ny*Ct))for(let E=Math.max(0,Math.floor((f.z-v-S.z)/vt));E<=Math.min(S.nz-1,Math.floor((f.z+v-S.z)/vt));E++)for(let M=Math.max(0,Math.floor((f.x-v-S.x)/vt));M<=Math.min(S.nx-1,Math.floor((f.x+v-S.x)/vt));M++)for(let g=Math.max(y,Math.floor((f.y-v)/Ct));g<=Math.min(S.ny-1,Math.floor((f.y+v)/Ct));g++){if(!us(S,M,g,E))continue;let p=Math.max(S.x+M*vt-f.x,0,f.x-S.x-(M+1)*vt),A=Math.max(S.z+E*vt-f.z,0,f.z-S.z-(E+1)*vt),w=Math.max(g*Ct-f.y,0,f.y-(g+1)*Ct);if(p*p+w*w+A*A<=v*v)return S}return null},hit(f,v,y,S){let E=0;for(let M of _(f.x,f.z,v)){if(f.y-v>M.ny*Ct)continue;let g=0;for(let p=0;p<M.ny;p++)for(let A=0;A<M.nz;A++)for(let w=0;w<M.nx;w++){if(!us(M,w,p,A))continue;let b=Math.max(M.x+w*vt-f.x,0,f.x-M.x-(w+1)*vt),O=Math.max(M.z+A*vt-f.z,0,f.z-M.z-(A+1)*vt),P=Math.max(p*Ct-f.y,0,f.y-(p+1)*Ct);b*b+P*P+O*O>v*v||(M.cells[w+M.nx*(A+M.nz*p)]=0,g++,n.crumb(T(M,w,p,A),y,M,S))}g&&(l+=g,E+=g,M.hurt=!0,o.add(M.block),this.stand(M))}return E},stand(f){let{nx:v,ny:y,nz:S,cells:E}=f,M=v*S,g=new Uint8Array(E.length),p=[],A=y;for(let F=0;F<y;F++){let V=0;for(let G=0;G<M;G++)V+=E[F*M+G];if(V<M*.79){A=F;break}}for(let F=0;F<M;F++)E[F]&&(g[F]=1,p.push(F));for(;p.length;){let F=p.pop(),V=Math.floor(F/M),G=Math.floor(F%M/v),B=F%v;for(let[X,z,ce]of Ph){let we=V+z;if(!(we>A)&&us(f,B+X,we,G+ce)){let q=B+X+v*(G+ce+S*we);g[q]||(g[q]=1,p.push(q))}}}let w=y,b=0;for(let F=0;F<E.length;F++)E[F]&&!g[F]&&(w=Math.min(w,Math.floor(F/M)),b++);if(!b)return this.trim(f);let O={...f,junk:[],hurt:!0,cells:new Uint8Array(M*(y-w)),ny:y-w,lift:w,full:y,y0:w*Ct,src:f,v:0,tilt:0,ax:Math.random()-.5,az:Math.random()-.5,n:b},P=0,N=0,I=0;for(let F=0;F<M;F++)w&&!E[(w-1)*M+F]&&(P+=F%v-(v-1)/2,N+=Math.floor(F/v)-(S-1)/2,I++);I&&(O.ax+=N/I*.9,O.az-=P/I*.9);for(let F=w*M;F<E.length;F++)E[F]&&!g[F]&&(O.cells[F-w*M]=1,E[F]=0);if(l+=b,b<5){for(let F=0;F<O.cells.length;F++)O.cells[F]&&n.crumb(T(O,F%v,Math.floor(F/M),Math.floor(F%M/v)),K(),f);this.trim(f);return}this.trim(f),O.m=new Tt(new Rt,t),O.c=K(O.x+v*vt/2,O.y0,O.z+S*vt/2),this.shape(O),i.add(O.m),a.push(O),n.collapse(O,b)},shape(f){let v=new go,y=f.x,S=f.z,E=f.y0;f.x=-f.nx*vt/2,f.z=-f.nz*vt/2,f.y0=1e-6,Ih(v,f),f.x=y,f.z=S,f.y0=E,f.m.geometry.dispose(),f.m.geometry=v.geo()},trim(f){let v=f.nx*f.nz;for(;f.ny>0&&!f.cells.subarray((f.ny-1)*v,f.ny*v).some(y=>y);)f.ny--;f.ny||(f.dead=!0)},update(f){for(let v=a.length-1;v>=0;v--){let y=a[v],S=y.src,E=y.nx*y.nz,M=S.ny*Ct;y.v+=1.9*f,y.y0-=y.v*f,y.tilt=Math.min(.3,y.tilt+f*(.05+y.v*.09));let g=Math.hypot(y.ax,y.az)||1;if(y.m.position.set(y.c.x,y.y0,y.c.z),y.m.rotation.set(y.ax/g*y.tilt,0,y.az/g*y.tilt),y.y0<M-Ct*.5){for(let p=0;p<E;p++)y.cells[p]&&(p%y.nx===0||p%y.nx===y.nx-1||p<y.nx||p>=E-y.nx)&&n.crumb(K(y.x+(p%y.nx+.5)*vt,Math.max(.06,M),y.z+(Math.floor(p/y.nx)+.5)*vt),K((p%y.nx-(y.nx-1)/2)*.5,.5,(Math.floor(p/y.nx)-(y.nz-1)/2)*.5),S,!0);if(n.thud(K(y.c.x,M,y.c.z),y),y.cells=y.cells.slice(E),y.ny--,y.lift++,y.y0+=Ct,y.v*=.62,S.ny){let p=S.ny-1;for(let A=0;A<E;A++)S.cells[p*E+A]&&(S.cells[p*E+A]=0,l++);S.hurt=!0,x.trim(S),o.add(S.block)}if(y.ny<=0||!y.cells.some(p=>p)){i.remove(y.m),y.m.geometry.dispose(),a.splice(v,1),n.down(y);continue}x.shape(y)}}if(o.size){let v=0;for(let y of o)if(h(y),o.delete(y),++v>1)break;e.dirty=!0}}};return x}var zt=(i,e)=>i+Math.random()*(e-i),_n=new Ft,nb=new et().makeScale(0,0,0),qp=1/15,xo=K(),ta=K(),Hc=new ft,tr=K(),Lh=2.6,zv=["taxi","cop","sedan","wagon","pick","amb","tank","gas","zep1"],Yp=["#8d2f26","#2f4c6b","#3c4a3a","#c9c2b0","#23262b","#9a8a68","#6d7f8a","#5c2b3a","#dedbd2","#a55a2a"];function Zp(i,e,t,n){let r=`attribute vec4 tint; void main(){ vec3 p=position; float k=fract(tint.a), big=tint.a; if(big>.01){ vec3 s=sin(p.yzx*6.3+tint.r*9.)*cos(p.zxy*5.1+tint.g*7.); p.y*=1.-.62*big; p.y+=s.y*.1*big*step(.3,position.y); p.xz*=1.+.1*big; p+=s*.055*big; } vec4 w=instanceMatrix*vec4(p*${qp.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; if(big>.01) vN+=sin(position*3.7+tint.rgb*9.)*.28*big*length(instanceMatrix[0].xyz); vC=tint; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,o=e.flat(r,"vec3 n=normalize(vN); vec3 t=texture2D(uR,vU).rgb; float m=smoothstep(.4,.7,texture2D(uM,vU).r); t=mix(t,t*vC.rgb*1.9,m); t*=1.-.35*vC.a; vec3 v=normalize(vP-uCam), r=reflect(v,n); float s=lit(vP+n*.02); c=day(t,n,s)*mix(.35,1.,smoothstep(0.,.045,vP.y)); float lum=dot(t,vec3(.33)), f=(.04+.5*pow(1.-max(0.,-dot(v,n)),4.))*(1.-.7*vC.a); vec3 sk=mix(uHaze*.8,vec3(.4,.46,.66),smoothstep(.0,.7,r.y)); sk=mix(vec3(.08,.07,.07),sk,smoothstep(-.05,.18,r.y)); sk+=vec3(20.,12.,6.)*pow(max(0.,dot(r,uSun)),160.)*s; c=mix(c,sk,f);",{u:{uR:{value:e.cars},uM:{value:e.paint}},side:Bt}),c=(A,w,b)=>{let O=new Ti(A,b,w);O.frustumCulled=!1,O.instanceMatrix.setUsage(ki);let P=new bn(new Float32Array(w*4),4);return P.setUsage(ki),A.setAttribute("tint",P),O.count=0,i.add(O),{I:O,t:P}},u=A=>{let w=Es(A),b=new Rt;return b.setAttribute("position",new bt(w.pos,3)),b.setAttribute("normal",new bt(w.nor,3)),b.setAttribute("uv",new bt(w.uv,2)),b},l=zv.map((A,w)=>[c(u(`${w<6?"car_":""}${A}_near`),26,o),c(u(`${w<6?"car_":""}${A}_far`),52,o)]),d=(()=>{let A=[],w=[],b=[],O=(N,I,F,V,G)=>{N.index&&(N=N.toNonIndexed()),N.computeVertexNormals();let B=N.attributes.position,X=N.attributes.normal;for(let z=0;z<B.count;z++)A.push(B.getX(z)+I,B.getY(z)+F,B.getZ(z)+V),G?(xo.set(B.getX(z),B.getY(z)+.3,B.getZ(z)).normalize(),w.push(xo.x,xo.y,xo.z)):w.push(X.getX(z),X.getY(z),X.getZ(z)),b.push(G,0)};O(new Tn(.1,.17,3.4,6),0,1.7,0,0);for(let[N,I,F,V]of[[0,4.7,0,1.8],[.95,3.9,.5,1.3],[-.9,4.1,-.6,1.35]])O(new Va(V,1),N,I,F,1);let P=new Rt;return P.setAttribute("position",new yt(A,3)),P.setAttribute("normal",new yt(w,3)),P.setAttribute("uv",new yt(b,2)),P})(),h=c(d,170,e.flat(`attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*${qp.toFixed(5)},1.); if(uv.x>.5) w.xyz+=sin(uT*1.3+w.xyz*4.)*.004; vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=vec4(tint.rgb,uv.x); vU=position.xz+position.y*vec2(.7,1.3); gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); float k=fract(sin(dot(floor(vU*6.),vec2(12.99,78.23)))*43758.5), j=fract(sin(dot(floor(vU*13.),vec2(39.3,11.1)))*24634.6); if(vC.a>.5&&k*.5+j*.6<.3) discard; vec3 t=vC.a>.5?vC.rgb*(.45+.9*j):vec3(.12,.085,.06); n=normalize(n+(vec3(k,j,k*j)-.5)*.9); c=day(t,n,mix(.35,1.,lit(vP+n*.05)))+t*uHaze*.25;",{side:Bt})),m=230,_=(()=>{let A=new wi(1,1,1,2,2,2).toNonIndexed(),w=A.attributes.position;for(let b=0;b<w.count;b++){let O=w.getX(b),P=w.getY(b),N=w.getZ(b),I=F=>{let V=Math.sin(O*12.9+P*78.2+N*37.7+F)*43758.5;return V-Math.floor(V)-.5};w.setXYZ(b,O+I(1)*.32,P+I(2)*.32,N+I(3)*.32)}return A.computeVertexNormals(),A})(),T=c(_,m,e.flat("attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=tint; vU=(abs(normal.y)>.6?position.xz:abs(normal.x)>.5?position.zy:position.xy)*.22+tint.xy; gl_Position=projectionMatrix*viewMatrix*w; }","vec3 n=normalize(vN); vec3 t=texture(uW,vec3(vU,vC.a)).rgb*mix(.6,1.1,vC.z); c=day(t,n,lit(vP+n*.02))*mix(.4,1.,smoothstep(0.,.05,vP.y));",{u:{uW:{value:e.wall}}})),x=[],f=0;{let A=e.flat("attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*vec3(.3,.22,.26),1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=tint; vU=(abs(normal.y)>.6?position.xz:abs(normal.x)>.5?position.zy:position.xy)*.5+tint.xy; gl_Position=projectionMatrix*viewMatrix*w; }","vec3 n=normalize(vN); float k=step(.5,fract(sin(dot(floor(vU*2.+n.xy*2.),vec2(12.9,78.2)))*437.5)); vec3 t=texture(uW,vec3(vU,mix(10.,8.,k))).rgb; c=day(t,n,lit(vP+n*.02))*mix(.4,1.,smoothstep(0.,.05,vP.y));",{u:{uW:{value:e.wall}}}),w=_.clone(),b=_.clone();l.push([c(w,26,A),c(b,26,A)])}let v=[],y=[],S={cars:v,woods:y,bits:x,held:[null,null]},E=A=>A.rgb,M=A=>{A.ns?(A.p.x=-an+A.line*Xn+A.dir*-.27,A.a=A.dir>0?0:Math.PI):(A.p.z=-on+A.line*qn+A.dir*.27,A.a=A.dir>0?Math.PI/2:-Math.PI/2)};S.fresh=()=>{v.length=y.length=0,x.length=0,f=0,T.I.count=0,S.held=[null,null];let A=w=>{let b=w.t??[0,2,3,4,2,0,3,2,4,1,5][Math.floor(Math.random()*11)];if(v.filter(P=>P.t===b).length>=26)return;let O=new je(Yp[Math.floor(Math.random()*Yp.length)]);v.push({v:K(),w:K(),q:new ft,hurt:0,st:"drive",sp:0,...w,t:b,rgb:[O.r,O.g,O.b]})};for(let w=0;w<=ti;w++)for(let b=-on+.4;b<on;b+=zt(.8,1.8))A({ns:!0,line:w,dir:Math.random()<.5?1:-1,p:K(0,0,b),max:zt(.35,.7)});for(let w=0;w<=fi;w++)for(let b=-an+.4;b<an;b+=zt(.9,2.2))A({ns:!1,line:w,dir:Math.random()<.5?1:-1,p:K(b,0,0),max:zt(.35,.7)});for(let w of v)M(w);for(let w of t.blocks)for(let b of[-1,1])for(let O=-2.9;O<2.9;O+=.46)if(Math.random()<.3){A({st:"still",p:K(w.cx+O,0,w.cz+b*2.04)});let P=v[v.length-1];P.a=b>0?-Math.PI/2:Math.PI/2}for(let w of v)w.a===void 0&&M(w);[...t.blocks].sort(()=>Math.random()-.5).slice(0,20).forEach((b,O)=>{let P=O%2?1:-1,N=zt(-2.2,2.2);for(let I=v.length-1;I>=0;I--){let F=v[I];F.st==="still"&&Math.abs(F.p.x-b.cx-N)<.52&&Math.abs(F.p.z-b.cz-P*2.05)<.1&&v.splice(I,1)}A({t:7,st:"still",p:K(b.cx+N,0,b.cz+P*2.05),a:P>0?-Math.PI/2:Math.PI/2})});for(let w of t.blocks)for(let b of[-1,1])for(let O=-2.95;O<3;O+=.85)Math.random()<.55&&y.length<165&&y.push({p:K(w.cx+O+zt(-.1,.1),0,w.cz+b*1.82),a:zt(0,6),s:zt(.55,.95),rgb:[zt(.1,.26),zt(.17,.25),zt(.03,.06)],q:new ft,v:K(),w:K(),st:"still"})},S.crumb=(A,w,b,O)=>{let P=O?1:2;for(let N=0;N<P;N++){let I=x[f%m]||={p:K(),v:K(),w:K(),q:new ft};f++,I.p.copy(A).add(K(zt(-.12,.12),zt(-.06,.06),zt(-.12,.12))),I.v.copy(w).multiplyScalar(zt(.3,.75)).add(K(zt(-.5,.5),zt(.1,.9),zt(-.5,.5))),I.w.set(zt(-6,6),zt(-6,6),zt(-6,6));let F=zt(.05,.15);I.s=[F*zt(.8,1.7),F*zt(.4,.9),F*zt(.7,1.3)],I.c=[Math.random(),Math.random(),Math.random(),b.l<5&&b.l!==2&&Math.random()<.5?10:8],I.live=!0}};let g=(A,w)=>{A.hurt=Math.max(A.hurt,Xe(w*.22,.25,.8))};S.fling=(A,w)=>{(A.st==="drive"||A.st==="still"||A.st==="hunt")&&(A.q.setFromAxisAngle(tr.set(0,1,0),A.a||0),A.p.y=Math.max(A.p.y,.03)),A.st="loose",A.v.copy(w),A.w.set(zt(-1,1),zt(-1,1),zt(-1,1)).multiplyScalar(2+w.length()*1.6),A.hot=0},S.find=(A,w,b=v)=>{let O=null,P=w;for(let N of b){if(N.gone||N.st==="held"||N.st==="sky")continue;let I=xo.copy(N.p).setY(N.p.y+.04).distanceTo(A);I<P&&(P=I,O=N)}return O},S.step=(A,w)=>A.hurt<.95?(A.hurt=1,A.st=A.st==="loose"?"loose":"wreck",A.a!==void 0&&A.st==="wreck"&&A.q.setFromAxisAngle(tr.set(0,1,0),A.a),!0):!1;let p=0;return S.update=(A,w,b)=>{p++;for(let P=0;P<v.length;P++){let N=v[P];if(!N.gone){if(N.st==="drive"){let I=N.dir,F=N.ns?"z":"x",V=N.ns?on:an,G=N.want??N.max;if((P+p)%6===0){G=N.max;let B=w.x-N.p.x,X=w.z-N.p.z;(N.ns?Math.abs(B):Math.abs(X))<.4&&(N.ns?X:B)*I>-.1&&(N.ns?X:B)*I<1.3&&(G=0);for(let z of v){if(z===N||z.gone||z.st==="held")continue;let ce=N.ns?z.p.x-N.p.x:z.p.z-N.p.z,we=(z.p[F]-N.p[F])*I;Math.abs(ce)<.16&&we>0&&we<.55&&z.p.y<.3&&!(z.st==="drive"&&z.ns!==N.ns&&we<.2)&&(G=Math.min(G,z.st==="drive"&&z.ns===N.ns&&we>.42?z.sp:0))}N.want=G}N.sp+=Xe(G-N.sp,-A*2.2,A*.5),N.p[F]+=N.sp*I*A,N.p[F]*I>V&&(N.p[F]=-V*I)}else if(N.st==="loose"){N.v.y-=Lh*A,N.v.multiplyScalar(1-A*.15),N.p.addScaledVector(N.v,A);let I=N.w.length();I>.01&&N.q.premultiply(Hc.setFromAxisAngle(tr.copy(N.w).divideScalar(I),I*A));let F=N.v.length();if(F>.9&&!N.dud&&t.solid(ta.copy(N.p).setY(N.p.y+.04),.1)){if(g(N,F),b.crash(N,F,!0),N.thrown&&F>1.6){N.gone=!0;continue}N.v.multiplyScalar(-.25)}if(N.p.y<.02){if(N.p.y=.02,N.v.y<-.5&&(g(N,F),b.crash(N,F,!1),N.thrown&&F>2.2)){N.gone=!0;continue}if(N.v.y=Math.abs(N.v.y)*.28,N.v.x*=.7,N.v.z*=.7,N.w.multiplyScalar(.6),F<.35){N.st="wreck",N.thrown=!1,ta.set(0,1,0).applyQuaternion(N.q);let V=Math.abs(ta.y)>.5?K(0,Math.sign(ta.y),0):ta.clone().setY(0).normalize();N.q.premultiply(Hc.setFromUnitVectors(ta,V)),N.p.y=Math.abs(V.y)<.5?.06:V.y<0?.1*(1-N.hurt*.5):0}}(Math.abs(N.p.x)>60||Math.abs(N.p.z)>60)&&(N.gone=!0)}}}l.forEach(P=>P.forEach(N=>N.I.count=0));for(let P of v){if(P.gone)continue;let N=Math.hypot(P.p.x-w.x,P.p.z-w.z);if(N>26&&P.st!=="sky")continue;let I=l[P.t][N<3.2||P.st==="held"||P.st==="sky"?0:1],F=I.I.count;F>=I.I.instanceMatrix.count||(_n.position.copy(P.p),P.st==="drive"||P.st==="still"||P.st==="hunt"?_n.quaternion.setFromAxisAngle(tr.set(0,1,0),P.a):_n.quaternion.copy(P.q),_n.scale.setScalar(1),_n.updateMatrix(),I.I.setMatrixAt(F,_n.matrix),I.t.setXYZW(F,...P.rgb,P.hurt),I.I.count++)}l.forEach(P=>P.forEach(N=>{N.I.visible=N.I.count>0,N.I.instanceMatrix.needsUpdate=N.t.needsUpdate=!0}));let O=0;for(let P of y)if(!P.gone){if(P.st==="loose"&&(P.v.y-=Lh*A,P.p.addScaledVector(P.v,A),P.q.premultiply(Hc.setFromAxisAngle(tr.copy(P.w).normalize(),P.w.length()*A)),P.p.y<-.4)){P.gone=!0;continue}Math.hypot(P.p.x-w.x,P.p.z-w.z)>11||(_n.position.copy(P.p),P.st==="loose"?_n.quaternion.copy(P.q):_n.quaternion.setFromAxisAngle(tr.set(0,1,0),P.a),_n.scale.setScalar(P.s),_n.updateMatrix(),h.I.setMatrixAt(O,_n.matrix),h.t.setXYZW(O++,...P.rgb,1))}h.I.count=O,h.I.instanceMatrix.needsUpdate=h.t.needsUpdate=!0;for(let P=0;P<x.length;P++){let N=x[P];if(!N.live)continue;N.v.y-=Lh*A,N.p.addScaledVector(N.v,A);let I=N.w.length();I>.01&&N.q.premultiply(Hc.setFromAxisAngle(tr.copy(N.w).divideScalar(I),I*A));let F=N.s[1]*.35;N.p.y<F&&(N.p.y=F,N.v.y=Math.abs(N.v.y)*.2,N.v.x*=.6,N.v.z*=.6,N.w.multiplyScalar(.5),N.v.lengthSq()<.01&&(N.live=!1)),_n.position.copy(N.p),_n.quaternion.copy(N.q),_n.scale.set(...N.s),_n.updateMatrix(),T.I.setMatrixAt(P,_n.matrix),T.t.setXYZW(P,...N.c)}T.I.count=x.length,T.I.instanceMatrix.needsUpdate=T.t.needsUpdate=!0},S.add=A=>{let w={v:K(),w:K(),q:new ft,hurt:0,sp:0,rgb:[.5,.5,.5],...A};return v.push(w),w},S}var ws=(i,e)=>i+Math.random()*(e-i),nn=K(),hs=K(),kv=new ft,Hv=K(0,1,0),_o=(i,e)=>K(-an+i*Xn,0,-on+e*qn);function Kp(i,e,t,n,s){let r={tanks:[],ship:null};r.clear=()=>{r.tanks.length=0,r.ship=null},r.tank=o=>{let c=[];for(let d=0;d<=ti;d++)for(let h=0;h<=fi;h++){let m=_o(d,h),_=Math.hypot(m.x-o.x,m.z-o.z);_>6&&_<17&&!r.tanks.some(T=>T.p.distanceTo(m)<2)&&c.push([d,h])}if(!c.length)return null;let u=c[Math.floor(Math.random()*c.length)],l=e.add({t:6,st:"hunt",p:_o(...u),a:ws(0,6),n:u,fire:ws(1.5,3)});return r.tanks.push(l),l},r.raise=o=>(r.ship=e.add({t:8,st:"sky",p:K(o.x+16,5.1,o.z-14),a:0,hp:6,drop:4,turn:Math.random()*6,y:0}),r.ship),r.strike=(o,c=1)=>{let u=r.ship;if(!u||u.hp<=0)return!1;hs.set(0,0,1).applyQuaternion(u.q),nn.copy(o).sub(u.p),nn.y-=.4;let l=Xe(nn.dot(hs),-1.8,1.8);return nn.addScaledVector(hs,-l).length()>.56?!1:(u.hp-=c,u.hot=1.2,n.boom(o.clone(),1.1),be.smash(o),s.shipHit(u),u.hp<=0&&(u.v.set(0,.1,0).addScaledVector(hs,.9),u.t0=0,s.shipDown(u)),!0)};let a=(o,c,u)=>{let l=(c-o.a)%(Math.PI*2);return l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),o.a+=Xe(l,-u,u),Math.abs(l)};return r.update=(o,c,u)=>{for(let d=r.tanks.length-1;d>=0;d--){let h=r.tanks[d];if(h.gone||h.st!=="hunt"){h.scored||s.tank(h),r.tanks.splice(d,1);continue}h.fire-=o;let m=Math.hypot(c.x-h.p.x,c.z-h.p.z),_=m<4.6&&u;if(_)for(let T=1;T<9&&_;T++)i.solid(nn.copy(h.p).setY(.17).lerp(hs.copy(c).setY(Math.max(.3,c.y-.25)),T/9))&&(_=!1);if(_){let T=a(h,Math.atan2(c.x-h.p.x,c.z-h.p.z),o*1.1);if(m>2.6&&h.p.addScaledVector(nn.set(Math.sin(h.a),0,Math.cos(h.a)),i.solid(hs.copy(h.p).addScaledVector(nn,.5).setY(.1),.1)?0:o*.16),T<.12&&h.fire<0){h.fire=ws(3,4.6);let x=nn.set(Math.sin(h.a),0,Math.cos(h.a)).multiplyScalar(.3).add(h.p).setY(.17).clone(),f=c.clone().add(K(0,-.2,0)).sub(x).normalize().multiplyScalar(2.7);t.shell(x,f,h),n.boom(x,.35,f),be.cannon(x),h.p.addScaledVector(f,-.012)}h.to=null}else{if(!h.to){let f=null,v=1e9,y=[Math.round((h.p.x+an)/Xn),Math.round((h.p.z+on)/qn)],S=_o(...y);if(Math.hypot(S.x-h.p.x,S.z-h.p.z)>.3)f=y;else for(let[M,g]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=[y[0]+M,y[1]+g];if(p[0]<0||p[1]<0||p[0]>ti||p[1]>fi)continue;let A=_o(...p),w=Math.hypot(A.x-c.x,A.z-c.z)+Math.random()*3;w<v&&(v=w,f=p)}h.to=f}let T=_o(...h.to);nn.copy(T).sub(h.p).setY(0);let x=nn.length();x<.06?h.to=null:a(h,Math.atan2(nn.x,nn.z),o*1.6)<.3&&h.p.addScaledVector(nn.divideScalar(x),Math.min(x,o*.5))}for(let T of e.cars)T!==h&&!T.gone&&T.t<6&&T.hurt<.95&&T.p.y<.1&&(T.st==="drive"||T.st==="still")&&Math.hypot(T.p.x-h.p.x,T.p.z-h.p.z)<.27&&(e.step(T),T.p.distanceTo(c)<5&&be.crunch(T.p,.5))}let l=r.ship;if(l)if(l.hot=Math.max(0,(l.hot||0)-o),l.hp>0){l.turn+=o*.16,nn.set(c.x+Math.sin(l.turn)*3.1,5+Math.sin(l.turn*3)*.15+Math.max(0,c.y-3.2),c.z+Math.cos(l.turn)*3.1).sub(l.p);let d=nn.length();if(l.v.lerp(nn.multiplyScalar(Math.min(1.5,d*.5)/(d||1)),1-Math.exp(-o)),l.p.addScaledVector(l.v,o),l.v.lengthSq()>.001&&a(l,Math.atan2(l.v.x,l.v.z),o*.5),l.q.setFromAxisAngle(Hv,l.a),l.drop-=o,l.drop<0&&u&&Math.hypot(l.p.x-c.x,l.p.z-c.z)<4.6){l.drop=ws(2.4,3.6);let h=l.p.clone();h.y-=.1;let m=2.1,_=K((c.x-h.x)/m,(c.y-.2-h.y)/m+.5*1.1*m,(c.z-h.z)/m);t.shell(h,_,l,1.1),be.woosh(h)}(l.hp<4||l.hot>0)&&(l.y-=o)<0&&(l.y=.12,n.smoke(K(ws(-.2,.2),.5,ws(-1.3,1.3)).applyQuaternion(l.q).add(l.p),l.v,1.9))}else{if(l.t0+=o,l.v.y-=.36*o,l.p.addScaledVector(l.v,o),l.q.multiply(kv.setFromAxisAngle(nn.set(1,0,.3).normalize(),o*.16)),l.hurt=Math.min(.5,l.t0*.12),(l.y-=o)<0){l.y=.13,hs.set(0,.3,ws(-1.8,1.8)).applyQuaternion(l.q).add(l.p),n.boom(hs.clone(),ws(.8,1.7));for(let d of[-1.6,-.8,0,.8,1.6])nn.set(0,.3,d).applyQuaternion(l.q).add(l.p),i.solid(nn,.4)&&(i.hit(nn.clone(),.5,l.v.clone().add(K(0,-.5,0)),!0),be.wall(nn,.8))}if(l.p.y<.1){l.gone=!0;for(let d of[-1.6,-.8,0,.8,1.6])s.big(hs.set(0,.2,d).applyQuaternion(l.q).add(l.p).clone(),d);r.ship=null,s.shipEnd(l)}}},r}var sn=(i,e)=>i+Math.random()*(e-i),An=new Ft,ni=K(),Jp=new ft,$p=K(0,1,0),jp=i=>i[Math.floor(Math.random()*i.length)],Vv=["#8d2f26","#2f4c6b","#3c4a3a","#c9c2b0","#23262b","#9a8a68","#a55a2a","#5c2b3a","#d8a23a","#4a6f7a"].map(i=>new je(i));function Qp(i,e,t,n,s,r){let o=.06666666666666667,c=3.42,u=1.75,l=4*(c+u),d=[],h=[],m=[],_=I=>{let F=[],V=[],G=[];for(let[X,z,ce]of I){let we=X.index?X.toNonIndexed():X;F.push(...we.attributes.position.array),V.push(...we.attributes.normal.array);for(let q=0;q<we.attributes.position.count;q++)G.push(z,ce)}let B=new Rt;return B.setAttribute("position",new yt(F,3)),B.setAttribute("normal",new yt(V,3)),B.setAttribute("uv",new yt(G,2)),B},T=(I,F,V)=>{let G=new Ti(I,V,F);G.frustumCulled=!1,G.instanceMatrix.setUsage(ki);let B=new bn(new Float32Array(F*4),4);return B.setUsage(ki),I.setAttribute("tint",B),G.count=0,i.add(G),{I:G,t:B}},x=(I,F,V,G,B,X)=>[new Tn(V,V*.75,G,4,1,!0).translate(I,F-G/2,0),B,X],f=_([[new Tn(.21,.17,.62,7).scale(1,1,.62).translate(0,1.15,0),0,0],[new ui(.21,7,4).scale(1,.5,.62).translate(0,1.45,0),0,0],[new ui(.125,6,4).translate(0,1.66,.01),1,0],[new ui(.14,7,4,0,6.3,0,1.5).translate(0,1.68,-.015),3,0],x(-.1,.88,.085,.86,2,1),x(.1,.88,.085,.86,2,2),x(-.25,1.44,.055,.6,0,3),x(.25,1.44,.055,.6,0,4)]),v=T(f,130,e.flat(`attribute vec4 tint; void main(){ vec3 p=position, n=normal; float run=floor(tint.a), t=uT*(run>.5?15.:7.)+fract(tint.a)*40., a=0., y0=.88; if(uv.y>2.5) y0=1.44; if(uv.y>.5) a=sin(t+(uv.y==1.||uv.y==4.?0.:3.1416))*(run>.5?.95:.45); if(run>.5&&uv.y>2.5) a+=2.5; if(run>1.5) a=uv.y>2.5?2.3:(uv.y==1.?.35:-.35); if(uv.y>.5){ float c=cos(a), s=sin(a); p.yz=vec2((p.y-y0)*c-p.z*s+y0,(p.y-y0)*s+p.z*c); n.yz=mat2(c,s,-s,c)*n.yz; } if(run<1.5) p.y+=abs(sin(t))*(run>.5?.1:.03); if(run>.5&&run<1.5&&uv.y<2.5) p.z+=p.y*.13; vec4 w=instanceMatrix*vec4(p*${o.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*n; float h=fract(tint.a*7.3); vC=vec4(uv.x<.5?tint.rgb:uv.x<1.5?mix(vec3(.62,.36,.24),vec3(.22,.11,.07),step(.6,h)):uv.x<2.5?tint.bgr*.3+vec3(.03):vec3(.05,.03,.02)*(1.+h*3.),1.); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); c=day(vC.rgb,n,lit(vP+n*.01));")),y=_([[new Tn(.06,.11,6.2,6).translate(0,3.1,0),0,0],[new wi(1.5,.07,.07).translate(.7,6.2,0),0,0],[new wi(.6,.13,.26).translate(1.45,6.14,0),1,0],[new Tn(.17,.2,.5,6).translate(0,.25,0),0,0]]),S=_([[new Tn(.15,.18,.7,7).translate(0,.35,0),2,0],[new ui(.17,7,4,0,6.3,0,1.6).translate(0,.68,0),2,0],[new Tn(.08,.08,.56,6).rotateZ(1.57).translate(0,.48,0),2,0]]),E=e.flat(`attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*${o.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=vec4(uv.x<.5?vec3(.05,.07,.06):uv.x<1.5?vec3(.5,.46,.36):vec3(.5,.06,.03),tint.a); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); c=day(vC.rgb,n,lit(vP+n*.02));"),M=T(y,150,E),g=T(S,40,E),p={P:d,lamps:h,taps:m},A=(I,F,V,G=0)=>{F=(F%l+l)%l;let B=2*c,X=2*u,z=c+G,ce=u+G;return F<B?V.set(I.cx-c+F,0,I.cz+ce):F<B+X?V.set(I.cx+z,0,I.cz+u-(F-B)):F<2*B+X?V.set(I.cx+c-(F-B-X),0,I.cz-ce):V.set(I.cx-z,0,I.cz-u+(F-2*B-X)),V},w=(I,F,V)=>{for(let G=0;G<12;G++){I.B=jp(t.blocks),I.s=sn(0,l),A(I.B,I.s,I.p,I.off);let B=Math.hypot(I.p.x-F.x,I.p.z-F.z);if(B<9&&(V?B>.8:B>4.5))break}I.run=0,I.y=0,I.st=0,I.hand=null};p.fresh=I=>{d.length=h.length=m.length=0;for(let F=0;F<95;F++){let V={p:K(),v:K(),off:sn(-.05,.06),dir:Math.random()<.5?1:-1,sp:sn(.07,.11),a:0,c:jp(Vv),id:sn(.02,.98),calm:0};w(V,I,!0),d.push(V)}for(let F of t.blocks){for(let[V,G]of[[1.6,-Math.PI/2],[5.2,-Math.PI/2],[2*c+2*u+1.6,Math.PI/2],[2*c+2*u+5.2,Math.PI/2]])h.push({p:A(F,V,K(),.14),a:G,q:new ft,st:0,v:0});m.push({p:A(F,sn(.5,2*c-.5),K(),.12),a:sn(0,6),q:new ft,st:0,water:0})}},p.empty=(I,F=5)=>{if(I.fled)return;I.fled=!0;let V=0;for(let G of d){if(V>=F)break;if(G.st||G.run&&G.calm>1||G.seen)continue;let B=I.nx*vt;G.p.set(I.x+sn(.1,B-.1),0,I.z+(I.front>0?I.nz*vt+.06:-.06)),G.run=1,G.calm=sn(5,8),G.v.set(sn(-.5,.5),0,I.front),G.B=I.block,V++}V&&be.scream(ni.set(I.x,.2,I.z))};let b=I=>{I.st=1,I.t=9,I.p.y=0,I.tilt=sn(-.2,.2)};p.squash=(I,F,V,G=!0)=>{let B=0;if(I.y>.42)return 0;let X=V.lengthSq()>1;for(let z of d)z.st||Math.hypot(z.p.x-I.x,z.p.z-I.z)>F||(X?(z.st=2,z.p.y=.05,z.v.copy(V).multiplyScalar(sn(.6,.95)).setY(Math.max(.8,V.y*.4)+sn(.5,1.3)),z.spin=sn(8,16),z.t=0):b(z),n.dust(K(z.p.x,.06,z.p.z),.28),be.squish(z.p),G&&r(z),B++);return B&&P<.5&&(P=1.5,be.scream(I)),B},p.pick=I=>{if(I.pos.y>.5)return null;let F=null,V=.2;for(let G of d){if(G.st)continue;let B=Math.hypot(G.p.x-I.pos.x,G.p.z-I.pos.z);B<V&&(V=B,F=G)}return F?(F.st=3,F.hand=I,be.scream(I.pos),F):null},p.drop=(I,F)=>{I.st=2,I.hand=null,I.v.copy(F),I.spin=sn(6,12),I.t=0,r(I)};let O=(I,F)=>{I.st||(I.st=1,I.v=.4,I.ax=K(F.z,0,-F.x).normalize(),I.k=0,I.ax.lengthSq()||I.ax.set(1,0,0))};p.strike=(I,F,V)=>{let G=0;for(let B of h)!B.st&&Math.hypot(B.p.x-I.x,B.p.z-I.z)<F&&I.y<.5&&(O(B,V.lengthSq()?V:ni.copy(B.p).sub(I)),n.burst(K(B.p.x,.4,B.p.z),K(),null,12,.5),be.clang(B.p),G++);for(let B of m)!B.st&&I.y<.35&&Math.hypot(B.p.x-I.x,B.p.z-I.z)<F&&(B.st=1,B.water=11,B.v=K(V.x*.4+sn(-.4,.4),2.2,V.z*.4+sn(-.4,.4)),B.o=B.p.clone(),B.p=B.p.clone(),be.clang(B.p),be.spray(B.o),s(),G++);return G};let P=0,N=0;return p.update=(I,F,V)=>{P-=I;let G=0;for(let X=0;X<d.length;X++){let z=d[X],ce=z.p.x-F.x,we=z.p.z-F.z,q=Math.hypot(ce,we)||.01;if(z.seen=q<4.5,z.st?z.st===1?(z.t-=I)<0&&w(z,F):z.st===2?(z.t+=I,z.v.y-=3.4*I,z.p.addScaledVector(z.v,I),t.solid(z.p,.03)&&(z.v.x*=-.2,z.v.z*=-.2,z.p.addScaledVector(z.v,I*2)),(z.p.y<.01||z.t>6)&&(be.squish(z.p),n.dust(K(z.p.x,.05,z.p.z),.25),b(z))):z.p.set(0,-.13,-.05).applyQuaternion(z.hand.quat).add(z.hand.pos):!z.run&&q<2.1&&V&&(z.run=1,z.calm=sn(4,7),z.v.set(ce/q,0,we/q).applyAxisAngle($p,sn(-.5,.5)),q<1.8&&G++),!z.st)if(z.run){z.calm-=I,q<1.6&&(z.calm=Math.max(z.calm,3),ni.set(ce/q,0,we/q),z.v.lerp(ni,Xe(I*(q<.5?14:3)))),z.v.setY(0).normalize();let Oe=q<.45?.66:q<1.2?.55:.42;ni.copy(z.p).addScaledVector(z.v,.12).setY(.08),t.solid(ni,.02)&&(!t.solid(ni.copy(z.p).setY(.08).add(K(z.v.x*.12,0,0)),.02)?z.v.set(Math.sign(z.v.x)||1,0,0):z.v.set(0,0,t.solid(ni.copy(z.p).setY(.08).add(K(0,0,z.v.z*.12)),.02)?-Math.sign(z.v.z)||1:Math.sign(z.v.z)||1)),z.p.addScaledVector(z.v,Oe*I);let ye=(Math.atan2(z.v.x,z.v.z)-z.a)%6.2832;ye>Math.PI&&(ye-=6.2832),ye<-Math.PI&&(ye+=6.2832),z.a+=ye*Xe(I*9),(z.calm<0&&q>3.6||q>10)&&w(z,F)}else{z.s+=z.dir*z.sp*I;let Oe=z.p.x,Be=z.p.z;A(z.B,z.s,z.p,z.off),(z.p.x!==Oe||z.p.z!==Be)&&(z.a=Math.atan2(z.p.x-Oe,z.p.z-Be)),q>11&&w(z,F)}let Ae=v;An.position.copy(z.p),z.st===1?(An.position.y=.006,An.rotation.set(-Math.PI/2,z.a,0,"YXZ"),An.scale.set(1.45,1.3,.22),z.t<1&&An.scale.multiplyScalar(Math.max(.01,z.t))):z.st===2?(An.rotation.set(z.t*z.spin,z.a,0,"YXZ"),An.scale.setScalar(1.12)):(An.rotation.set(0,z.a,0),An.scale.setScalar(q>11?0:1.12)),An.updateMatrix(),Ae.I.setMatrixAt(X,An.matrix),Ae.t.setXYZW(X,z.c.r,z.c.g,z.c.b,(z.st===1?2:z.st?1:z.run)+z.id)}v.I.count=d.length,v.I.instanceMatrix.needsUpdate=v.t.needsUpdate=!0,G>1&&P<0&&(P=sn(2.5,5),be.scream(ni.set(F.x+sn(-1,1),.2,F.z+sn(-1,1))));let B=(X,z,ce)=>{let we=0;for(let q of z)q.st&&ce(q),!(q.gone||Math.hypot(q.p.x-F.x,q.p.z-F.z)>12)&&(An.position.copy(q.p),An.quaternion.copy(q.q).multiply(Jp.setFromAxisAngle($p,q.a)),An.scale.setScalar(1),An.updateMatrix(),X.I.setMatrixAt(we++,An.matrix));X.I.count=we,X.I.instanceMatrix.needsUpdate=!0};B(M,h,X=>{X.k>=1.5||(X.v+=I*5,X.k=Math.min(1.5,X.k+X.v*I),X.q.setFromAxisAngle(X.ax,X.k),X.k>=1.5&&(ni.set(0,.4,0).applyQuaternion(X.q).add(X.p),n.burst(ni.clone(),K(),["#26282a"],18,.6),be.clang(ni)))}),B(g,m,X=>{X.gone||(X.v.y-=2.6*I,X.p.addScaledVector(X.v,I),X.q.multiply(Jp.setFromAxisAngle(ni.set(1,0,.4).normalize(),I*9)),X.p.y<-.05&&(X.gone=!0)),X.water>0&&(X.water-=I,(X.w=(X.w||0)-I)<0&&Math.hypot(X.o.x-F.x,X.o.z-F.z)<8&&(X.w=.09,n.water(X.o,Xe(X.water/3,.3,1))))})},p}var Gv=new Float64Array(1),_b=new Int32Array(Gv.buffer);function Nh(i,e){if(e===sh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Yr||e===co){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Yr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function em(i){let e=new Map,t=new Map,n=i.clone();return tm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function tm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)tm(i.children[n],e.children[n],t)}var Vc=class extends Bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Gc(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Gc(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ed(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let u=os.extractUrlBase(e);a=os.resolveURL(u,this.path)}else a=os.extractUrlBase(e);this.manager.itemStart(e);let o=function(u){s?s(u):console.error(u),r.manager.itemError(e),r.manager.itemEnd(e)},c=new zr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(u){try{r.parse(u,a,function(l){t(l),r.manager.itemEnd(e)},o)}catch(l){o(l)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===am){try{a[Mt.KHR_BINARY_GLTF]=new td(e)}catch(d){s&&s(d);return}r=JSON.parse(a[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new ld(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let d=this.pluginCallbacks[l](u);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let l=0;l<r.extensionsUsed.length;++l){let d=r.extensionsUsed[l],h=r.extensionsRequired||[];switch(d){case Mt.KHR_MATERIALS_UNLIT:a[d]=new Bh;break;case Mt.KHR_DRACO_MESH_COMPRESSION:a[d]=new nd(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:a[d]=new id;break;case Mt.KHR_MESH_QUANTIZATION:a[d]=new sd;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}u.setExtensions(a),u.setPlugins(o),u.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Wv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Oh=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],u,l=new je(16777215);c.color!==void 0&&l.setRGB(c.color[0],c.color[1],c.color[2],In);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":u=new Zs(l),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Ka(l),u.distance=d;break;case"spot":u=new Za(l),u.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,u.angle=c.spot.outerConeAngle,u.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return u.position.set(0,0,0),qi(u,c),c.intensity!==void 0&&(u.intensity=c.intensity),u.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(u),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Bh=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,n){let s=[];e.color=new je(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],In),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},kh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(r,r)}return Promise.all(s)}},Hh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Vh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Gh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Wh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(r[0],r[1],r[2],In),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Zh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(r[0],r[1],r[2],In),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(s)}},Kh=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},jh=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let u=n.options.manager.getHandler(o.uri);u!==null&&(c=u)}return n.loadTextureImage(e,a.source,c)}},Qh=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let u=n.options.manager.getHandler(o.uri);u!==null&&(c=u)}return n.loadTextureImage(e,a.source,c)}},Gc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,u=s.byteLength||0,l=s.count,d=s.byteStride,h=new Uint8Array(o,c,u);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(l,d,h,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(l*d);return a.decodeGltfBuffer(new Uint8Array(m),l,d,h,s.mode,s.filter),m})})}else return null}},ed=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let u of s.primitives)if(u.mode!==pi.TRIANGLES&&u.mode!==pi.TRIANGLE_STRIP&&u.mode!==pi.TRIANGLE_FAN&&u.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let u in a)o.push(this.parser.getDependency("accessor",a[u]).then(l=>(c[u]=l,c[u])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(u=>{let l=u.pop(),d=l.isGroup?l.children:[l],h=u[0].count,m=[];for(let _ of d){let T=new et,x=new Z,f=new ft,v=new Z(1,1,1),y=new Ti(_.geometry,_.material,h);for(let E=0;E<h;E++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,E),c.SCALE&&v.fromBufferAttribute(c.SCALE,E),y.setMatrixAt(E,T.compose(x,f,v));let S=null;for(let E in c)if(E==="_COLOR_0"){let M=c[E];y.instanceColor=new bn(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(S===null){let g=y.geometry;S=new Rt,S.name=g.name;for(let p in g.attributes)S.setAttribute(p,g.attributes[p]);for(let p in g.morphAttributes)S.morphAttributes[p]=g.morphAttributes[p];g.index!==null&&S.setIndex(g.index),S.morphTargetsRelative=g.morphTargetsRelative;for(let p of g.groups)S.addGroup(p.start,p.count,p.materialIndex);g.boundingBox!==null&&(S.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(S.boundingSphere=g.boundingSphere.clone()),S.drawRange.start=g.drawRange.start,S.drawRange.count=g.drawRange.count,S.userData=Object.assign({},g.userData),y.geometry=S}let M=c[E];S.setAttribute(E,new bn(M.array,M.itemSize,M.normalized))}Ft.prototype.copy.call(y,_),this.parser.assignFinalMaterial(y),m.push(y)}return l.isGroup?(l.clear(),l.add(...m),l):m[0]}))}},am="glTF",yo=12,nm={JSON:1313821514,BIN:5130562},td=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==am)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-yo,r=new DataView(e,yo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===nm.JSON){let u=new Uint8Array(e,yo+a,o);this.content=n.decode(u)}else if(c===nm.BIN){let u=yo+a;this.body=e.slice(u,u+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},u={};for(let l in a){let d=ad[l]||l.toLowerCase();o[d]=a[l]}for(let l in e.attributes){let d=ad[l]||l.toLowerCase();if(a[l]!==void 0){let h=n.accessors[e.attributes[l]],m=na[h.componentType];u[d]=m.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(l){return new Promise(function(d,h){s.decodeDracoFile(l,function(m){for(let _ in m.attributes){let T=m.attributes[_],x=c[_];x!==void 0&&(T.normalized=x)}d(m)},o,u,In,h)})})}},id=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},sd=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},Wc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,u=o*3,l=s-t,d=(n-t)/l,h=d*d,m=h*d,_=e*u,T=_-u,x=-2*m+3*h,f=m-h,v=1-x,y=f-h+d;for(let S=0;S!==o;S++){let E=a[T+S+o],M=a[T+S+c]*l,g=a[_+S+o],p=a[_+S]*l;r[S]=v*E+y*M+x*g+f*p}return r}},Xv=new ft,rd=class extends Wc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Xv.fromArray(r).normalize().toArray(r),r}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},im={9728:Ut,9729:Gt,9984:Xr,9985:zl,9986:no,9987:di},sm={33071:ai,33648:br,10497:ci},Dh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ad={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qv={CUBICSPLINE:void 0,LINEAR:ks,STEP:zs},Uh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new kn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vn})),i.DefaultMaterial}function nr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zv(i,e,t){let n=!1,s=!1,r=!1;for(let u=0,l=e.length;u<l;u++){let d=e[u];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let u=0,l=e.length;u<l;u++){let d=e[u];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(u){let l=u[0],d=u[1],h=u[2];return n&&(i.morphAttributes.position=l),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Kv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jv(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fh(t.attributes):e=i.indices+":"+Fh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Fh(i.targets[n]);return e}function Fh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function od(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $v(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var jv=new et,ld=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new qa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new $a(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return nr(r,o,s),qi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[u,l]of a.children.entries())r(l,o.children[u])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(os.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Dh[s.type],o=na[s.componentType],c=s.normalized===!0,u=new o(s.count*a);return Promise.resolve(new bt(u,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Dh[s.type],u=na[s.componentType],l=u.BYTES_PER_ELEMENT,d=l*c,h=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,T,x;if(m&&m!==d){let f=Math.floor(h/m),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,y=t.cache.get(v);y||(T=new u(o,f*m,s.count*m/l),y=new Pr(T,m/l),t.cache.add(v,y)),x=new Lr(y,c,h%m/l,_)}else o===null?T=new u(s.count*c):T=new u(o,h,s.count*c),x=new bt(T,c,_);if(s.sparse!==void 0){let f=Dh.SCALAR,v=na[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,E=new v(a[1],y,s.sparse.count*f),M=new u(a[2],S,s.sparse.count*c);o!==null&&(x=new bt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let g=0,p=E.length;g<p;g++){let A=E[g];if(x.setX(A,M[g*c]),c>=2&&x.setY(A,M[g*c+1]),c>=3&&x.setZ(A,M[g*c+2]),c>=4&&x.setW(A,M[g*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=_}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let u=this.loadImageSource(t,n).then(function(l){l.flipY=!1,l.name=a.name||o.name||"",l.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(l.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return l.magFilter=im[h.magFilter]||Gt,l.minFilter=im[h.minFilter]||di,l.wrapS=sm[h.wrapS]||ci,l.wrapT=sm[h.wrapT]||ci,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==Ut&&l.minFilter!==Gt,s.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[c]=u,u}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",u=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(m,_){t.parse(h,m,_)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){u=!0;let m=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(m),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");l=Promise.resolve(c).then(function(h){return new Promise(function(m,_){let T=m;t.isImageBitmapLoader===!0&&(T=function(x){let f=new en(x);f.needsUpdate=!0,m(f)}),t.load(os.resolveURL(h,r.path),T,void 0,_)})})}let d=l.then(function(h){return u===!0&&o.revokeObjectURL(c),qi(h,a),h.userData.mimeType=a.mimeType||$v(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ur,zn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Dr,zn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return kn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},u=[];if(c[Mt.KHR_MATERIALS_UNLIT]){let d=s[Mt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),u.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new je(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],In),o.opacity=h[3]}d.baseColorTexture!==void 0&&u.push(t.assignTexture(o,"map",d.baseColorTexture,Ht)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),u.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Bt);let l=r.alphaMode||Uh.OPAQUE;if(l===Uh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Uh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==$t&&(u.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==$t&&(u.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==$t){let d=r.emissiveFactor;o.emissive=new je().setRGB(d[0],d[1],d[2],In)}return r.emissiveTexture!==void 0&&a!==$t&&u.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(u).then(function(){let d=new a(o);return r.name&&(d.name=r.name),qi(d,r),t.associations.set(d,{materials:e}),r.extensions&&nr(s,d,r),d})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return rm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let u=e[o],l=Jv(u),d=s[l];if(d)a.push(d.promise);else{let h;u.extensions&&u.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?h=r(u):h=rm(new Rt,u,t),u.mode===pi.TRIANGLE_STRIP?h=h.then(m=>Nh(m,co)):u.mode===pi.TRIANGLE_FAN&&(h=h.then(m=>Nh(m,Yr))),s[l]={primitive:u,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,u=a.length;c<u;c++){let l=a[c].material===void 0?Yv(this.cache):this.getDependency("material",a[c].material);o.push(l)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let u=c.slice(0,c.length-1),l=c[c.length-1],d=[];for(let m=0,_=l.length;m<_;m++){let T=l[m],x=a[m],f,v=u[m];if(x.mode===pi.TRIANGLES||x.mode===pi.TRIANGLE_STRIP||x.mode===pi.TRIANGLE_FAN||x.mode===void 0){let y=r.isSkinnedMesh===!0,S=T.hasAttribute("skinIndex")&&T.hasAttribute("skinWeight");y&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=y&&S?new ba(T,v):new Tt(T,v),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(x.mode===pi.LINES)f=new Ea(T,v);else if(x.mode===pi.LINE_STRIP)f=new Xs(T,v);else if(x.mode===pi.LINE_LOOP)f=new wa(T,v);else if(x.mode===pi.POINTS)f=new Aa(T,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(f.geometry.morphAttributes).length>0&&Kv(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),qi(f,r),x.extensions&&nr(s,f,x),t.assignFinalMaterial(f),d.push(f)}for(let m=0,_=d.length;m<_;m++)t.associations.set(d[m],{meshes:e,primitives:m});if(d.length===1)return r.extensions&&nr(s,d[0],r),d[0];let h=new Qt;r.extensions&&nr(s,h,r),t.associations.set(h,{meshes:e});for(let m=0,_=d.length;m<_;m++)h.add(d[m]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(Ac.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new as(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let u=0,l=a.length;u<l;u++){let d=a[u];if(d){o.push(d);let h=new et;r!==null&&h.fromArray(r.array,u*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new Ta(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],u=[],l=[];for(let d=0,h=s.channels.length;d<h;d++){let m=s.channels[d],_=s.samplers[m.sampler],T=m.target,x=T.node,f=s.parameters!==void 0?s.parameters[_.input]:_.input,v=s.parameters!==void 0?s.parameters[_.output]:_.output;T.node!==void 0&&(a.push(this.getDependency("node",x)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",v)),u.push(_),l.push(T))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(u),Promise.all(l)]).then(function(d){let h=d[0],m=d[1],_=d[2],T=d[3],x=d[4],f=[];for(let y=0,S=h.length;y<S;y++){let E=h[y],M=m[y],g=_[y],p=T[y],A=x[y];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let w=n._createAnimationTracks(E,M,g,p,A);if(w)for(let b=0;b<w.length;b++)f.push(w[b])}let v=new Ys(r,void 0,f);return qi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,u=s.weights.length;c<u;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let u=0,l=o.length;u<l;u++)a.push(n.getDependency("node",o[u]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(u){let l=u[0],d=u[1],h=u[2];h!==null&&l.traverse(function(m){m.isSkinnedMesh&&m.bind(h,jv)});for(let m=0,_=d.length;m<_;m++)l.add(d[m]);if(l.userData.pivot!==void 0&&d.length>0){let m=l.userData.pivot,_=d[0];l.pivot=new Z().fromArray(m),l.position.x-=m[0],l.position.y-=m[1],l.position.z-=m[2],_.position.set(0,0,0),delete l.userData.pivot}return l})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(u){return s._getNodeRef(s.cameraCache,r.camera,u)})),s._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){o.push(u)}),this.nodeCache[e]=Promise.all(o).then(function(u){let l;if(r.isBone===!0?l=new Nr:u.length>1?l=new Qt:u.length===1?l=u[0]:l=new Ft,l!==u[0])for(let d=0,h=u.length;d<h;d++)l.add(u[d]);if(r.name&&(l.userData.name=r.name,l.name=a),qi(l,r),r.extensions&&nr(n,l,r),r.matrix!==void 0){let d=new et;d.fromArray(r.matrix),l.applyMatrix4(d)}else r.translation!==void 0&&l.position.fromArray(r.translation),r.rotation!==void 0&&l.quaternion.fromArray(r.rotation),r.scale!==void 0&&l.scale.fromArray(r.scale);if(!s.associations.has(l))s.associations.set(l,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(l);s.associations.set(l,{...d})}return s.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Qt;n.name&&(r.name=s.createUniqueName(n.name)),qi(r,n),n.extensions&&nr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,u=a.length;c<u;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let l=0,d=c.length;l<d;l++){let h=c[l];h.parent!==null?r.add(em(h)):r.add(h)}let u=l=>{let d=new Map;for(let[h,m]of s.associations)(h instanceof zn||h instanceof en)&&d.set(h,m);return l.traverse(h=>{let m=s.associations.get(h);m!=null&&d.set(h,m)}),d};return s.associations=u(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function u(m){m.morphTargetInfluences&&c.push(m.name?m.name:m.uuid)}As[r.path]===As.weights?(u(e),e.isGroup&&e.children.forEach(u)):c.push(o);let l;switch(As[r.path]){case As.weights:l=is;break;case As.rotation:l=ss;break;case As.translation:case As.scale:l=Ss;break;default:n.itemSize===1?l=is:l=Ss;break}let d=s.interpolation!==void 0?qv[s.interpolation]:ks,h=this._getArrayFromAccessor(n);for(let m=0,_=c.length;m<_;m++){let T=new l(c[m]+"."+As[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(T),a.push(T)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=od(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ss?rd:Wc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Qv(i,e,t){let n=e.attributes,s=new Jn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,u=o.max;if(c!==void 0&&u!==void 0){if(s.set(new Z(c[0],c[1],c[2]),new Z(u[0],u[1],u[2])),o.normalized){let l=od(na[o.componentType]);s.min.multiplyScalar(l),s.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new Z,c=new Z;for(let u=0,l=r.length;u<l;u++){let d=r[u];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],m=h.min,_=h.max;if(m!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(_[2]))),h.normalized){let T=od(na[h.componentType]);c.multiplyScalar(T)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Bn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function rm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=ad[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return _t.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),qi(i,e),Qv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Zv(i,e.targets,t):i})}var vo=(i,e)=>i+Math.random()*(e-i),eM=.285,Un=K(),tM=K(),Xc=K(),om=new ft,cd=new ft,lm=K(0,1,0),cm=K(),ud=(i,e)=>K(-an+i*Xn,0,-on+e*qn);async function um(i,e,t,n,s,r,a,o){let c=await new Promise((te,_e)=>new Vc().load("assets/rex.glb",te,void 0,_e)),u=new Qt,l={},d=c.animations[0],h=new ja(c.scene),m={value:0};u.add(c.scene),u.scale.setScalar(eM),u.visible=!1,i.add(u);let _=new Fi(new Uint8Array([255,255,255,255]),1,1);_.needsUpdate=!0;let T=`
#include <skinning_pars_vertex>
varying vec3 vO; void main(){
#include <skinbase_vertex>
 mat4 B=bindMatrixInverse*(skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW)*bindMatrix; vec4 w=modelMatrix*B*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(B)*normal); vC=vec4(1.); vU=uv; vO=(bindMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;c.scene.traverse(te=>{if(te.isBone&&(l[te.name]=te),!te.isSkinnedMesh)return;let _e=te.material,Fe=!!_e.normalMap;te.frustumCulled=!1,te.material=e.flat(T,(Fe?"vec3 n=normalize(vN), px=dFdx(vP), py=dFdy(vP), b=texture2D(uM,vU).xyz*2.-1.; vec2 ux=dFdx(vU), uy=dFdy(vU); vec3 t=normalize(px*uy.y-py*ux.y+1e-6), k=normalize(cross(n,t)); if(dot(k,py*ux.x-px*uy.x)<0.) k=-k; n=normalize(n+(t*b.x+k*b.y)*.9); vec3 a=texture2D(uR,vU).rgb;":_e.map?"vec3 n=normalize(vN), a=texture2D(uR,vU).rgb;":"vec3 n=normalize(vN), a=mix(vec3(.05,.042,.035),vec3(.5,.42,.29),uTeeth);")+" float sh=lit(vP+n*.03); c=day(a,n,sh); vec3 v=normalize(vP-uCam), r=reflect(v,n); c+=vec3(1.5,1.,.6)*pow(max(0.,dot(r,uSun)),18.)*.16*sh+uHaze*.07*pow(1.-max(0.,-dot(v,n)),3.); c=mix(c,vec3(1.5,.5,.3),uHot*.3);",{side:Fe?Vn:Bt,u:{uR:{value:_e.map||_},uM:{value:_e.normalMap||_},uHot:m,uTeeth:{value:.75}}}),te.material.fragmentShader=te.material.fragmentShader.replace("uniform sampler2D uR,uM;","uniform sampler2D uR,uM; uniform float uHot,uTeeth;")});let x=te=>Object.entries(l).find(([_e])=>_e.includes(te))[1],f={head:x("_Head_"),jaw:x("_Jew_"),neck:x("_Spine_020"),chest:x("_Chest_"),hips:x("_Pelvis_"),t1:x("_Tail2_"),t2:x("_Tail4_"),t3:x("_Tail6_"),t4:x("_Tail8_")},v=[["head",.23],["neck",.2],["chest",.27],["hips",.27],["t1",.17],["t2",.13],["t3",.11],["t4",.1]].map(([te,_e])=>({k:te,r:_e,p:K()})),y=v[0].p,S=K(),E=(te,_e,Fe)=>{let ee=h.clipAction(Ga.subclip(d,"c"+te,Math.round(te*30),Math.round(_e*30),30));return Fe||(ee.setLoop(bc),ee.clampWhenFinished=!0),ee},M={walk:E(0,1.2,!0),roar:E(2.4,3.95),whip:E(6,8.05),fall:E(4.2,5.73),stag:E(8.1,8.33)},g=null,p=(te,_e=1,Fe=.2)=>{let ee=M[te];return g===ee&&te==="walk"||(ee.reset().setEffectiveWeight(1).setEffectiveTimeScale(_e).play(),g&&g!==ee?ee.crossFadeFrom(g,Fe,!1):g!==ee&&ee.fadeIn(.01),g=ee),ee},A=(()=>{let te=Object.assign(document.createElement("canvas"),{width:64,height:64}),_e=te.getContext("2d"),Fe=_e.createRadialGradient(32,32,2,32,32,32);Fe.addColorStop(0,"rgba(0,0,0,.62)"),Fe.addColorStop(1,"rgba(0,0,0,0)"),_e.fillStyle=Fe,_e.fillRect(0,0,64,64);let ee=new Tt(new jn(1,1).rotateX(-Math.PI/2),new $t({map:new ts(te),transparent:!0,depthWrite:!1}));return ee.visible=!1,ee.renderOrder=2,i.add(ee),ee})(),w=a(1.1,.2,660);w.visible=!1,w.renderOrder=7,i.add(w);let b={on:!1,p:K(),a:0,hp:0,max:16,st:"",t:0,head:y,snout:S,bones:f,held:[null,null]},O=0,P=0,N=0,I=0,F=0,V=0,G=0,B=0,X=0,z=null,ce=0,we=0,q=0,Ae=0,Oe="",Be=te=>{b.st=te,b.t=0,b.pause=vo(1.2,2.2)},ye=(te,_e)=>{let Fe=(te-b.a)%(Math.PI*2);return Fe>Math.PI&&(Fe-=Math.PI*2),Fe<-Math.PI&&(Fe+=Math.PI*2),b.a+=Xe(Fe,-_e,_e),Fe},ze=(te,_e,Fe)=>{Math.abs(Fe)<.001||(te.parent.getWorldQuaternion(cd),om.setFromAxisAngle(_e,Fe),te.quaternion.premultiply(cd.clone().invert().multiply(om).multiply(cd)),te.updateWorldMatrix(!1,!0))};b.come=(te,_e=16)=>{let Fe=[];for(let ee=0;ee<=ti;ee++)for(let pe=0;pe<=fi;pe++){let de=ud(ee,pe),Te=Math.hypot(de.x-te.x,de.z-te.z);Te>6.5&&Te<13&&Fe.push(de)}return Fe.length?(b.p.copy(Fe[Math.floor(Math.random()*Fe.length)]),b.a=Math.atan2(te.x-b.p.x,te.z-b.p.z),Object.assign(b,{on:!0,hp:_e,max:_e,held:[null,null]}),u.visible=A.visible=!0,V=0,F=0,O=0,z=null,Oe="",g=null,h.stopAllAction(),Be("come"),p("walk"),be.beast(b.p.clone().setY(1),1.2),!0):!1},b.away=()=>{b.on=!1,u.visible=A.visible=w.visible=!1,b.held=[null,null]};let wt=(te,_e,Fe)=>{b.hp-=te,F+=te,m.value=1,r.dust(_e.clone(),.5+te*.1,K(Fe.x*.2,.3,Fe.z*.2)),be.thump(_e,Xe(.6+te*.15,.6,1.4)),b.p.addScaledVector(Un.copy(Fe).setY(0).clampLength(0,1),.05*te),o.hit(te,_e),b.hp<=0?(Be("die"),p("fall",1,.12),be.beast(y,1.4),b.held=[null,null],o.down(b)):O<=0&&(F>=4.5||te>=4||b.st==="wind"&&te>=1.6)&&(F=0,O=3.2,b.held=[null,null],Be("stag"),p("stag",.8,.1),be.beast(y,.55))};return b.hit=(te,_e,Fe=cm,ee=0)=>{if(!b.on||b.st==="die")return!1;for(let pe of v)if(pe.p.distanceTo(te)<pe.r+ee||pe.k==="head"&&S.distanceTo(te)<.18+ee)return wt(_e*(pe.k==="head"?1.4:pe.k[0]==="t"?.6:1),te,Fe),!0;return!1},b.blast=(te,_e,Fe)=>{if(!b.on||b.st==="die")return;Math.hypot(b.p.x-te.x,b.p.z-te.z)<_e+.3&&wt(Fe,K(b.p.x,.7,b.p.z),Un.set(b.p.x-te.x,0,b.p.z-te.z).normalize().clone())},b.grab=te=>!b.on||b.st==="die"||Math.min(te.pos.distanceTo(y),te.pos.distanceTo(S))>.36?!1:(b.held[te.left?0:1]=te,be.crunch(te.pos,.4),b.held[0]&&b.held[1]&&(Be("held"),p("walk",1,.15),Ae=b.held[0].pos.distanceTo(b.held[1].pos),o.hold(),be.beast(y,.7)),!0),b.free=te=>{let _e=te.left?0:1;b.held[_e]===te&&(b.held[_e]=null,b.st==="held"&&Be("rest"))},b.update=(te,_e,Fe)=>{if(!b.on)return;b.t+=te,I-=te,O-=te,F=Math.max(0,F-te*.7),m.value=Math.max(0,m.value-te*4);let ee=_e.x-b.p.x,pe=_e.z-b.p.z,de=Math.hypot(ee,pe),Te=Math.atan2(ee,pe),ve=0,nt=1;we=.12,q=0;let Ke=0;if(b.st==="come"||b.st==="rest"){let He=Te;if(de>2.7){let W=!0;for(let st=1;st<8&&W;st++)t.solid(Un.set(b.p.x+ee*st/8,.6,b.p.z+pe*st/8))&&(W=!1);if(W)z=null;else{if(!z||Math.hypot(z.x-b.p.x,z.z-b.p.z)<.35){let st=null,tt=1e9,At=Math.round((b.p.x+an)/Xn),Me=Math.round((b.p.z+on)/qn),gt=ud(At,Me);if(Math.hypot(gt.x-b.p.x,gt.z-b.p.z)>.5)st=gt;else for(let[Ue,rt]of[[1,0],[-1,0],[0,1],[0,-1]]){let U=At+Ue,R=Me+rt;if(U<0||R<0||U>ti||R>fi)continue;let J=ud(U,R),ue=Math.hypot(J.x-_e.x,J.z-_e.z)+Math.random();ue<tt&&(tt=ue,st=J)}z=st}z&&(He=Math.atan2(z.x-b.p.x,z.z-b.p.z))}}else z=null;Ke=ye(He,te*(de<2.7?1.5:1.9)),de>1.95?ve=Math.abs(Ke)>.9?.15:de>4?.95:.62:de<1.5&&(ve=.4,nt=-1),(b.st!=="rest"||b.t>b.pause-V*.5)&&(b.st==="rest"&&Be("come"),de<2.15&&Math.abs(Ke)<.45&&Fe?Math.random()<.3&&Oe!=="whip"?(Oe="whip",Be("whip"),p("whip",1.15),be.beast(y,.5),b.done=!1):(Oe="bite",Be("wind"),be.beast(y,.8)):b.t>5&&de>3&&Math.random()<te*.25&&(Be("roar"),p("roar",1),be.beast(y,1.3)))}else if(b.st==="wind")ye(Te,te*2.2),we=.75,q=-.34,b.t>.8-V*.2&&(Be("bite"),b.done=!1);else if(b.st==="bite")ye(Te,te*2.5),we=b.t<.2?.85:-.05,q=Xe((y.y-_e.y+.12)*.9,-.15,.75),ve=b.t<.22?2.1:0,de<1.3&&(ve=0),!b.done&&b.t>.17&&(b.done=!0,be.snap(S),Math.min(S.distanceTo(_e),y.distanceTo(_e))<.72&&Fe&&o.bite(11)),b.t>.5&&Be("rest");else if(b.st==="whip"){if(we=.4,b.t>.95&&b.t<1.6&&(ce-=te)<0){ce=.12;for(let He of v.slice(5))He.p.y<4&&t.solid(He.p,.1)&&t.hit(He.p.clone(),.3,Un.set(vo(-2,2),.8,vo(-2,2)).clone())}!b.done&&b.t>1.25&&(b.done=!0,be.woosh(v[6].p),de<2.05&&Fe&&o.bite(8)),b.t>1.75&&(Be("rest"),p("walk",1,.3))}else if(b.st==="roar")we=.5,b.t>1.7&&(Be("come"),p("walk",1,.35));else if(b.st==="stag")ve=.7,nt=-1,we=.5,q=-.3,b.t>.55&&(Be("rest"),p("walk",1,.35));else if(b.st==="held"){let[He,W]=b.held;if(!He||!W)Be("rest");else{let st=He.pos.distanceTo(W.pos),tt=Xe((st-Ae)/.24);we=.35+tt*.9,Un.copy(He.pos).add(W.pos).multiplyScalar(.5).sub(S),b.p.x+=Un.x*Xe(te*7),b.p.z+=Un.z*Xe(te*7),q=Xe(-Un.y*1.5,-.5,.8),ye(Te+Math.sin(b.t*23)*.12,te*3),o.strain(tt),tt>=1?(be.crunch(S,1.4),b.held=[null,null],o.crack(),wt(7,S.clone(),Un.set(-ee,0,-pe).normalize().clone())):b.t>4&&(b.held=[null,null],Be("wind"))}}else if(b.st==="die"&&(we=.7,!b.done2&&b.t>.95&&(b.done2=!0,o.fell(b.p.clone())),b.t>7&&(b.p.y-=te*.22,b.t>11))){b.done2=!1,b.p.y=0,b.away();return}if(b.st!=="die"&&(b.done2=!1),V=1-b.hp/b.max,P=gn(P,ve*nt*(1+V*.25),1-Math.exp(-te*(b.st==="bite"?16:5))),b.st!=="die"&&(b.p.x=Xe(b.p.x+Math.sin(b.a)*P*te,-an,an),b.p.z=Xe(b.p.z+Math.cos(b.a)*P*te,-on,on)),g===M.walk&&M.walk.setEffectiveTimeScale(Math.abs(P)<.06?.12:P/.72),I<0&&b.st!=="die"){I=.22;for(let He of[.15,.55,.95])Un.set(b.p.x+Math.sin(b.a)*He,.75,b.p.z+Math.cos(b.a)*He),t.solid(Un,.16)&&(t.hit(Un.clone(),.34,K(Math.sin(b.a)*1.6,.6,Math.cos(b.a)*1.6)),be.wall(Un,.7),P*=.6);for(let He of n.cars)!He.gone&&He.t<8&&(He.st==="drive"||He.st==="still"||He.st==="hunt")&&Math.hypot(He.p.x-b.p.x,He.p.z-b.p.z)<.3&&n.step(He)&&be.crunch(He.p,.8);s.squash(b.p,.24,cm,!1)}N+=Math.abs(P)*te,N>.43&&(N=0,be.step(b.p,1.2),de<5&&o.shake(Xe(.5-de*.1,.05,.4)),r.dust(K(b.p.x+vo(-.15,.15),.04,b.p.z+vo(-.15,.15)),.5)),u.position.copy(b.p),u.rotation.y=b.a+Math.PI,h.update(te),u.updateMatrixWorld(!0);let dt=b.st==="die"||b.st==="whip"||b.st==="roar",ut=(Te-b.a)%(Math.PI*2);ut>Math.PI&&(ut-=Math.PI*2),ut<-Math.PI&&(ut+=Math.PI*2),G=gn(G,dt?0:Xe(ut,-.8,.8),1-Math.exp(-te*6)),B=gn(B,dt?0:q,1-Math.exp(-te*(b.st==="bite"?22:9))),X=gn(X,we,1-Math.exp(-te*20)),Xc.set(Math.cos(b.a),0,-Math.sin(b.a)),ze(f.neck,lm,G*.55),ze(f.neck,Xc,B*.7),ze(f.head,lm,G*.35),ze(f.head,Xc,B*.3),b.st!=="roar"&&b.st!=="whip"&&ze(f.jaw,Xc,X*.55);for(let He of v)He.p.setFromMatrixPosition(f[He.k].matrixWorld);tM.set(0,0,0),S.copy(y).addScaledVector(Un.set(Math.sin(b.a+G*.9),-B*.8-.1,Math.cos(b.a+G*.9)),.24),y.addScaledVector(Un,.06),A.position.set(b.p.x-Math.sin(b.a)*.15,.014,b.p.z-Math.cos(b.a)*.15),A.rotation.y=b.a,A.scale.set(.95,1,2.5),A.material.opacity=b.st==="die"?Xe(1-(b.t-7)/3):1,w.visible=b.st!=="die"&&de<9,w.visible&&(w.draw([Math.ceil(b.hp)].join(),(He,W,st)=>{He.fillStyle="rgba(30,20,16,.72)",He.beginPath(),He.roundRect(4,4,W-8,st-8,26),He.fill(),He.fillStyle="#ffe9c8",He.font="46px Secular, sans-serif",He.fillText("\u05D4\u05D3\u05D9\u05E0\u05D5\u05D6\u05D0\u05D5\u05E8",W/2,st*.32),He.fillStyle="rgba(255,255,255,.18)",He.fillRect(W*.06,st*.62,W*.88,st*.2),He.fillStyle="#e2482c";let tt=Xe(b.hp/b.max);He.fillRect(W*.06+W*.88*(1-tt),st*.62,W*.88*tt,st*.2)}),w.position.set(y.x,y.y+.42,y.z),w.lookAt(_e),w.scale.setScalar(Xe(de*.28,.45,1.6)))},b}var ii=i=>document.getElementById(i),qt=(i,e)=>i+Math.random()*(e-i),Yt=new Lc({antialias:!0,powerPreference:"high-performance"}),yn=new Gs,ds=new cn(74,innerWidth/innerHeight,.05,700),kt=new Qt;Yt.toneMapping=hi;Yt.outputColorSpace=Ht;Yt.setPixelRatio(Math.min(devicePixelRatio,1.5));Yt.setSize(innerWidth,innerHeight);Yt.xr.enabled=!0;Yt.xr.setReferenceSpaceType("local-floor");Yt.xr.setFoveation(1);Yt.setClearColor("#c9a184");document.body.prepend(Yt.domElement);yn.add(kt);kt.add(ds);addEventListener("resize",()=>{Yt.xr.isPresenting||(ds.aspect=innerWidth/innerHeight,ds.updateProjectionMatrix(),Yt.setSize(innerWidth,innerHeight))});var qc=[],ia=i=>{let e=String(i?.message||i).slice(0,300);if(qc.length>3||qc.includes(e))return;qc.push(e),console.error(i);let t=document.getElementById("fault")||document.getElementById("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=qc.join(" | ")};Yt.debug.onShaderError=(i,e,t,n)=>ia("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));Yt.domElement.addEventListener("webglcontextlost",()=>ia("graphics memory lost"));addEventListener("error",i=>ia(i.error||i.message));addEventListener("unhandledrejection",i=>ia(i.reason));var Mo=(i,e,t)=>{let n=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),s=n.getContext("2d"),r=new ts(n);r.colorSpace=Ht,r.anisotropy=4;let a=new Tt(new jn(i,e),new $t({map:r,transparent:!0,side:Bt})),o="";return a.draw=(c,u)=>{c!==o&&(o=c,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n.width,n.height),s.direction="rtl",s.textAlign="center",s.textBaseline="middle",u(s,n.width,n.height),r.needsUpdate=!0)},a},mi=(i,e)=>i.font=`${e}px Secular, sans-serif`,nM=(i,e,t)=>{i.fillStyle="#3a2c25",i.fillRect(0,0,e,t),i.fillStyle="#f0e2c6",i.fillRect(e*.02,e*.02,e*.96,t-e*.04)},iM=[[0,"\u05D2\u05D5\u05E8"],[3e3,"\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05E6\u05E2\u05D9\u05E8\u05D4"],[9e3,"\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05D6\u05D5\u05E2\u05DE\u05EA"],[2e4,"\u05D0\u05D9\u05DE\u05EA \u05D4\u05E9\u05DB\u05D5\u05E0\u05D4"],[4e4,"\u05DE\u05DC\u05DA \u05D4\u05E8\u05D7\u05D5\u05D1"],[8e4,"\u05DE\u05DC\u05DA \u05D4\u05E2\u05D9\u05E8"],[15e4,"\u05D0\u05D2\u05D3\u05D4"]],Yc=-.42,hm=1.62;(async()=>{await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]);let i=await Fp(Yt,yn,L=>ii("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.round(L*100)}%`),e=await Op(yn),t=await Bp(yn,i),n,s,r,a,o,c=null,u=null,l={fury:0,rage:0,goal:null,alt:0,vy:0,boss:7e3,on:!1,score:0,best:+(localStorage.getItem("kong-best2")||0),hp:100,level:0,wait:0,chain:0,chainT:0,houses:0,men:0,cars:0,air:0,head:K(0,hm+Yc,0),t:0},d=Mo(.74,.44,740),h=Mo(.46,.17,736),m=Mo(1.2,.24,900);yn.add(d,h,m),h.renderOrder=7,h.material.depthTest=!1,m.visible=!1,m.renderOrder=8,m.material.depthTest=!1;let _=new Tt(new ui(.2,16,12),new mn({uniforms:{a:{value:0},w:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,side:un,vertexShader:"varying vec3 p; void main(){ p=(modelViewMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float a,w; varying vec3 p; void main(){ float e=1.-max(0.,-normalize(p).z), k=w*smoothstep(.2,.42,e), h=a*smoothstep(.02,.45,e); gl_FragColor=vec4(.55*h,.02*h,.01*h,1.)*1.; gl_FragColor.a=max(k,h); }"}));_.renderOrder=20,_.visible=!1,yn.add(_);let T=0,x=0,f=0,v=L=>{m.draw(L,(k,oe,ge)=>{mi(k,120);let $e=k.measureText(L).width;$e>oe*.92&&mi(k,120*oe*.92/$e),k.lineJoin="round",k.lineWidth=16,k.strokeStyle="#2a1712",k.strokeText(L,oe/2,ge/2),k.fillStyle="#ffe2ae",k.fillText(L,oe/2,ge/2)}),x=1.8},y=()=>(q.share()*100).toFixed(1)+"%",S=()=>d.draw([l.t,l.score,l.best].join(),(L,k,oe)=>{nM(L,k,oe),L.fillStyle="#3a2420",l.t?(mi(L,96),L.fillText(l.score.toLocaleString("en"),k/2,oe*.17),mi(L,38),L.fillStyle="#7a4a34",L.fillText("\u05D3\u05E8\u05D2\u05D4: "+iM.filter(ge=>l.score>=ge[0]).pop()[1],k/2,oe*.37),L.fillStyle="#3a2420",L.fillText(`\u05D1\u05EA\u05D9\u05DD ${l.houses} \xB7 \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA ${l.cars} \xB7 \u05D0\u05E0\u05E9\u05D9\u05DD ${l.men} \xB7 \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1 ${l.air}`,k/2,oe*.52),L.fillText(`\u05D4\u05E8\u05E1\u05EA ${y()} \u05DE\u05D4\u05E2\u05D9\u05E8 \xB7 \u05E9\u05D9\u05D0 ${l.best.toLocaleString("en")}`,k/2,oe*.62),mi(L,44),L.fillStyle="#b0402a",L.fillText("\u05D0\u05D2\u05E8\u05D5\u05E3 \u05DC\u05E9\u05DC\u05D8, \u05D5\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD",k/2,oe*.84)):(mi(L,80),L.fillText("\u05D4\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05D1\u05E2\u05D9\u05E8",k/2,oe*.2),mi(L,44),L.fillText("\u05EA\u05DF \u05D0\u05D2\u05E8\u05D5\u05E3 \u05DC\u05E9\u05DC\u05D8 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC",k/2,oe*.43),mi(L,29),L.fillStyle="#7a4a34",L.fillText("\u05D0\u05D7\u05D9\u05D6\u05D4: \u05EA\u05D5\u05E4\u05E1\u05D9\u05DD \u05D4\u05DB\u05D5\u05DC, \u05DE\u05D8\u05E4\u05E1\u05D9\u05DD, \u05D5\u05EA\u05D5\u05DC\u05E9\u05D9\u05DD \u05D7\u05EA\u05D9\u05DB\u05D5\u05EA \u05DE\u05E7\u05D9\u05E8",k/2,oe*.62),L.fillText("A \u05D0\u05D5 X: \u05E7\u05E4\u05D9\u05E6\u05D4 \xB7 \u05D4\u05D7\u05E5 \u05D4\u05D6\u05D4\u05D5\u05D1 \u05DE\u05E8\u05D0\u05D4 \u05DC\u05D0\u05DF",k/2,oe*.75),L.fillText("\u05DB\u05E9\u05D4\u05E4\u05E1 \u05D4\u05D6\u05D4\u05D5\u05D1 \u05DE\u05DC\u05D0: \u05EA\u05D5\u05E4\u05E4\u05D9\u05DD \u05E2\u05DC \u05D4\u05D7\u05D6\u05D4",k/2,oe*.88))}),E=()=>h.draw([l.score,Math.ceil(l.hp),l.houses,Math.round(l.fury*40),Math.ceil(l.rage),l.goal?.text,l.goal?.have].join(),(L,k,oe)=>{L.fillStyle="rgba(30,20,16,.72)",L.beginPath(),L.roundRect(4,4,k-8,oe-8,34),L.fill(),L.fillStyle="#ffe9c8",mi(L,66),L.fillText(l.score.toLocaleString("en"),k*.7,oe*.2),mi(L,44),L.fillText("\u05D1\u05EA\u05D9\u05DD "+l.houses,k*.27,oe*.2),l.goal&&(mi(L,40),L.fillStyle="#ffd36a",L.fillText(l.goal.text+(l.goal.need>1?` (${l.goal.have}/${l.goal.need})`:""),k/2,oe*.46)),L.fillStyle="rgba(255,255,255,.18)",L.fillRect(k*.07,oe*.64,k*.86,oe*.1),L.fillRect(k*.07,oe*.8,k*.86,oe*.1);let ge=l.rage>0?Math.min(1,l.rage/(Te.rage?20:12)):l.fury;L.fillStyle=l.rage>0?"#ff5a1e":"#ffb82e",L.fillRect(k*.07+k*.86*(1-ge),oe*.8,k*.86*ge,oe*.1),L.fillStyle=l.hp>35?"#86b84e":"#e2482c",L.fillRect(k*.07+k*.86*(1-l.hp/100),oe*.64,k*.86*l.hp/100,oe*.1)}),M=[0,1,2,3,4].map(()=>{let L=Mo(.5,.16,320);return L.visible=!1,L.renderOrder=7,L.material.depthTest=!1,L.t=0,yn.add(L),L}),g=0,p=(L,k)=>{if(!l.on||k<40)return;let oe=M[g++%M.length];oe.draw("+"+k,(ge,$e,Nt)=>{mi(ge,84),ge.lineJoin="round",ge.lineWidth=14,ge.strokeStyle="#2a1712",ge.direction="ltr",ge.strokeText("+"+k,$e/2,Nt/2),ge.fillStyle="#ffd36a",ge.fillText("+"+k,$e/2,Nt/2)}),oe.position.copy(L),oe.position.y+=.15,oe.t=1.3},A=new $t({color:new je(3.4,1.7,.25)}),w=new Tt((()=>{let L=new Or;return L.moveTo(0,.05),L.lineTo(.032,.002),L.lineTo(.012,.002),L.lineTo(.012,-.04),L.lineTo(-.012,-.04),L.lineTo(-.012,.002),L.lineTo(-.032,.002),new Ha(L,{depth:.008,bevelEnabled:!1}).rotateX(-Math.PI/2)})(),A),b=new Tt(new La(.11,.24,4).rotateX(Math.PI),A);w.visible=b.visible=!1,w.renderOrder=8,yn.add(w,b);let O=K(),P=0,N=!1,I=()=>{let L=l.goal?.key,k=null,oe=1e9,ge=($e,Nt,Fn)=>{let C=Math.hypot($e-l.head.x,Fn-l.head.z);C<oe&&(oe=C,k=[$e,Nt,Fn])};if(L==="gas")for(let $e of n.cars)$e.t===7&&!$e.gone&&!$e.lit&&ge($e.p.x,$e.p.y+.45,$e.p.z);else if(L==="tank"||L==="parry")for(let $e of r.tanks)ge($e.p.x,.5,$e.p.z);else if(L==="air"||L==="bull"||L==="catch")for(let $e of s.L)ge($e.p.x,$e.p.y+.4,$e.p.z);else if(L==="rex")o.on&&ge(o.p.x,1.6,o.p.z);else if(L==="men")for(let $e of a.P)$e.st||ge($e.p.x,.3,$e.p.z);else if(L==="tap")for(let $e of a.taps)$e.st||ge($e.p.x,.35,$e.p.z);else if(L==="tower"||L==="roof")for(let $e of q.blocks)for(let Nt of $e.list)!Nt.dead&&(L==="tower"?Nt.full>=11&&Nt.ny>1:Nt.ny>=9&&Nt.ny<14)&&ge(Nt.x+Nt.nx*.2067,Nt.ny*.24+.35,Nt.z+Nt.nz*.2067);N=!!k,k&&O.set(...k)},F=0,V=0,G=(L=.9)=>{V>0||(F=L,V=11)},B=(L,k,oe)=>{let ge=Yt.xr.getSession();if(ge&&L)for(let $e of ge.inputSources)$e.handedness===(L.left?"left":"right")&&$e.gamepad?.hapticActuators?.[0]?.pulse?.(k,oe)},X=(L,k)=>e.L.forEach(oe=>B(oe,L,k)),z=(L,k=0)=>{l.on&&(l.score+=Math.round(L),l.rage<=0&&l.fury<1&&(l.fury=Math.min(1,l.fury+L/2600))===1&&(v("\u05EA\u05D5\u05E4\u05E3 \u05E2\u05DC \u05D4\u05D7\u05D6\u05D4!"),be.good()),l.hp=Math.min(100,l.hp+k))},ce=L=>L.distanceTo(l.head),we=0,q=Xp(yn,i,i.mat,{crumb(L,k,oe,ge){n?.crumb(L,k,oe,ge),ce(L)<14&&we<7&&(we++,t.dust(L,ge?.9:.6,k)),ge||z(10,.3),ce(L)<6&&a?.empty(oe.src||oe)},collapse(L,k){be.roar(L.c,Xe(k/60,.5,1.2)),l.heat=Math.min(1,(l.heat||0)+.3),k>100&&ce(L.c)<5&&G()},thud(L,k){for(let oe=0;oe<5;oe++)t.dust(K(L.x+qt(-.5,.5)*k.nx*.5,Math.max(.1,L.y),L.z+qt(-.8,.8)),qt(1.2,1.9),K(qt(-1.5,1.5),.3,qt(-1.5,1.5)),oe*.05);be.wall(L,.9),ce(L)<6&&X(.5,60)},down(L){L.src.scored||(L.src.scored=L.src.ny<2,L.src.scored&&(l.houses++,ze("house"),L.src.full>=11&&ze("tower"),z(200+L.full*25,6),p(K(L.c.x,1,L.c.z),200+L.full*25),l.on&&(Ae(),v(l.chain>1?"\u05E8\u05E6\u05E3 "+l.chain:"\u05D1\u05E0\u05D9\u05D9\u05DF \u05E0\u05E4\u05DC"))));for(let k=0;k<6;k++)t.dust(K(L.c.x+qt(-1,1),.2,L.c.z+qt(-1,1)),2.2,K(qt(-2,2),.2,qt(-2,2)),k*.07);X(.8,160)}}),Ae=()=>{l.chain=l.chainT>0?l.chain+1:1,l.chainT=4,z(40*(l.chain-1))};n=Zp(yn,i,q,t),a=Qp(yn,i,q,t,()=>{ze("tap"),z(60)},()=>{l.men++,ze("men"),z(20,1)}),s=await Gp(yn,t,i,q);let Oe=[["men","\u05DC\u05DE\u05E2\u05D5\u05DA 12 \u05D0\u05E0\u05E9\u05D9\u05DD",12],["cars","\u05DC\u05DE\u05E2\u05D5\u05DA 6 \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA",6],["house","\u05DC\u05D4\u05E4\u05D9\u05DC 3 \u05D1\u05EA\u05D9\u05DD",3],["tower","\u05DC\u05D4\u05E4\u05D9\u05DC \u05DE\u05D2\u05D3\u05DC \u05D2\u05D1\u05D5\u05D4",1],["air","\u05DC\u05D4\u05E4\u05D9\u05DC 3 \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1",3],["bull","\u05DC\u05D6\u05E8\u05D5\u05E7 \u05DE\u05DB\u05D5\u05E0\u05D9\u05EA \u05E2\u05DC \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1",1],["tank","\u05DC\u05E8\u05E1\u05E7 2 \u05D8\u05E0\u05E7\u05D9\u05DD",2],["gas","\u05DC\u05E4\u05D5\u05E6\u05E5 2 \u05DE\u05DB\u05DC\u05D9\u05D5\u05EA \u05D3\u05DC\u05E7",2],["roof","\u05DC\u05D8\u05E4\u05E1 \u05DC\u05D2\u05D2 \u05D2\u05D1\u05D5\u05D4",1],["slam","\u05DC\u05E7\u05E4\u05D5\u05E5 \u05DE\u05D2\u05D2 \u05DC\u05E8\u05D7\u05D5\u05D1",1],["parry","\u05DC\u05D4\u05D7\u05D6\u05D9\u05E8 \u05E4\u05D2\u05D6 \u05D1\u05D0\u05D2\u05E8\u05D5\u05E3",1],["catch","\u05DC\u05EA\u05E4\u05D5\u05E1 \u05DE\u05D8\u05D5\u05E1 \u05D0\u05D5 \u05DE\u05E1\u05D5\u05E7 \u05D1\u05D9\u05D3",1],["rip","\u05DC\u05EA\u05DC\u05D5\u05E9 \u05D7\u05EA\u05D9\u05DB\u05D4 \u05DE\u05D1\u05E0\u05D9\u05D9\u05DF",1],["tap","\u05DC\u05E9\u05D1\u05D5\u05E8 3 \u05D1\u05E8\u05D6\u05D9 \u05DB\u05D9\u05D1\u05D5\u05D9",3]],Be="",ye=()=>{let L=Oe.filter(oe=>oe[0]!==Be&&(l.t>60||!["tank","parry","air","bull","catch","slam"].includes(oe[0]))),k=L[Math.floor(Math.random()*L.length)];Be=k[0],l.goal={key:k[0],text:k[1],need:k[2],have:0}},ze=L=>{let k=l.goal;if(!(!l.on||!k||k.key!==L||k.have>=k.need)&&++k.have===k.need){l.goal=null,l.pause=2.5,l.tasks=(l.tasks||0)+1,z(750,30),l.rage<=0&&(l.fury=Math.min(1,l.fury+.35));let oe=de.find(ge=>!Te[ge[0]]);oe?(Te[oe[0]]=!0,v(oe[1])):v("\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D4\u05D5\u05E9\u05DC\u05DE\u05D4! +750"),be.good(),G(.6)}},wt=(L,k=1,oe=K())=>{t.boom(L,k,oe),t.burst(L,oe,["#33302c","#6a6a68","#8d2f26"],20,.7)},te=(L,k)=>{if(!(L.scored||L.t===9)){if(L.scored=!0,L.t===6){ze("tank"),z(400,8),p(L.p,400),l.on&&v("\u05D8\u05E0\u05E7!"),wt(L.p.clone().setY(L.p.y+.1),1.1);return}if(L.t===7)return Fe(L,.02);l.cars++,ze("cars"),z(k,2),p(L.p,k)}},_e=[],Fe=(L,k)=>{L.lit||(L.lit=!0,L.scored=!0,_e.push([L,k]))},ee=(L,k,oe=1)=>{Te.quake&&(k*=1.45,oe*=1.2);for(let ge=0;ge<9;ge++){let $e=ge/9*6.283;t.dust(K(L.x+Math.sin($e)*k*.4,L.y+.05,L.z+Math.cos($e)*k*.4),1.1*oe,K(Math.sin($e)*4,.3,Math.cos($e)*4))}be.step(L,1.3),be.wall(L,.5),X(1,140),a.strike(L,k*.7,K());for(let ge of a.P)!ge.st&&Math.hypot(ge.p.x-L.x,ge.p.z-L.z)<k&&a.squash(ge.p,.01,K(ge.p.x-L.x,1.2,ge.p.z-L.z).normalize().multiplyScalar(2.2));o.on&&k<2.9&&o.blast(L,k*.55,.8*oe);for(let ge of n.cars){if(ge.gone||ge.st==="held"||ge.st==="sky"||Math.abs(ge.p.y-L.y)>.6)continue;let $e=Math.hypot(ge.p.x-L.x,ge.p.z-L.z);if($e>k)continue;let Nt=1-$e/k;ge.t===6&&Nt<.3||(n.fling(ge,K((ge.p.x-L.x)/($e+.1),0,(ge.p.z-L.z)/($e+.1)).multiplyScalar(1.6*oe*(.4+Nt)).add(K(0,.9+1.5*Nt*oe,0))),ge.hurt=Math.max(ge.hurt,.35),te(ge,50))}for(let ge of n.woods)ge.st==="still"&&Math.hypot(ge.p.x-L.x,ge.p.z-L.z)<k&&(ge.st="loose",ge.q.setFromAxisAngle(K(0,1,0),ge.a),ge.v.set((ge.p.x-L.x)*1.5,1.6,(ge.p.z-L.z)*1.5),ge.w.set(qt(-4,4),0,qt(-4,4)))},pe=L=>{L.gone=!0;let k=L.p.clone().setY(Math.max(.1,L.p.y+.1));l.cars++,ze("gas"),z(300,5),p(k,300);for(let oe=0;oe<3;oe++)t.boom(K(qt(-.3,.3),.15+oe*.22,qt(-.3,.3)).add(k),2.3-oe*.35,K(0,1.4,0));t.burst(k,K(0,1.5,0),["#33302c","#a8a8a6","#8d2f26"],34,1.4),be.smash(k,1.2),be.fall(k,0),q.hit(k.clone().setY(.4),.72,K(0,1.2,0)),o.blast(k,1.3,4),ee(k,1.5,1.1);for(let oe of n.cars)oe.t===7&&!oe.gone&&oe.p.distanceTo(k)<2.4&&Fe(oe,.35);for(let oe=s.L.length-1;oe>=0;oe--)s.L[oe].p.distanceTo(k)<1.5&&s.smash(oe,s.L[oe].p.clone(),K(0,3,0),st,null);k.distanceTo(l.head)<1.2&&l.on&&(T=.7,l.hp-=4)},de=[["fist","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D0\u05D2\u05E8\u05D5\u05E3 \u05E2\u05E0\u05E7"],["jump","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05E7\u05E4\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05D1\u05D0\u05D5\u05D5\u05D9\u05E8"],["quake","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05DE\u05DB\u05EA \u05E7\u05E8\u05E7\u05E2 \u05D0\u05D3\u05D9\u05E8\u05D4"],["throw","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D6\u05E8\u05D9\u05E7\u05D4 \u05DE\u05EA\u05E4\u05D5\u05E6\u05E6\u05EA"],["rage","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D6\u05E2\u05DD \u05D0\u05E8\u05D5\u05DA"]],Te={},ve=!1,nt=(L,k)=>{let oe=q.solid(k,.17),ge=K().copy(l.head).sub(k).setY(.2).normalize().multiplyScalar(.6);if(!oe||!q.hit(k,.13,ge))return!1;let $e=n.cars.filter(Fn=>Fn.t===9&&!Fn.gone&&Fn.st!=="held");$e.length>9&&($e[0].gone=!0);let Nt=n.add({t:9,st:"loose",p:L.pos.clone(),a:0,rgb:[Math.random(),Math.random(),.5]});return J(L,Nt),Nt.scored=!0,be.wall(k,.9),t.dust(k.clone(),.9),B(L,1,180),ze("rip"),z(80),p(k,80),!0},Ke={crash(L,k,oe){if(L.t===9){if(k>1.3){for(let ge=0;ge<4;ge++)n.crumb(L.p,L.v.clone().multiplyScalar(.3),{l:0});t.dust(L.p.clone(),1.3),be.wall(L.p,.8),oe&&q.hit(L.p,L.thrown?.5:.2,L.v.clone().multiplyScalar(.5)),L.thrown&&Te.throw&&ee(L.p.clone().setY(0),1.2,1),L.thrown&&(L.gone=!0)}return}if(L.t===7)return Fe(L,.02);be.crunch(L.p,Xe(k*.4,.4,1.2)),t.burst(L.p,L.v,["#26282a","#9aa0a2"],12,.6),te(L,50),L.thrown&&k>1.6?(wt(L.p.clone().setY(L.p.y+.08),.8),be.smash(L.p,.7),Te.throw&&(t.boom(L.p.clone(),1.8),ee(L.p.clone().setY(0),1.3,1)),oe&&(q.hit(L.p,Te.throw?.62:.34,L.v.clone().multiplyScalar(.5)),be.wall(L.p,.8))):oe&&k>2&&q.hit(L.p,.16,L.v.clone().multiplyScalar(.4))}},dt=()=>{kt.position.set(-an+2*Xn,Yc,-on+4*qn+.2),kt.rotation.y=0,l.alt=l.vy=0,c=u=null;for(let L of e.L)L.climb=null},ut=K(),He=()=>{s.clear(),r.clear(),o.away(),_e.length=0;for(let L of[0,1])n.held[L]&&ue(e.L[L],K());for(let L of e.L)L.craft&&yn.remove(L.craft.g),L.craft=null,L.man=null,L.rex=!1;if(l.t){q.fresh(),n.fresh();for(let L of q.blocks)for(let k of L.list)k.scored=k.fled=!1;a.fresh(l.head)}Object.assign(l,{on:!0,score:0,hp:100,level:0,wait:14,chain:0,chainT:0,houses:0,men:0,cars:0,air:0,t:.01,fury:0,rage:0,boss:7e3,tasks:0,tankT:6,heat:0,rexAt:3200,rexes:0});for(let L in Te)delete Te[L];ye(),d.visible=!1,E(),v("\u05DC\u05D4\u05E8\u05D5\u05E1!"),be.drum()},W=()=>{l.on=!1,s.clear(),l.goal=null,l.rage=0;for(let L of r.tanks)L.gone=!0;r.ship&&(r.ship.gone=!0),r.clear(),o.away(),l.score>l.best&&(l.best=l.score,localStorage.setItem("kong-best2",l.best)),be.end(),S(),d.visible=!0,d.position.y=3,l.lock=1.5,v("\u05E0\u05D2\u05DE\u05E8")};for(let L of e.L)L.hair.geometry.setDrawRange(0,Math.floor(L.hair.geometry.index.count/3*.65)*3);dt(),n.fresh(),a.fresh(l.head);let st={kill(L,k,oe){l.air++,ze("air"),Ae(),z(L.kind==="heli"?400:300,8),p(L.p,L.kind==="heli"?400:300),l.heat=Math.min(1,(l.heat||0)+.25),l.on&&v(L.kind==="heli"?"\u05DE\u05E1\u05D5\u05E7!":"\u05DE\u05D8\u05D5\u05E1!"),B(k,1,130)},away(){},into(L){q.hit(L.p,.3,L.v.clone().multiplyScalar(.4)),be.wall(L.p)},wreck(L,k){q.hit(L,.3,k.clone().multiplyScalar(.4));let oe=n.find(L,.4);oe&&(n.fling(oe,K(qt(-1,1),1.6,qt(-1,1))),oe.hurt=.8,te(oe,50))},block(L){B(L,.35,30)},touch(L){B(L,.4,40)},hurt(){l.on&&(l.hp-=3+Math.min(5,l.level*.25),T=1,be.hurt(),X(.5,60))}};Object.assign(st,{shell(L,k){t.boom(L.clone(),.8),be.smash(L,.6),(k.back||L.distanceTo(l.head)>.9)&&q.hit(L,.3,k.v.clone().multiplyScalar(.3))},strike(L){if(r.strike(L,2)||o.hit(L,2.5,K(),.15))return!0;for(let oe=s.L.length-1;oe>=0;oe--)if(s.L[oe].p.distanceTo(L)<.38)return s.smash(oe,L.clone(),K(0,2,0),st,null),!0;let k=n.find(L,.3);return k&&k.t!==7?(n.fling(k,K(qt(-1,1),2.2,qt(-1,1))),k.hurt=.9,te(k,60),!0):k?(Fe(k,.02),!0):!1},parry(L){ze("parry"),z(100),l.on&&v("\u05D4\u05D7\u05D6\u05E8\u05EA!"),be.smash(L.knuckle,.6),B(L,1,120)},crashed(L){q.hit(L.p,.55,L.v.clone().multiplyScalar(.4)),wt(L.p.clone(),1.5),be.smash(L.p),be.wall(L.p);let k=n.find(L.p,.5);k&&(n.fling(k,K(qt(-1,1),1.8,qt(-1,1))),te(k,50)),st.kill(L,null,0),r.strike(L.p,2),o.hit(L.p,3,L.v,.25)}});{let L=st.hurt;st.hurt=k=>{L(),k?.big&&l.on&&(l.hp-=6,st.shell(k.p,k))}}r=Kp(q,n,s,t,{tank(L){te(L,0)},shipHit(L){z(250,3),L.hp>0&&l.on&&v("\u05E4\u05D2\u05D9\u05E2\u05D4! \u05E0\u05E9\u05D0\u05E8\u05D5 "+Math.max(1,Math.ceil(L.hp))),X(.6,90)},shipDown(){V=0,G(1.4),v("\u05D4\u05D9\u05D0 \u05E0\u05D5\u05E4\u05DC\u05EA!"),be.howl()},big(L){for(let k=0;k<2;k++)t.boom(L.clone().add(K(qt(-.3,.3),k*.3,qt(-.3,.3))),2.4,K(0,1.5,0));q.hit(L,.8,K(0,1.5,0)),be.fall(L,Math.random()*.3)},shipEnd(L){ee(L.p.clone().setY(0),3,1.3),z(3e3,60),l.fury=1,l.boss=l.score+12e3,v("\u05E1\u05E4\u05D9\u05E0\u05EA \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4! +3000"),be.good()}}),o=await um(yn,i,q,n,a,t,Mo,{hit(L,k){z(L*40,1),p(k,Math.round(L)*40),X(.6,60)},hold(){v("\u05EA\u05E7\u05E8\u05E2 \u05DC\u05D5 \u05D0\u05EA \u05D4\u05DC\u05E1\u05EA!")},strain(L){X(.25+L*.7,30)},crack(){G(1),X(1,220),v("\u05E7\u05E8\u05D0\u05E7!")},shake(L){X(L,35)},bite(L){if(!l.on)return;let k=e.L.filter(oe=>oe.on&&oe.pos.distanceTo(o.snout)<.3).length;l.hp-=L*(k?.35:1),T=k?.5:1,be.hurt(),X(1,150),k&&v("\u05D7\u05E1\u05DE\u05EA!")},down(){V=0,G(1.6),v("\u05E0\u05D9\u05E6\u05D7\u05EA \u05D0\u05EA \u05D4\u05D3\u05D9\u05E0\u05D5\u05D6\u05D0\u05D5\u05E8!")},fell(L){ee(L.setY(0),1.8,1.1),z(4e3,100),p(L.clone().setY(1),4e3),ze("rex"),l.fury=Math.max(l.fury,.8),l.rexes++,l.rexAt=l.score+14e3,be.good()}});let tt=()=>{if(!(!l.on||l.fury<1||l.rage>0)){l.rage=Te.rage?20:12,l.fury=0,l.hp=100,be.howl(),v("\u05D6\u05E2\u05DD!"),ee(K(l.head.x,l.alt,l.head.z),2.8,1.5);for(let L=s.L.length-1;L>=0;L--)s.L[L].p.distanceTo(l.head)<2.6&&s.smash(L,s.L[L].p.clone(),s.L[L].p.clone().sub(l.head).normalize().multiplyScalar(4),st,null)}},At=()=>{if(!l.ground&&!u&&Te.jump&&!ve){ve=!0,l.vy=3.1,be.woosh(l.head),t.dust(K(l.head.x,l.alt,l.head.z),.8);return}l.ground&&(ve=!1,l.vy=3.1,l.ground=!1,be.woosh(l.head))},Me=[0,1].map(L=>{let k=Yt.xr.getControllerGrip(L);return k.addEventListener("connected",oe=>{k.userData.side=oe.data.handedness,k.userData.src=oe.data}),k.addEventListener("disconnected",()=>{k.userData.side=null,k.userData.src=null}),kt.add(k),k}),gt={},Ue={yaw:0,pitch:-.12,punch:[0,0],on:!1,gT:0};addEventListener("mousemove",L=>{Ue.on&&document.pointerLockElement&&(Ue.yaw-=L.movementX*.0022,Ue.pitch=Xe(Ue.pitch-L.movementY*.0022,-1.3,1.2))});let rt=L=>{if(Ue.on){if(e.L[L].craft)return R(e.L[L],K(0,.1,-1).applyQuaternion(me).multiplyScalar(6));if(n.held[L])return ue(e.L[L],K(0,.12,-1).applyQuaternion(me).multiplyScalar(5.5));Ue.punch[L]<=0&&(Ue.punch[L]=1)}};Yt.domElement.addEventListener("mousedown",L=>{Ue.on&&!document.pointerLockElement&&Yt.domElement.requestPointerLock?.()?.catch?.(()=>{}),rt(L.button===2?1:0)}),addEventListener("contextmenu",L=>L.preventDefault()),addEventListener("keydown",L=>{if(gt[L.code]=!0,L.code==="KeyQ"&&Ue.on&&tt(),L.code==="KeyE"&&Ue.on){let k=n.held[1]||e.L[1].craft?0:1,oe=s.grab(j.set(0,0,-.9).applyQuaternion(me).add(l.head),1);if(oe)return U(e.L[k],oe);let ge=n.find(K(0,-.75,-.7).applyEuler(new On(0,Ue.yaw,0)).add(l.head),.8);if(n.held[k])return;if(ge)J(e.L[k],ge);else for(let $e=1;$e<7;$e++)if(q.solid(j.set(0,0,-.2*$e).applyQuaternion(me).add(l.head),.08)){nt(e.L[k],j.clone());break}}}),addEventListener("keyup",L=>{gt[L.code]=!1}),addEventListener("blur",()=>{for(let L in gt)gt[L]=!1});let U=(L,k)=>{L.craft=k,k.hq=L.quat.clone().invert().multiply(k.g.quaternion),be.crunch(L.pos),B(L,1,120),ze("catch"),v(k.kind==="heli"?"\u05EA\u05E4\u05E1\u05EA \u05DE\u05E1\u05D5\u05E7!":"\u05EA\u05E4\u05E1\u05EA \u05DE\u05D8\u05D5\u05E1!")},R=(L,k)=>{let oe=L.craft;L.craft=null,s.hurl(oe,k),be.woosh(L.pos)},J=(L,k)=>{n.held[L.left?0:1]=k,(k.st==="drive"||k.st==="still")&&k.q.setFromAxisAngle(K(0,1,0),k.a),k.st="held",k.hq=L.quat.clone().invert().multiply(k.q),k.hurt=Math.max(k.hurt,.12),be.crunch(L.pos,.5),B(L,.7,60)},ue=(L,k)=>{let oe=L.left?0:1,ge=n.held[oe];ge&&(n.held[oe]=null,n.fling(ge,k),ge.thrown=k.length()>1.2,ge.thrown&&be.woosh(L.pos))},ae=new On,me=new ft,Le=new ft,j=K(),re=K(),Se=K(),qe=K(),H=K(),se=K(),he=K(),xe=K(),Ce=K(),Ie=K(),Je=K(),le=0,ct=0,Ze=0,Ne=0,ht=0,Zt=0,Rn=!1,ir=0,Rs=1,Ii=0,sr=K(),Cs=0,si=0,fs={},rr=1,So=new URLSearchParams(location.search).has("fps"),Yn=()=>{kt.updateMatrixWorld(!0),l.head.copy(ds.position).applyMatrix4(kt.matrixWorld),me.copy(kt.quaternion).multiply(ds.quaternion)},ps=(L,k)=>Math.abs(L)<an+.3&&Math.abs(k)<on+.3&&!q.solid(Ie.set(L,l.alt+.52,k),.2,Math.floor((l.alt+.02)/.24)+2)&&!q.solid(Ie.set(L,l.alt+1,k),.2,Math.floor((l.alt+.02)/.24)+2),bo=L=>{Yn(),j.copy(l.head),kt.rotation.y+=L,Yn(),kt.position.x+=j.x-l.head.x,kt.position.z+=j.z-l.head.z;for(let k of e.L)k.hist.length=0};function ms(L){let k=Xe((L-ct)/1e3||.014,.001,.05),oe=L-ct;ct=L,le+=k,we=0;let ge=Yt.xr.isPresenting;if(ge&&oe<200){if(Ze=gn(Ze,oe,.01),Ze>15.2&&le>6&&Ne<2){Ne++,Ze=13;for(let D of e.L)D.hair.geometry.setDrawRange(0,Math.floor(D.hair.geometry.index.count/3*.65/2**Ne)*3)}ht++,(Zt+=oe)>1e3&&(l.fps=Math.round(ht/Zt*1e3),ht=Zt=0,So&&v(l.fps+" / "+Ne))}let $e=0,Nt=0,Fn=0;if(ge){for(let D of Me){let ne=D.userData.src?.gamepad?.axes;if(!ne)continue;let fe=ne[2]||0,Pe=ne[3]||0;D.userData.side==="left"?($e=fe,Nt=Pe):Fn=fe}Math.abs(Fn)>.6?Rn||(bo(-Math.sign(Fn)*Math.PI/6),Rn=!0):Math.abs(Fn)<.3&&(Rn=!1)}else ds.position.set(0,hm,0),ds.rotation.set(Ue.pitch,0,0),kt.rotation.y=Ue.yaw,$e=(gt.KeyD||gt.ArrowRight?1:0)-(gt.KeyA||gt.ArrowLeft?1:0),Nt=(gt.KeyS||gt.ArrowDown?1:0)-(gt.KeyW||gt.ArrowUp?1:0);for(let D of ge?Me:[]){let ne=D.userData.src?.gamepad?.buttons;if(!ne)continue;let fe=D.userData.side,Pe=!!ne[4]?.pressed,Ge=!!ne[5]?.pressed;Pe&&!fs[fe+"a"]&&At(),Ge&&!fs[fe+"b"]&&tt(),fs[fe+"a"]=Pe,fs[fe+"b"]=Ge}{Yn();let D=!1;if(!ge&&gt.Space&&(j.set(0,0,-1).applyAxisAngle(K(0,1,0),Ue.yaw).multiplyScalar(.42).add(l.head).setY(l.alt+.6),q.solid(j,.1)?(D=!0,l.vy=1.5):At()),c){let ne=c.t,fe=Math.min(1,ne+k/.5),Pe=ot=>ot*ot*(3-2*ot),Ge=Pe(Xe(fe*2-1))-Pe(Xe(ne*2-1));c.t=fe,l.alt=gn(c.y0,c.y1+.02,Pe(Math.min(1,fe*1.6))),kt.position.x+=c.x*Ge,kt.position.z+=c.z*Ge,l.vy=0,Ii=l.alt,l.ground=!1,$e=Nt=0,fe>=1&&(c=null),Yn(),Ce.copy(l.head)}else if(u)l.vy=0,Ii=l.alt,l.ground=!1;else{let ne=q.top(l.head.x,l.head.z,l.alt+.55);if(l.alt<.3&&ne<=.5&&(ne=0),l.alt>ne+.012||l.vy>0){if(D||(l.vy-=4.8*k),l.alt+=l.vy*k,Ii=Math.max(Ii,l.alt),l.ground=!1,l.vy<=0&&l.alt<=ne){let fe=Ii-ne,Pe=-l.vy;if(l.alt=ne,l.vy=0,l.ground=!0,sr.set(0,0,0),fe>.55){let Ge=K(l.head.x,ne,l.head.z);ee(Ge,Xe(.6+fe*.55,.7,2.6),Xe(.5+fe*.3,.6,1.5)),ne>0&&fe>.9&&q.hit(Ge,.5,K(0,1,0)),fe>1.5&&(ze("slam"),z(200),v("\u05E0\u05D7\u05D9\u05EA\u05D4!"))}else Pe>.5&&be.step(K(l.head.x,ne,l.head.z));Ii=ne}}else l.alt=Math.min(ne,l.alt+k*3.2),l.alt>ne&&(l.alt=ne),l.ground=!0,l.vy=0,Ii=l.alt,ne>2.1&&ze("roof")}kt.position.y=Yc+l.alt,u&&($e=Nt=0)}Yn(),Se.set(0,0,-1).applyQuaternion(me);let C=Math.atan2(-Se.x,-Se.z),Y=Math.hypot($e,Nt);xe.set(0,0,0),Y>.15&&xe.set($e,0,Nt).multiplyScalar(Math.min(1,Y)/Y*(l.rage>0?2.1:1.6)).applyAxisAngle(K(0,1,0),C),!l.ground&&!u&&xe.add(sr),he.lerp(xe,1-Math.exp(-k*9));let ie=kt.position.x,$=kt.position.z;if(he.lengthSq()>1e-4){let D=l.head.x,ne=l.head.z,fe=!ps(D,ne),Pe=D+he.x*k,Ge=ne+he.z*k;(ps(Pe,ne)||fe)&&(kt.position.x+=he.x*k),(ps(kt.position.x-ie+D,Ge)||fe)&&(kt.position.z+=he.z*k)}Yn(),c||ps(l.head.x,l.head.z)?Ce.copy(l.head):Ce.lengthSq()&&Ce.distanceTo(l.head)<.6&&(kt.position.x+=(Ce.x-l.head.x)*.3,kt.position.z+=(Ce.z-l.head.z)*.3,Yn()),Je.set(kt.position.x-ie,0,kt.position.z-$);let Q=Je.length()/k;if(l.ground&&(ir+=Je.length()),f=gn(f,ge?Xe((Q+Math.abs(l.vy)*.7)/1.6)*.7:0,1-Math.exp(-k*6)),Ie.set(l.head.x,l.alt+.1,l.head.z),ir>.62&&(ir=0,be.step(Ie,.8),X(.18,25),t.dust(Ie.clone().add(K(qt(-.15,.15),0,qt(-.15,.15))),.45)),(Q>.15||le<1)&&l.alt<.15){for(let D of n.cars)!D.gone&&D.st!=="held"&&D.st!=="sky"&&D.hurt<.95&&Math.hypot(D.p.x-l.head.x,D.p.z-l.head.z)<.24&&D.p.y<.2&&n.step(D)&&(be.crunch(D.p),t.burst(D.p,K(0,.5,0),["#26282a","#9aa0a2"],14,.5),X(.6,70),te(D,50));for(let D of n.woods)D.st==="still"&&Math.hypot(D.p.x-l.head.x,D.p.z-l.head.z)<.24&&(D.st="loose",D.v.set(Je.x/k,.5,Je.z/k),D.w.set(Je.z,0,-Je.x).normalize().multiplyScalar(3),D.q.setFromAxisAngle(K(0,1,0),D.a),z(5));Q>.15&&(a.strike(Ie,.17,Je),a.squash(Ie,.23,K())&&X(.35,35)),q.solid(Ie,.2)&&(q.hit(Ie,.22,K(Je.x/k,.6,Je.z/k).multiplyScalar(.6)),be.wall(Ie,.4))}qe.set(0,1,0).applyQuaternion(me),Se.set(0,0,-1).applyQuaternion(me),be.ears(l.head,Se,qe),i.update(le,l.head);{let D=1;for(let ne=1;ne<7;ne++)if(q.solid(j.copy(l.head).addScaledVector(i.sun,ne*.45))){D=.16;break}Rs=gn(Rs,D,1-Math.exp(-k*5)),i.light.intensity=5.2*Rs}for(let D of e.L){D.rest-=k;let ne=D.left?0:1,fe=n.held[ne],Pe=!1;if(ge){let Ve=Me.find(it=>it.userData.side===(D.left?"left":"right"));if(D.on=!!Ve?.visible,D.on){Ve.updateMatrixWorld(),D.pos.setFromMatrixPosition(Ve.matrixWorld),D.quat.setFromRotationMatrix(Ve.matrixWorld).multiply(D.left?Ch.left:Ch.right);let it=Ve.userData.src?.gamepad?.buttons,mt=Math.max(it?.[1]?.value||0,it?.[0]?.value||0);Pe=mt>.5,D.want=fe?.55:Math.max(.35,mt),!fe&&D.vel.length()>1.4&&(D.want=1)}}else{D.on=Ue.on;let Ve=Ue.punch[ne];Ve>0&&(Ue.punch[ne]=Ve-k*3.4);let it=Ve>0?Math.sin(Xe(1-Ve)**.62*Math.PI):0;if(se.set(D.side*.3,-.36+Math.sin(le*1.6+ne)*.008,-.5),re.set(D.side*.04,-.04,-1),Ve>.55){let mt=1.5;for(let St of[...s.L.map(Vt=>Vt.p),...o.on&&o.st!=="die"?[o.head,o.snout]:[],...d.visible?[d.position]:[]]){H.copy(St).sub(l.head);let Vt=H.length();Vt<mt&&H.normalize().dot(Se)>.72&&(mt=Vt,Ue.goal=H.clone().multiplyScalar(Math.min(Vt+.12,1.35)).applyQuaternion(me.clone().invert()),Ue.gT=.35)}}(Ue.gT-=k)>0&&Ue.goal&&re.copy(Ue.goal),H.copy(se).lerp(re,it),D.pos.copy(H).applyQuaternion(me).add(l.head),ae.set(.12+it*.1,D.side*.2+D.side*it*.1,D.side*-1+D.side*it*.6),D.quat.copy(me).multiply(Le.setFromEuler(ae)),D.want=fe?.5:1,Pe=!!fe}e.update(D,k,l.head,me),D.vel.x-=Je.x/k,D.vel.z-=Je.z/k;let Ge=D.vel.length();if(D.man){ge||(Pe=!0),Pe||(a.drop(D.man,D.vel.clone().multiplyScalar(1.9)),D.man=null),D.grab=Pe;continue}if(D.rex){if(Pe&&o.held[ne]===D){D.grab=!0;continue}o.free(D),D.rex=!1,D.grab=Pe}if(D.craft){let Ve=D.craft;Ve.p.copy(K(0,-.09,-.1).applyQuaternion(D.quat).add(D.pos)),Ve.g.position.copy(Ve.p),Ve.g.quaternion.copy(D.quat).multiply(Ve.hq),Ve.g.userData.spin.rotateZ(k*9),Ve.v.copy(D.vel),ge||(Pe=!0),q.solid(Ve.p,.12)&&Ge>1.1?(D.craft=null,yn.remove(Ve.g),st.crashed(Ve),B(D,1,200)):Pe||R(D,D.vel.clone().multiplyScalar(1.9)),D.grab=Pe;continue}if(D.climb)if(!Pe||!q.solid(D.climb,.17))D.climb=null,u===D&&(u=e.L.find(Ve=>Ve.climb)||null,u?u.climb=u.pos.clone():(l.vy=Xe(D.push.y*1.15,-1,3.4),sr.set(Xe(D.push.x,-1.6,1.6),0,Xe(D.push.z,-1.6,1.6))));else{if(l.alt<.3&&H.copy(D.pos).sub(D.climb).setY(0).length()>.17&&H.dot(j.copy(l.head).sub(D.climb).setY(0))>0){let Ve=D.climb.clone();if(D.climb=null,u=e.L.find(it=>it.climb)||null,u&&(u.climb=u.pos.clone()),nt(D,Ve)){D.grab=!0;continue}}if(D.climb&&u===D){j.copy(D.climb).sub(D.pos).clampLength(0,.25),l.alt=Math.max(0,l.alt+j.y),kt.position.y=Yc+l.alt;let Ve=l.head.x,it=l.head.z;if(l.alt>.3){let mt=D.climb.x-Ve,St=D.climb.z-it,Vt=Math.hypot(mt,St)||1,Ye=D.climb.x+mt/Vt*.2,fn=D.climb.z+St/Vt*.2,Et=q.top(Ye,fn,l.alt+1.15);if(Et>l.alt+.1&&Et-l.alt<.85&&D.climb.y>Et-.32&&D.pos.y<l.head.y-.12){c={t:0,x:Ye-Ve,z:fn-it,y0:l.alt,y1:Et};for(let Yi of e.L)Yi.climb=null;u=null,D.grab=!0,be.woosh(D.pos),B(D,.8,90);continue}}l.alt>.3&&ps(Ve+j.x,it+j.z)&&(kt.position.x+=j.x,kt.position.z+=j.z),D.push.lerp(H.copy(j).divideScalar(k),.3),Yn(),Ce.copy(l.head)}D.grab=Pe;continue}if(fe){fe.p.copy(K(0,-.07,-.06).applyQuaternion(D.quat).add(D.pos)),fe.q.copy(D.quat).multiply(fe.hq),fe.p.sub(K(0,.045,0).applyQuaternion(fe.q)),Pe||ue(D,D.vel.clone().multiplyScalar(1.9)),D.grab=Pe;continue}if(Pe&&!c&&!D.grab&&ge&&o.grab(D)){D.rex=D.grab=!0,B(D,.8,80);continue}if(Pe&&!c&&(!D.grab||!l.ground)&&ge){let Ve=!D.grab&&s.grab(D.pos,.34);if(Ve){U(D,Ve),D.grab=!0;continue}let it=q.solid(D.pos,.13),mt=D.grab||u&&it?null:n.find(D.pos,it?.26:.3)||D.pos.y<(it?.5:.75)&&n.find(j.copy(D.pos).setY(.06),.36);if(it&&!mt){D.climb=D.pos.clone(),D.push=K(),u=D,D.grab=!0,l.ground=!1,be.crunch(D.pos,.35),B(D,.5,50),t.dust(D.pos.clone(),.35);continue}if(mt){J(D,mt),D.grab=!0;continue}if(!D.grab&&!it){let St=a.pick(D);if(St){D.man=St,D.grab=!0,B(D,.4,40);continue}}}if(D.grab=Pe,!D.on||Ge<.9)continue;if(D.rest<=0&&Ge>1&&r.strike(D.knuckle,1)&&(D.rest=.3,B(D,1,160)),D.rest<=0&&Ge>1.1&&o.hit(D.knuckle,Xe(Ge*.4,.6,1.5)*(l.rage>0?1.8:1)*(Te.fist?1.35:1),D.vel,.08)){D.rest=.34,B(D,1,140);continue}D.rest<=0&&D.vel.y<-1.7&&D.knuckle.y<l.alt+.17&&l.on&&(D.rest=.35,ee(K(D.knuckle.x,l.alt,D.knuckle.z),l.rage>0?1.7:.95,.8));let ot=n.find(D.knuckle,.19);ot&&D.rest<.05&&(n.fling(ot,D.vel.clone().multiplyScalar(1.15).add(K(0,.9,0))),ot.hurt=Math.max(ot.hurt,.45),ot.dud=!1,be.crunch(ot.p),t.burst(D.knuckle,D.vel,["#26282a","#9aa0a2"],16,.7),B(D,.9,80),te(ot,60),D.rest=.12),Ge>1.6&&D.knuckle.y<.42&&a.squash(D.knuckle,.15,D.vel)&&B(D,.5,40),a.strike(D.knuckle,.16,D.vel);let We=n.find(D.knuckle,.3,n.woods);if(We&&We.st==="still"&&(We.st="loose",We.q.setFromAxisAngle(K(0,1,0),We.a),We.v.copy(D.vel).multiplyScalar(.7).add(K(0,.6,0)),We.w.set(D.vel.z,0,-D.vel.x).normalize().multiplyScalar(5),z(5)),D.rest<=0&&Ge>(u?2.8:1.05))for(let Ve of[.5,1]){j.copy(D.last).lerp(D.knuckle,Ve);let it=q.solid(j,.06);if(it){let mt=l.head.x<it.x||l.head.x>it.x+it.nx*.41333,St=l.head.z<it.z||l.head.z>it.z+it.nz*.41333;if((!mt&&!St?Ge:Math.max(mt?Math.abs(D.vel.x):0,St?Math.abs(D.vel.z):0))<(u?2.4:.95))break;q.hit(j.addScaledVector(D.vel,.05/Ge),Xe(.12+Ge*.05,.17,.36)*(l.rage>0?1.7:1)*(Te.fist?1.4:1),D.vel.clone().clampLength(0,4).multiplyScalar(.7))&&(D.rest=.1,be.wall(D.knuckle,Xe(Ge*.3,.5,1.1)),t.burst(D.knuckle,D.vel.clone().multiplyScalar(-.2),["#9a8d7c","#6d4a3c","#b9c4c8"],12,.6),B(D,1,110));break}}}for(let D of n.cars)if(D.st==="loose"&&!D.gone&&D.v.lengthSq()>1){for(let ne=s.L.length-1;ne>=0;ne--)if(s.L[ne].p.distanceTo(D.p)<.36){D.gone=!0,te(D,50),wt(D.p.clone(),1),s.smash(ne,s.L[ne].p.clone(),D.v.clone(),st,null),z(200),G(.7),v("\u05D1\u05D5\u05DC!"),ze("bull");break}}for(let D of n.cars)D.st==="loose"&&D.thrown&&!D.gone&&(r.strike(D.p,1)||o.hit(D.p,D.t===9?3:2.5,D.v,.12))&&(D.gone=!0,te(D,50),wt(D.p.clone(),.9));{j.set(-Math.sin(C)*.14,-.36,-Math.cos(C)*.14).add(l.head);let D=e.L.filter(ne=>ne.on&&ne.pos.distanceTo(j)<.27&&ne.vel.length()>.45);Cs=Math.max(0,Cs-k),D.length&&Cs<=0&&ge&&!e.L.some(ne=>ne.craft||ne.climb||n.held[ne.left?0:1])&&(Cs=.16,si++,l.bt=1.1,be.chest(),B(D[0],.7,50),si>=4&&l.fury>=1&&(si=0,tt())),(l.bt=(l.bt||0)-k)<0&&(si=0)}for(let D=_e.length-1;D>=0;D--)if((_e[D][1]-=k)<0){let ne=_e[D][0];_e.splice(D,1),ne.gone||(n.held[0]===ne&&(n.held[0]=null),n.held[1]===ne&&(n.held[1]=null),pe(ne))}if(l.lock>0&&(l.lock-=k),d.visible&&(j.set(Math.sin(C)*-.82,l.head.y-.18,Math.cos(C)*-.82).add(ut.set(l.head.x,0,l.head.z)),(!l.set||d.position.distanceTo(j)>.55)&&(l.set=j.clone()),d.position.lerp(l.set,1-Math.exp(-k*6)),d.lookAt(l.head.x,d.position.y+.05,l.head.z),!(l.lock>0))){for(let D of e.L)if(D.on&&D.vel.length()>.8&&d.worldToLocal(H.copy(D.knuckle))&&Math.abs(H.x)<.42&&Math.abs(H.y)<.3&&Math.abs(H.z)<.13){be.smash(D.knuckle,.5),t.burst(D.knuckle,D.vel,["#f0e2c6","#3a2c25","#7a4a34"],30,.8),B(D,1,120),He();break}}l.on&&(l.t+=k,l.chainT-=k,l.rage=Math.max(0,l.rage-k),!l.goal&&(l.pause=(l.pause||0)-k)<0&&ye(),l.score>800&&(l.tankT-=k)<0&&(l.tankT=qt(7,12),r.tanks.length<Math.min(4,1+Math.floor(l.level/2))&&r.tank(l.head)),!o.on&&!r.ship&&l.score>l.rexAt&&o.come(l.head,26+l.rexes*10)&&(v("\u05D3\u05D9\u05E0\u05D5\u05D6\u05D0\u05D5\u05E8 \u05E2\u05E0\u05E7 \u05D1\u05E2\u05D9\u05E8!"),be.drum(),l.goal={key:"rex",text:"\u05DC\u05E0\u05E6\u05D7 \u05D0\u05EA \u05D4\u05D3\u05D9\u05E0\u05D5\u05D6\u05D0\u05D5\u05E8",need:1,have:0}),!r.ship&&!o.on&&l.score>l.boss&&(r.raise(l.head),v("\u05E1\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8 \u05DE\u05EA\u05E7\u05E8\u05D1\u05EA!"),be.drum()),l.level=Math.floor(l.score/2500),l.wait-=k,l.wait<=0&&l.score>300&&(s.L.length<(o.on?1:Math.min(4,1+Math.floor(l.level*.7)))&&s.add(Math.random()<.5?"heli":"plane",l.level,l.head,C),l.wait=qt(4,8)/(1+Math.min(l.level,9)*.12))),F-=k,V-=k,rr=gn(rr,F>0?.28:1,1-Math.exp(-k*(F>0?18:5)));let Re=k*rr;l.heat=Math.max(0,(l.heat||0)-k*.06),be.music(Xe(Math.max(l.heat,s.L.length*.22+r.tanks.length*.12,l.rage>0?1:0,r.ship||o.on?.9:0)),l.on),q.update(Re),n.update(Re,l.head,Ke),r.update(Re,l.head,l.on),a.update(Re,l.head,l.on),o.update(Re,l.head,l.on),s.update(Re,le,l.head,e.L,st),l.on&&l.hp<=0?(l.hp=0,E(),W()):l.on&&(l.due=(l.due||0)-k)<0&&(l.due=.15,E()),t.update(Re,l.head),(P-=k)<0&&(P=.3,I()),h.visible=l.on,j.set(-Math.sin(C)*.8,0,-Math.cos(C)*.8).add(l.head),j.y=l.head.y-.47,h.position.lerp(j,h.position.distanceTo(j)>1?1:1-Math.exp(-k*9)),h.lookAt(l.head);{let D=l.on&&N&&!!l.goal;w.visible=b.visible=D,D&&(b.position.lerp(j.copy(O).setY(O.y+.12+Math.sin(le*4)*.06),b.position.distanceTo(j)>2?1:.2),b.rotation.y=le*2,b.scale.setScalar(Xe(ce(b.position)*.28,.6,2.6)),w.position.copy(h.position),w.position.y+=.115,w.rotation.y=Math.atan2(-(O.x-l.head.x),-(O.z-l.head.z)));for(let ne of M)ne.visible=(ne.t-=k)>0,ne.visible&&(ne.position.y+=k*.3,ne.lookAt(l.head),ne.scale.setScalar(Xe(ce(ne.position)*.55,.45,3)),ne.material.opacity=Xe(ne.t*3))}x-=k,m.visible=x>0,m.visible&&(j.copy(Se).setY(0).normalize().multiplyScalar(1.9).add(l.head),j.y+=.5,m.position.lerp(j,x>1.7?1:.12),m.lookAt(l.head),m.material.opacity=Xe(x*2)),T=Math.max(0,T-k*1.8),_.visible=T>0||f>.02,_.material.uniforms.a.value=T*.8,_.material.uniforms.w.value=f,_.position.copy(l.head),(l.sh=(l.sh||0)-k)<0&&i.dirty&&(l.sh=.12,i.shade()),Yt.render(yn,ds)}S(),E(),Yt.setAnimationLoop(ms),ii("say").textContent="\u05D0\u05EA\u05D4 \u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05E2\u05E0\u05E7\u05D9\u05EA \u05D1\u05E2\u05D9\u05E8 \u05E6\u05E4\u05D5\u05E4\u05D4. \u05D4\u05D5\u05E8\u05E1\u05D9\u05DD \u05D1\u05EA\u05D9\u05DD, \u05DE\u05D5\u05E2\u05DB\u05D9\u05DD \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD, \u05DE\u05E4\u05D9\u05DC\u05D9\u05DD \u05DE\u05D8\u05D5\u05E1\u05D9\u05DD, \u05D5\u05E0\u05DC\u05D7\u05DE\u05D9\u05DD \u05D1\u05D3\u05D9\u05E0\u05D5\u05D6\u05D0\u05D5\u05E8 \u05E2\u05E0\u05E7. \u05DB\u05DC \u05DE\u05E9\u05D9\u05DE\u05D4 \u05E0\u05D5\u05EA\u05E0\u05EA \u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9.",ii("how").textContent="\u05D1\u05DE\u05D7\u05E9\u05D1: W A S D \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD, \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DE\u05E1\u05EA\u05DB\u05DC, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05E9\u05DE\u05D0\u05DC\u05D9\u05EA \u05D5\u05D9\u05DE\u05E0\u05D9\u05EA \u05D4\u05DF \u05D4\u05D0\u05D2\u05E8\u05D5\u05E4\u05D9\u05DD, E \u05EA\u05D5\u05E4\u05E1 \u05DE\u05DB\u05D5\u05E0\u05D9\u05EA, \u05DE\u05D8\u05D5\u05E1 \u05D0\u05D5 \u05D7\u05EA\u05D9\u05DB\u05EA \u05E7\u05D9\u05E8 \u05D5\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D6\u05D5\u05E8\u05E7\u05EA, \u05E8\u05D5\u05D5\u05D7 \u05E7\u05D5\u05E4\u05E5 \u05D5\u05DE\u05D8\u05E4\u05E1, Q \u05D6\u05E2\u05DD.",ii("pc").disabled=!1,ii("pc").onclick=()=>{be.start(),Ue.on=!0,ii("page").hidden=!0,ii("page").style.display="none",Yt.domElement.requestPointerLock?.()?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(ii("vr").hidden=!1,ii("vr").disabled=!1,ii("vr").onclick=async()=>{be.start();let L;try{L=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(k){return ia(k)}ii("page").style.display="none",Ue.on=!1,L.addEventListener("end",()=>{ii("page").style.display=""});try{await Yt.xr.setSession(L),Yt.xr.setFoveation(1)}catch(k){ia(k),L.end().catch(()=>{});return}try{L.supportedFrameRates?.includes(72)&&L.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}}),window.kong={R:o,N:a,P:Te,rip:nt,did:ze,tick:ms,G:l,H:e,F:s,S:n,T:q,fx:t,r:Yt,cam:ds,rig:kt,scene:yn,pc:Ue,keys:gt,W:i,A:r,start:He,ev:st,sign:d,take:J,toss:ue,seize:U,fly:R,roar:tt,jump:At,shock:ee,burn:Fe,nextTask:ye,info:()=>({climber:u,peak:Ii})}})().catch(i=>{ii("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
