(()=>{var ru=0,Cc=1,au=2;var ca=1,ou=2,hr=3,wi=0,an=1,Ve=2,Rs=0,ur=1,Pc=2,Ic=3,Lc=4,Ho=5;var Cs=100,lu=101,cu=102,hu=103,uu=104,du=200,Vo=201,fu=202,pu=203,Dc=204,ha=205,mu=206,gu=207,xu=208,_u=209,vu=210,yu=211,Mu=212,Su=213,bu=214,no=0,io=1,so=2,er=3,ro=4,ao=5,oo=6,lo=7,Nc=0,Eu=1,Tu=2,ni=0,Uc=1,Fc=2,Oc=3,Bc=4,zc=5,kc=6,Hc=7;var Vc=300,Xi=301,hs=302,Ps=303,ua=304,is=1e3,Mi=1001,co=1002,ke=1003,Go=1004;var Gc=1005;var Je=1006,wu=1007;var Ai=1008;var Nn=1009,Wc=1010,Xc=1011,dr=1012,Wo=1013,kn=1014,Hn=1015,Vn=1016,Xo=1017,qo=1018,Is=1020,qc=35902,Yc=35899,Zc=1021,Jc=1022,Gn=1023,bi=1026,Ri=1027,Yo=1028,Zo=1029,us=1030,Jo=1031;var $o=1033,da=33776,fa=33777,pa=33778,ma=33779,Ko=35840,Qo=35841,jo=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37488,rl=37489,ga=37490,al=37491,ol=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,_l=37819,vl=37820,yl=37821,Ml=36492,Sl=36494,bl=36495,El=36283,Tl=36284,xa=36285,wl=36286;var Fr=2300,ho=2301,to=2302,_c=2303,vc=2400,yc=2401,Mc=2402;var Au=3200;var Al=0,Ru=1,qi="",tn="srgb",Or="srgb-linear",Br="linear",Ne="srgb";var eo=7680;var Cu=519,Pu=512,Iu=513,Lu=514,_a=515,Du=516,Nu=517,$c=518,Kc=519,Uu=35044,Ci=35048;var Qc="300 es",Qn=2e3,nr=2001;function ef(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var nf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nf.Float16Array=Float16Array);function sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fu(){let i=zr("canvas");return i.style.display="block",i}var Th={},ir=null;function jc(...i){let t="THREE."+i.shift();ir?ir("log",t,...i):console.log(t,...i)}function Ou(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=Ou(i);let t="THREE."+i.shift();if(ir)ir("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=Ou(i);let t="THREE."+i.shift();if(ir)ir("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Si(...i){let t=i.join(" ");t in Th||(Th[t]=!0,te(...i))}function Bu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zu={[no]:no,[so]:oo,[ro]:ro,[er]:ao,[io]:io,[oo]:so,[lo]:lo,[ao]:er},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,uo=180/Math.PI;function fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function rf(i,t){return(i%t+t)%t}function ql(i,t,e){return(1-e)*i+e*t}function Rl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function of(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var St=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],h=n[s+1],o=n[s+2],x=n[s+3],f=r[a+0],g=r[a+1],M=r[a+2],T=r[a+3];if(x!==T||c!==f||h!==g||o!==M){let m=c*f+h*g+o*M+x*T;m<0&&(f=-f,g=-g,M=-M,T=-T,m=-m);let d=1-l;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);d=Math.sin(d*y)/_,l=Math.sin(l*y)/_,c=c*d+f*l,h=h*d+g*l,o=o*d+M*l,x=x*d+T*l}else{c=c*d+f*l,h=h*d+g*l,o=o*d+M*l,x=x*d+T*l;let y=1/Math.sqrt(c*c+h*h+o*o+x*x);c*=y,h*=y,o*=y,x*=y}}t[e]=c,t[e+1]=h,t[e+2]=o,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],h=n[s+2],o=n[s+3],x=r[a],f=r[a+1],g=r[a+2],M=r[a+3];return t[e]=l*M+o*x+c*g-h*f,t[e+1]=c*M+o*f+h*x-l*g,t[e+2]=h*M+o*g+l*f-c*x,t[e+3]=o*M-l*x-c*f-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,h=l(n/2),o=l(s/2),x=l(r/2),f=c(n/2),g=c(s/2),M=c(r/2);switch(a){case"XYZ":this._x=f*o*x+h*g*M,this._y=h*g*x-f*o*M,this._z=h*o*M+f*g*x,this._w=h*o*x-f*g*M;break;case"YXZ":this._x=f*o*x+h*g*M,this._y=h*g*x-f*o*M,this._z=h*o*M-f*g*x,this._w=h*o*x+f*g*M;break;case"ZXY":this._x=f*o*x-h*g*M,this._y=h*g*x+f*o*M,this._z=h*o*M+f*g*x,this._w=h*o*x-f*g*M;break;case"ZYX":this._x=f*o*x-h*g*M,this._y=h*g*x+f*o*M,this._z=h*o*M-f*g*x,this._w=h*o*x+f*g*M;break;case"YZX":this._x=f*o*x+h*g*M,this._y=h*g*x+f*o*M,this._z=h*o*M-f*g*x,this._w=h*o*x-f*g*M;break;case"XZY":this._x=f*o*x-h*g*M,this._y=h*g*x-f*o*M,this._z=h*o*M+f*g*x,this._w=h*o*x+f*g*M;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],h=e[2],o=e[6],x=e[10],f=n+l+x;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(o-c)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(n>l&&n>x){let g=2*Math.sqrt(1+n-l-x);this._w=(o-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(l>x){let g=2*Math.sqrt(1+l-n-x);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+o)/g}else{let g=2*Math.sqrt(1+x-n-l);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(c+o)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,h=e._z,o=e._w;return this._x=n*o+a*l+s*h-r*c,this._y=s*o+a*c+r*l-n*h,this._z=r*o+a*h+n*c-s*l,this._w=a*o-n*l-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let h=Math.acos(l),o=Math.sin(h);c=Math.sin(c*h)/o,e=Math.sin(e*h)/o,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,h=2*(a*s-l*n),o=2*(l*e-r*s),x=2*(r*n-a*e);return this.x=e+c*h+a*x-l*o,this.y=n+c*o+l*h-r*x,this.z=s+c*x+r*o-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new J,wh=new Ae,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,h)}set(t,e,n,s,r,a,l,c,h){let o=this.elements;return o[0]=t,o[1]=s,o[2]=l,o[3]=e,o[4]=r,o[5]=c,o[6]=n,o[7]=a,o[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],o=n[4],x=n[7],f=n[2],g=n[5],M=n[8],T=s[0],m=s[3],d=s[6],y=s[1],_=s[4],S=s[7],b=s[2],v=s[5],p=s[8];return r[0]=a*T+l*y+c*b,r[3]=a*m+l*_+c*v,r[6]=a*d+l*S+c*p,r[1]=h*T+o*y+x*b,r[4]=h*m+o*_+x*v,r[7]=h*d+o*S+x*p,r[2]=f*T+g*y+M*b,r[5]=f*m+g*_+M*v,r[8]=f*d+g*S+M*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],o=t[8];return e*a*o-e*l*h-n*r*o+n*l*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],o=t[8],x=o*a-l*h,f=l*c-o*r,g=h*r-a*c,M=e*x+n*f+s*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=x*T,t[1]=(s*h-o*n)*T,t[2]=(l*n-s*a)*T,t[3]=f*T,t[4]=(o*e-s*c)*T,t[5]=(s*r-l*e)*T,t[6]=g*T,t[7]=(n*c-h*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*l)+a+t,-s*h,s*c,-s*(-h*a+c*l)+l+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new ae,Ah=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:Ah,fromXYZ:Rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Ah,fromXYZ:Rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var Se=lf();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=zr("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cf=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Jl(s[a].image)):r.push(Jl(s[a]))}else r=Jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var hf=0,$l=new J,mn=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Je,a=Ai,l=Gn,c=Nn,h=i.DEFAULT_ANISOTROPY,o=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=fr(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Vc;mn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],o=c[4],x=c[8],f=c[1],g=c[5],M=c[9],T=c[2],m=c[6],d=c[10];if(Math.abs(o-f)<.01&&Math.abs(x-T)<.01&&Math.abs(M-m)<.01){if(Math.abs(o+f)<.1&&Math.abs(x+T)<.1&&Math.abs(M+m)<.1&&Math.abs(h+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,S=(g+1)/2,b=(d+1)/2,v=(o+f)/4,p=(x+T)/4,u=(M+m)/4;return _>S&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=v/n,r=p/n):S>b?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=v/s,r=u/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=p/r,s=u/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-M)*(m-M)+(x-T)*(x-T)+(f-o)*(f-o));return Math.abs(y)<.001&&(y=1),this.x=(m-M)/y,this.y=(x-T)/y,this.z=(f-o)/y,this.w=Math.acos((h+g+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ss=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,c,h,o,x,f,g,M,T,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,h,o,x,f,g,M,T,m)}set(t,e,n,s,r,a,l,c,h,o,x,f,g,M,T,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=l,d[13]=c,d[2]=h,d[6]=o,d[10]=x,d[14]=f,d[3]=g,d[7]=M,d[11]=T,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),h=Math.sin(s),o=Math.cos(r),x=Math.sin(r);if(t.order==="XYZ"){let f=a*o,g=a*x,M=l*o,T=l*x;e[0]=c*o,e[4]=-c*x,e[8]=h,e[1]=g+M*h,e[5]=f-T*h,e[9]=-l*c,e[2]=T-f*h,e[6]=M+g*h,e[10]=a*c}else if(t.order==="YXZ"){let f=c*o,g=c*x,M=h*o,T=h*x;e[0]=f+T*l,e[4]=M*l-g,e[8]=a*h,e[1]=a*x,e[5]=a*o,e[9]=-l,e[2]=g*l-M,e[6]=T+f*l,e[10]=a*c}else if(t.order==="ZXY"){let f=c*o,g=c*x,M=h*o,T=h*x;e[0]=f-T*l,e[4]=-a*x,e[8]=M+g*l,e[1]=g+M*l,e[5]=a*o,e[9]=T-f*l,e[2]=-a*h,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let f=a*o,g=a*x,M=l*o,T=l*x;e[0]=c*o,e[4]=M*h-g,e[8]=f*h+T,e[1]=c*x,e[5]=T*h+f,e[9]=g*h-M,e[2]=-h,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,g=a*h,M=l*c,T=l*h;e[0]=c*o,e[4]=T-f*x,e[8]=M*x+g,e[1]=x,e[5]=a*o,e[9]=-l*o,e[2]=-h*o,e[6]=g*x+M,e[10]=f-T*x}else if(t.order==="XZY"){let f=a*c,g=a*h,M=l*c,T=l*h;e[0]=c*o,e[4]=-x,e[8]=h*o,e[1]=f*x+T,e[5]=a*o,e[9]=g*x-M,e[2]=M*x-g,e[6]=l*o,e[10]=T*x+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uf,t,df)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ji.crossVectors(n,Fn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ji.crossVectors(n,Fn)),ji.normalize(),wa.crossVectors(Fn,ji),s[0]=ji.x,s[4]=wa.x,s[8]=Fn.x,s[1]=ji.y,s[5]=wa.y,s[9]=Fn.y,s[2]=ji.z,s[6]=wa.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],o=n[1],x=n[5],f=n[9],g=n[13],M=n[2],T=n[6],m=n[10],d=n[14],y=n[3],_=n[7],S=n[11],b=n[15],v=s[0],p=s[4],u=s[8],L=s[12],A=s[1],O=s[5],U=s[9],I=s[13],k=s[2],N=s[6],w=s[10],C=s[14],F=s[3],B=s[7],G=s[11],V=s[15];return r[0]=a*v+l*A+c*k+h*F,r[4]=a*p+l*O+c*N+h*B,r[8]=a*u+l*U+c*w+h*G,r[12]=a*L+l*I+c*C+h*V,r[1]=o*v+x*A+f*k+g*F,r[5]=o*p+x*O+f*N+g*B,r[9]=o*u+x*U+f*w+g*G,r[13]=o*L+x*I+f*C+g*V,r[2]=M*v+T*A+m*k+d*F,r[6]=M*p+T*O+m*N+d*B,r[10]=M*u+T*U+m*w+d*G,r[14]=M*L+T*I+m*C+d*V,r[3]=y*v+_*A+S*k+b*F,r[7]=y*p+_*O+S*N+b*B,r[11]=y*u+_*U+S*w+b*G,r[15]=y*L+_*I+S*C+b*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],h=t[13],o=t[2],x=t[6],f=t[10],g=t[14],M=t[3],T=t[7],m=t[11],d=t[15],y=c*g-h*f,_=l*g-h*x,S=l*f-c*x,b=a*g-h*o,v=a*f-c*o,p=a*x-l*o;return e*(T*y-m*_+d*S)-n*(M*y-m*b+d*v)+s*(M*_-T*b+d*p)-r*(M*S-T*v+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],o=t[10];return e*(a*o-l*h)-n*(r*o-l*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],o=t[8],x=t[9],f=t[10],g=t[11],M=t[12],T=t[13],m=t[14],d=t[15],y=e*l-n*a,_=e*c-s*a,S=e*h-r*a,b=n*c-s*l,v=n*h-r*l,p=s*h-r*c,u=o*T-x*M,L=o*m-f*M,A=o*d-g*M,O=x*m-f*T,U=x*d-g*T,I=f*d-g*m,k=y*I-_*U+S*O+b*A-v*L+p*u;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/k;return t[0]=(l*I-c*U+h*O)*N,t[1]=(s*U-n*I-r*O)*N,t[2]=(T*p-m*v+d*b)*N,t[3]=(f*v-x*p-g*b)*N,t[4]=(c*A-a*I-h*L)*N,t[5]=(e*I-s*A+r*L)*N,t[6]=(m*S-M*p-d*_)*N,t[7]=(o*p-f*S+g*_)*N,t[8]=(a*U-l*A+h*u)*N,t[9]=(n*A-e*U-r*u)*N,t[10]=(M*v-T*S+d*y)*N,t[11]=(x*S-o*v-g*y)*N,t[12]=(l*L-a*O-c*u)*N,t[13]=(e*O-n*L+s*u)*N,t[14]=(T*_-M*b-m*y)*N,t[15]=(o*b-x*_+f*y)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,h=r*a,o=r*l;return this.set(h*a+n,h*l-s*c,h*c+s*l,0,h*l+s*c,o*l+n,o*c-s*a,0,h*c-s*l,o*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,h=r+r,o=a+a,x=l+l,f=r*h,g=r*o,M=r*x,T=a*o,m=a*x,d=l*x,y=c*h,_=c*o,S=c*x,b=n.x,v=n.y,p=n.z;return s[0]=(1-(T+d))*b,s[1]=(g+S)*b,s[2]=(M-_)*b,s[3]=0,s[4]=(g-S)*v,s[5]=(1-(f+d))*v,s[6]=(m+y)*v,s[7]=0,s[8]=(M+_)*p,s[9]=(m-y)*p,s[10]=(1-(f+T))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length(),l=Hs.set(s[4],s[5],s[6]).length(),c=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let h=1/a,o=1/l,x=1/c;return li.elements[0]*=h,li.elements[1]*=h,li.elements[2]*=h,li.elements[4]*=o,li.elements[5]*=o,li.elements[6]*=o,li.elements[8]*=x,li.elements[9]*=x,li.elements[10]*=x,e.setFromRotationMatrix(li),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=Qn,c=!1){let h=this.elements,o=2*r/(e-t),x=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),M,T;if(c)M=r/(a-r),T=a*r/(a-r);else if(l===Qn)M=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(l===nr)M=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=o,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=x,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Qn,c=!1){let h=this.elements,o=2/(e-t),x=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s),M,T;if(c)M=1/(a-r),T=a/(a-r);else if(l===Qn)M=-2/(a-r),T=-(a+r)/(a-r);else if(l===nr)M=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=o,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=x,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=M,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hs=new J,li=new ue,uf=new J(0,0,0),df=new J(1,1,1),ji=new J,wa=new J,Fn=new J,Ch=new ue,Ph=new Ae,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],h=s[5],o=s[9],x=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-o,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-x,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-o,h),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-o,g),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ff=0,Ih=new J,Vs=new Ae,Bi=new ue,Aa=new J,Ar=new J,pf=new J,mf=new Ae,Lh=new J(1,0,0),Dh=new J(0,1,0),Nh=new J(0,0,1),Uh={type:"added"},gf={type:"removed"},Gs={type:"childadded",child:null},Kl={type:"childremoved",child:null},Ql=!0,jl=!0,qe=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new Mn,n=new Ae,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new ae}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ql,this.matrixWorldAutoUpdate=jl,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Nh,t)}translateOnAxis(t,e){return Ih.copy(t).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Aa.copy(t):Aa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Ar,Aa,this.up):Bi.lookAt(Aa,Ar,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Bi),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gf),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,pf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,mf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,o=c.length;h<o;h++){let x=c[h];r(t.shapes,x)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),h=a(t.textures),o=a(t.images),x=a(t.shapes),f=a(t.skeletons),g=a(t.animations),M=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),o.length>0&&(n.images=o),x.length>0&&(n.shapes=x),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),M.length>0&&(n.nodes=M)}return n.object=s,n;function a(l){let c=[];for(let h in l){let o=l[h];delete o.metadata,c.push(o)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jl=t}};qe.DEFAULT_UP=new J(0,1,0);var sn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},xf={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let T of t.hand.values()){let m=e.getJointPose(T,n),d=this._getHandJoint(h,T);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let o=h.joints["index-finger-tip"],x=h.joints["thumb-tip"],f=o.position.distanceTo(x.position),g=.02,M=.005;h.inputState.pinching&&f>g+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=g-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(xf)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},gs={h:0,s:0,l:0};function tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=rf(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=tc(a,r,t+1/3),this.g=tc(a,r,t),this.b=tc(a,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return Se.workingToColorSpace(yn.copy(this),t),Math.round(ye(yn.r*255,0,255))*65536+Math.round(ye(yn.g*255,0,255))*256+Math.round(ye(yn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,h,o=(l+a)/2;if(l===a)c=0,h=0;else{let x=a-l;switch(h=o<=.5?x/(a+l):x/(2-a-l),a){case n:c=(s-r)/x+(s<r?6:0);break;case s:c=(r-n)/x+2;break;case r:c=(n-s)/x+4;break}c/=6}return t.h=c,t.s=h,t.l=o,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=tn){Se.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(gs),ci.s===0&&(ci.h=gs.h),gs.s===0&&(gs.h=ci.h);let n=ql(ci.h,gs.h,e),s=ql(ci.s,gs.s,e),r=ql(ci.l,gs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new ee;ee.NAMES=ku;var bs=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new J,zi=new J,ec=new J,ki=new J,Ws=new J,Xs=new J,Fh=new J,nc=new J,ic=new J,sc=new J,rc=new He,ac=new He,oc=new He,Hr=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),zi.subVectors(n,e),ec.subVectors(t,e);let a=hi.dot(hi),l=hi.dot(zi),c=hi.dot(ec),h=zi.dot(zi),o=zi.dot(ec),x=a*h-l*l;if(x===0)return r.set(0,0,0),null;let f=1/x,g=(h*c-l*o)*f,M=(a*o-l*c)*f;return r.set(1-g-M,M,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(a,ki.y),c.addScaledVector(l,ki.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return rc.setScalar(0),ac.setScalar(0),oc.setScalar(0),rc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,n),oc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(rc,r.x),a.addScaledVector(ac,r.y),a.addScaledVector(oc,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),zi.subVectors(t,e),hi.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),hi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Ws.subVectors(s,n),Xs.subVectors(r,n),nc.subVectors(t,n);let c=Ws.dot(nc),h=Xs.dot(nc);if(c<=0&&h<=0)return e.copy(n);ic.subVectors(t,s);let o=Ws.dot(ic),x=Xs.dot(ic);if(o>=0&&x<=o)return e.copy(s);let f=c*x-o*h;if(f<=0&&c>=0&&o<=0&&c-o>0)return a=c/(c-o),e.copy(n).addScaledVector(Ws,a);sc.subVectors(t,r);let g=Ws.dot(sc),M=Xs.dot(sc);if(M>=0&&g<=M)return e.copy(r);let T=g*h-c*M;if(T<=0&&h>=0&&M<=0)return l=h/(h-M),e.copy(n).addScaledVector(Xs,l);let m=o*M-g*x;if(m<=0&&x-o>=0&&g-M>=0)return Fh.subVectors(r,s),l=(x-o)/(x-o+(g-M)),e.copy(s).addScaledVector(Fh,l);let d=1/(m+T+f);return a=T*d,l=f*d,e.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),Ca.subVectors(this.max,Rr),qs.subVectors(t.a,Rr),Ys.subVectors(t.b,Rr),Zs.subVectors(t.c,Rr),!lc(_f,qs,Ys,Zs,Ca)))return!1;ts.subVectors(Ys,qs),es.subVectors(Zs,Ys),xs.subVectors(qs,Zs);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-xs.z,xs.y,ts.z,0,-ts.x,es.z,0,-es.x,xs.z,0,-xs.x,-ts.y,ts.x,0,-es.y,es.x,0,-xs.y,xs.x,0];return lc(e,qs,Ys,Zs,Ca)?(Pa.crossVectors(ts,es),e=[Pa.x,Pa.y,Pa.z],lc(e,qs,Ys,Zs,Ca)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new J,new J,new J,new J,new J,new J,new J,new J],ui=new J,Ra=new Ti,qs=new J,Ys=new J,Zs=new J,ts=new J,es=new J,xs=new J,Rr=new J,Ca=new J,Pa=new J,_s=new J,_f=[1,0,0,0,1,0,0,0,1];function lc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let l=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),c=t.dot(_s),h=e.dot(_s),o=n.dot(_s);if(Math.max(-Math.max(c,h,o),Math.min(c,h,o))>l)return!1}return!0}var nn=new J,Ia=new St,vf=0,De=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uu,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.array)}};var Vr=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gr=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},yf=new Ti,Cr=new J,cc=new J,ss=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(cc)),this.expandByPoint(Cr.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mf=0,Kn=new ue,hc=new qe,Js=new J,On=new Ti,Pr=new Ti,vi=new J,La=new J,Da=new J,Oe=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ef(t)?Gr:Vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(La.addVectors(this.boundingBox.min,On.min),Da.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(La),this.boundingBox.expandByPoint(Da)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Pr.setFromBufferAttribute(l),this.morphTargetsRelative?(La.addVectors(On.min,Pr.min),Da.addVectors(On.max,Pr.max),On.expandByPoint(La),On.expandByPoint(Da)):(On.expandByPoint(Pr.min),On.expandByPoint(Pr.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let h=0,o=l.count;h<o;h++)vi.fromBufferAttribute(l,h),c&&(Js.fromBufferAttribute(t,h),vi.add(Js)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new J,c[L]=new J;let o=new J,x=new J,f=new J,g=new St,M=new St,T=new St,m=new J,d=new J;function y(L,A,O){h[L]=h[A]=h[O]=1,o.fromBufferAttribute(n,L),x.fromBufferAttribute(n,A),f.fromBufferAttribute(n,O),g.fromBufferAttribute(r,L),M.fromBufferAttribute(r,A),T.fromBufferAttribute(r,O),x.sub(o),f.sub(o),M.sub(g),T.sub(g);let U=1/(M.x*T.y-T.x*M.y);isFinite(U)&&(m.copy(x).multiplyScalar(T.y).addScaledVector(f,-M.y).multiplyScalar(U),d.copy(f).multiplyScalar(M.x).addScaledVector(x,-T.x).multiplyScalar(U),l[L].add(m),l[A].add(m),l[O].add(m),c[L].add(d),c[A].add(d),c[O].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,A=_.length;L<A;++L){let O=_[L],U=O.start,I=O.count;for(let k=U,N=Math.min(t.count,U+I);k<N;k+=3)y(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new J,b=new J,v=new J,p=new J;function u(L){v.fromBufferAttribute(s,L),p.copy(v);let A=l[L];S.copy(A),S.sub(v.multiplyScalar(v.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),b.crossVectors(p,A);let U=b.dot(c[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,U)}for(let L=0,A=n.count;L<A;++L)h[L]&&u(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new J,r=new J,a=new J,l=new J,c=new J,h=new J,o=new J,x=new J;if(t)for(let f=0,g=t.count;f<g;f+=3){let M=t.getX(f+0),T=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,m),o.subVectors(a,r),x.subVectors(s,r),o.cross(x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,m),l.add(o),c.add(o),h.add(o),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),o.subVectors(a,r),x.subVectors(s,r),o.cross(x),n.setXYZ(f+0,o.x,o.y,o.z),n.setXYZ(f+1,o.x,o.y,o.z),n.setXYZ(f+2,o.x,o.y,o.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(l,c){let h=l.array,o=l.itemSize,x=l.normalized,f=new h.constructor(c.length*o),g=0,M=0;for(let T=0,m=c.length;T<m;T++){l.isInterleavedBufferAttribute?g=c[T]*l.data.stride+l.offset:g=c[T]*o;for(let d=0;d<o;d++)f[M++]=h[g++]}return new De(f,o,x)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],h=t(c,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let c=[],h=r[l];for(let o=0,x=h.length;o<x;o++){let f=h[o],g=t(f,n);c.push(g)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],o=[];for(let x=0,f=h.length;x<f;x++){let g=h[x];o.push(g.toJSON(t.data))}o.length>0&&(s[c]=o,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let o=s[h];this.setAttribute(h,o.clone(e))}let r=t.morphAttributes;for(let h in r){let o=[],x=r[h];for(let f=0,g=x.length;f<g;f++)o.push(x[f].clone(e));this.morphAttributes[h]=o}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,o=a.length;h<o;h++){let x=a[h];this.addGroup(x.start,x.count,x.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var uc=new J,Sf=new J,bf=new ae,di=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=uc.subVectors(n,e).cross(Sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bf.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ef=0,rs=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=ur,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=ha,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new J,dc=new J,Na=new J,Ua=new J,go=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dc.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Ua.copy(this.origin).sub(dc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Na),l=Ua.dot(this.direction),c=-Ua.dot(Na),h=Ua.lengthSq(),o=Math.abs(1-a*a),x,f,g,M;if(o>0)if(x=a*c-l,f=a*l-c,M=r*o,x>=0)if(f>=-M)if(f<=M){let T=1/o;x*=T,f*=T,g=x*(x+a*f+2*l)+f*(a*x+f+2*c)+h}else f=r,x=Math.max(0,-(a*f+l)),g=-x*x+f*(f+2*c)+h;else f=-r,x=Math.max(0,-(a*f+l)),g=-x*x+f*(f+2*c)+h;else f<=-M?(x=Math.max(0,-(-a*r+l)),f=x>0?-r:Math.min(Math.max(-r,-c),r),g=-x*x+f*(f+2*c)+h):f<=M?(x=0,f=Math.min(Math.max(-r,-c),r),g=f*(f+2*c)+h):(x=Math.max(0,-(a*r+l)),f=x>0?r:Math.min(Math.max(-r,-c),r),g=-x*x+f*(f+2*c)+h);else f=a>0?-r:r,x=Math.max(0,-(a*f+l)),g=-x*x+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(dc).addScaledVector(Na,f),g}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,h=1/this.direction.x,o=1/this.direction.y,x=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),o>=0?(r=(t.min.y-f.y)*o,a=(t.max.y-f.y)*o):(r=(t.max.y-f.y)*o,a=(t.min.y-f.y)*o),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),x>=0?(l=(t.min.z-f.z)*x,c=(t.max.z-f.z)*x):(l=(t.max.z-f.z)*x,c=(t.min.z-f.z)*x),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,h=l.y,o=l.z,x=t.x-a.x,f=t.y-a.y,g=t.z-a.z,M=e.x-a.x,T=e.y-a.y,m=e.z-a.z,d=n.x-a.x,y=n.y-a.y,_=n.z-a.z,S=Math.abs(c),b=Math.abs(h),v=Math.abs(o),p,u,L,A,O,U,I,k,N,w,C,F;if(S>=b&&S>=v?(L=c,U=x,N=M,F=d,c>=0?(p=h,u=o,A=f,O=g,I=T,k=m,w=y,C=_):(p=o,u=h,A=g,O=f,I=m,k=T,w=_,C=y)):b>=v?(L=h,U=f,N=T,F=y,h>=0?(p=o,u=c,A=g,O=x,I=m,k=M,w=_,C=d):(p=c,u=o,A=x,O=g,I=M,k=m,w=d,C=_)):(L=o,U=g,N=m,F=_,o>=0?(p=c,u=h,A=x,O=f,I=M,k=T,w=d,C=y):(p=h,u=c,A=f,O=x,I=T,k=M,w=y,C=d)),L===0)return null;let B=p/L,G=u/L,V=1/L,ct=A-B*U,mt=O-G*U,X=I-B*N,ut=k-G*N,wt=w-B*F,Bt=C-G*F,gt=wt*ut-Bt*X,Lt=ct*Bt-mt*wt,Pe=X*mt-ut*ct;if(s){if(gt<0||Lt<0||Pe<0)return null}else if((gt<0||Lt<0||Pe<0)&&(gt>0||Lt>0||Pe>0))return null;let Ht=gt+Lt+Pe;if(Ht===0)return null;let se=V*(gt*U+Lt*N+Pe*F);return(Ht>0?se<0:se>0)?null:this.at(se/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Oh=new ue,vs=new go,Fa=new ss,Bh=new J,Oa=new J,Ba=new J,za=new J,zh=new J,kh=new J,Hh=new J,ka=new St,Ha=new St,Va=new St,fc=new He,Ga=new He,Vh=new J,Wa=new J,Te=class extends qe{constructor(t=new Oe,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Ga.setScalar(0);for(let h=0,o=a.length;h<o;h++){let x=c[h];x!==0&&(fc.fromBufferAttribute(a[h],e),l?Ga.addScaledVector(fc,x):Ga.addScaledVector(fc.sub(n),x))}n.add(Ga)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(Fa.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Fa,Bh)===null||vs.origin.distanceToSquared(Bh)>(t.far-t.near)**2))&&(Oh.copy(r).invert(),vs.copy(t.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,o=r.attributes.uv1,x=r.attributes.normal,f=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let M=0,T=f.length;M<T;M++){let m=f[M],d=a[m.materialIndex],y=Math.max(m.start,g.start),_=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let S=y,b=_;S<b;S+=3){let v=l.getX(S),p=l.getX(S+1),u=l.getX(S+2);s=Xa(this,d,t,n,h,o,x,v,p,u),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let M=Math.max(0,g.start),T=Math.min(l.count,g.start+g.count);for(let m=M,d=T;m<d;m+=3){let y=l.getX(m),_=l.getX(m+1),S=l.getX(m+2);s=Xa(this,a,t,n,h,o,x,y,_,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let M=0,T=f.length;M<T;M++){let m=f[M],d=a[m.materialIndex],y=Math.max(m.start,g.start),_=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let S=y,b=_;S<b;S+=3){let v=S,p=S+1,u=S+2;s=Xa(this,d,t,n,h,o,x,v,p,u),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let M=Math.max(0,g.start),T=Math.min(c.count,g.start+g.count);for(let m=M,d=T;m<d;m+=3){let y=m,_=m+1,S=m+2;s=Xa(this,a,t,n,h,o,x,y,_,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Tf(i,t,e,n,s,r,a,l){let c;if(t.side===an?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===wi,l),c===null)return null;Wa.copy(l),Wa.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Wa);return h<e.near||h>e.far?null:{distance:h,point:Wa.clone(),object:i}}function Xa(i,t,e,n,s,r,a,l,c,h){i.getVertexAttribute("position",l,Oa),i.getVertexAttribute("position",c,Ba),i.getVertexAttribute("position",h,za);let o=Tf(i,t,e,n,Oa,Ba,za,Vh);if(o){let x=new J;Hr.getBarycoord(Vh,Oa,Ba,za,x),s&&(i.getVertexAttribute("uv",l,ka),i.getVertexAttribute("uv",c,Ha),i.getVertexAttribute("uv",h,Va),o.uv=new St().addScaledVector(ka,x.x).addScaledVector(Ha,x.y).addScaledVector(Va,x.z)),r&&(i.getVertexAttribute("uv1",l,ka),i.getVertexAttribute("uv1",c,Ha),i.getVertexAttribute("uv1",h,Va),o.uv1=new St().addScaledVector(ka,x.x).addScaledVector(Ha,x.y).addScaledVector(Va,x.z)),a&&(i.getVertexAttribute("normal",l,zh),i.getVertexAttribute("normal",c,kh),i.getVertexAttribute("normal",h,Hh),o.normal=new J().addScaledVector(zh,x.x).addScaledVector(kh,x.y).addScaledVector(Hh,x.z),o.normal.dot(n.direction)>0&&o.normal.multiplyScalar(-1));let f={a:l,b:c,c:h,normal:new J,materialIndex:0};Hr.getNormal(Oa,Ba,za,f.normal),o.face=f,o.barycoord=x}return o}var Es=class extends mn{constructor(t=null,e=1,n=1,s,r,a,l,c,h=ke,o=ke,x,f){super(null,a,l,c,h,o,s,r,x,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new ue,Gh=new ue,qa=[],Wh=new Ti,wf=new ue,Ir=new Te,Lr=new ss,fi=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Wh.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Wh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Lr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Gh.multiplyMatrices(n,$s),Ir.matrixWorld=Gh,Ir.raycast(t,qa);for(let a=0,l=qa.length;a<l;a++){let c=qa[a];c.instanceId=r,c.object=this,e.push(c)}qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(s*this.count),s,this.count,Yo,Hn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new ss,Af=new St(.5,.5),Ya=new J,as=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],h=r[3],o=r[4],x=r[5],f=r[6],g=r[7],M=r[8],T=r[9],m=r[10],d=r[11],y=r[12],_=r[13],S=r[14],b=r[15];if(s[0].setComponents(h-a,g-o,d-M,b-y).normalize(),s[1].setComponents(h+a,g+o,d+M,b+y).normalize(),s[2].setComponents(h+l,g+x,d+T,b+_).normalize(),s[3].setComponents(h-l,g-x,d-T,b-_).normalize(),n)s[4].setComponents(c,f,m,S).normalize(),s[5].setComponents(h-c,g-f,d-m,b-S).normalize();else if(s[4].setComponents(h-c,g-f,d-m,b-S).normalize(),e===Qn)s[5].setComponents(h+c,g+f,d+m,b+S).normalize();else if(e===nr)s[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=Af.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ya.x=s.normal.x>0?t.max.x:t.min.x,Ya.y=s.normal.y>0?t.max.y:t.min.y,Ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new ue,xo=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new as),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wr=class extends mn{constructor(t=[],e=Xi,n,s,r,a,l,c,h,o){super(t,e,n,s,r,a,l,c,h,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wi=class extends mn{constructor(t,e,n,s,r,a,l,c,h){super(t,e,n,s,r,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends mn{constructor(t,e,n=kn,s,r,a,l=ke,c=ke,h,o=bi,x=1){if(o!==bi&&o!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:x};super(f,s,r,a,l,c,o,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xr=class extends pi{constructor(t,e=kn,n=Xi,s,r,a=ke,l=ke,c,h=bi){let o={width:t,height:t,depth:1},x=[o,o,o,o,o,o];super(t,t,e,n,s,r,a,l,c,h),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qr=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mi=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],o=[],x=[],f=0,g=0;M("z","y","x",-1,-1,n,e,t,a,r,0),M("z","y","x",1,-1,n,e,-t,a,r,1),M("x","z","y",1,1,t,n,e,s,a,2),M("x","z","y",1,-1,t,n,-e,s,a,3),M("x","y","z",1,-1,t,e,n,s,r,4),M("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(x,2));function M(T,m,d,y,_,S,b,v,p,u,L){let A=S/p,O=b/u,U=S/2,I=b/2,k=v/2,N=p+1,w=u+1,C=0,F=0,B=new J;for(let G=0;G<w;G++){let V=G*O-I;for(let ct=0;ct<N;ct++){let mt=ct*A-U;B[T]=mt*y,B[m]=V*_,B[d]=k,h.push(B.x,B.y,B.z),B[T]=0,B[m]=0,B[d]=v>0?1:-1,o.push(B.x,B.y,B.z),x.push(ct/p),x.push(1-G/u),C+=1}}for(let G=0;G<u;G++)for(let V=0;V<p;V++){let ct=f+V+N*G,mt=f+V+N*(G+1),X=f+(V+1)+N*(G+1),ut=f+(V+1)+N*G;c.push(ct,mt,ut),c.push(mt,X,ut),F+=6}l.addGroup(g,F,L),g+=F,f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ts=class i extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],c=[],h=new J,o=new St;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let x=0,f=3;x<=e;x++,f+=3){let g=n+x/e*s;h.x=t*Math.cos(g),h.y=t*Math.sin(g),a.push(h.x,h.y,h.z),l.push(0,0,1),o.x=(a[f]/t+1)/2,o.y=(a[f+1]/t+1)/2,c.push(o.x,o.y)}for(let x=1;x<=e;x++)r.push(x,x+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gn=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let o=[],x=[],f=[],g=[],M=0,T=[],m=n/2,d=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(o),this.setAttribute("position",new _e(x,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(g,2));function y(){let S=new J,b=new J,v=0,p=(e-t)/n;for(let u=0;u<=r;u++){let L=[],A=u/r,O=A*(e-t)+t;for(let U=0;U<=s;U++){let I=U/s,k=I*c+l,N=Math.sin(k),w=Math.cos(k);b.x=O*N,b.y=-A*n+m,b.z=O*w,x.push(b.x,b.y,b.z),S.set(N,p,w).normalize(),f.push(S.x,S.y,S.z),g.push(I,1-A),L.push(M++)}T.push(L)}for(let u=0;u<s;u++)for(let L=0;L<r;L++){let A=T[L][u],O=T[L+1][u],U=T[L+1][u+1],I=T[L][u+1];(t>0||L!==0)&&(o.push(A,O,I),v+=3),(e>0||L!==r-1)&&(o.push(O,U,I),v+=3)}h.addGroup(d,v,0),d+=v}function _(S){let b=M,v=new St,p=new J,u=0,L=S===!0?t:e,A=S===!0?1:-1;for(let U=1;U<=s;U++)x.push(0,m*A,0),f.push(0,A,0),g.push(.5,.5),M++;let O=M;for(let U=0;U<=s;U++){let k=U/s*c+l,N=Math.cos(k),w=Math.sin(k);p.x=L*w,p.y=m*A,p.z=L*N,x.push(p.x,p.y,p.z),f.push(0,A,0),v.x=N*.5+.5,v.y=w*.5*A+.5,g.push(v.x,v.y),M++}for(let U=0;U<s;U++){let I=b+U,k=O+U;S===!0?o.push(k,k+1,I):o.push(k+1,k,I),u+=3}h.addGroup(d,u,S===!0?1:2),d+=u}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yr=class i extends gn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_o=class i extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),h(n),o(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let _=new J,S=new J,b=new J;for(let v=0;v<e.length;v+=3)g(e[v+0],_),g(e[v+1],S),g(e[v+2],b),c(_,S,b,y)}function c(y,_,S,b){let v=b+1,p=[];for(let u=0;u<=v;u++){p[u]=[];let L=y.clone().lerp(S,u/v),A=_.clone().lerp(S,u/v),O=v-u;for(let U=0;U<=O;U++)U===0&&u===v?p[u][U]=L:p[u][U]=L.clone().lerp(A,U/O)}for(let u=0;u<v;u++)for(let L=0;L<2*(v-u)-1;L++){let A=Math.floor(L/2);L%2===0?(f(p[u][A+1]),f(p[u+1][A]),f(p[u][A])):(f(p[u][A+1]),f(p[u+1][A+1]),f(p[u+1][A]))}}function h(y){let _=new J;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(y),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function o(){let y=new J;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let S=m(y)/2/Math.PI+.5,b=d(y)/Math.PI+.5;a.push(S,1-b)}M(),x()}function x(){for(let y=0;y<a.length;y+=6){let _=a[y+0],S=a[y+2],b=a[y+4],v=Math.max(_,S,b),p=Math.min(_,S,b);v>.9&&p<.1&&(_<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function g(y,_){let S=y*3;_.x=t[S+0],_.y=t[S+1],_.z=t[S+2]}function M(){let y=new J,_=new J,S=new J,b=new J,v=new St,p=new St,u=new St;for(let L=0,A=0;L<r.length;L+=9,A+=6){y.set(r[L+0],r[L+1],r[L+2]),_.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),v.set(a[A+0],a[A+1]),p.set(a[A+2],a[A+3]),u.set(a[A+4],a[A+5]),b.copy(y).add(_).add(S).divideScalar(3);let O=m(b);T(v,A+0,y,O),T(p,A+2,_,O),T(u,A+4,S,O)}}function T(y,_,S,b){b<0&&y.x===1&&(a[_]=y.x-1),S.x===0&&S.z===0&&(a[_]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,c=r-1,h;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),h=n[s]-a,h<0)l=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let o=n[s],f=n[s+1]-o,g=(a-o)/f;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=e||(a.isVector2?new St:new J);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],a=[],l=new J,c=new ue;for(let g=0;g<=t;g++){let M=g/t;s[g]=this.getTangentAt(M,new J)}r[0]=new J,a[0]=new J;let h=Number.MAX_VALUE,o=Math.abs(s[0].x),x=Math.abs(s[0].y),f=Math.abs(s[0].z);o<=h&&(h=o,n.set(1,0,0)),x<=h&&(h=x,n.set(0,1,0)),f<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let M=Math.acos(ye(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(l,M))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(ye(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(g=-g);for(let M=1;M<=t;M++)r[M].applyMatrix4(c.makeRotationAxis(s[M],g*M)),a[M].crossVectors(s[M],r[M])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ar=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let o=Math.cos(this.aRotation),x=Math.sin(this.aRotation),f=c-this.aX,g=h-this.aY;c=f*o-g*x+this.aX,h=f*x+g*o+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vo=class extends ar{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,t=0,e=0,n=0;function s(r,a,l,c){i=r,t=l,e=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,h){s(a,l,h*(l-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,h,o,x){let f=(a-r)/h-(l-r)/(h+o)+(l-a)/o,g=(l-a)/o-(c-a)/(o+x)+(c-l)/x;f*=o,g*=o,s(a,l,f,g)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var qh=new J,Yh=new J,pc=new eh,mc=new eh,gc=new eh,yo=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let h,o;this.closed||l>0?h=s[(l-1)%r]:(Yh.subVectors(s[0],s[1]).add(s[0]),h=Yh);let x=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?o=s[(l+2)%r]:(qh.subVectors(s[r-1],s[r-2]).add(s[r-1]),o=qh),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,M=Math.pow(h.distanceToSquared(x),g),T=Math.pow(x.distanceToSquared(f),g),m=Math.pow(f.distanceToSquared(o),g);T<1e-4&&(T=1),M<1e-4&&(M=T),m<1e-4&&(m=T),pc.initNonuniformCatmullRom(h.x,x.x,f.x,o.x,M,T,m),mc.initNonuniformCatmullRom(h.y,x.y,f.y,o.y,M,T,m),gc.initNonuniformCatmullRom(h.z,x.z,f.z,o.z,M,T,m)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(h.x,x.x,f.x,o.x,this.tension),mc.initCatmullRom(h.y,x.y,f.y,o.y,this.tension),gc.initCatmullRom(h.z,x.z,f.z,o.z,this.tension));return n.set(pc.calc(c),mc.calc(c),gc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*l+r*i+e}function Rf(i,t){let e=1-i;return e*e*t}function Cf(i,t){return 2*(1-i)*i*t}function Pf(i,t){return i*i*t}function Nr(i,t,e,n){return Rf(i,t)+Cf(i,e)+Pf(i,n)}function If(i,t){let e=1-i;return e*e*e*t}function Lf(i,t){let e=1-i;return 3*e*e*i*t}function Df(i,t){return 3*(1-i)*i*i*t}function Nf(i,t){return i*i*i*t}function Ur(i,t,e,n,s){return If(i,t)+Lf(i,e)+Df(i,n)+Nf(i,s)}var Zr=class extends Bn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ur(t,s.x,r.x,a.x,l.x),Ur(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mo=class extends Bn{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ur(t,s.x,r.x,a.x,l.x),Ur(t,s.y,r.y,a.y,l.y),Ur(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jr=class extends Bn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends Bn{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Bn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(t,s.x,r.x,a.x),Nr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends Bn{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(t,s.x,r.x,a.x),Nr(t,s.y,r.y,a.y),Nr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],h=s[a],o=s[a>s.length-2?s.length-1:a+1],x=s[a>s.length-3?s.length-1:a+2];return n.set(Zh(l,c.x,h.x,o.x,x.x),Zh(l,c.y,h.y,o.y,x.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:vo,CatmullRomCurve3:yo,CubicBezierCurve:Zr,CubicBezierCurve3:Mo,EllipseCurve:ar,LineCurve:Jr,LineCurve3:So,QuadraticBezierCurve:$r,QuadraticBezierCurve3:bo,SplineCurve:Kr}),Eo=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),h=c===0?0:1-a/c;return l.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let h=0;h<c.length;h++){let o=c[h];n&&n.equals(o)||(e.push(o),n=o)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Sc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qr=class extends Eo{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jr(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new $r(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new Zr(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,c){let h=this.currentPoint.x,o=this.currentPoint.y;return this.absellipse(t+h,e+o,n,s,r,a,l,c),this}absellipse(t,e,n,s,r,a,l,c){let h=new ar(t,e,n,s,r,a,l,c);if(this.curves.length>0){let x=h.getPoint(0);x.equals(this.currentPoint)||this.lineTo(x.x,x.y)}this.curves.push(h);let o=h.getPoint(1);return this.currentPoint.copy(o),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},or=class extends Qr{constructor(t){super(t),this.uuid=fr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qr().fromJSON(s))}return this}};function Uf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Hu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,h;if(n&&(r=kf(i,t,r,e)),i.length>80*e){l=i[0],c=i[1];let o=l,x=c;for(let f=e;f<s;f+=e){let g=i[f],M=i[f+1];g<l&&(l=g),M<c&&(c=M),g>o&&(o=g),M>x&&(x=M)}h=Math.max(o-l,x-c),h=h!==0?32767/h:0}return jr(r,a,e,l,c,h,0),a}function Hu(i,t,e,n,s){let r;if(s===Kf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Jh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Jh(a/n|0,i[a],i[a+1],r);return r&&lr(r,r.next)&&(ea(r),r=r.next),r}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(lr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Xf(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?Of(i,n,s,r):Ff(i)){t.push(c.i,i.i,h.i),ea(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=Bf(ws(i),t),jr(i,t,e,n,s,r,2)):a===2&&zf(i,t,e,n,s,r):jr(ws(i),t,e,n,s,r,1);break}}}function Ff(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,c=e.y,h=n.y,o=Math.min(s,r,a),x=Math.min(l,c,h),f=Math.max(s,r,a),g=Math.max(l,c,h),M=n.next;for(;M!==t;){if(M.x>=o&&M.x<=f&&M.y>=x&&M.y<=g&&Dr(s,l,r,c,a,h,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Of(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let l=s.x,c=r.x,h=a.x,o=s.y,x=r.y,f=a.y,g=Math.min(l,c,h),M=Math.min(o,x,f),T=Math.max(l,c,h),m=Math.max(o,x,f),d=bc(g,M,t,e,n),y=bc(T,m,t,e,n),_=i.prevZ,S=i.nextZ;for(;_&&_.z>=d&&S&&S.z<=y;){if(_.x>=g&&_.x<=T&&_.y>=M&&_.y<=m&&_!==s&&_!==a&&Dr(l,o,c,x,h,f,_.x,_.y)&&Xe(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=g&&S.x<=T&&S.y>=M&&S.y<=m&&S!==s&&S!==a&&Dr(l,o,c,x,h,f,S.x,S.y)&&Xe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=d;){if(_.x>=g&&_.x<=T&&_.y>=M&&_.y<=m&&_!==s&&_!==a&&Dr(l,o,c,x,h,f,_.x,_.y)&&Xe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=y;){if(S.x>=g&&S.x<=T&&S.y>=M&&S.y<=m&&S!==s&&S!==a&&Dr(l,o,c,x,h,f,S.x,S.y)&&Xe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Bf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!lr(n,s)&&Gu(n,e,e.next,s)&&ta(n,s)&&ta(s,n)&&(t.push(n.i,e.i,s.i),ea(e),ea(e.next),e=i=s),e=e.next}while(e!==i);return ws(e)}function zf(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Zf(a,l)){let c=Wu(a,l);a=ws(a,a.next),c=ws(c,c.next),jr(a,t,e,n,s,r,0),jr(c,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function kf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=Hu(i,l,c,n,!1);h===h.next&&(h.steiner=!0),s.push(Yf(h))}s.sort(Hf);for(let r=0;r<s.length;r++)e=Vf(s[r],e);return e}function Hf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vf(i,t){let e=Gf(i,t);if(!e)return t;let n=Wu(e,i);return ws(n,n.next),ws(e,e.next)}function Gf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(lr(i,e))return e;do{if(lr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let x=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=n&&x>r&&(r=x,a=e.x<e.next.x?e:e.next,x===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,c=a.x,h=a.y,o=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Vu(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let x=Math.abs(s-e.y)/(n-e.x);ta(e,i)&&(x<o||x===o&&(e.x>a.x||e.x===a.x&&Wf(a,e)))&&(a=e,o=x)}e=e.next}while(e!==l);return a}function Wf(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function Xf(i,t,e,n){let s=i;do s.z===0&&(s.z=bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qf(s)}function qf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Yf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vu(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Dr(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Vu(i,t,e,n,s,r,a,l)}function Zf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jf(i,t)&&(ta(i,t)&&ta(t,i)&&$f(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||lr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function lr(i,t){return i.x===t.x&&i.y===t.y}function Gu(i,t,e,n){let s=Ja(Xe(i,t,e)),r=Ja(Xe(i,t,n)),a=Ja(Xe(e,n,i)),l=Ja(Xe(e,n,t));return!!(s!==r&&a!==l||s===0&&Za(i,e,t)||r===0&&Za(i,n,t)||a===0&&Za(e,i,n)||l===0&&Za(e,t,n))}function Za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ja(i){return i>0?1:i<0?-1:0}function Jf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ta(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function $f(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Wu(i,t){let e=Ec(i.i,i.x,i.y),n=Ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jh(i,t,e,n){let s=Ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ec(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Tc=class{static triangulate(t,e,n=2){return Uf(t,e,n)}},Ms=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$h(t),Kh(n,t);let a=t.length;e.forEach($h);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Kh(n,e[c]);let l=Tc.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function $h(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var na=class i extends Oe{constructor(t=new or([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){let h=t[l];a(h)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(l){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,o=e.steps!==void 0?e.steps:1,x=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,M=e.bevelSize!==void 0?e.bevelSize:g-.1,T=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Qf,_,S=!1,b,v,p,u;if(d){_=d.getSpacedPoints(o),S=!0,f=!1;let ot=d.isCatmullRomCurve3?d.closed:!1;b=d.computeFrenetFrames(o,ot),v=new J,p=new J,u=new J}f||(m=0,g=0,M=0,T=0);let L=l.extractPoints(h),A=L.shape,O=L.holes;!Ms.isClockWise(A)&&(A=A.reverse());for(let ot=0,Et=O.length;ot<Et;ot++){let xt=O[ot];Ms.isClockWise(xt)&&(O[ot]=xt.reverse())}function I(ot){let xt=10000000000000001e-36,Rt=ot[0];for(let At=1;At<=ot.length;At++){let ne=At%ot.length,qt=ot[ne],fe=qt.x-Rt.x,ve=qt.y-Rt.y,be=fe*fe+ve*ve,Y=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Me=xt*Y*Y;if(be<=Me){ot.splice(ne,1),At--;continue}Rt=qt}}I(A),O.forEach(I);let k=O.length,N=A;for(let ot=0;ot<k;ot++){let Et=O[ot];A=A.concat(Et)}function w(ot,Et,xt){return Et||jt("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(Et,xt)}let C=A.length;function F(ot,Et,xt){let Rt,At,ne,qt=ot.x-Et.x,fe=ot.y-Et.y,ve=xt.x-ot.x,be=xt.y-ot.y,Y=qt*qt+fe*fe,Me=qt*be-fe*ve;if(Math.abs(Me)>Number.EPSILON){let pe=Math.sqrt(Y),we=Math.sqrt(ve*ve+be*be),yt=Et.x-fe/pe,he=Et.y+qt/pe,$t=xt.x-be/we,Kt=xt.y+ve/we,z=(($t-yt)*be-(Kt-he)*ve)/(qt*be-fe*ve);Rt=yt+qt*z-ot.x,At=he+fe*z-ot.y;let R=Rt*Rt+At*At;if(R<=2)return new St(Rt,At);ne=Math.sqrt(R/2)}else{let pe=!1;qt>Number.EPSILON?ve>Number.EPSILON&&(pe=!0):qt<-Number.EPSILON?ve<-Number.EPSILON&&(pe=!0):Math.sign(fe)===Math.sign(be)&&(pe=!0),pe?(Rt=-fe,At=qt,ne=Math.sqrt(Y)):(Rt=qt,At=fe,ne=Math.sqrt(Y/2))}return new St(Rt/ne,At/ne)}let B=[];for(let ot=0,Et=N.length,xt=Et-1,Rt=ot+1;ot<Et;ot++,xt++,Rt++)xt===Et&&(xt=0),Rt===Et&&(Rt=0),B[ot]=F(N[ot],N[xt],N[Rt]);let G=[],V,ct=B.concat();for(let ot=0,Et=k;ot<Et;ot++){let xt=O[ot];V=[];for(let Rt=0,At=xt.length,ne=At-1,qt=Rt+1;Rt<At;Rt++,ne++,qt++)ne===At&&(ne=0),qt===At&&(qt=0),V[Rt]=F(xt[Rt],xt[ne],xt[qt]);G.push(V),ct=ct.concat(V)}let mt;if(m===0)mt=Ms.triangulateShape(N,O);else{let ot=[],Et=[];for(let xt=0;xt<m;xt++){let Rt=xt/m,At=g*Math.cos(Rt*Math.PI/2),ne=M*Math.sin(Rt*Math.PI/2)+T;for(let qt=0,fe=N.length;qt<fe;qt++){let ve=w(N[qt],B[qt],ne);Lt(ve.x,ve.y,-At),Rt===0&&ot.push(ve)}for(let qt=0,fe=k;qt<fe;qt++){let ve=O[qt];V=G[qt];let be=[];for(let Y=0,Me=ve.length;Y<Me;Y++){let pe=w(ve[Y],V[Y],ne);Lt(pe.x,pe.y,-At),Rt===0&&be.push(pe)}Rt===0&&Et.push(be)}}mt=Ms.triangulateShape(ot,Et)}let X=mt.length,ut=M+T;for(let ot=0;ot<C;ot++){let Et=f?w(A[ot],ct[ot],ut):A[ot];S?(p.copy(b.normals[0]).multiplyScalar(Et.x),v.copy(b.binormals[0]).multiplyScalar(Et.y),u.copy(_[0]).add(p).add(v),Lt(u.x,u.y,u.z)):Lt(Et.x,Et.y,0)}for(let ot=1;ot<=o;ot++)for(let Et=0;Et<C;Et++){let xt=f?w(A[Et],ct[Et],ut):A[Et];S?(p.copy(b.normals[ot]).multiplyScalar(xt.x),v.copy(b.binormals[ot]).multiplyScalar(xt.y),u.copy(_[ot]).add(p).add(v),Lt(u.x,u.y,u.z)):Lt(xt.x,xt.y,x/o*ot)}for(let ot=m-1;ot>=0;ot--){let Et=ot/m,xt=g*Math.cos(Et*Math.PI/2),Rt=M*Math.sin(Et*Math.PI/2)+T;for(let At=0,ne=N.length;At<ne;At++){let qt=w(N[At],B[At],Rt);Lt(qt.x,qt.y,x+xt)}for(let At=0,ne=O.length;At<ne;At++){let qt=O[At];V=G[At];for(let fe=0,ve=qt.length;fe<ve;fe++){let be=w(qt[fe],V[fe],Rt);S?Lt(be.x,be.y+_[o-1].y,_[o-1].x+xt):Lt(be.x,be.y,x+xt)}}}wt(),Bt();function wt(){let ot=s.length/3;if(f){let Et=0,xt=C*Et;for(let Rt=0;Rt<X;Rt++){let At=mt[Rt];Pe(At[2]+xt,At[1]+xt,At[0]+xt)}Et=o+m*2,xt=C*Et;for(let Rt=0;Rt<X;Rt++){let At=mt[Rt];Pe(At[0]+xt,At[1]+xt,At[2]+xt)}}else{for(let Et=0;Et<X;Et++){let xt=mt[Et];Pe(xt[2],xt[1],xt[0])}for(let Et=0;Et<X;Et++){let xt=mt[Et];Pe(xt[0]+C*o,xt[1]+C*o,xt[2]+C*o)}}n.addGroup(ot,s.length/3-ot,0)}function Bt(){let ot=s.length/3,Et=0;gt(N,Et),Et+=N.length;for(let xt=0,Rt=O.length;xt<Rt;xt++){let At=O[xt];gt(At,Et),Et+=At.length}n.addGroup(ot,s.length/3-ot,1)}function gt(ot,Et){let xt=ot.length;for(;--xt>=0;){let Rt=xt,At=xt-1;At<0&&(At=ot.length-1);for(let ne=0,qt=o+m*2;ne<qt;ne++){let fe=C*ne,ve=C*(ne+1),be=Et+Rt+fe,Y=Et+At+fe,Me=Et+At+ve,pe=Et+Rt+ve;Ht(be,Y,Me,pe)}}}function Lt(ot,Et,xt){c.push(ot),c.push(Et),c.push(xt)}function Pe(ot,Et,xt){se(ot),se(Et),se(xt);let Rt=s.length/3,At=y.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);ce(At[0]),ce(At[1]),ce(At[2])}function Ht(ot,Et,xt,Rt){se(ot),se(Et),se(Rt),se(Et),se(xt),se(Rt);let At=s.length/3,ne=y.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);ce(ne[0]),ce(ne[1]),ce(ne[3]),ce(ne[1]),ce(ne[2]),ce(ne[3])}function se(ot){s.push(c[ot*3+0]),s.push(c[ot*3+1]),s.push(c[ot*3+2])}function ce(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return jf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sc[s.type]().fromJSON(s)),new i(n,t.options)}},Qf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],c=t[n*3+1],h=t[s*3],o=t[s*3+1];return[new St(r,a),new St(l,c),new St(h,o)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],c=t[e*3+2],h=t[n*3],o=t[n*3+1],x=t[n*3+2],f=t[s*3],g=t[s*3+1],M=t[s*3+2],T=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(l-o)<Math.abs(a-h)?[new St(a,1-c),new St(h,1-x),new St(f,1-M),new St(T,1-d)]:[new St(l,1-c),new St(o,1-x),new St(g,1-M),new St(m,1-d)]}};function jf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ia=class i extends _o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Dn=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),h=l+1,o=c+1,x=t/l,f=e/c,g=[],M=[],T=[],m=[];for(let d=0;d<o;d++){let y=d*f-a;for(let _=0;_<h;_++){let S=_*x-r;M.push(S,-y,0),T.push(0,0,1),m.push(_/l),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<l;y++){let _=y+h*d,S=y+h*(d+1),b=y+1+h*(d+1),v=y+1+h*d;g.push(_,S,v),g.push(S,b,v)}this.setIndex(g),this.setAttribute("position",new _e(M,3)),this.setAttribute("normal",new _e(T,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},sa=class i extends Oe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],c=[],h=[],o=[],x=t,f=(e-t)/s,g=new J,M=new St;for(let T=0;T<=s;T++){for(let m=0;m<=n;m++){let d=r+m/n*a;g.x=x*Math.cos(d),g.y=x*Math.sin(d),c.push(g.x,g.y,g.z),h.push(0,0,1),M.x=(g.x/e+1)/2,M.y=(g.y/e+1)/2,o.push(M.x,M.y)}x+=f}for(let T=0;T<s;T++){let m=T*(n+1);for(let d=0;d<n;d++){let y=d+m,_=y,S=y+n+1,b=y+n+2,v=y+1;l.push(_,S,v),l.push(S,b,v)}}this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ti=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),h=0,o=[],x=new J,f=new J,g=[],M=[],T=[],m=[];for(let d=0;d<=n;d++){let y=[],_=d/n,S=a+_*l,b=t*Math.cos(S),v=Math.sqrt(t*t-b*b),p=0;d===0&&a===0?p=.5/e:d===n&&c===Math.PI&&(p=-.5/e);for(let u=0;u<=e;u++){let L=u/e,A=s+L*r;x.x=-v*Math.cos(A),x.y=b,x.z=v*Math.sin(A),M.push(x.x,x.y,x.z),f.copy(x).normalize(),T.push(f.x,f.y,f.z),m.push(L+p,1-_),y.push(h++)}o.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let _=o[d][y+1],S=o[d][y],b=o[d+1][y],v=o[d+1][y+1];(d!==0||a>0)&&g.push(_,S,v),(d!==n-1||c<Math.PI)&&g.push(S,b,v)}this.setIndex(g),this.setAttribute("position",new _e(M,3)),this.setAttribute("normal",new _e(T,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qh(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Qh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Xu={clone:Ls,merge:bn},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},To=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ei=class extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var wo=class extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case yc:r=t,l=2*e-n;break;case Mc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yc:a=t,c=2*n-e;break;case Mc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,o=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(c-n),this._offsetPrev=r*o,this._offsetNext=a*o}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,o=this._offsetPrev,x=this._offsetNext,f=this._weightPrev,g=this._weightNext,M=(n-e)/(s-e),T=M*M,m=T*M,d=-f*m+2*f*T-f*M,y=(1+f)*m+(-1.5-2*f)*T+(-.5+f)*M+1,_=(-1-g)*m+(1.5+g)*T+.5*M,S=g*m-g*T;for(let b=0;b!==l;++b)r[b]=d*a[o+b]+y*a[h+b]+_*a[c+b]+S*a[x+b];return r}},Co=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,o=(n-e)/(s-e),x=1-o;for(let f=0;f!==l;++f)r[f]=a[h+f]*x+a[c+f]*o;return r}},Po=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Io=class extends os{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,o=this.inTangents,x=this.outTangents;if(!o||!x){let M=(n-e)/(s-e),T=1-M;for(let m=0;m!==l;++m)r[m]=a[h+m]*T+a[c+m]*M;return r}let f=l*2,g=t-1;for(let M=0;M!==l;++M){let T=a[h+M],m=a[c+M],d=g*f+M*2,y=x[d],_=x[d+1],S=t*f+M*2,b=o[S],v=o[S+1],p=sp(n,e,y,b,s);r[M]=qu(p,T,_,v,m)}return r}};function qu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ip(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function sp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=qu(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=ip(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$a(t.settings)&&(n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$a(this.settings)&&(jh(this.settings.inTangents,t),jh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$a(this.settings)&&(tu(this.settings.inTangents,t),tu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){jt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){jt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&sf(s))for(let l=0,c=s.length;l!==c;++l){let h=s[l];if(isNaN(h)){jt("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===to,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,h=t[l],o=t[l+1];if(h!==o&&(l!==1||h!==t[0]))if(s)c=!0;else{let x=l*n,f=x-n,g=x+n;for(let M=0;M!==n;++M){let T=e[x+M];if(T!==e[f+M]||T!==e[g+M]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let x=l*n,f=a*n;for(let g=0;g!==n;++g)e[f+g]=e[x+g]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function tu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ho;var ls=class extends zn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Fr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="color";var Do=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="number";var No=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),h=t*l;for(let o=h+l;h!==o;h+=4)Ae.slerpFlat(r,0,a,h-l,a,h,c);return r}},ra=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends zn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Fr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="vector";var Fo=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(o){l++,r===!1&&s.onStart!==void 0&&s.onStart(o,a,l),r=!0},this.itemEnd=function(o){a++,s.onProgress!==void 0&&s.onProgress(o,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(o){s.onError!==void 0&&s.onError(o)},this.resolveURL=function(o){return o=o.normalize("NFC"),c?c(o):o},this.setURLModifier=function(o){return c=o,this},this.addHandler=function(o,x){return h.push(o,x),this},this.removeHandler=function(o){let x=h.indexOf(o);return x!==-1&&h.splice(x,2),this},this.getHandler=function(o){for(let x=0,f=h.length;x<f;x+=2){let g=h[x],M=h[x+1];if(g.global&&(g.lastIndex=0),g.test(o))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yu=new Fo,Oo=class{constructor(t){this.manager=t!==void 0?t:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var xc=new ue,eu=new J,nu=new J,zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(eu),nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ka=new J,Qa=new Ae,yi=new J,aa=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,Qa,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Qa,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ka,Qa,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Qa,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ns=new J,iu=new St,su=new St,Cn=class extends aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var As=class extends aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=o*this.view.offsetY,c=l-o*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wc=class extends zo{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var la=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Qs=-90,js=1,cr=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Qs,js,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Qs,js,t,e);r.layers=this.layers,this.add(r);let a=new Cn(Qs,js,t,e);a.layers=this.layers,this.add(a);let l=new Cn(Qs,js,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Qs,js,t,e);c.layers=this.layers,this.add(c);let h=new Cn(Qs,js,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let h of e)this.remove(h);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,h,o]=this.children,x=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(x,f,g),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},ko=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",rp=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",ap="[^"+ih.replace("\\.","")+"]",op=/((?:WC+[\/:])*)/.source.replace("WC",sh),lp=/(WCOD+)?/.source.replace("WCOD",ap),cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),up=new RegExp("^"+op+lp+cp+hp+"$"),dp=["material","materials","bones","map"],ja=["__proto__","constructor","prototype"],Ac=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rp,"")}static parseTrackName(t){let e=up.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(ja.includes(n)||ja.includes(e.objectIndex)||ja.includes(s)||ja.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===h){h=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Ac;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new Float32Array(1);var Rc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function rh(i,t,e,n){let s=fp(n);switch(e){case Zc:return i*t;case Yo:return i*t/s.components*s.byteLength;case Zo:return i*t/s.components*s.byteLength;case us:return i*t*2/s.components*s.byteLength;case Jo:return i*t*2/s.components*s.byteLength;case Jc:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case $o:return i*t*4/s.components*s.byteLength;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:case tl:return Math.max(i,16)*Math.max(t,8)/4;case Ko:case jo:return Math.max(i,8)*Math.max(t,8)/2;case el:case nl:case sl:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case il:case ga:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ml:case Sl:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xa:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fp(i){switch(i){case Nn:case Wc:return{byteLength:1,components:1};case dr:case Xc:case Vn:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case kn:case Wo:case Hn:return{byteLength:4,components:1};case qc:case Yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function md(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mp(i){let t=new WeakMap;function e(c,h){let o=c.array,x=c.usage,f=o.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,o,x),c.onUploadCallback();let M;if(o instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)M=i.HALF_FLOAT;else if(o instanceof Uint16Array)M=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)M=i.SHORT;else if(o instanceof Uint32Array)M=i.UNSIGNED_INT;else if(o instanceof Int32Array)M=i.INT;else if(o instanceof Int8Array)M=i.BYTE;else if(o instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:g,type:M,bytesPerElement:o.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,h,o){let x=h.array,f=h.updateRanges;if(i.bindBuffer(o,c),f.length===0)i.bufferSubData(o,0,x);else{f.sort(s);let g=0;for(let M=1;M<f.length;M++){let T=f[g],m=f[M];m.start<=T.start+T.count+1?T.count=Math.max(T.count,m.start+m.count-T.start):(++g,f[g]=m)}f.length=g+1;for(let M=0,T=f.length;M<T;M++){let m=f[M];i.bufferSubData(o,m.start*x.BYTES_PER_ELEMENT,x,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let x=t.get(c);(!x||x.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let o=t.get(c);if(o===void 0)t.set(c,e(c,h));else if(o.version<c.version){if(o.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,c,h),o.version=c.version}}return{get:r,remove:a,update:l}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,om=`#ifdef USE_ANISOTROPY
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,fm=`uniform sampler2D dfgLUT;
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform float backgroundBlurriness;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,S0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,H0=`#define TOON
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
}`,V0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:_p,alphamap_pars_fragment:vp,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:Sp,aomap_pars_fragment:bp,batching_pars_vertex:Ep,batching_vertex:Tp,begin_vertex:wp,beginnormal_vertex:Ap,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Np,color_fragment:Up,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:Bp,common:zp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Vp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Jp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:om,envmap_vertex:Kp,fog_vertex:Qp,fog_pars_vertex:jp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:am,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:dm,lights_physical_pars_fragment:fm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,lightprobes_pars_fragment:xm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:Sm,map_pars_fragment:bm,map_particle_fragment:Em,map_particle_pars_fragment:Tm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Im,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:Um,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Vm,opaque_fragment:Gm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Qm,shadowmap_vertex:jm,shadowmask_pars_fragment:t0,skinbase_vertex:e0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:s0,specularmap_fragment:r0,specularmap_pars_fragment:a0,tonemapping_fragment:o0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:d0,uv_vertex:f0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:x0,backgroundCube_frag:_0,cube_vert:v0,cube_frag:y0,depth_vert:M0,depth_frag:S0,distance_vert:b0,distance_frag:E0,equirect_vert:T0,equirect_frag:w0,linedashed_vert:A0,linedashed_frag:R0,meshbasic_vert:C0,meshbasic_frag:P0,meshlambert_vert:I0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:N0,meshnormal_vert:U0,meshnormal_frag:F0,meshphong_vert:O0,meshphong_frag:B0,meshphysical_vert:z0,meshphysical_frag:k0,meshtoon_vert:H0,meshtoon_frag:V0,points_vert:G0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:Z0},Ma=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Rs});r.uniforms.tEquirect.value=e;let a=new Te(s,r),l=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Je),new cr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cr(1,10,null),this._boxMesh=new Te(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Xi||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(i,t,e){return new Ma(i,{minFilter:Ai,generateMipmaps:t,type:Vn,colorSpace:Or,depthBuffer:e})}function gr(i,t,e){return new rn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:an,blending:Rs,depthTest:!1,depthWrite:!1})}function Zu(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ju(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var J0=256,$u=256,$0=512,lh=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Rl(6/r),16),J0),l=Math.min(2*a,$u),c=2/l,h=2/a,o=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ll(a,!1,!1),n.texture.minFilter=Je);let x=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=K0());let f=this._blurMaterial.uniforms;return f.envMap.value=x.texture,f.falloff.value=-.5/(o*o),f.level.value=Math.log2(x.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*o/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Xi||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Rl(s),$u),$0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function K0(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ii={basic:{uniforms:bn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:bn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:bn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:bn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:bn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ee(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:bn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:bn([Ot.points,Ot.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:bn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:bn([Ot.common,Ot.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:bn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:bn([Ot.sprite,Ot.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:bn([Ot.common,Ot.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:bn([Ot.lights,Ot.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ii.physical={uniforms:bn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Cl={r:0,b:0,g:0},Q0=new ue,gd=new ae;gd.set(-1,0,0,0,1,0,0,0,1);function j0(i,t,e,n,s,r){let a=new ee(0),l=s===!0?0:1,c,h,o=null,x=0,f=null,g=new WeakMap,M=null;function T(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let p=v.mapping;(p===Xi||p===hs||p===Ps||p===ua)&&b.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(b):v=t.get(v)}return v}function m(b){let v=b.background,p=g.get(b);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(b,p));let u=b.backgroundBlurriness;if(p.texture!==v||p.version!==v.pmremVersion||p.blurriness!==u){let L=v.image;if(!(L&&(v.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;M===null&&(M=new lh(i)),p.renderTarget=M.fromTexture(v,u,p.renderTarget),p.texture!==v&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),v.addEventListener("dispose",p.onTextureDispose),p.texture=v),p.version=v.pmremVersion,p.blurriness=u}return p.renderTarget.texture}function d(b){let v=!1,p=T(b);p===null?_(a,l):p&&p.isColor&&(_(p,1),v=!0);let u=i.xr.getEnvironmentBlendMode();u==="additive"?e.buffers.color.setClear(0,0,0,1,r):u==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,v){let p=T(v);p&&p.isCubeTexture?(h===void 0&&(h=new Te(new mi(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ls(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(u,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(gd),h.material.toneMapped=Se.getTransfer(p.colorSpace)!==Ne,(o!==p||x!==p.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,o=p,x=p.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new Te(new Dn(2,2),new rn({name:"BackgroundMaterial",uniforms:Ls(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Se.getTransfer(p.colorSpace)!==Ne,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(o!==p||x!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,o=p,x=p.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function _(b,v){b.getRGB(Cl,nh(i)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,v,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,_(a,l)},render:d,addToRenderList:y,dispose:S}}function tg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(O,U,I,k,N){let w=!1,C=x(O,k,I,U);r!==C&&(r=C,h(r.object)),w=g(O,k,I,N),w&&M(O,k,I,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(w||a)&&(a=!1,S(O,U,I,k),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function h(O){return i.bindVertexArray(O)}function o(O){return i.deleteVertexArray(O)}function x(O,U,I,k){let N=k.wireframe===!0,w=n[U.id];w===void 0&&(w={},n[U.id]=w);let C=O.isInstancedMesh===!0?O.id:0,F=w[C];F===void 0&&(F={},w[C]=F);let B=F[I.id];B===void 0&&(B={},F[I.id]=B);let G=B[N];return G===void 0&&(G=f(c()),B[N]=G),G}function f(O){let U=[],I=[],k=[];for(let N=0;N<e;N++)U[N]=0,I[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:k,object:O,attributes:{},index:null}}function g(O,U,I,k){let N=r.attributes,w=U.attributes,C=0,F=I.getAttributes();for(let B in F)if(F[B].location>=0){let V=N[B],ct=w[B];if(ct===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(ct=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(ct=O.instanceColor)),V===void 0||V.attribute!==ct||ct&&V.data!==ct.data)return!0;C++}return r.attributesNum!==C||r.index!==k}function M(O,U,I,k){let N={},w=U.attributes,C=0,F=I.getAttributes();for(let B in F)if(F[B].location>=0){let V=w[B];V===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(V=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(V=O.instanceColor));let ct={};ct.attribute=V,V&&V.data&&(ct.data=V.data),N[B]=ct,C++}r.attributes=N,r.attributesNum=C,r.index=k}function T(){let O=r.newAttributes;for(let U=0,I=O.length;U<I;U++)O[U]=0}function m(O){d(O,0)}function d(O,U){let I=r.newAttributes,k=r.enabledAttributes,N=r.attributeDivisors;I[O]=1,k[O]===0&&(i.enableVertexAttribArray(O),k[O]=1),N[O]!==U&&(i.vertexAttribDivisor(O,U),N[O]=U)}function y(){let O=r.newAttributes,U=r.enabledAttributes;for(let I=0,k=U.length;I<k;I++)U[I]!==O[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function _(O,U,I,k,N,w,C){C===!0?i.vertexAttribIPointer(O,U,I,N,w):i.vertexAttribPointer(O,U,I,k,N,w)}function S(O,U,I,k){T();let N=k.attributes,w=I.getAttributes(),C=U.defaultAttributeValues;for(let F in w){let B=w[F];if(B.location>=0){let G=N[F];if(G===void 0&&(F==="instanceMatrix"&&O.instanceMatrix&&(G=O.instanceMatrix),F==="instanceColor"&&O.instanceColor&&(G=O.instanceColor)),G!==void 0){let V=G.normalized,ct=G.itemSize,mt=t.get(G);if(mt===void 0)continue;let X=mt.buffer,ut=mt.type,wt=mt.bytesPerElement,Bt=ut===i.INT||ut===i.UNSIGNED_INT||G.gpuType===Wo;if(G.isInterleavedBufferAttribute){let gt=G.data,Lt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Pe=G.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Ht=0;Ht<B.locationSize;Ht++)d(B.location+Ht,gt.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ht=0;Ht<B.locationSize;Ht++)m(B.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ht=0;Ht<B.locationSize;Ht++)_(B.location+Ht,ct/B.locationSize,ut,V,Lt*wt,(Pe+ct/B.locationSize*Ht)*wt,Bt)}else{if(G.isInstancedBufferAttribute){for(let gt=0;gt<B.locationSize;gt++)d(B.location+gt,G.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let gt=0;gt<B.locationSize;gt++)m(B.location+gt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let gt=0;gt<B.locationSize;gt++)_(B.location+gt,ct/B.locationSize,ut,V,ct*wt,ct/B.locationSize*gt*wt,Bt)}}else if(C!==void 0){let V=C[F];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(B.location,V);break;case 3:i.vertexAttrib3fv(B.location,V);break;case 4:i.vertexAttrib4fv(B.location,V);break;default:i.vertexAttrib1fv(B.location,V)}}}}y()}function b(){L();for(let O in n){let U=n[O];for(let I in U){let k=U[I];for(let N in k){let w=k[N];for(let C in w)o(w[C].object),delete w[C];delete k[N]}}delete n[O]}}function v(O){if(n[O.id]===void 0)return;let U=n[O.id];for(let I in U){let k=U[I];for(let N in k){let w=k[N];for(let C in w)o(w[C].object),delete w[C];delete k[N]}}delete n[O.id]}function p(O){for(let U in n){let I=n[U];for(let k in I){let N=I[k];if(N[O.id]===void 0)continue;let w=N[O.id];for(let C in w)o(w[C].object),delete w[C];delete N[O.id]}}}function u(O){for(let U in n){let I=n[U],k=O.isInstancedMesh===!0?O.id:0,N=I[k];if(N!==void 0){for(let w in N){let C=N[w];for(let F in C)o(C[F].object),delete C[F];delete N[w]}delete I[k],Object.keys(I).length===0&&delete n[U]}}}function L(){A(),a=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:u,releaseStatesOfProgram:p,initAttributes:T,enableAttribute:m,disableUnusedAttributes:y}}function eg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,o){o!==0&&(i.drawArraysInstanced(n,c,h,o),e.update(h,n,o))}function l(c,h,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,o);let f=0;for(let g=0;g<o;g++)f+=h[g];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Gn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let u=p===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Nn&&p!==Hn&&!u&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",o=c(h);o!==h&&(te("WebGLRenderer:",h,"not supported, using",o,"instead."),h=o);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:x,maxTextures:g,maxVertexTextures:M,maxTextureSize:T,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:S,maxSamples:b,samples:v}}function ig(i){let t=this,e=null,n=0,s=!1,r=!1,a=new di,l=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(x,f){let g=x.length!==0||f||n!==0||s;return s=f,n=x.length,g},this.beginShadows=function(){r=!0,o(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,f){e=o(x,f,0)},this.setState=function(x,f,g){let M=x.clippingPlanes,T=x.clipIntersection,m=x.clipShadows,d=i.get(x);if(!s||M===null||M.length===0||r&&!m)r?o(null):h();else{let y=r?0:n,_=y*4,S=d.clippingState||null;c.value=S,S=o(M,f,_,g);for(let b=0;b!==_;++b)S[b]=e[b];d.clippingState=S,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function o(x,f,g,M){let T=x!==null?x.length:0,m=null;if(T!==0){if(m=c.value,M!==!0||m===null){let d=g+T*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,S=g;_!==T;++_,S+=4)a.copy(x[_]).applyMatrix4(y,l),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,m}}var Ku=256,sg=3,rg=20,xd=256,_d=16,ag=3,og=new J,lg=new ee,mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=og}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),o=this._getSourceTarget(!0);e>0&&(o.texture.mipmapsAutoUpdate=!1);let x=c.autoClear,f=c.autoClearColor,g=c.autoClearDepth,M=c.autoClearStencil,T=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(t.background=c.getClearColor(lg));let m=new cr(n,s,o);return m.position.copy(l),m.update(c,t),c.autoClear=x,c.autoClearColor=f,c.autoClearDepth=g,c.autoClearStencil=M,t.background=T,e>0&&(o.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ku,Rl(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===hs?this._setSize(t.image.length===0?Ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),n=Math.log2(t)-sg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cg(),this._integrationMaterial=hg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_d);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-ag)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(xd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ug());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function cg(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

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
	`)}function hg(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_d}},`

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
	`)}function ug(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rg}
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
	`)}function dg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Ps||g===ua)if(t.has(f)){let M=t.get(f).texture;return l(M,f.mapping)}else{let M=f.image;if(M&&M.height>0){let T=new Ma(M.height);return T.fromEquirectangularTexture(i,f),t.set(f,T),f.addEventListener("dispose",h),l(T.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,M=g===Ps||g===ua,T=g===Xi||g===hs;if(M||T){let m=e.get(f),d=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new mr(i)),m=M?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return M&&y&&y.height>0||T&&y&&c(y)?(n===null&&(n=new mr(i)),m=M?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",o),m.texture):null}}}return f}function l(f,g){return g===Ps?f.mapping=Xi:g===ua&&(f.mapping=hs),f}function c(f){let g=0,M=6;for(let T=0;T<M;T++)f[T]!==void 0&&g++;return g===M}function h(f){let g=f.target;g.removeEventListener("dispose",h);let M=t.get(g);M!==void 0&&(t.delete(g),M.dispose())}function o(f){let g=f.target;g.removeEventListener("dispose",o);let M=e.get(g);M!==void 0&&(e.delete(g),M.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function fg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Si("WebGLRenderer: "+n+" extension not supported."),s}}}function pg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(M=>delete s[M]);function l(M){c(M.target)}function c(M){M.index!==null&&t.remove(M.index);for(let m in M.attributes)t.remove(M.attributes[m]);M.removeEventListener("dispose",l),delete s[M.id],a.unregister(M);let T=r.get(M);T&&(t.remove(T),r.delete(M)),n.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function h(M,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function o(M){let T=M.attributes;for(let m in T)t.update(T[m],i.ARRAY_BUFFER)}function x(M){let T=M.index,m=M.attributes.position,d=0;if(m===void 0)return;let y=T!==null?T.count:m.count-1,_=m.count>=65535?Gr:Vr,S=new _(Math.ceil(y/3)*6,1),b=S.array;if(T!==null){let p=T.array;d=T.version;for(let u=0,L=0;u<y;u+=3){let A=p[u+0],O=p[u+1],U=p[u+2];b[L++]=A,b[L++]=O,b[L++]=O,b[L++]=U,b[L++]=U,b[L++]=A}}else{d=m.version;for(let p=0,u=0;p<y;p+=3){let L=p+0,A=p+1,O=p+2;b[u++]=L,b[u++]=A,b[u++]=A,b[u++]=O,b[u++]=O,b[u++]=L}}S.version=d;let v=r.get(M);v&&t.remove(v),r.set(M,S)}function f(M){let T=r.get(M);if(T){let m=M.index;m!==null&&T.version<m.version&&x(M)}else x(M);return r.get(M)}function g(){for(let M in s){let T=s[M].deref();T!==void 0&&c(T)}}return{get:h,update:o,getWireframeAttribute:f,dispose:g}}function mg(i,t,e){let n;function s(x){n=x}let r,a;function l(x){r=x.type,a=x.bytesPerElement}function c(x,f){i.drawElements(n,f,r,x*a),e.update(f,n,1)}function h(x,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,x*a,g),e.update(f,n,g))}function o(x,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,x,0,g);let T=0;for(let m=0;m<g;m++)T+=f[m];e.update(T,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=o}function gg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xg(i,t,e){let n=new WeakMap,s=new He;function r(a,l,c){let h=a.morphTargetInfluences,o=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,x=o!==void 0?o.length:0,f=n.get(l);if(f===void 0||f.count!==x){let L=function(){p.dispose(),n.delete(l),l.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let g=l.morphAttributes.position!==void 0,M=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],_=0;g===!0&&(_=1),M===!0&&(_=2),T===!0&&(_=3);let S=l.attributes.position.count*_,b=1;S>t.maxTextureSize&&(b=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let v=new Float32Array(S*b*4*x),p=new Ss(v,S,b,x);p.type=Hn,p.needsUpdate=!0;let u=_*4;for(let A=0;A<x;A++){let O=m[A],U=d[A],I=y[A],k=S*b*4*A;for(let N=0;N<O.count;N++){let w=N*u;g===!0&&(s.fromBufferAttribute(O,N),v[k+w+0]=s.x,v[k+w+1]=s.y,v[k+w+2]=s.z,v[k+w+3]=0),M===!0&&(s.fromBufferAttribute(U,N),v[k+w+4]=s.x,v[k+w+5]=s.y,v[k+w+6]=s.z,v[k+w+7]=0),T===!0&&(s.fromBufferAttribute(I,N),v[k+w+8]=s.x,v[k+w+9]=s.y,v[k+w+10]=s.z,v[k+w+11]=I.itemSize===4?s.w:1)}}f={count:x,texture:p,size:new St(S,b)},n.set(l,f),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let T=0;T<h.length;T++)g+=h[T];let M=l.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",M),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _g(i,t,e,n,s){let r=new WeakMap;function a(h){let o=s.render.frame,x=h.geometry,f=t.get(h,x);if(r.get(f)!==o&&(t.update(f),r.set(f,o)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==o&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,o))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==o&&(g.update(),r.set(g,o))}return f}function l(){r=new WeakMap}function c(h){let o=h.target;o.removeEventListener("dispose",c),n.releaseStatesOfObject(o),e.remove(o.instanceMatrix),o.instanceColor!==null&&e.remove(o.instanceColor)}return{update:a,dispose:l}}var vg={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[Bc]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function yg(i,t,e,n,s,r){let a=new Pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,o=new Oe;o.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new _e([0,2,0,0,2,0],2));let x=new To({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Te(o,x),g=new As(-1,1,1,-1,0,1),M=null,T=null,m=!1,d,y=null,_=[],S=!1,b=performance.now();this.setSize=function(v,p){a.setSize(v,p),l!==null&&l.setSize(v,p),c!==null&&c.setSize(v,p);for(let u=0;u<_.length;u++){let L=_[u];L.setSize&&L.setSize(v,p)}},this.setEffects=function(v){_=v,S=_.length>0&&_[0].isRenderPass===!0;let p=a.width,u=a.height;_.length>0&&l===null&&(l=new Pn(p,u,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new Pn(p,u,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&_.some(A=>A.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new pi(p,u),r===!0&&(h.format=Ri,h.type=Is)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let A=0;A<_.length;A++){let O=_[A];O.setSize&&O.setSize(p,u),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(v,p){if(m||v.toneMapping===ni&&_.length===0)return!1;if(y=p,p!==null){let u=p.width,L=p.height;(a.width!==u||a.height!==L)&&this.setSize(u,L)}return S===!1&&v.setRenderTarget(a),d=v.toneMapping,v.toneMapping=ni,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=d,m=!0;let p=performance.now(),u=(p-b)/1e3;b=p;let L=a,A=l;for(let O=0;O<_.length;O++){let U=_[O];U.enabled!==!1&&(U.render(v,A,L,u),U.needsSwap!==!1&&(L=A,A=A===l?c:l))}if(M!==v.outputColorSpace||T!==v.toneMapping){M=v.outputColorSpace,T=v.toneMapping,x.defines={},Se.getTransfer(M)===Ne&&(x.defines.SRGB_TRANSFER="");let O=vg[T];O&&(x.defines[O]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=L.texture,v.setRenderTarget(y),v.render(f,g),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),o.dispose(),x.dispose()}}var vd=new mn,yd=new pi(1,1),Md=new Xr(1),Sd=new Ss,bd=new mo,Ed=new Wr,Qu=[],ju=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);function xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nl(i,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function Tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),ln(e,n)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),ln(e,n)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),ln(e,n)}}function Rg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Ul(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul(yd):r=vd,e.setTexture2D(t||r,s)}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bd,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ul(Md):r=Ed,e.setTextureCube(t||r,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sd,s)}function kg(i){switch(i){case 5126:return Mg;case 35664:return Sg;case 35665:return bg;case 35666:return Eg;case 35674:return Tg;case 35675:return wg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}function Hg(i,t){i.uniform1fv(this.addr,t)}function Vg(i,t){let e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function Gg(i,t){let e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function Wg(i,t){let e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function Xg(i,t){let e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qg(i,t){let e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Yg(i,t){let e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zg(i,t){i.uniform1iv(this.addr,t)}function Jg(i,t){i.uniform2iv(this.addr,t)}function $g(i,t){i.uniform3iv(this.addr,t)}function Kg(i,t){i.uniform4iv(this.addr,t)}function Qg(i,t){i.uniform1uiv(this.addr,t)}function jg(i,t){i.uniform2uiv(this.addr,t)}function tx(i,t){i.uniform3uiv(this.addr,t)}function ex(i,t){i.uniform4uiv(this.addr,t)}function nx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ul(yd):a=vd;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function ix(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bd,r[a])}function sx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ul(Md):a=Ed;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function rx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sd,r[a])}function ax(i){switch(i){case 5126:return Hg;case 35664:return Vg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return Jg;case 35668:case 35672:return $g;case 35669:case 35673:return Kg;case 5125:return Qg;case 36294:return jg;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}var ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kg(e.type)}},hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function id(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,s=n.length;for(ah.lastIndex=0;;){let r=ah.exec(n),a=ah.lastIndex,l=r[1],c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===s){id(e,h===void 0?new ch(l,i,t):new hh(l,i,t));break}else{let x=e.map[l];x===void 0&&(x=new uh(l),id(e,x)),e=x}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);ox(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function sd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lx=37297,cx=0;function hx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var rd=new ae;function ux(i){Se._getMatrix(rd,Se.workingColorSpace,i);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+hx(i.getShaderSource(t),l)}else return r}function dx(i,t){let e=ux(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fx={[Uc]:"Linear",[Fc]:"Reinhard",[Oc]:"Cineon",[Bc]:"ACESFilmic",[kc]:"AgX",[Hc]:"Neutral",[zc]:"Custom"};function px(i,t){let e=fx[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new J;function mx(){Se.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function xx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _x(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function ya(i){return i!==""}function od(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(vx,yx)}function yx(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dh(e)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(Mx,Sx)}function Sx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var bx={[ca]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function Ex(i){return bx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[hs]:"ENVMAP_MODE_REFRACTION"};function wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ax={[Nc]:"ENVMAP_BLENDING_MULTIPLY",[Eu]:"ENVMAP_BLENDING_MIX",[Tu]:"ENVMAP_BLENDING_ADD"};function Rx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ax[i.combine]||"ENVMAP_BLENDING_NONE"}function Cx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=Ex(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",o=wx(e),x=Rx(e),f=gx(e),g=xx(r),M=s.createProgram(),T,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ya).join(`
`),T.length>0&&(T+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ya).join(`
`),m.length>0&&(m+=`
`)):(T=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),m=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+o:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?le.tonemapping_pars_fragment:"",e.toneMapping!==ni?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),a=dh(a),a=od(a,e),a=ld(a,e),l=dh(l),l=od(l,e),l=ld(l,e),a=cd(a),l=cd(l),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,m=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=d+T+a,_=d+m+l,S=sd(s,s.VERTEX_SHADER,y),b=sd(s,s.FRAGMENT_SHADER,_);s.attachShader(M,S),s.attachShader(M,b),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function v(A){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(M)||"",U=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(b)||"",k=O.trim(),N=U.trim(),w=I.trim(),C=!0,F=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,S,b);else{let B=ad(s,S,"vertex"),G=ad(s,b,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+B+`
`+G)}else k!==""?te("WebGLProgram: Program Info Log:",k):(N===""||w==="")&&(F=!1);F&&(A.diagnostics={runnable:C,programLog:k,vertexShader:{log:N,prefix:T},fragmentShader:{log:w,prefix:m}})}s.deleteShader(S),s.deleteShader(b),p=new pr(s,M),u=_x(s,M)}let p;this.getUniforms=function(){return p===void 0&&v(this),p};let u;this.getAttributes=function(){return u===void 0&&v(this),u};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(M,lx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=b,this}var Px=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ph(t),e.set(t,n)),n}},ph=class{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}};function Ix(i){return i===us||i===ga||i===xa}function Lx(i,t,e,n,s,r){let a=new kr,l=new fh,c=new Set,h=[],o=new Map,x=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return c.add(p),p===0?"uv":`uv${p}`}function M(p,u,L,A,O,U){let I=A.fog,k=O.geometry,N=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,w=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,C=t.get(p.envMap||N,w),F=f[p.type],B=n.precision;p.precision!==null&&(B=n.getMaxPrecision(p.precision),B!==p.precision&&te("WebGLProgram.getParameters:",p.precision,"not supported, using",B,"instead."));let G=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,V=G!==void 0?G.length:0,ct=0;k.morphAttributes.position!==void 0&&(ct=1),k.morphAttributes.normal!==void 0&&(ct=2),k.morphAttributes.color!==void 0&&(ct=3);let mt,X,ut,wt;if(F){let _t=Ii[F];mt=_t.vertexShader,X=_t.fragmentShader}else{mt=p.vertexShader,X=p.fragmentShader;let _t=l.getVertexShaderStage(p),oe=l.getFragmentShaderStage(p);l.update(p,_t,oe),ut=_t.id,wt=oe.id}let Bt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,Pe=O.isBatchedMesh===!0,Ht=!!p.map,se=!!p.matcap,ce=!!C,ot=ce&&C.isPMREMTexture===!0,Et=!!p.aoMap,xt=!!p.lightMap,Rt=!!p.bumpMap&&p.wireframe===!1,At=!!p.normalMap,ne=!!p.displacementMap,qt=!!p.emissiveMap,fe=!!p.metalnessMap,ve=!!p.roughnessMap,be=p.anisotropy>0,Y=p.clearcoat>0,Me=p.diffuseRoughness>0,pe=p.dispersion>0,we=p.retroreflectivity>0,yt=p.iridescence>0,he=p.sheen>0,$t=p.transmission>0,Kt=be&&!!p.anisotropyMap,z=Y&&!!p.clearcoatMap,R=Y&&!!p.clearcoatNormalMap,K=Y&&!!p.clearcoatRoughnessMap,dt=Me&&!!p.diffuseRoughnessMap,lt=yt&&!!p.iridescenceMap,vt=yt&&!!p.iridescenceThicknessMap,Tt=he&&!!p.sheenColorMap,rt=he&&!!p.sheenRoughnessMap,st=!!p.specularMap,Mt=!!p.specularColorMap,zt=!!p.specularIntensityMap,W=$t&&!!p.transmissionMap,et=$t&&!!p.thicknessMap,it=!!p.gradientMap,pt=!!p.alphaMap,It=p.alphaTest>0,Dt=!!p.alphaHash,Jt=!!p.extensions,ht=ni;p.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let ie=ot?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Gt={shaderID:F,shaderType:p.type,shaderName:p.name,vertexShader:mt,fragmentShader:X,defines:p.defines,customVertexShaderID:ut,customFragmentShaderID:wt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:B,batching:Pe,batchingColor:Pe&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ht,matcap:se,envMap:ce,envMapMode:ce&&C.mapping,envMapPMREM:ot,envMapMaxLod:ot?ie.length-1:null,envMapSize:ot?ie[0].width:null,aoMap:Et,lightMap:xt,bumpMap:Rt,normalMap:At,displacementMap:ne,emissiveMap:qt,normalMapObjectSpace:At&&p.normalMapType===Ru,normalMapTangentSpace:At&&p.normalMapType===Al,packedNormalMap:At&&p.normalMapType===Al&&Ix(p.normalMap.format),metalnessMap:fe,roughnessMap:ve,anisotropy:be,anisotropyMap:Kt,clearcoat:Y,clearcoatMap:z,clearcoatNormalMap:R,clearcoatRoughnessMap:K,diffuseRoughness:Me,diffuseRoughnessMap:dt,dispersion:pe,retroreflection:we,iridescence:yt,iridescenceMap:lt,iridescenceThicknessMap:vt,sheen:he,sheenColorMap:Tt,sheenRoughnessMap:rt,specularMap:st,specularColorMap:Mt,specularIntensityMap:zt,transmission:$t,transmissionMap:W,thicknessMap:et,gradientMap:it,opaque:p.transparent===!1&&p.blending===ur&&p.alphaToCoverage===!1,alphaMap:pt,alphaTest:It,alphaHash:Dt,combine:p.combine,mapUv:Ht&&g(p.map.channel),aoMapUv:Et&&g(p.aoMap.channel),lightMapUv:xt&&g(p.lightMap.channel),bumpMapUv:Rt&&g(p.bumpMap.channel),normalMapUv:At&&g(p.normalMap.channel),displacementMapUv:ne&&g(p.displacementMap.channel),emissiveMapUv:qt&&g(p.emissiveMap.channel),metalnessMapUv:fe&&g(p.metalnessMap.channel),roughnessMapUv:ve&&g(p.roughnessMap.channel),anisotropyMapUv:Kt&&g(p.anisotropyMap.channel),clearcoatMapUv:z&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:R&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:rt&&g(p.sheenRoughnessMap.channel),specularMapUv:st&&g(p.specularMap.channel),specularColorMapUv:Mt&&g(p.specularColorMap.channel),specularIntensityMapUv:zt&&g(p.specularIntensityMap.channel),transmissionMapUv:W&&g(p.transmissionMap.channel),thicknessMapUv:et&&g(p.thicknessMap.channel),alphaMapUv:pt&&g(p.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(At||be),vertexNormals:!!k.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(Ht||pt),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||k.attributes.normal===void 0&&At===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:gt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ct,numSunLights:u.sun.length,numDirLights:u.directional.length,numPointLights:u.point.length,numSpotLights:u.spot.length,numSpotLightMaps:u.spotLightMap.length,numRectAreaLights:u.rectArea.length,numHemiLights:u.hemi.length,numSunLightShadows:u.sunShadowMap.length,numDirLightShadows:u.directionalShadowMap.length,numPointLightShadows:u.pointShadowMap.length,numSpotLightShadows:u.spotShadowMap.length,numSpotLightShadowsWithMaps:u.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Ht&&p.map.isVideoTexture===!0&&Se.getTransfer(p.map.colorSpace)===Ne,decodeVideoTextureEmissive:qt&&p.emissiveMap.isVideoTexture===!0&&Se.getTransfer(p.emissiveMap.colorSpace)===Ne,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ve,flipSided:p.side===an,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Jt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&p.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function T(p){let u=[];if(p.shaderID?u.push(p.shaderID):(u.push(p.customVertexShaderID),u.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)u.push(L),u.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(m(u,p),d(u,p)),u.push(p.customProgramCacheKey),u.join()}function m(p,u){p.push(u.precision),p.push(u.outputColorSpace),p.push(u.envMapMode),p.push(u.envMapPMREM),p.push(u.envMapMaxLod),p.push(u.envMapSize),p.push(u.mapUv),p.push(u.alphaMapUv),p.push(u.lightMapUv),p.push(u.aoMapUv),p.push(u.bumpMapUv),p.push(u.normalMapUv),p.push(u.displacementMapUv),p.push(u.emissiveMapUv),p.push(u.metalnessMapUv),p.push(u.roughnessMapUv),p.push(u.anisotropyMapUv),p.push(u.clearcoatMapUv),p.push(u.clearcoatNormalMapUv),p.push(u.clearcoatRoughnessMapUv),p.push(u.diffuseRoughnessMapUv),p.push(u.iridescenceMapUv),p.push(u.iridescenceThicknessMapUv),p.push(u.sheenColorMapUv),p.push(u.sheenRoughnessMapUv),p.push(u.specularMapUv),p.push(u.specularColorMapUv),p.push(u.specularIntensityMapUv),p.push(u.transmissionMapUv),p.push(u.thicknessMapUv),p.push(u.combine),p.push(u.fogExp2),p.push(u.sizeAttenuation),p.push(u.morphTargetsCount),p.push(u.numSunLights),p.push(u.numDirLights),p.push(u.numPointLights),p.push(u.numSpotLights),p.push(u.numSpotLightMaps),p.push(u.numHemiLights),p.push(u.numRectAreaLights),p.push(u.numSunLightShadows),p.push(u.numDirLightShadows),p.push(u.numPointLightShadows),p.push(u.numSpotLightShadows),p.push(u.numSpotLightShadowsWithMaps),p.push(u.numLightProbeGrids),p.push(u.shadowMapType),p.push(u.toneMapping),p.push(u.numClippingPlanes),p.push(u.numClipIntersection),p.push(u.depthPacking)}function d(p,u){a.disableAll(),u.instancing&&a.enable(0),u.instancingColor&&a.enable(1),u.instancingMorph&&a.enable(2),u.matcap&&a.enable(3),u.envMap&&a.enable(4),u.normalMapObjectSpace&&a.enable(5),u.normalMapTangentSpace&&a.enable(6),u.clearcoat&&a.enable(7),u.iridescence&&a.enable(8),u.alphaTest&&a.enable(9),u.vertexColors&&a.enable(10),u.vertexAlphas&&a.enable(11),u.vertexUv1s&&a.enable(12),u.vertexUv2s&&a.enable(13),u.vertexUv3s&&a.enable(14),u.vertexTangents&&a.enable(15),u.anisotropy&&a.enable(16),u.alphaHash&&a.enable(17),u.batching&&a.enable(18),u.dispersion&&a.enable(19),u.retroreflection&&a.enable(24),u.diffuseRoughness&&a.enable(25),u.batchingColor&&a.enable(20),u.gradientMap&&a.enable(21),u.packedNormalMap&&a.enable(22),u.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),u.fog&&a.enable(0),u.useFog&&a.enable(1),u.flatShading&&a.enable(2),u.logarithmicDepthBuffer&&a.enable(3),u.reversedDepthBuffer&&a.enable(4),u.skinning&&a.enable(5),u.morphTargets&&a.enable(6),u.morphNormals&&a.enable(7),u.morphColors&&a.enable(8),u.premultipliedAlpha&&a.enable(9),u.shadowMapEnabled&&a.enable(10),u.doubleSided&&a.enable(11),u.flipSided&&a.enable(12),u.useDepthPacking&&a.enable(13),u.dithering&&a.enable(14),u.transmission&&a.enable(15),u.sheen&&a.enable(16),u.opaque&&a.enable(17),u.pointsUvs&&a.enable(18),u.decodeVideoTexture&&a.enable(19),u.decodeVideoTextureEmissive&&a.enable(20),u.alphaToCoverage&&a.enable(21),u.numLightProbeGrids>0&&a.enable(22),u.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let u=f[p.type],L;if(u){let A=Ii[u];L=Xu.clone(A.uniforms)}else L=p.uniforms;return L}function _(p,u){let L=o.get(u);return L!==void 0?++L.usedTimes:(L=new Cx(i,u,p,s),h.push(L),o.set(u,L)),L}function S(p){if(--p.usedTimes===0){let u=h.indexOf(p);h[u]=h[h.length-1],h.pop(),o.delete(p.cacheKey),p.destroy()}}function b(p){l.remove(p)}function v(){l.dispose()}return{getParameters:M,getProgramCacheKey:T,getUniforms:y,acquireProgram:_,releaseProgram:S,releaseShaderCache:b,programs:h,dispose:v}}function Dx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function l(f,g,M,T,m,d){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:g,material:M,materialVariant:a(f),groupOrder:T,renderOrder:f.renderOrder,z:m,group:d},i[t]=y):(y.id=f.id,y.object=f,y.geometry=g,y.material=M,y.materialVariant=a(f),y.groupOrder=T,y.renderOrder=f.renderOrder,y.z=m,y.group=d),t++,y}function c(f,g,M,T,m,d,y){y.reversedDepth===!0&&(m=-m);let _=l(f,g,M,T,m,d);M.transmission>0?n.push(_):M.transparent===!0?s.push(_):e.push(_)}function h(f,g,M,T,m,d){let y=l(f,g,M,T,m,d);M.transmission>0?n.unshift(y):M.transparent===!0?s.unshift(y):e.unshift(y)}function o(f,g){e.length>1&&e.sort(f||Nx),n.length>1&&n.sort(g||ud),s.length>1&&s.sort(g||ud)}function x(){for(let f=t,g=i.length;f<g;f++){let M=i[f];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:x,sort:o}}function Ux(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new dd,i.set(n,[a])):s>=r.length?(a=new dd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new ee};break;case"SpotLight":e={position:new J,direction:new J,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function Ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bx=0;function zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kx(i){let t=new Fx,e=Ox(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new ue,a=new ue;function l(h){let o=0,x=0,f=0,g=0,M=0,T=0,m=0,d=0,y=0,_=0,S=0,b=0,v=0,p=0,u=0,L=0;h.sort(zx);for(let O=0,U=h.length;O<U;O++){let I=h[O],k=I.color,N=I.intensity,w=I.distance,C=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===us?C=I.shadow.map.texture:C=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)o+=k.r*N,x+=k.g*N,f+=k.b*N;else if(I.isSunLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,G=e.get(I);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[M]=G,n.sunShadowMap[M]=C;let V=B.getViewportCount();for(let ct=0;ct<V;ct++)n.sunShadowMatrix[T+ct]=B.getMatrix(ct),n.sunShadowCascade[T+ct]=B._cascadeData[ct];T+=V,M++}n.sun[g]=F,g++}else if(I.isDirectionalLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,G=e.get(I);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=C,n.directionalShadowMatrix[m]=I.shadow.matrix,b++}n.directional[m]=F,m++}else if(I.isSpotLight){let F=t.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(k).multiplyScalar(N),F.distance=w,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[y]=F;let B=I.shadow;if(I.map&&(n.spotLightMap[u]=I.map,u++,B.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[y]=B.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=C,p++}y++}else if(I.isRectAreaLight){let F=t.get(I);F.color.copy(k).multiplyScalar(N),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=F,_++}else if(I.isPointLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let B=I.shadow,G=e.get(I);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,G.shadowCameraNear=B.camera.near,G.shadowCameraFar=B.camera.far,n.pointShadow[d]=G,n.pointShadowMap[d]=C,n.pointShadowMatrix[d]=I.shadow.matrix,v++}n.point[d]=F,d++}else if(I.isHemisphereLight){let F=t.get(I);F.skyColor.copy(I.color).multiplyScalar(N),F.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[S]=F,S++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=o,n.ambient[1]=x,n.ambient[2]=f;let A=n.hash;(A.sunLength!==g||A.directionalLength!==m||A.pointLength!==d||A.spotLength!==y||A.rectAreaLength!==_||A.hemiLength!==S||A.numSunShadows!==M||A.numDirectionalShadows!==b||A.numPointShadows!==v||A.numSpotShadows!==p||A.numSpotMaps!==u)&&(n.sun.length=g,n.directional.length=m,n.spot.length=y,n.rectArea.length=_,n.point.length=d,n.hemi.length=S,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+u-L,n.spotLightMap.length=u,n.numSpotLightShadowsWithMaps=L,A.sunLength=g,A.directionalLength=m,A.pointLength=d,A.spotLength=y,A.rectAreaLength=_,A.hemiLength=S,A.numSunShadows=M,A.numDirectionalShadows=b,A.numPointShadows=v,A.numSpotShadows=p,A.numSpotMaps=u,n.version=Bx++)}function c(h,o){let x=0,f=0,g=0,M=0,T=0,m=0,d=o.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){let S=h[y];if(S.isSunLight){let b=n.sun[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(d),x++}else if(S.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),f++}else if(S.isSpotLight){let b=n.spot[M];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),M++}else if(S.isRectAreaLight){let b=n.rectArea[T];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(d),a.identity(),r.copy(S.matrixWorld),r.premultiply(d),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),T++}else if(S.isPointLight){let b=n.point[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(d),g++}else if(S.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:n}}function fd(i){let t=new kx(i),e=[],n=[],s=[];function r(x){o.camera=x,e.length=0,n.length=0,s.length=0}function a(x){x.isLightProbeGrid?s.push(x):e.push(x)}function l(x){n.push(x)}function c(){t.setup(e),s.sort((x,f)=>x.priority-f.priority||x.id-f.id)}function h(x){t.setupView(e,x)}let o={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:o,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function Hx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new fd(i),t.set(s,[l])):r>=a.length?(l=new fd(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,Wx=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Xx=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],pd=new ue,va=new J,oh=new J;function qx(i,t,e){let n=new as,s=new St,r=new St,a=new He,l=new wo,c=new Ao,h={},o=e.maxTextureSize,x={[wi]:an,[an]:wi,[Ve]:Ve},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Vx,fragmentShader:Gx}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let M=new Oe;M.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Te(M,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let d=this.type;this.render=function(v,p,u){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===ou&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ca);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Rs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=d!==this.type;I&&p.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(N=>N.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,N=v.length;k<N;k++){let w=v[k],C=w.shadow;if(C===void 0){te("WebGLShadowMap:",w,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let F=C.getFrameExtents();s.multiply(F),r.copy(C.mapSize),(s.x>o||s.y>o)&&(s.x>o&&(r.x=Math.floor(o/F.x),s.x=r.x*F.x,C.mapSize.x=r.x),s.y>o&&(r.y=Math.floor(o/F.y),s.y=r.y*F.y,C.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=B,C.map===null||I===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===hr){if(w.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Pn(s.x,s.y,{format:us,type:Vn,minFilter:Je,magFilter:Je,generateMipmaps:!1}),C.map.texture.name=w.name+".shadowMap",C.map.depthTexture=new pi(s.x,s.y,Hn),C.map.depthTexture.name=w.name+".shadowMapDepth",C.map.depthTexture.format=bi,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=ke,C.map.depthTexture.magFilter=ke}else w.isPointLight?(C.map=new Ma(s.x),C.map.depthTexture=new Xr(s.x,kn)):(C.map=new Pn(s.x,s.y),C.map.depthTexture=new pi(s.x,s.y,kn)),C.map.depthTexture.name=w.name+".shadowMap",C.map.depthTexture.format=bi,this.type===ca?(C.map.depthTexture.compareFunction=B?$c:_a,C.map.depthTexture.minFilter=Je,C.map.depthTexture.magFilter=Je):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=ke,C.map.depthTexture.magFilter=ke);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let G=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();w.isPointLight!==!0&&C.updateMatrices(w,u);let V=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:u.layers;for(let ct=0;ct<G;ct++){let mt=C.getCamera(ct);if(w.isPointLight){let X=C.camera,ut=C.matrix,wt=w.distance||X.far;wt!==X.far&&(X.far=wt,X.updateProjectionMatrix()),va.setFromMatrixPosition(w.matrixWorld),X.position.copy(va),oh.copy(X.position),oh.add(Wx[ct]),X.up.copy(Xx[ct]),X.lookAt(oh),X.updateMatrixWorld(),ut.makeTranslation(-va.x,-va.y,-va.z),pd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),C._frustum.setFromProjectionMatrix(pd,X.coordinateSystem,X.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(C.map),i.clear());let X=C.getViewport(ct);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),U.viewport(a)}n=C.getFrustum(ct),S(p,u,mt,w,V,this.type)}C.isPointLightShadow!==!0&&this.type===hr&&y(C,u),C.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(L,A,O)};function y(v,p){let u=t.update(T);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,g.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),v.mapPass===null?v.mapPass=new Pn(s.x,s.y,{format:us,type:Vn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(p,null,u,f,T,null),g.uniforms.shadow_pass.value=v.mapPass.texture,g.uniforms.resolution.value.set(v.map.width,v.map.height),g.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(p,null,u,g,T,null)}function _(v,p,u,L){let A=null,O=u.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(O!==void 0)A=O;else if(A=u.isPointLight===!0?c:l,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let U=A.uuid,I=p.uuid,k=h[U];k===void 0&&(k={},h[U]=k);let N=k[I];N===void 0&&(N=A.clone(),k[I]=N,p.addEventListener("dispose",b)),A=N}if(A.visible=p.visible,A.wireframe=p.wireframe,L===hr?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:x[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,u.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=u}return A}function S(v,p,u,L,A,O){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&O===hr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(u.matrixWorldInverse,v.matrixWorld);let k=t.update(v),N=v.material;if(Array.isArray(N)){let w=k.groups;for(let C=0,F=w.length;C<F;C++){let B=w[C],G=N[B.materialIndex];if(G&&G.visible){let V=_(v,G,L,O);v.onBeforeShadow(i,v,p,u,k,V,B),i.renderBufferDirect(u,null,k,V,v,B),v.onAfterShadow(i,v,p,u,k,V,B)}}}else if(N.visible){let w=_(v,N,L,O);v.onBeforeShadow(i,v,p,u,k,w,null),i.renderBufferDirect(u,null,k,w,v,null),v.onAfterShadow(i,v,p,u,k,w,null)}}let I=v.children;for(let k=0,N=I.length;k<N;k++)S(I[k],p,u,L,A,O)}function b(v){v.target.removeEventListener("dispose",b);for(let u in h){let L=h[u],A=v.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function Yx(i,t){function e(){let W=!1,et=new He,it=null,pt=new He(0,0,0,0);return{setMask:function(It){it!==It&&!W&&(i.colorMask(It,It,It,It),it=It)},setLocked:function(It){W=It},setClear:function(It,Dt,Jt,ht,ie){ie===!0&&(It*=ht,Dt*=ht,Jt*=ht),et.set(It,Dt,Jt,ht),pt.equals(et)===!1&&(i.clearColor(It,Dt,Jt,ht),pt.copy(et))},reset:function(){W=!1,it=null,pt.set(-1,0,0,0)}}}function n(){let W=!1,et=!1,it=null,pt=null,It=null;return{setReversed:function(Dt){if(et!==Dt){let Jt=t.get("EXT_clip_control");Dt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),et=Dt;let ht=It;It=null,this.setClear(ht)}},getReversed:function(){return et},setTest:function(Dt){Dt?gt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(Dt){it!==Dt&&!W&&(i.depthMask(Dt),it=Dt)},setFunc:function(Dt){if(et&&(Dt=zu[Dt]),pt!==Dt){switch(Dt){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case ro:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Dt}},setLocked:function(Dt){W=Dt},setClear:function(Dt){It!==Dt&&(It=Dt,et&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){W=!1,it=null,pt=null,It=null,et=!1}}}function s(){let W=!1,et=null,it=null,pt=null,It=null,Dt=null,Jt=null,ht=null,ie=null;return{setTest:function(Gt){W||(Gt?gt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Gt){et!==Gt&&!W&&(i.stencilMask(Gt),et=Gt)},setFunc:function(Gt,_t,oe){(it!==Gt||pt!==_t||It!==oe)&&(i.stencilFunc(Gt,_t,oe),it=Gt,pt=_t,It=oe)},setOp:function(Gt,_t,oe){(Dt!==Gt||Jt!==_t||ht!==oe)&&(i.stencilOp(Gt,_t,oe),Dt=Gt,Jt=_t,ht=oe)},setLocked:function(Gt){W=Gt},setClear:function(Gt){ie!==Gt&&(i.clearStencil(Gt),ie=Gt)},reset:function(){W=!1,et=null,it=null,pt=null,It=null,Dt=null,Jt=null,ht=null,ie=null}}}let r=new e,a=new n,l=new s,c={},h=new WeakMap,o={},x={},f={},g=new WeakMap,M=[],T=null,m=!1,d=null,y=null,_=null,S=null,b=null,v=null,p=null,u=new ee(0,0,0),L=0,A=!1,O=null,U=null,I=null,k=null,N=null,w=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,F=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(B)[1]),C=F>=1):B.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),C=F>=2);let G=null,V={},ct=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),X=new He().fromArray(ct),ut=new He().fromArray(mt);function wt(W,et,it,pt){let It=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(W,Dt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<it;Jt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(et+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Dt}let Bt={};Bt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),gt(i.DEPTH_TEST),a.setFunc(er),At(!1),ne(Cc),gt(i.CULL_FACE),xt(Rs);function gt(W){o[W]!==!0&&(i.enable(W),o[W]=!0)}function Lt(W){o[W]!==!1&&(i.disable(W),o[W]=!1)}function Pe(W,et){return W===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===et&&f[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),f[i.DRAW_FRAMEBUFFER]=et,f[i.READ_FRAMEBUFFER]=et,!0):f[W]===et?!1:(i.bindFramebuffer(W,et),f[W]=et,!0)}function Ht(W){return W===i.FRAMEBUFFER&&(W=i.DRAW_FRAMEBUFFER),f[W]||null}function se(W,et){let it=M,pt=!1;if(W){it=g.get(et),it===void 0&&(it=[],g.set(et,it));let It=W.textures;if(it.length!==It.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,Jt=It.length;Dt<Jt;Dt++)it[Dt]=i.COLOR_ATTACHMENT0+Dt;it.length=It.length,pt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,pt=!0);pt&&i.drawBuffers(it)}function ce(W){return T!==W?(i.useProgram(W),T=W,!0):!1}let ot={[Cs]:i.FUNC_ADD,[lu]:i.FUNC_SUBTRACT,[cu]:i.FUNC_REVERSE_SUBTRACT};ot[hu]=i.MIN,ot[uu]=i.MAX;let Et={[du]:i.ZERO,[Vo]:i.ONE,[fu]:i.SRC_COLOR,[Dc]:i.SRC_ALPHA,[vu]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[mu]:i.DST_ALPHA,[pu]:i.ONE_MINUS_SRC_COLOR,[ha]:i.ONE_MINUS_SRC_ALPHA,[_u]:i.ONE_MINUS_DST_COLOR,[gu]:i.ONE_MINUS_DST_ALPHA,[yu]:i.CONSTANT_COLOR,[Mu]:i.ONE_MINUS_CONSTANT_COLOR,[Su]:i.CONSTANT_ALPHA,[bu]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(W,et,it,pt,It,Dt,Jt,ht,ie,Gt){if(W===Rs){m===!0&&(Lt(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),W!==Ho){if(W!==d||Gt!==A){if((y!==Cs||b!==Cs)&&(i.blendEquation(i.FUNC_ADD),y=Cs,b=Cs),Gt)switch(W){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",W);break}else switch(W){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",W);break}_=null,S=null,v=null,p=null,u.set(0,0,0),L=0,d=W,A=Gt}return}It=It||et,Dt=Dt||it,Jt=Jt||pt,(et!==y||It!==b)&&(i.blendEquationSeparate(ot[et],ot[It]),y=et,b=It),(it!==_||pt!==S||Dt!==v||Jt!==p)&&(i.blendFuncSeparate(Et[it],Et[pt],Et[Dt],Et[Jt]),_=it,S=pt,v=Dt,p=Jt),(ht.equals(u)===!1||ie!==L)&&(i.blendColor(ht.r,ht.g,ht.b,ie),u.copy(ht),L=ie),d=W,A=!1}function Rt(W,et){W.side===Ve?Lt(i.CULL_FACE):gt(i.CULL_FACE);let it=W.side===an;et&&(it=!it),At(it),W.blending===ur&&W.transparent===!1?xt(Rs):xt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let pt=W.stencilWrite;l.setTest(pt),pt&&(l.setMask(W.stencilWriteMask),l.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),l.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),fe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(W){O!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),O=W)}function ne(W){W!==ru?(gt(i.CULL_FACE),W!==U&&(W===Cc?i.cullFace(i.BACK):W===au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),U=W}function qt(W){W!==I&&(C&&i.lineWidth(W),I=W)}function fe(W,et,it){W?(gt(i.POLYGON_OFFSET_FILL),(k!==et||N!==it)&&(k=et,N=it,a.getReversed()&&(et=-et,it=-it),i.polygonOffset(et,it))):Lt(i.POLYGON_OFFSET_FILL)}function ve(W){W?gt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function be(W){W===void 0&&(W=i.TEXTURE0+w-1),G!==W&&(i.activeTexture(W),G=W)}function Y(W,et,it){it===void 0&&(G===null?it=i.TEXTURE0+w-1:it=G);let pt=V[it];pt===void 0&&(pt={type:void 0,texture:void 0},V[it]=pt),(pt.type!==W||pt.texture!==et)&&(G!==it&&(i.activeTexture(it),G=it),i.bindTexture(W,et||Bt[W]),pt.type=W,pt.texture=et)}function Me(){let W=V[G];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(W){jt("WebGLState:",W)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(W){jt("WebGLState:",W)}}function yt(){try{i.texSubImage2D(...arguments)}catch(W){jt("WebGLState:",W)}}function he(){try{i.texSubImage3D(...arguments)}catch(W){jt("WebGLState:",W)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(W){jt("WebGLState:",W)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){jt("WebGLState:",W)}}function z(){try{i.texStorage2D(...arguments)}catch(W){jt("WebGLState:",W)}}function R(){try{i.texStorage3D(...arguments)}catch(W){jt("WebGLState:",W)}}function K(){try{i.texImage2D(...arguments)}catch(W){jt("WebGLState:",W)}}function dt(){try{i.texImage3D(...arguments)}catch(W){jt("WebGLState:",W)}}function lt(W){return x[W]!==void 0?x[W]:i.getParameter(W)}function vt(W,et){x[W]!==et&&(i.pixelStorei(W,et),x[W]=et)}function Tt(W){X.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),X.copy(W))}function rt(W){ut.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),ut.copy(W))}function st(W,et){let it=h.get(et);it===void 0&&(it=new WeakMap,h.set(et,it));let pt=it.get(W);pt===void 0&&(pt=i.getUniformBlockIndex(et,W.name),i.uniformBlockBinding(et,pt,pt),it.set(W,pt))}function Mt(W,et,it){let It=h.get(et).get(W);c[It]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,it),c[It]=it)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},x={},G=null,V={},f={},c={},g=new WeakMap,M=[],T=null,m=!1,d=null,y=null,_=null,S=null,b=null,v=null,p=null,u=new ee(0,0,0),L=0,A=!1,O=null,U=null,I=null,k=null,N=null,X.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:gt,disable:Lt,bindFramebuffer:Pe,getBoundFramebuffer:Ht,drawBuffers:se,useProgram:ce,setBlending:xt,setMaterial:Rt,setFlipSided:At,setCullFace:ne,setLineWidth:qt,setPolygonOffset:fe,setScissorTest:ve,activeTexture:be,bindTexture:Y,unbindTexture:Me,compressedTexImage2D:pe,compressedTexImage3D:we,texImage2D:K,texImage3D:dt,pixelStorei:vt,getParameter:lt,updateUBOMapping:st,uniformBlockBinding:Mt,texStorage2D:z,texStorage3D:R,texSubImage2D:yt,texSubImage3D:he,compressedTexSubImage2D:$t,compressedTexSubImage3D:Kt,scissor:Tt,viewport:rt,reset:zt}}function Zx(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new St,o=new WeakMap,x=new Set,f,g=new WeakMap,M=new Set,T=new FinalizationRegistry(z=>M.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(z,R){return m?new OffscreenCanvas(z,R):zr("canvas")}function y(z,R,K){let dt=1,lt=Kt(z);if((lt.width>K||lt.height>K)&&(dt=K/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let vt=Math.floor(dt*lt.width),Tt=Math.floor(dt*lt.height);f===void 0&&(f=d(vt,Tt));let rt=R?d(vt,Tt):f;return rt.width=vt,rt.height=Tt,rt.getContext("2d").drawImage(z,0,0,vt,Tt),te("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+vt+"x"+Tt+")."),rt}else return"data"in z&&te("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),z;return z}function _(z){return z.type===Hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function S(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(z,R,K,dt,lt,vt=!1){if(z!==null){if(i[z]!==void 0)return i[z];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Tt;dt&&(Tt=t.get("EXT_texture_norm16"),Tt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=R;if(R===i.RED&&(K===i.FLOAT&&(rt=i.R32F),K===i.HALF_FLOAT&&(rt=i.R16F),K===i.UNSIGNED_BYTE&&(rt=i.R8),K===i.UNSIGNED_SHORT&&Tt&&(rt=Tt.R16_EXT),K===i.SHORT&&Tt&&(rt=Tt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.R8UI),K===i.UNSIGNED_SHORT&&(rt=i.R16UI),K===i.UNSIGNED_INT&&(rt=i.R32UI),K===i.BYTE&&(rt=i.R8I),K===i.SHORT&&(rt=i.R16I),K===i.INT&&(rt=i.R32I)),R===i.RG&&(K===i.FLOAT&&(rt=i.RG32F),K===i.HALF_FLOAT&&(rt=i.RG16F),K===i.UNSIGNED_BYTE&&(rt=i.RG8),K===i.UNSIGNED_SHORT&&Tt&&(rt=Tt.RG16_EXT),K===i.SHORT&&Tt&&(rt=Tt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RG8UI),K===i.UNSIGNED_SHORT&&(rt=i.RG16UI),K===i.UNSIGNED_INT&&(rt=i.RG32UI),K===i.BYTE&&(rt=i.RG8I),K===i.SHORT&&(rt=i.RG16I),K===i.INT&&(rt=i.RG32I)),R===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),K===i.UNSIGNED_INT&&(rt=i.RGB32UI),K===i.BYTE&&(rt=i.RGB8I),K===i.SHORT&&(rt=i.RGB16I),K===i.INT&&(rt=i.RGB32I)),R===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),K===i.UNSIGNED_INT&&(rt=i.RGBA32UI),K===i.BYTE&&(rt=i.RGBA8I),K===i.SHORT&&(rt=i.RGBA16I),K===i.INT&&(rt=i.RGBA32I)),R===i.RGB&&(K===i.UNSIGNED_SHORT&&Tt&&(rt=Tt.RGB16_EXT),K===i.SHORT&&Tt&&(rt=Tt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),R===i.RGBA){let st=vt?Br:Se.getTransfer(lt);K===i.FLOAT&&(rt=i.RGBA32F),K===i.HALF_FLOAT&&(rt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(rt=st===Ne?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Tt&&(rt=Tt.RGBA16_EXT),K===i.SHORT&&Tt&&(rt=Tt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function p(z,R){let K;return z?R===null||R===kn||R===Is?K=i.DEPTH24_STENCIL8:R===Hn?K=i.DEPTH32F_STENCIL8:R===dr&&(K=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===kn||R===Is?K=i.DEPTH_COMPONENT24:R===Hn?K=i.DEPTH_COMPONENT32F:R===dr&&(K=i.DEPTH_COMPONENT16),K}function u(z,R){return _(z)===!0||z.isFramebufferTexture&&z.minFilter!==ke&&z.minFilter!==Je?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function L(z){let R=new WeakRef(z);n.get(z).__ref=R,M.add(R),T.register(z,R,R)}function A(z){let R=n.get(z).__ref;R!==void 0&&(M.delete(R),T.unregister(R))}function O(z){I(z.target)}function U(z){k(z.target)}function I(z){z.removeEventListener("dispose",O),A(z),w(z),z.isVideoTexture&&o.delete(z),z.isHTMLTexture&&x.delete(z)}function k(z){z.removeEventListener("dispose",U),A(z),F(z)}function N(){for(let z of M){let R=z.deref();R!==void 0&&(R.isRenderTarget===!0?k(R):I(R))}M.clear(),x.clear()}function w(z){let R=n.get(z);if(R.__webglInit===void 0)return;let K=z.source,dt=g.get(K);if(dt){let lt=dt[R.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&C(z),Object.keys(dt).length===0&&g.delete(K)}n.remove(z)}function C(z){let R=n.get(z);i.deleteTexture(R.__webglTexture);let K=z.source,dt=g.get(K);delete dt[R.__cacheKey],a.memory.textures--}function F(z){let R=n.get(z);R.__depthDisposeCallback&&R.__depthDisposeCallback();let K=z.depthTexture;if(K&&K.renderTarget===z&&I(K),z.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(R.__webglFramebuffer[lt]))for(let vt=0;vt<R.__webglFramebuffer[lt].length;vt++)i.deleteFramebuffer(R.__webglFramebuffer[lt][vt]);else i.deleteFramebuffer(R.__webglFramebuffer[lt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[lt])}else{if(Array.isArray(R.__webglFramebuffer))for(let lt=0;lt<R.__webglFramebuffer.length;lt++)i.deleteFramebuffer(R.__webglFramebuffer[lt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let lt=0;lt<R.__webglColorRenderbuffer.length;lt++)R.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[lt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let dt=z.textures;for(let lt=0,vt=dt.length;lt<vt;lt++){let Tt=n.get(dt[lt]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(dt[lt])}n.remove(z)}let B=0;function G(){B=0}function V(){return B}function ct(z){B=z}function mt(){let z=B;return z>=s.maxTextures&&te("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,z}function X(z){let R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.mipmapsAutoUpdate),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function ut(z,R){let K=n.get(z);if(z.isVideoTexture&&he(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&K.__version!==z.version){let dt=z.image;if(dt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(K,z,R);return}}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+R)}function wt(z,R){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){xt(K,z,R);return}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+R)}function Bt(z,R){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){xt(K,z,R);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+R)}function gt(z,R){let K=n.get(z);if(z.version>0&&K.__version!==z.version){Rt(K,z,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+R)}let Lt={[is]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},Pe={[ke]:i.NEAREST,[Go]:i.NEAREST_MIPMAP_NEAREST,[Gc]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[wu]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},Ht={[Pu]:i.NEVER,[Kc]:i.ALWAYS,[Iu]:i.LESS,[_a]:i.LEQUAL,[Lu]:i.EQUAL,[$c]:i.GEQUAL,[Du]:i.GREATER,[Nu]:i.NOTEQUAL};function se(z,R){let K=R.magFilter,dt=R.minFilter;if(R.type===Hn&&R.format!==bi&&R.format!==Ri&&t.has("OES_texture_float_linear")===!1&&((K!==ke||dt!==ke&&dt!==Go)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=ke,dt=dt!==ke&&dt!==Je&&R.mipmaps.length>0?Go:ke),i.texParameteri(z,i.TEXTURE_WRAP_S,Lt[R.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Lt[R.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Lt[R.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Pe[K]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Pe[dt]),R.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Ht[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ke||R.minFilter!==Gc&&R.minFilter!==Ai||R.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ce(z,R){let K=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",O),L(R));let dt=R.source,lt=g.get(dt);lt===void 0&&(lt={},g.set(dt,lt));let vt=X(R);if(vt!==z.__cacheKey){lt[vt]===void 0&&(lt[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),lt[vt].usedTimes++;let Tt=lt[z.__cacheKey];Tt!==void 0&&(lt[z.__cacheKey].usedTimes--,Tt.usedTimes===0&&C(R)),z.__cacheKey=vt,z.__webglTexture=lt[vt].texture}return K}function ot(z,R,K){return Math.floor(Math.floor(z/K)/R)}function Et(z,R,K,dt){let vt=z.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,K,dt,R.data);else{vt.sort((zt,W)=>zt.start-W.start);let Tt=0;for(let zt=1;zt<vt.length;zt++){let W=vt[Tt],et=vt[zt],it=W.start+W.count,pt=ot(et.start,R.width,4),It=ot(W.start,R.width,4);et.start<=it+1&&pt===It&&ot(et.start+et.count-1,R.width,4)===pt?W.count=Math.max(W.count,et.start+et.count-W.start):(++Tt,vt[Tt]=et)}vt.length=Tt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let zt=0,W=vt.length;zt<W;zt++){let et=vt[zt],it=Math.floor(et.start/4),pt=Math.ceil(et.count/4),It=it%R.width,Dt=Math.floor(it/R.width),Jt=pt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,It,Dt,Jt,ht,K,dt,R.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function xt(z,R,K){let dt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(dt=i.TEXTURE_3D);let lt=ce(z,R),vt=R.source;e.bindTexture(dt,z.__webglTexture,i.TEXTURE0+K);let Tt=n.get(vt);if(vt.version!==Tt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ht=Se.getPrimaries(Se.workingColorSpace),ie=R.colorSpace===qi?null:Se.getPrimaries(R.colorSpace),Gt=R.colorSpace===qi||ht===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let st=y(R.image,!1,s.maxTextureSize);st=$t(R,st);let Mt=r.convert(R.format,R.colorSpace),zt=r.convert(R.type),W=v(R.internalFormat,Mt,zt,R.normalized,R.colorSpace,R.isVideoTexture);se(dt,R);let et,it=R.mipmaps,pt=R.isVideoTexture!==!0,It=Tt.__version===void 0||lt===!0,Dt=vt.dataReady,Jt=u(R,st);if(R.isDepthTexture)W=p(R.format===Ri,R.type),It&&(pt?e.texStorage2D(i.TEXTURE_2D,1,W,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,W,st.width,st.height,0,Mt,zt,null));else if(R.isDataTexture)if(it.length>0){pt&&It&&e.texStorage2D(i.TEXTURE_2D,Jt,W,it[0].width,it[0].height);for(let ht=0,ie=it.length;ht<ie;ht++)et=it[ht],pt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,et.width,et.height,Mt,zt,et.data):e.texImage2D(i.TEXTURE_2D,ht,W,et.width,et.height,0,Mt,zt,et.data);R.generateMipmaps=!1}else pt?(It&&e.texStorage2D(i.TEXTURE_2D,Jt,W,st.width,st.height),Dt&&Et(R,st,Mt,zt)):e.texImage2D(i.TEXTURE_2D,0,W,st.width,st.height,0,Mt,zt,st.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){pt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,W,it[0].width,it[0].height,st.depth);for(let ht=0,ie=it.length;ht<ie;ht++)if(et=it[ht],R.format!==Gn)if(Mt!==null)if(pt){if(Dt)if(R.layerUpdates.size>0){let Gt=rh(et.width,et.height,R.format,R.type);for(let _t of R.layerUpdates){let oe=et.data.subarray(_t*Gt/et.data.BYTES_PER_ELEMENT,(_t+1)*Gt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,_t,et.width,et.height,1,Mt,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,et.width,et.height,st.depth,Mt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,W,et.width,et.height,st.depth,0,et.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,et.width,et.height,st.depth,Mt,zt,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,W,et.width,et.height,st.depth,0,Mt,zt,et.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{pt&&It&&e.texStorage2D(i.TEXTURE_2D,Jt,W,it[0].width,it[0].height);for(let ht=0,ie=it.length;ht<ie;ht++)et=it[ht],R.format!==Gn?Mt!==null?pt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,et.width,et.height,Mt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,W,et.width,et.height,0,et.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,et.width,et.height,Mt,zt,et.data):e.texImage2D(i.TEXTURE_2D,ht,W,et.width,et.height,0,Mt,zt,et.data)}else if(R.isDataArrayTexture)if(pt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,W,st.width,st.height,st.depth),Dt)if(R.layerUpdates.size>0){let ht=rh(st.width,st.height,R.format,R.type);for(let ie of R.layerUpdates){let Gt=st.data.subarray(ie*ht/st.data.BYTES_PER_ELEMENT,(ie+1)*ht/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,st.width,st.height,1,Mt,zt,Gt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,zt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,W,st.width,st.height,st.depth,0,Mt,zt,st.data);else if(R.isData3DTexture)pt?(It&&e.texStorage3D(i.TEXTURE_3D,Jt,W,st.width,st.height,st.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,zt,st.data)):e.texImage3D(i.TEXTURE_3D,0,W,st.width,st.height,st.depth,0,Mt,zt,st.data);else if(R.isFramebufferTexture){if(It)if(pt)e.texStorage2D(i.TEXTURE_2D,Jt,W,st.width,st.height);else{let ht=st.width,ie=st.height;for(let Gt=0;Gt<Jt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,W,ht,ie,0,Mt,zt,null),ht>>=1,ie>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ht){ht.appendChild(st),x.add(R),ht.onpaint=oe=>{let Wt=oe.changedElements;for(let Tn of x)Wt.includes(Tn.image)&&(Tn.needsUpdate=!0)},ht.requestPaint();return}let ie;try{ie=ht.getElementImageDefaultSize(st)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;ht.requestPaint();return}let Gt=Math.ceil(ie.width),_t=Math.ceil(ie.height);if(Gt===0||_t===0)return;(It||z.__width!==Gt||z.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=Gt,z.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Gt,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(pt&&It){let ht=Kt(it[0]);e.texStorage2D(i.TEXTURE_2D,Jt,W,ht.width,ht.height)}for(let ht=0,ie=it.length;ht<ie;ht++)et=it[ht],pt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Mt,zt,et):e.texImage2D(i.TEXTURE_2D,ht,W,Mt,zt,et);R.generateMipmaps=!1}else if(pt){if(It){let ht=Kt(st);e.texStorage2D(i.TEXTURE_2D,Jt,W,ht.width,ht.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,zt,st)}else e.texImage2D(i.TEXTURE_2D,0,W,Mt,zt,st);_(R)&&R.mipmapsAutoUpdate===!0&&S(dt),Tt.__version=vt.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Rt(z,R,K){if(R.image.length!==6)return;let dt=ce(z,R),lt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+K);let vt=n.get(lt);if(lt.version!==vt.__version||dt===!0){e.activeTexture(i.TEXTURE0+K);let Tt=Se.getPrimaries(Se.workingColorSpace),rt=R.colorSpace===qi?null:Se.getPrimaries(R.colorSpace),st=R.colorSpace===qi||Tt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Mt=R.isCompressedTexture||R.image[0].isCompressedTexture,zt=R.image[0]&&R.image[0].isDataTexture,W=[];for(let _t=0;_t<6;_t++)!Mt&&!zt?W[_t]=y(R.image[_t],!0,s.maxCubemapSize):W[_t]=zt?R.image[_t].image:R.image[_t],W[_t]=$t(R,W[_t]);let et=W[0],it=r.convert(R.format,R.colorSpace),pt=r.convert(R.type),It=v(R.internalFormat,it,pt,R.normalized,R.colorSpace),Dt=R.isVideoTexture!==!0,Jt=vt.__version===void 0||dt===!0,ht=lt.dataReady,ie=u(R,et);se(i.TEXTURE_CUBE_MAP,R);let Gt;if(R.isDepthTexture){if(It=p(R.format===Ri,R.type),Jt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,et.width,et.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,It,et.width,et.height,0,it,pt,null)}else if(Mt){Dt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,It,et.width,et.height);for(let _t=0;_t<6;_t++){Gt=W[_t].mipmaps;for(let oe=0;oe<Gt.length;oe++){let Wt=Gt[oe];R.format!==Gn?it!==null?Dt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe,0,0,Wt.width,Wt.height,it,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe,It,Wt.width,Wt.height,0,Wt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe,0,0,Wt.width,Wt.height,it,pt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe,It,Wt.width,Wt.height,0,it,pt,Wt.data)}}}else{if(Gt=R.mipmaps,Dt&&Jt){Gt.length>0&&ie++;let _t=Kt(W[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,It,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(zt){Dt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,W[_t].width,W[_t].height,it,pt,W[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,It,W[_t].width,W[_t].height,0,it,pt,W[_t].data);for(let oe=0;oe<Gt.length;oe++){let Tn=Gt[oe].image[_t].image;Dt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe+1,0,0,Tn.width,Tn.height,it,pt,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe+1,It,Tn.width,Tn.height,0,it,pt,Tn.data)}}else{Dt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,it,pt,W[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,It,it,pt,W[_t]);for(let oe=0;oe<Gt.length;oe++){let Wt=Gt[oe];Dt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe+1,0,0,it,pt,Wt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe+1,It,it,pt,Wt.image[_t])}}}_(R)&&R.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),vt.__version=lt.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function At(z,R,K,dt,lt,vt){let Tt=r.convert(K.format,K.colorSpace),rt=r.convert(K.type),st=v(K.internalFormat,Tt,rt,K.normalized,K.colorSpace),Mt=n.get(R),zt=n.get(K);if(zt.__renderTarget=R,!Mt.__hasExternalTextures){let W=Math.max(1,R.width>>vt),et=Math.max(1,R.height>>vt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,vt,st,W,et,R.depth,0,Tt,rt,null):e.texImage2D(lt,vt,st,W,et,0,Tt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),yt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,lt,zt.__webglTexture,0,we(R)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,lt,zt.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(z,R,K){if(i.bindRenderbuffer(i.RENDERBUFFER,z),R.depthBuffer){let dt=R.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,vt=p(R.stencilBuffer,lt),Tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(R),vt,R.width,R.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(R),vt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,vt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,z)}else{let dt=R.textures;for(let lt=0;lt<dt.length;lt++){let vt=dt[lt],Tt=r.convert(vt.format,vt.colorSpace),rt=r.convert(vt.type),st=v(vt.internalFormat,Tt,rt,vt.normalized,vt.colorSpace);yt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(R),st,R.width,R.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(R),st,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,st,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(z,R,K){let dt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(R.depthTexture);lt.__renderTarget=R;let vt=dt?R.depthTexture.image[0]:R.depthTexture.image;(!lt.__webglTexture||vt.width!==R.width||vt.height!==R.height)&&(vt.width=R.width,vt.height=R.height,R.depthTexture.needsUpdate=!0),dt?gt(R.depthTexture,0):ut(R.depthTexture,0);let Tt=lt.__webglTexture,rt=we(R),st=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Mt=R.depthTexture.format===Ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===bi)yt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,st,Tt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,st,Tt,0);else if(R.depthTexture.format===Ri)yt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,st,Tt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,st,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(z){let R=n.get(z),K=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){let dt=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),dt){let lt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),R.__depthDisposeCallback=lt}R.__boundDepthTexture=dt}if(z.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let dt=0;dt<6;dt++)qt(R.__webglFramebuffer[dt],z,dt);else z.texture.mipmaps.length>0?qt(R.__webglFramebuffer[0],z,0):qt(R.__webglFramebuffer,z,0);else if(K){R.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[dt]),R.__webglDepthbuffer[dt]===void 0)R.__webglDepthbuffer[dt]=i.createRenderbuffer(),ne(R.__webglDepthbuffer[dt],z,!1);else{let lt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=R.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,vt)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ne(R.__webglDepthbuffer,z,!1);else{let lt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(z,R,K){let dt=n.get(z);R!==void 0&&At(dt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&fe(z)}function be(z){let R=z.texture,K=n.get(z),dt=n.get(R);z.addEventListener("dispose",U),L(z);let lt=z.textures,vt=z.isWebGLCubeRenderTarget===!0,Tt=lt.length>1;if(Tt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=R.version,a.memory.textures++),vt){K.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0){K.__webglFramebuffer[rt]=[];for(let st=0;st<R.mipmaps.length;st++)K.__webglFramebuffer[rt][st]=i.createFramebuffer()}else K.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){K.__webglFramebuffer=[];for(let rt=0;rt<R.mipmaps.length;rt++)K.__webglFramebuffer[rt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let rt=0,st=lt.length;rt<st;rt++){let Mt=n.get(lt[rt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&yt(z)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let rt=0;rt<lt.length;rt++){let st=lt[rt];K.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[rt]);let Mt=r.convert(st.format,st.colorSpace),zt=r.convert(st.type),W=v(st.internalFormat,Mt,zt,st.normalized,st.colorSpace,z.isXRRenderTarget===!0),et=we(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,W,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,K.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(K.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),se(i.TEXTURE_CUBE_MAP,R);for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)At(K.__webglFramebuffer[rt][st],z,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,st);else At(K.__webglFramebuffer[rt],z,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);_(R)?S(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let rt=0,st=lt.length;rt<st;rt++){let Mt=lt[rt],zt=n.get(Mt),W=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(W=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,zt.__webglTexture),se(W,Mt),At(K.__webglFramebuffer,z,Mt,i.COLOR_ATTACHMENT0+rt,W,0),_(Mt)&&S(W)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(rt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,dt.__webglTexture),se(rt,R),R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)At(K.__webglFramebuffer[st],z,R,i.COLOR_ATTACHMENT0,rt,st);else At(K.__webglFramebuffer,z,R,i.COLOR_ATTACHMENT0,rt,0);_(R)?S(rt):R.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&fe(z)}function Y(z){let R=z.textures;for(let K=0,dt=R.length;K<dt;K++){let lt=R[K];if(_(lt)&&lt.mipmapsAutoUpdate===!0){let vt=b(z),Tt=n.get(lt).__webglTexture;e.bindTexture(vt,Tt),S(vt),e.unbindTexture()}}}let Me=[];function pe(z){if(z.samples>0){if(yt(z)===!1){let R=z.textures,K=z.width,dt=z.height,lt=i.COLOR_BUFFER_BIT,vt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(z),rt=R.length>1;if(rt)for(let Mt=0;Mt<R.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Mt=0;Mt<R.length;Mt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);let zt=n.get(R[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,K,dt,0,0,K,dt,lt,i.NEAREST),c===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+Mt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Me.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Mt=0;Mt<R.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);let zt=n.get(R[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&c){let R=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function we(z){return Math.min(s.maxSamples,z.samples)}function yt(z){let R=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function he(z){let R=a.render.frame;o.get(z)!==R&&(o.set(z,R),z.update())}function $t(z,R){let K=z.colorSpace,dt=z.format,lt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||K!==Or&&K!==qi&&(Se.getTransfer(K)===Ne?(dt!==Gn||lt!==Nn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",K)),R}function Kt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=mt,this.resetTextureUnits=G,this.getTextureUnits=V,this.setTextureUnits=ct,this.setTexture2D=ut,this.setTexture2DArray=wt,this.setTexture3D=Bt,this.setTextureCube=gt,this.rebindTextures=ve,this.setupRenderTarget=be,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=At,this.useMultisampledRTT=yt,this.dispose=N}function Jx(i,t){function e(n,s=qi){let r,a=Se.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wc)return i.BYTE;if(n===Xc)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Zc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===Gn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ri)return i.DEPTH_STENCIL;if(n===Yo)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===us)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===da||n===fa||n===pa||n===ma)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===Qo||n===jo||n===tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===ga||n===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===nl)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return r.COMPRESSED_R11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return r.COMPRESSED_RG11_EAC;if(n===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===Sl||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Tl||n===xa||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:$x,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,h=null,o=null,x=null,f=null,g=null,M=null,T=typeof XRWebGLBinding<"u",m=new mh,d={},y=e.getContextAttributes(),_=null,S=null,b=[],v=[],p=new St,u=null,L=null,A=new Cn;A.viewport=new He;let O=new Cn;O.viewport=new He;let U=[A,O],I=new ko,k=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ut=b[X];return ut===void 0&&(ut=new rr,b[X]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(X){let ut=b[X];return ut===void 0&&(ut=new rr,b[X]=ut),ut.getGripSpace()},this.getHand=function(X){let ut=b[X];return ut===void 0&&(ut=new rr,b[X]=ut),ut.getHandSpace()};function w(X){let ut=v.indexOf(X.inputSource);if(ut===-1)return;let wt=b[ut];wt!==void 0&&(wt.update(X.inputSource,X.frame,h||a),wt.dispatchEvent({type:X.type,data:X.inputSource}))}function C(){s.removeEventListener("select",w),s.removeEventListener("selectstart",w),s.removeEventListener("selectend",w),s.removeEventListener("squeeze",w),s.removeEventListener("squeezestart",w),s.removeEventListener("squeezeend",w),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",F);for(let X=0;X<b.length;X++){let ut=v[X];ut!==null&&(v[X]=null,b[X].disconnect(ut))}k=null,N=null,m.reset();for(let X in d)delete d[X];if(t.setRenderTarget(_),g=null,f=null,x=null,s=null,S=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(u),t.setSize(p.width,p.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return x===null&&T&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",w),s.addEventListener("selectstart",w),s.addEventListener("selectend",w),s.addEventListener("squeeze",w),s.addEventListener("squeezestart",w),s.addEventListener("squeezeend",w),s.addEventListener("end",C),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await e.makeXRCompatible(),u=t.getPixelRatio(),t.getSize(p),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Bt=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?Ri:bi,Bt=y.stencil?Is:kn);let Lt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};x=this.getBinding(),f=x.createProjectionLayer(Lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Pn(f.textureWidth,f.textureHeight,{format:Gn,type:Nn,depthTexture:new pi(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new Pn(g.framebufferWidth,g.framebufferHeight,{format:Gn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(l),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(X){for(let ut=0;ut<X.removed.length;ut++){let wt=X.removed[ut],Bt=v.indexOf(wt);Bt>=0&&(v[Bt]=null,b[Bt].disconnect(wt))}for(let ut=0;ut<X.added.length;ut++){let wt=X.added[ut],Bt=v.indexOf(wt);if(Bt===-1){for(let Lt=0;Lt<b.length;Lt++)if(Lt>=v.length){v.push(wt),Bt=Lt;break}else if(v[Lt]===null){v[Lt]=wt,Bt=Lt;break}if(Bt===-1)break}let gt=b[Bt];gt&&gt.connect(wt)}}function B(X,ut){ut===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ut.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ut=X.near,wt=X.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),I.near=O.near=A.near=ut,I.far=O.far=A.far=wt,(k!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,N=I.far),I.layers.mask=X.layers.mask|6,A.layers.mask=I.layers.mask&-5,O.layers.mask=I.layers.mask&-3;let Bt=X.parent,gt=I.cameras;B(I,Bt);for(let Lt=0;Lt<gt.length;Lt++)B(gt[Lt],Bt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),G(X,I,Bt)};function G(X,ut,wt){wt===null?X.matrix.copy(ut.matrixWorld):(X.matrix.copy(wt.matrixWorld),X.matrix.invert(),X.matrix.multiply(ut.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ut.projectionMatrix),X.projectionMatrixInverse.copy(ut.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=uo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(X){return d[X]};let V=null;function ct(X,ut){if(o=ut.getViewerPose(h||a),M=ut,o!==null){let wt=o.views;g!==null&&(t.setRenderTargetFramebuffer(S,g.framebuffer),t.setRenderTarget(S));let Bt=!1;wt.length!==I.cameras.length&&(I.cameras.length=0,Bt=!0);for(let Ht=0;Ht<wt.length;Ht++){let se=wt[Ht],ce=null;if(g!==null)ce=g.getViewport(se);else{let Et=x.getViewSubImage(f,se);ce=Et.viewport,Ht===0&&(t.setRenderTargetTextures(S,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(S))}let ot=U[Ht];ot===void 0&&(ot=new Cn,ot.layers.enable(Ht),ot.viewport=new He,U[Ht]=ot),ot.matrix.fromArray(se.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(se.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ce.x,ce.y,ce.width,ce.height),Ht===0&&(I.matrix.copy(ot.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Bt===!0&&I.cameras.push(ot)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){x=n.getBinding();let Ht=x.getDepthInformation(wt[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,s.renderState)}if(gt&&gt.includes("camera-access")&&T){t.state.unbindTexture(),x=n.getBinding();for(let Ht=0;Ht<wt.length;Ht++){let se=wt[Ht].camera;if(se){let ce=d[se];ce||(ce=new qr,d[se]=ce);let ot=x.getCameraImage(se);ce.sourceTexture=ot}}}}for(let wt=0;wt<b.length;wt++){let Bt=v[wt],gt=b[wt];Bt!==null&&gt!==void 0&&gt.update(Bt,ut,h||a)}V&&V(X,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),M=null}let mt=new md;mt.setAnimationLoop(ct),this.setAnimationLoop=function(X){V=X},this.dispose=function(){}}},Qx=new ue,Td=new ae;Td.set(-1,0,0,0,1,0,0,0,1);function jx(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,nh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,_,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),x(m,d)):d.isMeshPhongMaterial?(r(m,d),o(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&g(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),M(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),T(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&l(m,d)):d.isPointsMaterial?c(m,d,y,_):d.isSpriteMaterial?h(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===an&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===an&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),_=y.envMap,S=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Td),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function l(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function o(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function x(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function g(m,d,y){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===an&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function M(m,d){d.matcap&&(m.matcap.value=d.matcap)}function T(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t_(i,t,e,n){let s={},r={};function a(y,_){let S=_.program;n.uniformBlockBinding(y,S,s[y.id])}function l(y,_){let S=s[y.id];S===void 0&&(M(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(y,b);let v=t.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function c(y){let _=i.createBuffer(),S=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function h(y){let _=s[y.id],S=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let v=0,p=S.length;v<p;v++){let u=S[v];if(Array.isArray(u))for(let L=0,A=u.length;L<A;L++)o(u[L],v,L,b);else o(u,v,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function o(y,_,S,b){if(f(y,_,S,b)===!0){let v=y.__offset,p=y.value;if(Array.isArray(p)){let u=0;for(let L=0;L<p.length;L++){let A=p[L],O=T(A,!0);x(A,y.__data,u),u+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else x(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function x(y,_,S){typeof y=="number"||typeof y=="boolean"?_[S]=y:y.isMatrix3?(_[S]=y.elements[0],_[S+1]=y.elements[1],_[S+2]=y.elements[2],_[S+3]=0,_[S+4]=y.elements[3],_[S+5]=y.elements[4],_[S+6]=y.elements[5],_[S+7]=0,_[S+8]=y.elements[6],_[S+9]=y.elements[7],_[S+10]=y.elements[8],_[S+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-S),S):y.toArray(_,S)}function f(y,_,S,b){let v=y.value,p=_+"_"+S;if(Array.isArray(v)){b[p]===void 0&&(b[p]=[]);let u=b[p],L=!1;for(let A=0;A<v.length;A++)g(v[A],u,A)===!0&&(L=!0);return L}return g(v,b,p)}function g(y,_,S){if(_[S]===void 0)return typeof y=="number"||typeof y=="boolean"?_[S]=y:ArrayBuffer.isView(y)?_[S]=y.slice():_[S]=y.clone(),!0;{let b=_[S];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return _[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function M(y){let _=y.uniforms,S=0,b=16;for(let p=0,u=_.length;p<u;p++){let L=Array.isArray(_[p])?_[p]:[_[p]];for(let A=0,O=L.length;A<O;A++){let U=L[A],I=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(_[p])||Array.isArray(U.value),N=S;for(let C=0,F=I.length;C<F;C++){let B=I[C],G=T(B,k),V=S%b,ct=V%G.boundary,mt=V+ct;S+=ct,mt!==0&&b-mt<G.storage&&(S+=b-mt),C===0&&(N=S),S+=G.storage}let w=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new w((S-N)/Float32Array.BYTES_PER_ELEMENT),U.__offset=N}}let v=S%b;return v>0&&(S+=b-v),y.__size=S,y.__cache={},this}function T(y,_){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):te("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let _=y.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:d}}var e_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function n_(){return Pi===null&&(Pi=new Es(e_,16,16,us,Vn),Pi.name="DFG_LUT",Pi.minFilter=Je,Pi.magFilter=Je,Pi.wrapS=Mi,Pi.wrapT=Mi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Dl=class{constructor(t={}){let{canvas:e=Fu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:o="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:f=!1,outputBufferType:g=Nn}=t;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=a;let T=g,m=new Set([$o,Jo,Zo]),d=new Set([Nn,kn,dr,Is,Xo,qo]),y=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,v=null,p=[],u=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,O=!1,U=null,I=null,k=null,N=null;this._outputColorSpace=tn;let w=0,C=0,F=null,B=-1,G=null,V=new He,ct=new He,mt=null,X=new ee(0),ut=0,wt=e.width,Bt=e.height,gt=1,Lt=null,Pe=null,Ht=new He(0,0,wt,Bt),se=new He(0,0,wt,Bt),ce=!1,ot=new as,Et=new xo,xt=!1,Rt=!1,At=new ue,ne=new J,qt=new He,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function be(){return F===null?gt:1}let Y=n;function Me(P,q){return e.getContext(P,q)}let pe,we,yt,he,$t,Kt,z,R,K,dt,lt,vt,Tt,rt,st,Mt,zt,W,et,it,pt,It,Dt;try{let P={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:o,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),Y===null){let q="webgl2";if(Y=Me(q,P),Y===null)throw Me(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(P){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),jt("WebGLRenderer: "+P.message),P}function Jt(){pe=new fg(Y),pe.init(),pt=new Jx(Y,pe),we=new ng(Y,pe,t,pt),yt=new Yx(Y,pe),we.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),I=Y.createFramebuffer(),k=Y.createFramebuffer(),N=Y.createFramebuffer(),he=new gg(Y),$t=new Dx,Kt=new Zx(Y,pe,yt,$t,we,pt,he),z=new dg(A),R=new mp(Y),It=new tg(Y,R),K=new pg(Y,R,he,It),dt=new _g(Y,K,R,It,he),W=new xg(Y,we,Kt),st=new ig($t),lt=new Lx(A,z,pe,we,It,st),vt=new jx(A,$t),Tt=new Ux,rt=new Hx(pe),zt=new j0(A,z,yt,dt,M,c),Mt=new qx(A,dt,we),Dt=new t_(Y,he,we,yt),et=new eg(Y,pe,he),it=new mg(Y,pe,he),he.programs=lt.programs,A.capabilities=we,A.extensions=pe,A.properties=$t,A.renderLists=Tt,A.shadowMap=Mt,A.state=yt,A.info=he}T!==Nn&&(L=new yg(T,e.width,e.height,l,s,r));let ht=new gh(A,Y);this.xr=ht,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let P=pe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=pe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(P){P===void 0||P===gt||(gt=P,this.setSize(wt,Bt,!1))},this.getSize=function(P){return P.set(wt,Bt)},this.setSize=function(P,q,tt=!0){if(ht.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=P,Bt=q,e.width=Math.floor(P*gt),e.height=Math.floor(q*gt),tt===!0&&(e.style.width=P+"px",e.style.height=q+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(wt*gt,Bt*gt).floor()},this.setDrawingBufferSize=function(P,q,tt){wt=P,Bt=q,gt=tt,e.width=Math.floor(P*tt),e.height=Math.floor(q*tt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,q)},this.setEffects=function(P){if(T===Nn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let q=0;q<P.length;q++)if(P[q].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(V)},this.getViewport=function(P){return P.copy(Ht)},this.setViewport=function(P,q,tt,$){P.isVector4?Ht.set(P.x,P.y,P.z,P.w):Ht.set(P,q,tt,$),yt.viewport(V.copy(Ht).multiplyScalar(be()).round())},this.getScissor=function(P){return P.copy(se)},this.setScissor=function(P,q,tt,$){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,q,tt,$),yt.scissor(ct.copy(se).multiplyScalar(be()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(P){yt.setScissorTest(ce=P)},this.setOpaqueSort=function(P){Lt=P},this.setTransparentSort=function(P){Pe=P},this.getClearColor=function(P){return P.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,tt=!0){let $=0;if(P){let Q=!1;if(F!==null){let bt=F.texture.format;Q=m.has(bt)}if(Q){let bt=F.texture.type,kt=d.has(bt),Ct=zt.getClearColor(),Pt=zt.getClearAlpha(),Xt=Ct.r,Qt=Ct.g,me=Ct.b;kt?(y[0]=Xt,y[1]=Qt,y[2]=me,y[3]=Pt,Y.clearBufferuiv(Y.COLOR,0,y)):(_[0]=Xt,_[1]=Qt,_[2]=me,_[3]=Pt,Y.clearBufferiv(Y.COLOR,0,_))}else $|=Y.COLOR_BUFFER_BIT}q&&($|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&($|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&Y.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),U=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),L!==null&&L.dispose(),zt.dispose(),Tt.dispose(),rt.dispose(),Kt.dispose(),$t.dispose(),z.dispose(),dt.dispose(),K.dispose(),It.dispose(),Dt.dispose(),lt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Sr),ht.removeEventListener("sessionend",Fi),Jn.stop()};function ie(P){P.preventDefault(),jc("WebGLRenderer: Context Lost."),O=!0}function Gt(){jc("WebGLRenderer: Context Restored."),O=!1;let P=he.autoReset,q=Mt.enabled,tt=Mt.autoUpdate,$=Mt.needsUpdate,Q=Mt.type;Jt(),he.autoReset=P,Mt.enabled=q,Mt.autoUpdate=tt,Mt.needsUpdate=$,Mt.type=Q}function _t(P){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function oe(P){let q=P.target;q.removeEventListener("dispose",oe),Wt(q)}function Wt(P){Tn(P),$t.remove(P)}function Tn(P){let q=$t.get(P).programs;q!==void 0&&(q.forEach(function(tt){lt.releaseProgram(tt)}),(P.isShaderMaterial||P.isNodeMaterial)&&lt.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,tt,$,Q,bt){q===null&&(q=fe);let kt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ct=Er(P,q,tt,$,Q);yt.setMaterial($,kt);let Pt=tt.index,Xt=1;if($.wireframe===!0){if(Pt=K.getWireframeAttribute(tt),Pt===void 0)return;Xt=2}let Qt=tt.drawRange,me=tt.attributes.position,E=Qt.start*Xt,D=(Qt.start+Qt.count)*Xt;bt!==null&&(E=Math.max(E,bt.start*Xt),D=Math.min(D,(bt.start+bt.count)*Xt)),Pt!==null?(E=Math.max(E,0),D=Math.min(D,Pt.count)):me!=null&&(E=Math.max(E,0),D=Math.min(D,me.count));let j=D-E;if(j<0||j===1/0)return;It.setup(Q,$,Ct,tt,Pt);let nt,ft=et;if(Pt!==null&&(nt=R.get(Pt),ft=it,ft.setIndex(nt)),Q.isMesh)$.wireframe===!0?(yt.setLineWidth($.wireframeLinewidth*be()),ft.setMode(Y.LINES)):ft.setMode(Y.TRIANGLES);else if(Q.isLine){let Zt=$.linewidth;Zt===void 0&&(Zt=1),yt.setLineWidth(Zt*be()),Q.isLineSegments?ft.setMode(Y.LINES):Q.isLineLoop?ft.setMode(Y.LINE_LOOP):ft.setMode(Y.LINE_STRIP)}else Q.isPoints?ft.setMode(Y.POINTS):Q.isSprite&&ft.setMode(Y.TRIANGLES);if(Q.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))ft.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Zt=Q._multiDrawStarts,Ft=Q._multiDrawCounts,Ie=Q._multiDrawCount,Ee=Pt?R.get(Pt).bytesPerElement:1,_i=$t.get($).currentProgram.getUniforms();for(let hn=0;hn<Ie;hn++)_i.setValue(Y,"_gl_DrawID",hn),ft.render(Zt[hn]/Ee,Ft[hn])}else if(Q.isInstancedMesh)ft.renderInstances(E,j,Q.count);else if(tt.isInstancedBufferGeometry){let Zt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ft=Math.min(tt.instanceCount,Zt);ft.renderInstances(E,j,Ft)}else ft.render(E,j)};function Ln(P,q,tt,$){U!==null&&P.isNodeMaterial&&U.setObject($,P),xt===!0&&st.setState(P,tt,!1),P.transparent===!0&&P.side===Ve&&P.forceSinglePass===!1?(P.side=an,P.needsUpdate=!0,An(P,q,$),P.side=wi,P.needsUpdate=!0,An(P,q,$),P.side=Ve):An(P,q,$)}this.compile=function(P,q,tt=null){tt===null&&(tt=P),U!==null&&U.renderStart(P,q,tt),v=rt.get(tt),v.init(q),u.push(v),tt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),P!==tt&&P.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),v.setupLights(),U!==null&&U.updateLights(v.state.lightsArray),Rt=this.localClippingEnabled,xt=st.init(this.clippingPlanes,Rt),xt===!0&&st.setGlobalState(this.clippingPlanes,q),U!==null&&Mt.render(v.state.shadowsArray,tt,q);let $=new Set;return P.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let bt=Q.material;if(bt)if(Array.isArray(bt))for(let kt=0;kt<bt.length;kt++){let Ct=bt[kt];Ln(Ct,tt,q,Q),$.add(Ct)}else Ln(bt,tt,q,Q),$.add(bt)}),v=u.pop(),U!==null&&U.renderEnd(),$},this.compileAsync=function(P,q,tt=null){let $=this.compile(P,q,tt);return new Promise(Q=>{function bt(){if($.forEach(function(kt){let Pt=$t.get(kt).currentProgram;(Pt===void 0||Pt.isReady())&&$.delete(kt)}),$.size===0){Q(P);return}setTimeout(bt,10)}pe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Us=null;function ai(P){Us&&Us(P)}function Sr(){Jn.stop()}function Fi(){Jn.start()}let Jn=new md;Jn.setAnimationLoop(ai),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(P){Us=P,ht.setAnimationLoop(P),P===null?Jn.stop():Jn.start()},ht.addEventListener("sessionstart",Sr),ht.addEventListener("sessionend",Fi),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;U!==null&&U.renderStart(P,q);let tt=ht.enabled===!0&&ht.isPresenting===!0,$=L!==null&&(F===null||tt)&&L.begin(A,F);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(q),q=ht.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,q,F),v=rt.get(P,u.length),v.init(q),v.state.textureUnits=Kt.getTextureUnits(),u.push(v),At.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Et.setFromArrayCamera(q):ot.setFromProjectionMatrix(At,Qn,q.reversedDepth),Rt=this.localClippingEnabled,xt=st.init(this.clippingPlanes,Rt),b=Tt.get(P,p.length),b.init(),p.push(b),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let kt=A.xr.getDepthSensingMesh();kt!==null&&oi(kt,q,-1/0,A.sortObjects)}oi(P,q,0,A.sortObjects),b.finish(),U!==null&&U.updateLights(v.state.lightsArray),A.sortObjects===!0&&b.sort(Lt,Pe),ve=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ve&&zt.addToRenderList(b,P),this.info.autoReset===!0&&this.info.reset(),xt===!0&&st.beginShadows();let Q=v.state.shadowsArray;if(Mt.render(Q,P,q),xt===!0&&st.endShadows(),($&&L.hasRenderPass())===!1){let kt=b.opaque,Ct=b.transmissive;if(v.setupLights(),q.isArrayCamera){let Pt=q.cameras;if(Ct.length>0)for(let Xt=0,Qt=Pt.length;Xt<Qt;Xt++){let me=Pt[Xt];wn(kt,Ct,P,me)}ve&&zt.render(P);for(let Xt=0,Qt=Pt.length;Xt<Qt;Xt++){let me=Pt[Xt];Un(b,P,me,me.viewport)}}else Ct.length>0&&wn(kt,Ct,P,q),ve&&zt.render(P),Un(b,P,q)}F!==null&&C===0&&(Kt.updateMultisampleRenderTarget(F),Kt.updateRenderTargetMipmap(F)),$&&L.end(A),P.isScene===!0&&P.onAfterRender(A,P,q),It.resetDefaultState(),B=-1,G=null,u.pop(),u.length>0?(v=u[u.length-1],Kt.setTextureUnits(v.state.textureUnits),xt===!0&&st.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,p.pop(),p.length>0?b=p[p.length-1]:b=null,U!==null&&U.renderEnd()};function oi(P,q,tt,$){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)tt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){let kt=q.isArrayCamera?Et:ot;if(!P.frustumCulled||P.intersectsFrustum(kt)){$&&qt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(At);let Ct=dt.update(P),Pt=P.material;Pt.visible&&b.push(P,Ct,Pt,tt,qt.z,null,q)}}else if(P.isMesh||P.isLine||P.isPoints){let kt=q.isArrayCamera?Et:ot;if(!P.frustumCulled||P.intersectsFrustum(kt)){let Ct=dt.update(P),Pt=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),qt.copy(P.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),qt.copy(Ct.boundingSphere.center)),qt.applyMatrix4(P.matrixWorld).applyMatrix4(At)),Array.isArray(Pt)){let Xt=Ct.groups;for(let Qt=0,me=Xt.length;Qt<me;Qt++){let E=Xt[Qt],D=Pt[E.materialIndex];D&&D.visible&&b.push(P,Ct,D,tt,qt.z,E,q)}}else Pt.visible&&b.push(P,Ct,Pt,tt,qt.z,null,q)}}}let bt=P.children;for(let kt=0,Ct=bt.length;kt<Ct;kt++)oi(bt[kt],q,tt,$)}function Un(P,q,tt,$){let{opaque:Q,transmissive:bt,transparent:kt}=P;v.setupLightsView(tt),xt===!0&&st.setGlobalState(A.clippingPlanes,tt),$&&yt.viewport(V.copy($)),Q.length>0&&Fs(Q,q,tt),bt.length>0&&Fs(bt,q,tt),kt.length>0&&Fs(kt,q,tt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function wn(P,q,tt,$){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[$.id]===void 0){let E=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[$.id]=new Pn(1,1,{generateMipmaps:!0,type:E?Vn:Nn,minFilter:Ai,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let bt=v.state.transmissionRenderTarget[$.id],kt=$.viewport||V;bt.setSize(kt.z*A.transmissionResolutionScale,kt.w*A.transmissionResolutionScale);let Ct=A.getRenderTarget(),Pt=A.getActiveCubeFace(),Xt=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(X),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),ve&&zt.render(tt);let Qt=A.toneMapping;A.toneMapping=ni;let me=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),v.setupLightsView($),xt===!0&&st.setGlobalState(A.clippingPlanes,$),Fs(P,tt,$),Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let E=!1;for(let D=0,j=q.length;D<j;D++){let nt=q[D],{object:ft,geometry:Zt,material:Ft,group:Ie}=nt;if(Ft.side===Ve&&ft.layers.test($.layers)){let Ee=Ft.side;Ft.side=an,Ft.needsUpdate=!0,ps(ft,tt,$,Zt,Ft,Ie),Ft.side=Ee,Ft.needsUpdate=!0,E=!0}}E===!0&&(Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt))}A.setRenderTarget(Ct,Pt,Xt),A.setClearColor(X,ut),me!==void 0&&($.viewport=me),A.toneMapping=Qt}function Fs(P,q,tt){let $=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,bt=P.length;Q<bt;Q++){let kt=P[Q],{object:Ct,geometry:Pt,group:Xt}=kt,Qt=kt.material;Qt.allowOverride===!0&&$!==null&&(Qt=$),Ct.layers.test(tt.layers)&&ps(Ct,q,tt,Pt,Qt,Xt)}}function ps(P,q,tt,$,Q,bt){U!==null&&Q.isNodeMaterial&&U.setObject(P,Q),P.onBeforeRender(A,q,tt,$,Q,bt),P.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Q.onBeforeRender(A,q,tt,$,P,bt),Q.transparent===!0&&Q.side===Ve&&Q.forceSinglePass===!1?(Q.side=an,Q.needsUpdate=!0,A.renderBufferDirect(tt,q,$,Q,P,bt),Q.side=wi,Q.needsUpdate=!0,A.renderBufferDirect(tt,q,$,Q,P,bt),Q.side=Ve):A.renderBufferDirect(tt,q,$,Q,P,bt),P.onAfterRender(A,q,tt,$,Q,bt)}function Os(P){let q=0;for(let tt of P)tt.texture!==null&&q++;return q}function An(P,q,tt){q.isScene!==!0&&(q=fe);let $=$t.get(P),Q=v.state.lights,bt=v.state.shadowsArray,kt=Q.state.version,Ct=lt.getParameters(P,Q.state,bt,q,tt,v.state.lightProbeGridArray),Pt=lt.getProgramCacheKey(Ct),Xt=$.programs;$.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?q.environment:null,$.fog=q.fog;let Qt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;$.envMap=z.get(P.envMap||$.environment,Qt),$.envMapRotation=$.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,Xt===void 0&&(P.addEventListener("dispose",oe),Xt=new Map,$.programs=Xt,$.programVariants=new Map);let me=Xt.get(Pt);if(me!==void 0){if($.currentProgram===me&&$.lightsStateVersion===kt)return Oi(P,Ct),me}else Ct.uniforms=lt.getUniforms(P),U!==null&&P.isNodeMaterial&&U.build(P,tt,Ct),P.onBeforeCompile(Ct,A),me=lt.acquireProgram(Ct,Pt),Xt.set(Pt,me),$.uniforms=Ct.uniforms;let E=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(E.clippingPlanes=st.uniform),Oi(P,Ct),$.needsLights=wr(P),$.lightsStateVersion=kt,$.needsLights&&(E.ambientLightColor.value=Q.state.ambient,E.sunLights.value=Q.state.sun,E.sunLightShadows.value=Q.state.sunShadow,E.directionalLights.value=Q.state.directional,E.directionalLightShadows.value=Q.state.directionalShadow,E.spotLights.value=Q.state.spot,E.spotLightShadows.value=Q.state.spotShadow,E.rectAreaLights.value=Q.state.rectArea,E.ltc_1.value=Q.state.rectAreaLTC1,E.ltc_2.value=Q.state.rectAreaLTC2,E.pointLights.value=Q.state.point,E.pointLightShadows.value=Q.state.pointShadow,E.hemisphereLights.value=Q.state.hemi,E.sunShadowMatrix.value=Q.state.sunShadowMatrix,E.sunShadowCascade.value=Q.state.sunShadowCascade,E.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,E.spotLightMatrix.value=Q.state.spotLightMatrix,E.spotLightMap.value=Q.state.spotLightMap,E.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=Os(v.state.lightProbeGridArray),$.currentProgram=me,$.uniformsList=null,me}function br(P,q,tt,$,Q){let bt=$t.get(P),kt=bt.currentProgram.id+","+$+","+Q,Ct=bt.programVariants.get(kt);return Ct===void 0?(Ct=An(P,q,tt),bt.programVariants.set(kt,Ct)):(bt.currentProgram=Ct,bt.uniformsList=null,bt.outputColorSpace=$,bt.toneMapping=Q),Ct}function ms(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=pr.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function Oi(P,q){let tt=$t.get(P);tt.outputColorSpace=q.outputColorSpace,tt.batching=q.batching,tt.batchingColor=q.batchingColor,tt.instancing=q.instancing,tt.instancingColor=q.instancingColor,tt.instancingMorph=q.instancingMorph,tt.skinning=q.skinning,tt.morphTargets=q.morphTargets,tt.morphNormals=q.morphNormals,tt.morphColors=q.morphColors,tt.morphTargetsCount=q.morphTargetsCount,tt.numClippingPlanes=q.numClippingPlanes,tt.numIntersection=q.numClipIntersection,tt.vertexAlphas=q.vertexAlphas,tt.vertexTangents=q.vertexTangents,tt.toneMapping=q.toneMapping}function Er(P,q,tt,$,Q){q.isScene!==!0&&(q=fe),Kt.resetTextureUnits();let bt=q.fog,kt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?q.environment:null,Ct=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Se.workingColorSpace,Pt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Xt=z.get($.envMap||kt,Pt),Qt=$.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,me=!!tt.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),E=!!tt.morphAttributes.position,D=!!tt.morphAttributes.normal,j=!!tt.morphAttributes.color,nt=ni;$.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(nt=A.toneMapping);let ft=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Zt=ft!==void 0?ft.length:0,Ft=$t.get($),Ie=v.state.lights;if(xt===!0&&(Rt===!0||P!==G)){let re=P===G&&$.id===B;st.setState($,P,re)}let Ee=!1,_i=!1;$.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==Ie.state.version||Q.isBatchedMesh&&Ft.batching===!1||!Q.isBatchedMesh&&Ft.batching===!0||Q.isBatchedMesh&&Ft.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ft.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ft.instancing===!1||!Q.isInstancedMesh&&Ft.instancing===!0||Q.isSkinnedMesh&&Ft.skinning===!1||!Q.isSkinnedMesh&&Ft.skinning===!0||Q.isInstancedMesh&&Ft.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ft.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ft.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ft.instancingMorph===!1&&Q.morphTexture!==null||Ft.envMap!==Xt||$.fog===!0&&Ft.fog!==bt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==st.numPlanes||Ft.numIntersection!==st.numIntersection)||Ft.vertexAlphas!==Qt||Ft.vertexTangents!==me||Ft.morphTargets!==E||Ft.morphNormals!==D||Ft.morphColors!==j||Ft.morphTargetsCount!==Zt||Ft.numLightProbeGrids!==Os(v.state.lightProbeGridArray)?Ee=!0:(Ft.outputColorSpace!==Ct||Ft.toneMapping!==nt)&&(_i=!0):(Ee=!0,Ft.__version=$.version);let hn=Ft.currentProgram;(Ee===!0||_i===!0)&&(hn=_i===!0?br($,q,Q,Ct,nt):An($,q,Q),U&&$.isNodeMaterial&&U.onUpdateProgram($,hn,Ft));let Qi=!1,xn=!1,H=!1,at=hn.getUniforms(),Vt=Ft.uniforms;if(yt.useProgram(hn.program)&&(Qi=!0,xn=!0,H=!0),$.id!==B&&(B=$.id,xn=!0),Qi||G!==P){yt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),at.setValue(Y,"projectionMatrix",P.projectionMatrix),at.setValue(Y,"viewMatrix",P.matrixWorldInverse);let Le=at.map.cameraPosition;Le!==void 0&&Le.setValue(Y,ne.setFromMatrixPosition(P.matrixWorld)),we.logarithmicDepthBuffer&&at.setValue(Y,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&at.setValue(Y,"isOrthographic",P.isOrthographicCamera===!0),G!==P&&(G=P,xn=!0,H=!0)}if(Ft.needsLights&&(Ie.state.sunShadowMap.length>0&&at.setValue(Y,"sunShadowMap",Ie.state.sunShadowMap,Kt),Ie.state.directionalShadowMap.length>0&&at.setValue(Y,"directionalShadowMap",Ie.state.directionalShadowMap,Kt),Ie.state.spotShadowMap.length>0&&at.setValue(Y,"spotShadowMap",Ie.state.spotShadowMap,Kt),Ie.state.pointShadowMap.length>0&&at.setValue(Y,"pointShadowMap",Ie.state.pointShadowMap,Kt)),Q.isSkinnedMesh){at.setOptional(Y,Q,"bindMatrix"),at.setOptional(Y,Q,"bindMatrixInverse");let re=Q.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),at.setValue(Y,"boneTexture",re.boneTexture,Kt))}Q.isBatchedMesh&&(at.setOptional(Y,Q,"batchingTexture"),at.setValue(Y,"batchingTexture",Q._matricesTexture,Kt),at.setOptional(Y,Q,"batchingIdTexture"),at.setValue(Y,"batchingIdTexture",Q._indirectTexture,Kt),at.setOptional(Y,Q,"batchingColorTexture"),Q._colorsTexture!==null&&at.setValue(Y,"batchingColorTexture",Q._colorsTexture,Kt));let ge=tt.morphAttributes;if((ge.position!==void 0||ge.normal!==void 0||ge.color!==void 0)&&W.update(Q,tt,hn),(xn||Ft.receiveShadow!==Q.receiveShadow)&&(Ft.receiveShadow=Q.receiveShadow,at.setValue(Y,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&q.environment!==null&&(Vt.envMapIntensity.value=q.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=n_()),xn){if(at.setValue(Y,"toneMappingExposure",A.toneMappingExposure),Ft.needsLights&&Tr(Vt,H),bt&&$.fog===!0&&vt.refreshFogUniforms(Vt,bt),vt.refreshMaterialUniforms(Vt,$,gt,Bt,v.state.transmissionRenderTarget[P.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let re=S,Le=0;for(let un of v.state.lightProbeGridArray)un.texture!==null&&(re.textures[Le]=un.texture,re.min[Le]=un.boundingBox.min,re.max[Le]=un.boundingBox.max,re.resolution[Le]=un.resolution,re.intensity[Le]=un.intensity,Le++);for(let un in re)re[un].length=Le;Vt.probesSH.value=re.textures,Vt.probesMin.value=re.min,Vt.probesMax.value=re.max,Vt.probesResolution.value=re.resolution,Vt.probesIntensity.value=re.intensity}pr.upload(Y,ms(Ft),Vt,Kt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(pr.upload(Y,ms(Ft),Vt,Kt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&at.setValue(Y,"center",Q.center),at.setValue(Y,"modelViewMatrix",Q.modelViewMatrix),at.setValue(Y,"normalMatrix",Q.normalMatrix),at.setValue(Y,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let re=$.uniformsGroups;for(let Le=0,un=re.length;Le<un;Le++){let xe=re[Le];Dt.update(xe,hn),Dt.bind(xe,hn)}}return hn}function Tr(P,q){P.ambientLightColor.needsUpdate=q,P.sunLights.needsUpdate=q,P.sunLightShadows.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function wr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(P,q,tt){let $=$t.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),$t.get(P.texture).__webglTexture=q,$t.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:tt,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let tt=$t.get(P);tt.__webglFramebuffer=q,tt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,tt=0){F=P,w=q,C=tt;let $=null,Q=!1,bt=!1;if(P){let Ct=$t.get(P);if(Ct.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(Y.FRAMEBUFFER,Ct.__webglFramebuffer),V.copy(P.viewport),ct.copy(P.scissor),mt=P.scissorTest,yt.viewport(V),yt.scissor(ct),yt.setScissorTest(mt),B=-1;return}else if(Ct.__webglFramebuffer===void 0)Kt.setupRenderTarget(P);else if(Ct.__hasExternalTextures)Kt.rebindTextures(P,$t.get(P.texture).__webglTexture,$t.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Qt=P.depthTexture;if(Ct.__boundDepthTexture!==Qt){if(Qt!==null&&$t.has(Qt)&&(P.width!==Qt.image.width||P.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(P)}}let Pt=P.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(bt=!0);let Xt=$t.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[q])?$=Xt[q][tt]:$=Xt[q],Q=!0):P.samples>0&&Kt.useMultisampledRTT(P)===!1?$=$t.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?$=Xt[tt]:$=Xt,V.copy(P.viewport),ct.copy(P.scissor),mt=P.scissorTest}else V.copy(Ht).multiplyScalar(gt).round(),ct.copy(se).multiplyScalar(gt).round(),mt=ce;if(tt!==0&&($=I),yt.bindFramebuffer(Y.FRAMEBUFFER,$)&&yt.drawBuffers(P,$),yt.viewport(V),yt.scissor(ct),yt.setScissorTest(mt),Q){let Ct=$t.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ct.__webglTexture,tt)}else if(bt){let Ct=q;for(let Pt=0;Pt<P.textures.length;Pt++){let Xt=$t.get(P.textures[Pt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Pt,Xt.__webglTexture,tt,Ct)}}else if(P!==null&&tt!==0){let Ct=$t.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ct.__webglTexture,tt)}B=-1};function Bs(P){let q=$t.get(P);return(q.__readFormat!==P.format||q.__readType!==P.type)&&(q.__readFormat=P.format,q.__readType=P.type,q.__formatReadable=we.textureFormatReadable(P.format),q.__typeReadable=we.textureTypeReadable(P.type)),q}this.readRenderTargetPixels=function(P,q,tt,$,Q,bt,kt,Ct=0){if(!(P&&P.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=$t.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(Pt=Pt[kt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Xt=yt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,Pt);try{let Qt=P.textures[Ct],me=Qt.format,E=Qt.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ct);let D=Bs(Qt);if(D.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(D.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-$&&tt>=0&&tt<=P.height-Q&&Y.readPixels(q,tt,$,Q,pt.convert(me),pt.convert(E),bt)}finally{yt.bindFramebuffer(Y.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(P,q,tt,$,Q,bt,kt,Ct=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=$t.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(Pt=Pt[kt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(q>=0&&q<=P.width-$&&tt>=0&&tt<=P.height-Q){let Xt=yt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,Pt);let Qt=P.textures[Ct],me=Qt.format,E=Qt.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ct);let D=Bs(Qt);if(D.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(D.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let j=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,j),Y.bufferData(Y.PIXEL_PACK_BUFFER,bt.byteLength,Y.STREAM_READ),Y.readPixels(q,tt,$,Q,pt.convert(me),pt.convert(E),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(Y.READ_FRAMEBUFFER,Xt);let nt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Bu(Y,nt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,j),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,bt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(j),Y.deleteSync(nt),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,tt=0){let $=Math.pow(2,-tt),Q=Math.floor(P.image.width*$),bt=Math.floor(P.image.height*$),kt=q!==null?q.x:0,Ct=q!==null?q.y:0;Kt.setTexture2D(P,0),yt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,tt,0,0,kt,Ct,Q,bt),yt.unbindTexture()},this.copyTextureToTexture=function(P,q,tt=null,$=null,Q=0,bt=0){let kt,Ct,Pt,Xt,Qt,me,E,D,j,nt=P.isCompressedTexture?P.mipmaps[bt]:P.image;if(tt!==null)kt=tt.max.x-tt.min.x,Ct=tt.max.y-tt.min.y,Pt=tt.isBox3?tt.max.z-tt.min.z:1,Xt=tt.min.x,Qt=tt.min.y,me=tt.isBox3?tt.min.z:0;else{let at=Math.pow(2,-Q);kt=Math.floor(P.width*at),Ct=Math.floor(P.height*at),P.isDataArrayTexture?Pt=nt.depth:P.isData3DTexture?Pt=Math.floor(nt.depth*at):Pt=1,Xt=0,Qt=0,me=0}$!==null?(E=$.x,D=$.y,j=$.z):(E=0,D=0,j=0);let ft=pt.convert(q.format),Zt=pt.convert(q.type),Ft;q.isData3DTexture?(Kt.setTexture3D(q,0),Ft=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Kt.setTexture2DArray(q,0),Ft=Y.TEXTURE_2D_ARRAY):(Kt.setTexture2D(q,0),Ft=Y.TEXTURE_2D),yt.activeTexture(Y.TEXTURE0),yt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),yt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),yt.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);let Ie=yt.getParameter(Y.UNPACK_ROW_LENGTH),Ee=yt.getParameter(Y.UNPACK_IMAGE_HEIGHT),_i=yt.getParameter(Y.UNPACK_SKIP_PIXELS),hn=yt.getParameter(Y.UNPACK_SKIP_ROWS),Qi=yt.getParameter(Y.UNPACK_SKIP_IMAGES);yt.pixelStorei(Y.UNPACK_ROW_LENGTH,nt.width),yt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,nt.height),yt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Xt),yt.pixelStorei(Y.UNPACK_SKIP_ROWS,Qt),yt.pixelStorei(Y.UNPACK_SKIP_IMAGES,me);let xn=P.isDataArrayTexture||P.isData3DTexture,H=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let at=$t.get(P),Vt=$t.get(q),ge=$t.get(at.__renderTarget),re=$t.get(Vt.__renderTarget);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,ge.__webglFramebuffer),yt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Le=0;Le<Pt;Le++)xn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,$t.get(P).__webglTexture,Q,me+Le),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,$t.get(q).__webglTexture,bt,j+Le)),Y.blitFramebuffer(Xt,Qt,Xt+kt,Qt+Ct,E,D,E+kt,D+Ct,Y.DEPTH_BUFFER_BIT,Y.NEAREST);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),yt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(Q!==0||P.isRenderTargetTexture||$t.has(P)){let at=$t.get(P),Vt=$t.get(q);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,k),yt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,N);for(let ge=0;ge<Pt;ge++)xn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,at.__webglTexture,Q,me+ge):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,at.__webglTexture,Q),H?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Vt.__webglTexture,bt,j+ge):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Vt.__webglTexture,bt),Q!==0?Y.blitFramebuffer(Xt,Qt,Xt+kt,Qt+Ct,E,D,E+kt,D+Ct,Y.COLOR_BUFFER_BIT,Y.NEAREST):H?Y.copyTexSubImage3D(Ft,bt,E,D,j+ge,Xt,Qt,kt,Ct):Y.copyTexSubImage2D(Ft,bt,E,D,Xt,Qt,kt,Ct);yt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),yt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else H?P.isDataTexture||P.isData3DTexture?Y.texSubImage3D(Ft,bt,E,D,j,kt,Ct,Pt,ft,Zt,nt.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ft,bt,E,D,j,nt.width,nt.height,Pt,ft,nt.data):Y.texSubImage3D(Ft,bt,E,D,j,kt,Ct,Pt,ft,Zt,nt):P.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,bt,E,D,kt,Ct,ft,Zt,nt.data):P.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,bt,E,D,nt.width,nt.height,ft,nt.data):Y.texSubImage2D(Y.TEXTURE_2D,bt,E,D,kt,Ct,ft,Zt,nt);yt.pixelStorei(Y.UNPACK_ROW_LENGTH,Ie),yt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ee),yt.pixelStorei(Y.UNPACK_SKIP_PIXELS,_i),yt.pixelStorei(Y.UNPACK_SKIP_ROWS,hn),yt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Qi),bt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ft),yt.unbindTexture()},this.initRenderTarget=function(P){$t.get(P).__webglFramebuffer===void 0&&Kt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Kt.setTextureCube(P,0):P.isData3DTexture?Kt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Kt.setTexture2DArray(P,0):Kt.setTexture2D(P,0),yt.unbindTexture()},this.resetState=function(){w=0,C=0,F=null,yt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var wd=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;le.common+=`
`+wd;le.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var Z=(i=0,t=0,e=0)=>new J(i,t,e),Yt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Wn=(i,t,e)=>i+(t-i)*e,i_={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},Cd,Ol,Pd,ds=i=>{let t=Cd[i],e={...t};for(let[n,[s,r,a]]of Object.entries(t.a))e[n]=new i_[s](Ol,Pd+r,a);return e},xh=async i=>{let t=await fetch("assets/"+i+"?v=3");if(!t.ok)throw Error(i);return createImageBitmap(await t.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"})},xi=async(i,{srgb:t=!0,repeat:e,flip:n=!1}={})=>{let s=new mn(await xh(i));return s.flipY=n,t&&(s.colorSpace=tn),e&&(s.wrapS=s.wrapT=is,s.repeat.setScalar(e)),s.anisotropy=4,s.needsUpdate=!0,s};async function Ad(i,t,e,n){let s=Object.assign(document.createElement("canvas"),{width:t,height:t}),r=s.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(t*t*4*i.length);i.forEach(([c,h,o],x)=>{r.setTransform(1,0,0,-1,0,t),r.drawImage(c,0,h,c.width,o,0,0,t,t),a.set(r.getImageData(0,0,t,t).data,x*t*t*4)});let l=new Ss(a,t,t,i.length);return l.wrapS=l.wrapT=is,l.minFilter=Ai,l.magFilter=Je,l.generateMipmaps=!0,l.anisotropy=4,e&&(l.colorSpace=tn),l.needsUpdate=!0,l}var Fl=Z(Math.sin(-.84)*Math.cos(.62),Math.sin(.62),-Math.cos(-.84)*Math.cos(.62)),Rd=`uniform highp sampler2DShadow uShade; uniform mat4 uSunM; uniform vec3 uSun,uHaze,uCam;
float lit(vec3 p){ vec4 q=uSunM*vec4(p,1.); vec3 s=q.xyz*.5+.5; if(s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.; return texture(uShade,vec3(s.xy,s.z-.0003)); }
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y); }
/* what a window or a puddle shows: the evening sky above a dark row of houses */
vec3 mirror(vec3 r,float s){ vec3 k=mix(uHaze*1.15,vec3(.3,.38,.62),smoothstep(0.,.65,r.y)); float a=atan(r.z,r.x)*7.; float top=.2+.3*h2(vec2(floor(a),3.)); k=mix(k,uHaze*vec3(.17,.14,.14),(1.-smoothstep(top-.02,top+.02,r.y))*.75); return k+vec3(22.,12.,5.)*pow(max(0.,dot(r,uSun)),320.)*s; }
vec3 air(vec3 c,vec3 p){ vec3 v=p-uCam; float d=length(v), a=1.-exp(-pow(d*.0165,2.)-d*.0045), g=pow(max(0.,dot(v/d,uSun)),6.); return mix(c,uHaze*(.92+vec3(.55,.32,.1)*g),a); }
vec3 day(vec3 alb,vec3 n,float s){ return alb*(vec3(5.2,3.3,1.85)*.62*max(0.,dot(n,uSun))*s+mix(vec3(.2,.16,.14),vec3(.56,.55,.63),n.y*.5+.5)+uHaze*.26*max(0.,dot(n,normalize(vec3(uSun.x,0.,uSun.z))))); }
`;async function Id(i,t,e){let n=(()=>{let w=0;return C=>C.then(F=>(e(++w/27),F))})(),s=n(fetch("assets/shapes.bin").then(w=>{if(!w.ok)throw Error("shapes");return new Response(w.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})),r=Promise.all([...Array(13).keys()].map(w=>n(xh(`wall${w}.webp`)))),a=Promise.all([0,1,2,3,4,5,6,9,11].map(w=>n(xh(`relief${w}.webp`)))),[l,c,h,o]=await Promise.all([n(xi("road.webp",{repeat:1})),n(xi("sky.webp",{srgb:!1})),n(xi("cars.webp")),n(xi("paint.webp",{srgb:!1}))]);Ol=await s;let x=new DataView(Ol).getUint32(0,!0);Cd=JSON.parse(new TextDecoder().decode(new Uint8Array(Ol,4,x))),Pd=4+x+(4-x%4)%4;let f=ds("env"),g=3072,M=new Pn(g,g,{depthTexture:new pi(g,g,kn),minFilter:ke,magFilter:ke});M.depthTexture.compareFunction=_a,M.depthTexture.minFilter=M.depthTexture.magFilter=Je;let T=new As(-27,27,19,-19,1,110);T.position.copy(Fl).multiplyScalar(55),T.lookAt(0,0,0),T.updateMatrixWorld(),T.updateProjectionMatrix();let m={uShade:{value:M.depthTexture},uSunM:{value:new ue().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse)},uSun:{value:Fl},uHaze:{value:Z(...f.haze)},uCam:{value:Z()},uT:{value:0}},d=await r,y=await Ad(d.map(w=>[w,0,w.height]),1024,!0),_=await Ad((await a).map(w=>[w,0,w.height]),1024,!1);for(let w of[y,_])i.initTexture(w),w.image.data=null;let S=new rn({uniforms:{...m,uW:{value:y},uN:{value:_}},vertexShader:"attribute vec4 col; attribute vec3 nor; varying vec3 vP,vN,vC,vU; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*nor; vC=col.rgb*1.3; vU=vec3(uv,floor(col.a*255.+.5)); gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp sampler2DArray; precision highp sampler2DShadow; uniform sampler2DArray uW,uN; varying vec3 vP,vN,vC,vU; ${Rd}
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
}`}),b=new sn;t.add(b);let v=w=>(w.matrixAutoUpdate=!1,w.updateMatrix(),w),p=(w,C,F={})=>new rn({side:F.side||wi,uniforms:{...m,...F.u},vertexShader:"uniform float uT; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; "+w,fragmentShader:`precision highp sampler2DShadow; precision highp sampler2DArray; uniform sampler2D uR,uM; uniform sampler2DArray uW; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; ${Rd}
#include <common>
void main(){ vec3 c; ${C} gl_FragColor=vec4(air(c,vP),1.);
#include <colorspace_fragment>
}`});l.anisotropy=8,l.minFilter=Ai;let u=new Te(new Dn(400,400).rotateX(-Math.PI/2),p("void main(){ vP=position; vN=vec3(0.,1.,0.); vC=vec4(1.); vU=vec2(position.x/8.,position.z/5.2)+vec2(.5,.5); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",`vec3 t=texture2D(uR,vU).rgb, v=normalize(vP-uCam); float far=distance(vP,uCam); vec2 q=(fract(vU)-.5)*vec2(8.,5.2), e=abs(q)-vec2(3.4,1.95), hs=max(abs(q)-vec2(3.1,1.6533),0.); float walk=step(max(e.x,e.y),0.), near=1.-smoothstep(3.,14.,far);
 // fine grain of asphalt and paving that the big picture cannot hold
 vec3 g=texture(uW,vec3(vP.xz*2.6,walk>.5?8.:12.)).rgb; float l=dot(g,vec3(.33))/(walk>.5?.42:.2); t*=mix(1.,clamp(l,.3,1.9),near*.85); float n1=ns(vP.xz*1.7)*.65+ns(vP.xz*6.3)*.35, big=ns(vP.xz*.35); t*=.78+.4*n1; t=mix(t,vec3(dot(t,vec3(.33)))*vec3(.97,.98,1.04),(1.-walk)*.45);
 float ao=1.-.55*exp(-length(hs)*9.), curb=smoothstep(.0,.035,abs(max(e.x,e.y)))*.45+.55; float s=lit(vP); c=day(t*.82,vec3(0.,1.,0.),s)*ao*mix(1.,curb,near);
 // last rain: wet asphalt mirrors the houses and the sky
 float wet=(1.-walk)*smoothstep(.62,.72,n1*.6+big*.5), sheen=(1.-walk)*.22; vec3 n=normalize(vec3((ns(vP.xz*40.)-.5)*.05,1.,(ns(vP.zx*43.)-.5)*.05)), r=reflect(v,n); vec2 dd=(sign(r.xz)*vec2(.9,.94)+vec2(0.))/max(abs(r.xz),vec2(.001)); float hit=min(abs(dd.x),abs(dd.y))*r.y; vec3 m=mix(vec3(.13,.105,.095)*(.7+.6*step(.5,fract(hit*4.2)))+vec3(.5,.26,.1)*step(.75,h2(floor(vec2(vP.x+vP.z,hit)*4.))),mirror(r,s),smoothstep(1.3,1.9,hit)); float fr=.05+.8*pow(1.-max(0.,-v.y),4.); c=mix(c*mix(1.,.55,wet),m,(wet*.85+sheen*(1.-wet))*fr);`,{u:{uR:{value:l},uW:{value:y}}}));u.frustumCulled=!1,b.add(v(u));let L=new Te(new ti(1,48,32),new rn({uniforms:{uS:{value:c}},side:an,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*300.,1.)); }",fragmentShader:"uniform sampler2D uS; varying vec3 d; void main(){ vec3 v=normalize(d); float u=atan(v.z,v.x)/6.2831853+.5, y=clamp((degrees(asin(v.y))+11.25)/101.25,.002,.998); gl_FragColor=vec4(textureGrad(uS,vec2(u,1.-y),vec2(0.),vec2(0.)).rgb,1.); }"}));L.frustumCulled=!1,L.renderOrder=1,b.add(L),c.wrapS=is,c.generateMipmaps=!1,c.minFilter=Je;let A=new Es(f.px,f.w,f.h,Gn,Vn);A.mapping=Ps,A.flipY=!1,A.minFilter=A.magFilter=Je,A.needsUpdate=!0;{let w=f.w*4,C=new Uint16Array(f.px.length);for(let F=0;F<f.h;F++)C.set(f.px.subarray(F*w,F*w+w),(f.h-1-F)*w);A.image.data=C}let O=new mr(i);t.environment=O.fromEquirectangular(A).texture,t.environmentIntensity=.8;let U=new oa("#ffcf9c",5.2);U.position.copy(Fl).multiplyScalar(10),t.add(U);let I=new bs,k=new Sn({side:Ve,colorWrite:!1});I.overrideMaterial=k,I.matrixWorldAutoUpdate=!1;let N={U:m,mat:S,flat:p,cars:h,paint:o,wall:y,ground:0,solids:new Set,dirty:!0,light:U,sun:Fl,haze:m.uHaze.value,update(w,C){m.uT.value=w,m.uCam.value.copy(C)},shade(){if(!N.dirty)return;N.dirty=!1;let w=i.xr.enabled,C=i.getRenderTarget();i.xr.enabled=!1;let F=[...N.solids],B=F.map(G=>G.parent);F.forEach(G=>{G.parent=I}),I.children=F,i.setRenderTarget(M),i.clear(),i.render(I,T),i.setRenderTarget(C),i.xr.enabled=w,F.forEach((G,V)=>{G.parent=B[V]}),I.children=[]}};return N}async function Ld(i){let t=ds("arm"),e=ds("hair"),n=await xi("arm.webp"),s=await xi("skin_n.webp",{srgb:!1,repeat:11}),r=[],a=(m,d,y)=>{let _=new Oe,S=v=>{let p=new Float32Array(v);if(d)for(let u=0;u<p.length;u+=3)p[u]*=-1;return new De(p,3)};_.setAttribute("position",S(m.pos)),_.setAttribute("normal",S(m.nor)),y?(_.setAttribute("pos2",S(m.pos2)),_.setAttribute("nor2",S(m.nor2)),_.setAttribute("uv",new De(m.uv,2))):_.setAttribute("color",new De(m.col,4,!0));let b=m.idx.slice();if(d)for(let v=0;v<b.length;v+=3)[b[v],b[v+1]]=[b[v+1],b[v]];return _.setIndex(new De(b,1)),_};for(let m of[!0,!1]){let d={uHand:{value:new ue},uArm:{value:new ue},uFist:{value:0}},y=(b,v)=>(b.onBeforeCompile=p=>{Object.assign(p.uniforms,d),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uHand,uArm; uniform float uFist; ${v?"attribute vec3 pos2,nor2;":"varying vec3 vRoot;"}`).replace("#include <beginnormal_vertex>",`float kw=smoothstep(-.03,.075,position.z); vec3 n0=${v?"mix(nor2,normal,uFist)":"normal"}; vec3 objectNormal=normalize(mix(mat3(uHand)*n0,mat3(uArm)*n0,kw));`).replace("#include <begin_vertex>",`vec3 p0=${v?"mix(pos2,position,uFist)":"position"}; vec3 transformed=mix((uHand*vec4(p0,1.)).xyz,(uArm*vec4(p0,1.)).xyz,kw);`),p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`if(length(vViewPosition)<.25+.025*fract(sin(dot(floor(gl_FragCoord.xy*.5),vec2(12.9898,78.233)))*43758.5453)) discard;
#include <map_fragment>`),v||(p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <color_fragment>","diffuseColor.rgb*=vColor.rgb*vColor.rgb;"))},b.customProgramCacheKey=()=>"arm"+v,b),_=new Te(a(t,m,!0),y(new ei({map:n,normalMap:s,normalScale:new St(1.3,1.3),color:"#94837c",roughness:.62}),!0)),S=new Te(a(e,m,!1),y(new ei({vertexColors:!0,roughness:.55,side:Ve,envMapIntensity:.6}),!1));for(let b of[S,_])b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.visible=!1,i.add(b);r.push({left:m,side:m?-1:1,u:d,skin:_,hair:S,pos:Z(0,1,-.3),quat:new Ae,fist:0,want:1,knuckle:Z(),last:Z(),vel:Z(),hist:[],elbow:Z(),wrist:Z(),on:!1,rest:0})}let l=Z(0,-.035,-.17),c=Z(0,-.03,-.25),h=Z(),o=new Ae,x=Z(),f=Z(),g=Z(),M=Z(),T=new Mn;return{L:r,update(m,d,y,_){m.fist+=Yt(m.want-m.fist,-d*9,d*9),m.u.uFist.value=m.fist,m.wrist.copy(l).negate().applyQuaternion(m.quat).add(m.pos),m.u.uHand.value.compose(m.wrist,m.quat,Z(1,1,1)),h.set(0,0,1).applyQuaternion(m.quat),T.setFromQuaternion(_,"YXZ"),x.set(m.side*.26,-.42,.12).applyAxisAngle(Z(0,1,0),T.y).add(y).sub(m.wrist).normalize(),M.copy(h).multiplyScalar(.45).addScaledVector(x,.75).normalize(),g.set(0,1,0).applyQuaternion(m.quat),f.crossVectors(g,M).normalize(),g.crossVectors(M,f),m.u.uArm.value.makeBasis(f,g,M).setPosition(m.wrist),m.elbow.copy(m.wrist).addScaledVector(M,.56),m.last.copy(m.knuckle),m.knuckle.copy(c).applyQuaternion(m.quat).add(m.wrist),m.hist.push([m.knuckle.clone(),d]),m.hist.length>4&&m.hist.shift();let S=0;for(let b=1;b<m.hist.length;b++)S+=m.hist[b][1];S>0&&m.vel.copy(m.knuckle).sub(m.hist[0][0]).divideScalar(S),m.skin.visible=m.hair.visible=m.on}}}var _h={right:new Ae().setFromRotationMatrix(new ue().makeBasis(Z(0,0,1),Z(1,0,0),Z(0,1,0))),left:new Ae().setFromRotationMatrix(new ue().makeBasis(Z(0,0,-1),Z(-1,0,0),Z(0,1,0)))};var Re=(i,t)=>i+Math.random()*(t-i),Li=new qe,Bl=new ue().makeScale(0,0,0);async function Dd(i,t){let n=await xi("boom.webp",{srgb:!1}),s=new Dn(1,1),r=new la;n.generateMipmaps=!1,n.minFilter=Je,r.index=s.index,r.setAttribute("position",s.attributes.position);let a=new jn(new Float32Array(336),4),l=new jn(new Float32Array(336),4);for(let _ of[a,l])_.setUsage(Ci);r.setAttribute("iP",a),r.setAttribute("iD",l),r.instanceCount=0;let c=new Te(r,new rn({transparent:!0,depthWrite:!1,blending:Ho,blendSrc:Vo,blendDst:ha,uniforms:{uB:{value:n},...t.U},vertexShader:"attribute vec4 iP,iD; uniform vec3 uCam; varying vec2 u; varying vec4 k; varying vec3 vP; void main(){ vec3 f=normalize(uCam-iP.xyz), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); float c=cos(iD.y),s=sin(iD.y); vec2 p=mat2(c,s,-s,c)*position.xy; u=position.xy+.5; k=iD; vP=iP.xyz+(r*p.x+o*p.y)*iP.w; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`uniform sampler2D uB; uniform vec3 uHaze,uCam; varying vec2 u; varying vec4 k; varying vec3 vP;
#include <common>
vec4 fr(float i){ return texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+vec2(u.x,1.-u.y)*.96+.02)*.125); } void main(){ float i=floor(k.x); vec4 t=mix(fr(i),fr(min(63.,i+1.)),k.x-i); float a=t.a*k.z; if(a<.012) discard; float du=step(k.w,-.5); float g=t.g*max(0.,k.w); vec3 alb=mix(vec3(.03),vec3(.13,.12,.115),smoothstep(10.,50.,k.x)); alb=mix(alb,mix(vec3(.36,.31,.26),vec3(.62,.68,.74),step(k.w,-1.5)),du); vec3 c=alb*(vec3(5.2,2.9,1.3)*pow(t.r,1.3)*1.2+uHaze*(t.b*.9+.15)); c+=vec3(pow(g,1.5)*8.,pow(g,2.4)*3.2,pow(g,4.4)*1.2)+vec3(.9,.25,.04)*g*(1.-t.r)*1.2; float d=distance(vP,uCam); c=mix(c,uHaze,1.-exp(-d*.02)); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a,a); }`}));c.frustumCulled=!1,c.renderOrder=6,i.add(c);let h=[],o=(_,S,b)=>{let v=new fi(S,b,_);v.frustumCulled=!1,v.instanceMatrix.setUsage(Ci);for(let p=0;p<_;p++)v.setMatrixAt(p,Bl);return v.setColorAt(0,new ee),i.add(v),{I:v,n:_,i:0,L:[]}},x=o(110,new gn(.3,1,1,4),new Sn),f=(()=>{let _=new Oe;return _.setAttribute("position",new _e([-1,0,-.5,.2,.25,-.6,1,0,.1,.4,-.2,.6,-.7,.15,.5],3)),_.setIndex([0,1,4,1,3,4,1,2,3]),_.computeVertexNormals(),o(90,_,new ei({roughness:.5,metalness:.3,side:Ve}))})(),g=o(48,new gn(.6,1,1,5),new Sn({color:new ee(9,6,2.2)})),M=new ee,T=Z(0,1,0),m=Z(),d=(_,S,b,v,p,u)=>{let L=_.i++%_.n;_.L[L]={p:S.clone(),v:b,life:v,max:v,s:p,r:Z(Re(0,6),Re(0,6),Re(0,6)),w:Z(Re(-9,9),Re(-9,9),Re(-9,9))},_.I.setColorAt(L,M.set(u)),_.I.instanceColor&&(_.I.instanceColor.needsUpdate=!0)},y=(_,S,b,v,p,u,L={})=>{h.length>=84&&h.shift(),h.push({p:_.clone(),s0:S,s1:b,f0:v,f1:p,life:u,t:-(L.wait||0),v:L.v||Z(),r:Re(0,6.28),a:L.a??1,heat:(L.heat??1)-(L.white||0)})};return{cloud:y,bullets:g,OFF:Bl,boom(_,S=1,b=Z()){for(let v=0;v<4;v++)y(Z(Re(-1,1),Re(-.8,1),Re(-1,1)).multiplyScalar(.16*S).add(_),.22*S,Re(.5,.75)*S,1,44,Re(1,1.5),{v:b.clone().multiplyScalar(.12).add(Z(0,.25,0)),wait:v*.03});y(_,.35*S,.55*S,0,12,.22,{heat:1.15})},burst(_,S,b,v=26,p=1){for(let u=0;u<v;u++)m.set(Re(-1,1),Re(-.7,1),Re(-1,1)).normalize(),d(x,_,m.clone().multiplyScalar(Re(1,4.5)*p).addScaledVector(S,Re(.1,.7)),Re(.25,.8),Re(.0012,.0026),new ee(9,4.5,1.4));if(b)for(let u=0;u<v*.7;u++)m.set(Re(-1,1),Re(-.5,1),Re(-1,1)),d(f,_,m.clone().multiplyScalar(Re(.4,2)*p).addScaledVector(S,Re(.1,.8)),Re(1.2,2.6),Re(.006,.024),b[u%b.length])},dust(_,S=1,b=Z(),v=0){y(_,.18*S,Re(.5,.75)*S,20,62,Re(1.5,2.6),{v:b.clone().multiplyScalar(.2).add(Z(Re(-.06,.06),Re(.02,.14),Re(-.06,.06))),heat:-1,a:.62,wait:v})},water(_,S=1){y(Z(_.x,.05,_.z),.06,.3*S,22,58,.75,{v:Z(Re(-.12,.12),1.15*S,Re(-.12,.12)),heat:-1,a:.75,white:1})},smoke(_,S,b=1){y(_,.1*b,.34*b,18,60,1.6,{v:S.clone().multiplyScalar(.1).add(Z(0,.12,0)),heat:0,a:.75})},update(_,S){for(let v=h.length-1;v>=0;v--){let p=h[v];if(p.t+=_/p.life,p.t>=1){h.splice(v,1);continue}p.p.addScaledVector(p.v,_),p.z=p.p.distanceToSquared(S)}let b=h.filter(v=>v.t>=0).sort((v,p)=>p.z-v.z);b.forEach((v,p)=>{let u=1-(1-v.t)**2.2,L=Wn(v.s0,v.s1,u),A=Yt((Math.sqrt(v.z)-L*.5)*5,.12,1);a.setXYZW(p,v.p.x,v.p.y,v.p.z,L),l.setXYZW(p,Wn(v.f0,v.f1,v.t),v.r,v.a*A*Yt((1-v.t)*4),v.heat)}),r.instanceCount=b.length,a.needsUpdate=l.needsUpdate=!0,x.L.forEach((v,p)=>{if(v.life<=0)return;if(v.life-=_,v.life<=0)return x.I.setMatrixAt(p,Bl);v.v.y-=5*_,v.v.multiplyScalar(1-_*1.6),v.p.addScaledVector(v.v,_);let u=v.v.length();Li.position.copy(v.p),Li.quaternion.setFromUnitVectors(T,m.copy(v.v).divideScalar(u||1));let L=v.s*v.life/v.max;Li.scale.set(L,.006+u*.016,L),Li.updateMatrix(),x.I.setMatrixAt(p,Li.matrix)}),x.I.instanceMatrix.needsUpdate=!0,f.L.forEach((v,p)=>{if(!(v.life<=0)){if(v.life-=_,v.life<=0)return f.I.setMatrixAt(p,Bl);v.v.y-=4*_,v.v.multiplyScalar(1-_*.8),v.p.addScaledVector(v.v,_),Li.position.copy(v.p),Li.rotation.set(v.r.x+=v.w.x*_,v.r.y+=v.w.y*_,v.r.z+=v.w.z*_),Li.scale.setScalar(v.s*Math.min(1,v.life*3)),Li.updateMatrix(),f.I.setMatrixAt(p,Li.matrix)}}),f.I.instanceMatrix.needsUpdate=!0}}}var Nt,In,_r={},kl,Di,Ds=0,Nd=0,Ud=["boom1","boom2","heli","plane","shot"],s_=Promise.all(Ud.map(i=>fetch(`assets/${i}.mp3`).then(t=>t.arrayBuffer()).catch(()=>null))),dn=(i,t=1.4)=>{let e=Nt.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1,e.connect(In),e.move=n=>{e.positionX.value=n.x,e.positionY.value=n.y,e.positionZ.value=n.z},e.move(i),e},Ge=(i,t,e,n,s,r="lowpass",a=0)=>{let l=Nt.currentTime+a,c=Nt.createBufferSource(),h=Nt.createBiquadFilter(),o=Nt.createGain();c.buffer=kl,h.type=r,h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(e,l+n),o.gain.setValueAtTime(s,l),o.gain.exponentialRampToValueAtTime(.001,l+n),c.connect(h).connect(o).connect(i),c.start(l,Math.random()),c.stop(l+n)},$e=(i,t,e,n,s,r="sine",a=0)=>{let l=Nt.currentTime+a,c=Nt.createOscillator(),h=Nt.createGain();c.type=r,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+n),h.gain.setValueAtTime(s,l),h.gain.exponentialRampToValueAtTime(.001,l+n),c.connect(h).connect(i),c.start(l),c.stop(l+n)},zl=(i,t,e,n=1,s=0)=>{if(!_r[i])return;let r=Nt.createBufferSource(),a=Nt.createGain();r.buffer=_r[i],r.playbackRate.value=n,a.gain.value=e,r.connect(a).connect(t),r.start(Nt.currentTime+s)},Ut={async start(){if(Nt)return Nt.resume();Nt=new AudioContext;let i=Nt.createDynamicsCompressor();In=Nt.createGain(),In.gain.value=.9,In.connect(i).connect(Nt.destination),kl=Nt.createBuffer(1,Nt.sampleRate*3,Nt.sampleRate);let t=kl.getChannelData(0);for(let l=0;l<t.length;l++)t[l]=Math.random()*2-1;let e=Nt.createBufferSource(),n=Nt.createBiquadFilter(),s=Nt.createGain(),r=Nt.createOscillator(),a=Nt.createGain();e.buffer=kl,e.loop=!0,n.type="bandpass",n.frequency.value=330,n.Q.value=.5,s.gain.value=.07,r.frequency.value=.13,a.gain.value=.03,r.connect(a).connect(s.gain),e.connect(n).connect(s).connect(In),e.start(),r.start(),(await s_).forEach((l,c)=>l&&Nt.decodeAudioData(l).then(h=>_r[Ud[c]]=h,()=>{}))},ears(i,t,e){if(!Nt)return;let n=Nt.listener;n.positionX?(n.positionX.value=i.x,n.positionY.value=i.y,n.positionZ.value=i.z,n.forwardX.value=t.x,n.forwardY.value=t.y,n.forwardZ.value=t.z,n.upX.value=e.x,n.upY.value=e.y,n.upZ.value=e.z):(n.setPosition(i.x,i.y,i.z),n.setOrientation(t.x,t.y,t.z,e.x,e.y,e.z))},engine(i,t){if(!Nt||!_r[i])return null;let e=dn(t,1.1),n=Nt.createBufferSource(),s=Nt.createGain();return n.buffer=_r[i],n.loop=!0,n.playbackRate.value=i==="plane"?1.15+Math.random()*.2:1,s.gain.value=.55,n.connect(s).connect(e),n.start(0,Math.random()*_r[i].duration),{move:(r,a)=>{e.move(r),a&&(n.playbackRate.value=a)},stop:()=>{s.gain.setTargetAtTime(0,Nt.currentTime,.05),n.stop(Nt.currentTime+.3),setTimeout(()=>e.disconnect(),500)}}},smash(i,t=1){if(!Nt)return;let e=dn(i,3);$e(e,150,34,.28,1.3*t),Ge(e,5200,300,.3,.9*t);for(let n of[412,633,1120,1730])$e(e,n*(1+Math.random()*.1),n*.92,.25+Math.random()*.3,.13*t,"triangle",.01);zl("boom1",e,.95*t,1.05,.03)},bump(i){if(!Nt)return;let t=dn(i,2);$e(t,120,50,.14,.7),Ge(t,1800,300,.12,.4)},clang(i){if(!Nt)return;let t=dn(i,1.5);$e(t,900+Math.random()*500,500,.09,.25,"triangle"),Ge(t,4e3,1200,.05,.3,"highpass")},hurt(){Nt&&($e(In,95,42,.3,.8),Ge(In,700,90,.25,.6))},fall(i,t){Nt&&zl("boom2",dn(i,9),1,.85,t)},gun(i){Nt&&zl("shot",dn(i,2.2),.5,.95+Math.random()*.15)},woosh(i){Nt&&Ge(dn(i,1),400,1400,.16,.25,"bandpass")},howl(){if(!Nt)return;let i=Nt.currentTime,t=Nt.createBiquadFilter(),e=Nt.createGain(),n=Nt.createWaveShaper(),s=new Float32Array(256);for(let r=0;r<256;r++)s[r]=Math.tanh((r/128-1)*5);n.curve=s,t.type="lowpass",t.Q.value=3,t.frequency.setValueAtTime(300,i),t.frequency.linearRampToValueAtTime(1150,i+.35),t.frequency.linearRampToValueAtTime(240,i+1.7),e.gain.setValueAtTime(.001,i),e.gain.linearRampToValueAtTime(.75,i+.15),e.gain.setValueAtTime(.75,i+.9),e.gain.exponentialRampToValueAtTime(.001,i+1.9),n.connect(t).connect(e).connect(In);for(let r of[1,1.51,2.02]){let a=Nt.createOscillator(),l=Nt.createOscillator(),c=Nt.createGain();a.type="sawtooth",a.frequency.setValueAtTime(62*r,i),a.frequency.linearRampToValueAtTime(104*r,i+.35),a.frequency.linearRampToValueAtTime(48*r,i+1.8),l.frequency.value=23+r*5,c.gain.value=14*r,l.connect(c).connect(a.frequency),a.connect(n),a.start(i),l.start(i),a.stop(i+1.9),l.stop(i+1.9)}Ge(In,900,200,1.6,.5,"bandpass")},beast(i,t=1){if(!Nt)return;let e=Nt.currentTime,n=.7+t,s=dn(i,4),r=Nt.createBiquadFilter(),a=Nt.createBiquadFilter(),l=Nt.createGain(),c=Nt.createWaveShaper(),h=new Float32Array(256);for(let o=0;o<256;o++)h[o]=Math.tanh((o/128-1)*7);c.curve=h,r.type="lowpass",r.Q.value=4,r.frequency.setValueAtTime(240,e),r.frequency.linearRampToValueAtTime(900+t*500,e+n*.28),r.frequency.linearRampToValueAtTime(200,e+n),a.type="peaking",a.frequency.setValueAtTime(420,e),a.frequency.linearRampToValueAtTime(760,e+n*.4),a.frequency.linearRampToValueAtTime(300,e+n),a.gain.value=12,a.Q.value=2,l.gain.setValueAtTime(.001,e),l.gain.linearRampToValueAtTime(.95*Math.min(1.2,t),e+.12),l.gain.setValueAtTime(.8*Math.min(1.2,t),e+n*.6),l.gain.exponentialRampToValueAtTime(.001,e+n),c.connect(r).connect(a).connect(l).connect(s);for(let[o,x]of[[1,27],[1.34,31],[2.7,43]]){let f=Nt.createOscillator(),g=Nt.createOscillator(),M=Nt.createGain();f.type="sawtooth",f.frequency.setValueAtTime(48*o,e),f.frequency.linearRampToValueAtTime(92*o,e+n*.3),f.frequency.linearRampToValueAtTime(34*o,e+n),g.type="square",g.frequency.value=x,M.gain.value=20*o,g.connect(M).connect(f.frequency),f.connect(c),f.start(e),g.start(e),f.stop(e+n),g.stop(e+n)}Ge(s,1500,320,n,.7*t,"bandpass"),Ge(s,180,60,n*1.1,1.1*t)},thump(i,t=1){if(!Nt)return;let e=dn(i,2.4);$e(e,135,38,.22,1.3*t),Ge(e,1500,160,.16,.8*t)},snap(i){if(!Nt)return;let t=dn(i,2);$e(t,260,70,.1,.9,"square"),Ge(t,5200,900,.09,.9)},squish(i){if(!Nt)return;let t=dn(i,1.2);Ge(t,1700,260,.13,.55,"bandpass"),$e(t,230,70,.12,.45)},chest(){Nt&&($e(In,120,52,.16,.9),Ge(In,500,90,.08,.4))},cannon(i){if(!Nt)return;let t=dn(i,3);zl("boom2",t,1,1.5),$e(t,130,34,.3,1),Ge(t,3e3,200,.25,.7)},good(){Nt&&[392,523,659,784].forEach((i,t)=>$e(In,i,i,.35,.22,"triangle",t*.09))},step(i,t=1){if(!Nt)return;let e=dn(i,2);$e(e,62,30,.3,.9*t),Ge(e,380,60,.22,.5*t)},crunch(i,t=1){if(!Nt)return;let e=dn(i,1.6);Ge(e,3400,500,.16,.7*t);for(let n of[310,520,870,1390])$e(e,n*(1+Math.random()*.3),n*.55,.1+Math.random()*.16,.16*t,"square",Math.random()*.05);$e(e,110,45,.16,.7*t),Ge(e,7e3,5200,.3,.16*t,"highpass",.04)},wall(i,t=1){if(!Nt)return;let e=dn(i,2.2);$e(e,92,30,.34,1.2*t),Ge(e,2400,160,.5,.9*t),Ge(e,900,90,1.1,.5*t,"lowpass",.1);for(let n=0;n<6;n++)Ge(e,1900+Math.random()*2500,500,.05,.35*t,"bandpass",.15+Math.random()*.8);Ge(e,8e3,6e3,.35,.14*t,"highpass",.03)},roar(i,t=1){if(!Nt)return;let e=dn(i,5);Ge(e,260,60,3.4,1.5*t),Ge(e,1300,140,2.6,.55*t),$e(e,44,24,2.6,1.1*t)},music(i,t){if(!Nt)return;if(!t){Ds=0;return}Di||(Di=Nt.createGain(),Di.gain.value=.34,Di.connect(In));let e=Nt.currentTime;for((!Ds||Ds<e-.5)&&(Ds=e+.1);Ds<e+.16;){let n=Nd++%16,s=Math.floor(Nd/16)%4,r=Math.max(0,Ds-e),a=(l,c,h=.3)=>{$e(Di,l,l*.42,h,c,"sine",r),Ge(Di,700,90,.07,c*.4,"lowpass",r)};if(n===0&&a(88,1.2,.5),(n===6||n===10)&&a(74,.8),i>.25&&((n===3||n===14)&&a(110,.6,.2),n%4===2&&Ge(Di,6500,4200,.05,.22,"highpass",r)),i>.5){if(n%2===0){let l=[55,55,65.4,49][s]*(n===12?1.5:1);$e(Di,l,l*.99,.17,.42,"triangle",r),$e(Di,l*2,l*1.98,.12,.1,"sawtooth",r)}(n===13||n===15)&&a(150,.5,.14)}if(i>.75&&(n===0||n===11))for(let l of[1,1.5,2])$e(Di,[110,110,130.8,98][s]*l,[110,110,130.8,98][s]*l*.985,n?.22:.5,.13,"sawtooth",r);Ds+=60/(92+i*26)/4}},scream(i){if(!Nt)return;let t=dn(i,2);for(let e=0;e<5;e++){let n=Nt.currentTime+Math.random()*.5,s=520+Math.random()*620,r=.35+Math.random()*.6,a=Nt.createOscillator(),l=Nt.createOscillator(),c=Nt.createGain(),h=Nt.createBiquadFilter(),o=Nt.createGain();a.type="sawtooth",a.frequency.setValueAtTime(s*.8,n),a.frequency.linearRampToValueAtTime(s*1.25,n+r*.3),a.frequency.linearRampToValueAtTime(s*.75,n+r),l.frequency.value=6+Math.random()*3,c.gain.value=22,l.connect(c).connect(a.frequency),h.type="bandpass",h.frequency.value=1100+Math.random()*900,h.Q.value=2.2,o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.13,n+.06),o.gain.exponentialRampToValueAtTime(.001,n+r),a.connect(h).connect(o).connect(t),a.start(n),l.start(n),a.stop(n+r),l.stop(n+r)}},spray(i){if(Nt){let t=dn(i,1.6);Ge(t,5200,2600,9,.4,"highpass"),Ge(t,900,500,9,.22,"bandpass")}},drum(){if(Nt)for(let i=0;i<4;i++)$e(In,105,44,.22,.8,"sine",i*.17)},end(){Nt&&$e(In,220,55,1.2,.5,"triangle")}};var Ke=(i,t)=>i+Math.random()*(t-i),vr=Z(0,1,0),r_=new Ae,ii=Z(),Ye=Z(),Fd=Z(),Od=new ue,vh=(i,t,e)=>{Od.lookAt(Z(),t,vr),i.quaternion.setFromRotationMatrix(Od).multiply(r_.setFromAxisAngle(Z(0,0,1),e))},a_={plane:[[Z(0,.01,-.02),Z(.05,.06,.3)],[Z(0,.015,-.155),Z(.36,.07,.07)]],heli:[[Z(0,.1,0),Z(.09,.1,.22)],[Z(0,.11,.35),Z(.04,.06,.2)],[Z(0,.2,.01),Z(.3,.02,.3)]]},o_={plane:["#c9a93a","#2c6ea0","#b8b4a8","#3c3834"],heli:["#4a5320","#77786e","#23251f"]};async function Bd(i,t,e,n){let s={},r={},a={plane:["body","tail","wing"],heli:["body","tail"]};for(let d of["plane","heli"]){r[d]=new ei({map:await xi(d+".webp"),roughness:d==="plane"?.42:.7,metalness:.08,side:Ve});for(let y of a[d]){let _=ds(`${d}_${y}`),S=new Oe;S.setAttribute("position",new De(_.pos,3)),S.setAttribute("normal",new De(_.nor,3)),S.setAttribute("uv",new De(_.uv,2)),S.setIndex(new De(_.idx,1)),S.computeBoundingBox();let b=S.boundingBox.getCenter(Z());S.translate(-b.x,-b.y,-b.z),s[d+y]=[S,b]}}let l=(d,y,_)=>{let S=Object.assign(document.createElement("canvas"),{width:128,height:128}),b=S.getContext("2d");b.translate(64,64);for(let p=0;p<120;p++)b.fillStyle=`rgba(${y},${.12+.3*Math.abs(Math.cos(p/120*Math.PI*_))**10})`,b.beginPath(),b.moveTo(0,0),b.arc(0,0,63,p/120*6.2832,(p+1.1)/120*6.2832),b.fill();let v=new Wi(S);return v.colorSpace=tn,[new Ts(d,28),new Sn({map:v,transparent:!0,depthWrite:!1,side:Ve,color:"#9a8878"})]},c=l(.098,"60,45,34",2),h=l(.49,"30,30,30",2),o=[],x=[],f=[],g=[],M={L:o,wrecks:x,bul:f,flying:g,fwd:Z(0,0,-1)},T=d=>{let y=new sn;y.userData.parts=a[d].map(S=>{let[b,v]=s[d+S],p=new Te(b,r[d]);return p.position.copy(v),p.name=S,y.add(p),p});let _=new Te(...d==="plane"?c:h);return d==="plane"?_.position.set(0,.009,-.246):(_.rotation.x=-Math.PI/2,_.position.set(0,.2,.015)),_.renderOrder=4,y.add(_),y.userData.spin=_,y},m=(d,y,_)=>{let S=Z(0,d.kind==="plane"?.04:.02,-.26).applyQuaternion(d.g.quaternion).add(d.p),b=y.clone().sub(S).normalize().multiplyScalar(_);f.push({p:S,v:b,life:5,who:d}),Ut.gun(S),t.cloud(S,.05,.1,2,10,.08)};return Object.assign(M,{clear(){for(let d of o)i.remove(d.g),d.snd?.stop();o.length=0,f.length=0;for(let d of g)i.remove(d.g);g.length=0},shell(d,y,_,S=0){f.push({p:d.clone(),v:y.clone(),life:7,big:!0,who:_,g:S,s:0})},grab(d,y){let _=-1,S=y;if(o.forEach((v,p)=>{let u=v.p.distanceTo(d);u<S&&(S=u,_=p)}),_<0)return null;let b=o[_];return o.splice(_,1),b.snd?.stop(),b},hurl(d,y){d.v.copy(y),d.t=0,d.ax=Z(Ke(-1,1),Ke(-1,1),Ke(-1,1)).normalize(),g.push(d)},entry(d,y){let _=0;for(let S=0;S<24;S++){_=-y+Ke(-1,1)*(.12+S*.035);let b=!0;for(let v=3;v<16&&b;v+=1)n.solid(ii.set(Math.sin(_)*v+d.x,3.5,-Math.cos(_)*v+d.z),.25)&&(b=!1);if(b)break}return Z(Math.sin(_)*13+d.x,Ke(3.4,4.2),-Math.cos(_)*13+d.z)},add(d,y,_,S=0){let b=T(d),v={kind:d,g:b,p:this.entry(_,S),v:Z(),roll:0,t:0,mode:"come",side:Math.random()<.5?-1:1,next:Ke(1,2),gone:0,hp:1,wave:y,passes:0,shy:0};return v.goal=Z(),v.v.copy(_).sub(v.p).normalize().multiplyScalar(5),o.push(v),i.add(b),v.snd=Ut.engine(d,v.p),this.aim(v,_),v},aim(d,y){let _=ii.copy(d.p).sub(y).setY(0).normalize(),S=Ye.crossVectors(_,vr);if(d.goal.copy(y).addScaledVector(_,d.kind==="plane"?.45:.78).addScaledVector(S,d.side*(d.kind==="plane"?Ke(.42,.6):Ke(0,.3))),d.goal.y=y.y+(d.kind==="plane"?Ke(-.32,.08):Ke(-.32,-.16)),d.goal.y=Math.max(.75,d.goal.y),d.off=(d.off||Z()).copy(d.goal).sub(y),d.kind==="heli"||n.solid(d.goal,.3)){let b=-1;for(let v=0;v<18;v++){let p=Math.random()*6.283,u=d.kind==="plane"?.66:.78;Ye.set(Math.sin(p)*u,d.off.y,-Math.cos(p)*u);let L=!n.solid(ii.copy(y).add(Ye),.3),A=(L?2:0)+Ye.dot(_)*.4+Math.min(d.kind==="heli"?.71:.5,Ye.dot(M.fwd))*6+Math.random()*.4;A>b&&(b=A,d.off.copy(Ye))}}},update(d,y,_,S,b){for(let p=o.length-1;p>=0;p--){let u=o[p],L=u.p.distanceTo(_),A=1+Math.min(1,u.wave*.07);u.t+=d,u.shy-=d,u.goal.copy(_).add(u.off);let O=ii,U;if(u.kind==="plane"){if(u.mode==="come"){U=Wn(1.05,4.6,Yt((L-1.2)/5))*(L<2?1:A),O.copy(u.goal);let k=Math.hypot(u.goal.x-u.p.x,u.goal.z-u.p.z);O.y=Wn(u.goal.y,3.3,Yt((k-1.1)/2.6)),O.sub(u.p);let N=O.dot(u.v);(O.length()<.16||L<1.4&&N<0)&&(u.mode="pass",u.out=u.v.clone().normalize(),u.passT=0,Ut.woosh(u.p)),O.normalize().multiplyScalar(U)}else{if(u.passT+=d,u.passT>.6&&L>1.9&&Ye.copy(u.p).sub(_).normalize().dot(M.fwd)<-.1){u.p.copy(this.entry(_,Math.atan2(-M.fwd.x,-M.fwd.z))),u.v.copy(_).sub(u.p).normalize().multiplyScalar(4),u.mode="come",u.side*=-1,u.next=Ke(.8,1.6),this.aim(u,_),u.g.position.copy(u.p),vh(u.g,u.v,0);continue}let k=u.out;U=Wn(1.3,4.6,Yt((u.passT-.5)/1.5)),O.copy(k).setY(.75+(u.p.y>3.6?-.7:0)).normalize().multiplyScalar(U),u.passT>1.7&&(u.out.lerp(Ye.copy(_).addScaledVector(M.fwd,7.5).addScaledVector(Fd.crossVectors(M.fwd,vr),u.side*1.5).sub(u.p).setY(0).normalize(),Math.min(1,d*1.8)).normalize(),L>5.5&&(Ye.copy(u.p).sub(_).normalize().dot(M.fwd)>.35||u.passT>8)&&(u.mode="come",u.side*=-1,this.aim(u,_)),L>20&&(u.mode="come",this.aim(u,_)))}u.v.lerp(O,1-Math.exp(-d*(L<3?7:2.2)));let I=Ye.copy(u.v).cross(O).y;u.roll+=(Yt(I*.12+(u.mode==="pass"&&u.passT<.7?u.side*.45:0),-.9,.9)-u.roll)*Math.min(1,d*3),u.p.addScaledVector(u.v,d),vh(u.g,u.v,u.roll)}else{let I=o.find(C=>C.kind==="heli")===u,k=u.mode==="come"?I?1.7:3:0;if(u.mode==="come"){if((u.wayT=(u.wayT||0)-d)<0||!u.way){u.wayT=.5;let C=-9,F=u.way||u.p.clone().sub(_).setY(0).normalize();u.way=u.way||Z();let B=F.x,G=F.z;for(let V=0;V<24;V++){let ct=V/24*6.283,mt=Math.sin(ct),X=Math.cos(ct),ut=0;for(let Bt of[.8,1.25,1.7,2.4,3.2]){if(n.solid(Fd.set(_.x+mt*Bt,2.3,_.z+X*Bt),.28))break;ut++}let wt=Math.min(ut,4)+(mt*M.fwd.x+X*M.fwd.z)*1.5+(mt*F.x+X*F.z)*.5;wt>C&&(C=wt,B=mt,G=X)}u.way.set(B,0,G)}O.copy(u.way).multiplyScalar(L>4.5?3:k).add(_),O.y=(L>4.5?3.3:2.5)+Math.sin(y+u.side)*.15,u.hover=(u.hover||0)+(L<3.6&&I?d:0),u.hover>.8&&(u.mode="near",u.nearT=0,this.aim(u,_))}else if(u.mode==="near"){O.copy(u.goal),Math.hypot(u.goal.x-u.p.x,u.goal.z-u.p.z)>.7&&(O.y=2.3),O.x+=Math.sin(y*1.7+u.side)*.08,O.y+=Math.sin(y*2.3)*.05,u.nearT+=d;{let C=u.p.x-_.x,F=u.p.z-_.z,B=Math.hypot(C,F)||1;if(u.lost=u.off.dot(M.fwd)<.5?(u.lost||0)+d:0,u.lost>.7&&(u.lost=0,this.aim(u,_),u.goal.copy(_).add(u.off),O.copy(u.goal)),(C*u.off.x+F*u.off.z)/B<.3){let V=Math.sign(C*u.off.z-F*u.off.x)||1;O.set(_.x+(C/B*.5-F/B*V)*.95,u.goal.y+.15,_.z+(F/B*.5+C/B*V)*.95)}B<.6&&(O.x+=C/B*.5,O.z+=F/B*.5)}u.nearT>18&&(u.mode="back",u.backT=0)}else{if(O.copy(u.p).sub(_).setY(0).normalize().multiplyScalar(u.leave?40:2.6).add(_),O.y=u.leave?7:2.6,u.backT+=d,u.leave&&L>24){this.drop(p),b.away(u);continue}!u.leave&&u.backT>2&&(u.mode="come",u.hover=.3)}O.sub(u.p);let N=O.length();O.multiplyScalar(Math.min(u.mode==="near"?2.6:4.5,N*(u.mode==="near"?1.7:1.4))/(N||1)),u.shy>0&&O.copy(u.v),u.v.lerp(O,1-Math.exp(-d*(u.mode==="near"?5:2.4))),u.p.addScaledVector(u.v,d),Ye.copy(_).sub(u.p).setY(0).normalize(),u.mode==="near"&&Ye.applyAxisAngle(vr,u.side*.9),u.leave&&Ye.copy(u.v).setY(0);let w=u.fw||=Ye.clone();w.lerp(Ye,1-Math.exp(-d*2.5)).normalize(),vh(u.g,w,Yt(-u.v.dot(ii.crossVectors(w,vr))*.12,-.4,.4)),u.g.rotateX(Yt(-u.v.dot(w)*.05,-.35,.35))}if(u.g.position.copy(u.p),u.g.userData.spin.rotateZ(d*27),u.snd?.move(u.p,u.kind==="plane"?1.2-Yt(u.v.dot(ii.copy(u.p).sub(_).normalize())*.02,-.2,.2):0),u.p.y<4.6&&n.solid(u.p,.1))if(u.kind==="heli"&&(u.shy<=0||u.soft))Ye.copy(_).sub(u.p).setY(0).normalize().multiplyScalar(1.3),u.v.x=Ye.x,u.v.z=Ye.z,u.v.y=Math.max(u.v.y,.5);else{b.into(u),this.smash(p,u.p.clone(),u.v.clone(),b,null);continue}if(u.next-=d,u.next<0&&(u.kind==="plane"&&u.mode==="come"&&L>2.4&&L<6.5||u.kind==="heli"&&L<4&&o.find(I=>I.kind==="heli")===u&&(u.mode==="come"||u.mode==="near"&&u.nearT>3))){u.burst=(u.burst||0)+1,u.next=u.burst%3?.16:Ke(2.4,3.6)/A;let I=.16+.5/(1+u.wave*.25);m(u,ii.copy(_).add(Ye.set(Ke(-I,I),Ke(-I-.2,I*.6),Ke(-I,I))),4.6)}if(u.shy<=0&&L<2.2)for(let I of S){if(!I.on||I.rest>0)continue;let k=4,N=null;for(let F=1;F<=k&&!N;F++){let B=ii.copy(I.last).lerp(I.knuckle,F/k),G=u.g.worldToLocal(Ye.copy(B));for(let[V,ct]of a_[u.kind]){let mt=Math.max(0,Math.abs(G.x-V.x)-ct.x),X=Math.max(0,Math.abs(G.y-V.y)-ct.y),ut=Math.max(0,Math.abs(G.z-V.z)-ct.z);if(mt*mt+X*X+ut*ut<.0095){N=B.clone();break}}}if(!N)continue;let w=I.vel.length(),C=ii.copy(I.vel).sub(u.v).length();if(w>1.15||w>.6&&C>2.4){I.rest=.12,this.smash(p,N,I.vel,b,I);break}u.soft=w<.8,u.shy=u.soft?.15:.45,I.rest=.2,u.v.addScaledVector(I.vel,.9).addScaledVector(ii.copy(u.p).sub(_).normalize(),u.soft?.3:.8),Ut.bump(N),t.burst(N,I.vel,null,6,.5),b.touch(I);break}}let v=0;for(let p=f.length-1;p>=0;p--){let u=f[p],L=ii.copy(u.p);u.life-=d,u.g&&(u.v.y-=u.g*d),u.p.addScaledVector(u.v,d),u.big&&(u.s-=d)<0&&(u.s=.09,t.smoke(u.p,u.v,.55));let A=u.life<0||u.p.y<.03||!!n.solid(u.p);u.big&&(u.back&&b.strike(u.p))&&(A=!0),u.big&&A&&b.shell(u.p,u);for(let O of S)if(O.on&&!A&&!u.back)for(let[U,I,k]of[[O.wrist,O.knuckle,.12],[O.wrist,O.elbow,.11]]){let N=Ye.copy(I).sub(U),w=Yt(u.p.clone().sub(U).dot(N)/N.lengthSq());if(u.p.distanceTo(N.multiplyScalar(w).add(U))<k+(u.big?.13:.06)){if(u.big&&O.vel.length()>.9){u.back=!0,u.g=0,u.life=5;let C=u.who&&!u.who.gone?u.who.p.clone().sub(u.p):O.vel.clone();u.v.copy(C.normalize().multiplyScalar(7)),b.parry(O,u);break}A=!0,u.big&&b.shell(u.p,u),t.burst(u.p,u.v.clone().multiplyScalar(-.15),null,7,.6),Ut.clang(u.p),b.block(O);break}}if(!A&&!u.back){let O=Ye.copy(_);O.y-=.12;let U=u.p.clone().sub(L),I=Yt(O.clone().sub(L).dot(U)/(U.lengthSq()||1));L.clone().addScaledVector(U,I).distanceTo(O)<.3&&(A=!0,b.hurt(u))}if(A){f.splice(p,1);continue}if(v<t.bullets.n){let O=M.o||=new qe;O.position.copy(u.p),O.quaternion.setFromUnitVectors(vr,Ye.copy(u.v).normalize()),u.big?O.scale.set(.022,.12,.022):O.scale.set(.006,.22,.006),O.updateMatrix(),t.bullets.I.setMatrixAt(v++,O.matrix)}}for(let p=v;p<(M.was||0);p++)t.bullets.I.setMatrixAt(p,t.OFF);M.was=v,t.bullets.I.instanceMatrix.needsUpdate=!0;for(let p=g.length-1;p>=0;p--){let u=g[p];u.t+=d,u.v.y-=2.6*d,u.p.addScaledVector(u.v,d),u.g.position.copy(u.p),u.g.rotateOnAxis(u.ax,d*4),(n.solid(u.p,.1)||u.p.y<.06||u.t>6)&&(i.remove(u.g),g.splice(p,1),b.crashed(u))}for(let p=x.length-1;p>=0;p--){let u=x[p];u.t+=d,u.v.y-=2.8*d,u.main&&u.t>.12&&!u.bang&&n.solid(u.m.position,.12)&&(u.bang=1,b.wreck(u.m.position,u.v),u.v.multiplyScalar(.35)),u.m.position.addScaledVector(u.v,d),u.m.rotateOnAxis(u.ax,u.w*d),u.s-=d,u.s<0&&u.t<2.2&&(u.s=u.main?.07:.13,t.smoke(u.m.position,u.v,u.main?1.1:.7)),(!u.main&&u.t>3||u.m.position.y<.08)&&(u.main&&(t.boom(u.m.position,1.5),Ut.fall(u.m.position,0),b.wreck(u.m.position,u.v)),i.remove(u.m),x.splice(p,1))}},drop(d){let y=o[d];i.remove(y.g),y.snd?.stop(),o.splice(d,1)},smash(d,y,_,S,b){let v=o[d],p=v.g,u=_.clone().clampLength(1.5,7);p.updateMatrixWorld(!0);for(let L of p.userData.parts){i.attach(L);let A=L.name==="body"?1:1.25;x.push({m:L,main:L.name==="body",v:v.v.clone().multiplyScalar(.35).addScaledVector(u,A*.75).add(Z(Ke(-.8,.8),Ke(.6,1.7),Ke(-.8,.8))),ax:Z(Ke(-1,1),Ke(-1,1),Ke(-1,1)).normalize(),w:Ke(4,10),t:0,s:0})}t.boom(ii.copy(y).addScaledVector(u,.05).clone(),.85,u.clone()),t.burst(y,u,o_[v.kind],34,1),Ut.smash(y),this.drop(d),S.kill(v,b,_.length())}}),M}var de=.41333,Ce=.24,Xn=8,qn=5.2,Ni=5,Zi=7,fn=Ni*Xn/2,pn=Zi*qn/2,l_=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},si=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},ba=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Vl=[[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],Sa=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.k=0}quad(t,e,n,s,r,a=1){for(let l=0;l<4;l++){let c=t[l],h=a*(.55+.45*Yt(c[1]/1.1));this.p.push(c[0],c[1],c[2]),this.n.push(e[0]*127,e[1]*127,e[2]*127,0),this.u.push(n[l*2],n[l*2+1]),this.c.push(Yt(s[0]*h/1.3)*255,Yt(s[1]*h/1.3)*255,Yt(s[2]*h/1.3)*255,r)}this.k++}box(t,e,n,s,r,a,l,c,h=.6,o=!1){let x=[t,s],f=[e,r],g=[n,a];ba.forEach((M,T)=>{if(T===3&&!o)return;let m=Vl[T].map(y=>[x[y[0]],f[y[1]],g[y[2]]]),d=m.flatMap(y=>M[0]?[y[2]/h,y[1]/h]:M[1]?[y[0]/h,y[2]/h]:[y[0]/h,y[1]/h]);this.quad(m,M,d,l,c)})}geo(){let t=new Oe;t.setAttribute("position",new De(new Float32Array(this.p),3)),t.setAttribute("nor",new De(new Int8Array(this.n),4,!0)),t.setAttribute("uv",new De(new Float32Array(this.u),2)),t.setAttribute("col",new De(new Uint8Array(this.c),4,!0));let e=new(this.k*4>65535?Uint32Array:Uint16Array)(this.k*6);for(let n=0;n<this.k;n++){let s=n*4,r=n*6;e[r]=s,e[r+1]=s+1,e[r+2]=s+2,e[r+3]=s,e[r+4]=s+2,e[r+5]=s+3}return t.setIndex(new De(e,1)),t.computeBoundingSphere(),t}},c_=20,h_=21,Mh=11,u_=[[.006,-.03,.035],[.006,.05,.2],[.036,.058,.207],[.043,.083,.236],[.002,.092,.247],[.002,.108,.3],[-.028,.108,.34],[-.028,0,.45]],d_=[[.004,-.018,.64],[.014,-.012,.645],[.014,.035,.66],[-.018,.035,.67],[-.018,0,.69]],zd=[[0,-.022,.27],[.02,-.014,.29],[.022,.008,.32],[0,.014,.33]],Hl=(i,t,e,n,s,r,a,l=1,c=1)=>{let h=Math.hypot(n[0]-e[0],n[1]-e[1])||1,o=(n[0]-e[0])/h,x=(n[1]-e[1])/h,f=(T,m)=>m?[n[0]+s[0]*T+o*T*c,n[1]+s[2]*T+x*T*c]:[e[0]+s[0]*T-o*T*l,e[1]+s[2]*T-x*T*l],g=(e[0]*Math.abs(o)+e[1]*Math.abs(x))/.36,M=g+h/.36;for(let T=0;T<t.length-1;T++){let[m,d,y]=t[T],[_,S,b]=t[T+1],v=f(m,0),p=f(m,1),u=f(_,1),L=f(_,0),A=Math.hypot(_-m,S-d)||1;i.quad([[v[0],r+d,v[1]],[p[0],r+d,p[1]],[u[0],r+S,u[1]],[L[0],r+S,L[1]]],[s[0]*(S-d)/A,-(_-m)/A,s[2]*(S-d)/A],[g,y,M,y,M,b,g,b],a,Mh)}},kd=(i,t,e,n,s,r,a,l,c,h,o,x,f=8)=>{for(let g of[0,1,4,5]){let M=Vl[g].map(T=>[T[0]?s:t,T[1]?r:e,T[2]?a:n]);i.quad(M,ba[g],[0,h,c,h,c,o,0,o],x,l)}i.quad(Vl[2].map(g=>[g[0]?s:t,r,g[2]?a:n]),ba[2],[0,0,.3,0,.3,.3,0,.3],x,f)},f_=(i,t,e,n,s)=>{let a=s*1.9,l=e+s*1.1,c=[.95,.85,.74],h=(o,x,f)=>[t+Math.cos(o/10*6.2832)*x,f,n+Math.sin(o/10*6.2832)*x];for(let o=0;o<10;o++){let x=(o+.5)/10*6.2832,f=[Math.cos(x),0,Math.sin(x)];i.quad([h(o+1,s,l),h(o,s,l),h(o,s*.95,l+a),h(o+1,s*.95,l+a)],f,[o/5,.755,(o+1)/5,.755,(o+1)/5,.995,o/5,.995],c,Mh,1.1),i.quad([h(o+1,s*1.12,l+a-.004),h(o,s*1.12,l+a-.004),h(o,.003,l+a+s*.75),h(o+1,.003,l+a+s*.75)],[f[0]*.55,.83,f[2]*.55],[0,0,.1,0,.1,.1,0,.1],[.5,.44,.4],8)}for(let[o,x]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.box(t+o*s*.66-.007,e,n+x*s*.66-.007,t+o*s*.66+.007,l,n+x*s*.66+.007,[.16,.14,.13],8);i.box(t-s*.95,l-.012,n-s*.95,t+s*.95,l,n+s*.95,[.2,.16,.13],8,.6,!0)},Yi=(i,t,e,n)=>t>=0&&e>=0&&n>=0&&t<i.nx&&e<i.ny&&n<i.nz&&i.cells[t+i.nx*(n+i.nz*e)]===1;function yh(i,t,e){let{x:n,z:s,nx:r,ny:a,nz:l,l:c,col:h,a:o,s:x,row:f}=t,g=n+r*de,M=s+l*de,T=a*Ce,m=t.y0||0,d=c>4?[.62,.65,.68]:[h[0]*1.12,h[1]*1.08,h[2]*1],y=c>4?d_:u_,_=(v,p)=>[o,x,o+v/4,x,o+v/4,x+p/8,o,x+p/8],S=(v,p)=>[v/4,f/4+.004,(v+p)/4,f/4+.004,(v+p)/4,f/4+.246,v/4,f/4+.246];if(!t.hurt){let v=[[[n,M],[g,M],[0,0,1],r],[[g,s],[n,s],[0,0,-1],r],[[g,M],[g,s],[1,0,0],l],[[n,s],[n,M],[-1,0,0],l]];for(let[p,u,L,A]of v){i.quad([[p[0],0,p[1]],[u[0],0,u[1]],[u[0],Ce,u[1]],[p[0],Ce,p[1]]],L,S(o*4,A),[1,1,1],9,1.4);let O=Math.min(a,6);if(i.quad([[p[0],Ce,p[1]],[u[0],Ce,u[1]],[u[0],O*Ce,u[1]],[p[0],O*Ce,p[1]]],L,_(A,O-1),h,c),a>O){let U=_(A,a-O),I=(O-1)/8;for(let k of[1,3,5,7])U[k]+=I;i.quad([[p[0],O*Ce,p[1]],[u[0],O*Ce,u[1]],[u[0],T,u[1]],[p[0],T,p[1]]],L,U,h,c)}}i.quad([[n,T,M],[g,T,M],[g,T,s],[n,T,s]],[0,1,0],[n,M,g,M,g,s,n,s].map(p=>p*1.6),[.8,.78,.75],7);for(let[p,u,L]of v)Hl(i,e?y.slice(0,5):y,p,u,L,T,d);if(e)return;if(c<5)for(let[p,u,L]of v)Hl(i,zd,p,u,L,Ce,d),a>5&&Hl(i,zd,p,u,L,Ce*(a-1),d);for(let[p,u,L,A]of v)for(let O=0;O<A;O++){if(si(t.id,O,L[0]*3+L[2])>.55)continue;let U=(O+.07)/A,I=(O+.93)/A,k=(w,C,F)=>[p[0]+(u[0]-p[0])*w+L[0]*C,F,p[1]+(u[1]-p[1])*w+L[2]*C],N=Hd[Math.floor(si(t.id,O,5)*Hd.length)];i.quad([k(U,.062,.138),k(I,.062,.138),k(I,.004,.17),k(U,.004,.17)],[L[0]*.5,.86,L[2]*.5],[0,.51,1,.51,1,.6,0,.6],N,13,1.35),i.quad([k(U,.062,.124),k(I,.062,.124),k(I,.062,.138),k(U,.062,.138)],L,[0,.5,1,.5,1,.51,0,.51],N,13,1.2)}if(t.junk.forEach(([p,u,L,A,O],U)=>U?kd(i,p,T,u,p+L*.8,T+O*.6,u+A*.8,Mh,.25,.627,.748,[1,1,1]):(kd(i,p,T,u,p+L,T+O+.05,u+A,10,1.2,0,.9,[h[0],h[1]*.95,h[2]*.9]),i.box(p-.01,T+O+.05,u-.01,p+L+.01,T+O+.062,u+A+.01,d,8,.6,!0))),c<5&&r>2&&a<15&&si(t.id,3,1)<.55&&f_(i,n+r*de*(.3+.4*si(t.id,4,1)),T,s+l*de*(.35+.3*si(t.id,5,1)),.085+.035*si(t.id,6,1)),t.fire&&c<5)for(let p=1;p<a-1;p++){let u=t.fire,L=t.front>0?M:s,A=t.front,O=.2,U=p*Ce+.01,I=.075,k=[.1,.09,.085];i.box(u,U,Math.min(L,L+A*I),u+O,U+.008,Math.max(L,L+A*I),k,8,.6,!0);let N=L+A*I;i.box(u,U+.05,Math.min(N,N-A*.005),u+O,U+.056,Math.max(N,N-A*.005),k,8);for(let w=0;w<=4;w++)i.box(u+w*O/4-.002,U,Math.min(N,N-A*.004),u+w*O/4+.002,U+.055,Math.max(N,N-A*.004),k,8);if(p<a-2){let w=u+.03,C=u+O-.03,[F,B]=p%2?[w,C]:[C,w],G=L+A*.03,V=L+A*.055;i.quad([[F,U,G],[F,U,V],[B,U+Ce,V],[B,U+Ce,G]],[0,1,0],[0,0,.1,0,.1,.1,0,.1],k,8),i.quad([[F,U,V],[F,U,G],[B,U+Ce,G],[B,U+Ce,V]],[0,-1,0],[0,0,.1,0,.1,.1,0,.1],k,8)}}return}let b=(v,p,u)=>{let L=0;for(let k=0;k<8;k++){let N=v-(k&1),w=p-(k>>1&1),C=u-(k>>2);if(N>=0&&w>=0&&C>=0&&N<r&&w<a&&C<l&&!Yi(t,N,w,C)){L=1;break}}let A=n+v*de,O=m+p*Ce,U=s+u*de;if(!L)return[A,O,U];let I=t.id*17;return[A+(si(v+I,p,u)-.5)*.13,Math.max(m,O+(p?si(v,p+I,u+5)-.5:0)*.1),U+(si(v,p+9,u+I)-.5)*.13]};for(let v=0;v<a;v++)for(let p=0;p<l;p++)for(let u=0;u<r;u++)if(Yi(t,u,v,p))for(let L=0;L<6;L++){let A=ba[L],O=u+A[0],U=v+A[1],I=p+A[2];if(Yi(t,O,U,I)||U<0&&!t.y0)continue;let k=Vl[L].map(w=>b(u+w[0],v+w[1],p+w[2])),N=O<0||I<0||O>=r||I>=l;if(L===2&&U>=t.full)i.quad(k,A,k.flatMap(w=>[w[0]*1.6,w[2]*1.6]),[.8,.78,.75],7);else if(L===2||L===3)i.quad(k,A,k.flatMap(w=>[w[0]/de,w[2]/de]),[1,1,1],h_);else if(!N)i.quad(k,A,[0,0,1,0,1,1,0,1],[.35+si(u+t.id,v,p),si(v,p+t.id,u),si(p,u,v+t.id)],c_,1.2);else{let w=L===4?u:L===5?r-1-u:L===0?l-1-p:p,C=(Yi(t,u+(A[0]?0:1),v,p+(A[0]?1:0))?0:.12)+(Yi(t,u,v+1,p)||v===a-1?0:.15),F=v+(t.lift||0);if(F===0)i.quad(k,A,S(o*4+w,1),[1,1,1],9,1.4-C);else{let B=o+w/4,G=x+(F-1)/8;i.quad(k,A,[B,G,B+.25,G,B+.25,G+.125,B,G+.125],h,c,1-C)}if(v===a-1&&a+(t.lift||0)>=t.full){let B=k[3],G=k[2],V=k[2][1],ct=L===4?u===0:L===5?u===r-1:L===0?p===l-1:p===0,mt=L===4?u===r-1:L===5?u===0:L===0?p===0:p===l-1;Hl(i,y,[B[0],B[2]],[G[0],G[2]],A,V,d,ct?1:0,mt?1:0)}}}}var Hd=[[1,.25,.2],[.25,.55,.4],[.95,.8,.55],[.3,.4,.65],[.85,.5,.2],[.6,.25,.35]],p_=()=>{let i=l_(41),t=[],e=[],n=0;for(let s=-9;s<Zi+9;s++)for(let r=-6;r<Ni+6;r++){let a=r>=0&&s>=0&&r<Ni&&s<Zi,l=(r+.5)*Xn-fn,c=(s+.5)*qn-pn,h=Math.hypot(l,c),o={cx:l,cz:c,list:[],inside:a};if(!(h>62)){for(let x of[0,1]){let f=0;for(;f<15;){let g=2+Math.floor(i()*3);15-f-g<2&&(g=15-f);let M=i(),T=5+Math.floor(i()**1.3*6);M>.8&&g>2&&(T=11+Math.floor(i()*8)),a||(T=Math.round(6+i()*10+(M>.7?12+i()*40:0)*Yt((h-18)/20)));let m=4,d=l-7.5*de+f*de,y=c+(x?0:-4*de),_=T>8?[2,3,5,6,1,2][Math.floor(i()*6)]:[0,1,2,3,4,0,1,4,5][Math.floor(i()*9)],S=.8+i()*.4,b=(i()-.5)*.1,v={id:n++,x:d,z:y,nx:g,ny:T,nz:m,full:T,l:_,col:[S*(1+b),S,S*(1-b)],a:Math.floor(i()*4)/4,s:Math.floor(i()*8)/8,row:Math.floor(i()*4),cells:null,hurt:!1,junk:[],block:o,front:x?1:-1,y0:0,fire:0};if(a){v.cells=new Uint8Array(g*T*m).fill(1);for(let p=0;p<2+i()*3;p++){let u=.08+i()*.22,L=.08+i()*.2;v.junk.push([d+.1+i()*(g*de-u-.2),y+.1+i()*(m*de-L-.2),u,L,.06+i()*.16])}i()<.45&&(v.fire=d+.1+i()*(g*de-.4))}o.list.push(v),f+=g}}(a?t:e).push(o)}}return{blocks:t,outer:e}};function Vd(i,t,e,n){let{blocks:s,outer:r}=p_(),a=[],l=new Set,c=new sn;i.add(c);let h=0,o=0,x=t.solids,f=d=>{let y=new Sa;for(let S of d.list)S.ny&&yh(y,S);let _=y.geo();d.mesh?(d.mesh.geometry.dispose(),d.mesh.geometry=_):(d.mesh=new Te(_,e),d.mesh.matrixAutoUpdate=!1,c.add(d.mesh),x.add(d.mesh)),d.mesh.visible=y.k>0},g=()=>{o=h=0;for(let d of a)i.remove(d.m);a.length=0;for(let d of s){for(let y of d.list)y.ny=y.full,y.cells=new Uint8Array(y.nx*y.ny*y.nz).fill(1),y.hurt=!1,y.dead=!1,h+=y.cells.length;f(d)}t.dirty=!0};g();{let d={};for(let y of r){let _=Math.floor((Math.atan2(y.cx,y.cz)/Math.PI+1)*8)%16;(d[_]||=[]).push(y)}for(let y of Object.values(d)){let _=new Sa;for(let b of y)for(let v of b.list)yh(_,v,Math.hypot(b.cx,b.cz)>30);let S=new Te(_.geo(),e);S.matrixAutoUpdate=!1,c.add(S),x.add(S)}}let M=(d,y,_)=>{let S=[],b=Math.floor((d-_+fn)/Xn),v=Math.floor((d+_+fn)/Xn),p=Math.floor((y-_+pn)/qn),u=Math.floor((y+_+pn)/qn);for(let L=Math.max(0,p);L<=Math.min(Zi-1,u);L++)for(let A=Math.max(0,b);A<=Math.min(Ni-1,v);A++)for(let O of s[L*Ni+A].list)!O.dead&&d+_>O.x&&y+_>O.z&&d-_<O.x+O.nx*de&&y-_<O.z+O.nz*de&&S.push(O);return S};s.sort((d,y)=>d.cz-y.cz||d.cx-y.cx);let T=(d,y,_,S)=>Z(d.x+(y+.5)*de,(d.y0||0)+(_+.5)*Ce,d.z+(S+.5)*de),m={near:M,falls:a,blocks:s,top(d,y,_){let S=0;for(let b of M(d,y,.06)){let v=Math.floor((d-b.x)/de),p=Math.floor((y-b.z)/de);if(!(v<0||p<0||v>=b.nx||p>=b.nz)){for(let u=Math.min(b.ny-1,Math.floor(_/Ce+.01)-1);u>=0;u--)if(Yi(b,v,u,p)){S=Math.max(S,(u+1)*Ce);break}}}return S},fresh:g,share:()=>o/h,solid(d,y=0,_=0){if(d.y>4.6||Math.abs(d.x)>fn||Math.abs(d.z)>pn)return null;for(let S of M(d.x,d.z,y))if(!(d.y-y>S.ny*Ce))for(let b=Math.max(0,Math.floor((d.z-y-S.z)/de));b<=Math.min(S.nz-1,Math.floor((d.z+y-S.z)/de));b++)for(let v=Math.max(0,Math.floor((d.x-y-S.x)/de));v<=Math.min(S.nx-1,Math.floor((d.x+y-S.x)/de));v++)for(let p=Math.max(_,Math.floor((d.y-y)/Ce));p<=Math.min(S.ny-1,Math.floor((d.y+y)/Ce));p++){if(!Yi(S,v,p,b))continue;let u=Math.max(S.x+v*de-d.x,0,d.x-S.x-(v+1)*de),L=Math.max(S.z+b*de-d.z,0,d.z-S.z-(b+1)*de),A=Math.max(p*Ce-d.y,0,d.y-(p+1)*Ce);if(u*u+A*A+L*L<=y*y)return S}return null},hit(d,y,_,S){let b=0;for(let v of M(d.x,d.z,y)){if(d.y-y>v.ny*Ce)continue;let p=0;for(let u=0;u<v.ny;u++)for(let L=0;L<v.nz;L++)for(let A=0;A<v.nx;A++){if(!Yi(v,A,u,L))continue;let O=Math.max(v.x+A*de-d.x,0,d.x-v.x-(A+1)*de),U=Math.max(v.z+L*de-d.z,0,d.z-v.z-(L+1)*de),I=Math.max(u*Ce-d.y,0,d.y-(u+1)*Ce);O*O+I*I+U*U>y*y||(v.cells[A+v.nx*(L+v.nz*u)]=0,p++,n.crumb(T(v,A,u,L),_,v,S))}p&&(o+=p,b+=p,v.hurt=!0,l.add(v.block),this.stand(v))}return b},stand(d){let{nx:y,ny:_,nz:S,cells:b}=d,v=y*S,p=new Uint8Array(b.length),u=[],L=_;for(let w=0;w<_;w++){let C=0;for(let F=0;F<v;F++)C+=b[w*v+F];if(C<v*.79){L=w;break}}for(let w=0;w<v;w++)b[w]&&(p[w]=1,u.push(w));for(;u.length;){let w=u.pop(),C=Math.floor(w/v),F=Math.floor(w%v/y),B=w%y;for(let[G,V,ct]of ba){let mt=C+V;if(!(mt>L)&&Yi(d,B+G,mt,F+ct)){let X=B+G+y*(F+ct+S*mt);p[X]||(p[X]=1,u.push(X))}}}let A=_,O=0;for(let w=0;w<b.length;w++)b[w]&&!p[w]&&(A=Math.min(A,Math.floor(w/v)),O++);if(!O)return this.trim(d);let U={...d,junk:[],hurt:!0,cells:new Uint8Array(v*(_-A)),ny:_-A,lift:A,full:_,y0:A*Ce,src:d,v:0,tilt:0,ax:Math.random()-.5,az:Math.random()-.5,n:O},I=0,k=0,N=0;for(let w=0;w<v;w++)A&&!b[(A-1)*v+w]&&(I+=w%y-(y-1)/2,k+=Math.floor(w/y)-(S-1)/2,N++);N&&(U.ax+=k/N*.9,U.az-=I/N*.9);for(let w=A*v;w<b.length;w++)b[w]&&!p[w]&&(U.cells[w-A*v]=1,b[w]=0);if(o+=O,O<5){for(let w=0;w<U.cells.length;w++)U.cells[w]&&n.crumb(T(U,w%y,Math.floor(w/v),Math.floor(w%v/y)),Z(),d);this.trim(d);return}this.trim(d),U.m=new Te(new Oe,e),U.c=Z(U.x+y*de/2,U.y0,U.z+S*de/2),this.shape(U),i.add(U.m),a.push(U),n.collapse(U,O)},shape(d){let y=new Sa,_=d.x,S=d.z,b=d.y0;d.x=-d.nx*de/2,d.z=-d.nz*de/2,d.y0=1e-6,yh(y,d),d.x=_,d.z=S,d.y0=b,d.m.geometry.dispose(),d.m.geometry=y.geo()},trim(d){let y=d.nx*d.nz;for(;d.ny>0&&!d.cells.subarray((d.ny-1)*y,d.ny*y).some(_=>_);)d.ny--;d.ny||(d.dead=!0)},update(d){for(let y=a.length-1;y>=0;y--){let _=a[y],S=_.src,b=_.nx*_.nz,v=S.ny*Ce;_.v+=1.9*d,_.y0-=_.v*d,_.tilt=Math.min(.3,_.tilt+d*(.05+_.v*.09));let p=Math.hypot(_.ax,_.az)||1;if(_.m.position.set(_.c.x,_.y0,_.c.z),_.m.rotation.set(_.ax/p*_.tilt,0,_.az/p*_.tilt),_.y0<v-Ce*.5){for(let u=0;u<b;u++)_.cells[u]&&(u%_.nx===0||u%_.nx===_.nx-1||u<_.nx||u>=b-_.nx)&&n.crumb(Z(_.x+(u%_.nx+.5)*de,Math.max(.06,v),_.z+(Math.floor(u/_.nx)+.5)*de),Z((u%_.nx-(_.nx-1)/2)*.5,.5,(Math.floor(u/_.nx)-(_.nz-1)/2)*.5),S,!0);if(n.thud(Z(_.c.x,v,_.c.z),_),_.cells=_.cells.slice(b),_.ny--,_.lift++,_.y0+=Ce,_.v*=.62,S.ny){let u=S.ny-1;for(let L=0;L<b;L++)S.cells[u*b+L]&&(S.cells[u*b+L]=0,o++);S.hurt=!0,m.trim(S),l.add(S.block)}if(_.ny<=0||!_.cells.some(u=>u)){i.remove(_.m),_.m.geometry.dispose(),a.splice(y,1),n.down(_);continue}m.shape(_)}}if(l.size){let y=0;for(let _ of l)if(f(_),l.delete(_),++y>1)break;t.dirty=!0}}};return m}var ze=(i,t)=>i+Math.random()*(t-i),Qe=new qe,n1=new ue().makeScale(0,0,0),Gd=1/15,Ji=Z(),$i=Z(),yr=new Ae,fs=Z(),Sh=2.6,m_=["taxi","cop","sedan","wagon","pick","amb","tank","gas","zep1"],Wd=["#8d2f26","#2f4c6b","#3c4a3a","#c9c2b0","#23262b","#9a8a68","#6d7f8a","#5c2b3a","#dedbd2","#a55a2a"];function Xd(i,t,e,n){let r=`attribute vec4 tint; void main(){ vec3 p=position; float k=fract(tint.a), big=tint.a; if(big>.01){ vec3 s=sin(p.yzx*6.3+tint.r*9.)*cos(p.zxy*5.1+tint.g*7.); p.y*=1.-.62*big; p.y+=s.y*.1*big*step(.3,position.y); p.xz*=1.+.1*big; p+=s*.055*big; } vec4 w=instanceMatrix*vec4(p*${Gd.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; if(big>.01) vN+=sin(position*3.7+tint.rgb*9.)*.28*big*length(instanceMatrix[0].xyz); vC=tint; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,l=t.flat(r,"vec3 n=normalize(vN); vec3 t=texture2D(uR,vU).rgb; float m=smoothstep(.4,.7,texture2D(uM,vU).r); t=mix(t,t*vC.rgb*1.9,m); t*=1.-.35*vC.a; vec3 v=normalize(vP-uCam), r=reflect(v,n); float s=lit(vP+n*.02); c=day(t,n,s)*mix(.35,1.,smoothstep(0.,.045,vP.y)); float lum=dot(t,vec3(.33)), f=(.04+.5*pow(1.-max(0.,-dot(v,n)),4.))*(1.-.7*vC.a); vec3 sk=mix(uHaze*.8,vec3(.4,.46,.66),smoothstep(.0,.7,r.y)); sk=mix(vec3(.08,.07,.07),sk,smoothstep(-.05,.18,r.y)); sk+=vec3(20.,12.,6.)*pow(max(0.,dot(r,uSun)),160.)*s; c=mix(c,sk,f);",{u:{uR:{value:t.cars},uM:{value:t.paint}},side:Ve}),c=(U,I,k)=>{let N=new fi(U,k,I);N.frustumCulled=!1,N.instanceMatrix.setUsage(Ci);let w=new jn(new Float32Array(I*4),4);return w.setUsage(Ci),U.setAttribute("tint",w),N.count=0,i.add(N),{I:N,t:w}},h=U=>{let I=ds(U),k=new Oe;return k.setAttribute("position",new De(I.pos,3)),k.setAttribute("normal",new De(I.nor,3)),k.setAttribute("uv",new De(I.uv,2)),k},o=m_.map((U,I)=>[c(h(`${I<6?"car_":""}${U}_near`),26,l),c(h(`${I<6?"car_":""}${U}_far`),52,l)]),x=(()=>{let U=[],I=[],k=[],N=(F,B,G,V,ct)=>{F.index&&(F=F.toNonIndexed()),F.computeVertexNormals();let mt=F.attributes.position,X=F.attributes.normal;for(let ut=0;ut<mt.count;ut++)U.push(mt.getX(ut)+B,mt.getY(ut)+G,mt.getZ(ut)+V),ct?(Ji.set(mt.getX(ut),mt.getY(ut)+.3,mt.getZ(ut)).normalize(),I.push(Ji.x,Ji.y,Ji.z)):I.push(X.getX(ut),X.getY(ut),X.getZ(ut)),k.push(ct,0)};N(new gn(.09,.17,3.2,6),0,1.6,0,0);for(let F=0;F<5;F++){let B=F*2.5,G=new gn(.025,.07,1.9,4).translate(0,.95,0).rotateZ(.62).rotateY(B);N(G,0,2.5+F*.22,0,0)}let w=(F,B)=>{let G=Math.sin(F*91.7+B*47.3)*43758.5;return G-Math.floor(G)};for(let F=0;F<46;F++){let B=w(F,1)*6.283,G=w(F,2)*2-1,V=.75+.55*w(F,3),ct=Math.sqrt(1-G*G)*V*1.35,mt=Math.cos(B)*ct,X=4.2+G*V*1.35,ut=Math.sin(B)*ct,wt=new Dn(1.75,1.75).toNonIndexed();yr.setFromEuler(new Mn(w(F,4)*6.28,w(F,5)*6.28,w(F,6)*6.28)),wt.applyQuaternion(yr);let Bt=wt.attributes.position,gt=wt.attributes.uv;for(let Lt=0;Lt<Bt.count;Lt++)U.push(Bt.getX(Lt)+mt,Bt.getY(Lt)+X,Bt.getZ(Lt)+ut),Ji.set(mt+Bt.getX(Lt)*.5,X-3.7+Bt.getY(Lt)*.5,ut+Bt.getZ(Lt)*.5).normalize(),I.push(Ji.x,Ji.y,Ji.z),k.push(1+gt.getX(Lt)*.98,gt.getY(Lt))}let C=new Oe;return C.setAttribute("position",new _e(U,3)),C.setAttribute("normal",new _e(I,3)),C.setAttribute("uv",new _e(k,2)),C})(),f=(()=>{let U=Object.assign(document.createElement("canvas"),{width:256,height:256}),I=U.getContext("2d"),k=7,N=()=>(k=k*16807%2147483647)/2147483647;I.lineCap="round";for(let C=0;C<9;C++){I.save(),I.translate(128,128),I.rotate(C/9*6.283+N()*.4);let F=62+N()*48;I.strokeStyle="rgb(70,60,60)",I.lineWidth=2.5,I.beginPath(),I.moveTo(0,0),I.lineTo(F,0),I.stroke();for(let B=12;B<F+8;B+=8)for(let G of[-1,1]){I.save(),I.translate(B,0),I.rotate(G*(.65+N()*.5));let V=95+N()*160;I.fillStyle=`rgb(${V},${V},${V})`,I.beginPath(),I.ellipse(11,0,11+N()*4,5+N()*2,0,0,7),I.fill(),I.strokeStyle="rgba(0,0,0,.35)",I.lineWidth=1,I.beginPath(),I.moveTo(0,0),I.lineTo(20,0),I.stroke(),I.restore()}I.restore()}let w=new Wi(U);return w.anisotropy=4,w})(),g=c(new Dn(1,1).rotateX(-Math.PI/2),420,new rn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec4 tint; varying vec2 u; varying float a; void main(){ u=uv*2.-1.; a=tint.a; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; varying float a; void main(){ vec2 q=max(abs(u)-.45,0.)/.55; gl_FragColor=vec4(.012,.01,.012,a*pow(max(0.,1.-length(q)),1.6)); }"}));g.I.renderOrder=2;let M=[[.2,.42],[.2,.42],[.2,.42],[.2,.42],[.21,.45],[.23,.48],[.32,.6],[.26,.7]],T=c(x,170,t.flat(`attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*${Gd.toFixed(5)},1.); if(uv.x>.5) w.xyz+=sin(uT*1.3+w.xyz*4.)*.004*(position.y-2.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=vec4(tint.rgb,step(.99,uv.x)); vU=uv-vec2(1.,0.); gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); vec4 k=texture2D(uR,vU); if(vC.a>.5&&k.a<.38) discard; vec3 t=vC.a>.5?vC.rgb*(.25+1.25*k.r):vec3(.12,.085,.06); float s=mix(.3,1.,lit(vP+n*.05)); c=day(t,n,s)*mix(.55,1.,clamp((vP.y-.18)*6.,0.,1.)); if(vC.a>.5){ vec3 v=normalize(vP-uCam); c+=t*vec3(3.4,2.6,.9)*pow(max(0.,dot(v,uSun)),3.)*s*.7; }",{side:Ve,u:{uR:{value:f}}})),m=230,d=(()=>{let U=new mi(1,1,1,2,2,2).toNonIndexed(),I=U.attributes.position;for(let k=0;k<I.count;k++){let N=I.getX(k),w=I.getY(k),C=I.getZ(k),F=B=>{let G=Math.sin(N*12.9+w*78.2+C*37.7+B)*43758.5;return G-Math.floor(G)-.5};I.setXYZ(k,N+F(1)*.32,w+F(2)*.32,C+F(3)*.32)}return U.computeVertexNormals(),U})(),y=c(d,m,t.flat("attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=tint; vU=(abs(normal.y)>.6?position.xz:abs(normal.x)>.5?position.zy:position.xy)*.22+tint.xy; gl_Position=projectionMatrix*viewMatrix*w; }","vec3 n=normalize(vN); vec3 t=texture(uW,vec3(vU,vC.a)).rgb*mix(.6,1.1,vC.z); c=day(t,n,lit(vP+n*.02))*mix(.4,1.,smoothstep(0.,.05,vP.y));",{u:{uW:{value:t.wall}}})),_=[],S=0;{let U=t.flat("attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*vec3(.3,.22,.26),1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=tint; vU=(abs(normal.y)>.6?position.xz:abs(normal.x)>.5?position.zy:position.xy)*.5+tint.xy; gl_Position=projectionMatrix*viewMatrix*w; }","vec3 n=normalize(vN); float k=step(.5,fract(sin(dot(floor(vU*2.+n.xy*2.),vec2(12.9,78.2)))*437.5)); vec3 t=texture(uW,vec3(vU,mix(10.,8.,k))).rgb; c=day(t,n,lit(vP+n*.02))*mix(.4,1.,smoothstep(0.,.05,vP.y));",{u:{uW:{value:t.wall}}}),I=d.clone(),k=d.clone();o.push([c(I,26,U),c(k,26,U)])}let b=[],v=[],p={cars:b,woods:v,bits:_,held:[null,null]},u=U=>U.rgb,L=U=>{U.ns?(U.p.x=-fn+U.line*Xn+U.dir*-.27,U.a=U.dir>0?0:Math.PI):(U.p.z=-pn+U.line*qn+U.dir*.27,U.a=U.dir>0?Math.PI/2:-Math.PI/2)};p.fresh=()=>{b.length=v.length=0,_.length=0,S=0,y.I.count=0,p.held=[null,null];let U=I=>{let k=I.t??[0,2,3,4,2,0,3,2,4,1,5][Math.floor(Math.random()*11)];if(b.filter(w=>w.t===k).length>=26)return;let N=new ee(Wd[Math.floor(Math.random()*Wd.length)]);b.push({v:Z(),w:Z(),q:new Ae,hurt:0,st:"drive",sp:0,...I,t:k,rgb:[N.r,N.g,N.b]})};for(let I=0;I<=Ni;I++)for(let k=-pn+.4;k<pn;k+=ze(.8,1.8))U({ns:!0,line:I,dir:Math.random()<.5?1:-1,p:Z(0,0,k),max:ze(.35,.7)});for(let I=0;I<=Zi;I++)for(let k=-fn+.4;k<fn;k+=ze(.9,2.2))U({ns:!1,line:I,dir:Math.random()<.5?1:-1,p:Z(k,0,0),max:ze(.35,.7)});for(let I of b)L(I);for(let I of e.blocks)for(let k of[-1,1])for(let N=-2.9;N<2.9;N+=.46)if(Math.random()<.3){U({st:"still",p:Z(I.cx+N,0,I.cz+k*2.04)});let w=b[b.length-1];w.a=k>0?-Math.PI/2:Math.PI/2}for(let I of b)I.a===void 0&&L(I);[...e.blocks].sort(()=>Math.random()-.5).slice(0,20).forEach((k,N)=>{let w=N%2?1:-1,C=ze(-2.2,2.2);for(let F=b.length-1;F>=0;F--){let B=b[F];B.st==="still"&&Math.abs(B.p.x-k.cx-C)<.52&&Math.abs(B.p.z-k.cz-w*2.05)<.1&&b.splice(F,1)}U({t:7,st:"still",p:Z(k.cx+C,0,k.cz+w*2.05),a:w>0?-Math.PI/2:Math.PI/2})});for(let I of e.blocks)for(let k of[-1,1])for(let N=-2.95;N<3;N+=.85)Math.random()<.55&&v.length<165&&v.push({p:Z(I.cx+N+ze(-.1,.1),0,I.cz+k*1.82),a:ze(0,6),s:ze(.55,.95),rgb:[ze(.1,.26),ze(.17,.25),ze(.03,.06)],q:new Ae,v:Z(),w:Z(),st:"still"})},p.crumb=(U,I,k,N)=>{let w=N?1:2;for(let C=0;C<w;C++){let F=_[S%m]||={p:Z(),v:Z(),w:Z(),q:new Ae};S++,F.p.copy(U).add(Z(ze(-.12,.12),ze(-.06,.06),ze(-.12,.12))),F.v.copy(I).multiplyScalar(ze(.3,.75)).add(Z(ze(-.5,.5),ze(.1,.9),ze(-.5,.5))),F.w.set(ze(-6,6),ze(-6,6),ze(-6,6));let B=ze(.05,.15);F.s=[B*ze(.8,1.7),B*ze(.4,.9),B*ze(.7,1.3)],F.c=[Math.random(),Math.random(),Math.random(),k.l<5&&k.l!==2&&Math.random()<.5?10:8],F.live=!0}};let A=(U,I)=>{U.hurt=Math.max(U.hurt,Yt(I*.22,.25,.8))};p.fling=(U,I)=>{(U.st==="drive"||U.st==="still"||U.st==="hunt")&&(U.q.setFromAxisAngle(fs.set(0,1,0),U.a||0),U.p.y=Math.max(U.p.y,.03)),U.st="loose",U.v.copy(I),U.w.set(ze(-1,1),ze(-1,1),ze(-1,1)).multiplyScalar(2+I.length()*1.6),U.hot=0},p.find=(U,I,k=b)=>{let N=null,w=I;for(let C of k){if(C.gone||C.st==="held"||C.st==="sky")continue;let F=Ji.copy(C.p).setY(C.p.y+.04).distanceTo(U);F<w&&(w=F,N=C)}return N},p.step=(U,I)=>U.hurt<.95?(U.hurt=1,U.st=U.st==="loose"?"loose":"wreck",U.a!==void 0&&U.st==="wreck"&&U.q.setFromAxisAngle(fs.set(0,1,0),U.a),!0):!1;let O=0;return p.update=(U,I,k)=>{O++;for(let w=0;w<b.length;w++){let C=b[w];if(!C.gone){if(C.st==="drive"){let F=C.dir,B=C.ns?"z":"x",G=C.ns?pn:fn,V=C.want??C.max;if((w+O)%6===0){V=C.max;let ct=I.x-C.p.x,mt=I.z-C.p.z;(C.ns?Math.abs(ct):Math.abs(mt))<.4&&(C.ns?mt:ct)*F>-.1&&(C.ns?mt:ct)*F<1.3&&(V=0);for(let X of b){if(X===C||X.gone||X.st==="held")continue;let ut=C.ns?X.p.x-C.p.x:X.p.z-C.p.z,wt=(X.p[B]-C.p[B])*F;Math.abs(ut)<.16&&wt>0&&wt<.55&&X.p.y<.3&&!(X.st==="drive"&&X.ns!==C.ns&&wt<.2)&&(V=Math.min(V,X.st==="drive"&&X.ns===C.ns&&wt>.42?X.sp:0))}C.want=V}C.sp+=Yt(V-C.sp,-U*2.2,U*.5),C.p[B]+=C.sp*F*U,C.p[B]*F>G&&(C.p[B]=-G*F)}else if(C.st==="loose"){C.v.y-=Sh*U,C.v.multiplyScalar(1-U*.15),C.p.addScaledVector(C.v,U);let F=C.w.length();F>.01&&C.q.premultiply(yr.setFromAxisAngle(fs.copy(C.w).divideScalar(F),F*U));let B=C.v.length();if(B>.9&&!C.dud&&e.solid($i.copy(C.p).setY(C.p.y+.04),.1)){if(A(C,B),k.crash(C,B,!0),C.thrown&&B>1.6){C.gone=!0;continue}C.v.multiplyScalar(-.25)}if(C.p.y<.02){if(C.p.y=.02,C.v.y<-.5&&(A(C,B),k.crash(C,B,!1),C.thrown&&B>2.2)){C.gone=!0;continue}if(C.v.y=Math.abs(C.v.y)*.28,C.v.x*=.7,C.v.z*=.7,C.w.multiplyScalar(.6),B<.35){C.st="wreck",C.thrown=!1,$i.set(0,1,0).applyQuaternion(C.q);let G=Math.abs($i.y)>.5?Z(0,Math.sign($i.y),0):$i.clone().setY(0).normalize();C.q.premultiply(yr.setFromUnitVectors($i,G)),C.p.y=Math.abs(G.y)<.5?.06:G.y<0?.1*(1-C.hurt*.5):0}}(Math.abs(C.p.x)>60||Math.abs(C.p.z)>60)&&(C.gone=!0)}}}o.forEach(w=>w.forEach(C=>C.I.count=0));for(let w of b){if(w.gone)continue;let C=Math.hypot(w.p.x-I.x,w.p.z-I.z);if(C>26&&w.st!=="sky")continue;let F=o[w.t][C<4.4||w.st==="held"||w.st==="sky"?0:1],B=F.I.count;B>=F.I.instanceMatrix.count||(Qe.position.copy(w.p),w.st==="drive"||w.st==="still"||w.st==="hunt"?Qe.quaternion.setFromAxisAngle(fs.set(0,1,0),w.a):Qe.quaternion.copy(w.q),Qe.scale.setScalar(1),Qe.updateMatrix(),F.I.setMatrixAt(B,Qe.matrix),F.t.setXYZW(B,...w.rgb,w.hurt),F.I.count++)}o.forEach(w=>w.forEach(C=>{C.I.visible=C.I.count>0,C.I.instanceMatrix.needsUpdate=C.t.needsUpdate=!0}));{let w=0,C=(F,B,G,V,ct,mt)=>{w>=420||(Qe.position.set(F,.005,B),Qe.quaternion.setFromAxisAngle(fs.set(0,1,0),G),Qe.scale.set(V,1,ct),Qe.updateMatrix(),g.I.setMatrixAt(w,Qe.matrix),g.t.setXYZW(w++,0,0,0,mt))};for(let F of b){if(F.gone||F.st==="held"||F.st==="sky"||F.p.y>1||Math.hypot(F.p.x-I.x,F.p.z-I.z)>14)continue;let B=M[F.t]||[.3,.3],G=F.a||0;F.st!=="drive"&&F.st!=="still"&&F.st!=="hunt"&&($i.set(0,0,1).applyQuaternion(F.q),G=Math.atan2($i.x,$i.z)),C(F.p.x,F.p.z,G,B[0]+F.p.y*.3,B[1]+F.p.y*.3,.85*(1-Math.min(1,F.p.y)))}for(let F of v)!F.gone&&F.st==="still"&&Math.hypot(F.p.x-I.x,F.p.z-I.z)<9&&C(F.p.x,F.p.z,0,.42*F.s,.42*F.s,.55);for(let F of p.men||[])!F.st&&Math.hypot(F.p.x-I.x,F.p.z-I.z)<5&&C(F.p.x,F.p.z,0,.075,.075,.6);for(let F of p.air||[]){let B=F.p.y,G=F.kind==="heli"?.9:.7;B<5&&C(F.p.x,F.p.z,0,G+B*.1,G+B*.1,.5*(1-B/6))}g.I.count=w,g.I.instanceMatrix.needsUpdate=g.t.needsUpdate=!0}let N=0;for(let w of v)if(!w.gone){if(w.st==="loose"&&(w.v.y-=Sh*U,w.p.addScaledVector(w.v,U),w.q.premultiply(yr.setFromAxisAngle(fs.copy(w.w).normalize(),w.w.length()*U)),w.p.y<-.4)){w.gone=!0;continue}Math.hypot(w.p.x-I.x,w.p.z-I.z)>11||(Qe.position.copy(w.p),w.st==="loose"?Qe.quaternion.copy(w.q):Qe.quaternion.setFromAxisAngle(fs.set(0,1,0),w.a),Qe.scale.setScalar(w.s),Qe.updateMatrix(),T.I.setMatrixAt(N,Qe.matrix),T.t.setXYZW(N++,...w.rgb,1))}T.I.count=N,T.I.instanceMatrix.needsUpdate=T.t.needsUpdate=!0;for(let w=0;w<_.length;w++){let C=_[w];if(!C.live)continue;C.v.y-=Sh*U,C.p.addScaledVector(C.v,U);let F=C.w.length();F>.01&&C.q.premultiply(yr.setFromAxisAngle(fs.copy(C.w).divideScalar(F),F*U));let B=C.s[1]*.35;C.p.y<B&&(C.p.y=B,C.v.y=Math.abs(C.v.y)*.2,C.v.x*=.6,C.v.z*=.6,C.w.multiplyScalar(.5),C.v.lengthSq()<.01&&(C.live=!1)),Qe.position.copy(C.p),Qe.quaternion.copy(C.q),Qe.scale.set(...C.s),Qe.updateMatrix(),y.I.setMatrixAt(w,Qe.matrix),y.t.setXYZW(w,...C.c)}y.I.count=_.length,y.I.instanceMatrix.needsUpdate=y.t.needsUpdate=!0},p.add=U=>{let I={v:Z(),w:Z(),q:new Ae,hurt:0,sp:0,rgb:[.5,.5,.5],...U};return b.push(I),I},p}var Ns=(i,t)=>i+Math.random()*(t-i),je=Z(),Ui=Z(),g_=new Ae,x_=Z(0,1,0),bh=(i,t)=>Z(-fn+i*Xn,0,-pn+t*qn);function qd(i,t,e,n,s){let r={tanks:[],ship:null};r.clear=()=>{r.tanks.length=0,r.ship=null},r.fwd=Z(0,0,-1),r.tank=l=>{let c=null,h=-9,o=Yt(Math.round((l.x+fn)/Xn),0,Ni)*Xn-fn,x=Yt(Math.round((l.z+pn)/qn),0,Zi)*qn-pn;for(let[g,M]of[[1,0],[-1,0],[0,1],[0,-1]])for(let T of[9,7.5,6,4.8]){let m=M?Z(o,0,l.z+M*T):Z(l.x+g*T,0,x),d=Math.abs(M?o-l.x:x-l.z);if(Math.abs(m.x)>fn||Math.abs(m.z)>pn||i.solid(Ui.copy(m).setY(.12),.12)||r.tanks.some(_=>_.p.distanceTo(m)<1.5))continue;let y=je.copy(m).sub(l).setY(0).normalize().dot(r.fwd)*3-(d>.9?2.5:0)+T*.06;y>h&&(h=y,c=m)}if(!c)return null;let f=t.add({t:6,st:"hunt",p:c,a:Math.atan2(l.x-c.x,l.z-c.z),fire:Ns(1,2)});return r.tanks.push(f),f},r.raise=l=>(r.ship=t.add({t:8,st:"sky",p:Z(l.x+r.fwd.x*15,5.6,l.z+r.fwd.z*15),a:Math.atan2(r.fwd.z,-r.fwd.x),hp:6,drop:4,turn:0,y:0}),r.ship),r.strike=(l,c=1)=>{let h=r.ship;if(!h||h.hp<=0)return!1;Ui.set(0,0,1).applyQuaternion(h.q),je.copy(l).sub(h.p),je.y-=.4;let o=Yt(je.dot(Ui),-1.8,1.8);return je.addScaledVector(Ui,-o).length()>.56?!1:(h.hp-=c,h.hot=1.2,n.boom(l.clone(),1.1),Ut.smash(l),s.shipHit(h),h.hp<=0&&(h.v.set(0,.1,0).addScaledVector(Ui,.9),h.t0=0,s.shipDown(h)),!0)};let a=(l,c,h)=>{let o=(c-l.a)%(Math.PI*2);return o>Math.PI&&(o-=Math.PI*2),o<-Math.PI&&(o+=Math.PI*2),l.a+=Yt(o,-h,h),Math.abs(o)};return r.update=(l,c,h)=>{for(let x=r.tanks.length-1;x>=0;x--){let f=r.tanks[x];if(f.gone||f.st!=="hunt"){f.scored||s.tank(f),r.tanks.splice(x,1);continue}f.fire-=l;let g=Math.hypot(c.x-f.p.x,c.z-f.p.z);if(f.lost=(f.p.x-c.x)*r.fwd.x+(f.p.z-c.z)*r.fwd.z<g*.3?(f.lost||0)+l:0,f.lost>2){f.scored=f.gone=!0,r.tanks.splice(x,1);continue}let M=g<11&&h;if(M)for(let T=1;T<9&&M;T++)i.solid(je.copy(f.p).setY(.17).lerp(Ui.copy(c).setY(Math.max(.3,c.y-.25)),T/9))&&(M=!1);if(M){let T=a(f,Math.atan2(c.x-f.p.x,c.z-f.p.z),l*1.1);if(g>1.7&&f.p.addScaledVector(je.set(Math.sin(f.a),0,Math.cos(f.a)),i.solid(Ui.copy(f.p).addScaledVector(je,.5).setY(.1),.1)?0:l*(g>4.4?1.1:.22)),T<.12&&f.fire<0&&g<5){f.fire=Ns(3,4.6);let m=je.set(Math.sin(f.a),0,Math.cos(f.a)).multiplyScalar(.3).add(f.p).setY(.17).clone(),d=c.clone().add(Z(0,-.2,0)).sub(m).normalize().multiplyScalar(2.7);e.shell(m,d,f),n.boom(m,.35,d),Ut.cannon(m),f.p.addScaledVector(d,-.012)}f.to=null}else{if(!f.to){let d=null,y=1e9,_=[Math.round((f.p.x+fn)/Xn),Math.round((f.p.z+pn)/qn)],S=bh(..._);if(Math.hypot(S.x-f.p.x,S.z-f.p.z)>.3)d=_;else for(let[v,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let u=[_[0]+v,_[1]+p];if(u[0]<0||u[1]<0||u[0]>Ni||u[1]>Zi)continue;let L=bh(...u),A=Math.hypot(L.x-c.x,L.z-c.z)+Math.random()*3;A<y&&(y=A,d=u)}f.to=d}let T=bh(...f.to);je.copy(T).sub(f.p).setY(0);let m=je.length();m<.06?f.to=null:a(f,Math.atan2(je.x,je.z),l*1.6)<.3&&f.p.addScaledVector(je.divideScalar(m),Math.min(m,l*.9))}for(let T of t.cars)T!==f&&!T.gone&&T.t<6&&T.hurt<.95&&T.p.y<.1&&(T.st==="drive"||T.st==="still")&&Math.hypot(T.p.x-f.p.x,T.p.z-f.p.z)<.27&&(t.step(T),T.p.distanceTo(c)<5&&Ut.crunch(T.p,.5))}let o=r.ship;if(o)if(o.hot=Math.max(0,(o.hot||0)-l),o.hp>0){o.turn+=l*.16;{let f=Math.sin(o.turn*1.6)*.9;je.set(c.x+r.fwd.x*4.6-r.fwd.z*f,3.05+Math.sin(o.turn*3)*.12+Math.max(0,c.y-1.5),c.z+r.fwd.z*4.6+r.fwd.x*f).sub(o.p)}let x=je.length();if(o.v.lerp(je.multiplyScalar(Math.min(2.2,x*.5)/(x||1)),1-Math.exp(-l)),o.p.addScaledVector(o.v,l),a(o,Math.atan2(r.fwd.z,-r.fwd.x),l*.6),o.q.setFromAxisAngle(x_,o.a),o.drop-=l,o.drop<0&&h&&Math.hypot(o.p.x-c.x,o.p.z-c.z)<6){o.drop=Ns(2.8,4);let f=o.p.clone();f.y-=.1;let g=2.1,M=Z((c.x-f.x)/g,(c.y-.2-f.y)/g+.5*1.1*g,(c.z-f.z)/g);e.shell(f,M,o,1.1),Ut.woosh(f)}(o.hp<4||o.hot>0)&&(o.y-=l)<0&&(o.y=.12,n.smoke(Z(Ns(-.2,.2),.5,Ns(-1.3,1.3)).applyQuaternion(o.q).add(o.p),o.v,1.9))}else{if(o.t0+=l,o.v.y-=.36*l,o.p.addScaledVector(o.v,l),o.q.multiply(g_.setFromAxisAngle(je.set(1,0,.3).normalize(),l*.16)),o.hurt=Math.min(.5,o.t0*.12),(o.y-=l)<0){o.y=.13,Ui.set(0,.3,Ns(-1.8,1.8)).applyQuaternion(o.q).add(o.p),n.boom(Ui.clone(),Ns(.8,1.7));for(let x of[-1.6,-.8,0,.8,1.6])je.set(0,.3,x).applyQuaternion(o.q).add(o.p),i.solid(je,.4)&&(i.hit(je.clone(),.5,o.v.clone().add(Z(0,-.5,0)),!0),Ut.wall(je,.8))}if(o.p.y<.1){o.gone=!0;for(let x of[-1.6,-.8,0,.8,1.6])s.big(Ui.set(0,.2,x).applyQuaternion(o.q).add(o.p).clone(),x);r.ship=null,s.shipEnd(o)}}},r}var en=(i,t)=>i+Math.random()*(t-i),En=new qe,Yn=Z(),Yd=new Ae,Zd=Z(0,1,0),Jd=i=>i[Math.floor(Math.random()*i.length)],__=["#8d2f26","#2f4c6b","#3c4a3a","#c9c2b0","#23262b","#9a8a68","#a55a2a","#5c2b3a","#d8a23a","#4a6f7a"].map(i=>new ee(i));function $d(i,t,e,n,s,r){let l=.06666666666666667,c=3.42,h=1.75,o=4*(c+h),x=[],f=[],g=[],M=N=>{let w=[],C=[],F=[];for(let[G,V,ct]of N){let mt=G.index?G.toNonIndexed():G;w.push(...mt.attributes.position.array),C.push(...mt.attributes.normal.array);for(let X=0;X<mt.attributes.position.count;X++)F.push(V,ct)}let B=new Oe;return B.setAttribute("position",new _e(w,3)),B.setAttribute("normal",new _e(C,3)),B.setAttribute("uv",new _e(F,2)),B},T=(N,w,C)=>{let F=new fi(N,C,w);F.frustumCulled=!1,F.instanceMatrix.setUsage(Ci);let B=new jn(new Float32Array(w*4),4);return B.setUsage(Ci),N.setAttribute("tint",B),F.count=0,i.add(F),{I:F,t:B}},m=(N,w,C,F,B,G)=>[new gn(C,C*.75,F,4,1,!0).translate(N,w-F/2,0),B,G],d=M([[new gn(.21,.17,.62,7).scale(1,1,.62).translate(0,1.15,0),0,0],[new ti(.21,7,4).scale(1,.5,.62).translate(0,1.45,0),0,0],[new ti(.125,6,4).translate(0,1.66,.01),1,0],[new ti(.14,7,4,0,6.3,0,1.5).translate(0,1.68,-.015),3,0],m(-.1,.88,.085,.86,2,1),m(.1,.88,.085,.86,2,2),m(-.25,1.44,.055,.6,0,3),m(.25,1.44,.055,.6,0,4)]),y=T(d,130,t.flat(`attribute vec4 tint; void main(){ vec3 p=position, n=normal; float run=floor(tint.a), t=uT*(run>.5?15.:7.)+fract(tint.a)*40., a=0., y0=.88; if(uv.y>2.5) y0=1.44; if(uv.y>.5) a=sin(t+(uv.y==1.||uv.y==4.?0.:3.1416))*(run>.5?.95:.45); if(run>.5&&uv.y>2.5) a+=2.5; if(run>1.5) a=uv.y>2.5?2.3:(uv.y==1.?.35:-.35); if(uv.y>.5){ float c=cos(a), s=sin(a); p.yz=vec2((p.y-y0)*c-p.z*s+y0,(p.y-y0)*s+p.z*c); n.yz=mat2(c,s,-s,c)*n.yz; } if(run<1.5) p.y+=abs(sin(t))*(run>.5?.1:.03); if(run>.5&&run<1.5&&uv.y<2.5) p.z+=p.y*.13; vec4 w=instanceMatrix*vec4(p*${l.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*n; float h=fract(tint.a*7.3); vC=vec4(uv.x<.5?tint.rgb:uv.x<1.5?mix(vec3(.62,.36,.24),vec3(.22,.11,.07),step(.6,h)):uv.x<2.5?tint.bgr*.3+vec3(.03):vec3(.05,.03,.02)*(1.+h*3.),1.); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); c=day(vC.rgb,n,lit(vP+n*.01));")),_=M([[new gn(.06,.11,6.2,6).translate(0,3.1,0),0,0],[new mi(1.5,.07,.07).translate(.7,6.2,0),0,0],[new mi(.6,.13,.26).translate(1.45,6.14,0),1,0],[new gn(.17,.2,.5,6).translate(0,.25,0),0,0]]),S=M([[new gn(.15,.18,.7,7).translate(0,.35,0),2,0],[new ti(.17,7,4,0,6.3,0,1.6).translate(0,.68,0),2,0],[new gn(.08,.08,.56,6).rotateZ(1.57).translate(0,.48,0),2,0]]),b=t.flat(`attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*${l.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=vec4(uv.x<.5?vec3(.05,.07,.06):uv.x<1.5?vec3(.5,.46,.36):vec3(.5,.06,.03),tint.a); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); c=day(vC.rgb,n,lit(vP+n*.02));"),v=T(_,150,b),p=T(S,40,b),u={P:x,lamps:f,taps:g},L=(N,w,C,F=0)=>{w=(w%o+o)%o;let B=2*c,G=2*h,V=c+F,ct=h+F;return w<B?C.set(N.cx-c+w,0,N.cz+ct):w<B+G?C.set(N.cx+V,0,N.cz+h-(w-B)):w<2*B+G?C.set(N.cx+c-(w-B-G),0,N.cz-ct):C.set(N.cx-V,0,N.cz-h+(w-2*B-G)),C},A=(N,w,C)=>{for(let F=0;F<12;F++){N.B=Jd(e.blocks),N.s=en(0,o),L(N.B,N.s,N.p,N.off);let B=Math.hypot(N.p.x-w.x,N.p.z-w.z);if(B<9&&(C?B>.8:B>4.5))break}N.run=0,N.y=0,N.st=0,N.hand=null};u.fresh=N=>{x.length=f.length=g.length=0;for(let w=0;w<95;w++){let C={p:Z(),v:Z(),off:en(-.05,.06),dir:Math.random()<.5?1:-1,sp:en(.07,.11),a:0,c:Jd(__),id:en(.02,.98),calm:0};A(C,N,!0),x.push(C)}for(let w of e.blocks){for(let[C,F]of[[1.6,-Math.PI/2],[5.2,-Math.PI/2],[2*c+2*h+1.6,Math.PI/2],[2*c+2*h+5.2,Math.PI/2]])f.push({p:L(w,C,Z(),.14),a:F,q:new Ae,st:0,v:0});g.push({p:L(w,en(.5,2*c-.5),Z(),.12),a:en(0,6),q:new Ae,st:0,water:0})}},u.empty=(N,w=5)=>{if(N.fled)return;N.fled=!0;let C=0;for(let F of x){if(C>=w)break;if(F.st||F.run&&F.calm>1||F.seen)continue;let B=N.nx*de;F.p.set(N.x+en(.1,B-.1),0,N.z+(N.front>0?N.nz*de+.06:-.06)),F.run=1,F.calm=en(5,8),F.v.set(en(-.5,.5),0,N.front),F.B=N.block,C++}C&&Ut.scream(Yn.set(N.x,.2,N.z))};let O=N=>{N.st=1,N.t=9,N.p.y=0,N.tilt=en(-.2,.2)};u.squash=(N,w,C,F=!0)=>{let B=0;if(N.y>.42)return 0;let G=C.lengthSq()>1;for(let V of x)V.st||Math.hypot(V.p.x-N.x,V.p.z-N.z)>w||(G?(V.st=2,V.p.y=.05,V.v.copy(C).multiplyScalar(en(.6,.95)).setY(Math.max(.8,C.y*.4)+en(.5,1.3)),V.spin=en(8,16),V.t=0):O(V),n.dust(Z(V.p.x,.06,V.p.z),.28),Ut.squish(V.p),F&&r(V),B++);return B&&I<.5&&(I=1.5,Ut.scream(N)),B},u.pick=N=>{if(N.pos.y>.5)return null;let w=null,C=.2;for(let F of x){if(F.st)continue;let B=Math.hypot(F.p.x-N.pos.x,F.p.z-N.pos.z);B<C&&(C=B,w=F)}return w?(w.st=3,w.hand=N,Ut.scream(N.pos),w):null},u.drop=(N,w)=>{N.st=2,N.hand=null,N.v.copy(w),N.spin=en(6,12),N.t=0,r(N)};let U=(N,w)=>{N.st||(N.st=1,N.v=.4,N.ax=Z(w.z,0,-w.x).normalize(),N.k=0,N.ax.lengthSq()||N.ax.set(1,0,0))};u.strike=(N,w,C)=>{let F=0;for(let B of f)!B.st&&Math.hypot(B.p.x-N.x,B.p.z-N.z)<w&&N.y<.5&&(U(B,C.lengthSq()?C:Yn.copy(B.p).sub(N)),n.burst(Z(B.p.x,.4,B.p.z),Z(),null,12,.5),Ut.clang(B.p),F++);for(let B of g)!B.st&&N.y<.35&&Math.hypot(B.p.x-N.x,B.p.z-N.z)<w&&(B.st=1,B.water=11,B.v=Z(C.x*.4+en(-.4,.4),2.2,C.z*.4+en(-.4,.4)),B.o=B.p.clone(),B.p=B.p.clone(),Ut.clang(B.p),Ut.spray(B.o),s(),F++);return F};let I=0,k=0;return u.update=(N,w,C)=>{I-=N;let F=0;for(let G=0;G<x.length;G++){let V=x[G],ct=V.p.x-w.x,mt=V.p.z-w.z,X=Math.hypot(ct,mt)||.01;if(V.seen=X<4.5,V.st?V.st===1?(V.t-=N)<0&&A(V,w):V.st===2?(V.t+=N,V.v.y-=3.4*N,V.p.addScaledVector(V.v,N),e.solid(V.p,.03)&&(V.v.x*=-.2,V.v.z*=-.2,V.p.addScaledVector(V.v,N*2)),(V.p.y<.01||V.t>6)&&(Ut.squish(V.p),n.dust(Z(V.p.x,.05,V.p.z),.25),O(V))):V.p.set(0,-.13,-.05).applyQuaternion(V.hand.quat).add(V.hand.pos):!V.run&&X<2.1&&C&&(V.run=1,V.calm=en(4,7),V.v.set(ct/X,0,mt/X).applyAxisAngle(Zd,en(-.5,.5)),X<1.8&&F++),!V.st)if(V.run){V.calm-=N,X<1.6&&(V.calm=Math.max(V.calm,3),Yn.set(ct/X,0,mt/X),V.v.lerp(Yn,Yt(N*(X<.5?14:3)))),V.v.setY(0).normalize();let wt=X<.45?.66:X<1.2?.55:.42;Yn.copy(V.p).addScaledVector(V.v,.12).setY(.08),e.solid(Yn,.02)&&(!e.solid(Yn.copy(V.p).setY(.08).add(Z(V.v.x*.12,0,0)),.02)?V.v.set(Math.sign(V.v.x)||1,0,0):V.v.set(0,0,e.solid(Yn.copy(V.p).setY(.08).add(Z(0,0,V.v.z*.12)),.02)?-Math.sign(V.v.z)||1:Math.sign(V.v.z)||1)),V.p.addScaledVector(V.v,wt*N);let gt=(Math.atan2(V.v.x,V.v.z)-V.a)%6.2832;gt>Math.PI&&(gt-=6.2832),gt<-Math.PI&&(gt+=6.2832),V.a+=gt*Yt(N*9),(V.calm<0&&X>3.6||X>10)&&A(V,w)}else{V.s+=V.dir*V.sp*N;let wt=V.p.x,Bt=V.p.z;L(V.B,V.s,V.p,V.off),(V.p.x!==wt||V.p.z!==Bt)&&(V.a=Math.atan2(V.p.x-wt,V.p.z-Bt)),X>11&&A(V,w)}let ut=y;En.position.copy(V.p),V.st===1?(En.position.y=.006,En.rotation.set(-Math.PI/2,V.a,0,"YXZ"),En.scale.set(1.45,1.3,.22),V.t<1&&En.scale.multiplyScalar(Math.max(.01,V.t))):V.st===2?(En.rotation.set(V.t*V.spin,V.a,0,"YXZ"),En.scale.setScalar(1.12)):(En.rotation.set(0,V.a,0),En.scale.setScalar(X>11?0:1.12)),En.updateMatrix(),ut.I.setMatrixAt(G,En.matrix),ut.t.setXYZW(G,V.c.r,V.c.g,V.c.b,(V.st===1?2:V.st?1:V.run)+V.id)}y.I.count=x.length,y.I.instanceMatrix.needsUpdate=y.t.needsUpdate=!0,F>1&&I<0&&(I=en(2.5,5),Ut.scream(Yn.set(w.x+en(-1,1),.2,w.z+en(-1,1))));let B=(G,V,ct)=>{let mt=0;for(let X of V)X.st&&ct(X),!(X.gone||Math.hypot(X.p.x-w.x,X.p.z-w.z)>12)&&(En.position.copy(X.p),En.quaternion.copy(X.q).multiply(Yd.setFromAxisAngle(Zd,X.a)),En.scale.setScalar(1),En.updateMatrix(),G.I.setMatrixAt(mt++,En.matrix));G.I.count=mt,G.I.instanceMatrix.needsUpdate=!0};B(v,f,G=>{G.k>=1.5||(G.v+=N*5,G.k=Math.min(1.5,G.k+G.v*N),G.q.setFromAxisAngle(G.ax,G.k),G.k>=1.5&&(Yn.set(0,.4,0).applyQuaternion(G.q).add(G.p),n.burst(Yn.clone(),Z(),["#26282a"],18,.6),Ut.clang(Yn)))}),B(p,g,G=>{G.gone||(G.v.y-=2.6*N,G.p.addScaledVector(G.v,N),G.q.multiply(Yd.setFromAxisAngle(Yn.set(1,0,.4).normalize(),N*9)),G.p.y<-.05&&(G.gone=!0)),G.water>0&&(G.water-=N,(G.w=(G.w||0)-N)<0&&Math.hypot(G.o.x-w.x,G.o.z-w.z)<8&&(G.w=.09,n.water(G.o,Yt(G.water/3,.3,1))))})},u}function Kd(i,t,e,n,s,r){let l=[],c=new qe,h=Z(),o=Z(),x={L:l},f=new ia(.036,1),g=f.attributes.position;for(let m=0;m<g.count;m++){let d=Math.sin(g.getX(m)*913+g.getY(m)*577+g.getZ(m)*311)*4375.5,y=.8+.4*(d-Math.floor(d));g.setXYZ(m,g.getX(m)*y,g.getY(m)*y,g.getZ(m)*y)}f.computeVertexNormals();let M=new fi(f,new ei({color:"#3a2a22",roughness:.9,emissive:"#ff3a08",emissiveIntensity:.75,flatShading:!0}),16);M.frustumCulled=!1,M.count=0,i.add(M);let T=()=>{let m=new sn,d=new Sn({color:new ee(5,1.5,.2),transparent:!0,opacity:.95,depthTest:!1,side:Ve}),y=new Te(new Ts(.012,12),d),_=new sn;for(let S=0;S<4;S++)_.add(new Te(new sa(.16,.185,10,1,S*Math.PI/2+.3,.97),d));return m.add(y,_),m.traverse(S=>S.renderOrder=9),m.visible=!1,m.ring=_,m.dot=y,i.add(m),m};return x.marks=[T(),T()],x.lock=(m,d,y=.9,_=13)=>{let S=null,b=-1;for(let v of s()){let p=h.copy(v.p).sub(m).length();if(p>_||p<.05)continue;let u=h.dot(d)/p,L=p<1.2?.08:0;if(u>y-L){let A=u-p*.003;A>b&&(b=A,S=v)}}return S},x.fire=(m,d,y)=>{if(l.length>=16)return;let _=x.lock(m,d);l.push({p:m.clone(),v:d.clone().multiplyScalar(9),to:_,t:0,s:0,big:y}),n.cloud(m,.05,.2,1,12,.14,{heat:1.2}),n.burst(m,d.clone().multiplyScalar(3),null,6,.4),Ut.woosh(m),Ut.cannon(m)},x.aim=(m,d,y,_,S)=>{let b=x.marks[m];if(b.visible=S,!S)return;let v=x.lock(d,y);if(v)o.copy(v.p);else{let p=1;for(;p<7&&!(e.solid(o.copy(d).addScaledVector(y,p))||o.y<0);p+=.4);o.copy(d).addScaledVector(y,p)}b.position.copy(o),b.lookAt(_),b.ring.visible=!!v,b.ring.rotation.z+=.04,b.scale.setScalar(Yt(o.distanceTo(_)*.42,.28,3))},x.clear=()=>{l.length=0},x.update=m=>{let d=0;for(let y=l.length-1;y>=0;y--){let _=l[y];if(_.t+=m,_.to&&!_.to.gone()){h.copy(_.to.p).sub(_.p);let b=h.length()||1;h.multiplyScalar(9/b),_.v.lerp(h,1-Math.exp(-m*(6+14*Yt(1.5-b)))).setLength(9)}else _.v.y-=.6*m;let S=_.t>2.2;for(let b=0;b<3&&!S;b++)_.p.addScaledVector(_.v,m/3),S=r(_);(_.s-=m)<0&&(_.s=.022,n.cloud(_.p,_.big?.14:.1,.03,2,20,.24,{heat:1})),S&&l.splice(y,1)}for(let y of l)c.position.copy(y.p),c.rotation.set(y.t*13,y.t*9,0),c.scale.setScalar(y.big?1.8:1.15),c.updateMatrix(),M.setMatrixAt(d++,c.matrix);M.count=d,M.instanceMatrix.needsUpdate=!0},x}var v_=[["all","\u05E9\u05DC\u05D1\u05D9\u05DD","\u05D8\u05E0\u05E7\u05D9\u05DD, \u05DE\u05E1\u05D5\u05E7\u05D9\u05DD, \u05DE\u05D8\u05D5\u05E1\u05D9\u05DD, \u05E1\u05E4\u05D9\u05E0\u05D4"],["city","\u05DC\u05E9\u05D1\u05D5\u05E8 \u05D0\u05EA \u05D4\u05E2\u05D9\u05E8","\u05D1\u05DC\u05D9 \u05D0\u05D5\u05D9\u05D1\u05D9\u05DD"],["tank","\u05D8\u05E0\u05E7\u05D9\u05DD",""],["heli","\u05DE\u05E1\u05D5\u05E7\u05D9\u05DD",""],["plane","\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD",""],["ship","\u05E1\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8",""]];function Qd(i,t){let s=new sn,r=Z(),a=Z(),l=new Ae,c={open:!1,group:s,over:-1};s.visible=!1,i.add(s);let h=v_.map(([f,g,M],T)=>{let m=t(.31,.155,460);return m.position.set((1-T%3)*-(.31+.02),-Math.floor(T/3)*(.155+.02),0),m.renderOrder=9,m.material.depthTest=!1,s.add(m),{key:f,name:g,small:M,m}});h.forEach((f,g)=>f.m.position.x=(1-g%3)*(.31+.02)),c.tiles=h;let o=(f,g,M,T)=>{f.save(),f.translate(M,T),f.fillStyle=f.strokeStyle="#3a2420",f.lineWidth=7,f.lineCap="round";let m=(_,S,b,v)=>f.fillRect(_,S,b,v),d=(..._)=>{f.beginPath(),f.moveTo(_[0],_[1]);for(let S=2;S<_.length;S+=2)f.lineTo(_[S],_[S+1]);f.stroke()},y=(_,S,b,v)=>{f.beginPath(),f.ellipse(_,S,b,v,0,0,7),f.fill()};if(g==="tank")f.beginPath(),f.roundRect(-46,4,92,24,12),f.fill(),m(-24,-16,44,18),d(20,-8,56,-14);else if(g==="heli")y(-8,2,30,17),d(16,0,54,-8),d(54,-18,54,4),d(-52,-24,36,-24),d(-8,-24,-8,-10),d(-32,28,18,28);else if(g==="plane")y(0,0,50,9),f.beginPath(),f.moveTo(-10,0),f.lineTo(14,-34),f.lineTo(26,-34),f.lineTo(16,0),f.lineTo(26,34),f.lineTo(14,34),f.fill(),d(42,-16,42,16);else if(g==="ship")y(0,-8,54,21),m(-16,14,32,10),d(48,-26,48,10);else if(g==="city")m(-46,-8,24,36),m(-16,-30,26,58),f.beginPath(),f.moveTo(18,28),f.lineTo(18,0),f.lineTo(28,8),f.lineTo(36,-8),f.lineTo(46,6),f.lineTo(46,28),f.fill();else for(let _=0;_<4;_++)m(-46+_*24,18-_*14,20,10+_*14);f.restore()};c.draw=f=>h.forEach((g,M)=>g.m.draw([c.over===M,f===g.key].join(),(T,m,d)=>{let y=c.over===M,_=f===g.key;T.fillStyle=y?"#ffb82e":_?"#d9a24a":"#f0e2c6",T.beginPath(),T.roundRect(6,6,m-12,d-12,26),T.fill(),T.lineWidth=9,T.strokeStyle="#3a2c25",T.stroke(),o(T,g.key,m/2,d*.33),T.fillStyle="#3a2420";let S=58;T.font=S+"px Secular, sans-serif";let b=T.measureText(g.name).width;b>m*.88&&(T.font=S*m*.88/b+"px Secular, sans-serif"),T.fillText(g.name,m/2,g.small?d*.67:d*.74),g.small&&(T.font="27px Secular, sans-serif",T.fillStyle="#7a4a34",T.fillText(g.small,m/2,d*.87))})),c.show=f=>{c.open=f,c.over=-1,c.at=null,s.visible=f,c.wait=.35};let x=(f,g,M,T)=>Math.abs(f-M.m.position.x)<.31/2+T&&Math.abs(g-M.m.position.y)<.155/2+T;return c.update=(f,g,M,T,m)=>{if(!c.open)return null;c.wait-=f,r.set(-Math.sin(M)*.78,-.13,-Math.cos(M)*.78).add(g),(!c.at||c.at.distanceTo(r)>.5)&&(c.at=r.clone()),s.position.lerp(c.at,s.position.distanceTo(c.at)>1.5?1:1-Math.exp(-f*9)),s.lookAt(g.x,s.position.y+.06,g.z),s.updateMatrixWorld(!0),l.copy(s.quaternion).invert(),c.over=-1;let d=null;for(let y of T){if(!y.on)continue;a.copy(y.knuckle).sub(s.position).applyQuaternion(l);let _=-1,S=9;if(Math.abs(a.z)<.1&&h.forEach((A,O)=>{let U=Math.hypot(a.x-A.m.position.x,(a.y-A.m.position.y)*2);x(a.x,a.y,A,.015)&&U<S&&(S=U,_=O)}),_>=0){c.over=_,y.speed>.55&&(d=h[_].key);continue}if(!y.dir)continue;let b=r.copy(y.pos).sub(s.position).applyQuaternion(l),v=a.copy(y.dir).applyQuaternion(l);if(v.z>-.05||b.z<0)continue;let p=-b.z/v.z,u=b.x+v.x*p,L=b.y+v.y*p;h.forEach((A,O)=>{x(u,L,A,.01)&&(c.over=O,y.press&&(d=A.key))})}return c.draw(m),c.wait>0?null:d},c}var Zn=i=>document.getElementById(i),Ze=(i,t)=>i+Math.random()*(t-i),Ue=new Dl({antialias:!0,powerPreference:"high-performance"}),cn=new bs,Ki=new Cn(74,innerWidth/innerHeight,.05,700),Be=new sn;Ue.toneMapping=ni;Ue.outputColorSpace=tn;Ue.setPixelRatio(Math.min(devicePixelRatio,1.5));Ue.setSize(innerWidth,innerHeight);Ue.xr.enabled=!0;Ue.xr.setReferenceSpaceType("local-floor");Ue.xr.setFoveation(1);Ue.setClearColor("#c9a184");document.body.prepend(Ue.domElement);cn.add(Be);Be.add(Ki);addEventListener("resize",()=>{Ue.xr.isPresenting||(Ki.aspect=innerWidth/innerHeight,Ki.updateProjectionMatrix(),Ue.setSize(innerWidth,innerHeight))});var Gl=[],Mr=i=>{let t=String(i?.message||i).slice(0,300);if(Gl.length>3||Gl.includes(t))return;Gl.push(t),console.error(i);let e=document.getElementById("fault")||document.getElementById("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));e.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",e.textContent=Gl.join(" | ")};Ue.debug.onShaderError=(i,t,e,n)=>Mr("shader: "+(i.getShaderInfoLog(e)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(t)||""));Ue.domElement.addEventListener("webglcontextlost",()=>Mr("graphics memory lost"));addEventListener("error",i=>Mr(i.error||i.message));addEventListener("unhandledrejection",i=>Mr(i.reason));var Ea=(i,t,e)=>{let n=Object.assign(document.createElement("canvas"),{width:e,height:Math.round(e*t/i)}),s=n.getContext("2d"),r=new Wi(n);r.colorSpace=tn,r.anisotropy=4;let a=new Te(new Dn(i,t),new Sn({map:r,transparent:!0,side:Ve})),l="";return a.draw=(c,h)=>{c!==l&&(l=c,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n.width,n.height),s.direction="rtl",s.textAlign="center",s.textBaseline="middle",h(s,n.width,n.height),r.needsUpdate=!0)},a},ri=(i,t)=>i.font=`${t}px Secular, sans-serif`,y_=(i,t,e)=>{i.fillStyle="#3a2c25",i.fillRect(0,0,t,e),i.fillStyle="#f0e2c6",i.fillRect(t*.02,t*.02,t*.96,e-t*.04)},M_=[[0,"\u05D2\u05D5\u05E8"],[3e3,"\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05E6\u05E2\u05D9\u05E8\u05D4"],[9e3,"\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05D6\u05D5\u05E2\u05DE\u05EA"],[2e4,"\u05D0\u05D9\u05DE\u05EA \u05D4\u05E9\u05DB\u05D5\u05E0\u05D4"],[4e4,"\u05DE\u05DC\u05DA \u05D4\u05E8\u05D7\u05D5\u05D1"],[8e4,"\u05DE\u05DC\u05DA \u05D4\u05E2\u05D9\u05E8"],[15e4,"\u05D0\u05D2\u05D3\u05D4"]],Wl=-.42,jd=1.62;(async()=>{await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]);let i=await Id(Ue,cn,E=>Zn("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.round(E*100)}%`),t=await Ld(cn),e=await Dd(cn,i),n,s,r,a,l,c=null,h=null,o={fury:0,rage:0,goal:null,alt:0,vy:0,mode:"",on:!1,score:0,best:+(localStorage.getItem("kong-best2")||0),hp:100,level:0,wait:0,chain:0,chainT:0,houses:0,men:0,cars:0,air:0,head:Z(0,jd+Wl,0),t:0},x=Ea(.74,.44,740),f=Ea(.46,.17,736),g=Ea(1.2,.24,900);cn.add(x,f,g),f.renderOrder=7,f.material.depthTest=!1,g.visible=!1,g.renderOrder=8,g.material.depthTest=!1;let M=new Te(new ti(.2,16,12),new rn({uniforms:{a:{value:0},w:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,side:an,vertexShader:"varying vec3 p; void main(){ p=(modelViewMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float a,w; varying vec3 p; void main(){ float e=1.-max(0.,-normalize(p).z), k=w*smoothstep(.2,.42,e), h=a*smoothstep(.02,.45,e); gl_FragColor=vec4(.55*h,.02*h,.01*h,1.)*1.; gl_FragColor.a=max(k,h); }"}));M.renderOrder=20,M.visible=!1,cn.add(M);let T=0,m=0,d=0,y=E=>{g.draw(E,(D,j,nt)=>{ri(D,120);let ft=D.measureText(E).width;ft>j*.92&&ri(D,120*j*.92/ft),D.lineJoin="round",D.lineWidth=16,D.strokeStyle="#2a1712",D.strokeText(E,j/2,nt/2),D.fillStyle="#ffe2ae",D.fillText(E,j/2,nt/2)}),m=1.8},_=()=>(X.share()*100).toFixed(1)+"%",S=()=>x.draw([o.t,o.score,o.best].join(),(E,D,j)=>{y_(E,D,j),E.fillStyle="#3a2420",o.t?(ri(E,96),E.fillText(o.score.toLocaleString("en"),D/2,j*.17),ri(E,38),E.fillStyle="#7a4a34",E.fillText("\u05D3\u05E8\u05D2\u05D4: "+M_.filter(nt=>o.score>=nt[0]).pop()[1],D/2,j*.37),E.fillStyle="#3a2420",E.fillText(`\u05D1\u05EA\u05D9\u05DD ${o.houses} \xB7 \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA ${o.cars} \xB7 \u05D0\u05E0\u05E9\u05D9\u05DD ${o.men} \xB7 \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1 ${o.air}`,D/2,j*.52),E.fillText(`\u05D4\u05E8\u05E1\u05EA ${_()} \u05DE\u05D4\u05E2\u05D9\u05E8 \xB7 \u05E9\u05D9\u05D0 ${o.best.toLocaleString("en")}`,D/2,j*.62),ri(E,44),E.fillStyle="#b0402a",E.fillText("\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05DC\u05DE\u05D8\u05D4, \u05D5\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD",D/2,j*.84)):(ri(E,84),E.fillText("\u05D4\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05D1\u05E2\u05D9\u05E8",D/2,j*.17),ri(E,46),E.fillStyle="#b0402a",E.fillText("\u05D1\u05DE\u05D9 \u05E0\u05DC\u05D7\u05DE\u05D9\u05DD? \u05EA\u05DF \u05D0\u05D2\u05E8\u05D5\u05E3 \u05DC\u05DC\u05D5\u05D7",D/2,j*.38),ri(E,32),E.fillStyle="#7a4a34",E.fillText("\u05D4\u05D4\u05D3\u05E7 (\u05D0\u05E6\u05D1\u05E2 \u05DE\u05D5\u05E8\u05D4): \u05D9\u05D5\u05E8\u05D9\u05DD \u05E1\u05DC\u05E2\u05D9\u05DD \u05D1\u05D5\u05E2\u05E8\u05D9\u05DD",D/2,j*.55),E.fillText("\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D4\u05E6\u05D3: \u05EA\u05D5\u05E4\u05E1\u05D9\u05DD, \u05DE\u05D8\u05E4\u05E1\u05D9\u05DD, \u05EA\u05D5\u05DC\u05E9\u05D9\u05DD",D/2,j*.67),E.fillText("A \u05D0\u05D5 X: \u05E7\u05E4\u05D9\u05E6\u05D4 \xB7 \u05DB\u05E9\u05D4\u05E4\u05E1 \u05D4\u05D6\u05D4\u05D5\u05D1 \u05DE\u05DC\u05D0 \u05EA\u05D5\u05E4\u05E4\u05D9\u05DD \u05E2\u05DC \u05D4\u05D7\u05D6\u05D4",D/2,j*.79),E.fillText("Y: \u05DC\u05D4\u05D7\u05DC\u05D9\u05E3 \u05D9\u05E8\u05D9\u05D1, \u05DE\u05EA\u05D9 \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD",D/2,j*.91))}),b=()=>f.draw([o.score,Math.ceil(o.hp),o.houses,Math.round(o.fury*40),Math.ceil(o.rage),o.goal?.text,o.goal?.have].join(),(E,D,j)=>{E.fillStyle="rgba(30,20,16,.72)",E.beginPath(),E.roundRect(4,4,D-8,j-8,34),E.fill(),E.fillStyle="#ffe9c8",ri(E,66),E.fillText(o.score.toLocaleString("en"),D*.7,j*.2),ri(E,38),E.fillStyle="#d9c3a0",E.fillText("Y: \u05DC\u05D4\u05D7\u05DC\u05D9\u05E3 \u05D9\u05E8\u05D9\u05D1",D*.27,j*.2),E.fillStyle="#ffe9c8",o.goal&&(ri(E,40),E.fillStyle="#ffd36a",E.fillText(o.goal.text+(o.goal.need>1?` (${o.goal.have}/${o.goal.need})`:""),D/2,j*.46)),E.fillStyle="rgba(255,255,255,.18)",E.fillRect(D*.07,j*.64,D*.86,j*.1),E.fillRect(D*.07,j*.8,D*.86,j*.1);let nt=o.rage>0?Math.min(1,o.rage/(Rt.rage?20:12)):o.fury;E.fillStyle=o.rage>0?"#ff5a1e":"#ffb82e",E.fillRect(D*.07+D*.86*(1-nt),j*.8,D*.86*nt,j*.1),E.fillStyle=o.hp>35?"#86b84e":"#e2482c",E.fillRect(D*.07+D*.86*(1-o.hp/100),j*.64,D*.86*o.hp/100,j*.1)}),v=[0,1,2,3,4].map(()=>{let E=Ea(.5,.16,320);return E.visible=!1,E.renderOrder=7,E.material.depthTest=!1,E.t=0,cn.add(E),E}),p=0,u=(E,D)=>{if(!o.on||D<40)return;let j=v[p++%v.length];j.draw("+"+D,(nt,ft,Zt)=>{ri(nt,84),nt.lineJoin="round",nt.lineWidth=14,nt.strokeStyle="#2a1712",nt.direction="ltr",nt.strokeText("+"+D,ft/2,Zt/2),nt.fillStyle="#ffd36a",nt.fillText("+"+D,ft/2,Zt/2)}),j.position.copy(E),j.position.y+=.15,j.t=1.3},L=new Sn({color:new ee(3.4,1.7,.25)}),A=new Te((()=>{let E=new or;return E.moveTo(0,.05),E.lineTo(.032,.002),E.lineTo(.012,.002),E.lineTo(.012,-.04),E.lineTo(-.012,-.04),E.lineTo(-.012,.002),E.lineTo(-.032,.002),new na(E,{depth:.008,bevelEnabled:!1}).rotateX(-Math.PI/2)})(),L),O=new Te(new Yr(.11,.24,4).rotateX(Math.PI),L);A.visible=O.visible=!1,A.renderOrder=8,cn.add(A,O);let U=Z(),I=0,k=!1,N=()=>{let E=o.goal?.key,D=null,j=1e9,nt=(ft,Zt,Ft)=>{let Ie=Math.hypot(ft-o.head.x,Ft-o.head.z);Ie<j&&(j=Ie,D=[ft,Zt,Ft])};if(E==="gas")for(let ft of n.cars)ft.t===7&&!ft.gone&&!ft.lit&&nt(ft.p.x,ft.p.y+.45,ft.p.z);else if(E==="f-tank")for(let ft of r.tanks)nt(ft.p.x,.5,ft.p.z);else if(E==="f-heli"||E==="f-plane")for(let ft of s.L)nt(ft.p.x,ft.p.y+.4,ft.p.z);else if(E==="f-ship")r.ship?.hp>0&&nt(r.ship.p.x,r.ship.p.y+1,r.ship.p.z);else if(E==="men")for(let ft of a.P)ft.st||nt(ft.p.x,.3,ft.p.z);else if(E==="tap")for(let ft of a.taps)ft.st||nt(ft.p.x,.35,ft.p.z);else if(E==="tower"||E==="roof")for(let ft of X.blocks)for(let Zt of ft.list)!Zt.dead&&(E==="tower"?Zt.full>=11&&Zt.ny>1:Zt.ny>=9&&Zt.ny<14)&&nt(Zt.x+Zt.nx*.2067,Zt.ny*.24+.35,Zt.z+Zt.nz*.2067);k=!!D,D&&U.set(...D)},w=0,C=0,F=(E=.9)=>{C>0||(w=E,C=11)},B=(E,D,j)=>{let nt=Ue.xr.getSession();if(nt&&E)for(let ft of nt.inputSources)ft.handedness===(E.left?"left":"right")&&ft.gamepad?.hapticActuators?.[0]?.pulse?.(D,j)},G=(E,D)=>t.L.forEach(j=>B(j,E,D)),V=(E,D=0)=>{o.on&&(o.score+=Math.round(E),o.rage<=0&&o.fury<1&&(o.fury=Math.min(1,o.fury+E/2600))===1&&(y("\u05EA\u05D5\u05E4\u05E3 \u05E2\u05DC \u05D4\u05D7\u05D6\u05D4!"),Ut.good()),o.hp=Math.min(100,o.hp+D))},ct=E=>E.distanceTo(o.head),mt=0,X=Vd(cn,i,i.mat,{crumb(E,D,j,nt){n?.crumb(E,D,j,nt),ct(E)<14&&mt<7&&(mt++,e.dust(E,nt?.9:.6,D)),nt||V(10,.3),ct(E)<6&&a?.empty(j.src||j)},collapse(E,D){Ut.roar(E.c,Yt(D/60,.5,1.2)),o.heat=Math.min(1,(o.heat||0)+.3),D>100&&ct(E.c)<5&&F()},thud(E,D){for(let j=0;j<5;j++)e.dust(Z(E.x+Ze(-.5,.5)*D.nx*.5,Math.max(.1,E.y),E.z+Ze(-.8,.8)),Ze(1.2,1.9),Z(Ze(-1.5,1.5),.3,Ze(-1.5,1.5)),j*.05);Ut.wall(E,.9),ct(E)<6&&G(.5,60)},down(E){E.src.scored||(E.src.scored=E.src.ny<2,E.src.scored&&(o.houses++,Lt("house"),E.src.full>=11&&Lt("tower"),V(200+E.full*25,6),u(Z(E.c.x,1,E.c.z),200+E.full*25),o.on&&(ut(),y(o.chain>1?"\u05E8\u05E6\u05E3 "+o.chain:"\u05D1\u05E0\u05D9\u05D9\u05DF \u05E0\u05E4\u05DC"))));for(let D=0;D<6;D++)e.dust(Z(E.c.x+Ze(-1,1),.2,E.c.z+Ze(-1,1)),2.2,Z(Ze(-2,2),.2,Ze(-2,2)),D*.07);G(.8,160)}}),ut=()=>{o.chain=o.chainT>0?o.chain+1:1,o.chainT=4,V(40*(o.chain-1))};n=Xd(cn,i,X,e),a=$d(cn,i,X,e,()=>{Lt("tap"),V(60)},()=>{o.men++,Lt("men"),V(20,1)}),s=await Bd(cn,e,i,X);let wt=[["men","\u05DC\u05DE\u05E2\u05D5\u05DA 12 \u05D0\u05E0\u05E9\u05D9\u05DD",12],["cars","\u05DC\u05DE\u05E2\u05D5\u05DA 6 \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA",6],["house","\u05DC\u05D4\u05E4\u05D9\u05DC 3 \u05D1\u05EA\u05D9\u05DD",3],["tower","\u05DC\u05D4\u05E4\u05D9\u05DC \u05DE\u05D2\u05D3\u05DC \u05D2\u05D1\u05D5\u05D4",1],["gas","\u05DC\u05E4\u05D5\u05E6\u05E5 2 \u05DE\u05DB\u05DC\u05D9\u05D5\u05EA \u05D3\u05DC\u05E7",2],["roof","\u05DC\u05D8\u05E4\u05E1 \u05DC\u05D2\u05D2 \u05D2\u05D1\u05D5\u05D4",1],["slam","\u05DC\u05E7\u05E4\u05D5\u05E5 \u05DE\u05D2\u05D2 \u05DC\u05E8\u05D7\u05D5\u05D1",1],["rip","\u05DC\u05EA\u05DC\u05D5\u05E9 \u05D7\u05EA\u05D9\u05DB\u05D4 \u05DE\u05D1\u05E0\u05D9\u05D9\u05DF",1],["tap","\u05DC\u05E9\u05D1\u05D5\u05E8 3 \u05D1\u05E8\u05D6\u05D9 \u05DB\u05D9\u05D1\u05D5\u05D9",3]],Bt="",gt=()=>{let E=wt.filter(j=>j[0]!==Bt&&(o.t>60||j[0]!=="slam")),D=E[Math.floor(Math.random()*E.length)];Bt=D[0],o.goal={key:D[0],text:D[1],need:D[2],have:0}},Lt=E=>{let D=o.goal;if(!(!o.on||!D||D.key!==E||D.have>=D.need)&&++D.have===D.need){o.goal=null,o.pause=2.5,o.tasks=(o.tasks||0)+1,V(750,30),o.rage<=0&&(o.fury=Math.min(1,o.fury+.35));let j=xt.find(nt=>!Rt[nt[0]]);j?(Rt[j[0]]=!0,y(j[1])):y("\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D4\u05D5\u05E9\u05DC\u05DE\u05D4! +750"),Ut.good(),F(.6)}},Pe=(E,D=1,j=Z())=>{e.boom(E,D,j),e.burst(E,j,["#33302c","#6a6a68","#8d2f26"],20,.7)},Ht=(E,D)=>{if(!(E.scored||E.t===9)){if(E.scored=!0,E.t===6){Tt("tank"),V(400,8),u(E.p,400),Pe(E.p.clone().setY(E.p.y+.1),1.1);return}if(E.t===7)return ce(E,.02);o.cars++,Lt("cars"),V(D,2),u(E.p,D)}},se=[],ce=(E,D)=>{E.lit||(E.lit=!0,E.scored=!0,se.push([E,D]))},ot=(E,D,j=1)=>{Rt.quake&&(D*=1.45,j*=1.2);for(let nt=0;nt<9;nt++){let ft=nt/9*6.283;e.dust(Z(E.x+Math.sin(ft)*D*.4,E.y+.05,E.z+Math.cos(ft)*D*.4),1.1*j,Z(Math.sin(ft)*4,.3,Math.cos(ft)*4))}Ut.step(E,1.3),Ut.wall(E,.5),G(1,140),a.strike(E,D*.7,Z());for(let nt of a.P)!nt.st&&Math.hypot(nt.p.x-E.x,nt.p.z-E.z)<D&&a.squash(nt.p,.01,Z(nt.p.x-E.x,1.2,nt.p.z-E.z).normalize().multiplyScalar(2.2));for(let nt of n.cars){if(nt.gone||nt.st==="held"||nt.st==="sky"||Math.abs(nt.p.y-E.y)>.6)continue;let ft=Math.hypot(nt.p.x-E.x,nt.p.z-E.z);if(ft>D)continue;let Zt=1-ft/D;nt.t===6&&Zt<.3||(n.fling(nt,Z((nt.p.x-E.x)/(ft+.1),0,(nt.p.z-E.z)/(ft+.1)).multiplyScalar(1.6*j*(.4+Zt)).add(Z(0,.9+1.5*Zt*j,0))),nt.hurt=Math.max(nt.hurt,.35),Ht(nt,50))}for(let nt of n.woods)nt.st==="still"&&Math.hypot(nt.p.x-E.x,nt.p.z-E.z)<D&&(nt.st="loose",nt.q.setFromAxisAngle(Z(0,1,0),nt.a),nt.v.set((nt.p.x-E.x)*1.5,1.6,(nt.p.z-E.z)*1.5),nt.w.set(Ze(-4,4),0,Ze(-4,4)))},Et=E=>{E.gone=!0;let D=E.p.clone().setY(Math.max(.1,E.p.y+.1));o.cars++,Lt("gas"),V(300,5),u(D,300);for(let j=0;j<3;j++)e.boom(Z(Ze(-.3,.3),.15+j*.22,Ze(-.3,.3)).add(D),2.3-j*.35,Z(0,1.4,0));e.burst(D,Z(0,1.5,0),["#33302c","#a8a8a6","#8d2f26"],34,1.4),Ut.smash(D,1.2),Ut.fall(D,0),X.hit(D.clone().setY(.4),.72,Z(0,1.2,0)),ot(D,1.5,1.1);for(let j of n.cars)j.t===7&&!j.gone&&j.p.distanceTo(D)<2.4&&ce(j,.35);for(let j=s.L.length-1;j>=0;j--)s.L[j].p.distanceTo(D)<1.5&&s.smash(j,s.L[j].p.clone(),Z(0,3,0),Me,null);D.distanceTo(o.head)<1.2&&o.on&&(T=.7,o.hp-=4)},xt=[["fist","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D0\u05D2\u05E8\u05D5\u05E3 \u05E2\u05E0\u05E7"],["jump","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05E7\u05E4\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05D1\u05D0\u05D5\u05D5\u05D9\u05E8"],["quake","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05DE\u05DB\u05EA \u05E7\u05E8\u05E7\u05E2 \u05D0\u05D3\u05D9\u05E8\u05D4"],["throw","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D6\u05E8\u05D9\u05E7\u05D4 \u05DE\u05EA\u05E4\u05D5\u05E6\u05E6\u05EA"],["rage","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D6\u05E2\u05DD \u05D0\u05E8\u05D5\u05DA"]],Rt={},At=!1,ne=(E,D)=>{let j=X.solid(D,.17),nt=Z().copy(o.head).sub(D).setY(.2).normalize().multiplyScalar(.6);if(!j||!X.hit(D,.13,nt))return!1;let ft=n.cars.filter(Ft=>Ft.t===9&&!Ft.gone&&Ft.st!=="held");ft.length>9&&(ft[0].gone=!0);let Zt=n.add({t:9,st:"loose",p:E.pos.clone(),a:0,rgb:[Math.random(),Math.random(),.5]});return ht(E,Zt),Zt.scored=!0,Ut.wall(D,.9),e.dust(D.clone(),.9),B(E,1,180),Lt("rip"),V(80),u(D,80),!0},qt={crash(E,D,j){if(E.t===9){if(D>1.3){for(let nt=0;nt<4;nt++)n.crumb(E.p,E.v.clone().multiplyScalar(.3),{l:0});e.dust(E.p.clone(),1.3),Ut.wall(E.p,.8),j&&X.hit(E.p,E.thrown?.5:.2,E.v.clone().multiplyScalar(.5)),E.thrown&&Rt.throw&&ot(E.p.clone().setY(0),1.2,1),E.thrown&&(E.gone=!0)}return}if(E.t===7)return ce(E,.02);Ut.crunch(E.p,Yt(D*.4,.4,1.2)),e.burst(E.p,E.v,["#26282a","#9aa0a2"],12,.6),Ht(E,50),E.thrown&&D>1.6?(Pe(E.p.clone().setY(E.p.y+.08),.8),Ut.smash(E.p,.7),Rt.throw&&(e.boom(E.p.clone(),1.8),ot(E.p.clone().setY(0),1.3,1)),j&&(X.hit(E.p,Rt.throw?.62:.34,E.v.clone().multiplyScalar(.5)),Ut.wall(E.p,.8))):j&&D>2&&X.hit(E.p,.16,E.v.clone().multiplyScalar(.4))}},fe=()=>{Be.position.set(-fn+2*Xn,Wl,-pn+4*qn+.2),Be.rotation.y=0,o.alt=o.vy=0,c=h=null;for(let E of t.L)E.climb=null},ve=Z(),be=(E="city")=>{s.clear(),l.clear(),r.clear(),se.length=0;for(let D of[0,1])n.held[D]&&ie(t.L[D],Z());for(let D of t.L)D.craft&&cn.remove(D.craft.g),D.craft=null,D.man=null;if(o.t){X.fresh(),n.fresh();for(let D of X.blocks)for(let j of D.list)j.scored=j.fled=!1;a.fresh(o.head)}Object.assign(o,{on:!0,score:0,hp:100,level:0,chain:0,chainT:0,houses:0,men:0,cars:0,air:0,t:.01,fury:0,rage:0,tasks:0,heat:0,step:0,lv:{tank:0,heli:0,plane:0,ship:0}});for(let D in Rt)delete Rt[D];x.visible=!1,z(!1),vt(E),Ut.drum()},Y=()=>{o.on=!1,s.clear(),l.clear(),o.goal=null,o.rage=0;for(let E of r.tanks)E.gone=!0;r.ship&&(r.ship.gone=!0),r.clear(),o.kind=null,o.score>o.best&&(o.best=o.score,localStorage.setItem("kong-best2",o.best)),Ut.end(),S(),x.visible=!0,x.position.y=3,o.lock=1.5,z(!0),he.wait=1.5,y("\u05E0\u05D2\u05DE\u05E8")};for(let E of t.L)E.hair.geometry.setDrawRange(0,Math.floor(E.hair.geometry.index.count/3*.65)*3);fe(),n.fresh(),a.fresh(o.head);let Me={kill(E,D,j){o.air++,Tt(E.kind),ut(),V(E.kind==="heli"?400:300,8),u(E.p,(E.kind==="heli"?400:300)+(D?250:0)),D&&V(250),o.heat=Math.min(1,(o.heat||0)+.25),B(D,1,130)},away(){},into(E){X.hit(E.p,.3,E.v.clone().multiplyScalar(.4)),Ut.wall(E.p)},wreck(E,D){X.hit(E,.3,D.clone().multiplyScalar(.4));let j=n.find(E,.4);j&&(n.fling(j,Z(Ze(-1,1),1.6,Ze(-1,1))),j.hurt=.8,Ht(j,50))},block(E){B(E,.35,30)},touch(E){B(E,.4,40)},hurt(){o.on&&(o.hp-=3+Math.min(5,o.level*.25),T=1,Ut.hurt(),G(.5,60))}};Object.assign(Me,{shell(E,D){e.boom(E.clone(),.8),Ut.smash(E,.6),(D.back||E.distanceTo(o.head)>.9)&&X.hit(E,.3,D.v.clone().multiplyScalar(.3))},strike(E){if(r.strike(E,2))return!0;for(let j=s.L.length-1;j>=0;j--)if(s.L[j].p.distanceTo(E)<.38)return s.smash(j,E.clone(),Z(0,2,0),Me,null),!0;let D=n.find(E,.3);return D&&D.t!==7?(n.fling(D,Z(Ze(-1,1),2.2,Ze(-1,1))),D.hurt=.9,Ht(D,60),!0):D?(ce(D,.02),!0):!1},parry(E){Lt("parry"),V(100),o.on&&y("\u05D4\u05D7\u05D6\u05E8\u05EA!"),Ut.smash(E.knuckle,.6),B(E,1,120)},crashed(E){X.hit(E.p,.55,E.v.clone().multiplyScalar(.4)),Pe(E.p.clone(),1.5),Ut.smash(E.p),Ut.wall(E.p);let D=n.find(E.p,.5);D&&(n.fling(D,Z(Ze(-1,1),1.8,Ze(-1,1))),Ht(D,50)),Me.kill(E,null,0),r.strike(E.p,2)}});{let E=Me.hurt;Me.hurt=D=>{E(),D?.big&&o.on&&(o.hp-=6,Me.shell(D.p,D))}}r=qd(X,n,s,e,{tank(E){Ht(E,0)},shipHit(E){V(250,3),E.hp>0&&o.on&&y("\u05E4\u05D2\u05D9\u05E2\u05D4! \u05E0\u05E9\u05D0\u05E8\u05D5 "+Math.max(1,Math.ceil(E.hp))),G(.6,90)},shipDown(){C=0,F(1.4),y("\u05D4\u05D9\u05D0 \u05E0\u05D5\u05E4\u05DC\u05EA!"),Ut.howl()},big(E){for(let D=0;D<2;D++)e.boom(E.clone().add(Z(Ze(-.3,.3),D*.3,Ze(-.3,.3))),2.4,Z(0,1.5,0));X.hit(E,.8,Z(0,1.5,0)),Ut.fall(E,Math.random()*.3)},shipEnd(E){ot(E.p.clone().setY(0),3,1.3),V(3e3,60),o.fury=1,Tt("ship"),Ut.good()}}),n.men=a.P,n.air=s.L,l=Kd(cn,i,X,e,()=>{let E=s.L.map(D=>({p:D.p,v:D.v,gone:()=>!s.L.includes(D)}));for(let D of r.tanks)D.gone||E.push({p:D.p.clone().setY(D.p.y+.08),gone:()=>D.gone});if(r.ship?.hp>0){let D=r.ship;E.push({p:D.p.clone().setY(D.p.y+.4),gone:()=>D.hp<=0})}return E},E=>{let D=E.p,j=E.big?1.6:1,nt=(Zt=.55)=>(e.boom(D.clone(),Zt*j,Z(0,.4,0)),e.burst(D,E.v.clone().multiplyScalar(-.15),["#3a2a22","#6a4a34"],12,.7),ct(D)<9&&Ut.smash(D,.45),!0);for(let Zt=s.L.length-1;Zt>=0;Zt--)if(s.L[Zt].p.distanceTo(D)<.32)return s.smash(Zt,D.clone(),E.v.clone().multiplyScalar(.5),Me,null),!0;if(r.strike(D,.75*j))return nt(.8);let ft=n.find(D,.2);return ft?(ft.t===7?ce(ft,.02):(n.fling(ft,E.v.clone().multiplyScalar(.16).add(Z(0,1.3,0))),ft.hurt=Math.max(ft.hurt,.7),Ht(ft,50)),nt(.8)):X.solid(D,.03)?(X.hit(D,.045*j,E.v.clone().multiplyScalar(.25)),Ut.wall(D,.6),nt()):D.y<.03?(a.squash(D.clone().setY(.05),.22,Z(0,1.2,0)),a.strike(D,.2,E.v),nt()):!1});let we=(E,D)=>{let j=D.length();if(we.o=null,j<1.2)return D;let nt=l.lock(E,Wt.copy(D).divideScalar(j),.84,9);if(!nt)return D;we.o=nt;let ft=Math.max(j,5.5),Zt=nt.p.distanceTo(E)/ft;return nt.p.clone().addScaledVector(nt.v||Z(),Zt*.8).sub(E).divideScalar(Zt).add(Z(0,1.3*Zt,0))},yt=(E,D)=>{if(!o.on||E.shotT>0)return;let j=E.left?0:1;if(E.shotT=o.rage>0?.17:.3,E.craft)return E.shotT=.6,Jt(E,D.clone().multiplyScalar(7));if(n.held[j])return E.shotT=.6,ie(E,D.clone().multiplyScalar(7));E.climb||E.man||(E.want=1,l.fire(E.knuckle.clone().addScaledVector(D,.08),D,Rt.fist||o.rage>0),B(E,.6,45))},he=Qd(cn,Ea),$t=["tank","heli","plane","ship"],Kt={tank:"\u05D8\u05E0\u05E7\u05D9\u05DD",heli:"\u05DE\u05E1\u05D5\u05E7\u05D9\u05DD",plane:"\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD",ship:"\u05E1\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8"},z=E=>{if(he.show(E),!E)for(let D of t.L)D.rest=.5},R=()=>o.kind==="tank"?r.tanks.filter(E=>!E.gone&&E.st==="hunt").length:o.kind==="ship"?+!!r.ship:s.L.length,K=()=>{s.clear();for(let E of r.tanks)E.gone=!0;r.ship&&(r.ship.gone=!0),r.clear()},dt=E=>{let D=o.lv[E];o.kind=E,o.level=D*2,o.need=E==="ship"?1:Math.min(8,3+D),o.have=0,o.gap=1.6,o.goal={key:"f-"+E,text:(o.mode==="all"?`\u05E9\u05DC\u05D1 ${o.step+1}: `:"")+Kt[E],need:o.need,have:0},o.front=o.yaw||0,y(o.goal.text),Ut.drum()},lt=()=>o.mode==="all"?$t[o.step%4]:o.mode,vt=E=>{K(),o.mode=E,o.kind=null,o.goal=null,o.rest=0,o.hp=100,E==="city"?(gt(),y("\u05DC\u05D4\u05E8\u05D5\u05E1!")):dt(lt()),b()},Tt=E=>{if(!o.on||E!==o.kind)return;if(o.have++,o.gap=1.8,o.goal&&(o.goal.have=o.have),o.have<o.need){E!=="ship"&&y(`${o.have} \u05DE\u05EA\u05D5\u05DA ${o.need}`);return}o.kind=null,o.lv[E]++,o.step++,o.clean=!0,o.rest=o.mode==="all"?9:5,V(750,40);let D=xt.find(j=>!Rt[j[0]]);D&&(Rt[D[0]]=!0),y(D?D[1]:"\u05E0\u05D9\u05E6\u05D7\u05EA!"),Ut.good(),F(.6),o.goal={key:"rest",text:"\u05E0\u05D9\u05E6\u05D7\u05EA! \u05E2\u05D5\u05D3 \u05DE\u05E2\u05D8: "+Kt[lt()],need:1,have:0}},rt=E=>{if(o.clean&&(o.clean=!1,s.clear()),o.mode==="city")return;if(!o.kind){(o.rest-=E)<0&&dt(lt());return}let D=R(),j=o.kind!=="ship"&&o.lv[o.kind]>=2?2:1;o.have+D>=o.need||D>=j||(o.gap-=E)>0||(o.gap=2.2,o.kind==="tank"?r.tank(o.head):o.kind==="ship"?r.raise(o.head):s.add(o.kind,o.level,o.head,o.front))},st=()=>{if(!(!o.on||o.fury<1||o.rage>0)){o.rage=Rt.rage?20:12,o.fury=0,o.hp=100,Ut.howl(),y("\u05D6\u05E2\u05DD!"),ot(Z(o.head.x,o.alt,o.head.z),2.8,1.5);for(let E=s.L.length-1;E>=0;E--)s.L[E].p.distanceTo(o.head)<2.6&&s.smash(E,s.L[E].p.clone(),s.L[E].p.clone().sub(o.head).normalize().multiplyScalar(4),Me,null)}},Mt=()=>{if(!o.ground&&!h&&Rt.jump&&!At){At=!0,o.vy=3.1,Ut.woosh(o.head),e.dust(Z(o.head.x,o.alt,o.head.z),.8);return}o.ground&&(At=!1,o.vy=3.1,o.ground=!1,Ut.woosh(o.head))},zt=[0,1].map(E=>{let D=Ue.xr.getControllerGrip(E);return D.addEventListener("connected",j=>{D.userData.side=j.data.handedness,D.userData.src=j.data}),D.addEventListener("disconnected",()=>{D.userData.side=null,D.userData.src=null}),Be.add(D),D}),W=[0,1].map(E=>{let D=Ue.xr.getController(E);return Be.add(D),D}),et={},it={yaw:0,pitch:-.12,punch:[0,0],on:!1,gT:0};addEventListener("mousemove",E=>{it.on&&document.pointerLockElement&&(it.yaw-=E.movementX*.0022,it.pitch=Yt(it.pitch-E.movementY*.0022,-1.3,1.2))});let pt=E=>{z(!1),o.on?vt(E):be(E)},It=E=>{if(it.on){if(he.open){it.press=!0;return}if(t.L[E].craft)return Jt(t.L[E],Z(0,.1,-1).applyQuaternion(_t).multiplyScalar(6));if(n.held[E])return ie(t.L[E],Z(0,.12,-1).applyQuaternion(_t).multiplyScalar(5.5));it.punch[E]<=0&&(it.punch[E]=1)}};Ue.domElement.addEventListener("mousedown",E=>{it.on&&!document.pointerLockElement&&Ue.domElement.requestPointerLock?.()?.catch?.(()=>{}),It(E.button===2?1:0)}),addEventListener("contextmenu",E=>E.preventDefault()),addEventListener("keydown",E=>{if(et[E.code]=!0,E.code==="KeyQ"&&it.on&&st(),it.on&&E.code==="KeyM"&&o.on&&z(!he.open),it.on&&he.open&&/^Digit[1-6]$/.test(E.code)&&pt(he.tiles[E.code[5]-1].key),E.code==="KeyE"&&it.on){let D=n.held[1]||t.L[1].craft?0:1,j=s.grab(Wt.set(0,0,-.9).applyQuaternion(_t).add(o.head),1);if(j)return Dt(t.L[D],j);let nt=n.find(Z(0,-.75,-.7).applyEuler(new Mn(0,it.yaw,0)).add(o.head),.8);if(n.held[D])return;if(nt)ht(t.L[D],nt);else for(let ft=1;ft<7;ft++)if(X.solid(Wt.set(0,0,-.2*ft).applyQuaternion(_t).add(o.head),.08)){ne(t.L[D],Wt.clone());break}}}),addEventListener("keyup",E=>{et[E.code]=!1}),addEventListener("blur",()=>{for(let E in et)et[E]=!1});let Dt=(E,D)=>{E.craft=D,D.hq=E.quat.clone().invert().multiply(D.g.quaternion),Ut.crunch(E.pos),B(E,1,120),Lt("catch"),y(D.kind==="heli"?"\u05EA\u05E4\u05E1\u05EA \u05DE\u05E1\u05D5\u05E7!":"\u05EA\u05E4\u05E1\u05EA \u05DE\u05D8\u05D5\u05E1!")},Jt=(E,D)=>{let j=E.craft;E.craft=null,s.hurl(j,we(j.p,D)),j.mark=we.o,Ut.woosh(E.pos)},ht=(E,D)=>{n.held[E.left?0:1]=D,(D.st==="drive"||D.st==="still")&&D.q.setFromAxisAngle(Z(0,1,0),D.a),D.st="held",D.hq=E.quat.clone().invert().multiply(D.q),D.hurt=Math.max(D.hurt,.12),Ut.crunch(E.pos,.5),B(E,.7,60)},ie=(E,D)=>{let j=E.left?0:1,nt=n.held[j];nt&&(n.held[j]=null,D=we(nt.p,D),n.fling(nt,D),nt.mark=we.o,nt.thrown=D.length()>1.2,nt.thrown&&Ut.woosh(E.pos))},Gt=new Mn,_t=new Ae,oe=new Ae,Wt=Z(),Tn=Z(),Ln=Z(),Us=Z(),ai=Z(),Sr=Z(),Fi=Z(),Jn=Z(),oi=Z(),Un=Z(),wn=Z(),Fs=new URLSearchParams(location.search).get("q"),ps=Yt(+(Fs??localStorage.getItem("kong-q")??0)|0,0,2),Os=1,An=0,br=0,ms=0,Oi=0,Er=0,Tr=0,wr=!1,Bs=0,P=1,q=0,tt=Z(),$=0,Q=0,bt={},kt=1,Ct=new URLSearchParams(location.search).has("fps"),Pt=()=>{Be.updateMatrixWorld(!0),o.head.copy(Ki.position).applyMatrix4(Be.matrixWorld),_t.copy(Be.quaternion).multiply(Ki.quaternion)},Xt=(E,D)=>Math.abs(E)<fn+.3&&Math.abs(D)<pn+.3&&!X.solid(Un.set(E,o.alt+.52,D),.2,Math.floor((o.alt+.02)/.24)+2)&&!X.solid(Un.set(E,o.alt+1,D),.2,Math.floor((o.alt+.02)/.24)+2),Qt=E=>{Pt(),Wt.copy(o.head),Be.rotation.y+=E,Pt(),Be.position.x+=Wt.x-o.head.x,Be.position.z+=Wt.z-o.head.z;for(let D of t.L)D.hist.length=0};function me(E){let D=Yt((E-br)/1e3||.014,.001,.05),j=E-br;br=E,An+=D,mt=0;let nt=Ue.xr.isPresenting;if(nt&&j<200){if(ms=Wn(ms,j,.01),ms>15.2&&An>6&&Oi<4)if(Oi++,ms=13,Oi===1)Ue.xr.setFoveation(1),localStorage.setItem("kong-q",Math.min(2,ps+1));else if(Oi===2)Os=.82;else for(let H of t.L)H.hair.geometry.setDrawRange(0,Math.floor(H.hair.geometry.index.count/3*.65/2**(Oi-2))*3);if(Er++,(Tr+=j)>1e3&&(o.fps=Math.round(Er/Tr*1e3),Er=Tr=0,Ct&&y(o.fps+" / "+Oi+" / "+ps)),Os<1)try{for(let H of Ue.xr.getFrame().getViewerPose(Ue.xr.getReferenceSpace())?.views||[])H.requestViewportScale?.(Os)}catch{}}let ft=0,Zt=0,Ft=0;if(nt){for(let H of zt){let at=H.userData.src?.gamepad?.axes;if(!at)continue;let Vt=at[2]||0,ge=at[3]||0;H.userData.side==="left"?(ft=Vt,Zt=ge):Ft=Vt}Math.abs(Ft)>.6?wr||(Qt(-Math.sign(Ft)*Math.PI/6),wr=!0):Math.abs(Ft)<.3&&(wr=!1)}else Ki.position.set(0,jd,0),Ki.rotation.set(it.pitch,0,0),Be.rotation.y=it.yaw,ft=(et.KeyD||et.ArrowRight?1:0)-(et.KeyA||et.ArrowLeft?1:0),Zt=(et.KeyS||et.ArrowDown?1:0)-(et.KeyW||et.ArrowUp?1:0);for(let H of nt?zt:[]){let at=H.userData.src?.gamepad?.buttons;if(!at)continue;let Vt=H.userData.side,ge=!!at[4]?.pressed,re=!!at[5]?.pressed;ge&&!bt[Vt+"a"]&&Mt(),re&&!bt[Vt+"b"]&&(Vt==="left"?o.on&&z(!he.open):st()),bt[Vt+"a"]=ge,bt[Vt+"b"]=re}{Pt();let H=!1;if(!nt&&et.Space&&(Wt.set(0,0,-1).applyAxisAngle(Z(0,1,0),it.yaw).multiplyScalar(.42).add(o.head).setY(o.alt+.6),X.solid(Wt,.1)?(H=!0,o.vy=1.5):Mt()),c){let at=c.t,Vt=Math.min(1,at+D/.5),ge=Le=>Le*Le*(3-2*Le),re=ge(Yt(Vt*2-1))-ge(Yt(at*2-1));c.t=Vt,o.alt=Wn(c.y0,c.y1+.02,ge(Math.min(1,Vt*1.6))),Be.position.x+=c.x*re,Be.position.z+=c.z*re,o.vy=0,q=o.alt,o.ground=!1,ft=Zt=0,Vt>=1&&(c=null),Pt(),oi.copy(o.head)}else if(h)o.vy=0,q=o.alt,o.ground=!1;else{let at=X.top(o.head.x,o.head.z,o.alt+.55);if(o.alt<.3&&at<=.5&&(at=0),o.alt>at+.012||o.vy>0){if(H||(o.vy-=4.8*D),o.alt+=o.vy*D,q=Math.max(q,o.alt),o.ground=!1,o.vy<=0&&o.alt<=at){let Vt=q-at,ge=-o.vy;if(o.alt=at,o.vy=0,o.ground=!0,tt.set(0,0,0),Vt>.55){let re=Z(o.head.x,at,o.head.z);ot(re,Yt(.6+Vt*.55,.7,2.6),Yt(.5+Vt*.3,.6,1.5)),at>0&&Vt>.9&&X.hit(re,.5,Z(0,1,0)),Vt>1.5&&(Lt("slam"),V(200),y("\u05E0\u05D7\u05D9\u05EA\u05D4!"))}else ge>.5&&Ut.step(Z(o.head.x,at,o.head.z));q=at}}else o.alt=Math.min(at,o.alt+D*3.2),o.alt>at&&(o.alt=at),o.ground=!0,o.vy=0,q=o.alt,at>2.1&&Lt("roof")}Be.position.y=Wl+o.alt,h&&(ft=Zt=0)}Pt(),Ln.set(0,0,-1).applyQuaternion(_t);let Ie=Math.atan2(-Ln.x,-Ln.z),Ee=Math.hypot(ft,Zt);Jn.set(0,0,0),Ee>.15&&Jn.set(ft,0,Zt).multiplyScalar(Math.min(1,Ee)/Ee*(o.rage>0?2.1:1.6)).applyAxisAngle(Z(0,1,0),Ie),!o.ground&&!h&&Jn.add(tt),Fi.lerp(Jn,1-Math.exp(-D*9));let _i=Be.position.x,hn=Be.position.z;if(Fi.lengthSq()>1e-4){let H=o.head.x,at=o.head.z,Vt=!Xt(H,at),ge=H+Fi.x*D,re=at+Fi.z*D;(Xt(ge,at)||Vt)&&(Be.position.x+=Fi.x*D),(Xt(Be.position.x-_i+H,re)||Vt)&&(Be.position.z+=Fi.z*D)}Pt(),c||Xt(o.head.x,o.head.z)?oi.copy(o.head):oi.lengthSq()&&oi.distanceTo(o.head)<.6&&(Be.position.x+=(oi.x-o.head.x)*.3,Be.position.z+=(oi.z-o.head.z)*.3,Pt()),wn.set(Be.position.x-_i,0,Be.position.z-hn);let Qi=wn.length()/D;if(o.ground&&(Bs+=wn.length()),d=Wn(d,nt?Yt((Qi+Math.abs(o.vy)*.7)/1.6)*.7:0,1-Math.exp(-D*6)),Un.set(o.head.x,o.alt+.1,o.head.z),Bs>.62&&(Bs=0,Ut.step(Un,.8),G(.18,25),e.dust(Un.clone().add(Z(Ze(-.15,.15),0,Ze(-.15,.15))),.45)),(Qi>.15||An<1)&&o.alt<.15){for(let H of n.cars)!H.gone&&H.st!=="held"&&H.st!=="sky"&&H.hurt<.95&&Math.hypot(H.p.x-o.head.x,H.p.z-o.head.z)<.24&&H.p.y<.2&&n.step(H)&&(Ut.crunch(H.p),e.burst(H.p,Z(0,.5,0),["#26282a","#9aa0a2"],14,.5),G(.6,70),Ht(H,50));for(let H of n.woods)H.st==="still"&&Math.hypot(H.p.x-o.head.x,H.p.z-o.head.z)<.24&&(H.st="loose",H.v.set(wn.x/D,.5,wn.z/D),H.w.set(wn.z,0,-wn.x).normalize().multiplyScalar(3),H.q.setFromAxisAngle(Z(0,1,0),H.a),V(5));Qi>.15&&(a.strike(Un,.17,wn),a.squash(Un,.23,Z())&&G(.35,35)),X.solid(Un,.2)&&(X.hit(Un,.22,Z(wn.x/D,.6,wn.z/D).multiplyScalar(.6)),Ut.wall(Un,.4))}Us.set(0,1,0).applyQuaternion(_t),Ln.set(0,0,-1).applyQuaternion(_t),Ut.ears(o.head,Ln,Us),i.update(An,o.head);{let H=1;for(let at=1;at<7;at++)if(X.solid(Wt.copy(o.head).addScaledVector(i.sun,at*.45))){H=.16;break}P=Wn(P,H,1-Math.exp(-D*5)),i.light.intensity=5.2*P}for(let H of t.L){H.rest-=D;let at=H.left?0:1,Vt=n.held[at],ge=!1;if(nt){let xe=zt.find(Fe=>Fe.userData.side===(H.left?"left":"right"));if(H.on=!!xe?.visible,H.on){xe.updateMatrixWorld(),H.pos.setFromMatrixPosition(xe.matrixWorld),H.quat.setFromRotationMatrix(xe.matrixWorld).multiply(H.left?_h.left:_h.right);let Fe=xe.userData.src?.gamepad?.buttons,_n=Fe?.[1]?.value||0,Rn=Fe?.[0]?.value||0,$n=W[zt.indexOf(xe)];$n.updateMatrixWorld(),H.dir=(H.dir||Z()).set(0,0,-1).applyQuaternion(oe.setFromRotationMatrix($n.matrixWorld));let zs=Rn>.5&&!Vt&&!H.craft&&_n<.5&&(H.climb||H.grab||(!H.trWas||!o.ground)&&X.solid(H.pos,.15));H.trWas=Rn>.5,ge=_n>.5||!!zs,H.fire=Rn>.5&&!zs,H.want=Vt?.55:Math.max(.35,_n,Rn),!Vt&&H.vel.length()>1.4&&(H.want=1)}}else{H.on=it.on;let xe=it.punch[at];xe>0&&(it.punch[at]=xe-D*3.4);let Fe=xe>0?Math.sin(Yt(1-xe)**.62*Math.PI):0;if(Sr.set(H.side*.3,-.36+Math.sin(An*1.6+at)*.008,-.5),Tn.set(H.side*.04,-.04,-1),xe>.55){let _n=1.5;for(let Rn of[...s.L.map($n=>$n.p)]){ai.copy(Rn).sub(o.head);let $n=ai.length();$n<_n&&ai.normalize().dot(Ln)>.72&&(_n=$n,it.goal=ai.clone().multiplyScalar(Math.min($n+.12,1.35)).applyQuaternion(_t.clone().invert()),it.gT=.35)}}(it.gT-=D)>0&&it.goal&&Tn.copy(it.goal),ai.copy(Sr).lerp(Tn,Fe),H.pos.copy(ai).applyQuaternion(_t).add(o.head),Gt.set(.12+Fe*.1,H.side*.2+H.side*Fe*.1,H.side*-1+H.side*Fe*.6),H.quat.copy(_t).multiply(oe.setFromEuler(Gt)),H.want=Vt?.5:1,ge=!!Vt,H.dir=(H.dir||Z()).copy(Ln),H.fire=!!et.KeyF&&H.on&&(An*3.4|0)%2===at}if(t.update(H,D,o.head,_t),H.shotT=(H.shotT||0)-D,l.aim(at,nt?H.pos:o.head,H.dir||Ln,o.head,o.on&&!he.open&&H.on&&!H.climb&&(nt||at===1)),H.fire&&!he.open&&(yt(H,nt?H.dir:Wt.copy(o.head).addScaledVector(Ln,5).sub(H.knuckle).normalize().clone()),Vt&&!n.held[at])){H.grab=!0;continue}H.vel.x-=wn.x/D,H.vel.z-=wn.z/D;let re=H.vel.length();if(H.man){nt||(ge=!0),ge||(a.drop(H.man,H.vel.clone().multiplyScalar(1.9)),H.man=null),H.grab=ge;continue}if(H.craft){let xe=H.craft;xe.p.copy(Z(0,-.09,-.1).applyQuaternion(H.quat).add(H.pos)),xe.g.position.copy(xe.p),xe.g.quaternion.copy(H.quat).multiply(xe.hq),xe.g.userData.spin.rotateZ(D*9),xe.v.copy(H.vel),nt||(ge=!0),X.solid(xe.p,.12)&&re>1.1?(H.craft=null,cn.remove(xe.g),Me.crashed(xe),B(H,1,200)):ge||Jt(H,H.vel.clone().multiplyScalar(1.9)),H.grab=ge;continue}if(H.climb)if(!ge||!X.solid(H.climb,.17))H.climb=null,h===H&&(h=t.L.find(xe=>xe.climb)||null,h?h.climb=h.pos.clone():(o.vy=Yt(H.push.y*1.15,-1,3.4),tt.set(Yt(H.push.x,-1.6,1.6),0,Yt(H.push.z,-1.6,1.6))));else{if(o.alt<.3&&ai.copy(H.pos).sub(H.climb).setY(0).length()>.17&&ai.dot(Wt.copy(o.head).sub(H.climb).setY(0))>0){let xe=H.climb.clone();if(H.climb=null,h=t.L.find(Fe=>Fe.climb)||null,h&&(h.climb=h.pos.clone()),ne(H,xe)){H.grab=!0;continue}}if(H.climb&&h===H){Wt.copy(H.climb).sub(H.pos).clampLength(0,.25),o.alt=Math.max(0,o.alt+Wt.y),Be.position.y=Wl+o.alt;let xe=o.head.x,Fe=o.head.z;if(o.alt>.3){let _n=H.climb.x-xe,Rn=H.climb.z-Fe,$n=Math.hypot(_n,Rn)||1,zs=H.climb.x+_n/$n*.2,Eh=H.climb.z+Rn/$n*.2,Ta=X.top(zs,Eh,o.alt+1.15);if(Ta>o.alt+.1&&Ta-o.alt<.85&&H.climb.y>Ta-.32&&H.pos.y<o.head.y-.12){c={t:0,x:zs-xe,z:Eh-Fe,y0:o.alt,y1:Ta};for(let tf of t.L)tf.climb=null;h=null,H.grab=!0,Ut.woosh(H.pos),B(H,.8,90);continue}}o.alt>.3&&Xt(xe+Wt.x,Fe+Wt.z)&&(Be.position.x+=Wt.x,Be.position.z+=Wt.z),H.push.lerp(ai.copy(Wt).divideScalar(D),.3),Pt(),oi.copy(o.head)}H.grab=ge;continue}if(Vt){Vt.p.copy(Z(0,-.07,-.06).applyQuaternion(H.quat).add(H.pos)),Vt.q.copy(H.quat).multiply(Vt.hq),Vt.p.sub(Z(0,.045,0).applyQuaternion(Vt.q)),ge||ie(H,H.vel.clone().multiplyScalar(1.9)),H.grab=ge;continue}if(ge&&!c&&(!H.grab||!o.ground)&&nt){let xe=!H.grab&&s.grab(H.pos,.34);if(xe){Dt(H,xe),H.grab=!0;continue}let Fe=X.solid(H.pos,.13),_n=H.grab||h&&Fe?null:n.find(H.pos,Fe?.26:.3)||H.pos.y<(Fe?.5:.75)&&n.find(Wt.copy(H.pos).setY(.06),.36);if(Fe&&!_n){H.climb=H.pos.clone(),H.push=Z(),h=H,H.grab=!0,o.ground=!1,Ut.crunch(H.pos,.35),B(H,.5,50),e.dust(H.pos.clone(),.35);continue}if(_n){ht(H,_n),H.grab=!0;continue}if(!H.grab&&!Fe){let Rn=a.pick(H);if(Rn){H.man=Rn,H.grab=!0,B(H,.4,40);continue}}}if(H.grab=ge,!H.on||re<.9||he.open)continue;H.rest<=0&&re>1&&r.strike(H.knuckle,1)&&(H.rest=.3,B(H,1,160)),H.rest<=0&&H.vel.y<-1.7&&H.knuckle.y<o.alt+.17&&o.on&&(H.rest=.35,ot(Z(H.knuckle.x,o.alt,H.knuckle.z),o.rage>0?1.7:.95,.8));let Le=n.find(H.knuckle,.19);Le&&H.rest<.05&&(n.fling(Le,H.vel.clone().multiplyScalar(1.15).add(Z(0,.9,0))),Le.hurt=Math.max(Le.hurt,.45),Le.dud=!1,Ut.crunch(Le.p),e.burst(H.knuckle,H.vel,["#26282a","#9aa0a2"],16,.7),B(H,.9,80),Ht(Le,60),H.rest=.12),re>1.6&&H.knuckle.y<.42&&a.squash(H.knuckle,.15,H.vel)&&B(H,.5,40),a.strike(H.knuckle,.16,H.vel);let un=n.find(H.knuckle,.3,n.woods);if(un&&un.st==="still"&&(un.st="loose",un.q.setFromAxisAngle(Z(0,1,0),un.a),un.v.copy(H.vel).multiplyScalar(.7).add(Z(0,.6,0)),un.w.set(H.vel.z,0,-H.vel.x).normalize().multiplyScalar(5),V(5)),H.rest<=0&&re>(h?2.8:1.05))for(let xe of[.5,1]){Wt.copy(H.last).lerp(H.knuckle,xe);let Fe=X.solid(Wt,.06);if(Fe){let _n=o.head.x<Fe.x||o.head.x>Fe.x+Fe.nx*.41333,Rn=o.head.z<Fe.z||o.head.z>Fe.z+Fe.nz*.41333;if((!_n&&!Rn?re:Math.max(_n?Math.abs(H.vel.x):0,Rn?Math.abs(H.vel.z):0))<(h?2.4:.95))break;X.hit(Wt.addScaledVector(H.vel,.05/re),Yt(.12+re*.05,.17,.36)*(o.rage>0?1.7:1)*(Rt.fist?1.4:1),H.vel.clone().clampLength(0,4).multiplyScalar(.7))&&(H.rest=.1,Ut.wall(H.knuckle,Yt(re*.3,.5,1.1)),e.burst(H.knuckle,H.vel.clone().multiplyScalar(-.2),["#9a8d7c","#6d4a3c","#b9c4c8"],12,.6),B(H,1,110));break}}}for(let H of[...n.cars,...s.flying])if(H.mark&&!H.gone&&(H.st==="loose"||H.kind)){let at=Wt.copy(H.mark.p).sub(H.p).length(),Vt=H.v.length();H.mark.gone()||Vt<2?H.mark=null:H.v.lerp(Wt.multiplyScalar(Math.max(Vt,5)/(at||1)).add(Z(0,.3,0)),1-Math.exp(-D*(7+24*Yt(1.8-at))))}for(let H=s.flying.length-1;H>=0;H--){let at=s.flying[H];for(let Vt=s.L.length-1;Vt>=0;Vt--)if(s.L[Vt].p.distanceTo(at.p)<.42){s.smash(Vt,s.L[Vt].p.clone(),at.v.clone(),Me,null),V(200),F(.7),y("\u05D1\u05D5\u05DC!"),Lt("bull"),cn.remove(at.g),s.flying.splice(H,1),Me.crashed(at);break}}for(let H of n.cars)if(H.st==="loose"&&!H.gone&&H.v.lengthSq()>1){for(let at=s.L.length-1;at>=0;at--)if(s.L[at].p.distanceTo(H.p)<.44){H.gone=!0,Ht(H,50),Pe(H.p.clone(),1),s.smash(at,s.L[at].p.clone(),H.v.clone(),Me,null),V(200),F(.7),y("\u05D1\u05D5\u05DC!"),Lt("bull");break}}for(let H of n.cars)H.st==="loose"&&H.thrown&&!H.gone&&r.strike(H.p,1)&&(H.gone=!0,Ht(H,50),Pe(H.p.clone(),.9));{Wt.set(-Math.sin(Ie)*.14,-.36,-Math.cos(Ie)*.14).add(o.head);let H=t.L.filter(at=>at.on&&at.pos.distanceTo(Wt)<.27&&at.vel.length()>.45);$=Math.max(0,$-D),H.length&&$<=0&&nt&&!t.L.some(at=>at.craft||at.climb||n.held[at.left?0:1])&&($=.16,Q++,o.bt=1.1,Ut.chest(),B(H[0],.7,50),Q>=4&&o.fury>=1&&(Q=0,st())),(o.bt=(o.bt||0)-D)<0&&(Q=0)}for(let H=se.length-1;H>=0;H--)if((se[H][1]-=D)<0){let at=se[H][0];se.splice(H,1),at.gone||(n.held[0]===at&&(n.held[0]=null),n.held[1]===at&&(n.held[1]=null),Et(at))}o.lock>0&&(o.lock-=D),x.visible&&(Wt.set(Math.sin(Ie)*-.82,o.head.y+.2,Math.cos(Ie)*-.82).add(ve.set(o.head.x,0,o.head.z)),(!o.set||x.position.distanceTo(Wt)>.55)&&(o.set=Wt.clone()),x.position.lerp(o.set,1-Math.exp(-D*6)),x.lookAt(o.head.x,x.position.y+.05,o.head.z));{let H=he.update(D,o.head,Ie,nt?t.L.map(at=>({on:at.on,pos:at.pos,knuckle:at.knuckle,dir:at.dir,speed:at.vel.length(),press:at.fire&&!at.was})):[{on:!0,pos:o.head,knuckle:Wt.set(0,99,0).clone(),dir:Ln,speed:0,press:!!it.press}],o.on?o.mode:"");it.press=!1;for(let at of t.L)at.was=at.fire;H&&(Ut.smash(he.group.position,.5),e.burst(he.group.position,Z(),["#f0e2c6","#3a2c25","#7a4a34"],30,.8),G(1,120),pt(H))}o.yaw=Ie;{let H=Math.atan2(Math.sin(Ie-(o.front||0)),Math.cos(Ie-(o.front||0)));o.off=Math.abs(H)>.7?(o.off||0)+D:0,(o.off>.8||o.front===void 0)&&(o.front=Ie,o.off=0)}o.on&&(o.t+=D,o.chainT-=D,o.rage=Math.max(0,o.rage-D),o.mode==="city"&&!o.goal&&(o.pause=(o.pause||0)-D)<0&&gt(),he.open||rt(D)),w-=D,C-=D,kt=Wn(kt,w>0?.28:1,1-Math.exp(-D*(w>0?18:5)));let xn=he.open?0:D*kt;o.heat=Math.max(0,(o.heat||0)-D*.06),Ut.music(Yt(Math.max(o.heat,s.L.length*.22+r.tanks.length*.12,o.rage>0?1:0,r.ship?.9:0)),o.on),X.update(xn),n.update(xn,o.head,qt),r.update(xn,o.head,o.on),a.update(xn,o.head,o.on),l.update(xn),s.fwd.set(-Math.sin(o.front),0,-Math.cos(o.front)),r.fwd.copy(s.fwd),s.update(xn,An,o.head,t.L,Me),o.on&&o.hp<=0?(o.hp=0,b(),Y()):o.on&&(o.due=(o.due||0)-D)<0&&(o.due=.15,b()),e.update(xn,o.head),(I-=D)<0&&(I=.3,N()),f.visible=o.on&&!he.open,Wt.set(-Math.sin(Ie)*.8,0,-Math.cos(Ie)*.8).add(o.head),Wt.y=o.head.y-.47,f.position.lerp(Wt,f.position.distanceTo(Wt)>1?1:1-Math.exp(-D*9)),f.lookAt(o.head);{let H=o.on&&k&&!!o.goal&&!he.open;A.visible=O.visible=H,H&&(o.kind&&ct(U)<1.9&&(O.visible=!1),O.position.lerp(Wt.copy(U).setY(U.y+.12+Math.sin(An*4)*.06),O.position.distanceTo(Wt)>2?1:.2),O.rotation.y=An*2,O.scale.setScalar(Yt(ct(O.position)*.28,.6,2.6)),A.position.copy(f.position),A.position.y+=.115,A.rotation.y=Math.atan2(-(U.x-o.head.x),-(U.z-o.head.z)));for(let at of v)at.visible=(at.t-=D)>0,at.visible&&(at.position.y+=D*.3,at.lookAt(o.head),at.scale.setScalar(Yt(ct(at.position)*.55,.45,3)),at.material.opacity=Yt(at.t*3))}m-=D,g.visible=m>0,g.visible&&(Wt.copy(Ln).setY(0).normalize().multiplyScalar(1.9).add(o.head),Wt.y+=.5,g.position.lerp(Wt,m>1.7?1:.12),g.lookAt(o.head),g.material.opacity=Yt(m*2)),T=Math.max(0,T-D*1.8),M.visible=T>0||d>.02,M.material.uniforms.a.value=T*.8,M.material.uniforms.w.value=d,M.position.copy(o.head),(o.sh=(o.sh||0)-D)<0&&i.dirty&&(o.sh=.12,i.shade()),Ue.render(cn,Ki)}S(),b(),z(!0),Ue.setAnimationLoop(me),Zn("say").textContent="\u05D0\u05EA\u05D4 \u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05E2\u05E0\u05E7\u05D9\u05EA \u05D1\u05E2\u05D9\u05E8 \u05E6\u05E4\u05D5\u05E4\u05D4. \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D1\u05DE\u05D9 \u05E0\u05DC\u05D7\u05DE\u05D9\u05DD: \u05D8\u05E0\u05E7\u05D9\u05DD, \u05DE\u05E1\u05D5\u05E7\u05D9\u05DD, \u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05D0\u05D5 \u05E1\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8, \u05EA\u05DE\u05D9\u05D3 \u05D9\u05E8\u05D9\u05D1 \u05D0\u05D7\u05D3 \u05D1\u05DB\u05DC \u05E4\u05E2\u05DD \u05D5\u05EA\u05DE\u05D9\u05D3 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD. \u05D0\u05D5 \u05E1\u05EA\u05DD \u05E9\u05D5\u05D1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05E2\u05D9\u05E8.",Zn("how").textContent="\u05D1\u05DE\u05D7\u05E9\u05D1: W A S D \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD, \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DE\u05E1\u05EA\u05DB\u05DC, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05E9\u05DE\u05D0\u05DC\u05D9\u05EA \u05D5\u05D9\u05DE\u05E0\u05D9\u05EA \u05D4\u05DF \u05D4\u05D0\u05D2\u05E8\u05D5\u05E4\u05D9\u05DD, F \u05D9\u05D5\u05E8\u05D4, E \u05EA\u05D5\u05E4\u05E1 \u05DE\u05DB\u05D5\u05E0\u05D9\u05EA, \u05DE\u05D8\u05D5\u05E1 \u05D0\u05D5 \u05D7\u05EA\u05D9\u05DB\u05EA \u05E7\u05D9\u05E8 \u05D5\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D6\u05D5\u05E8\u05E7\u05EA, \u05E8\u05D5\u05D5\u05D7 \u05E7\u05D5\u05E4\u05E5 \u05D5\u05DE\u05D8\u05E4\u05E1, Q \u05D6\u05E2\u05DD, M \u05DE\u05D7\u05DC\u05D9\u05E3 \u05D9\u05E8\u05D9\u05D1.",Zn("pc").disabled=!1,Zn("pc").onclick=()=>{Ut.start(),it.on=!0,Zn("page").hidden=!0,Zn("page").style.display="none",Ue.domElement.requestPointerLock?.()?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(Zn("vr").hidden=!1,Zn("vr").disabled=!1,Zn("vr").onclick=async()=>{Ut.start();let E;try{E=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(D){return Mr(D)}Zn("page").style.display="none",it.on=!1,E.addEventListener("end",()=>{Zn("page").style.display=""});try{Ue.xr.setFramebufferScaleFactor([1.2,1.08,1][ps]),await Ue.xr.setSession(E),Ue.xr.setFoveation([.5,.8,1][ps])}catch(D){Mr(D),E.end().catch(()=>{});return}try{E.supportedFrameRates?.includes(72)&&E.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}}),window.kong={B:l,shoot:yt,pick:he,choose:vt,menuUp:z,N:a,P:Rt,rip:ne,did:Lt,tick:me,G:o,H:t,F:s,S:n,T:X,fx:e,r:Ue,cam:Ki,rig:Be,scene:cn,pc:it,keys:et,W:i,A:r,start:be,ev:Me,sign:x,take:ht,toss:ie,seize:Dt,fly:Jt,roar:st,jump:Mt,shock:ot,burn:ce,nextTask:gt,info:()=>({climber:h,peak:q})}})().catch(i=>{Zn("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
