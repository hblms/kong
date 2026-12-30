(()=>{var Kc=0,Al=1,Qc=2;var Mr=1,jc=2,ks=3,hi=0,Ye=1,Le=2,hs=0,Hs=1,Rl=2,Cl=3,Il=4,Xa=5;var us=100,th=101,eh=102,nh=103,ih=104,sh=200,qa=201,rh=202,ah=203,Pl=204,Sr=205,oh=206,lh=207,ch=208,hh=209,uh=210,dh=211,fh=212,ph=213,mh=214,fa=0,pa=1,ma=2,Ns=3,ga=4,xa=5,_a=6,va=7,Ll=0,gh=1,xh=2,On=0,Dl=1,Nl=2,Ul=3,Fl=4,Ol=5,Bl=6,zl=7;var kl=300,bi=301,Wi=302,ds=303,br=304,Ui=1e3,ii=1001,ya=1002,Se=1003,Ya=1004;var Hl=1005;var Fe=1006,_h=1007;var Ei=1008;var Sn=1009,Vl=1010,Gl=1011,Vs=1012,Za=1013,Rn=1014,Cn=1015,In=1016,Ja=1017,$a=1018,fs=1020,Wl=35902,Xl=35899,ql=1021,Yl=1022,Pn=1023,ri=1026,ui=1027,Ka=1028,Qa=1029,Xi=1030,ja=1031;var to=1033,Er=33776,Tr=33777,wr=33778,Ar=33779,eo=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,Rr=37490,ho=37491,uo=37808,fo=37809,po=37810,mo=37811,go=37812,xo=37813,_o=37814,vo=37815,yo=37816,Mo=37817,So=37818,bo=37819,Eo=37820,To=37821,wo=36492,Ao=36494,Ro=36495,Co=36283,Io=36284,Cr=36285,Po=36286;var sr=2300,Ma=2301,ua=2302,yl=2303,Ml=2400,Sl=2401,bl=2402;var vh=3200;var Lo=0,yh=1,Ti="",Be="srgb",rr="srgb-linear",ar="linear",fe="srgb";var da=7680;var Mh=519,Sh=512,bh=513,Eh=514,Ir=515,Th=516,wh=517,Zl=518,Jl=519,Ah=35044,ps=35048;var $l="300 es",Fn=2e3,Us=2001;function Nu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Uu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Uu.Float16Array=Float16Array);function Fu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rh(){let i=or("canvas");return i.style.display="block",i}var bc={},Fs=null;function Kl(...i){let t="THREE."+i.shift();Fs?Fs("log",t,...i):console.log(t,...i)}function Ch(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Ch(i);let t="THREE."+i.shift();if(Fs)Fs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=Ch(i);let t="THREE."+i.shift();if(Fs)Fs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function si(...i){let t=i.join(" ");t in bc||(bc[t]=!0,Vt(...i))}function Ih(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}var Ph={[fa]:fa,[ma]:_a,[ga]:ga,[Ns]:xa,[pa]:pa,[_a]:ma,[va]:va,[xa]:Ns},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $o=Math.PI/180,Sa=180/Math.PI;function Pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Ou(i,t){return(i%t+t)%t}function Ko(i,t,e){return(1-e)*i+e*t}function Do(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],h=n[s+1],f=n[s+2],x=n[s+3],p=a[r+0],v=a[r+1],M=a[r+2],R=a[r+3];if(x!==R||l!==p||h!==v||f!==M){let m=l*p+h*v+f*M+x*R;m<0&&(p=-p,v=-v,M=-M,R=-R,m=-m);let c=1-o;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);c=Math.sin(c*_)/y,o=Math.sin(o*_)/y,l=l*c+p*o,h=h*c+v*o,f=f*c+M*o,x=x*c+R*o}else{l=l*c+p*o,h=h*c+v*o,f=f*c+M*o,x=x*c+R*o;let _=1/Math.sqrt(l*l+h*h+f*f+x*x);l*=_,h*=_,f*=_,x*=_}}t[e]=l,t[e+1]=h,t[e+2]=f,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,s,a,r){let o=n[s],l=n[s+1],h=n[s+2],f=n[s+3],x=a[r],p=a[r+1],v=a[r+2],M=a[r+3];return t[e]=o*M+f*x+l*v-h*p,t[e+1]=l*M+f*p+h*x-o*v,t[e+2]=h*M+f*v+o*p-l*x,t[e+3]=f*M-o*x-l*p-h*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,h=o(n/2),f=o(s/2),x=o(a/2),p=l(n/2),v=l(s/2),M=l(a/2);switch(r){case"XYZ":this._x=p*f*x+h*v*M,this._y=h*v*x-p*f*M,this._z=h*f*M+p*v*x,this._w=h*f*x-p*v*M;break;case"YXZ":this._x=p*f*x+h*v*M,this._y=h*v*x-p*f*M,this._z=h*f*M-p*v*x,this._w=h*f*x+p*v*M;break;case"ZXY":this._x=p*f*x-h*v*M,this._y=h*v*x+p*f*M,this._z=h*f*M+p*v*x,this._w=h*f*x-p*v*M;break;case"ZYX":this._x=p*f*x-h*v*M,this._y=h*v*x+p*f*M,this._z=h*f*M-p*v*x,this._w=h*f*x+p*v*M;break;case"YZX":this._x=p*f*x+h*v*M,this._y=h*v*x+p*f*M,this._z=h*f*M-p*v*x,this._w=h*f*x-p*v*M;break;case"XZY":this._x=p*f*x-h*v*M,this._y=h*v*x-p*f*M,this._z=h*f*M+p*v*x,this._w=h*f*x+p*v*M;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],h=e[2],f=e[6],x=e[10],p=n+o+x;if(p>0){let v=.5/Math.sqrt(p+1);this._w=.25/v,this._x=(f-l)*v,this._y=(a-h)*v,this._z=(r-s)*v}else if(n>o&&n>x){let v=2*Math.sqrt(1+n-o-x);this._w=(f-l)/v,this._x=.25*v,this._y=(s+r)/v,this._z=(a+h)/v}else if(o>x){let v=2*Math.sqrt(1+o-n-x);this._w=(a-h)/v,this._x=(s+r)/v,this._y=.25*v,this._z=(l+f)/v}else{let v=2*Math.sqrt(1+x-n-o);this._w=(r-s)/v,this._x=(a+h)/v,this._y=(l+f)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,h=e._z,f=e._w;return this._x=n*f+r*o+s*h-a*l,this._y=s*f+r*l+a*o-n*h,this._z=a*f+r*h+n*l-s*o,this._w=r*f-n*o-s*l-a*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);l=Math.sin(l*h)/f,e=Math.sin(e*h)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,h=2*(r*s-o*n),f=2*(o*e-a*s),x=2*(a*n-r*e);return this.x=e+l*h+r*x-o*f,this.y=n+l*f+o*h-a*x,this.z=s+l*x+a*f-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new Y,Ec=new xe,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,h)}set(t,e,n,s,a,r,o,l,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=a,f[5]=l,f[6]=n,f[7]=r,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],h=n[1],f=n[4],x=n[7],p=n[2],v=n[5],M=n[8],R=s[0],m=s[3],c=s[6],_=s[1],y=s[4],S=s[7],b=s[2],g=s[5],u=s[8];return a[0]=r*R+o*_+l*b,a[3]=r*m+o*y+l*g,a[6]=r*c+o*S+l*u,a[1]=h*R+f*_+x*b,a[4]=h*m+f*y+x*g,a[7]=h*c+f*S+x*u,a[2]=p*R+v*_+M*b,a[5]=p*m+v*y+M*g,a[8]=p*c+v*S+M*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],f=t[8];return e*r*f-e*o*h-n*a*f+n*o*l+s*a*h-s*r*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],f=t[8],x=f*r-o*h,p=o*l-f*a,v=h*a-r*l,M=e*x+n*p+s*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/M;return t[0]=x*R,t[1]=(s*h-f*n)*R,t[2]=(o*n-s*r)*R,t[3]=p*R,t[4]=(f*e-s*l)*R,t[5]=(s*a-o*e)*R,t[6]=v*R,t[7]=(n*l-h*e)*R,t[8]=(r*e-n*a)*R,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){let l=Math.cos(a),h=Math.sin(a);return this.set(n*l,n*h,-n*(l*r+h*o)+r+t,-s*h,s*l,-s*(-h*r+l*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new Gt,Tc=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wc=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ku(){let i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===fe&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===fe&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:t,whitePoint:n,transfer:ar,toXYZ:Tc,fromXYZ:wc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Tc,fromXYZ:wc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var Qt=ku();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=or("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Si(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hu=0,Os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(tl(s[r].image)):a.push(tl(s[r]))}else a=tl(s);n.url=a}return e||(t.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Vu=0,el=new Y,je=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,a=Fe,r=Ei,o=Pn,l=Sn,h=i.DEFAULT_ANISOTROPY,f=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Pr(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=kl;je.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a,l=t.elements,h=l[0],f=l[4],x=l[8],p=l[1],v=l[5],M=l[9],R=l[2],m=l[6],c=l[10];if(Math.abs(f-p)<.01&&Math.abs(x-R)<.01&&Math.abs(M-m)<.01){if(Math.abs(f+p)<.1&&Math.abs(x+R)<.1&&Math.abs(M+m)<.1&&Math.abs(h+v+c-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,S=(v+1)/2,b=(c+1)/2,g=(f+p)/4,u=(x+R)/4,d=(M+m)/4;return y>S&&y>b?y<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(y),s=g/n,a=u/n):S>b?S<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),n=g/s,a=d/s):b<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(b),n=u/a,s=d/a),this.set(n,s,a,e),this}let _=Math.sqrt((m-M)*(m-M)+(x-R)*(x-R)+(p-f)*(p-f));return Math.abs(_)<.001&&(_=1),this.x=(m-M)/_,this.y=(x-R)/_,this.z=(p-f)/_,this.w=Math.acos((h+v+c-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=new je({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},is=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,o,l,h,f,x,p,v,M,R,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,h,f,x,p,v,M,R,m)}set(t,e,n,s,a,r,o,l,h,f,x,p,v,M,R,m){let c=this.elements;return c[0]=t,c[4]=e,c[8]=n,c[12]=s,c[1]=a,c[5]=r,c[9]=o,c[13]=l,c[2]=h,c[6]=f,c[10]=x,c[14]=p,c[3]=v,c[7]=M,c[11]=R,c[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),a=1/ys.setFromMatrixColumn(t,1).length(),r=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),f=Math.cos(a),x=Math.sin(a);if(t.order==="XYZ"){let p=r*f,v=r*x,M=o*f,R=o*x;e[0]=l*f,e[4]=-l*x,e[8]=h,e[1]=v+M*h,e[5]=p-R*h,e[9]=-o*l,e[2]=R-p*h,e[6]=M+v*h,e[10]=r*l}else if(t.order==="YXZ"){let p=l*f,v=l*x,M=h*f,R=h*x;e[0]=p+R*o,e[4]=M*o-v,e[8]=r*h,e[1]=r*x,e[5]=r*f,e[9]=-o,e[2]=v*o-M,e[6]=R+p*o,e[10]=r*l}else if(t.order==="ZXY"){let p=l*f,v=l*x,M=h*f,R=h*x;e[0]=p-R*o,e[4]=-r*x,e[8]=M+v*o,e[1]=v+M*o,e[5]=r*f,e[9]=R-p*o,e[2]=-r*h,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){let p=r*f,v=r*x,M=o*f,R=o*x;e[0]=l*f,e[4]=M*h-v,e[8]=p*h+R,e[1]=l*x,e[5]=R*h+p,e[9]=v*h-M,e[2]=-h,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){let p=r*l,v=r*h,M=o*l,R=o*h;e[0]=l*f,e[4]=R-p*x,e[8]=M*x+v,e[1]=x,e[5]=r*f,e[9]=-o*f,e[2]=-h*f,e[6]=v*x+M,e[10]=p-R*x}else if(t.order==="XZY"){let p=r*l,v=r*h,M=o*l,R=o*h;e[0]=l*f,e[4]=-x,e[8]=h*f,e[1]=p*x+R,e[5]=r*f,e[9]=v*x-M,e[2]=M*x-v,e[6]=o*f,e[10]=R*x+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gu,t,Wu)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Pi.crossVectors(n,En),Pi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Pi.crossVectors(n,En)),Pi.normalize(),zr.crossVectors(En,Pi),s[0]=Pi.x,s[4]=zr.x,s[8]=En.x,s[1]=Pi.y,s[5]=zr.y,s[9]=En.y,s[2]=Pi.z,s[6]=zr.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],h=n[12],f=n[1],x=n[5],p=n[9],v=n[13],M=n[2],R=n[6],m=n[10],c=n[14],_=n[3],y=n[7],S=n[11],b=n[15],g=s[0],u=s[4],d=s[8],T=s[12],E=s[1],P=s[5],U=s[9],C=s[13],I=s[2],F=s[6],B=s[10],H=s[14],G=s[3],W=s[7],$=s[11],rt=s[15];return a[0]=r*g+o*E+l*I+h*G,a[4]=r*u+o*P+l*F+h*W,a[8]=r*d+o*U+l*B+h*$,a[12]=r*T+o*C+l*H+h*rt,a[1]=f*g+x*E+p*I+v*G,a[5]=f*u+x*P+p*F+v*W,a[9]=f*d+x*U+p*B+v*$,a[13]=f*T+x*C+p*H+v*rt,a[2]=M*g+R*E+m*I+c*G,a[6]=M*u+R*P+m*F+c*W,a[10]=M*d+R*U+m*B+c*$,a[14]=M*T+R*C+m*H+c*rt,a[3]=_*g+y*E+S*I+b*G,a[7]=_*u+y*P+S*F+b*W,a[11]=_*d+y*U+S*B+b*$,a[15]=_*T+y*C+S*H+b*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],h=t[13],f=t[2],x=t[6],p=t[10],v=t[14],M=t[3],R=t[7],m=t[11],c=t[15],_=l*v-h*p,y=o*v-h*x,S=o*p-l*x,b=r*v-h*f,g=r*p-l*f,u=r*x-o*f;return e*(R*_-m*y+c*S)-n*(M*_-m*b+c*g)+s*(M*y-R*b+c*u)-a*(M*S-R*g+m*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],h=t[6],f=t[10];return e*(r*f-o*h)-n*(a*f-o*l)+s*(a*h-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],f=t[8],x=t[9],p=t[10],v=t[11],M=t[12],R=t[13],m=t[14],c=t[15],_=e*o-n*r,y=e*l-s*r,S=e*h-a*r,b=n*l-s*o,g=n*h-a*o,u=s*h-a*l,d=f*R-x*M,T=f*m-p*M,E=f*c-v*M,P=x*m-p*R,U=x*c-v*R,C=p*c-v*m,I=_*C-y*U+S*P+b*E-g*T+u*d;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return t[0]=(o*C-l*U+h*P)*F,t[1]=(s*U-n*C-a*P)*F,t[2]=(R*u-m*g+c*b)*F,t[3]=(p*g-x*u-v*b)*F,t[4]=(l*E-r*C-h*T)*F,t[5]=(e*C-s*E+a*T)*F,t[6]=(m*S-M*u-c*y)*F,t[7]=(f*u-p*S+v*y)*F,t[8]=(r*U-o*E+h*d)*F,t[9]=(n*E-e*U-a*d)*F,t[10]=(M*g-R*S+c*_)*F,t[11]=(x*S-f*g-v*_)*F,t[12]=(o*T-r*P-l*d)*F,t[13]=(e*P-n*T+s*d)*F,t[14]=(R*y-M*b-m*_)*F,t[15]=(f*b-x*y+p*_)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,h=a*r,f=a*o;return this.set(h*r+n,h*o-s*l,h*l+s*o,0,h*o+s*l,f*o+n,f*l-s*r,0,h*l-s*o,f*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,h=a+a,f=r+r,x=o+o,p=a*h,v=a*f,M=a*x,R=r*f,m=r*x,c=o*x,_=l*h,y=l*f,S=l*x,b=n.x,g=n.y,u=n.z;return s[0]=(1-(R+c))*b,s[1]=(v+S)*b,s[2]=(M-y)*b,s[3]=0,s[4]=(v-S)*g,s[5]=(1-(p+c))*g,s[6]=(m+_)*g,s[7]=0,s[8]=(M+y)*u,s[9]=(m-_)*u,s[10]=(1-(p+R))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();a<0&&(r=-r),kn.copy(this);let h=1/r,f=1/o,x=1/l;return kn.elements[0]*=h,kn.elements[1]*=h,kn.elements[2]*=h,kn.elements[4]*=f,kn.elements[5]*=f,kn.elements[6]*=f,kn.elements[8]*=x,kn.elements[9]*=x,kn.elements[10]*=x,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Fn,l=!1){let h=this.elements,f=2*a/(e-t),x=2*a/(n-s),p=(e+t)/(e-t),v=(n+s)/(n-s),M,R;if(l)M=a/(r-a),R=r*a/(r-a);else if(o===Fn)M=-(r+a)/(r-a),R=-2*r*a/(r-a);else if(o===Us)M=-r/(r-a),R=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=x,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=R,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Fn,l=!1){let h=this.elements,f=2/(e-t),x=2/(n-s),p=-(e+t)/(e-t),v=-(n+s)/(n-s),M,R;if(l)M=1/(r-a),R=r/(r-a);else if(o===Fn)M=-2/(r-a),R=-(r+a)/(r-a);else if(o===Us)M=-1/(r-a),R=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=x,h[9]=0,h[13]=v,h[2]=0,h[6]=0,h[10]=M,h[14]=R,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new Y,kn=new Jt,Gu=new Y(0,0,0),Wu=new Y(1,1,1),Pi=new Y,zr=new Y,En=new Y,Ac=new Jt,Rc=new xe,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],h=s[5],f=s[9],x=s[2],p=s[6],v=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,v),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-x,a),this._z=0);break;case"ZXY":this._x=Math.asin(jt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-x,v),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-jt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(p,v),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-x,a)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-jt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,v),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xu=0,Cc=new Y,Ms=new xe,xi=new Jt,kr=new Y,Qs=new Y,qu=new Y,Yu=new xe,Ic=new Y(1,0,0),Pc=new Y(0,1,0),Lc=new Y(0,0,1),Dc={type:"added"},Zu={type:"removed"},Ss={type:"childadded",child:null},nl={type:"childremoved",child:null},il=!0,sl=!0,qe=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Mn,n=new xe,s=new Y(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Gt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=il,this.matrixWorldAutoUpdate=sl,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Ic,t)}rotateY(t){return this.rotateOnAxis(Pc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ic,t)}translateY(t){return this.translateOnAxis(Pc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Qs,kr,this.up):xi.lookAt(kr,Qs,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(xi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dc),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zu),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dc),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,qu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let x=l[h];a(t.shapes,x)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){let o=r(t.geometries),l=r(t.materials),h=r(t.textures),f=r(t.images),x=r(t.shapes),p=r(t.skeletons),v=r(t.animations),M=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),x.length>0&&(n.shapes=x),p.length>0&&(n.skeletons=p),v.length>0&&(n.animations=v),M.length>0&&(n.nodes=M)}return n.object=s,n;function r(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl=t}};qe.DEFAULT_UP=new Y(0,1,0);var pn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ju={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(let R of t.hand.values()){let m=e.getJointPose(R,n),c=this._getHandJoint(h,R);m!==null&&(c.matrix.fromArray(m.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=m.radius),c.visible=m!==null}let f=h.joints["index-finger-tip"],x=h.joints["thumb-tip"],p=f.position.distanceTo(x.position),v=.02,M=.005;h.inputState.pinching&&p>v+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=v-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ju)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=Ou(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=rl(r,a,t+1/3),this.g=rl(r,a,t),this.b=rl(r,a,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(a){a!==void 0&&parseFloat(a)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=Lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Qt.workingToColorSpace(on.copy(this),t),Math.round(jt(on.r*255,0,255))*65536+Math.round(jt(on.g*255,0,255))*256+Math.round(jt(on.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,a=on.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,h,f=(o+r)/2;if(o===r)l=0,h=0;else{let x=r-o;switch(h=f<=.5?x/(r+o):x/(2-r-o),r){case n:l=(s-a)/x+(s<a?6:0);break;case s:l=(a-n)/x+2;break;case a:l=(n-s)/x+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Be){Qt.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(Qi),Hn.s===0&&(Hn.h=Qi.h),Qi.s===0&&(Qi.h=Hn.h);let n=Ko(Hn.h,Qi.h,e),s=Ko(Hn.s,Qi.s,e),a=Ko(Hn.l,Qi.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Xt;Xt.NAMES=Lh;var ss=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new Y,_i=new Y,al=new Y,vi=new Y,bs=new Y,Es=new Y,Nc=new Y,ol=new Y,ll=new Y,cl=new Y,hl=new be,ul=new be,dl=new be,cr=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Vn.subVectors(s,e),_i.subVectors(n,e),al.subVectors(t,e);let r=Vn.dot(Vn),o=Vn.dot(_i),l=Vn.dot(al),h=_i.dot(_i),f=_i.dot(al),x=r*h-o*o;if(x===0)return a.set(0,0,0),null;let p=1/x,v=(h*l-o*f)*p,M=(r*f-o*l)*p;return a.set(1-v-M,M,v)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,vi.x),l.addScaledVector(r,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return hl.setScalar(0),ul.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(t,e),ul.fromBufferAttribute(t,n),dl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(hl,a.x),r.addScaledVector(ul,a.y),r.addScaledVector(dl,a.z),r}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),_i.subVectors(t,e),Vn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Vn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,a=this.c,r,o;bs.subVectors(s,n),Es.subVectors(a,n),ol.subVectors(t,n);let l=bs.dot(ol),h=Es.dot(ol);if(l<=0&&h<=0)return e.copy(n);ll.subVectors(t,s);let f=bs.dot(ll),x=Es.dot(ll);if(f>=0&&x<=f)return e.copy(s);let p=l*x-f*h;if(p<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),e.copy(n).addScaledVector(bs,r);cl.subVectors(t,a);let v=bs.dot(cl),M=Es.dot(cl);if(M>=0&&v<=M)return e.copy(a);let R=v*h-l*M;if(R<=0&&h>=0&&M<=0)return o=h/(h-M),e.copy(n).addScaledVector(Es,o);let m=f*M-v*x;if(m<=0&&x-f>=0&&v-M>=0)return Nc.subVectors(a,s),o=(x-f)/(x-f+(v-M)),e.copy(s).addScaledVector(Nc,o);let c=1/(m+R+p);return r=R*c,o=p*c,e.copy(n).addScaledVector(bs,r).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Gn):Gn.fromBufferAttribute(a,r),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(t.matrixWorld),this.union(Hr)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(js),Vr.subVectors(this.max,js),Ts.subVectors(t.a,js),ws.subVectors(t.b,js),As.subVectors(t.c,js),!fl($u,Ts,ws,As,Vr)))return!1;Li.subVectors(ws,Ts),Di.subVectors(As,ws),ji.subVectors(Ts,As);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ji.z,ji.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ji.z,0,-ji.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ji.y,ji.x,0];return fl(e,Ts,ws,As,Vr)?(Gr.crossVectors(Li,Di),e=[Gr.x,Gr.y,Gr.z],fl(e,Ts,ws,As,Vr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Gn=new Y,Hr=new oi,Ts=new Y,ws=new Y,As=new Y,Li=new Y,Di=new Y,ji=new Y,js=new Y,Vr=new Y,Gr=new Y,ts=new Y,$u=[1,0,0,0,1,0,0,0,1];function fl(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){ts.fromArray(i,a);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),h=e.dot(ts),f=n.dot(ts);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var Ge=new Y,Wr=new Wt,Ku=0,he=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ku++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Ql(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zu(t,this.array)}};var hr=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ur=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qu=new oi,tr=new Y,pl=new Y,Fi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qu.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(pl)),this.expandByPoint(tr.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ju=0,Un=new Jt,ml=new qe,Rs=new Y,Tn=new oi,er=new oi,ei=new Y,Xr=new Y,qr=new Y,Ce=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nu(t)?ur:hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Gt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let a=e[n];Tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,Tn.min),qr.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Xr),this.boundingBox.expandByPoint(qr)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){let o=e[a];er.setFromBufferAttribute(o),this.morphTargetsRelative?(Xr.addVectors(Tn.min,er.min),qr.addVectors(Tn.max,er.max),Tn.expandByPoint(Xr),Tn.expandByPoint(qr)):(Tn.expandByPoint(er.min),Tn.expandByPoint(er.max))}Tn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)ei.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let a=0,r=e.length;a<r;a++){let o=e[a],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)ei.fromBufferAttribute(o,h),l&&(Rs.fromBufferAttribute(t,h),ei.add(Rs)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,a=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],h=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new Y,l[T]=new Y;let f=new Y,x=new Y,p=new Y,v=new Wt,M=new Wt,R=new Wt,m=new Y,c=new Y;function _(T,E,P){h[T]=h[E]=h[P]=1,f.fromBufferAttribute(n,T),x.fromBufferAttribute(n,E),p.fromBufferAttribute(n,P),v.fromBufferAttribute(a,T),M.fromBufferAttribute(a,E),R.fromBufferAttribute(a,P),x.sub(f),p.sub(f),M.sub(v),R.sub(v);let U=1/(M.x*R.y-R.x*M.y);isFinite(U)&&(m.copy(x).multiplyScalar(R.y).addScaledVector(p,-M.y).multiplyScalar(U),c.copy(p).multiplyScalar(M.x).addScaledVector(x,-R.x).multiplyScalar(U),o[T].add(m),o[E].add(m),o[P].add(m),l[T].add(c),l[E].add(c),l[P].add(c))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,E=y.length;T<E;++T){let P=y[T],U=P.start,C=P.count;for(let I=U,F=Math.min(t.count,U+C);I<F;I+=3)_(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new Y,b=new Y,g=new Y,u=new Y;function d(T){g.fromBufferAttribute(s,T),u.copy(g);let E=o[T];S.copy(E),S.sub(g.multiplyScalar(g.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(u.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(u,S).normalize()),b.crossVectors(u,E);let U=b.dot(l[T])<0?-1:1;r.setXYZW(T,S.x,S.y,S.z,U)}for(let T=0,E=n.count;T<E;++T)h[T]&&d(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,v=n.count;p<v;p++)n.setXYZ(p,0,0,0);let s=new Y,a=new Y,r=new Y,o=new Y,l=new Y,h=new Y,f=new Y,x=new Y;if(t)for(let p=0,v=t.count;p<v;p+=3){let M=t.getX(p+0),R=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,M),a.fromBufferAttribute(e,R),r.fromBufferAttribute(e,m),f.subVectors(r,a),x.subVectors(s,a),f.cross(x),o.fromBufferAttribute(n,M),l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,m),o.add(f),l.add(f),h.add(f),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(R,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,v=e.count;p<v;p+=3)s.fromBufferAttribute(e,p+0),a.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),f.subVectors(r,a),x.subVectors(s,a),f.cross(x),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let h=o.array,f=o.itemSize,x=o.normalized,p=new h.constructor(l.length*f),v=0,M=0;for(let R=0,m=l.length;R<m;R++){o.isInterleavedBufferAttribute?v=l[R]*o.data.stride+o.offset:v=l[R]*f;for(let c=0;c<f;c++)p[M++]=h[v++]}return new he(p,f,x)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let a=this.morphAttributes;for(let o in a){let l=[],h=a[o];for(let f=0,x=h.length;f<x;f++){let p=h[f],v=t(p,n);l.push(v)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let x=0,p=h.length;x<p;x++){let v=h[x];f.push(v.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let a=t.morphAttributes;for(let h in a){let f=[],x=a[h];for(let p=0,v=x.length;p<v;p++)f.push(x[p].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let h=0,f=r.length;h<f;h++){let x=r[h];this.addGroup(x.start,x.count,x.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gl=new Y,td=new Y,ed=new Gt,Wn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gl.subVectors(n,e).cross(td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gl),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ed.getNormalMatrix(t),s=this.coplanarPoint(gl).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},nd=0,Oi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=Hs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Sr,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(e){let a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mi=new Y,xl=new Y,Yr=new Y,Zr=new Y,wa=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xl.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),Zr.copy(this.origin).sub(xl);let a=t.distanceTo(e)*.5,r=-this.direction.dot(Yr),o=Zr.dot(this.direction),l=-Zr.dot(Yr),h=Zr.lengthSq(),f=Math.abs(1-r*r),x,p,v,M;if(f>0)if(x=r*l-o,p=r*o-l,M=a*f,x>=0)if(p>=-M)if(p<=M){let R=1/f;x*=R,p*=R,v=x*(x+r*p+2*o)+p*(r*x+p+2*l)+h}else p=a,x=Math.max(0,-(r*p+o)),v=-x*x+p*(p+2*l)+h;else p=-a,x=Math.max(0,-(r*p+o)),v=-x*x+p*(p+2*l)+h;else p<=-M?(x=Math.max(0,-(-r*a+o)),p=x>0?-a:Math.min(Math.max(-a,-l),a),v=-x*x+p*(p+2*l)+h):p<=M?(x=0,p=Math.min(Math.max(-a,-l),a),v=p*(p+2*l)+h):(x=Math.max(0,-(r*a+o)),p=x>0?a:Math.min(Math.max(-a,-l),a),v=-x*x+p*(p+2*l)+h);else p=r>0?-a:a,x=Math.max(0,-(r*p+o)),v=-x*x+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(xl).addScaledVector(Yr,p),v}intersectSphere(t,e){if(t.radius<0)return null;Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l,h=1/this.direction.x,f=1/this.direction.y,x=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),f>=0?(a=(t.min.y-p.y)*f,r=(t.max.y-p.y)*f):(a=(t.max.y-p.y)*f,r=(t.min.y-p.y)*f),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),x>=0?(o=(t.min.z-p.z)*x,l=(t.max.z-p.z)*x):(o=(t.max.z-p.z)*x,l=(t.min.z-p.z)*x),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,a){let r=this.origin,o=this.direction,l=o.x,h=o.y,f=o.z,x=t.x-r.x,p=t.y-r.y,v=t.z-r.z,M=e.x-r.x,R=e.y-r.y,m=e.z-r.z,c=n.x-r.x,_=n.y-r.y,y=n.z-r.z,S=Math.abs(l),b=Math.abs(h),g=Math.abs(f),u,d,T,E,P,U,C,I,F,B,H,G;if(S>=b&&S>=g?(T=l,U=x,F=M,G=c,l>=0?(u=h,d=f,E=p,P=v,C=R,I=m,B=_,H=y):(u=f,d=h,E=v,P=p,C=m,I=R,B=y,H=_)):b>=g?(T=h,U=p,F=R,G=_,h>=0?(u=f,d=l,E=v,P=x,C=m,I=M,B=y,H=c):(u=l,d=f,E=x,P=v,C=M,I=m,B=c,H=y)):(T=f,U=v,F=m,G=y,f>=0?(u=l,d=h,E=x,P=p,C=M,I=R,B=c,H=_):(u=h,d=l,E=p,P=x,C=R,I=M,B=_,H=c)),T===0)return null;let W=u/T,$=d/T,rt=1/T,mt=E-W*U,It=P-$*U,K=C-W*F,gt=I-$*F,Tt=B-W*G,Dt=H-$*G,dt=Tt*gt-Dt*K,bt=mt*Dt-It*Tt,Ne=K*It-gt*mt;if(s){if(dt<0||bt<0||Ne<0)return null}else if((dt<0||bt<0||Ne<0)&&(dt>0||bt>0||Ne>0))return null;let Ft=dt+bt+Ne;if(Ft===0)return null;let se=rt*(dt*U+bt*F+Ne*G);return(Ft>0?se<0:se>0)?null:this.at(se/Ft,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uc=new Jt,es=new wa,Jr=new Fi,Fc=new Y,$r=new Y,Kr=new Y,Qr=new Y,Oc=new Y,Bc=new Y,zc=new Y,jr=new Wt,ta=new Wt,ea=new Wt,_l=new be,na=new be,kc=new Y,ia=new Y,me=class extends qe{constructor(t=new Ce,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(a,e);let l=this.morphTargetInfluences;if(r&&l){na.setScalar(0);for(let h=0,f=r.length;h<f;h++){let x=l[h];x!==0&&(_l.fromBufferAttribute(r[h],e),o?na.addScaledVector(_l,x):na.addScaledVector(_l.sub(n),x))}n.add(na)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(a),es.copy(t.ray).recast(t.near),!(Jr.containsPoint(es.origin)===!1&&(es.intersectSphere(Jr,Fc)===null||es.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(Uc.copy(a).invert(),es.copy(t.ray).applyMatrix4(Uc),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,f=a.attributes.uv1,x=a.attributes.normal,p=a.groups,v=a.drawRange;if(o!==null)if(Array.isArray(r))for(let M=0,R=p.length;M<R;M++){let m=p[M],c=r[m.materialIndex],_=Math.max(m.start,v.start),y=Math.min(o.count,Math.min(m.start+m.count,v.start+v.count));for(let S=_,b=y;S<b;S+=3){let g=o.getX(S),u=o.getX(S+1),d=o.getX(S+2);s=sa(this,c,t,n,h,f,x,g,u,d),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let M=Math.max(0,v.start),R=Math.min(o.count,v.start+v.count);for(let m=M,c=R;m<c;m+=3){let _=o.getX(m),y=o.getX(m+1),S=o.getX(m+2);s=sa(this,r,t,n,h,f,x,_,y,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let M=0,R=p.length;M<R;M++){let m=p[M],c=r[m.materialIndex],_=Math.max(m.start,v.start),y=Math.min(l.count,Math.min(m.start+m.count,v.start+v.count));for(let S=_,b=y;S<b;S+=3){let g=S,u=S+1,d=S+2;s=sa(this,c,t,n,h,f,x,g,u,d),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let M=Math.max(0,v.start),R=Math.min(l.count,v.start+v.count);for(let m=M,c=R;m<c;m+=3){let _=m,y=m+1,S=m+2;s=sa(this,r,t,n,h,f,x,_,y,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function id(i,t,e,n,s,a,r,o){let l;if(t.side===Ye?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===hi,o),l===null)return null;ia.copy(o),ia.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ia);return h<e.near||h>e.far?null:{distance:h,point:ia.clone(),object:i}}function sa(i,t,e,n,s,a,r,o,l,h){i.getVertexAttribute("position",o,$r),i.getVertexAttribute("position",l,Kr),i.getVertexAttribute("position",h,Qr);let f=id(i,t,e,n,$r,Kr,Qr,kc);if(f){let x=new Y;cr.getBarycoord(kc,$r,Kr,Qr,x),s&&(i.getVertexAttribute("uv",o,jr),i.getVertexAttribute("uv",l,ta),i.getVertexAttribute("uv",h,ea),f.uv=new Wt().addScaledVector(jr,x.x).addScaledVector(ta,x.y).addScaledVector(ea,x.z)),a&&(i.getVertexAttribute("uv1",o,jr),i.getVertexAttribute("uv1",l,ta),i.getVertexAttribute("uv1",h,ea),f.uv1=new Wt().addScaledVector(jr,x.x).addScaledVector(ta,x.y).addScaledVector(ea,x.z)),r&&(i.getVertexAttribute("normal",o,Oc),i.getVertexAttribute("normal",l,Bc),i.getVertexAttribute("normal",h,zc),f.normal=new Y().addScaledVector(Oc,x.x).addScaledVector(Bc,x.y).addScaledVector(zc,x.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new Y,materialIndex:0};cr.getNormal($r,Kr,Qr,p.normal),f.face=p,f.barycoord=x}return f}var rs=class extends je{constructor(t=null,e=1,n=1,s,a,r,o,l,h=Se,f=Se,x,p){super(null,r,o,l,h,f,s,a,x,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new Jt,Hc=new Jt,ra=[],Vc=new oi,sd=new Jt,nr=new me,ir=new Fi,as=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),Vc.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Vc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),ir.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),t.ray.intersectsSphere(ir)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Cs),Hc.multiplyMatrices(n,Cs),nr.matrixWorld=Hc,nr.raycast(t,ra);for(let r=0,o=ra.length;r<o;r++){let l=ra[r];l.instanceId=a,l.object=this,e.push(l)}ra.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(s*this.count),s,this.count,Ka,Cn));let a=this.morphTexture.source.data.data,r=0;for(let h=0;h<n.length;h++)r+=n[h];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new Fi,rd=new Wt(.5,.5),aa=new Y,Bi=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,a=new Wn,r=new Wn){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],h=a[3],f=a[4],x=a[5],p=a[6],v=a[7],M=a[8],R=a[9],m=a[10],c=a[11],_=a[12],y=a[13],S=a[14],b=a[15];if(s[0].setComponents(h-r,v-f,c-M,b-_).normalize(),s[1].setComponents(h+r,v+f,c+M,b+_).normalize(),s[2].setComponents(h+o,v+x,c+R,b+y).normalize(),s[3].setComponents(h-o,v-x,c-R,b-y).normalize(),n)s[4].setComponents(l,p,m,S).normalize(),s[5].setComponents(h-l,v-p,c-m,b-S).normalize();else if(s[4].setComponents(h-l,v-p,c-m,b-S).normalize(),e===Fn)s[5].setComponents(h+l,v+p,c+m,b+S).normalize();else if(e===Us)s[5].setComponents(l,p,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=rd.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gc=new Jt,Aa=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let a=e[s];Gc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(Gc,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var dr=class extends je{constructor(t=[],e=bi,n,s,a,r,o,l,h,f){super(t,e,n,s,a,r,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},os=class extends je{constructor(t,e,n,s,a,r,o,l,h){super(t,e,n,s,a,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xn=class extends je{constructor(t,e,n=Rn,s,a,r,o=Se,l=Se,h,f=ri,x=1){if(f!==ri&&f!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:x};super(p,s,a,r,o,l,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fr=class extends Xn{constructor(t,e=Rn,n=bi,s,a,r=Se,o=Se,l,h=ri){let f={width:t,height:t,depth:1},x=[f,f,f,f,f,f];super(t,t,e,n,s,a,r,o,l,h),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zi=class i extends Ce{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],h=[],f=[],x=[],p=0,v=0;M("z","y","x",-1,-1,n,e,t,r,a,0),M("z","y","x",1,-1,n,e,-t,r,a,1),M("x","z","y",1,1,t,n,e,s,r,2),M("x","z","y",1,-1,t,n,-e,s,r,3),M("x","y","z",1,-1,t,e,n,s,a,4),M("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(x,2));function M(R,m,c,_,y,S,b,g,u,d,T){let E=S/u,P=b/d,U=S/2,C=b/2,I=g/2,F=u+1,B=d+1,H=0,G=0,W=new Y;for(let $=0;$<B;$++){let rt=$*P-C;for(let mt=0;mt<F;mt++){let It=mt*E-U;W[R]=It*_,W[m]=rt*y,W[c]=I,h.push(W.x,W.y,W.z),W[R]=0,W[m]=0,W[c]=g>0?1:-1,f.push(W.x,W.y,W.z),x.push(mt/u),x.push(1-$/d),H+=1}}for(let $=0;$<d;$++)for(let rt=0;rt<u;rt++){let mt=p+rt+F*$,It=p+rt+F*($+1),K=p+(rt+1)+F*($+1),gt=p+(rt+1)+F*$;l.push(mt,It,gt),l.push(It,K,gt),G+=6}o.addGroup(v,G,T),v+=G,p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var mr=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let a=[],r=[],o=[],l=[],h=new Y,f=new Wt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let x=0,p=3;x<=e;x++,p+=3){let v=n+x/e*s;h.x=t*Math.cos(v),h.y=t*Math.sin(v),r.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(r[p]/t+1)/2,f.y=(r[p+1]/t+1)/2,l.push(f.x,f.y)}for(let x=1;x<=e;x++)a.push(x,x+1,0);this.setIndex(a),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ki=class i extends Ce{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),a=Math.floor(a);let f=[],x=[],p=[],v=[],M=0,R=[],m=n/2,c=0;_(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new pe(x,3)),this.setAttribute("normal",new pe(p,3)),this.setAttribute("uv",new pe(v,2));function _(){let S=new Y,b=new Y,g=0,u=(e-t)/n;for(let d=0;d<=a;d++){let T=[],E=d/a,P=E*(e-t)+t;for(let U=0;U<=s;U++){let C=U/s,I=C*l+o,F=Math.sin(I),B=Math.cos(I);b.x=P*F,b.y=-E*n+m,b.z=P*B,x.push(b.x,b.y,b.z),S.set(F,u,B).normalize(),p.push(S.x,S.y,S.z),v.push(C,1-E),T.push(M++)}R.push(T)}for(let d=0;d<s;d++)for(let T=0;T<a;T++){let E=R[T][d],P=R[T+1][d],U=R[T+1][d+1],C=R[T][d+1];(t>0||T!==0)&&(f.push(E,P,C),g+=3),(e>0||T!==a-1)&&(f.push(P,U,C),g+=3)}h.addGroup(c,g,0),c+=g}function y(S){let b=M,g=new Wt,u=new Y,d=0,T=S===!0?t:e,E=S===!0?1:-1;for(let U=1;U<=s;U++)x.push(0,m*E,0),p.push(0,E,0),v.push(.5,.5),M++;let P=M;for(let U=0;U<=s;U++){let I=U/s*l+o,F=Math.cos(I),B=Math.sin(I);u.x=T*B,u.y=m*E,u.z=T*F,x.push(u.x,u.y,u.z),p.push(0,E,0),g.x=F*.5+.5,g.y=B*.5*E+.5,v.push(g.x,g.y),M++}for(let U=0;U<s;U++){let C=b+U,I=P+U;S===!0?f.push(I,I+1,C):f.push(I+1,I,C),d+=3}h.addGroup(c,d,S===!0?1:2),c+=d}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ra=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let a=[],r=[];o(s),h(n),f(),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(a.slice(),3)),this.setAttribute("uv",new pe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new Y,S=new Y,b=new Y;for(let g=0;g<e.length;g+=3)v(e[g+0],y),v(e[g+1],S),v(e[g+2],b),l(y,S,b,_)}function l(_,y,S,b){let g=b+1,u=[];for(let d=0;d<=g;d++){u[d]=[];let T=_.clone().lerp(S,d/g),E=y.clone().lerp(S,d/g),P=g-d;for(let U=0;U<=P;U++)U===0&&d===g?u[d][U]=T:u[d][U]=T.clone().lerp(E,U/P)}for(let d=0;d<g;d++)for(let T=0;T<2*(g-d)-1;T++){let E=Math.floor(T/2);T%2===0?(p(u[d][E+1]),p(u[d+1][E]),p(u[d][E])):(p(u[d][E+1]),p(u[d+1][E+1]),p(u[d+1][E]))}}function h(_){let y=new Y;for(let S=0;S<a.length;S+=3)y.x=a[S+0],y.y=a[S+1],y.z=a[S+2],y.normalize().multiplyScalar(_),a[S+0]=y.x,a[S+1]=y.y,a[S+2]=y.z}function f(){let _=new Y;for(let y=0;y<a.length;y+=3){_.x=a[y+0],_.y=a[y+1],_.z=a[y+2];let S=m(_)/2/Math.PI+.5,b=c(_)/Math.PI+.5;r.push(S,1-b)}M(),x()}function x(){for(let _=0;_<r.length;_+=6){let y=r[_+0],S=r[_+2],b=r[_+4],g=Math.max(y,S,b),u=Math.min(y,S,b);g>.9&&u<.1&&(y<.2&&(r[_+0]+=1),S<.2&&(r[_+2]+=1),b<.2&&(r[_+4]+=1))}}function p(_){a.push(_.x,_.y,_.z)}function v(_,y){let S=_*3;y.x=t[S+0],y.y=t[S+1],y.z=t[S+2]}function M(){let _=new Y,y=new Y,S=new Y,b=new Y,g=new Wt,u=new Wt,d=new Wt;for(let T=0,E=0;T<a.length;T+=9,E+=6){_.set(a[T+0],a[T+1],a[T+2]),y.set(a[T+3],a[T+4],a[T+5]),S.set(a[T+6],a[T+7],a[T+8]),g.set(r[E+0],r[E+1]),u.set(r[E+2],r[E+3]),d.set(r[E+4],r[E+5]),b.copy(_).add(y).add(S).divideScalar(3);let P=m(b);R(g,E+0,_,P),R(u,E+2,y,P),R(d,E+4,S,P)}}function R(_,y,S,b){b<0&&_.x===1&&(r[y]=_.x-1),S.x===0&&S.z===0&&(r[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function c(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var gr=class i extends Ra{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var qn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,f=l+1,x=t/o,p=e/l,v=[],M=[],R=[],m=[];for(let c=0;c<f;c++){let _=c*p-r;for(let y=0;y<h;y++){let S=y*x-a;M.push(S,-_,0),R.push(0,0,1),m.push(y/o),m.push(1-c/l)}}for(let c=0;c<l;c++)for(let _=0;_<o;_++){let y=_+h*c,S=_+h*(c+1),b=_+1+h*(c+1),g=_+1+h*c;v.push(y,S,g),v.push(S,b,g)}this.setIndex(v),this.setAttribute("position",new pe(M,3)),this.setAttribute("normal",new pe(R,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ls=class i extends Ce{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),h=0,f=[],x=new Y,p=new Y,v=[],M=[],R=[],m=[];for(let c=0;c<=n;c++){let _=[],y=c/n,S=r+y*o,b=t*Math.cos(S),g=Math.sqrt(t*t-b*b),u=0;c===0&&r===0?u=.5/e:c===n&&l===Math.PI&&(u=-.5/e);for(let d=0;d<=e;d++){let T=d/e,E=s+T*a;x.x=-g*Math.cos(E),x.y=b,x.z=g*Math.sin(E),M.push(x.x,x.y,x.z),p.copy(x).normalize(),R.push(p.x,p.y,p.z),m.push(T+u,1-y),_.push(h++)}f.push(_)}for(let c=0;c<n;c++)for(let _=0;_<e;_++){let y=f[c][_+1],S=f[c][_],b=f[c+1][_],g=f[c+1][_+1];(c!==0||r>0)&&v.push(y,S,g),(c!==n-1||l<Math.PI)&&v.push(S,b,g)}this.setIndex(v),this.setAttribute("position",new pe(M,3)),this.setAttribute("normal",new pe(R,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wc(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wc(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Wc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ad(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Dh={clone:ms,merge:ln},od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ci=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ia=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],a=e[n-1];n:{t:{let r;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<a)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=e[++n],t<s)break t}r=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=e[--n-1],t>=a)break t}r=n,n=0;break e}break n}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(s=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)e[r]=n[a+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},La=class extends Hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Sl:a=t,o=2*e-n;break;case bl:a=s.length-2,o=e+s[a]-s[a+1];break;default:a=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sl:r=t,l=2*n-e;break;case bl:r=1,l=n+s[1]-s[0];break;default:r=t-1,l=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=this._offsetPrev,x=this._offsetNext,p=this._weightPrev,v=this._weightNext,M=(n-e)/(s-e),R=M*M,m=R*M,c=-p*m+2*p*R-p*M,_=(1+p)*m+(-1.5-2*p)*R+(-.5+p)*M+1,y=(-1-v)*m+(1.5+v)*R+.5*M,S=v*m-v*R;for(let b=0;b!==o;++b)a[b]=c*r[f+b]+_*r[h+b]+y*r[l+b]+S*r[x+b];return a}},Da=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=(n-e)/(s-e),x=1-f;for(let p=0;p!==o;++p)a[p]=r[h+p]*x+r[l+p]*f;return a}},Na=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ua=class extends Hi{interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=this.inTangents,x=this.outTangents;if(!f||!x){let M=(n-e)/(s-e),R=1-M;for(let m=0;m!==o;++m)a[m]=r[h+m]*R+r[l+m]*M;return a}let p=o*2,v=t-1;for(let M=0;M!==o;++M){let R=r[h+M],m=r[l+M],c=v*p+M*2,_=x[c],y=x[c+1],S=t*p+M*2,b=f[S],g=f[S+1],u=hd(n,e,_,b,s);a[M]=Nh(u,R,y,g,m)}return a}};function Nh(i,t,e,n,s){let a=1-i;return a*a*a*t+3*a*a*i*e+3*a*i*i*n+i*i*i*s}function cd(i,t,e,n,s){let a=1-i;return 3*a*a*(e-t)+6*a*i*(n-e)+3*i*i*(s-n)}function hd(i,t,e,n,s){let a=(i-t)/(s-t);for(let r=0;r<8;r++){let o=Nh(a,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cd(a,t,e,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oa(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sr:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break;case yl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oa(this.settings)&&(Xc(this.settings.inTangents,t),Xc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oa(this.settings)&&(qc(this.settings.inTangents,t),qc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<t;)++a;for(;r!==-1&&n[r]>e;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,a=n.length;a===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){kt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&Fu(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){kt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)l=!0;else{let x=o*n,p=x-n,v=x+n;for(let M=0;M!==n;++M){let R=e[x+M];if(R!==e[p+M]||R!==e[v+M]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let x=o*n,p=r*n;for(let v=0;v!==n;++v)e[p+v]=e[x+v]}++r}}if(a>0){t[r]=t[a];for(let o=a*n,l=r*n,h=0;h!==n;++h)e[l+h]=e[o+h];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ma;var Vi=class extends An{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=sr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="color";var Oa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="number";var Ba=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)xe.slerpFlat(a,0,r,h-o,r,h,l);return a}},xr=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends An{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=sr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="vector";var ka=class{constructor(t,e,n){let s=this,a=!1,r=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,x){return h.push(f,x),this},this.removeHandler=function(f){let x=h.indexOf(f);return x!==-1&&h.splice(x,2),this},this.getHandler=function(f){for(let x=0,p=h.length;x<p;x+=2){let v=h[x],M=h[x+1];if(v.global&&(v.lastIndex=0),v.test(f))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uh=new ka,Ha=class{constructor(t){this.manager=t!==void 0?t:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,a){n.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Va=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var vl=new Jt,Yc=new Y,Zc=new Y,Ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yc),Zc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(vl,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,h=s?s.y/a.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},la=new Y,ca=new xe,ni=new Y,_r=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(la,ca,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new Y,Jc=new Wt,$c=new Wt,fn=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,$c),e.subVectors($c,Jc)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/h,s*=r.width/l,n*=r.height/h}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cs=class extends _r{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},El=class extends Ga{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends Va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new El}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yr=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ps=-90,Ls=1,zs=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ps,Ls,t,e);s.layers=this.layers,this.add(s);let a=new fn(Ps,Ls,t,e);a.layers=this.layers,this.add(a);let r=new fn(Ps,Ls,t,e);r.layers=this.layers,this.add(r);let o=new fn(Ps,Ls,t,e);o.layers=this.layers,this.add(o);let l=new fn(Ps,Ls,t,e);l.layers=this.layers,this.add(l);let h=new fn(Ps,Ls,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(let h of e)this.remove(h);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,h,f]=this.children,x=t.getRenderTarget(),p=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=R,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(x,p,v),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},Wa=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tc="\\[\\]\\.:\\/",ud=new RegExp("["+tc+"]","g"),ec="[^"+tc+"]",dd="[^"+tc.replace("\\.","")+"]",fd=/((?:WC+[\/:])*)/.source.replace("WC",ec),pd=/(WCOD+)?/.source.replace("WCOD",dd),md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),xd=new RegExp("^"+fd+pd+md+gd+"$"),_d=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"],Tl=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ud,"")}static parseTrackName(t){let e=xd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);_d.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(e.objectIndex)||ha.includes(s)||ha.includes(a)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let r=t[s];if(r===void 0){let h=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(r[a]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Tl;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b0=new Float32Array(1);var wl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}};function nc(i,t,e,n){let s=vd(n);switch(e){case ql:return i*t;case Ka:return i*t/s.components*s.byteLength;case Qa:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case ja:return i*t*2/s.components*s.byteLength;case Yl:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case to:return i*t*4/s.components*s.byteLength;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(t,8)/4;case eo:case io:return Math.max(i,8)*Math.max(t,8)/2;case ro:case ao:case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case Rr:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wo:case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Co:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cr:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vd(i){switch(i){case Sn:case Vl:return{byteLength:1,components:1};case Vs:case Gl:case In:return{byteLength:2,components:1};case Ja:case $a:return{byteLength:2,components:4};case Rn:case Za:case Cn:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function iu(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Md(i){let t=new WeakMap;function e(l,h){let f=l.array,x=l.usage,p=f.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,f,x),l.onUploadCallback();let M;if(f instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)M=i.HALF_FLOAT;else if(f instanceof Uint16Array)M=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)M=i.SHORT;else if(f instanceof Uint32Array)M=i.UNSIGNED_INT;else if(f instanceof Int32Array)M=i.INT;else if(f instanceof Int8Array)M=i.BYTE;else if(f instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:M,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,f){let x=h.array,p=h.updateRanges;if(i.bindBuffer(f,l),p.length===0)i.bufferSubData(f,0,x);else{p.sort(s);let v=0;for(let M=1;M<p.length;M++){let R=p[v],m=p[M];m.start<=R.start+R.count+1?R.count=Math.max(R.count,m.start+m.count-R.start):(++v,p[v]=m)}p.length=v+1;for(let M=0,R=p.length;M<R;M++){let m=p[M];i.bufferSubData(f,m.start*x.BYTES_PER_ELEMENT,x,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let x=t.get(l);(!x||x.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,h),f.version=l.version}}return{get:a,remove:r,update:o}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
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
#endif`,Cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ud=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,qd=`vec3 transformedNormal = objectNormal;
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
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jd=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cf=`#ifdef USE_GRADIENTMAP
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
}`,hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ff=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pf=`#ifdef USE_ANISOTROPY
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
#endif`,mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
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
#endif`,yf=`uniform sampler2D dfgLUT;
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
}`,Mf=`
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
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lf=`#if defined( USE_POINTS_UV )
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
#endif`,Df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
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
#endif`,Of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,op=`float getShadowMask() {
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
}`,lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform float backgroundBlurriness;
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`#include <common>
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
}`,Cp=`#if DEPTH_PACKING == 3200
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
}`,Ip=`#define DISTANCE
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
}`,Pp=`#define DISTANCE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#define LAMBERT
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
}`,zp=`#define LAMBERT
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
}`,kp=`#define MATCAP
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
}`,Hp=`#define MATCAP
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
}`,Vp=`#define NORMAL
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
}`,Gp=`#define NORMAL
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
}`,Wp=`#define PHONG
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
}`,Xp=`#define PHONG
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
}`,qp=`#define STANDARD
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
}`,Yp=`#define STANDARD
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
}`,Zp=`#define TOON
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
}`,Jp=`#define TOON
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
}`,$p=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,jp=`uniform vec3 color;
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
}`,tm=`uniform float rotation;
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
}`,em=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Sd,alphahash_pars_fragment:bd,alphamap_fragment:Ed,alphamap_pars_fragment:Td,alphatest_fragment:wd,alphatest_pars_fragment:Ad,aomap_fragment:Rd,aomap_pars_fragment:Cd,batching_pars_vertex:Id,batching_vertex:Pd,begin_vertex:Ld,beginnormal_vertex:Dd,bsdfs:Nd,iridescence_fragment:Ud,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Od,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:kd,color_fragment:Hd,color_pars_fragment:Vd,color_pars_vertex:Gd,color_vertex:Wd,common:Xd,defaultnormal_vertex:qd,displacementmap_pars_vertex:Yd,displacementmap_vertex:Zd,emissivemap_fragment:Jd,emissivemap_pars_fragment:$d,colorspace_fragment:Kd,colorspace_pars_fragment:Qd,envmap_fragment:jd,envmap_common_pars_fragment:tf,envmap_pars_fragment:ef,envmap_pars_vertex:nf,envmap_physical_pars_fragment:pf,envmap_vertex:sf,fog_vertex:rf,fog_pars_vertex:af,fog_fragment:of,fog_pars_fragment:lf,gradientmap_pars_fragment:cf,lightmap_pars_fragment:hf,lights_lambert_fragment:uf,lights_lambert_pars_fragment:df,lights_pars_begin:ff,lights_toon_fragment:mf,lights_toon_pars_fragment:gf,lights_phong_fragment:xf,lights_phong_pars_fragment:_f,lights_physical_fragment:vf,lights_physical_pars_fragment:yf,lights_fragment_begin:Mf,lights_fragment_maps:Sf,lights_fragment_end:bf,lightprobes_pars_fragment:Ef,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:Rf,map_fragment:Cf,map_pars_fragment:If,map_particle_fragment:Pf,map_particle_pars_fragment:Lf,metalnessmap_fragment:Df,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Uf,morphcolor_vertex:Ff,morphnormal_vertex:Of,morphtarget_pars_vertex:Bf,morphtarget_vertex:zf,normal_fragment_begin:kf,normal_fragment_maps:Hf,normal_pars_fragment:Vf,normal_pars_vertex:Gf,normal_vertex:Wf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:Yf,clearcoat_pars_fragment:Zf,iridescence_pars_fragment:Jf,opaque_fragment:$f,packing:Kf,premultiplied_alpha_fragment:Qf,project_vertex:jf,dithering_fragment:tp,dithering_pars_fragment:ep,roughnessmap_fragment:np,roughnessmap_pars_fragment:ip,shadowmap_pars_fragment:sp,shadowmap_pars_vertex:rp,shadowmap_vertex:ap,shadowmask_pars_fragment:op,skinbase_vertex:lp,skinning_pars_vertex:cp,skinning_vertex:hp,skinnormal_vertex:up,specularmap_fragment:dp,specularmap_pars_fragment:fp,tonemapping_fragment:pp,tonemapping_pars_fragment:mp,transmission_fragment:gp,transmission_pars_fragment:xp,uv_pars_fragment:_p,uv_pars_vertex:vp,uv_vertex:yp,worldpos_vertex:Mp,background_vert:Sp,background_frag:bp,backgroundCube_vert:Ep,backgroundCube_frag:Tp,cube_vert:wp,cube_frag:Ap,depth_vert:Rp,depth_frag:Cp,distance_vert:Ip,distance_frag:Pp,equirect_vert:Lp,equirect_frag:Dp,linedashed_vert:Np,linedashed_frag:Up,meshbasic_vert:Fp,meshbasic_frag:Op,meshlambert_vert:Bp,meshlambert_frag:zp,meshmatcap_vert:kp,meshmatcap_frag:Hp,meshnormal_vert:Vp,meshnormal_frag:Gp,meshphong_vert:Wp,meshphong_frag:Xp,meshphysical_vert:qp,meshphysical_frag:Yp,meshtoon_vert:Zp,meshtoon_frag:Jp,points_vert:$p,points_frag:Kp,shadow_vert:Qp,shadow_frag:jp,sprite_vert:tm,sprite_frag:em},Nr=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),a=new Ke({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:hs});a.uniforms.tEquirect.value=e;let r=new me(s,a),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=Fe),new zs(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}},Fo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zs(1,10,null),this._boxMesh=new me(new zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===bi||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oo(i,t,e){return new Nr(i,{minFilter:Ei,generateMipmaps:t,type:In,colorSpace:rr,depthBuffer:e})}function Xs(i,t,e){return new Ke({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Ye,blending:hs,depthTest:!1,depthWrite:!1})}function Fh(i){return Xs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Oh(i){return Xs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nm=256,Bh=256,im=512,rc=class{constructor(t){this._cubeMapGenerator=new Fo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Do(6/a),16),nm),o=Math.min(2*r,Bh),l=2/o,h=2/r,f=Math.max(Math.sqrt(Math.max(a*a-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Oo(r,!1,!1),n.texture.minFilter=Fe);let x=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sm());let p=this._blurMaterial.uniforms;return p.envMap.value=x.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(x.width/o),p.sourceSize.value=o,p.radius.value=r>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bi||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(Do(s),Bh),im);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oo(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sm(){return Xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},fi={basic:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ln([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ln([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ln([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ln([Mt.points,Mt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ln([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ln([Mt.common,Mt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ln([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ln([Mt.sprite,Mt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:ln([Mt.common,Mt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:ln([Mt.lights,Mt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};fi.physical={uniforms:ln([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var No={r:0,b:0,g:0},rm=new Jt,su=new Gt;su.set(-1,0,0,0,1,0,0,0,1);function am(i,t,e,n,s,a){let r=new Xt(0),o=s===!0?0:1,l,h,f=null,x=0,p=null,v=new WeakMap,M=null;function R(b){let g=b.isScene===!0?b.background:null;if(g&&g.isTexture){let u=g.mapping;(u===bi||u===Wi||u===ds||u===br)&&b.backgroundBlurriness>0&&g.isPMREMTexture===!1?g=m(b):g=t.get(g)}return g}function m(b){let g=b.background,u=v.get(b);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},v.set(b,u));let d=b.backgroundBlurriness;if(u.texture!==g||u.version!==g.pmremVersion||u.blurriness!==d){let T=g.image;if(!(T&&(g.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;M===null&&(M=new rc(i)),u.renderTarget=M.fromTexture(g,d,u.renderTarget),u.texture!==g&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),g.addEventListener("dispose",u.onTextureDispose),u.texture=g),u.version=g.pmremVersion,u.blurriness=d}return u.renderTarget.texture}function c(b){let g=!1,u=R(b);u===null?y(r,o):u&&u.isColor&&(y(u,1),g=!0);let d=i.xr.getEnvironmentBlendMode();d==="additive"?e.buffers.color.setClear(0,0,0,1,a):d==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,g){let u=R(g);u&&u.isCubeTexture?(h===void 0&&(h=new me(new zi(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:ms(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(d,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=u,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(g.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(su),h.material.toneMapped=Qt.getTransfer(u.colorSpace)!==fe,(f!==u||x!==u.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=u,x=u.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new me(new qn(2,2),new Ke({name:"BackgroundMaterial",uniforms:ms(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(u.colorSpace)!==fe,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(f!==u||x!==u.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=u,x=u.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function y(b,g){b.getRGB(No,jl(i)),e.buffers.color.setClear(No.r,No.g,No.b,g,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),v=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return r},setClearColor:function(b,g=1){r.set(b),o=g,y(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,y(r,o)},render:c,addToRenderList:_,dispose:S}}function om(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),a=s,r=!1;function o(P,U,C,I,F){let B=!1,H=x(P,I,C,U);a!==H&&(a=H,h(a.object)),B=v(P,I,C,F),B&&M(P,I,C,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,S(P,U,C,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function h(P){return i.bindVertexArray(P)}function f(P){return i.deleteVertexArray(P)}function x(P,U,C,I){let F=I.wireframe===!0,B=n[U.id];B===void 0&&(B={},n[U.id]=B);let H=P.isInstancedMesh===!0?P.id:0,G=B[H];G===void 0&&(G={},B[H]=G);let W=G[C.id];W===void 0&&(W={},G[C.id]=W);let $=W[F];return $===void 0&&($=p(l()),W[F]=$),$}function p(P){let U=[],C=[],I=[];for(let F=0;F<e;F++)U[F]=0,C[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:C,attributeDivisors:I,object:P,attributes:{},index:null}}function v(P,U,C,I){let F=a.attributes,B=U.attributes,H=0,G=C.getAttributes();for(let W in G)if(G[W].location>=0){let rt=F[W],mt=B[W];if(mt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(mt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(mt=P.instanceColor)),rt===void 0||rt.attribute!==mt||mt&&rt.data!==mt.data)return!0;H++}return a.attributesNum!==H||a.index!==I}function M(P,U,C,I){let F={},B=U.attributes,H=0,G=C.getAttributes();for(let W in G)if(G[W].location>=0){let rt=B[W];rt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor));let mt={};mt.attribute=rt,rt&&rt.data&&(mt.data=rt.data),F[W]=mt,H++}a.attributes=F,a.attributesNum=H,a.index=I}function R(){let P=a.newAttributes;for(let U=0,C=P.length;U<C;U++)P[U]=0}function m(P){c(P,0)}function c(P,U){let C=a.newAttributes,I=a.enabledAttributes,F=a.attributeDivisors;C[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),F[P]!==U&&(i.vertexAttribDivisor(P,U),F[P]=U)}function _(){let P=a.newAttributes,U=a.enabledAttributes;for(let C=0,I=U.length;C<I;C++)U[C]!==P[C]&&(i.disableVertexAttribArray(C),U[C]=0)}function y(P,U,C,I,F,B,H){H===!0?i.vertexAttribIPointer(P,U,C,F,B):i.vertexAttribPointer(P,U,C,I,F,B)}function S(P,U,C,I){R();let F=I.attributes,B=C.getAttributes(),H=U.defaultAttributeValues;for(let G in B){let W=B[G];if(W.location>=0){let $=F[G];if($===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let rt=$.normalized,mt=$.itemSize,It=t.get($);if(It===void 0)continue;let K=It.buffer,gt=It.type,Tt=It.bytesPerElement,Dt=gt===i.INT||gt===i.UNSIGNED_INT||$.gpuType===Za;if($.isInterleavedBufferAttribute){let dt=$.data,bt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Ne=$.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Ft=0;Ft<W.locationSize;Ft++)c(W.location+Ft,dt.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)m(W.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ft=0;Ft<W.locationSize;Ft++)y(W.location+Ft,mt/W.locationSize,gt,rt,bt*Tt,(Ne+mt/W.locationSize*Ft)*Tt,Dt)}else{if($.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)c(W.location+dt,$.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let dt=0;dt<W.locationSize;dt++)y(W.location+dt,mt/W.locationSize,gt,rt,mt*Tt,mt/W.locationSize*dt*Tt,Dt)}}else if(H!==void 0){let rt=H[G];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(W.location,rt);break;case 3:i.vertexAttrib3fv(W.location,rt);break;case 4:i.vertexAttrib4fv(W.location,rt);break;default:i.vertexAttrib1fv(W.location,rt)}}}}_()}function b(){T();for(let P in n){let U=n[P];for(let C in U){let I=U[C];for(let F in I){let B=I[F];for(let H in B)f(B[H].object),delete B[H];delete I[F]}}delete n[P]}}function g(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let C in U){let I=U[C];for(let F in I){let B=I[F];for(let H in B)f(B[H].object),delete B[H];delete I[F]}}delete n[P.id]}function u(P){for(let U in n){let C=n[U];for(let I in C){let F=C[I];if(F[P.id]===void 0)continue;let B=F[P.id];for(let H in B)f(B[H].object),delete B[H];delete F[P.id]}}}function d(P){for(let U in n){let C=n[U],I=P.isInstancedMesh===!0?P.id:0,F=C[I];if(F!==void 0){for(let B in F){let H=F[B];for(let G in H)f(H[G].object),delete H[G];delete F[B]}delete C[I],Object.keys(C).length===0&&delete n[U]}}}function T(){E(),r=!0,a!==s&&(a=s,h(a.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:g,releaseStatesOfObject:d,releaseStatesOfProgram:u,initAttributes:R,enableAttribute:m,disableUnusedAttributes:_}}function lm(i,t,e){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v];e.update(p,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function cm(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(u){return!(u!==Pn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let d=u===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==Sn&&u!==Cn&&!d&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=l(h);f!==h&&(Vt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),g=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:v,maxVertexTextures:M,maxTextureSize:R,maxCubemapSize:m,maxAttributes:c,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:S,maxSamples:b,samples:g}}function hm(i){let t=this,e=null,n=0,s=!1,a=!1,r=new Wn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(x,p){let v=x.length!==0||p||n!==0||s;return s=p,n=x.length,v},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(x,p){e=f(x,p,0)},this.setState=function(x,p,v){let M=x.clippingPlanes,R=x.clipIntersection,m=x.clipShadows,c=i.get(x);if(!s||M===null||M.length===0||a&&!m)a?f(null):h();else{let _=a?0:n,y=_*4,S=c.clippingState||null;l.value=S,S=f(M,p,y,v);for(let b=0;b!==y;++b)S[b]=e[b];c.clippingState=S,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(x,p,v,M){let R=x!==null?x.length:0,m=null;if(R!==0){if(m=l.value,M!==!0||m===null){let c=v+R*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<c)&&(m=new Float32Array(c));for(let y=0,S=v;y!==R;++y,S+=4)r.copy(x[y]).applyMatrix4(_,o),r.normal.toArray(m,S),m[S+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,m}}var zh=256,um=3,dm=20,ru=256,au=16,fm=3,pm=new Y,mm=new Xt,Ws=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){let{size:r=256,position:o=pm}=a,l=this._renderer;this._setSize(r);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let x=l.autoClear,p=l.autoClearColor,v=l.autoClearDepth,M=l.autoClearStencil,R=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,R===null&&(t.background=l.getClearColor(mm));let m=new zs(n,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=x,l.autoClearColor=p,l.autoClearDepth=v,l.autoClearStencil=M,t.background=R,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zh,Do(t))}_fromTexture(t,e){t.mapping===bi||t.mapping===Wi?this._setSize(t.image.length===0?zh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oo(t,!1,!1),n=Math.log2(t)-um;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gm(),this._integrationMaterial=xm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/au);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-fm)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ru*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_m());let n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}};function gm(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ru}u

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
	`)}function xm(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:au}},`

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
	`)}function _m(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dm}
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
	`)}function vm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,v=!1){return p==null?null:v?r(p):a(p)}function a(p){if(p&&p.isTexture){let v=p.mapping;if(v===ds||v===br)if(t.has(p)){let M=t.get(p).texture;return o(M,p.mapping)}else{let M=p.image;if(M&&M.height>0){let R=new Nr(M.height);return R.fromEquirectangularTexture(i,p),t.set(p,R),p.addEventListener("dispose",h),o(R.texture,p.mapping)}else return null}}return p}function r(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let v=p.mapping,M=v===ds||v===br,R=v===bi||v===Wi;if(M||R){let m=e.get(p),c=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==c)return n===null&&(n=new Ws(i)),m=M?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let _=p.image;return M&&_&&_.height>0||R&&_&&l(_)?(n===null&&(n=new Ws(i)),m=M?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",f),m.texture):null}}}return p}function o(p,v){return v===ds?p.mapping=bi:v===br&&(p.mapping=Wi),p}function l(p){let v=0,M=6;for(let R=0;R<M;R++)p[R]!==void 0&&v++;return v===M}function h(p){let v=p.target;v.removeEventListener("dispose",h);let M=t.get(v);M!==void 0&&(t.delete(v),M.dispose())}function f(p){let v=p.target;v.removeEventListener("dispose",f);let M=e.get(v);M!==void 0&&(e.delete(v),M.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function ym(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,t,e,n){let s={},a=new WeakMap,r=new FinalizationRegistry(M=>delete s[M]);function o(M){l(M.target)}function l(M){M.index!==null&&t.remove(M.index);for(let m in M.attributes)t.remove(M.attributes[m]);M.removeEventListener("dispose",o),delete s[M.id],r.unregister(M);let R=a.get(M);R&&(t.remove(R),a.delete(M)),n.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function h(M,R){return s[R.id]!==void 0||(R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),r.register(R,R.id,R),e.memory.geometries++),R}function f(M){let R=M.attributes;for(let m in R)t.update(R[m],i.ARRAY_BUFFER)}function x(M){let R=M.index,m=M.attributes.position,c=0;if(m===void 0)return;let _=R!==null?R.count:m.count-1,y=m.count>=65535?ur:hr,S=new y(Math.ceil(_/3)*6,1),b=S.array;if(R!==null){let u=R.array;c=R.version;for(let d=0,T=0;d<_;d+=3){let E=u[d+0],P=u[d+1],U=u[d+2];b[T++]=E,b[T++]=P,b[T++]=P,b[T++]=U,b[T++]=U,b[T++]=E}}else{c=m.version;for(let u=0,d=0;u<_;u+=3){let T=u+0,E=u+1,P=u+2;b[d++]=T,b[d++]=E,b[d++]=E,b[d++]=P,b[d++]=P,b[d++]=T}}S.version=c;let g=a.get(M);g&&t.remove(g),a.set(M,S)}function p(M){let R=a.get(M);if(R){let m=M.index;m!==null&&R.version<m.version&&x(M)}else x(M);return a.get(M)}function v(){for(let M in s){let R=s[M].deref();R!==void 0&&l(R)}}return{get:h,update:f,getWireframeAttribute:p,dispose:v}}function Sm(i,t,e){let n;function s(x){n=x}let a,r;function o(x){a=x.type,r=x.bytesPerElement}function l(x,p){i.drawElements(n,p,a,x*r),e.update(p,n,1)}function h(x,p,v){v!==0&&(i.drawElementsInstanced(n,p,a,x*r,v),e.update(p,n,v))}function f(x,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,x,0,v);let R=0;for(let m=0;m<v;m++)R+=p[m];e.update(R,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function bm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:kt("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Em(i,t,e){let n=new WeakMap,s=new be;function a(r,o,l){let h=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,x=f!==void 0?f.length:0,p=n.get(o);if(p===void 0||p.count!==x){let T=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let v=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;v===!0&&(y=1),M===!0&&(y=2),R===!0&&(y=3);let S=o.attributes.position.count*y,b=1;S>t.maxTextureSize&&(b=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let g=new Float32Array(S*b*4*x),u=new is(g,S,b,x);u.type=Cn,u.needsUpdate=!0;let d=y*4;for(let E=0;E<x;E++){let P=m[E],U=c[E],C=_[E],I=S*b*4*E;for(let F=0;F<P.count;F++){let B=F*d;v===!0&&(s.fromBufferAttribute(P,F),g[I+B+0]=s.x,g[I+B+1]=s.y,g[I+B+2]=s.z,g[I+B+3]=0),M===!0&&(s.fromBufferAttribute(U,F),g[I+B+4]=s.x,g[I+B+5]=s.y,g[I+B+6]=s.z,g[I+B+7]=0),R===!0&&(s.fromBufferAttribute(C,F),g[I+B+8]=s.x,g[I+B+9]=s.y,g[I+B+10]=s.z,g[I+B+11]=C.itemSize===4?s.w:1)}}p={count:x,texture:u,size:new Wt(S,b)},n.set(o,p),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let v=0;for(let R=0;R<h.length;R++)v+=h[R];let M=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:a}}function Tm(i,t,e,n,s){let a=new WeakMap;function r(h){let f=s.render.frame,x=h.geometry,p=t.get(h,x);if(a.get(p)!==f&&(t.update(p),a.set(p,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==f&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),a.set(h,f))),h.isSkinnedMesh){let v=h.skeleton;a.get(v)!==f&&(v.update(),a.set(v,f))}return p}function o(){a=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:o}}var wm={[Dl]:"LINEAR_TONE_MAPPING",[Nl]:"REINHARD_TONE_MAPPING",[Ul]:"CINEON_TONE_MAPPING",[Fl]:"ACES_FILMIC_TONE_MAPPING",[Bl]:"AGX_TONE_MAPPING",[zl]:"NEUTRAL_TONE_MAPPING",[Ol]:"CUSTOM_TONE_MAPPING"};function Am(i,t,e,n,s,a){let r=new mn(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,f=new Ce;f.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new pe([0,2,0,0,2,0],2));let x=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new me(f,x),v=new cs(-1,1,1,-1,0,1),M=null,R=null,m=!1,c,_=null,y=[],S=!1,b=performance.now();this.setSize=function(g,u){r.setSize(g,u),o!==null&&o.setSize(g,u),l!==null&&l.setSize(g,u);for(let d=0;d<y.length;d++){let T=y[d];T.setSize&&T.setSize(g,u)}},this.setEffects=function(g){y=g,S=y.length>0&&y[0].isRenderPass===!0;let u=r.width,d=r.height;y.length>0&&o===null&&(o=new mn(u,d,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new mn(u,d,{type:In,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&y.some(E=>E.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&h===null&&(h=new Xn(u,d),a===!0&&(h.format=ui,h.type=fs)),r.dispose(),r.depthTexture=T?h:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let E=0;E<y.length;E++){let P=y[E];P.setSize&&P.setSize(u,d),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(h)}},this.begin=function(g,u){if(m||g.toneMapping===On&&y.length===0)return!1;if(_=u,u!==null){let d=u.width,T=u.height;(r.width!==d||r.height!==T)&&this.setSize(d,T)}return S===!1&&g.setRenderTarget(r),c=g.toneMapping,g.toneMapping=On,!0},this.hasRenderPass=function(){return S},this.end=function(g){g.toneMapping=c,m=!0;let u=performance.now(),d=(u-b)/1e3;b=u;let T=r,E=o;for(let P=0;P<y.length;P++){let U=y[P];U.enabled!==!1&&(U.render(g,E,T,d),U.needsSwap!==!1&&(T=E,E=E===o?l:o))}if(M!==g.outputColorSpace||R!==g.toneMapping){M=g.outputColorSpace,R=g.toneMapping,x.defines={},Qt.getTransfer(M)===fe&&(x.defines.SRGB_TRANSFER="");let P=wm[R];P&&(x.defines[P]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=T.texture,g.setRenderTarget(_),g.render(p,v),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),x.dispose()}}var ou=new je,lu=new Xn(1,1),cu=new fr(1),hu=new is,uu=new Ta,du=new dr,kh=[],Hh=[],Vh=new Float32Array(16),Gh=new Float32Array(9),Wh=new Float32Array(4);function qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,a=kh[s];if(a===void 0&&(a=new Float32Array(s),kh[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=Hh[t];e===void 0&&(e=new Int32Array(t),Hh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),Je(e,n)}}function Dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Gh.set(n),i.uniformMatrix3fv(this.addr,!1,Gh),Je(e,n)}}function Nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Vh.set(n),i.uniformMatrix4fv(this.addr,!1,Vh),Je(e,n)}}function Um(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function ko(i){return i.version===0&&(i.compareFunction=Jl,i.needsUpdate=!0),i}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(lu):a=ou,e.setTexture2D(t||a,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uu,s)}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(cu):a=du,e.setTextureCube(t||a,s)}function qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Im;case 35666:return Pm;case 35674:return Lm;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return km;case 36295:return Hm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function Zm(i,t){i.uniform1fv(this.addr,t)}function Jm(i,t){let e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function $m(i,t){let e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function Km(i,t){let e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function Qm(i,t){let e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jm(i,t){let e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tg(i,t){let e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function eg(i,t){i.uniform1iv(this.addr,t)}function ng(i,t){i.uniform2iv(this.addr,t)}function ig(i,t){i.uniform3iv(this.addr,t)}function sg(i,t){i.uniform4iv(this.addr,t)}function rg(i,t){i.uniform1uiv(this.addr,t)}function ag(i,t){i.uniform2uiv(this.addr,t)}function og(i,t){i.uniform3uiv(this.addr,t)}function lg(i,t){i.uniform4uiv(this.addr,t)}function cg(i,t,e){let n=this.cache,s=t.length,a=zo(e,s);Ze(n,a)||(i.uniform1iv(this.addr,a),Je(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(lu):r=ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function hg(i,t,e){let n=this.cache,s=t.length,a=zo(e,s);Ze(n,a)||(i.uniform1iv(this.addr,a),Je(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||uu,a[r])}function ug(i,t,e){let n=this.cache,s=t.length,a=zo(e,s);Ze(n,a)||(i.uniform1iv(this.addr,a),Je(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(cu):r=du;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function dg(i,t,e){let n=this.cache,s=t.length,a=zo(e,s);Ze(n,a)||(i.uniform1iv(this.addr,a),Je(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||hu,a[r])}function fg(i){switch(i){case 5126:return Zm;case 35664:return Jm;case 35665:return $m;case 35666:return Km;case 35674:return Qm;case 35675:return jm;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}var ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ym(e.type)}},oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fg(e.type)}},lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,e[o.id],n)}}},ic=/(\w+)(\])?(\[|\.)?/g;function Xh(i,t){i.seq.push(t),i.map[t.id]=t}function pg(i,t,e){let n=i.name,s=n.length;for(ic.lastIndex=0;;){let a=ic.exec(n),r=ic.lastIndex,o=a[1],l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===s){Xh(e,h===void 0?new ac(o,i,t):new oc(o,i,t));break}else{let x=e.map[o];x===void 0&&(x=new lc(o),Xh(e,x)),e=x}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);pg(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){let a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){let o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in e&&n.push(r)}return n}};function qh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mg=37297,gg=0;function xg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}var Yh=new Gt;function _g(i){Qt._getMatrix(Yh,Qt.workingColorSpace,i);let t=`mat3( ${Yh.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case ar:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+xg(i.getShaderSource(t),o)}else return a}function vg(i,t){let e=_g(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yg={[Dl]:"Linear",[Nl]:"Reinhard",[Ul]:"Cineon",[Fl]:"ACESFilmic",[Bl]:"AgX",[zl]:"Neutral",[Ol]:"Custom"};function Mg(i,t){let e=yg[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uo=new Y;function Sg(){Qt.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function Eg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(t,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Dr(i){return i!==""}function Jh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $h(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(i){return i.replace(wg,Ag)}function Ag(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cc(e)}var Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(Rg,Cg)}function Cg(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Qh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ig={[Mr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Pg(i){return Ig[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lg={[Wi]:"ENVMAP_MODE_REFRACTION"};function Dg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ng={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[gh]:"ENVMAP_BLENDING_MIX",[xh]:"ENVMAP_BLENDING_ADD"};function Ug(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ng[i.combine]||"ENVMAP_BLENDING_NONE"}function Fg(i,t,e,n){let s=i.getContext(),a=e.defines,r=e.vertexShader,o=e.fragmentShader,l=Pg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Dg(e),x=Ug(e),p=bg(e),v=Eg(a),M=s.createProgram(),R,m,c=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(R=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Dr).join(`
`),R.length>0&&(R+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Dr).join(`
`),m.length>0&&(m+=`
`)):(R=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),m=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?qt.tonemapping_pars_fragment:"",e.toneMapping!==On?Mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,vg("linearToOutputTexel",e.outputColorSpace),Sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),r=cc(r),r=Jh(r,e),r=$h(r,e),o=cc(o),o=Jh(o,e),o=$h(o,e),r=Kh(r),o=Kh(o),e.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,R=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,m=["#define varying in",e.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=c+R+r,y=c+m+o,S=qh(s,s.VERTEX_SHADER,_),b=qh(s,s.FRAGMENT_SHADER,y);s.attachShader(M,S),s.attachShader(M,b),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function g(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(M)||"",U=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(b)||"",I=P.trim(),F=U.trim(),B=C.trim(),H=!0,G=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,S,b);else{let W=Zh(s,S,"vertex"),$=Zh(s,b,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+W+`
`+$)}else I!==""?Vt("WebGLProgram: Program Info Log:",I):(F===""||B==="")&&(G=!1);G&&(E.diagnostics={runnable:H,programLog:I,vertexShader:{log:F,prefix:R},fragmentShader:{log:B,prefix:m}})}s.deleteShader(S),s.deleteShader(b),u=new Gs(s,M),d=Tg(s,M)}let u;this.getUniforms=function(){return u===void 0&&g(this),u};let d;this.getAttributes=function(){return d===void 0&&g(this),d};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(M,mg)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gg++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=b,this}var Og=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uc(t),e.set(t,n)),n}},uc=class{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}};function Bg(i){return i===Xi||i===Rr||i===Cr}function zg(i,t,e,n,s,a){let r=new lr,o=new hc,l=new Set,h=[],f=new Map,x=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(u){return l.add(u),u===0?"uv":`uv${u}`}function M(u,d,T,E,P,U){let C=E.fog,I=P.geometry,F=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?E.environment:null,B=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,H=t.get(u.envMap||F,B),G=p[u.type],W=n.precision;u.precision!==null&&(W=n.getMaxPrecision(u.precision),W!==u.precision&&Vt("WebGLProgram.getParameters:",u.precision,"not supported, using",W,"instead."));let $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,rt=$!==void 0?$.length:0,mt=0;I.morphAttributes.position!==void 0&&(mt=1),I.morphAttributes.normal!==void 0&&(mt=2),I.morphAttributes.color!==void 0&&(mt=3);let It,K,gt,Tt;if(G){let lt=fi[G];It=lt.vertexShader,K=lt.fragmentShader}else{It=u.vertexShader,K=u.fragmentShader;let lt=o.getVertexShaderStage(u),zt=o.getFragmentShaderStage(u);o.update(u,lt,zt),gt=lt.id,Tt=zt.id}let Dt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),bt=P.isInstancedMesh===!0,Ne=P.isBatchedMesh===!0,Ft=!!u.map,se=!!u.matcap,ge=!!H,Zt=ge&&H.isPMREMTexture===!0,He=!!u.aoMap,ee=!!u.lightMap,vn=!!u.bumpMap&&u.wireframe===!1,Nt=!!u.normalMap,hn=!!u.displacementMap,Te=!!u.emissiveMap,nn=!!u.metalnessMap,Pe=!!u.roughnessMap,un=u.anisotropy>0,k=u.clearcoat>0,Qe=u.diffuseRoughness>0,oe=u.dispersion>0,re=u.retroreflectivity>0,ut=u.iridescence>0,ye=u.sheen>0,Ot=u.transmission>0,Bt=un&&!!u.anisotropyMap,N=k&&!!u.clearcoatMap,w=k&&!!u.clearcoatNormalMap,X=k&&!!u.clearcoatRoughnessMap,ot=Qe&&!!u.diffuseRoughnessMap,it=ut&&!!u.iridescenceMap,ft=ut&&!!u.iridescenceThicknessMap,ct=ye&&!!u.sheenColorMap,j=ye&&!!u.sheenRoughnessMap,nt=!!u.specularMap,pt=!!u.specularColorMap,Et=!!u.specularIntensityMap,O=Ot&&!!u.transmissionMap,et=Ot&&!!u.thicknessMap,at=!!u.gradientMap,ht=!!u.alphaMap,xt=u.alphaTest>0,yt=!!u.alphaHash,L=!!u.extensions,D=On;u.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(D=i.toneMapping);let tt=Zt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,st={shaderID:G,shaderType:u.type,shaderName:u.name,vertexShader:It,fragmentShader:K,defines:u.defines,customVertexShaderID:gt,customFragmentShaderID:Tt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:W,batching:Ne,batchingColor:Ne&&P._colorsTexture!==null,instancing:bt,instancingColor:bt&&P.instanceColor!==null,instancingMorph:bt&&P.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Ft,matcap:se,envMap:ge,envMapMode:ge&&H.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?tt.length-1:null,envMapSize:Zt?tt[0].width:null,aoMap:He,lightMap:ee,bumpMap:vn,normalMap:Nt,displacementMap:hn,emissiveMap:Te,normalMapObjectSpace:Nt&&u.normalMapType===yh,normalMapTangentSpace:Nt&&u.normalMapType===Lo,packedNormalMap:Nt&&u.normalMapType===Lo&&Bg(u.normalMap.format),metalnessMap:nn,roughnessMap:Pe,anisotropy:un,anisotropyMap:Bt,clearcoat:k,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Qe,diffuseRoughnessMap:ot,dispersion:oe,retroreflection:re,iridescence:ut,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:ye,sheenColorMap:ct,sheenRoughnessMap:j,specularMap:nt,specularColorMap:pt,specularIntensityMap:Et,transmission:Ot,transmissionMap:O,thicknessMap:et,gradientMap:at,opaque:u.transparent===!1&&u.blending===Hs&&u.alphaToCoverage===!1,alphaMap:ht,alphaTest:xt,alphaHash:yt,combine:u.combine,mapUv:Ft&&v(u.map.channel),aoMapUv:He&&v(u.aoMap.channel),lightMapUv:ee&&v(u.lightMap.channel),bumpMapUv:vn&&v(u.bumpMap.channel),normalMapUv:Nt&&v(u.normalMap.channel),displacementMapUv:hn&&v(u.displacementMap.channel),emissiveMapUv:Te&&v(u.emissiveMap.channel),metalnessMapUv:nn&&v(u.metalnessMap.channel),roughnessMapUv:Pe&&v(u.roughnessMap.channel),anisotropyMapUv:Bt&&v(u.anisotropyMap.channel),clearcoatMapUv:N&&v(u.clearcoatMap.channel),clearcoatNormalMapUv:w&&v(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&v(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&v(u.diffuseRoughnessMap.channel),iridescenceMapUv:it&&v(u.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&v(u.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&v(u.sheenColorMap.channel),sheenRoughnessMapUv:j&&v(u.sheenRoughnessMap.channel),specularMapUv:nt&&v(u.specularMap.channel),specularColorMapUv:pt&&v(u.specularColorMap.channel),specularIntensityMapUv:Et&&v(u.specularIntensityMap.channel),transmissionMapUv:O&&v(u.transmissionMap.channel),thicknessMapUv:et&&v(u.thicknessMap.channel),alphaMapUv:ht&&v(u.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Nt||un),vertexNormals:!!I.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Ft||ht),fog:!!C,useFog:u.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||I.attributes.normal===void 0&&Nt===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:dt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:mt,numSunLights:d.sun.length,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numSunLightShadows:d.sunShadowMap.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(lt=>lt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:D,decodeVideoTexture:Ft&&u.map.isVideoTexture===!0&&Qt.getTransfer(u.map.colorSpace)===fe,decodeVideoTextureEmissive:Te&&u.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(u.emissiveMap.colorSpace)===fe,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Le,flipSided:u.side===Ye,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:L&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(L&&u.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function R(u){let d=[];if(u.shaderID?d.push(u.shaderID):(d.push(u.customVertexShaderID),d.push(u.customFragmentShaderID)),u.defines!==void 0)for(let T in u.defines)d.push(T),d.push(u.defines[T]);return u.isRawShaderMaterial===!1&&(m(d,u),c(d,u)),d.push(u.customProgramCacheKey),d.join()}function m(u,d){u.push(d.precision),u.push(d.outputColorSpace),u.push(d.envMapMode),u.push(d.envMapPMREM),u.push(d.envMapMaxLod),u.push(d.envMapSize),u.push(d.mapUv),u.push(d.alphaMapUv),u.push(d.lightMapUv),u.push(d.aoMapUv),u.push(d.bumpMapUv),u.push(d.normalMapUv),u.push(d.displacementMapUv),u.push(d.emissiveMapUv),u.push(d.metalnessMapUv),u.push(d.roughnessMapUv),u.push(d.anisotropyMapUv),u.push(d.clearcoatMapUv),u.push(d.clearcoatNormalMapUv),u.push(d.clearcoatRoughnessMapUv),u.push(d.diffuseRoughnessMapUv),u.push(d.iridescenceMapUv),u.push(d.iridescenceThicknessMapUv),u.push(d.sheenColorMapUv),u.push(d.sheenRoughnessMapUv),u.push(d.specularMapUv),u.push(d.specularColorMapUv),u.push(d.specularIntensityMapUv),u.push(d.transmissionMapUv),u.push(d.thicknessMapUv),u.push(d.combine),u.push(d.fogExp2),u.push(d.sizeAttenuation),u.push(d.morphTargetsCount),u.push(d.numSunLights),u.push(d.numDirLights),u.push(d.numPointLights),u.push(d.numSpotLights),u.push(d.numSpotLightMaps),u.push(d.numHemiLights),u.push(d.numRectAreaLights),u.push(d.numSunLightShadows),u.push(d.numDirLightShadows),u.push(d.numPointLightShadows),u.push(d.numSpotLightShadows),u.push(d.numSpotLightShadowsWithMaps),u.push(d.numLightProbeGrids),u.push(d.shadowMapType),u.push(d.toneMapping),u.push(d.numClippingPlanes),u.push(d.numClipIntersection),u.push(d.depthPacking)}function c(u,d){r.disableAll(),d.instancing&&r.enable(0),d.instancingColor&&r.enable(1),d.instancingMorph&&r.enable(2),d.matcap&&r.enable(3),d.envMap&&r.enable(4),d.normalMapObjectSpace&&r.enable(5),d.normalMapTangentSpace&&r.enable(6),d.clearcoat&&r.enable(7),d.iridescence&&r.enable(8),d.alphaTest&&r.enable(9),d.vertexColors&&r.enable(10),d.vertexAlphas&&r.enable(11),d.vertexUv1s&&r.enable(12),d.vertexUv2s&&r.enable(13),d.vertexUv3s&&r.enable(14),d.vertexTangents&&r.enable(15),d.anisotropy&&r.enable(16),d.alphaHash&&r.enable(17),d.batching&&r.enable(18),d.dispersion&&r.enable(19),d.retroreflection&&r.enable(24),d.diffuseRoughness&&r.enable(25),d.batchingColor&&r.enable(20),d.gradientMap&&r.enable(21),d.packedNormalMap&&r.enable(22),d.vertexNormals&&r.enable(23),u.push(r.mask),r.disableAll(),d.fog&&r.enable(0),d.useFog&&r.enable(1),d.flatShading&&r.enable(2),d.logarithmicDepthBuffer&&r.enable(3),d.reversedDepthBuffer&&r.enable(4),d.skinning&&r.enable(5),d.morphTargets&&r.enable(6),d.morphNormals&&r.enable(7),d.morphColors&&r.enable(8),d.premultipliedAlpha&&r.enable(9),d.shadowMapEnabled&&r.enable(10),d.doubleSided&&r.enable(11),d.flipSided&&r.enable(12),d.useDepthPacking&&r.enable(13),d.dithering&&r.enable(14),d.transmission&&r.enable(15),d.sheen&&r.enable(16),d.opaque&&r.enable(17),d.pointsUvs&&r.enable(18),d.decodeVideoTexture&&r.enable(19),d.decodeVideoTextureEmissive&&r.enable(20),d.alphaToCoverage&&r.enable(21),d.numLightProbeGrids>0&&r.enable(22),d.hasPositionAttribute&&r.enable(23),u.push(r.mask)}function _(u){let d=p[u.type],T;if(d){let E=fi[d];T=Dh.clone(E.uniforms)}else T=u.uniforms;return T}function y(u,d){let T=f.get(d);return T!==void 0?++T.usedTimes:(T=new Fg(i,d,u,s),h.push(T),f.set(d,T)),T}function S(u){if(--u.usedTimes===0){let d=h.indexOf(u);h[d]=h[h.length-1],h.pop(),f.delete(u.cacheKey),u.destroy()}}function b(u){o.remove(u)}function g(){o.dispose()}return{getParameters:M,getProgramCacheKey:R,getUniforms:_,acquireProgram:y,releaseProgram:S,releaseShaderCache:b,programs:h,dispose:g}}function kg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Hg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tu(){let i=[],t=0,e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(p){let v=0;return p.isInstancedMesh&&(v+=2),p.isSkinnedMesh&&(v+=1),v}function o(p,v,M,R,m,c){let _=i[t];return _===void 0?(_={id:p.id,object:p,geometry:v,material:M,materialVariant:r(p),groupOrder:R,renderOrder:p.renderOrder,z:m,group:c},i[t]=_):(_.id=p.id,_.object=p,_.geometry=v,_.material=M,_.materialVariant=r(p),_.groupOrder=R,_.renderOrder=p.renderOrder,_.z=m,_.group=c),t++,_}function l(p,v,M,R,m,c,_){_.reversedDepth===!0&&(m=-m);let y=o(p,v,M,R,m,c);M.transmission>0?n.push(y):M.transparent===!0?s.push(y):e.push(y)}function h(p,v,M,R,m,c){let _=o(p,v,M,R,m,c);M.transmission>0?n.unshift(_):M.transparent===!0?s.unshift(_):e.unshift(_)}function f(p,v){e.length>1&&e.sort(p||Hg),n.length>1&&n.sort(v||jh),s.length>1&&s.sort(v||jh)}function x(){for(let p=t,v=i.length;p<v;p++){let M=i[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:h,finish:x,sort:f}}function Vg(){let i=new WeakMap;function t(n,s){let a=i.get(n),r;return a===void 0?(r=new tu,i.set(n,[r])):s>=a.length?(r=new tu,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Xt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function Wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xg=0;function qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yg(i){let t=new Gg,e=Wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,a=new Jt,r=new Jt;function o(h){let f=0,x=0,p=0,v=0,M=0,R=0,m=0,c=0,_=0,y=0,S=0,b=0,g=0,u=0,d=0,T=0;h.sort(qg);for(let P=0,U=h.length;P<U;P++){let C=h[P],I=C.color,F=C.intensity,B=C.distance,H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Xi?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=I.r*F,x+=I.g*F,p+=I.b*F;else if(C.isSunLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,$=e.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[M]=$,n.sunShadowMap[M]=H;let rt=W.getViewportCount();for(let mt=0;mt<rt;mt++)n.sunShadowMatrix[R+mt]=W.getMatrix(mt),n.sunShadowCascade[R+mt]=W._cascadeData[mt];R+=rt,M++}n.sun[v]=G,v++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,$=e.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=G,m++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(I).multiplyScalar(F),G.distance=B,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[_]=G;let W=C.shadow;if(C.map&&(n.spotLightMap[d]=C.map,d++,W.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=W.matrix,C.castShadow){let $=e.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=H,u++}_++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(I).multiplyScalar(F),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=G,y++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let W=C.shadow,$=e.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[c]=$,n.pointShadowMap[c]=H,n.pointShadowMatrix[c]=C.shadow.matrix,g++}n.point[c]=G,c++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(F),G.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[S]=G,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=x,n.ambient[2]=p;let E=n.hash;(E.sunLength!==v||E.directionalLength!==m||E.pointLength!==c||E.spotLength!==_||E.rectAreaLength!==y||E.hemiLength!==S||E.numSunShadows!==M||E.numDirectionalShadows!==b||E.numPointShadows!==g||E.numSpotShadows!==u||E.numSpotMaps!==d)&&(n.sun.length=v,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=c,n.hemi.length=S,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=g,n.pointShadowMap.length=g,n.pointShadowMatrix.length=g,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+d-T,n.spotLightMap.length=d,n.numSpotLightShadowsWithMaps=T,E.sunLength=v,E.directionalLength=m,E.pointLength=c,E.spotLength=_,E.rectAreaLength=y,E.hemiLength=S,E.numSunShadows=M,E.numDirectionalShadows=b,E.numPointShadows=g,E.numSpotShadows=u,E.numSpotMaps=d,n.version=Xg++)}function l(h,f){let x=0,p=0,v=0,M=0,R=0,m=0,c=f.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let S=h[_];if(S.isSunLight){let b=n.sun[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(c),x++}else if(S.isDirectionalLight){let b=n.directional[p];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(c),p++}else if(S.isSpotLight){let b=n.spot[M];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(c),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(c),M++}else if(S.isRectAreaLight){let b=n.rectArea[R];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(c),r.identity(),a.copy(S.matrixWorld),a.premultiply(c),r.extractRotation(a),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),R++}else if(S.isPointLight){let b=n.point[v];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(c),v++}else if(S.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(c),m++}}}return{setup:o,setupView:l,state:n}}function eu(i){let t=new Yg(i),e=[],n=[],s=[];function a(x){f.camera=x,e.length=0,n.length=0,s.length=0}function r(x){x.isLightProbeGrid?s.push(x):e.push(x)}function o(x){n.push(x)}function l(){t.setup(e),s.sort((x,p)=>x.priority-p.priority||x.id-p.id)}function h(x){t.setupView(e,x)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:o}}function Zg(i){let t=new WeakMap;function e(s,a=0){let r=t.get(s),o;return r===void 0?(o=new eu(i),t.set(s,[o])):a>=r.length?(o=new eu(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`,Kg=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Qg=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],nu=new Jt,Lr=new Y,sc=new Y;function jg(i,t,e){let n=new Bi,s=new Wt,a=new Wt,r=new be,o=new Ia,l=new Pa,h={},f=e.maxTextureSize,x={[hi]:Ye,[Ye]:hi,[Le]:Le},p=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Jg,fragmentShader:$g}),v=p.clone();v.defines.HORIZONTAL_PASS=1;let M=new Ce;M.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new me(M,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let c=this.type;this.render=function(g,u,d){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||g.length===0)return;this.type===jc&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let T=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(hs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let C=c!==this.type;C&&u.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=g.length;I<F;I++){let B=g[I],H=B.shadow;if(H===void 0){Vt("WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let G=H.getFrameExtents();s.multiply(G),a.copy(H.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/G.x),s.x=a.x*G.x,H.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/G.y),s.y=a.y*G.y,H.mapSize.y=a.y));let W=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||C===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ks){if(B.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new mn(s.x,s.y,{format:Xi,type:In,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),H.map.texture.name=B.name+".shadowMap",H.map.depthTexture=new Xn(s.x,s.y,Cn),H.map.depthTexture.name=B.name+".shadowMapDepth",H.map.depthTexture.format=ri,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Se,H.map.depthTexture.magFilter=Se}else B.isPointLight?(H.map=new Nr(s.x),H.map.depthTexture=new fr(s.x,Rn)):(H.map=new mn(s.x,s.y),H.map.depthTexture=new Xn(s.x,s.y,Rn)),H.map.depthTexture.name=B.name+".shadowMap",H.map.depthTexture.format=ri,this.type===Mr?(H.map.depthTexture.compareFunction=W?Zl:Ir,H.map.depthTexture.minFilter=Fe,H.map.depthTexture.magFilter=Fe):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Se,H.map.depthTexture.magFilter=Se);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let $=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();B.isPointLight!==!0&&H.updateMatrices(B,d);let rt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:d.layers;for(let mt=0;mt<$;mt++){let It=H.getCamera(mt);if(B.isPointLight){let K=H.camera,gt=H.matrix,Tt=B.distance||K.far;Tt!==K.far&&(K.far=Tt,K.updateProjectionMatrix()),Lr.setFromMatrixPosition(B.matrixWorld),K.position.copy(Lr),sc.copy(K.position),sc.add(Kg[mt]),K.up.copy(Qg[mt]),K.lookAt(sc),K.updateMatrixWorld(),gt.makeTranslation(-Lr.x,-Lr.y,-Lr.z),nu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(nu,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(H.map),i.clear());let K=H.getViewport(mt);r.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),U.viewport(r)}n=H.getFrustum(mt),S(u,d,It,B,rt,this.type)}H.isPointLightShadow!==!0&&this.type===ks&&_(H,d),H.needsUpdate=!1}c=this.type,m.needsUpdate=!1,i.setRenderTarget(T,E,P)};function _(g,u){let d=t.update(R);p.defines.VSM_SAMPLES!==g.blurSamples&&(p.defines.VSM_SAMPLES=g.blurSamples,v.defines.VSM_SAMPLES=g.blurSamples,p.needsUpdate=!0,v.needsUpdate=!0),g.mapPass===null?g.mapPass=new mn(s.x,s.y,{format:Xi,type:In}):(g.mapPass.width!==g.map.width||g.mapPass.height!==g.map.height)&&g.mapPass.setSize(g.map.width,g.map.height),p.uniforms.shadow_pass.value=g.map.depthTexture,p.uniforms.resolution.value.set(g.map.width,g.map.height),p.uniforms.radius.value=g.radius,i.setRenderTarget(g.mapPass),i.clear(),i.renderBufferDirect(u,null,d,p,R,null),v.uniforms.shadow_pass.value=g.mapPass.texture,v.uniforms.resolution.value.set(g.map.width,g.map.height),v.uniforms.radius.value=g.radius,i.setRenderTarget(g.map),i.clear(),i.renderBufferDirect(u,null,d,v,R,null)}function y(g,u,d,T){let E=null,P=d.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(P!==void 0)E=P;else if(E=d.isPointLight===!0?l:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let U=E.uuid,C=u.uuid,I=h[U];I===void 0&&(I={},h[U]=I);let F=I[C];F===void 0&&(F=E.clone(),I[C]=F,u.addEventListener("dispose",b)),E=F}if(E.visible=u.visible,E.wireframe=u.wireframe,T===ks?E.side=u.shadowSide!==null?u.shadowSide:u.side:E.side=u.shadowSide!==null?u.shadowSide:x[u.side],E.alphaMap=u.alphaMap,E.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,E.map=u.map,E.clipShadows=u.clipShadows,E.clippingPlanes=u.clippingPlanes,E.clipIntersection=u.clipIntersection,E.displacementMap=u.displacementMap,E.displacementScale=u.displacementScale,E.displacementBias=u.displacementBias,E.wireframeLinewidth=u.wireframeLinewidth,E.linewidth=u.linewidth,d.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=d}return E}function S(g,u,d,T,E,P){if(g.visible===!1)return;if(g.layers.test(E)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&P===ks)&&(!g.frustumCulled||g.intersectsFrustum(n))){g.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,g.matrixWorld);let I=t.update(g),F=g.material;if(Array.isArray(F)){let B=I.groups;for(let H=0,G=B.length;H<G;H++){let W=B[H],$=F[W.materialIndex];if($&&$.visible){let rt=y(g,$,T,P);g.onBeforeShadow(i,g,u,d,I,rt,W),i.renderBufferDirect(d,null,I,rt,g,W),g.onAfterShadow(i,g,u,d,I,rt,W)}}}else if(F.visible){let B=y(g,F,T,P);g.onBeforeShadow(i,g,u,d,I,B,null),i.renderBufferDirect(d,null,I,B,g,null),g.onAfterShadow(i,g,u,d,I,B,null)}}let C=g.children;for(let I=0,F=C.length;I<F;I++)S(C[I],u,d,T,E,P)}function b(g){g.target.removeEventListener("dispose",b);for(let d in h){let T=h[d],E=g.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function t0(i,t){function e(){let O=!1,et=new be,at=null,ht=new be(0,0,0,0);return{setMask:function(xt){at!==xt&&!O&&(i.colorMask(xt,xt,xt,xt),at=xt)},setLocked:function(xt){O=xt},setClear:function(xt,yt,L,D,tt){tt===!0&&(xt*=D,yt*=D,L*=D),et.set(xt,yt,L,D),ht.equals(et)===!1&&(i.clearColor(xt,yt,L,D),ht.copy(et))},reset:function(){O=!1,at=null,ht.set(-1,0,0,0)}}}function n(){let O=!1,et=!1,at=null,ht=null,xt=null;return{setReversed:function(yt){if(et!==yt){let L=t.get("EXT_clip_control");yt?L.clipControlEXT(L.LOWER_LEFT_EXT,L.ZERO_TO_ONE_EXT):L.clipControlEXT(L.LOWER_LEFT_EXT,L.NEGATIVE_ONE_TO_ONE_EXT),et=yt;let D=xt;xt=null,this.setClear(D)}},getReversed:function(){return et},setTest:function(yt){yt?dt(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(yt){at!==yt&&!O&&(i.depthMask(yt),at=yt)},setFunc:function(yt){if(et&&(yt=Ph[yt]),ht!==yt){switch(yt){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=yt}},setLocked:function(yt){O=yt},setClear:function(yt){xt!==yt&&(xt=yt,et&&(yt=1-yt),i.clearDepth(yt))},reset:function(){O=!1,at=null,ht=null,xt=null,et=!1}}}function s(){let O=!1,et=null,at=null,ht=null,xt=null,yt=null,L=null,D=null,tt=null;return{setTest:function(st){O||(st?dt(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(st){et!==st&&!O&&(i.stencilMask(st),et=st)},setFunc:function(st,lt,zt){(at!==st||ht!==lt||xt!==zt)&&(i.stencilFunc(st,lt,zt),at=st,ht=lt,xt=zt)},setOp:function(st,lt,zt){(yt!==st||L!==lt||D!==zt)&&(i.stencilOp(st,lt,zt),yt=st,L=lt,D=zt)},setLocked:function(st){O=st},setClear:function(st){tt!==st&&(i.clearStencil(st),tt=st)},reset:function(){O=!1,et=null,at=null,ht=null,xt=null,yt=null,L=null,D=null,tt=null}}}let a=new e,r=new n,o=new s,l={},h=new WeakMap,f={},x={},p={},v=new WeakMap,M=[],R=null,m=!1,c=null,_=null,y=null,S=null,b=null,g=null,u=null,d=new Xt(0,0,0),T=0,E=!1,P=null,U=null,C=null,I=null,F=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,G=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=G>=1):W.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=G>=2);let $=null,rt={},mt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),K=new be().fromArray(mt),gt=new be().fromArray(It);function Tt(O,et,at,ht){let xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(O,yt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let L=0;L<at;L++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(et+L,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}let Dt={};Dt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),r.setFunc(Ns),Nt(!1),hn(Al),dt(i.CULL_FACE),ee(hs);function dt(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function bt(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function Ne(O,et){return O===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===et&&p[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),p[i.DRAW_FRAMEBUFFER]=et,p[i.READ_FRAMEBUFFER]=et,!0):p[O]===et?!1:(i.bindFramebuffer(O,et),p[O]=et,!0)}function Ft(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),p[O]||null}function se(O,et){let at=M,ht=!1;if(O){at=v.get(et),at===void 0&&(at=[],v.set(et,at));let xt=O.textures;if(at.length!==xt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,L=xt.length;yt<L;yt++)at[yt]=i.COLOR_ATTACHMENT0+yt;at.length=xt.length,ht=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ht=!0);ht&&i.drawBuffers(at)}function ge(O){return R!==O?(i.useProgram(O),R=O,!0):!1}let Zt={[us]:i.FUNC_ADD,[th]:i.FUNC_SUBTRACT,[eh]:i.FUNC_REVERSE_SUBTRACT};Zt[nh]=i.MIN,Zt[ih]=i.MAX;let He={[sh]:i.ZERO,[qa]:i.ONE,[rh]:i.SRC_COLOR,[Pl]:i.SRC_ALPHA,[uh]:i.SRC_ALPHA_SATURATE,[ch]:i.DST_COLOR,[oh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[Sr]:i.ONE_MINUS_SRC_ALPHA,[hh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[fh]:i.ONE_MINUS_CONSTANT_COLOR,[ph]:i.CONSTANT_ALPHA,[mh]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(O,et,at,ht,xt,yt,L,D,tt,st){if(O===hs){m===!0&&(bt(i.BLEND),m=!1);return}if(m===!1&&(dt(i.BLEND),m=!0),O!==Xa){if(O!==c||st!==E){if((_!==us||b!==us)&&(i.blendEquation(i.FUNC_ADD),_=us,b=us),st)switch(O){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rl:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",O);break}else switch(O){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cl:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",O);break}y=null,S=null,g=null,u=null,d.set(0,0,0),T=0,c=O,E=st}return}xt=xt||et,yt=yt||at,L=L||ht,(et!==_||xt!==b)&&(i.blendEquationSeparate(Zt[et],Zt[xt]),_=et,b=xt),(at!==y||ht!==S||yt!==g||L!==u)&&(i.blendFuncSeparate(He[at],He[ht],He[yt],He[L]),y=at,S=ht,g=yt,u=L),(D.equals(d)===!1||tt!==T)&&(i.blendColor(D.r,D.g,D.b,tt),d.copy(D),T=tt),c=O,E=!1}function vn(O,et){O.side===Le?bt(i.CULL_FACE):dt(i.CULL_FACE);let at=O.side===Ye;et&&(at=!at),Nt(at),O.blending===Hs&&O.transparent===!1?ee(hs):ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);let ht=O.stencilWrite;o.setTest(ht),ht&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),nn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(O){P!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),P=O)}function hn(O){O!==Kc?(dt(i.CULL_FACE),O!==U&&(O===Al?i.cullFace(i.BACK):O===Qc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),U=O}function Te(O){O!==C&&(H&&i.lineWidth(O),C=O)}function nn(O,et,at){O?(dt(i.POLYGON_OFFSET_FILL),(I!==et||F!==at)&&(I=et,F=at,r.getReversed()&&(et=-et,at=-at),i.polygonOffset(et,at))):bt(i.POLYGON_OFFSET_FILL)}function Pe(O){O?dt(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function un(O){O===void 0&&(O=i.TEXTURE0+B-1),$!==O&&(i.activeTexture(O),$=O)}function k(O,et,at){at===void 0&&($===null?at=i.TEXTURE0+B-1:at=$);let ht=rt[at];ht===void 0&&(ht={type:void 0,texture:void 0},rt[at]=ht),(ht.type!==O||ht.texture!==et)&&($!==at&&(i.activeTexture(at),$=at),i.bindTexture(O,et||Dt[O]),ht.type=O,ht.texture=et)}function Qe(){let O=rt[$];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(O){kt("WebGLState:",O)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(O){kt("WebGLState:",O)}}function ut(){try{i.texSubImage2D(...arguments)}catch(O){kt("WebGLState:",O)}}function ye(){try{i.texSubImage3D(...arguments)}catch(O){kt("WebGLState:",O)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(O){kt("WebGLState:",O)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){kt("WebGLState:",O)}}function N(){try{i.texStorage2D(...arguments)}catch(O){kt("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){kt("WebGLState:",O)}}function X(){try{i.texImage2D(...arguments)}catch(O){kt("WebGLState:",O)}}function ot(){try{i.texImage3D(...arguments)}catch(O){kt("WebGLState:",O)}}function it(O){return x[O]!==void 0?x[O]:i.getParameter(O)}function ft(O,et){x[O]!==et&&(i.pixelStorei(O,et),x[O]=et)}function ct(O){K.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function j(O){gt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),gt.copy(O))}function nt(O,et){let at=h.get(et);at===void 0&&(at=new WeakMap,h.set(et,at));let ht=at.get(O);ht===void 0&&(ht=i.getUniformBlockIndex(et,O.name),i.uniformBlockBinding(et,ht,ht),at.set(O,ht))}function pt(O,et,at){let xt=h.get(et).get(O);l[xt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,at),l[xt]=at)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},x={},$=null,rt={},p={},l={},v=new WeakMap,M=[],R=null,m=!1,c=null,_=null,y=null,S=null,b=null,g=null,u=null,d=new Xt(0,0,0),T=0,E=!1,P=null,U=null,C=null,I=null,F=null,K.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:dt,disable:bt,bindFramebuffer:Ne,getBoundFramebuffer:Ft,drawBuffers:se,useProgram:ge,setBlending:ee,setMaterial:vn,setFlipSided:Nt,setCullFace:hn,setLineWidth:Te,setPolygonOffset:nn,setScissorTest:Pe,activeTexture:un,bindTexture:k,unbindTexture:Qe,compressedTexImage2D:oe,compressedTexImage3D:re,texImage2D:X,texImage3D:ot,pixelStorei:ft,getParameter:it,updateUBOMapping:nt,uniformBlockBinding:pt,texStorage2D:N,texStorage3D:w,texSubImage2D:ut,texSubImage3D:ye,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Bt,scissor:ct,viewport:j,reset:Et}}function e0(i,t,e,n,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Wt,f=new WeakMap,x=new Set,p,v=new WeakMap,M=new Set,R=new FinalizationRegistry(N=>M.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(N,w){return m?new OffscreenCanvas(N,w):or("canvas")}function _(N,w,X){let ot=1,it=Bt(N);if((it.width>X||it.height>X)&&(ot=X/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ft=Math.floor(ot*it.width),ct=Math.floor(ot*it.height);p===void 0&&(p=c(ft,ct));let j=w?c(ft,ct):p;return j.width=ft,j.height=ct,j.getContext("2d").drawImage(N,0,0,ft,ct),Vt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+ct+")."),j}else return"data"in N&&Vt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),N;return N}function y(N){return N.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(N,w,X,ot,it,ft=!1){if(N!==null){if(i[N]!==void 0)return i[N];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ct;ot&&(ct=t.get("EXT_texture_norm16"),ct||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&ct&&(j=ct.R16_EXT),X===i.SHORT&&ct&&(j=ct.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),w===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&ct&&(j=ct.RG16_EXT),X===i.SHORT&&ct&&(j=ct.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&ct&&(j=ct.RGB16_EXT),X===i.SHORT&&ct&&(j=ct.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let nt=ft?ar:Qt.getTransfer(it);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=nt===fe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ct&&(j=ct.RGBA16_EXT),X===i.SHORT&&ct&&(j=ct.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function u(N,w){let X;return N?w===null||w===Rn||w===fs?X=i.DEPTH24_STENCIL8:w===Cn?X=i.DEPTH32F_STENCIL8:w===Vs&&(X=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Rn||w===fs?X=i.DEPTH_COMPONENT24:w===Cn?X=i.DEPTH_COMPONENT32F:w===Vs&&(X=i.DEPTH_COMPONENT16),X}function d(N,w){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Se&&N.minFilter!==Fe?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function T(N){let w=new WeakRef(N);n.get(N).__ref=w,M.add(w),R.register(N,w,w)}function E(N){let w=n.get(N).__ref;w!==void 0&&(M.delete(w),R.unregister(w))}function P(N){C(N.target)}function U(N){I(N.target)}function C(N){N.removeEventListener("dispose",P),E(N),B(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&x.delete(N)}function I(N){N.removeEventListener("dispose",U),E(N),G(N)}function F(){for(let N of M){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):C(w))}M.clear(),x.clear()}function B(N){let w=n.get(N);if(w.__webglInit===void 0)return;let X=N.source,ot=v.get(X);if(ot){let it=ot[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&H(N),Object.keys(ot).length===0&&v.delete(X)}n.remove(N)}function H(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let X=N.source,ot=v.get(X);delete ot[w.__cacheKey],r.memory.textures--}function G(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N&&C(X),N.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let ft=0;ft<w.__webglFramebuffer[it].length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[it][ft]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ot=N.textures;for(let it=0,ft=ot.length;it<ft;it++){let ct=n.get(ot[it]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(ot[it])}n.remove(N)}let W=0;function $(){W=0}function rt(){return W}function mt(N){W=N}function It(){let N=W;return N>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,N}function K(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function gt(N,w){let X=n.get(N);if(N.isVideoTexture&&ye(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let ot=N.image;if(ot===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(X,N,w);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function Tt(N,w){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){ee(X,N,w);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function Dt(N,w){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){ee(X,N,w);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function dt(N,w){let X=n.get(N);if(N.version>0&&X.__version!==N.version){vn(X,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let bt={[Ui]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},Ne={[Se]:i.NEAREST,[Ya]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[_h]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Ft={[Sh]:i.NEVER,[Jl]:i.ALWAYS,[bh]:i.LESS,[Ir]:i.LEQUAL,[Eh]:i.EQUAL,[Zl]:i.GEQUAL,[Th]:i.GREATER,[wh]:i.NOTEQUAL};function se(N,w){let X=w.magFilter,ot=w.minFilter;if(w.type===Cn&&w.format!==ri&&w.format!==ui&&t.has("OES_texture_float_linear")===!1&&((X!==Se||ot!==Se&&ot!==Ya)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Se,ot=ot!==Se&&ot!==Fe&&w.mipmaps.length>0?Ya:Se),i.texParameteri(N,i.TEXTURE_WRAP_S,bt[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,bt[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,bt[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ne[X]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ne[ot]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ft[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Se||w.minFilter!==Hl&&w.minFilter!==Ei||w.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ge(N,w){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",P),T(w));let ot=w.source,it=v.get(ot);it===void 0&&(it={},v.set(ot,it));let ft=K(w);if(ft!==N.__cacheKey){it[ft]===void 0&&(it[ft]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,X=!0),it[ft].usedTimes++;let ct=it[N.__cacheKey];ct!==void 0&&(it[N.__cacheKey].usedTimes--,ct.usedTimes===0&&H(w)),N.__cacheKey=ft,N.__webglTexture=it[ft].texture}return X}function Zt(N,w,X){return Math.floor(Math.floor(N/X)/w)}function He(N,w,X,ot){let ft=N.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,ot,w.data);else{ft.sort((Et,O)=>Et.start-O.start);let ct=0;for(let Et=1;Et<ft.length;Et++){let O=ft[ct],et=ft[Et],at=O.start+O.count,ht=Zt(et.start,w.width,4),xt=Zt(O.start,w.width,4);et.start<=at+1&&ht===xt&&Zt(et.start+et.count-1,w.width,4)===ht?O.count=Math.max(O.count,et.start+et.count-O.start):(++ct,ft[ct]=et)}ft.length=ct+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Et=0,O=ft.length;Et<O;Et++){let et=ft[Et],at=Math.floor(et.start/4),ht=Math.ceil(et.count/4),xt=at%w.width,yt=Math.floor(at/w.width),L=ht,D=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,xt,yt,L,D,X,ot,w.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ee(N,w,X){let ot=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ot=i.TEXTURE_3D);let it=ge(N,w),ft=w.source;e.bindTexture(ot,N.__webglTexture,i.TEXTURE0+X);let ct=n.get(ft);if(ft.version!==ct.__version||it===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let D=Qt.getPrimaries(Qt.workingColorSpace),tt=w.colorSpace===Ti?null:Qt.getPrimaries(w.colorSpace),st=w.colorSpace===Ti||D===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let nt=_(w.image,!1,s.maxTextureSize);nt=Ot(w,nt);let pt=a.convert(w.format,w.colorSpace),Et=a.convert(w.type),O=g(w.internalFormat,pt,Et,w.normalized,w.colorSpace,w.isVideoTexture);se(ot,w);let et,at=w.mipmaps,ht=w.isVideoTexture!==!0,xt=ct.__version===void 0||it===!0,yt=ft.dataReady,L=d(w,nt);if(w.isDepthTexture)O=u(w.format===ui,w.type),xt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,O,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,O,nt.width,nt.height,0,pt,Et,null));else if(w.isDataTexture)if(at.length>0){ht&&xt&&e.texStorage2D(i.TEXTURE_2D,L,O,at[0].width,at[0].height);for(let D=0,tt=at.length;D<tt;D++)et=at[D],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,et.width,et.height,pt,Et,et.data):e.texImage2D(i.TEXTURE_2D,D,O,et.width,et.height,0,pt,Et,et.data);w.generateMipmaps=!1}else ht?(xt&&e.texStorage2D(i.TEXTURE_2D,L,O,nt.width,nt.height),yt&&He(w,nt,pt,Et)):e.texImage2D(i.TEXTURE_2D,0,O,nt.width,nt.height,0,pt,Et,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ht&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,L,O,at[0].width,at[0].height,nt.depth);for(let D=0,tt=at.length;D<tt;D++)if(et=at[D],w.format!==Pn)if(pt!==null)if(ht){if(yt)if(w.layerUpdates.size>0){let st=nc(et.width,et.height,w.format,w.type);for(let lt of w.layerUpdates){let zt=et.data.subarray(lt*st/et.data.BYTES_PER_ELEMENT,(lt+1)*st/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,lt,et.width,et.height,1,pt,zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,et.width,et.height,nt.depth,pt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,D,O,et.width,et.height,nt.depth,0,et.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,et.width,et.height,nt.depth,pt,Et,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,D,O,et.width,et.height,nt.depth,0,pt,Et,et.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ht&&xt&&e.texStorage2D(i.TEXTURE_2D,L,O,at[0].width,at[0].height);for(let D=0,tt=at.length;D<tt;D++)et=at[D],w.format!==Pn?pt!==null?ht?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,D,0,0,et.width,et.height,pt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,D,O,et.width,et.height,0,et.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?yt&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,et.width,et.height,pt,Et,et.data):e.texImage2D(i.TEXTURE_2D,D,O,et.width,et.height,0,pt,Et,et.data)}else if(w.isDataArrayTexture)if(ht){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,L,O,nt.width,nt.height,nt.depth),yt)if(w.layerUpdates.size>0){let D=nc(nt.width,nt.height,w.format,w.type);for(let tt of w.layerUpdates){let st=nt.data.subarray(tt*D/nt.data.BYTES_PER_ELEMENT,(tt+1)*D/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,nt.width,nt.height,1,pt,Et,st)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,Et,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,nt.width,nt.height,nt.depth,0,pt,Et,nt.data);else if(w.isData3DTexture)ht?(xt&&e.texStorage3D(i.TEXTURE_3D,L,O,nt.width,nt.height,nt.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,Et,nt.data)):e.texImage3D(i.TEXTURE_3D,0,O,nt.width,nt.height,nt.depth,0,pt,Et,nt.data);else if(w.isFramebufferTexture){if(xt)if(ht)e.texStorage2D(i.TEXTURE_2D,L,O,nt.width,nt.height);else{let D=nt.width,tt=nt.height;for(let st=0;st<L;st++)e.texImage2D(i.TEXTURE_2D,st,O,D,tt,0,pt,Et,null),D>>=1,tt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let D=i.canvas;if(D.getAttribute("content")!=="drawable"&&D.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==D){D.appendChild(nt),x.add(w),D.onpaint=zt=>{let we=zt.changedElements;for(let Ve of x)we.includes(Ve.image)&&(Ve.needsUpdate=!0)},D.requestPaint();return}let tt;try{tt=D.getElementImageDefaultSize(nt)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;D.requestPaint();return}let st=Math.ceil(tt.width),lt=Math.ceil(tt.height);if(st===0||lt===0)return;(xt||N.__width!==st||N.__height!==lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,st,lt,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=st,N.__height=lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:st,height:lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ht&&xt){let D=Bt(at[0]);e.texStorage2D(i.TEXTURE_2D,L,O,D.width,D.height)}for(let D=0,tt=at.length;D<tt;D++)et=at[D],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,pt,Et,et):e.texImage2D(i.TEXTURE_2D,D,O,pt,Et,et);w.generateMipmaps=!1}else if(ht){if(xt){let D=Bt(nt);e.texStorage2D(i.TEXTURE_2D,L,O,D.width,D.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Et,nt)}else e.texImage2D(i.TEXTURE_2D,0,O,pt,Et,nt);y(w)&&w.mipmapsAutoUpdate===!0&&S(ot),ct.__version=ft.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function vn(N,w,X){if(w.image.length!==6)return;let ot=ge(N,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+X);let ft=n.get(it);if(it.version!==ft.__version||ot===!0){e.activeTexture(i.TEXTURE0+X);let ct=Qt.getPrimaries(Qt.workingColorSpace),j=w.colorSpace===Ti?null:Qt.getPrimaries(w.colorSpace),nt=w.colorSpace===Ti||ct===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pt=w.isCompressedTexture||w.image[0].isCompressedTexture,Et=w.image[0]&&w.image[0].isDataTexture,O=[];for(let lt=0;lt<6;lt++)!pt&&!Et?O[lt]=_(w.image[lt],!0,s.maxCubemapSize):O[lt]=Et?w.image[lt].image:w.image[lt],O[lt]=Ot(w,O[lt]);let et=O[0],at=a.convert(w.format,w.colorSpace),ht=a.convert(w.type),xt=g(w.internalFormat,at,ht,w.normalized,w.colorSpace),yt=w.isVideoTexture!==!0,L=ft.__version===void 0||ot===!0,D=it.dataReady,tt=d(w,et);se(i.TEXTURE_CUBE_MAP,w);let st;if(w.isDepthTexture){if(xt=u(w.format===ui,w.type),L)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,et.width,et.height);else for(let lt=0;lt<6;lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,xt,et.width,et.height,0,at,ht,null)}else if(pt){yt&&L&&e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,xt,et.width,et.height);for(let lt=0;lt<6;lt++){st=O[lt].mipmaps;for(let zt=0;zt<st.length;zt++){let we=st[zt];w.format!==Pn?at!==null?yt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,we.width,we.height,at,we.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,xt,we.width,we.height,0,we.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,we.width,we.height,at,ht,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,xt,we.width,we.height,0,at,ht,we.data)}}}else{if(st=w.mipmaps,yt&&L){st.length>0&&tt++;let lt=Bt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,xt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(Et){yt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,O[lt].width,O[lt].height,at,ht,O[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,xt,O[lt].width,O[lt].height,0,at,ht,O[lt].data);for(let zt=0;zt<st.length;zt++){let Ve=st[zt].image[lt].image;yt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,Ve.width,Ve.height,at,ht,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,xt,Ve.width,Ve.height,0,at,ht,Ve.data)}}else{yt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,at,ht,O[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,xt,at,ht,O[lt]);for(let zt=0;zt<st.length;zt++){let we=st[zt];yt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,at,ht,we.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,xt,at,ht,we.image[lt])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ft.__version=it.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Nt(N,w,X,ot,it,ft){let ct=a.convert(X.format,X.colorSpace),j=a.convert(X.type),nt=g(X.internalFormat,ct,j,X.normalized,X.colorSpace),pt=n.get(w),Et=n.get(X);if(Et.__renderTarget=w,!pt.__hasExternalTextures){let O=Math.max(1,w.width>>ft),et=Math.max(1,w.height>>ft);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,nt,O,et,w.depth,0,ct,j,null):e.texImage2D(it,ft,nt,O,et,0,ct,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,it,Et.__webglTexture,0,re(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,it,Et.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(N,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let ot=w.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,ft=u(w.stencilBuffer,it),ct=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(w),ft,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(w),ft,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ft,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,N)}else{let ot=w.textures;for(let it=0;it<ot.length;it++){let ft=ot[it],ct=a.convert(ft.format,ft.colorSpace),j=a.convert(ft.type),nt=g(ft.internalFormat,ct,j,ft.normalized,ft.colorSpace);ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(w),nt,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(w),nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(N,w,X){let ot=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(w.depthTexture);it.__renderTarget=w;let ft=ot?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||ft.width!==w.width||ft.height!==w.height)&&(ft.width=w.width,ft.height=w.height,w.depthTexture.needsUpdate=!0),ot?dt(w.depthTexture,0):gt(w.depthTexture,0);let ct=it.__webglTexture,j=re(w),nt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,pt=w.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ri)ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,ct,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,ct,0);else if(w.depthTexture.format===ui)ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,ct,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(N){let w=n.get(N),X=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ot=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ot){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=ot}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)Te(w.__webglFramebuffer[ot],N,ot);else N.texture.mipmaps.length>0?Te(w.__webglFramebuffer[0],N,0):Te(w.__webglFramebuffer,N,0);else if(X){w.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ot]),w.__webglDepthbuffer[ot]===void 0)w.__webglDepthbuffer[ot]=i.createRenderbuffer(),hn(w.__webglDepthbuffer[ot],N,!1);else{let it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),hn(w.__webglDepthbuffer,N,!1);else{let it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(N,w,X){let ot=n.get(N);w!==void 0&&Nt(ot.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&nn(N)}function un(N){let w=N.texture,X=n.get(N),ot=n.get(w);N.addEventListener("dispose",U),T(N);let it=N.textures,ft=N.isWebGLCubeRenderTarget===!0,ct=it.length>1;if(ct||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=w.version,r.memory.textures++),ft){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let nt=0;nt<w.mipmaps.length;nt++)X.__webglFramebuffer[j][nt]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ct)for(let j=0,nt=it.length;j<nt;j++){let pt=n.get(it[j]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),r.memory.textures++)}if(N.samples>0&&ut(N)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let nt=it[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let pt=a.convert(nt.format,nt.colorSpace),Et=a.convert(nt.type),O=g(nt.internalFormat,pt,Et,nt.normalized,nt.colorSpace,N.isXRRenderTarget===!0),et=re(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,O,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),hn(X.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),se(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Nt(X.__webglFramebuffer[j][nt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt);else Nt(X.__webglFramebuffer[j],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let j=0,nt=it.length;j<nt;j++){let pt=it[j],Et=n.get(pt),O=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(O=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Et.__webglTexture),se(O,pt),Nt(X.__webglFramebuffer,N,pt,i.COLOR_ATTACHMENT0+j,O,0),y(pt)&&S(O)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(j=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),se(j,w),w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Nt(X.__webglFramebuffer[nt],N,w,i.COLOR_ATTACHMENT0,j,nt);else Nt(X.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,j,0);y(w)?S(j):w.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&nn(N)}function k(N){let w=N.textures;for(let X=0,ot=w.length;X<ot;X++){let it=w[X];if(y(it)&&it.mipmapsAutoUpdate===!0){let ft=b(N),ct=n.get(it).__webglTexture;e.bindTexture(ft,ct),S(ft),e.unbindTexture()}}}let Qe=[];function oe(N){if(N.samples>0){if(ut(N)===!1){let w=N.textures,X=N.width,ot=N.height,it=i.COLOR_BUFFER_BIT,ft=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(N),j=w.length>1;if(j)for(let pt=0;pt<w.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let pt=0;pt<w.length;pt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[pt]);let Et=n.get(w[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,X,ot,0,0,X,ot,it,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+pt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Qe.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let pt=0;pt<w.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[pt]);let Et=n.get(w[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function re(N){return Math.min(s.maxSamples,N.samples)}function ut(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ye(N){let w=r.render.frame;f.get(N)!==w&&(f.set(N,w),N.update())}function Ot(N,w){let X=N.colorSpace,ot=N.format,it=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==rr&&X!==Ti&&(Qt.getTransfer(X)===fe?(ot!==Pn||it!==Sn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",X)),w}function Bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=It,this.resetTextureUnits=$,this.getTextureUnits=rt,this.setTextureUnits=mt,this.setTexture2D=gt,this.setTexture2DArray=Tt,this.setTexture3D=Dt,this.setTextureCube=dt,this.rebindTextures=Pe,this.setupRenderTarget=un,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=ut,this.dispose=F}function n0(i,t){function e(n,s=Ti){let a,r=Qt.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===Yl)return i.RGB;if(n===Pn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===to)return i.RGBA_INTEGER;if(n===Er||n===Tr||n===wr||n===Ar)if(r===fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Er)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Er)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eo||n===no||n===io||n===so)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===eo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===Rr||n===ho)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ro||n===ao)return r===fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===oo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return a.COMPRESSED_R11_EAC;if(n===co)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return a.COMPRESSED_RG11_EAC;if(n===ho)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So||n===bo||n===Eo||n===To)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===uo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Ao||n===Ro)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===wo)return r===fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Co||n===Io||n===Cr||n===Po)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Co)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var i0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s0=`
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

}`,dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:i0,fragmentShader:s0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fc=class extends ai{constructor(t,e){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,h=null,f=null,x=null,p=null,v=null,M=null,R=typeof XRWebGLBinding<"u",m=new dc,c={},_=e.getContextAttributes(),y=null,S=null,b=[],g=[],u=new Wt,d=null,T=null,E=new fn;E.viewport=new be;let P=new fn;P.viewport=new be;let U=[E,P],C=new Wa,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let gt=b[K];return gt===void 0&&(gt=new Bs,b[K]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(K){let gt=b[K];return gt===void 0&&(gt=new Bs,b[K]=gt),gt.getGripSpace()},this.getHand=function(K){let gt=b[K];return gt===void 0&&(gt=new Bs,b[K]=gt),gt.getHandSpace()};function B(K){let gt=g.indexOf(K.inputSource);if(gt===-1)return;let Tt=b[gt];Tt!==void 0&&(Tt.update(K.inputSource,K.frame,h||r),Tt.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let K=0;K<b.length;K++){let gt=g[K];gt!==null&&(g[K]=null,b[K].disconnect(gt))}I=null,F=null,m.reset();for(let K in c)delete c[K];if(t.setRenderTarget(y),v=null,p=null,x=null,s=null,S=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(d),t.setSize(u.width,u.height,!1),T!==null){let K=T.camera;K.fov=T.fov,K.zoom=T.zoom,K.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return p!==null?p:v},this.getBinding=function(){return x===null&&R&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),d=t.getPixelRatio(),t.getSize(u),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Dt=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=_.stencil?ui:ri,Dt=_.stencil?fs:Rn);let bt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:a};x=this.getBinding(),p=x.createProjectionLayer(bt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new mn(p.textureWidth,p.textureHeight,{format:Pn,type:Sn,depthTexture:new Xn(p.textureWidth,p.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),S=new mn(v.framebufferWidth,v.framebufferHeight,{format:Pn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(K){for(let gt=0;gt<K.removed.length;gt++){let Tt=K.removed[gt],Dt=g.indexOf(Tt);Dt>=0&&(g[Dt]=null,b[Dt].disconnect(Tt))}for(let gt=0;gt<K.added.length;gt++){let Tt=K.added[gt],Dt=g.indexOf(Tt);if(Dt===-1){for(let bt=0;bt<b.length;bt++)if(bt>=g.length){g.push(Tt),Dt=bt;break}else if(g[bt]===null){g[bt]=Tt,Dt=bt;break}if(Dt===-1)break}let dt=b[Dt];dt&&dt.connect(Tt)}}function W(K,gt){gt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(gt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let gt=K.near,Tt=K.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),C.near=P.near=E.near=gt,C.far=P.far=E.far=Tt,(I!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,F=C.far),C.layers.mask=K.layers.mask|6,E.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;let Dt=K.parent,dt=C.cameras;W(C,Dt);for(let bt=0;bt<dt.length;bt++)W(dt[bt],Dt);C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&K.isPerspectiveCamera&&(T={camera:K,fov:K.fov,zoom:K.zoom}),$(K,C,Dt)};function $(K,gt,Tt){Tt===null?K.matrix.copy(gt.matrixWorld):(K.matrix.copy(Tt.matrixWorld),K.matrix.invert(),K.matrix.multiply(gt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(gt.projectionMatrix),K.projectionMatrixInverse.copy(gt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Sa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&v===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(K){return c[K]};let rt=null;function mt(K,gt){if(f=gt.getViewerPose(h||r),M=gt,f!==null){let Tt=f.views;v!==null&&(t.setRenderTargetFramebuffer(S,v.framebuffer),t.setRenderTarget(S));let Dt=!1;Tt.length!==C.cameras.length&&(C.cameras.length=0,Dt=!0);for(let Ft=0;Ft<Tt.length;Ft++){let se=Tt[Ft],ge=null;if(v!==null)ge=v.getViewport(se);else{let He=x.getViewSubImage(p,se);ge=He.viewport,Ft===0&&(t.setRenderTargetTextures(S,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(S))}let Zt=U[Ft];Zt===void 0&&(Zt=new fn,Zt.layers.enable(Ft),Zt.viewport=new be,U[Ft]=Zt),Zt.matrix.fromArray(se.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(se.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ge.x,ge.y,ge.width,ge.height),Ft===0&&(C.matrix.copy(Zt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Dt===!0&&C.cameras.push(Zt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){x=n.getBinding();let Ft=x.getDepthInformation(Tt[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,s.renderState)}if(dt&&dt.includes("camera-access")&&R){t.state.unbindTexture(),x=n.getBinding();for(let Ft=0;Ft<Tt.length;Ft++){let se=Tt[Ft].camera;if(se){let ge=c[se];ge||(ge=new pr,c[se]=ge);let Zt=x.getCameraImage(se);ge.sourceTexture=Zt}}}}for(let Tt=0;Tt<b.length;Tt++){let Dt=g[Tt],dt=b[Tt];Dt!==null&&dt!==void 0&&dt.update(Dt,gt,h||r)}rt&&rt(K,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),M=null}let It=new iu;It.setAnimationLoop(mt),this.setAnimationLoop=function(K){rt=K},this.dispose=function(){}}},r0=new Jt,fu=new Gt;fu.set(-1,0,0,0,1,0,0,0,1);function a0(i,t){function e(m,c){m.matrixAutoUpdate===!0&&m.updateMatrix(),c.value.copy(m.matrix)}function n(m,c){c.color.getRGB(m.fogColor.value,jl(i)),c.isFog?(m.fogNear.value=c.near,m.fogFar.value=c.far):c.isFogExp2&&(m.fogDensity.value=c.density)}function s(m,c,_,y,S){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?a(m,c):c.isMeshLambertMaterial?(a(m,c),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(a(m,c),x(m,c)):c.isMeshPhongMaterial?(a(m,c),f(m,c),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(a(m,c),p(m,c),c.isMeshPhysicalMaterial&&v(m,c,S)):c.isMeshMatcapMaterial?(a(m,c),M(m,c)):c.isMeshDepthMaterial?a(m,c):c.isMeshDistanceMaterial?(a(m,c),R(m,c)):c.isMeshNormalMaterial?a(m,c):c.isLineBasicMaterial?(r(m,c),c.isLineDashedMaterial&&o(m,c)):c.isPointsMaterial?l(m,c,_,y):c.isSpriteMaterial?h(m,c):c.isShadowMaterial?(m.color.value.copy(c.color),m.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function a(m,c){m.opacity.value=c.opacity,c.color&&m.diffuse.value.copy(c.color),c.emissive&&m.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(m.map.value=c.map,e(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,e(c.alphaMap,m.alphaMapTransform)),c.bumpMap&&(m.bumpMap.value=c.bumpMap,e(c.bumpMap,m.bumpMapTransform),m.bumpScale.value=c.bumpScale,c.side===Ye&&(m.bumpScale.value*=-1)),c.normalMap&&(m.normalMap.value=c.normalMap,e(c.normalMap,m.normalMapTransform),m.normalScale.value.copy(c.normalScale),c.side===Ye&&m.normalScale.value.negate()),c.displacementMap&&(m.displacementMap.value=c.displacementMap,e(c.displacementMap,m.displacementMapTransform),m.displacementScale.value=c.displacementScale,m.displacementBias.value=c.displacementBias),c.emissiveMap&&(m.emissiveMap.value=c.emissiveMap,e(c.emissiveMap,m.emissiveMapTransform)),c.specularMap&&(m.specularMap.value=c.specularMap,e(c.specularMap,m.specularMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest);let _=t.get(c),y=_.envMap,S=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(r0.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fu),m.reflectivity.value=c.reflectivity,m.ior.value=c.ior,m.refractionRatio.value=c.refractionRatio),c.lightMap&&(m.lightMap.value=c.lightMap,m.lightMapIntensity.value=c.lightMapIntensity,e(c.lightMap,m.lightMapTransform)),c.aoMap&&(m.aoMap.value=c.aoMap,m.aoMapIntensity.value=c.aoMapIntensity,e(c.aoMap,m.aoMapTransform))}function r(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,c.map&&(m.map.value=c.map,e(c.map,m.mapTransform))}function o(m,c){m.dashSize.value=c.dashSize,m.totalSize.value=c.dashSize+c.gapSize,m.scale.value=c.scale}function l(m,c,_,y){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.size.value=c.size*_,m.scale.value=y*.5,c.map&&(m.map.value=c.map,e(c.map,m.uvTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,e(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function h(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.rotation.value=c.rotation,c.map&&(m.map.value=c.map,e(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,e(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function f(m,c){m.specular.value.copy(c.specular),m.shininess.value=Math.max(c.shininess,1e-4)}function x(m,c){c.gradientMap&&(m.gradientMap.value=c.gradientMap)}function p(m,c){m.metalness.value=c.metalness,c.metalnessMap&&(m.metalnessMap.value=c.metalnessMap,e(c.metalnessMap,m.metalnessMapTransform)),m.roughness.value=c.roughness,c.roughnessMap&&(m.roughnessMap.value=c.roughnessMap,e(c.roughnessMap,m.roughnessMapTransform)),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)}function v(m,c,_){m.ior.value=c.ior,c.diffuseRoughness>0&&(m.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=c.diffuseRoughnessMap,e(c.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),c.sheen>0&&(m.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),m.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(m.sheenColorMap.value=c.sheenColorMap,e(c.sheenColorMap,m.sheenColorMapTransform)),c.sheenRoughnessMap&&(m.sheenRoughnessMap.value=c.sheenRoughnessMap,e(c.sheenRoughnessMap,m.sheenRoughnessMapTransform))),c.clearcoat>0&&(m.clearcoat.value=c.clearcoat,m.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(m.clearcoatMap.value=c.clearcoatMap,e(c.clearcoatMap,m.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,e(c.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(m.clearcoatNormalMap.value=c.clearcoatNormalMap,e(c.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ye&&m.clearcoatNormalScale.value.negate())),c.dispersion>0&&(m.dispersion.value=c.dispersion),c.retroreflectivity>0&&(m.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(m.iridescence.value=c.iridescence,m.iridescenceIOR.value=c.iridescenceIOR,m.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(m.iridescenceMap.value=c.iridescenceMap,e(c.iridescenceMap,m.iridescenceMapTransform)),c.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=c.iridescenceThicknessMap,e(c.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),c.transmission>0&&(m.transmission.value=c.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),c.transmissionMap&&(m.transmissionMap.value=c.transmissionMap,e(c.transmissionMap,m.transmissionMapTransform)),m.thickness.value=c.thickness,c.thicknessMap&&(m.thicknessMap.value=c.thicknessMap,e(c.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=c.attenuationDistance,m.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(m.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(m.anisotropyMap.value=c.anisotropyMap,e(c.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=c.specularIntensity,m.specularColor.value.copy(c.specularColor),c.specularColorMap&&(m.specularColorMap.value=c.specularColorMap,e(c.specularColorMap,m.specularColorMapTransform)),c.specularIntensityMap&&(m.specularIntensityMap.value=c.specularIntensityMap,e(c.specularIntensityMap,m.specularIntensityMapTransform))}function M(m,c){c.matcap&&(m.matcap.value=c.matcap)}function R(m,c){let _=t.get(c).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o0(i,t,e,n){let s={},a={};function r(_,y){let S=y.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,y){let S=s[_.id];S===void 0&&(M(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",m));let b=y.program;n.updateUBOMapping(_,b);let g=t.render.frame;a[_.id]!==g&&(h(_),a[_.id]=g)}function l(_){let y=i.createBuffer(),S=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function h(_){let y=s[_.id],S=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let g=0,u=S.length;g<u;g++){let d=S[g];if(Array.isArray(d))for(let T=0,E=d.length;T<E;T++)f(d[T],g,T,b);else f(d,g,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,S,b){if(p(_,y,S,b)===!0){let g=_.__offset,u=_.value;if(Array.isArray(u)){let d=0;for(let T=0;T<u.length;T++){let E=u[T],P=R(E,!0);x(E,_.__data,d),d+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else x(u,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,g,_.__data)}}function x(_,y,S){typeof _=="number"||typeof _=="boolean"?y[S]=_:_.isMatrix3?(y[S]=_.elements[0],y[S+1]=_.elements[1],y[S+2]=_.elements[2],y[S+3]=0,y[S+4]=_.elements[3],y[S+5]=_.elements[4],y[S+6]=_.elements[5],y[S+7]=0,y[S+8]=_.elements[6],y[S+9]=_.elements[7],y[S+10]=_.elements[8],y[S+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-S),S):_.toArray(y,S)}function p(_,y,S,b){let g=_.value,u=y+"_"+S;if(Array.isArray(g)){b[u]===void 0&&(b[u]=[]);let d=b[u],T=!1;for(let E=0;E<g.length;E++)v(g[E],d,E)===!0&&(T=!0);return T}return v(g,b,u)}function v(_,y,S){if(y[S]===void 0)return typeof _=="number"||typeof _=="boolean"?y[S]=_:ArrayBuffer.isView(_)?y[S]=_.slice():y[S]=_.clone(),!0;{let b=y[S];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return y[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function M(_){let y=_.uniforms,S=0,b=16;for(let u=0,d=y.length;u<d;u++){let T=Array.isArray(y[u])?y[u]:[y[u]];for(let E=0,P=T.length;E<P;E++){let U=T[E],C=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(y[u])||Array.isArray(U.value),F=S;for(let H=0,G=C.length;H<G;H++){let W=C[H],$=R(W,I),rt=S%b,mt=rt%$.boundary,It=rt+mt;S+=mt,It!==0&&b-It<$.storage&&(S+=b-It),H===0&&(F=S),S+=$.storage}let B=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new B((S-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}let g=S%b;return g>0&&(S+=b-g),_.__size=S,_.__cache={},this}function R(_,y){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(_){let y=_.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function c(){for(let _ in s)i.deleteBuffer(s[_]);s={},a={}}return{bind:r,update:o,dispose:c}}var l0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function c0(){return di===null&&(di=new rs(l0,16,16,Xi,In),di.name="DFG_LUT",di.minFilter=Fe,di.magFilter=Fe,di.wrapS=ii,di.wrapT=ii,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Bo=class{constructor(t={}){let{canvas:e=Rh(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:p=!1,outputBufferType:v=Sn}=t;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=r;let R=v,m=new Set([to,ja,Qa]),c=new Set([Sn,Rn,Vs,fs,Ja,$a]),_=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,g=null,u=[],d=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,U=null,C=null,I=null,F=null;this._outputColorSpace=Be;let B=0,H=0,G=null,W=-1,$=null,rt=new be,mt=new be,It=null,K=new Xt(0),gt=0,Tt=e.width,Dt=e.height,dt=1,bt=null,Ne=null,Ft=new be(0,0,Tt,Dt),se=new be(0,0,Tt,Dt),ge=!1,Zt=new Bi,He=new Aa,ee=!1,vn=!1,Nt=new Jt,hn=new Y,Te=new be,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function un(){return G===null?dt:1}let k=n;function Qe(A,z){return e.getContext(A,z)}let oe,re,ut,ye,Ot,Bt,N,w,X,ot,it,ft,ct,j,nt,pt,Et,O,et,at,ht,xt,yt;try{let A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",lt,!1),k===null){let z="webgl2";if(k=Qe(z,A),k===null)throw Qe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}L()}catch(A){throw e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),kt("WebGLRenderer: "+A.message),A}function L(){oe=new ym(k),oe.init(),ht=new n0(k,oe),re=new cm(k,oe,t,ht),ut=new t0(k,oe),re.reversedDepthBuffer&&p&&ut.buffers.depth.setReversed(!0),C=k.createFramebuffer(),I=k.createFramebuffer(),F=k.createFramebuffer(),ye=new bm(k),Ot=new kg,Bt=new e0(k,oe,ut,Ot,re,ht,ye),N=new vm(E),w=new Md(k),xt=new om(k,w),X=new Mm(k,w,ye,xt),ot=new Tm(k,X,w,xt,ye),O=new Em(k,re,Bt),nt=new hm(Ot),it=new zg(E,N,oe,re,xt,nt),ft=new a0(E,Ot),ct=new Vg,j=new Zg(oe),Et=new am(E,N,ut,ot,M,l),pt=new jg(E,ot,re),yt=new o0(k,ye,re,ut),et=new lm(k,oe,ye),at=new Sm(k,oe,ye),ye.programs=it.programs,E.capabilities=re,E.extensions=oe,E.properties=Ot,E.renderLists=ct,E.shadowMap=pt,E.state=ut,E.info=ye}R!==Sn&&(T=new Am(R,e.width,e.height,o,s,a));let D=new fc(E,k);this.xr=D,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(A){A===void 0||A===dt||(dt=A,this.setSize(Tt,Dt,!1))},this.getSize=function(A){return A.set(Tt,Dt)},this.setSize=function(A,z,Q=!0){if(D.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=A,Dt=z,e.width=Math.floor(A*dt),e.height=Math.floor(z*dt),Q===!0&&(e.style.width=A+"px",e.style.height=z+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Tt*dt,Dt*dt).floor()},this.setDrawingBufferSize=function(A,z,Q){Tt=A,Dt=z,dt=Q,e.width=Math.floor(A*Q),e.height=Math.floor(z*Q),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(R===Sn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(Ft)},this.setViewport=function(A,z,Q,q){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,z,Q,q),ut.viewport(rt.copy(Ft).multiplyScalar(un()).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,z,Q,q){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,z,Q,q),ut.scissor(mt.copy(se).multiplyScalar(un()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(A){ut.setScissorTest(ge=A)},this.setOpaqueSort=function(A){bt=A},this.setTransparentSort=function(A){Ne=A},this.getClearColor=function(A){return A.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Q=!0){let q=0;if(A){let J=!1;if(G!==null){let _t=G.texture.format;J=m.has(_t)}if(J){let _t=G.texture.type,wt=c.has(_t),vt=Et.getClearColor(),St=Et.getClearAlpha(),Ut=vt.r,Ht=vt.g,Kt=vt.b;wt?(_[0]=Ut,_[1]=Ht,_[2]=Kt,_[3]=St,k.clearBufferuiv(k.COLOR,0,_)):(y[0]=Ut,y[1]=Ht,y[2]=Kt,y[3]=St,k.clearBufferiv(k.COLOR,0,y))}else q|=k.COLOR_BUFFER_BIT}z&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),T!==null&&T.dispose(),Et.dispose(),ct.dispose(),j.dispose(),Bt.dispose(),Ot.dispose(),N.dispose(),ot.dispose(),X.dispose(),xt.dispose(),yt.dispose(),it.dispose(),D.dispose(),D.removeEventListener("sessionstart",Ks),D.removeEventListener("sessionend",V),Rt.stop()};function tt(A){A.preventDefault(),Kl("WebGLRenderer: Context Lost."),P=!0}function st(){Kl("WebGLRenderer: Context Restored."),P=!1;let A=ye.autoReset,z=pt.enabled,Q=pt.autoUpdate,q=pt.needsUpdate,J=pt.type;L(),ye.autoReset=A,pt.enabled=z,pt.autoUpdate=Q,pt.needsUpdate=q,pt.type=J}function lt(A){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function zt(A){let z=A.target;z.removeEventListener("dispose",zt),we(z)}function we(A){Ve(A),Ot.remove(A)}function Ve(A){let z=Ot.get(A).programs;z!==void 0&&(z.forEach(function(Q){it.releaseProgram(Q)}),(A.isShaderMaterial||A.isNodeMaterial)&&it.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Q,q,J,_t){z===null&&(z=nn);let wt=J.isMesh&&J.matrixWorld.determinantAffine()<0,vt=yc(A,z,Q,q,J);ut.setMaterial(q,wt);let St=Q.index,Ut=1;if(q.wireframe===!0){if(St=X.getWireframeAttribute(Q),St===void 0)return;Ut=2}let Ht=Q.drawRange,Kt=Q.attributes.position,Ct=Ht.start*Ut,$t=(Ht.start+Ht.count)*Ut;_t!==null&&(Ct=Math.max(Ct,_t.start*Ut),$t=Math.min($t,(_t.start+_t.count)*Ut)),St!==null?(Ct=Math.max(Ct,0),$t=Math.min($t,St.count)):Kt!=null&&(Ct=Math.max(Ct,0),$t=Math.min($t,Kt.count));let Ue=$t-Ct;if(Ue<0||Ue===1/0)return;xt.setup(J,q,vt,Q,St);let Me,ve=et;if(St!==null&&(Me=w.get(St),ve=at,ve.setIndex(Me)),J.isMesh)q.wireframe===!0?(ut.setLineWidth(q.wireframeLinewidth*un()),ve.setMode(k.LINES)):ve.setMode(k.TRIANGLES);else if(J.isLine){let sn=q.linewidth;sn===void 0&&(sn=1),ut.setLineWidth(sn*un()),J.isLineSegments?ve.setMode(k.LINES):J.isLineLoop?ve.setMode(k.LINE_LOOP):ve.setMode(k.LINE_STRIP)}else J.isPoints?ve.setMode(k.POINTS):J.isSprite&&ve.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))ve.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let sn=J._multiDrawStarts,At=J._multiDrawCounts,dn=J._multiDrawCount,ce=St?w.get(St).bytesPerElement:1,$i=Ot.get(q).currentProgram.getUniforms();for(let rn=0;rn<dn;rn++)$i.setValue(k,"_gl_DrawID",rn),ve.render(sn[rn]/ce,At[rn])}else if(J.isInstancedMesh)ve.renderInstances(Ct,Ue,J.count);else if(Q.isInstancedBufferGeometry){let sn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,At=Math.min(Q.instanceCount,sn);ve.renderInstances(Ct,Ue,At)}else ve.render(Ct,Ue)};function xs(A,z,Q,q){U!==null&&A.isNodeMaterial&&U.setObject(q,A),ee===!0&&nt.setState(A,Q,!1),A.transparent===!0&&A.side===Le&&A.forceSinglePass===!1?(A.side=Ye,A.needsUpdate=!0,de(A,z,q),A.side=hi,A.needsUpdate=!0,de(A,z,q),A.side=Le):de(A,z,q)}this.compile=function(A,z,Q=null){Q===null&&(Q=A),U!==null&&U.renderStart(A,z,Q),g=j.get(Q),g.init(z),d.push(g),Q.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),A!==Q&&A.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),g.setupLights(),U!==null&&U.updateLights(g.state.lightsArray),vn=this.localClippingEnabled,ee=nt.init(this.clippingPlanes,vn),ee===!0&&nt.setGlobalState(this.clippingPlanes,z),U!==null&&pt.render(g.state.shadowsArray,Q,z);let q=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let _t=J.material;if(_t)if(Array.isArray(_t))for(let wt=0;wt<_t.length;wt++){let vt=_t[wt];xs(vt,Q,z,J),q.add(vt)}else xs(_t,Q,z,J),q.add(_t)}),g=d.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(A,z,Q=null){let q=this.compile(A,z,Q);return new Promise(J=>{function _t(){if(q.forEach(function(wt){let St=Ot.get(wt).currentProgram;(St===void 0||St.isReady())&&q.delete(wt)}),q.size===0){J(A);return}setTimeout(_t,10)}oe.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let _s=null;function Jo(A){_s&&_s(A)}function Ks(){Rt.stop()}function V(){Rt.start()}let Rt=new iu;Rt.setAnimationLoop(Jo),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(A){_s=A,D.setAnimationLoop(A),A===null?Rt.stop():Rt.start()},D.addEventListener("sessionstart",Ks),D.addEventListener("sessionend",V),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(A,z);let Q=D.enabled===!0&&D.isPresenting===!0,q=T!==null&&(G===null||Q)&&T.begin(E,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(D.cameraAutoUpdate===!0&&D.updateCamera(z),z=D.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,z,G),g=j.get(A,d.length),g.init(z),g.state.textureUnits=Bt.getTextureUnits(),d.push(g),Nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?He.setFromArrayCamera(z):Zt.setFromProjectionMatrix(Nt,Fn,z.reversedDepth),vn=this.localClippingEnabled,ee=nt.init(this.clippingPlanes,vn),b=ct.get(A,u.length),b.init(),u.push(b),this.info.render.frame++,D.enabled===!0&&D.isPresenting===!0){let wt=E.xr.getDepthSensingMesh();wt!==null&&le(wt,z,-1/0,E.sortObjects)}le(A,z,0,E.sortObjects),b.finish(),U!==null&&U.updateLights(g.state.lightsArray),E.sortObjects===!0&&b.sort(bt,Ne),Pe=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,Pe&&Et.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),ee===!0&&nt.beginShadows();let J=g.state.shadowsArray;if(pt.render(J,A,z),ee===!0&&nt.endShadows(),(q&&T.hasRenderPass())===!1){let wt=b.opaque,vt=b.transmissive;if(g.setupLights(),z.isArrayCamera){let St=z.cameras;if(vt.length>0)for(let Ut=0,Ht=St.length;Ut<Ht;Ut++){let Kt=St[Ut];We(wt,vt,A,Kt)}Pe&&Et.render(A);for(let Ut=0,Ht=St.length;Ut<Ht;Ut++){let Kt=St[Ut];De(b,A,Kt,Kt.viewport)}}else vt.length>0&&We(wt,vt,A,z),Pe&&Et.render(A),De(b,A,z)}G!==null&&H===0&&(Bt.updateMultisampleRenderTarget(G),Bt.updateRenderTargetMipmap(G)),q&&T.end(E),A.isScene===!0&&A.onAfterRender(E,A,z),xt.resetDefaultState(),W=-1,$=null,d.pop(),d.length>0?(g=d[d.length-1],Bt.setTextureUnits(g.state.textureUnits),ee===!0&&nt.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,u.pop(),u.length>0?b=u[u.length-1]:b=null,U!==null&&U.renderEnd()};function le(A,z,Q,q){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){let wt=z.isArrayCamera?He:Zt;if(!A.frustumCulled||A.intersectsFrustum(wt)){q&&Te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Nt);let vt=ot.update(A),St=A.material;St.visible&&b.push(A,vt,St,Q,Te.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let wt=z.isArrayCamera?He:Zt;if(!A.frustumCulled||A.intersectsFrustum(wt)){let vt=ot.update(A),St=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Te.copy(A.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Te.copy(vt.boundingSphere.center)),Te.applyMatrix4(A.matrixWorld).applyMatrix4(Nt)),Array.isArray(St)){let Ut=vt.groups;for(let Ht=0,Kt=Ut.length;Ht<Kt;Ht++){let Ct=Ut[Ht],$t=St[Ct.materialIndex];$t&&$t.visible&&b.push(A,vt,$t,Q,Te.z,Ct,z)}}else St.visible&&b.push(A,vt,St,Q,Te.z,null,z)}}}let _t=A.children;for(let wt=0,vt=_t.length;wt<vt;wt++)le(_t[wt],z,Q,q)}function De(A,z,Q,q){let{opaque:J,transmissive:_t,transparent:wt}=A;g.setupLightsView(Q),ee===!0&&nt.setGlobalState(E.clippingPlanes,Q),q&&ut.viewport(rt.copy(q)),J.length>0&&Nn(J,z,Q),_t.length>0&&Nn(_t,z,Q),wt.length>0&&Nn(wt,z,Q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function We(A,z,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[q.id]===void 0){let Ct=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");g.state.transmissionRenderTarget[q.id]=new mn(1,1,{generateMipmaps:!0,type:Ct?In:Sn,minFilter:Ei,samples:Math.max(4,re.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let _t=g.state.transmissionRenderTarget[q.id],wt=q.viewport||rt;_t.setSize(wt.z*E.transmissionResolutionScale,wt.w*E.transmissionResolutionScale);let vt=E.getRenderTarget(),St=E.getActiveCubeFace(),Ut=E.getActiveMipmapLevel();E.setRenderTarget(_t),E.getClearColor(K),gt=E.getClearAlpha(),gt<1&&E.setClearColor(16777215,.5),E.clear(),Pe&&Et.render(Q);let Ht=E.toneMapping;E.toneMapping=On;let Kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),g.setupLightsView(q),ee===!0&&nt.setGlobalState(E.clippingPlanes,q),Nn(A,Q,q),Bt.updateMultisampleRenderTarget(_t),Bt.updateRenderTargetMipmap(_t),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let $t=0,Ue=z.length;$t<Ue;$t++){let Me=z[$t],{object:ve,geometry:sn,material:At,group:dn}=Me;if(At.side===Le&&ve.layers.test(q.layers)){let ce=At.side;At.side=Ye,At.needsUpdate=!0,jn(ve,Q,q,sn,At,dn),At.side=ce,At.needsUpdate=!0,Ct=!0}}Ct===!0&&(Bt.updateMultisampleRenderTarget(_t),Bt.updateRenderTargetMipmap(_t))}E.setRenderTarget(vt,St,Ut),E.setClearColor(K,gt),Kt!==void 0&&(q.viewport=Kt),E.toneMapping=Ht}function Nn(A,z,Q){let q=z.isScene===!0?z.overrideMaterial:null;for(let J=0,_t=A.length;J<_t;J++){let wt=A[J],{object:vt,geometry:St,group:Ut}=wt,Ht=wt.material;Ht.allowOverride===!0&&q!==null&&(Ht=q),vt.layers.test(Q.layers)&&jn(vt,z,Q,St,Ht,Ut)}}function jn(A,z,Q,q,J,_t){U!==null&&J.isNodeMaterial&&U.setObject(A,J),A.onBeforeRender(E,z,Q,q,J,_t),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(E,z,Q,q,A,_t),J.transparent===!0&&J.side===Le&&J.forceSinglePass===!1?(J.side=Ye,J.needsUpdate=!0,E.renderBufferDirect(Q,z,q,J,A,_t),J.side=hi,J.needsUpdate=!0,E.renderBufferDirect(Q,z,q,J,A,_t),J.side=Le):E.renderBufferDirect(Q,z,q,J,A,_t),A.onAfterRender(E,z,Q,q,J,_t)}function ne(A){let z=0;for(let Q of A)Q.texture!==null&&z++;return z}function de(A,z,Q){z.isScene!==!0&&(z=nn);let q=Ot.get(A),J=g.state.lights,_t=g.state.shadowsArray,wt=J.state.version,vt=it.getParameters(A,J.state,_t,z,Q,g.state.lightProbeGridArray),St=it.getProgramCacheKey(vt),Ut=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Ht=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=N.get(A.envMap||q.environment,Ht),q.envMapRotation=q.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ut===void 0&&(A.addEventListener("dispose",zt),Ut=new Map,q.programs=Ut,q.programVariants=new Map);let Kt=Ut.get(St);if(Kt!==void 0){if(q.currentProgram===Kt&&q.lightsStateVersion===wt)return gi(A,vt),Kt}else vt.uniforms=it.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,Q,vt),A.onBeforeCompile(vt,E),Kt=it.acquireProgram(vt,St),Ut.set(St,Kt),q.uniforms=vt.uniforms;let Ct=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ct.clippingPlanes=nt.uniform),gi(A,vt),q.needsLights=Du(A),q.lightsStateVersion=wt,q.needsLights&&(Ct.ambientLightColor.value=J.state.ambient,Ct.sunLights.value=J.state.sun,Ct.sunLightShadows.value=J.state.sunShadow,Ct.directionalLights.value=J.state.directional,Ct.directionalLightShadows.value=J.state.directionalShadow,Ct.spotLights.value=J.state.spot,Ct.spotLightShadows.value=J.state.spotShadow,Ct.rectAreaLights.value=J.state.rectArea,Ct.ltc_1.value=J.state.rectAreaLTC1,Ct.ltc_2.value=J.state.rectAreaLTC2,Ct.pointLights.value=J.state.point,Ct.pointLightShadows.value=J.state.pointShadow,Ct.hemisphereLights.value=J.state.hemi,Ct.sunShadowMatrix.value=J.state.sunShadowMatrix,Ct.sunShadowCascade.value=J.state.sunShadowCascade,Ct.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ct.spotLightMatrix.value=J.state.spotLightMatrix,Ct.spotLightMap.value=J.state.spotLightMap,Ct.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=ne(g.state.lightProbeGridArray),q.currentProgram=Kt,q.uniformsList=null,Kt}function yn(A,z,Q,q,J){let _t=Ot.get(A),wt=_t.currentProgram.id+","+q+","+J,vt=_t.programVariants.get(wt);return vt===void 0?(vt=de(A,z,Q),_t.programVariants.set(wt,vt)):(_t.currentProgram=vt,_t.uniformsList=null,_t.outputColorSpace=q,_t.toneMapping=J),vt}function Ji(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Gs.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function gi(A,z){let Q=Ot.get(A);Q.outputColorSpace=z.outputColorSpace,Q.batching=z.batching,Q.batchingColor=z.batchingColor,Q.instancing=z.instancing,Q.instancingColor=z.instancingColor,Q.instancingMorph=z.instancingMorph,Q.skinning=z.skinning,Q.morphTargets=z.morphTargets,Q.morphNormals=z.morphNormals,Q.morphColors=z.morphColors,Q.morphTargetsCount=z.morphTargetsCount,Q.numClippingPlanes=z.numClippingPlanes,Q.numIntersection=z.numClipIntersection,Q.vertexAlphas=z.vertexAlphas,Q.vertexTangents=z.vertexTangents,Q.toneMapping=z.toneMapping}function yc(A,z,Q,q,J){z.isScene!==!0&&(z=nn),Bt.resetTextureUnits();let _t=z.fog,wt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,vt=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Qt.workingColorSpace,St=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ut=N.get(q.envMap||wt,St),Ht=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Kt=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ct=!!Q.morphAttributes.position,$t=!!Q.morphAttributes.normal,Ue=!!Q.morphAttributes.color,Me=On;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Me=E.toneMapping);let ve=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,sn=ve!==void 0?ve.length:0,At=Ot.get(q),dn=g.state.lights;if(ee===!0&&(vn===!0||A!==$)){let Ae=A===$&&q.id===W;nt.setState(q,A,Ae)}let ce=!1,$i=!1;q.version===At.__version?At.needsLights&&At.lightsStateVersion!==dn.state.version||J.isBatchedMesh&&At.batching===!1||!J.isBatchedMesh&&At.batching===!0||J.isBatchedMesh&&At.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&At.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&At.instancing===!1||!J.isInstancedMesh&&At.instancing===!0||J.isSkinnedMesh&&At.skinning===!1||!J.isSkinnedMesh&&At.skinning===!0||J.isInstancedMesh&&At.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&At.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&At.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&At.instancingMorph===!1&&J.morphTexture!==null||At.envMap!==Ut||q.fog===!0&&At.fog!==_t||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==nt.numPlanes||At.numIntersection!==nt.numIntersection)||At.vertexAlphas!==Ht||At.vertexTangents!==Kt||At.morphTargets!==Ct||At.morphNormals!==$t||At.morphColors!==Ue||At.morphTargetsCount!==sn||At.numLightProbeGrids!==ne(g.state.lightProbeGridArray)?ce=!0:(At.outputColorSpace!==vt||At.toneMapping!==Me)&&($i=!0):(ce=!0,At.__version=q.version);let rn=At.currentProgram;(ce===!0||$i===!0)&&(rn=$i===!0?yn(q,z,J,vt,Me):de(q,z,J),U&&q.isNodeMaterial&&U.onUpdateProgram(q,rn,At));let Br=!1,Ii=!1,Ki=!1,ae=rn.getUniforms(),$e=At.uniforms;if(ut.useProgram(rn.program)&&(Br=!0,Ii=!0,Ki=!0),q.id!==W&&(W=q.id,Ii=!0),Br||$!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ae.setValue(k,"projectionMatrix",A.projectionMatrix),ae.setValue(k,"viewMatrix",A.matrixWorldInverse);let Xe=ae.map.cameraPosition;Xe!==void 0&&Xe.setValue(k,hn.setFromMatrixPosition(A.matrixWorld)),re.logarithmicDepthBuffer&&ae.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ae.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Ii=!0,Ki=!0)}if(At.needsLights&&(dn.state.sunShadowMap.length>0&&ae.setValue(k,"sunShadowMap",dn.state.sunShadowMap,Bt),dn.state.directionalShadowMap.length>0&&ae.setValue(k,"directionalShadowMap",dn.state.directionalShadowMap,Bt),dn.state.spotShadowMap.length>0&&ae.setValue(k,"spotShadowMap",dn.state.spotShadowMap,Bt),dn.state.pointShadowMap.length>0&&ae.setValue(k,"pointShadowMap",dn.state.pointShadowMap,Bt)),J.isSkinnedMesh){ae.setOptional(k,J,"bindMatrix"),ae.setOptional(k,J,"bindMatrixInverse");let Ae=J.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ae.setValue(k,"boneTexture",Ae.boneTexture,Bt))}J.isBatchedMesh&&(ae.setOptional(k,J,"batchingTexture"),ae.setValue(k,"batchingTexture",J._matricesTexture,Bt),ae.setOptional(k,J,"batchingIdTexture"),ae.setValue(k,"batchingIdTexture",J._indirectTexture,Bt),ae.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&ae.setValue(k,"batchingColorTexture",J._colorsTexture,Bt));let zn=Q.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&O.update(J,Q,rn),(Ii||At.receiveShadow!==J.receiveShadow)&&(At.receiveShadow=J.receiveShadow,ae.setValue(k,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&($e.envMapIntensity.value=z.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=c0()),Ii){if(ae.setValue(k,"toneMappingExposure",E.toneMappingExposure),At.needsLights&&Lu($e,Ki),_t&&q.fog===!0&&ft.refreshFogUniforms($e,_t),ft.refreshMaterialUniforms($e,q,dt,Dt,g.state.transmissionRenderTarget[A.id]),At.needsLights&&At.numLightProbeGrids>0){let Ae=S,Xe=0;for(let ti of g.state.lightProbeGridArray)ti.texture!==null&&(Ae.textures[Xe]=ti.texture,Ae.min[Xe]=ti.boundingBox.min,Ae.max[Xe]=ti.boundingBox.max,Ae.resolution[Xe]=ti.resolution,Ae.intensity[Xe]=ti.intensity,Xe++);for(let ti in Ae)Ae[ti].length=Xe;$e.probesSH.value=Ae.textures,$e.probesMin.value=Ae.min,$e.probesMax.value=Ae.max,$e.probesResolution.value=Ae.resolution,$e.probesIntensity.value=Ae.intensity}Gs.upload(k,Ji(At),$e,Bt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Gs.upload(k,Ji(At),$e,Bt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ae.setValue(k,"center",J.center),ae.setValue(k,"modelViewMatrix",J.modelViewMatrix),ae.setValue(k,"normalMatrix",J.normalMatrix),ae.setValue(k,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){let Ae=q.uniformsGroups;for(let Xe=0,ti=Ae.length;Xe<ti;Xe++){let Sc=Ae[Xe];yt.update(Sc,rn),yt.bind(Sc,rn)}}return rn}function Lu(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Du(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,z,Q){let q=Ot.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ot.get(A.texture).__webglTexture=z,Ot.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let Q=Ot.get(A);Q.__webglFramebuffer=z,Q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Q=0){G=A,B=z,H=Q;let q=null,J=!1,_t=!1;if(A){let vt=Ot.get(A);if(vt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(k.FRAMEBUFFER,vt.__webglFramebuffer),rt.copy(A.viewport),mt.copy(A.scissor),It=A.scissorTest,ut.viewport(rt),ut.scissor(mt),ut.setScissorTest(It),W=-1;return}else if(vt.__webglFramebuffer===void 0)Bt.setupRenderTarget(A);else if(vt.__hasExternalTextures)Bt.rebindTextures(A,Ot.get(A.texture).__webglTexture,Ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ht=A.depthTexture;if(vt.__boundDepthTexture!==Ht){if(Ht!==null&&Ot.has(Ht)&&(A.width!==Ht.image.width||A.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(A)}}let St=A.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(_t=!0);let Ut=Ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ut[z])?q=Ut[z][Q]:q=Ut[z],J=!0):A.samples>0&&Bt.useMultisampledRTT(A)===!1?q=Ot.get(A).__webglMultisampledFramebuffer:Array.isArray(Ut)?q=Ut[Q]:q=Ut,rt.copy(A.viewport),mt.copy(A.scissor),It=A.scissorTest}else rt.copy(Ft).multiplyScalar(dt).round(),mt.copy(se).multiplyScalar(dt).round(),It=ge;if(Q!==0&&(q=C),ut.bindFramebuffer(k.FRAMEBUFFER,q)&&ut.drawBuffers(A,q),ut.viewport(rt),ut.scissor(mt),ut.setScissorTest(It),J){let vt=Ot.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,Q)}else if(_t){let vt=z;for(let St=0;St<A.textures.length;St++){let Ut=Ot.get(A.textures[St]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+St,Ut.__webglTexture,Q,vt)}}else if(A!==null&&Q!==0){let vt=Ot.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vt.__webglTexture,Q)}W=-1};function Mc(A){let z=Ot.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=re.textureFormatReadable(A.format),z.__typeReadable=re.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,Q,q,J,_t,wt,vt=0){if(!(A&&A.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt]),Array.isArray(St)&&(St=St[0]),St){let Ut=ut.getBoundFramebuffer(k.READ_FRAMEBUFFER);ut.bindFramebuffer(k.READ_FRAMEBUFFER,St);try{let Ht=A.textures[vt],Kt=Ht.format,Ct=Ht.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+vt);let $t=Mc(Ht);if($t.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-q&&Q>=0&&Q<=A.height-J&&k.readPixels(z,Q,q,J,ht.convert(Kt),ht.convert(Ct),_t)}finally{ut.bindFramebuffer(k.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(A,z,Q,q,J,_t,wt,vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt]),Array.isArray(St)&&(St=St[0]),St)if(z>=0&&z<=A.width-q&&Q>=0&&Q<=A.height-J){let Ut=ut.getBoundFramebuffer(k.READ_FRAMEBUFFER);ut.bindFramebuffer(k.READ_FRAMEBUFFER,St);let Ht=A.textures[vt],Kt=Ht.format,Ct=Ht.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+vt);let $t=Mc(Ht);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ue),k.bufferData(k.PIXEL_PACK_BUFFER,_t.byteLength,k.STREAM_READ),k.readPixels(z,Q,q,J,ht.convert(Kt),ht.convert(Ct),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(k.READ_FRAMEBUFFER,Ut);let Me=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ih(k,Me,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ue),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_t),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ue),k.deleteSync(Me),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Q=0){let q=Math.pow(2,-Q),J=Math.floor(A.image.width*q),_t=Math.floor(A.image.height*q),wt=z!==null?z.x:0,vt=z!==null?z.y:0;Bt.setTexture2D(A,0),ut.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,wt,vt,J,_t),ut.unbindTexture()},this.copyTextureToTexture=function(A,z,Q=null,q=null,J=0,_t=0){let wt,vt,St,Ut,Ht,Kt,Ct,$t,Ue,Me=A.isCompressedTexture?A.mipmaps[_t]:A.image;if(Q!==null)wt=Q.max.x-Q.min.x,vt=Q.max.y-Q.min.y,St=Q.isBox3?Q.max.z-Q.min.z:1,Ut=Q.min.x,Ht=Q.min.y,Kt=Q.isBox3?Q.min.z:0;else{let ae=Math.pow(2,-J);wt=Math.floor(A.width*ae),vt=Math.floor(A.height*ae),A.isDataArrayTexture?St=Me.depth:A.isData3DTexture?St=Math.floor(Me.depth*ae):St=1,Ut=0,Ht=0,Kt=0}q!==null?(Ct=q.x,$t=q.y,Ue=q.z):(Ct=0,$t=0,Ue=0);let ve=ht.convert(z.format),sn=ht.convert(z.type),At;z.isData3DTexture?(Bt.setTexture3D(z,0),At=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Bt.setTexture2DArray(z,0),At=k.TEXTURE_2D_ARRAY):(Bt.setTexture2D(z,0),At=k.TEXTURE_2D),ut.activeTexture(k.TEXTURE0),ut.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),ut.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ut.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let dn=ut.getParameter(k.UNPACK_ROW_LENGTH),ce=ut.getParameter(k.UNPACK_IMAGE_HEIGHT),$i=ut.getParameter(k.UNPACK_SKIP_PIXELS),rn=ut.getParameter(k.UNPACK_SKIP_ROWS),Br=ut.getParameter(k.UNPACK_SKIP_IMAGES);ut.pixelStorei(k.UNPACK_ROW_LENGTH,Me.width),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Me.height),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,Ut),ut.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,Kt);let Ii=A.isDataArrayTexture||A.isData3DTexture,Ki=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let ae=Ot.get(A),$e=Ot.get(z),zn=Ot.get(ae.__renderTarget),Ae=Ot.get($e.__renderTarget);ut.bindFramebuffer(k.READ_FRAMEBUFFER,zn.__webglFramebuffer),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Xe=0;Xe<St;Xe++)Ii&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(A).__webglTexture,J,Kt+Xe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(z).__webglTexture,_t,Ue+Xe)),k.blitFramebuffer(Ut,Ht,Ut+wt,Ht+vt,Ct,$t,Ct+wt,$t+vt,k.DEPTH_BUFFER_BIT,k.NEAREST);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Ot.has(A)){let ae=Ot.get(A),$e=Ot.get(z);ut.bindFramebuffer(k.READ_FRAMEBUFFER,I),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let zn=0;zn<St;zn++)Ii?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ae.__webglTexture,J,Kt+zn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ae.__webglTexture,J),Ki?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$e.__webglTexture,_t,Ue+zn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$e.__webglTexture,_t),J!==0?k.blitFramebuffer(Ut,Ht,Ut+wt,Ht+vt,Ct,$t,Ct+wt,$t+vt,k.COLOR_BUFFER_BIT,k.NEAREST):Ki?k.copyTexSubImage3D(At,_t,Ct,$t,Ue+zn,Ut,Ht,wt,vt):k.copyTexSubImage2D(At,_t,Ct,$t,Ut,Ht,wt,vt);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ki?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(At,_t,Ct,$t,Ue,wt,vt,St,ve,sn,Me.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(At,_t,Ct,$t,Ue,Me.width,Me.height,St,ve,Me.data):k.texSubImage3D(At,_t,Ct,$t,Ue,wt,vt,St,ve,sn,Me):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_t,Ct,$t,wt,vt,ve,sn,Me.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_t,Ct,$t,Me.width,Me.height,ve,Me.data):k.texSubImage2D(k.TEXTURE_2D,_t,Ct,$t,wt,vt,ve,sn,Me);ut.pixelStorei(k.UNPACK_ROW_LENGTH,dn),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ce),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,$i),ut.pixelStorei(k.UNPACK_SKIP_ROWS,rn),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,Br),_t===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(At),ut.unbindTexture()},this.initRenderTarget=function(A){Ot.get(A).__webglFramebuffer===void 0&&Bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Bt.setTextureCube(A,0):A.isData3DTexture?Bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Bt.setTexture2DArray(A,0):Bt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){B=0,H=0,G=null,ut.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var pu=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;qt.common+=`
`+pu;qt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var Z=(i=0,t=0,e=0)=>new Y(i,t,e),Yt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Zn=(i,t,e)=>i+(t-i)*e,h0={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},gu,Vo,xu,Yi=i=>{let t=gu[i],e={...t};for(let[n,[s,a,r]]of Object.entries(t.a))e[n]=new h0[s](Vo,xu+a,r);return e},Go=async i=>{let t=await fetch("assets/"+i);if(!t.ok)throw Error(i);return createImageBitmap(await t.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"})},Yn=async(i,{srgb:t=!0,repeat:e,flip:n=!1}={})=>{let s=new je(await Go(i));return s.flipY=n,t&&(s.colorSpace=Be),e&&(s.wrapS=s.wrapT=Ui,s.repeat.setScalar(e)),s.anisotropy=4,s.needsUpdate=!0,s};async function pc(i,t,e,n){let s=Object.assign(document.createElement("canvas"),{width:t,height:t}),a=s.getContext("2d",{willReadFrequently:!0}),r=new Uint8Array(t*t*4*i.length);i.forEach(([l,h,f],x)=>{a.setTransform(1,0,0,-1,0,t),a.drawImage(l,0,h,l.width,f,0,0,t,t),r.set(a.getImageData(0,0,t,t).data,x*t*t*4)});let o=new is(r,t,t,i.length);return o.wrapS=o.wrapT=Ui,o.minFilter=Ei,o.magFilter=Fe,o.generateMipmaps=!0,o.anisotropy=4,e&&(o.colorSpace=Be),o.needsUpdate=!0,o}var Ho=Z(Math.sin(-.84)*Math.cos(.62),Math.sin(.62),-Math.cos(-.84)*Math.cos(.62)),mu=`uniform highp sampler2DShadow uShade; uniform mat4 uSunM; uniform vec3 uSun,uHaze,uCam;
float lit(vec3 p){ vec4 q=uSunM*vec4(p,1.); vec3 s=q.xyz*.5+.5; if(s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.; return texture(uShade,vec3(s.xy,s.z-.0003)); }
vec3 air(vec3 c,vec3 p){ vec3 v=p-uCam; float d=length(v), a=1.-exp(-pow(d*.021,2.)-d*.006), g=pow(max(0.,dot(v/d,uSun)),6.); return mix(c,uHaze*(.92+vec3(.55,.32,.1)*g),a); }
vec3 day(vec3 alb,vec3 n,float s){ return alb*(vec3(5.2,3.3,1.85)*.62*max(0.,dot(n,uSun))*s+mix(vec3(.2,.16,.14),vec3(.56,.55,.63),n.y*.5+.5)+uHaze*.26*max(0.,dot(n,normalize(vec3(uSun.x,0.,uSun.z))))); }
`;async function _u(i,t,e){let n=(()=>{let G=0;return W=>W.then($=>(e(++G/19),$))})(),s=n(fetch("assets/shapes.bin").then(G=>{if(!G.ok)throw Error("shapes");return new Response(G.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})),a=Promise.all([...Array(11).keys()].map(G=>n(Go(`wall${G}.webp`)))),[r,o,l,h,f,x]=await Promise.all([n(Go("rough.webp")),n(Go("light.webp")),n(Yn("road.webp",{repeat:1})),n(Yn("sky.webp",{srgb:!1})),n(Yn("cars.webp")),n(Yn("paint.webp",{srgb:!1}))]);Vo=await s;let p=new DataView(Vo).getUint32(0,!0);gu=JSON.parse(new TextDecoder().decode(new Uint8Array(Vo,4,p))),xu=4+p+(4-p%4)%4;let v=Yi("env"),M=2048,R=new mn(M,M,{depthTexture:new Xn(M,M,Rn),minFilter:Se,magFilter:Se});R.depthTexture.compareFunction=Ir,R.depthTexture.minFilter=R.depthTexture.magFilter=Fe;let m=new cs(-27,27,19,-19,1,110);m.position.copy(Ho).multiplyScalar(55),m.lookAt(0,0,0),m.updateMatrixWorld(),m.updateProjectionMatrix();let c={uShade:{value:R.depthTexture},uSunM:{value:new Jt().multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse)},uSun:{value:Ho},uHaze:{value:Z(...v.haze)},uCam:{value:Z()},uT:{value:0}},_=await a,y=await pc(_.map(G=>[G,0,G.height]),1024,!0),S=await pc([...Array(11).keys()].map(G=>[r,G*512,512]),512,!1),b=await pc([...Array(11).keys()].map(G=>[o,G*512,512]),256,!0);for(let G of[y,S,b])i.initTexture(G),G.image.data=null;let g=new Ke({uniforms:{...c,uW:{value:y},uG:{value:S},uL:{value:b}},vertexShader:"attribute vec4 col; attribute vec3 nor; varying vec3 vP,vN,vC,vU; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*nor; vC=col.rgb*1.3; vU=vec3(uv,floor(col.a*255.+.5)); gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp sampler2DArray; precision highp sampler2DShadow; uniform sampler2DArray uW,uG,uL; varying vec3 vP,vN,vC,vU; ${mu}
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
}`}),u=new pn;t.add(u);let d=G=>(G.matrixAutoUpdate=!1,G.updateMatrix(),G),T=(G,W,$={})=>new Ke({side:$.side||hi,uniforms:{...c,...$.u},vertexShader:"uniform float uT; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; "+G,fragmentShader:`precision highp sampler2DShadow; precision highp sampler2DArray; uniform sampler2D uR,uM; uniform sampler2DArray uW; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; ${mu}
#include <common>
void main(){ vec3 c; ${W} gl_FragColor=vec4(air(c,vP),1.);
#include <colorspace_fragment>
}`});l.anisotropy=8;let E=new me(new qn(400,400).rotateX(-Math.PI/2),T("void main(){ vP=position; vN=vec3(0.,1.,0.); vC=vec4(1.); vU=vec2(position.x/8.,position.z/5.2)+vec2(.5,.5); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }","vec3 t=texture2D(uR,vU).rgb; c=day(t*.8,vec3(0.,1.,0.),lit(vP));",{u:{uR:{value:l}}}));E.frustumCulled=!1,u.add(d(E));let P=new me(new ls(1,48,32),new Ke({uniforms:{uS:{value:h}},side:Ye,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*300.,1.)); }",fragmentShader:"uniform sampler2D uS; varying vec3 d; void main(){ vec3 v=normalize(d); float u=atan(v.z,v.x)/6.2831853+.5, y=clamp((degrees(asin(v.y))+11.25)/101.25,.002,.998); gl_FragColor=vec4(textureGrad(uS,vec2(u,1.-y),vec2(0.),vec2(0.)).rgb,1.); }"}));P.frustumCulled=!1,P.renderOrder=1,u.add(P),h.wrapS=Ui,h.generateMipmaps=!1,h.minFilter=Fe;let U=new rs(v.px,v.w,v.h,Pn,In);U.mapping=ds,U.flipY=!1,U.minFilter=U.magFilter=Fe,U.needsUpdate=!0;{let G=v.w*4,W=new Uint16Array(v.px.length);for(let $=0;$<v.h;$++)W.set(v.px.subarray($*G,$*G+G),(v.h-1-$)*G);U.image.data=W}let C=new Ws(i);t.environment=C.fromEquirectangular(U).texture,t.environmentIntensity=.8;let I=new vr("#ffcf9c",5.2);I.position.copy(Ho).multiplyScalar(10),t.add(I);let F=new ss,B=new wn({side:Le,colorWrite:!1});F.overrideMaterial=B,F.matrixWorldAutoUpdate=!1;let H={U:c,mat:g,flat:T,cars:f,paint:x,wall:y,ground:0,solids:new Set,dirty:!0,light:I,sun:Ho,haze:c.uHaze.value,update(G,W){c.uT.value=G,c.uCam.value.copy(W)},shade(){if(!H.dirty)return;H.dirty=!1;let G=i.xr.enabled,W=i.getRenderTarget();i.xr.enabled=!1;let $=[...H.solids],rt=$.map(mt=>mt.parent);$.forEach(mt=>{mt.parent=F}),F.children=$,i.setRenderTarget(R),i.clear(),i.render(F,m),i.setRenderTarget(W),i.xr.enabled=G,$.forEach((mt,It)=>{mt.parent=rt[It]}),F.children=[]}};return H}async function vu(i){let t=Yi("arm"),e=Yi("hair"),n=await Yn("arm.webp"),s=await Yn("skin_n.webp",{srgb:!1,repeat:11}),a=[],r=(m,c,_)=>{let y=new Ce,S=g=>{let u=new Float32Array(g);if(c)for(let d=0;d<u.length;d+=3)u[d]*=-1;return new he(u,3)};y.setAttribute("position",S(m.pos)),y.setAttribute("normal",S(m.nor)),_?(y.setAttribute("pos2",S(m.pos2)),y.setAttribute("nor2",S(m.nor2)),y.setAttribute("uv",new he(m.uv,2))):y.setAttribute("color",new he(m.col,4,!0));let b=m.idx.slice();if(c)for(let g=0;g<b.length;g+=3)[b[g],b[g+1]]=[b[g+1],b[g]];return y.setIndex(new he(b,1)),y};for(let m of[!0,!1]){let c={uHand:{value:new Jt},uArm:{value:new Jt},uFist:{value:0}},_=(b,g)=>(b.onBeforeCompile=u=>{Object.assign(u.uniforms,c),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uHand,uArm; uniform float uFist; ${g?"attribute vec3 pos2,nor2;":"varying vec3 vRoot;"}`).replace("#include <beginnormal_vertex>",`float kw=smoothstep(-.03,.075,position.z); vec3 n0=${g?"mix(nor2,normal,uFist)":"normal"}; vec3 objectNormal=normalize(mix(mat3(uHand)*n0,mat3(uArm)*n0,kw));`).replace("#include <begin_vertex>",`vec3 p0=${g?"mix(pos2,position,uFist)":"position"}; vec3 transformed=mix((uHand*vec4(p0,1.)).xyz,(uArm*vec4(p0,1.)).xyz,kw);`),g||(u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <color_fragment>","diffuseColor.rgb*=vColor.rgb*vColor.rgb;"))},b.customProgramCacheKey=()=>"arm"+g,b),y=new me(r(t,m,!0),_(new ci({map:n,normalMap:s,normalScale:new Wt(1.3,1.3),color:"#5c5250",roughness:.62}),!0)),S=new me(r(e,m,!1),_(new ci({vertexColors:!0,roughness:.55,side:Le,envMapIntensity:.6}),!1));for(let b of[S,y])b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.visible=!1,i.add(b);a.push({left:m,side:m?-1:1,u:c,skin:y,hair:S,pos:Z(0,1,-.3),quat:new xe,fist:0,want:1,knuckle:Z(),last:Z(),vel:Z(),hist:[],elbow:Z(),wrist:Z(),on:!1,rest:0})}let o=Z(0,-.035,-.17),l=Z(0,-.03,-.25),h=Z(),f=new xe,x=Z(),p=Z(),v=Z(),M=Z(),R=new Mn;return{L:a,update(m,c,_,y){m.fist+=Yt(m.want-m.fist,-c*9,c*9),m.u.uFist.value=m.fist,m.wrist.copy(o).negate().applyQuaternion(m.quat).add(m.pos),m.u.uHand.value.compose(m.wrist,m.quat,Z(1,1,1)),h.set(0,0,1).applyQuaternion(m.quat),R.setFromQuaternion(y,"YXZ"),x.set(m.side*.26,-.42,.12).applyAxisAngle(Z(0,1,0),R.y).add(_).sub(m.wrist).normalize(),M.copy(h).multiplyScalar(.45).addScaledVector(x,.75).normalize(),v.set(0,1,0).applyQuaternion(m.quat),p.crossVectors(v,M).normalize(),v.crossVectors(M,p),m.u.uArm.value.makeBasis(p,v,M).setPosition(m.wrist),m.elbow.copy(m.wrist).addScaledVector(M,.56),m.last.copy(m.knuckle),m.knuckle.copy(l).applyQuaternion(m.quat).add(m.wrist),m.hist.push([m.knuckle.clone(),c]),m.hist.length>4&&m.hist.shift();let S=0;for(let b=1;b<m.hist.length;b++)S+=m.hist[b][1];S>0&&m.vel.copy(m.knuckle).sub(m.hist[0][0]).divideScalar(S),m.skin.visible=m.hair.visible=m.on}}}var mc={right:new xe().setFromRotationMatrix(new Jt().makeBasis(Z(0,0,1),Z(1,0,0),Z(0,1,0))),left:new xe().setFromRotationMatrix(new Jt().makeBasis(Z(0,0,-1),Z(-1,0,0),Z(0,1,0)))};var ue=(i,t)=>i+Math.random()*(t-i),pi=new qe,Wo=new Jt().makeScale(0,0,0);async function yu(i,t){let n=await Yn("boom.webp",{srgb:!1}),s=new qn(1,1),a=new yr;n.generateMipmaps=!1,n.minFilter=Fe,a.index=s.index,a.setAttribute("position",s.attributes.position);let r=new li(new Float32Array(336),4),o=new li(new Float32Array(336),4);for(let y of[r,o])y.setUsage(ps);a.setAttribute("iP",r),a.setAttribute("iD",o),a.instanceCount=0;let l=new me(a,new Ke({transparent:!0,depthWrite:!1,blending:Xa,blendSrc:qa,blendDst:Sr,uniforms:{uB:{value:n},...t.U},vertexShader:"attribute vec4 iP,iD; uniform vec3 uCam; varying vec2 u; varying vec4 k; varying vec3 vP; void main(){ vec3 f=normalize(uCam-iP.xyz), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); float c=cos(iD.y),s=sin(iD.y); vec2 p=mat2(c,s,-s,c)*position.xy; u=position.xy+.5; k=iD; vP=iP.xyz+(r*p.x+o*p.y)*iP.w; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`uniform sampler2D uB; uniform vec3 uHaze,uCam; varying vec2 u; varying vec4 k; varying vec3 vP;
#include <common>
vec4 fr(float i){ return texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+vec2(u.x,1.-u.y)*.96+.02)*.125); } void main(){ float i=floor(k.x); vec4 t=mix(fr(i),fr(min(63.,i+1.)),k.x-i); float a=t.a*k.z; if(a<.012) discard; float du=step(k.w,-.5); float g=t.g*max(0.,k.w); vec3 alb=mix(vec3(.03),vec3(.13,.12,.115),smoothstep(10.,50.,k.x)); alb=mix(alb,vec3(.36,.31,.26),du); vec3 c=alb*(vec3(5.2,2.9,1.3)*pow(t.r,1.3)*1.2+uHaze*(t.b*.9+.15)); c+=vec3(pow(g,1.5)*8.,pow(g,2.4)*3.2,pow(g,4.4)*1.2)+vec3(.9,.25,.04)*g*(1.-t.r)*1.2; float d=distance(vP,uCam); c=mix(c,uHaze,1.-exp(-d*.02)); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a,a); }`}));l.frustumCulled=!1,l.renderOrder=6,i.add(l);let h=[],f=(y,S,b)=>{let g=new as(S,b,y);g.frustumCulled=!1,g.instanceMatrix.setUsage(ps);for(let u=0;u<y;u++)g.setMatrixAt(u,Wo);return g.setColorAt(0,new Xt),i.add(g),{I:g,n:y,i:0,L:[]}},x=f(110,new ki(.3,1,1,4),new wn),p=(()=>{let y=new Ce;return y.setAttribute("position",new pe([-1,0,-.5,.2,.25,-.6,1,0,.1,.4,-.2,.6,-.7,.15,.5],3)),y.setIndex([0,1,4,1,3,4,1,2,3]),y.computeVertexNormals(),f(90,y,new ci({roughness:.5,metalness:.3,side:Le}))})(),v=f(48,new ki(.6,1,1,5),new wn({color:new Xt(9,6,2.2)})),M=new Xt,R=Z(0,1,0),m=Z(),c=(y,S,b,g,u,d)=>{let T=y.i++%y.n;y.L[T]={p:S.clone(),v:b,life:g,max:g,s:u,r:Z(ue(0,6),ue(0,6),ue(0,6)),w:Z(ue(-9,9),ue(-9,9),ue(-9,9))},y.I.setColorAt(T,M.set(d)),y.I.instanceColor&&(y.I.instanceColor.needsUpdate=!0)},_=(y,S,b,g,u,d,T={})=>{h.length>=84&&h.shift(),h.push({p:y.clone(),s0:S,s1:b,f0:g,f1:u,life:d,t:-(T.wait||0),v:T.v||Z(),r:ue(0,6.28),a:T.a??1,heat:T.heat??1})};return{cloud:_,bullets:v,OFF:Wo,boom(y,S=1,b=Z()){for(let g=0;g<4;g++)_(Z(ue(-1,1),ue(-.8,1),ue(-1,1)).multiplyScalar(.16*S).add(y),.22*S,ue(.5,.75)*S,1,44,ue(1,1.5),{v:b.clone().multiplyScalar(.12).add(Z(0,.25,0)),wait:g*.03});_(y,.35*S,.55*S,0,12,.22,{heat:1.15})},burst(y,S,b,g=26,u=1){for(let d=0;d<g;d++)m.set(ue(-1,1),ue(-.7,1),ue(-1,1)).normalize(),c(x,y,m.clone().multiplyScalar(ue(1,4.5)*u).addScaledVector(S,ue(.1,.7)),ue(.25,.8),ue(.0012,.0026),new Xt(9,4.5,1.4));if(b)for(let d=0;d<g*.7;d++)m.set(ue(-1,1),ue(-.5,1),ue(-1,1)),c(p,y,m.clone().multiplyScalar(ue(.4,2)*u).addScaledVector(S,ue(.1,.8)),ue(1.2,2.6),ue(.006,.024),b[d%b.length])},dust(y,S=1,b=Z(),g=0){_(y,.18*S,ue(.5,.75)*S,20,62,ue(1.5,2.6),{v:b.clone().multiplyScalar(.2).add(Z(ue(-.06,.06),ue(.02,.14),ue(-.06,.06))),heat:-1,a:.62,wait:g})},smoke(y,S,b=1){_(y,.1*b,.34*b,18,60,1.6,{v:S.clone().multiplyScalar(.1).add(Z(0,.12,0)),heat:0,a:.75})},update(y,S){for(let g=h.length-1;g>=0;g--){let u=h[g];if(u.t+=y/u.life,u.t>=1){h.splice(g,1);continue}u.p.addScaledVector(u.v,y),u.z=u.p.distanceToSquared(S)}let b=h.filter(g=>g.t>=0).sort((g,u)=>u.z-g.z);b.forEach((g,u)=>{let d=1-(1-g.t)**2.2,T=Zn(g.s0,g.s1,d),E=Yt((Math.sqrt(g.z)-T*.5)*5,.12,1);r.setXYZW(u,g.p.x,g.p.y,g.p.z,T),o.setXYZW(u,Zn(g.f0,g.f1,g.t),g.r,g.a*E*Yt((1-g.t)*4),g.heat)}),a.instanceCount=b.length,r.needsUpdate=o.needsUpdate=!0,x.L.forEach((g,u)=>{if(g.life<=0)return;if(g.life-=y,g.life<=0)return x.I.setMatrixAt(u,Wo);g.v.y-=5*y,g.v.multiplyScalar(1-y*1.6),g.p.addScaledVector(g.v,y);let d=g.v.length();pi.position.copy(g.p),pi.quaternion.setFromUnitVectors(R,m.copy(g.v).divideScalar(d||1));let T=g.s*g.life/g.max;pi.scale.set(T,.006+d*.016,T),pi.updateMatrix(),x.I.setMatrixAt(u,pi.matrix)}),x.I.instanceMatrix.needsUpdate=!0,p.L.forEach((g,u)=>{if(!(g.life<=0)){if(g.life-=y,g.life<=0)return p.I.setMatrixAt(u,Wo);g.v.y-=4*y,g.v.multiplyScalar(1-y*.8),g.p.addScaledVector(g.v,y),pi.position.copy(g.p),pi.rotation.set(g.r.x+=g.w.x*y,g.r.y+=g.w.y*y,g.r.z+=g.w.z*y),pi.scale.setScalar(g.s*Math.min(1,g.life*3)),pi.updateMatrix(),p.I.setMatrixAt(u,pi.matrix)}}),p.I.instanceMatrix.needsUpdate=!0}}}var Pt,bn,Ys={},qo,Mu=["boom1","boom2","heli","plane","shot"],u0=Promise.all(Mu.map(i=>fetch(`assets/${i}.mp3`).then(t=>t.arrayBuffer()).catch(()=>null))),Bn=(i,t=1.4)=>{let e=Pt.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1,e.connect(bn),e.move=n=>{e.positionX.value=n.x,e.positionY.value=n.y,e.positionZ.value=n.z},e.move(i),e},tn=(i,t,e,n,s,a="lowpass",r=0)=>{let o=Pt.currentTime+r,l=Pt.createBufferSource(),h=Pt.createBiquadFilter(),f=Pt.createGain();l.buffer=qo,h.type=a,h.frequency.setValueAtTime(t,o),h.frequency.exponentialRampToValueAtTime(e,o+n),f.gain.setValueAtTime(s,o),f.gain.exponentialRampToValueAtTime(.001,o+n),l.connect(h).connect(f).connect(i),l.start(o,Math.random()),l.stop(o+n)},gn=(i,t,e,n,s,a="sine",r=0)=>{let o=Pt.currentTime+r,l=Pt.createOscillator(),h=Pt.createGain();l.type=a,l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(e,o+n),h.gain.setValueAtTime(s,o),h.gain.exponentialRampToValueAtTime(.001,o+n),l.connect(h).connect(i),l.start(o),l.stop(o+n)},Xo=(i,t,e,n=1,s=0)=>{if(!Ys[i])return;let a=Pt.createBufferSource(),r=Pt.createGain();a.buffer=Ys[i],a.playbackRate.value=n,r.gain.value=e,a.connect(r).connect(t),a.start(Pt.currentTime+s)},Lt={async start(){if(Pt)return Pt.resume();Pt=new AudioContext;let i=Pt.createDynamicsCompressor();bn=Pt.createGain(),bn.gain.value=.9,bn.connect(i).connect(Pt.destination),qo=Pt.createBuffer(1,Pt.sampleRate*3,Pt.sampleRate);let t=qo.getChannelData(0);for(let o=0;o<t.length;o++)t[o]=Math.random()*2-1;let e=Pt.createBufferSource(),n=Pt.createBiquadFilter(),s=Pt.createGain(),a=Pt.createOscillator(),r=Pt.createGain();e.buffer=qo,e.loop=!0,n.type="bandpass",n.frequency.value=330,n.Q.value=.5,s.gain.value=.07,a.frequency.value=.13,r.gain.value=.03,a.connect(r).connect(s.gain),e.connect(n).connect(s).connect(bn),e.start(),a.start(),(await u0).forEach((o,l)=>o&&Pt.decodeAudioData(o).then(h=>Ys[Mu[l]]=h,()=>{}))},ears(i,t,e){if(!Pt)return;let n=Pt.listener;n.positionX?(n.positionX.value=i.x,n.positionY.value=i.y,n.positionZ.value=i.z,n.forwardX.value=t.x,n.forwardY.value=t.y,n.forwardZ.value=t.z,n.upX.value=e.x,n.upY.value=e.y,n.upZ.value=e.z):(n.setPosition(i.x,i.y,i.z),n.setOrientation(t.x,t.y,t.z,e.x,e.y,e.z))},engine(i,t){if(!Pt||!Ys[i])return null;let e=Bn(t,1.1),n=Pt.createBufferSource(),s=Pt.createGain();return n.buffer=Ys[i],n.loop=!0,n.playbackRate.value=i==="plane"?1.15+Math.random()*.2:1,s.gain.value=.55,n.connect(s).connect(e),n.start(0,Math.random()*Ys[i].duration),{move:(a,r)=>{e.move(a),r&&(n.playbackRate.value=r)},stop:()=>{s.gain.setTargetAtTime(0,Pt.currentTime,.05),n.stop(Pt.currentTime+.3),setTimeout(()=>e.disconnect(),500)}}},smash(i,t=1){if(!Pt)return;let e=Bn(i,3);gn(e,150,34,.28,1.3*t),tn(e,5200,300,.3,.9*t);for(let n of[412,633,1120,1730])gn(e,n*(1+Math.random()*.1),n*.92,.25+Math.random()*.3,.13*t,"triangle",.01);Xo("boom1",e,.95*t,1.05,.03)},bump(i){if(!Pt)return;let t=Bn(i,2);gn(t,120,50,.14,.7),tn(t,1800,300,.12,.4)},clang(i){if(!Pt)return;let t=Bn(i,1.5);gn(t,900+Math.random()*500,500,.09,.25,"triangle"),tn(t,4e3,1200,.05,.3,"highpass")},hurt(){Pt&&(gn(bn,95,42,.3,.8),tn(bn,700,90,.25,.6))},fall(i,t){Pt&&Xo("boom2",Bn(i,9),1,.85,t)},gun(i){Pt&&Xo("shot",Bn(i,2.2),.5,.95+Math.random()*.15)},woosh(i){Pt&&tn(Bn(i,1),400,1400,.16,.25,"bandpass")},howl(){if(!Pt)return;let i=Pt.currentTime,t=Pt.createBiquadFilter(),e=Pt.createGain(),n=Pt.createWaveShaper(),s=new Float32Array(256);for(let a=0;a<256;a++)s[a]=Math.tanh((a/128-1)*5);n.curve=s,t.type="lowpass",t.Q.value=3,t.frequency.setValueAtTime(300,i),t.frequency.linearRampToValueAtTime(1150,i+.35),t.frequency.linearRampToValueAtTime(240,i+1.7),e.gain.setValueAtTime(.001,i),e.gain.linearRampToValueAtTime(.75,i+.15),e.gain.setValueAtTime(.75,i+.9),e.gain.exponentialRampToValueAtTime(.001,i+1.9),n.connect(t).connect(e).connect(bn);for(let a of[1,1.51,2.02]){let r=Pt.createOscillator(),o=Pt.createOscillator(),l=Pt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(62*a,i),r.frequency.linearRampToValueAtTime(104*a,i+.35),r.frequency.linearRampToValueAtTime(48*a,i+1.8),o.frequency.value=23+a*5,l.gain.value=14*a,o.connect(l).connect(r.frequency),r.connect(n),r.start(i),o.start(i),r.stop(i+1.9),o.stop(i+1.9)}tn(bn,900,200,1.6,.5,"bandpass")},chest(){Pt&&(gn(bn,120,52,.16,.9),tn(bn,500,90,.08,.4))},cannon(i){if(!Pt)return;let t=Bn(i,3);Xo("boom2",t,1,1.5),gn(t,130,34,.3,1),tn(t,3e3,200,.25,.7)},good(){Pt&&[392,523,659,784].forEach((i,t)=>gn(bn,i,i,.35,.22,"triangle",t*.09))},step(i,t=1){if(!Pt)return;let e=Bn(i,2);gn(e,62,30,.3,.9*t),tn(e,380,60,.22,.5*t)},crunch(i,t=1){if(!Pt)return;let e=Bn(i,1.6);tn(e,3400,500,.16,.7*t);for(let n of[310,520,870,1390])gn(e,n*(1+Math.random()*.3),n*.55,.1+Math.random()*.16,.16*t,"square",Math.random()*.05);gn(e,110,45,.16,.7*t),tn(e,7e3,5200,.3,.16*t,"highpass",.04)},wall(i,t=1){if(!Pt)return;let e=Bn(i,2.2);gn(e,92,30,.34,1.2*t),tn(e,2400,160,.5,.9*t),tn(e,900,90,1.1,.5*t,"lowpass",.1);for(let n=0;n<6;n++)tn(e,1900+Math.random()*2500,500,.05,.35*t,"bandpass",.15+Math.random()*.8);tn(e,8e3,6e3,.35,.14*t,"highpass",.03)},roar(i,t=1){if(!Pt)return;let e=Bn(i,5);tn(e,260,60,3.4,1.5*t),tn(e,1300,140,2.6,.55*t),gn(e,44,24,2.6,1.1*t)},drum(){if(Pt)for(let i=0;i<4;i++)gn(bn,105,44,.22,.8,"sine",i*.17)},end(){Pt&&gn(bn,220,55,1.2,.5,"triangle")}};var ze=(i,t)=>i+Math.random()*(t-i),Zs=Z(0,1,0),d0=new xe,Jn=Z(),cn=Z(),Su=new Jt,bu=(i,t,e)=>{Su.lookAt(Z(),t,Zs),i.quaternion.setFromRotationMatrix(Su).multiply(d0.setFromAxisAngle(Z(0,0,1),e))},f0={plane:[[Z(0,.01,-.02),Z(.05,.06,.3)],[Z(0,.015,-.155),Z(.36,.07,.07)]],heli:[[Z(0,.1,0),Z(.09,.1,.22)],[Z(0,.11,.35),Z(.04,.06,.2)],[Z(0,.2,.01),Z(.3,.02,.3)]]},p0={plane:["#c9a93a","#2c6ea0","#b8b4a8","#3c3834"],heli:["#4a5320","#77786e","#23251f"]};async function Eu(i,t,e,n){let s={},a={},r={plane:["body","tail","wing"],heli:["body","tail"]};for(let c of["plane","heli"]){a[c]=new ci({map:await Yn(c+".webp"),roughness:c==="plane"?.42:.7,metalness:.08,side:Le});for(let _ of r[c]){let y=Yi(`${c}_${_}`),S=new Ce;S.setAttribute("position",new he(y.pos,3)),S.setAttribute("normal",new he(y.nor,3)),S.setAttribute("uv",new he(y.uv,2)),S.setIndex(new he(y.idx,1)),S.computeBoundingBox();let b=S.boundingBox.getCenter(Z());S.translate(-b.x,-b.y,-b.z),s[c+_]=[S,b]}}let o=(c,_,y)=>{let S=Object.assign(document.createElement("canvas"),{width:128,height:128}),b=S.getContext("2d");b.translate(64,64);for(let u=0;u<120;u++)b.fillStyle=`rgba(${_},${.12+.3*Math.abs(Math.cos(u/120*Math.PI*y))**10})`,b.beginPath(),b.moveTo(0,0),b.arc(0,0,63,u/120*6.2832,(u+1.1)/120*6.2832),b.fill();let g=new os(S);return g.colorSpace=Be,[new mr(c,28),new wn({map:g,transparent:!0,depthWrite:!1,side:Le,color:"#9a8878"})]},l=o(.098,"60,45,34",2),h=o(.49,"30,30,30",2),f=[],x=[],p=[],v=[],M={L:f,wrecks:x,bul:p,flying:v},R=c=>{let _=new pn;_.userData.parts=r[c].map(S=>{let[b,g]=s[c+S],u=new me(b,a[c]);return u.position.copy(g),u.name=S,_.add(u),u});let y=new me(...c==="plane"?l:h);return c==="plane"?y.position.set(0,.009,-.246):(y.rotation.x=-Math.PI/2,y.position.set(0,.2,.015)),y.renderOrder=4,_.add(y),_.userData.spin=y,_},m=(c,_,y)=>{let S=Z(0,c.kind==="plane"?.04:.02,-.26).applyQuaternion(c.g.quaternion).add(c.p),b=_.clone().sub(S).normalize().multiplyScalar(y);p.push({p:S,v:b,life:5,who:c}),Lt.gun(S),t.cloud(S,.05,.1,2,10,.08)};return Object.assign(M,{clear(){for(let c of f)i.remove(c.g),c.snd?.stop();f.length=0,p.length=0;for(let c of v)i.remove(c.g);v.length=0},shell(c,_,y,S=0){p.push({p:c.clone(),v:_.clone(),life:7,big:!0,who:y,g:S,s:0})},grab(c,_){let y=-1,S=_;if(f.forEach((g,u)=>{let d=g.p.distanceTo(c);d<S&&(S=d,y=u)}),y<0)return null;let b=f[y];return f.splice(y,1),b.snd?.stop(),b},hurl(c,_){c.v.copy(_),c.t=0,c.ax=Z(ze(-1,1),ze(-1,1),ze(-1,1)).normalize(),v.push(c)},add(c,_,y,S=0){let b=-S+ze(-.9,.9),g=R(c),u={kind:c,g,p:Z(Math.sin(b)*24+y.x,ze(3.6,5),-Math.cos(b)*24+y.z),v:Z(),roll:0,t:0,mode:"come",side:Math.random()<.5?-1:1,next:ze(1,2),gone:0,hp:1,wave:_,passes:0,shy:0};return u.goal=Z(),u.v.copy(y).sub(u.p).normalize().multiplyScalar(5),f.push(u),i.add(g),u.snd=Lt.engine(c,u.p),this.aim(u,y),u},aim(c,_){let y=Jn.copy(c.p).sub(_).setY(0).normalize(),S=cn.crossVectors(y,Zs);if(c.goal.copy(_).addScaledVector(y,c.kind==="plane"?.5:.84).addScaledVector(S,c.side*(c.kind==="plane"?ze(.42,.6):ze(0,.3))),c.goal.y=_.y+(c.kind==="plane"?ze(-.32,.08):ze(-.42,-.2)),c.goal.y=Math.max(.75,c.goal.y),c.off=(c.off||Z()).copy(c.goal).sub(_),c.kind==="heli"||n.solid(c.goal,.3)){let b=-1;for(let g=0;g<10;g++){let u=Math.random()*6.283,d=c.kind==="plane"?.7:.92;cn.set(Math.sin(u)*d,c.off.y,-Math.cos(u)*d);let T=!n.solid(Jn.copy(_).add(cn),.3),E=(T?2:0)+cn.dot(y)*.8+Math.random()*.3;E>b&&(b=E,c.off.copy(cn))}}},update(c,_,y,S,b){for(let u=f.length-1;u>=0;u--){let d=f[u],T=d.p.distanceTo(y),E=1+Math.min(1,d.wave*.07);d.t+=c,d.shy-=c,d.goal.copy(y).add(d.off);let P=Jn,U;if(d.kind==="plane"){if(d.mode==="come"){U=Zn(1.5,5,Yt((T-1.2)/6))*(T<2?1:E),P.copy(d.goal);let I=Math.hypot(d.goal.x-d.p.x,d.goal.z-d.p.z);P.y=Zn(d.goal.y,3.3,Yt((I-1.1)/2.6)),P.sub(d.p);let F=P.dot(d.v);(P.length()<.16||T<1.4&&F<0)&&(d.mode="pass",d.out=d.v.clone().normalize(),d.passT=0,Lt.woosh(d.p)),P.normalize().multiplyScalar(U)}else{d.passT+=c;let I=d.out;if(U=Zn(1.9,9,Yt((d.passT-.35)/1.5)),P.copy(I).setY(.75+(d.p.y>3.6?-.7:0)).normalize().multiplyScalar(U),d.passT>3.2){if(d.out.applyAxisAngle(Zs,c*1.5*d.side),T>15){if(d.passes++,d.passes>2){this.drop(u),b.away(d);continue}d.mode="come",d.side*=-1,this.aim(d,y)}T>34&&(d.mode="come",this.aim(d,y))}}d.v.lerp(P,1-Math.exp(-c*(T<3?7:2.2)));let C=cn.copy(d.v).cross(P).y;d.roll+=(Yt(C*.12+(d.mode==="pass"&&d.passT<.7?d.side*.45:0),-.9,.9)-d.roll)*Math.min(1,c*3),d.p.addScaledVector(d.v,c),bu(d.g,d.v,d.roll)}else{let C=d.mode==="come"?2.6:0;if(d.mode==="come")P.copy(d.p).sub(y).setY(0).normalize().multiplyScalar(C).add(y),P.y=(T>4.5?3.3:2.5)+Math.sin(_+d.side)*.15,d.hover=(d.hover||0)+(T<3.6?c:0),d.hover>2.2&&(d.mode="near",d.nearT=0,this.aim(d,y));else if(d.mode==="near")P.copy(d.goal),Math.hypot(d.goal.x-d.p.x,d.goal.z-d.p.z)>.7&&(P.y=2.3),P.x+=Math.sin(_*1.7+d.side)*.08,P.y+=Math.sin(_*2.3)*.05,d.nearT+=c,d.nearT>5&&(d.mode="back",d.backT=0,d.passes++,d.passes>2&&(d.leave=!0));else{if(P.copy(d.p).sub(y).setY(0).normalize().multiplyScalar(d.leave?40:2.6).add(y),P.y=d.leave?7:2.6,d.backT+=c,d.leave&&T>24){this.drop(u),b.away(d);continue}!d.leave&&d.backT>2&&(d.mode="come",d.hover=1.4)}P.sub(d.p);let I=P.length();P.multiplyScalar(Math.min(d.mode==="near"?1.7:4.5,I*1.4)/(I||1)),d.shy>0&&P.copy(d.v),d.v.lerp(P,1-Math.exp(-c*2.4)),d.p.addScaledVector(d.v,c),cn.copy(y).sub(d.p).setY(0).normalize(),d.mode==="near"&&cn.applyAxisAngle(Zs,d.side*.9),d.leave&&cn.copy(d.v).setY(0);let F=d.fw||=cn.clone();F.lerp(cn,1-Math.exp(-c*2.5)).normalize(),bu(d.g,F,Yt(-d.v.dot(Jn.crossVectors(F,Zs))*.12,-.4,.4)),d.g.rotateX(Yt(-d.v.dot(F)*.05,-.35,.35))}if(d.g.position.copy(d.p),d.g.userData.spin.rotateZ(c*27),d.snd?.move(d.p,d.kind==="plane"?1.2-Yt(d.v.dot(Jn.copy(d.p).sub(y).normalize())*.02,-.2,.2):0),d.p.y<4.6&&n.solid(d.p,.1)){b.into(d),this.smash(u,d.p.clone(),d.v.clone(),b,null);continue}if(d.next-=c,d.next<0&&(d.kind==="plane"&&d.mode==="come"&&T>2.4&&T<6.5||d.kind==="heli"&&d.mode==="come"&&T<4)){d.burst=(d.burst||0)+1,d.next=d.burst%3?.16:ze(2.4,3.6)/E;let C=.16+.5/(1+d.wave*.25);m(d,Jn.copy(y).add(cn.set(ze(-C,C),ze(-C-.2,C*.6),ze(-C,C))),4.6)}if(d.shy<=0&&T<2.2)for(let C of S){if(!C.on||C.rest>0)continue;let I=4,F=null;for(let G=1;G<=I&&!F;G++){let W=Jn.copy(C.last).lerp(C.knuckle,G/I),$=d.g.worldToLocal(cn.copy(W));for(let[rt,mt]of f0[d.kind]){let It=Math.max(0,Math.abs($.x-rt.x)-mt.x),K=Math.max(0,Math.abs($.y-rt.y)-mt.y),gt=Math.max(0,Math.abs($.z-rt.z)-mt.z);if(It*It+K*K+gt*gt<.0095){F=W.clone();break}}}if(!F)continue;let B=C.vel.length(),H=Jn.copy(C.vel).sub(d.v).length();if(B>1.15||B>.6&&H>2.4){C.rest=.12,this.smash(u,F,C.vel,b,C);break}d.shy=.45,C.rest=.2,d.v.addScaledVector(C.vel,.9).addScaledVector(Jn.copy(d.p).sub(y).normalize(),.8),Lt.bump(F),t.burst(F,C.vel,null,6,.5),b.touch(C);break}}let g=0;for(let u=p.length-1;u>=0;u--){let d=p[u],T=Jn.copy(d.p);d.life-=c,d.g&&(d.v.y-=d.g*c),d.p.addScaledVector(d.v,c),d.big&&(d.s-=c)<0&&(d.s=.09,t.smoke(d.p,d.v,.55));let E=d.life<0||d.p.y<.03||!!n.solid(d.p);d.big&&(d.back&&b.strike(d.p))&&(E=!0),d.big&&E&&b.shell(d.p,d);for(let P of S)if(P.on&&!E&&!d.back)for(let[U,C,I]of[[P.wrist,P.knuckle,.12],[P.wrist,P.elbow,.11]]){let F=cn.copy(C).sub(U),B=Yt(d.p.clone().sub(U).dot(F)/F.lengthSq());if(d.p.distanceTo(F.multiplyScalar(B).add(U))<I+(d.big?.13:.06)){if(d.big&&P.vel.length()>.9){d.back=!0,d.g=0,d.life=5;let H=d.who&&!d.who.gone?d.who.p.clone().sub(d.p):P.vel.clone();d.v.copy(H.normalize().multiplyScalar(7)),b.parry(P,d);break}E=!0,d.big&&b.shell(d.p,d),t.burst(d.p,d.v.clone().multiplyScalar(-.15),null,7,.6),Lt.clang(d.p),b.block(P);break}}if(!E&&!d.back){let P=cn.copy(y);P.y-=.12;let U=d.p.clone().sub(T),C=Yt(P.clone().sub(T).dot(U)/(U.lengthSq()||1));T.clone().addScaledVector(U,C).distanceTo(P)<.3&&(E=!0,b.hurt(d))}if(E){p.splice(u,1);continue}if(g<t.bullets.n){let P=M.o||=new qe;P.position.copy(d.p),P.quaternion.setFromUnitVectors(Zs,cn.copy(d.v).normalize()),d.big?P.scale.set(.022,.12,.022):P.scale.set(.006,.22,.006),P.updateMatrix(),t.bullets.I.setMatrixAt(g++,P.matrix)}}for(let u=g;u<(M.was||0);u++)t.bullets.I.setMatrixAt(u,t.OFF);M.was=g,t.bullets.I.instanceMatrix.needsUpdate=!0;for(let u=v.length-1;u>=0;u--){let d=v[u];d.t+=c,d.v.y-=2.6*c,d.p.addScaledVector(d.v,c),d.g.position.copy(d.p),d.g.rotateOnAxis(d.ax,c*4),(n.solid(d.p,.1)||d.p.y<.06||d.t>6)&&(i.remove(d.g),v.splice(u,1),b.crashed(d))}for(let u=x.length-1;u>=0;u--){let d=x[u];d.t+=c,d.v.y-=2.8*c,d.main&&d.t>.12&&!d.bang&&n.solid(d.m.position,.12)&&(d.bang=1,b.wreck(d.m.position,d.v),d.v.multiplyScalar(.35)),d.m.position.addScaledVector(d.v,c),d.m.rotateOnAxis(d.ax,d.w*c),d.s-=c,d.s<0&&d.t<2.2&&(d.s=d.main?.07:.13,t.smoke(d.m.position,d.v,d.main?1.1:.7)),(!d.main&&d.t>3||d.m.position.y<.08)&&(d.main&&(t.boom(d.m.position,1.5),Lt.fall(d.m.position,0),b.wreck(d.m.position,d.v)),i.remove(d.m),x.splice(u,1))}},drop(c){let _=f[c];i.remove(_.g),_.snd?.stop(),f.splice(c,1)},smash(c,_,y,S,b){let g=f[c],u=g.g,d=y.clone().clampLength(1.5,7);u.updateMatrixWorld(!0);for(let T of u.userData.parts){i.attach(T);let E=T.name==="body"?1:1.25;x.push({m:T,main:T.name==="body",v:g.v.clone().multiplyScalar(.35).addScaledVector(d,E*.75).add(Z(ze(-.8,.8),ze(.6,1.7),ze(-.8,.8))),ax:Z(ze(-1,1),ze(-1,1),ze(-1,1)).normalize(),w:ze(4,10),t:0,s:0})}t.boom(Jn.copy(_).addScaledVector(d,.05).clone(),.85,d.clone()),t.burst(_,d,p0[g.kind],34,1),Lt.smash(_),this.drop(c),S.kill(g,b,y.length())}}),M}var te=.41333,ie=.24,$n=8,Kn=5.2,mi=5,Ai=7,xn=mi*$n/2,_n=Ai*Kn/2,m0=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Js=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},xc=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Tu=[[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],Ur=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.k=0}quad(t,e,n,s,a,r=1){for(let o=0;o<4;o++){let l=t[o],h=r*(.55+.45*Yt(l[1]/1.1));this.p.push(l[0],l[1],l[2]),this.n.push(e[0]*127,e[1]*127,e[2]*127,0),this.u.push(n[o*2],n[o*2+1]),this.c.push(Yt(s[0]*h/1.3)*255,Yt(s[1]*h/1.3)*255,Yt(s[2]*h/1.3)*255,a)}this.k++}box(t,e,n,s,a,r,o,l,h=.6,f=!1){let x=[t,s],p=[e,a],v=[n,r];xc.forEach((M,R)=>{if(R===3&&!f)return;let m=Tu[R].map(_=>[x[_[0]],p[_[1]],v[_[2]]]),c=m.flatMap(_=>M[0]?[_[2]/h,_[1]/h]:M[1]?[_[0]/h,_[2]/h]:[_[0]/h,_[1]/h]);this.quad(m,M,c,o,l)})}geo(){let t=new Ce;t.setAttribute("position",new he(new Float32Array(this.p),3)),t.setAttribute("nor",new he(new Int8Array(this.n),4,!0)),t.setAttribute("uv",new he(new Float32Array(this.u),2)),t.setAttribute("col",new he(new Uint8Array(this.c),4,!0));let e=new(this.k*4>65535?Uint32Array:Uint16Array)(this.k*6);for(let n=0;n<this.k;n++){let s=n*4,a=n*6;e[a]=s,e[a+1]=s+1,e[a+2]=s+2,e[a+3]=s,e[a+4]=s+2,e[a+5]=s+3}return t.setIndex(new he(e,1)),t.computeBoundingSphere(),t}},g0=20,x0=21,wi=(i,t,e,n)=>t>=0&&e>=0&&n>=0&&t<i.nx&&e<i.ny&&n<i.nz&&i.cells[t+i.nx*(n+i.nz*e)]===1;function gc(i,t,e){let{x:n,z:s,nx:a,ny:r,nz:o,l,col:h,a:f,s:x,row:p}=t,v=n+a*te,M=s+o*te,R=r*ie,m=t.y0||0,c=l>4?[.42,.44,.46]:[h[0]*.95,h[1]*.9,h[2]*.8],_=(b,g)=>[f,x,f+b/4,x,f+b/4,x+g/8,f,x+g/8],y=(b,g)=>[b/4,p/4+.004,(b+g)/4,p/4+.004,(b+g)/4,p/4+.246,b/4,p/4+.246];if(!t.hurt){let b=[[[n,M],[v,M],[0,0,1],a],[[v,s],[n,s],[0,0,-1],a],[[v,M],[v,s],[1,0,0],o],[[n,s],[n,M],[-1,0,0],o]];for(let[E,P,U,C]of b){i.quad([[E[0],0,E[1]],[P[0],0,P[1]],[P[0],ie,P[1]],[E[0],ie,E[1]]],U,y(f*4,C),[1,1,1],9,1.4);let I=Math.min(r,6);if(i.quad([[E[0],ie,E[1]],[P[0],ie,P[1]],[P[0],I*ie,P[1]],[E[0],I*ie,E[1]]],U,_(C,I-1),h,l),r>I){let F=_(C,r-I),B=(I-1)/8;for(let H of[1,3,5,7])F[H]+=B;i.quad([[E[0],I*ie,E[1]],[P[0],I*ie,P[1]],[P[0],R,P[1]],[E[0],R,E[1]]],U,F,h,l)}}i.quad([[n,R,M],[v,R,M],[v,R,s],[n,R,s]],[0,1,0],[n,M,v,M,v,s,n,s],[.8,.78,.75],7);let g=.03,u=.055,d=.035,T=R-.05;if(i.box(n-g,T,M-d,v+g,R+u,M+g,c,8,.6,!0),i.box(n-g,T,s-g,v+g,R+u,s+d,c,8,.6,!0),i.box(n-g,T,s+d,n+d,R+u,M-d,c,8,.6,!0),i.box(v-d,T,s+d,v+g,R+u,M-d,c,8,.6,!0),e)return;l<5&&(i.box(n-.018,ie-.012,s-.018,v+.018,ie+.02,M+.018,c,8,.6,!0),r>5&&i.box(n-.012,ie*(r-1)-.01,s-.012,v+.012,ie*(r-1)+.012,M+.012,c,8,.6,!0));for(let[E,P,U,C,I]of t.junk)i.box(E,R,P,E+U,R+I,P+C,[.62,.6,.56],8);if(t.fire&&l<5)for(let E=1;E<r-1;E++){let P=t.fire,U=t.front>0?M:s,C=t.front,I=.2,F=E*ie+.01,B=.075,H=[.1,.09,.085];i.box(P,F,Math.min(U,U+C*B),P+I,F+.008,Math.max(U,U+C*B),H,8,.6,!0);let G=U+C*B;i.box(P,F+.05,Math.min(G,G-C*.005),P+I,F+.056,Math.max(G,G-C*.005),H,8);for(let W=0;W<=4;W++)i.box(P+W*I/4-.002,F,Math.min(G,G-C*.004),P+W*I/4+.002,F+.055,Math.max(G,G-C*.004),H,8);if(E<r-2){let W=P+.03,$=P+I-.03,[rt,mt]=E%2?[W,$]:[$,W],It=U+C*.03,K=U+C*.055;i.quad([[rt,F,It],[rt,F,K],[mt,F+ie,K],[mt,F+ie,It]],[0,1,0],[0,0,.1,0,.1,.1,0,.1],H,8),i.quad([[rt,F,K],[rt,F,It],[mt,F+ie,It],[mt,F+ie,K]],[0,-1,0],[0,0,.1,0,.1,.1,0,.1],H,8)}}return}let S=(b,g,u)=>{let d=0;for(let C=0;C<8;C++){let I=b-(C&1),F=g-(C>>1&1),B=u-(C>>2);if(I>=0&&F>=0&&B>=0&&I<a&&F<r&&B<o&&!wi(t,I,F,B)){d=1;break}}let T=n+b*te,E=m+g*ie,P=s+u*te;if(!d)return[T,E,P];let U=t.id*17;return[T+(Js(b+U,g,u)-.5)*.13,Math.max(m,E+(g?Js(b,g+U,u+5)-.5:0)*.1),P+(Js(b,g+9,u+U)-.5)*.13]};for(let b=0;b<r;b++)for(let g=0;g<o;g++)for(let u=0;u<a;u++)if(wi(t,u,b,g))for(let d=0;d<6;d++){let T=xc[d],E=u+T[0],P=b+T[1],U=g+T[2];if(wi(t,E,P,U)||P<0&&!t.y0)continue;let C=Tu[d].map(F=>S(u+F[0],b+F[1],g+F[2])),I=E<0||U<0||E>=a||U>=o;if(d===2&&P>=t.full)i.quad(C,T,C.flatMap(F=>[F[0],F[2]]),[.8,.78,.75],7);else if(d===2||d===3)i.quad(C,T,C.flatMap(F=>[F[0]/te,F[2]/te]),[1,1,1],x0);else if(!I)i.quad(C,T,[0,0,1,0,1,1,0,1],[.35+Js(u+t.id,b,g),Js(b,g+t.id,u),Js(g,u,b+t.id)],g0,1.2);else{let F=d===4?u:d===5?a-1-u:d===0?o-1-g:g,B=(wi(t,u+(T[0]?0:1),b,g+(T[0]?1:0))?0:.12)+(wi(t,u,b+1,g)||b===r-1?0:.15),H=b+(t.lift||0);if(H===0)i.quad(C,T,y(f*4+F,1),[1,1,1],9,1.4-B);else{let G=f+F/4,W=x+(H-1)/8;i.quad(C,T,[G,W,G+.25,W,G+.25,W+.125,G,W+.125],h,l,1-B)}if(b===r-1&&r+(t.lift||0)>=t.full){let G=C[3],W=C[2],$=.03,rt=C[2][1];i.box(Math.min(G[0],W[0])-(T[0]<0?$:0),rt-.05,Math.min(G[2],W[2])-(T[2]<0?$:0),Math.max(G[0],W[0])+(T[0]>0?$:0)+.001,rt+.055,Math.max(G[2],W[2])+(T[2]>0?$:0)+.001,c,8,.6,!0)}}}}var _0=()=>{let i=m0(41),t=[],e=[],n=0;for(let s=-9;s<Ai+9;s++)for(let a=-6;a<mi+6;a++){let r=a>=0&&s>=0&&a<mi&&s<Ai,o=(a+.5)*$n-xn,l=(s+.5)*Kn-_n,h=Math.hypot(o,l),f={cx:o,cz:l,list:[],inside:r};if(!(h>62)){for(let x of[0,1]){let p=0;for(;p<15;){let v=2+Math.floor(i()*3);15-p-v<2&&(v=15-p);let M=i(),R=5+Math.floor(i()**1.3*6);M>.8&&v>2&&(R=11+Math.floor(i()*8)),r||(R=Math.round(6+i()*10+(M>.7?12+i()*40:0)*Yt((h-18)/20)));let m=4,c=o-7.5*te+p*te,_=l+(x?0:-4*te),y=R>8?[2,3,5,6,1,2][Math.floor(i()*6)]:[0,1,2,3,4,0,1,4,5][Math.floor(i()*9)],S=.8+i()*.4,b=(i()-.5)*.1,g={id:n++,x:c,z:_,nx:v,ny:R,nz:m,full:R,l:y,col:[S*(1+b),S,S*(1-b)],a:Math.floor(i()*4)/4,s:Math.floor(i()*8)/8,row:Math.floor(i()*4),cells:null,hurt:!1,junk:[],block:f,front:x?1:-1,y0:0,fire:0};if(r){g.cells=new Uint8Array(v*R*m).fill(1);for(let u=0;u<2+i()*3;u++){let d=.08+i()*.22,T=.08+i()*.2;g.junk.push([c+.1+i()*(v*te-d-.2),_+.1+i()*(m*te-T-.2),d,T,.06+i()*.16])}i()<.45&&(g.fire=c+.1+i()*(v*te-.4))}f.list.push(g),p+=v}}(r?t:e).push(f)}}return{blocks:t,outer:e}};function wu(i,t,e,n){let{blocks:s,outer:a}=_0(),r=[],o=new Set,l=new pn;i.add(l);let h=0,f=0,x=t.solids,p=c=>{let _=new Ur;for(let S of c.list)S.ny&&gc(_,S);let y=_.geo();c.mesh?(c.mesh.geometry.dispose(),c.mesh.geometry=y):(c.mesh=new me(y,e),c.mesh.matrixAutoUpdate=!1,l.add(c.mesh),x.add(c.mesh)),c.mesh.visible=_.k>0},v=()=>{f=h=0;for(let c of r)i.remove(c.m);r.length=0;for(let c of s){for(let _ of c.list)_.ny=_.full,_.cells=new Uint8Array(_.nx*_.ny*_.nz).fill(1),_.hurt=!1,_.dead=!1,h+=_.cells.length;p(c)}t.dirty=!0};v();{let c={};for(let _ of a){let y=Math.floor((Math.atan2(_.cx,_.cz)/Math.PI+1)*8)%16;(c[y]||=[]).push(_)}for(let _ of Object.values(c)){let y=new Ur;for(let b of _)for(let g of b.list)gc(y,g,Math.hypot(b.cx,b.cz)>30);let S=new me(y.geo(),e);S.matrixAutoUpdate=!1,l.add(S),x.add(S)}}let M=(c,_,y)=>{let S=[],b=Math.floor((c-y+xn)/$n),g=Math.floor((c+y+xn)/$n),u=Math.floor((_-y+_n)/Kn),d=Math.floor((_+y+_n)/Kn);for(let T=Math.max(0,u);T<=Math.min(Ai-1,d);T++)for(let E=Math.max(0,b);E<=Math.min(mi-1,g);E++)for(let P of s[T*mi+E].list)!P.dead&&c+y>P.x&&_+y>P.z&&c-y<P.x+P.nx*te&&_-y<P.z+P.nz*te&&S.push(P);return S};s.sort((c,_)=>c.cz-_.cz||c.cx-_.cx);let R=(c,_,y,S)=>Z(c.x+(_+.5)*te,(c.y0||0)+(y+.5)*ie,c.z+(S+.5)*te),m={near:M,falls:r,blocks:s,top(c,_,y){let S=0;for(let b of M(c,_,.06)){let g=Math.floor((c-b.x)/te),u=Math.floor((_-b.z)/te);if(!(g<0||u<0||g>=b.nx||u>=b.nz)){for(let d=Math.min(b.ny-1,Math.floor(y/ie+.01)-1);d>=0;d--)if(wi(b,g,d,u)){S=Math.max(S,(d+1)*ie);break}}}return S},fresh:v,share:()=>f/h,solid(c,_=0,y=0){if(c.y>4.6||Math.abs(c.x)>xn||Math.abs(c.z)>_n)return null;for(let S of M(c.x,c.z,_))if(!(c.y-_>S.ny*ie))for(let b=Math.max(0,Math.floor((c.z-_-S.z)/te));b<=Math.min(S.nz-1,Math.floor((c.z+_-S.z)/te));b++)for(let g=Math.max(0,Math.floor((c.x-_-S.x)/te));g<=Math.min(S.nx-1,Math.floor((c.x+_-S.x)/te));g++)for(let u=Math.max(y,Math.floor((c.y-_)/ie));u<=Math.min(S.ny-1,Math.floor((c.y+_)/ie));u++){if(!wi(S,g,u,b))continue;let d=Math.max(S.x+g*te-c.x,0,c.x-S.x-(g+1)*te),T=Math.max(S.z+b*te-c.z,0,c.z-S.z-(b+1)*te),E=Math.max(u*ie-c.y,0,c.y-(u+1)*ie);if(d*d+E*E+T*T<=_*_)return S}return null},hit(c,_,y,S){let b=0;for(let g of M(c.x,c.z,_)){if(c.y-_>g.ny*ie)continue;let u=0;for(let d=0;d<g.ny;d++)for(let T=0;T<g.nz;T++)for(let E=0;E<g.nx;E++){if(!wi(g,E,d,T))continue;let P=Math.max(g.x+E*te-c.x,0,c.x-g.x-(E+1)*te),U=Math.max(g.z+T*te-c.z,0,c.z-g.z-(T+1)*te),C=Math.max(d*ie-c.y,0,c.y-(d+1)*ie);P*P+C*C+U*U>_*_||(g.cells[E+g.nx*(T+g.nz*d)]=0,u++,n.crumb(R(g,E,d,T),y,g,S))}u&&(f+=u,b+=u,g.hurt=!0,o.add(g.block),this.stand(g))}return b},stand(c){let{nx:_,ny:y,nz:S,cells:b}=c,g=_*S,u=new Uint8Array(b.length),d=[],T=y;for(let B=0;B<y;B++){let H=0;for(let G=0;G<g;G++)H+=b[B*g+G];if(H<g*.79){T=B;break}}for(let B=0;B<g;B++)b[B]&&(u[B]=1,d.push(B));for(;d.length;){let B=d.pop(),H=Math.floor(B/g),G=Math.floor(B%g/_),W=B%_;for(let[$,rt,mt]of xc){let It=H+rt;if(!(It>T)&&wi(c,W+$,It,G+mt)){let K=W+$+_*(G+mt+S*It);u[K]||(u[K]=1,d.push(K))}}}let E=y,P=0;for(let B=0;B<b.length;B++)b[B]&&!u[B]&&(E=Math.min(E,Math.floor(B/g)),P++);if(!P)return this.trim(c);let U={...c,junk:[],hurt:!0,cells:new Uint8Array(g*(y-E)),ny:y-E,lift:E,full:y,y0:E*ie,src:c,v:0,tilt:0,ax:Math.random()-.5,az:Math.random()-.5,n:P},C=0,I=0,F=0;for(let B=0;B<g;B++)E&&!b[(E-1)*g+B]&&(C+=B%_-(_-1)/2,I+=Math.floor(B/_)-(S-1)/2,F++);F&&(U.ax+=I/F*.9,U.az-=C/F*.9);for(let B=E*g;B<b.length;B++)b[B]&&!u[B]&&(U.cells[B-E*g]=1,b[B]=0);if(f+=P,P<5){for(let B=0;B<U.cells.length;B++)U.cells[B]&&n.crumb(R(U,B%_,Math.floor(B/g),Math.floor(B%g/_)),Z(),c);this.trim(c);return}this.trim(c),U.m=new me(new Ce,e),U.c=Z(U.x+_*te/2,U.y0,U.z+S*te/2),this.shape(U),i.add(U.m),r.push(U),n.collapse(U,P)},shape(c){let _=new Ur,y=c.x,S=c.z,b=c.y0;c.x=-c.nx*te/2,c.z=-c.nz*te/2,c.y0=1e-6,gc(_,c),c.x=y,c.z=S,c.y0=b,c.m.geometry.dispose(),c.m.geometry=_.geo()},trim(c){let _=c.nx*c.nz;for(;c.ny>0&&!c.cells.subarray((c.ny-1)*_,c.ny*_).some(y=>y);)c.ny--;c.ny||(c.dead=!0)},update(c){for(let _=r.length-1;_>=0;_--){let y=r[_],S=y.src,b=y.nx*y.nz,g=S.ny*ie;y.v+=1.9*c,y.y0-=y.v*c,y.tilt=Math.min(.3,y.tilt+c*(.05+y.v*.09));let u=Math.hypot(y.ax,y.az)||1;if(y.m.position.set(y.c.x,y.y0,y.c.z),y.m.rotation.set(y.ax/u*y.tilt,0,y.az/u*y.tilt),y.y0<g-ie*.5){for(let d=0;d<b;d++)y.cells[d]&&(d%y.nx===0||d%y.nx===y.nx-1||d<y.nx||d>=b-y.nx)&&n.crumb(Z(y.x+(d%y.nx+.5)*te,Math.max(.06,g),y.z+(Math.floor(d/y.nx)+.5)*te),Z((d%y.nx-(y.nx-1)/2)*.5,.5,(Math.floor(d/y.nx)-(y.nz-1)/2)*.5),S,!0);if(n.thud(Z(y.c.x,g,y.c.z),y),y.cells=y.cells.slice(b),y.ny--,y.lift++,y.y0+=ie,y.v*=.62,S.ny){let d=S.ny-1;for(let T=0;T<b;T++)S.cells[d*b+T]&&(S.cells[d*b+T]=0,f++);S.hurt=!0,m.trim(S),o.add(S.block)}if(y.ny<=0||!y.cells.some(d=>d)){i.remove(y.m),y.m.geometry.dispose(),r.splice(_,1),n.down(y);continue}m.shape(y)}}if(o.size){let _=0;for(let y of o)if(p(y),o.delete(y),++_>1)break;t.dirty=!0}}};return m}var _e=(i,t)=>i+Math.random()*(t-i),en=new qe,My=new Jt().makeScale(0,0,0),Au=1/15,Fr=Z(),$s=Z(),Yo=new xe,gs=Z(),_c=2.6,v0=["taxi","cop","sedan","wagon","pick","amb","tank","gas","zep1"],Ru=["#8d2f26","#2f4c6b","#3c4a3a","#c9c2b0","#23262b","#9a8a68","#6d7f8a","#5c2b3a","#dedbd2","#a55a2a"];function Cu(i,t,e,n){let a=`attribute vec4 tint; void main(){ vec3 p=position; float k=fract(tint.a), big=tint.a; if(big>.01){ vec3 s=sin(p.yzx*6.3+tint.r*9.)*cos(p.zxy*5.1+tint.g*7.); p.y*=1.-.62*big; p.y+=s.y*.1*big*step(.3,position.y); p.xz*=1.+.1*big; p+=s*.055*big; } vec4 w=instanceMatrix*vec4(p*${Au.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; if(big>.01) vN+=sin(position*3.7+tint.rgb*9.)*.28*big*length(instanceMatrix[0].xyz); vC=tint; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,o=t.flat(a,"vec3 n=normalize(vN); vec3 t=texture2D(uR,vU).rgb; float m=smoothstep(.4,.7,texture2D(uM,vU).r); t=mix(t,t*vC.rgb*1.9,m); t*=1.-.35*vC.a; vec3 v=normalize(vP-uCam), r=reflect(v,n); float s=lit(vP+n*.02); c=day(t,n,s)*mix(.35,1.,smoothstep(0.,.045,vP.y)); float lum=dot(t,vec3(.33)), f=(.04+.5*pow(1.-max(0.,-dot(v,n)),4.))*(1.-.7*vC.a); vec3 sk=mix(uHaze*.8,vec3(.4,.46,.66),smoothstep(.0,.7,r.y)); sk=mix(vec3(.08,.07,.07),sk,smoothstep(-.05,.18,r.y)); sk+=vec3(20.,12.,6.)*pow(max(0.,dot(r,uSun)),160.)*s; c=mix(c,sk,f);",{u:{uR:{value:t.cars},uM:{value:t.paint}},side:Le}),l=(T,E,P)=>{let U=new as(T,P,E);U.frustumCulled=!1,U.instanceMatrix.setUsage(ps);let C=new li(new Float32Array(E*4),4);return C.setUsage(ps),T.setAttribute("tint",C),U.count=0,i.add(U),{I:U,t:C}},h=T=>{let E=Yi(T),P=new Ce;return P.setAttribute("position",new he(E.pos,3)),P.setAttribute("normal",new he(E.nor,3)),P.setAttribute("uv",new he(E.uv,2)),P},f=v0.map((T,E)=>[l(h(`${E<6?"car_":""}${T}_near`),26,o),l(h(`${E<6?"car_":""}${T}_far`),52,o)]),x=(()=>{let T=[],E=[],P=[],U=(I,F,B,H,G)=>{I.index&&(I=I.toNonIndexed()),I.computeVertexNormals();let W=I.attributes.position,$=I.attributes.normal;for(let rt=0;rt<W.count;rt++)T.push(W.getX(rt)+F,W.getY(rt)+B,W.getZ(rt)+H),G?(Fr.set(W.getX(rt),W.getY(rt)+.3,W.getZ(rt)).normalize(),E.push(Fr.x,Fr.y,Fr.z)):E.push($.getX(rt),$.getY(rt),$.getZ(rt)),P.push(G,0)};U(new ki(.1,.17,3.4,6),0,1.7,0,0);for(let[I,F,B,H]of[[0,4.7,0,1.8],[.95,3.9,.5,1.3],[-.9,4.1,-.6,1.35]])U(new gr(H,1),I,F,B,1);let C=new Ce;return C.setAttribute("position",new pe(T,3)),C.setAttribute("normal",new pe(E,3)),C.setAttribute("uv",new pe(P,2)),C})(),p=l(x,170,t.flat(`attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*${Au.toFixed(5)},1.); if(uv.x>.5) w.xyz+=sin(uT*1.3+w.xyz*4.)*.004; vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=vec4(tint.rgb,uv.x); vU=position.xz+position.y*vec2(.7,1.3); gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); float k=fract(sin(dot(floor(vU*6.),vec2(12.99,78.23)))*43758.5), j=fract(sin(dot(floor(vU*13.),vec2(39.3,11.1)))*24634.6); if(vC.a>.5&&k*.5+j*.6<.3) discard; vec3 t=vC.a>.5?vC.rgb*(.45+.9*j):vec3(.12,.085,.06); n=normalize(n+(vec3(k,j,k*j)-.5)*.9); c=day(t,n,mix(.35,1.,lit(vP+n*.05)))+t*uHaze*.25;",{side:Le})),v=230,M=(()=>{let T=new zi(1,1,1,2,2,2).toNonIndexed(),E=T.attributes.position;for(let P=0;P<E.count;P++){let U=E.getX(P),C=E.getY(P),I=E.getZ(P),F=B=>{let H=Math.sin(U*12.9+C*78.2+I*37.7+B)*43758.5;return H-Math.floor(H)-.5};E.setXYZ(P,U+F(1)*.32,C+F(2)*.32,I+F(3)*.32)}return T.computeVertexNormals(),T})(),R=l(M,v,t.flat("attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=tint; vU=(abs(normal.y)>.6?position.xz:abs(normal.x)>.5?position.zy:position.xy)*.22+tint.xy; gl_Position=projectionMatrix*viewMatrix*w; }","vec3 n=normalize(vN); vec3 t=texture(uW,vec3(vU,vC.a)).rgb*mix(.6,1.1,vC.z); c=day(t,n,lit(vP+n*.02))*mix(.4,1.,smoothstep(0.,.05,vP.y));",{u:{uW:{value:t.wall}}})),m=[],c=0,_=[],y=[],S={cars:_,woods:y,bits:m,held:[null,null]},b=T=>T.rgb,g=T=>{T.ns?(T.p.x=-xn+T.line*$n+T.dir*-.27,T.a=T.dir>0?0:Math.PI):(T.p.z=-_n+T.line*Kn+T.dir*.27,T.a=T.dir>0?Math.PI/2:-Math.PI/2)};S.fresh=()=>{_.length=y.length=0,m.length=0,c=0,R.I.count=0,S.held=[null,null];let T=E=>{let P=E.t??[0,2,3,4,2,0,3,2,4,1,5][Math.floor(Math.random()*11)];if(_.filter(C=>C.t===P).length>=26)return;let U=new Xt(Ru[Math.floor(Math.random()*Ru.length)]);_.push({v:Z(),w:Z(),q:new xe,hurt:0,st:"drive",sp:0,...E,t:P,rgb:[U.r,U.g,U.b]})};for(let E=0;E<=mi;E++)for(let P=-_n+.4;P<_n;P+=_e(.8,1.8))T({ns:!0,line:E,dir:Math.random()<.5?1:-1,p:Z(0,0,P),max:_e(.35,.7)});for(let E=0;E<=Ai;E++)for(let P=-xn+.4;P<xn;P+=_e(.9,2.2))T({ns:!1,line:E,dir:Math.random()<.5?1:-1,p:Z(P,0,0),max:_e(.35,.7)});for(let E of _)g(E);for(let E of e.blocks)for(let P of[-1,1])for(let U=-2.9;U<2.9;U+=.46)if(Math.random()<.3){T({st:"still",p:Z(E.cx+U,0,E.cz+P*2.04)});let C=_[_.length-1];C.a=P>0?-Math.PI/2:Math.PI/2}for(let E of _)E.a===void 0&&g(E);[...e.blocks].sort(()=>Math.random()-.5).slice(0,20).forEach((P,U)=>{let C=U%2?1:-1,I=_e(-2.2,2.2);for(let F=_.length-1;F>=0;F--){let B=_[F];B.st==="still"&&Math.abs(B.p.x-P.cx-I)<.52&&Math.abs(B.p.z-P.cz-C*2.05)<.1&&_.splice(F,1)}T({t:7,st:"still",p:Z(P.cx+I,0,P.cz+C*2.05),a:C>0?-Math.PI/2:Math.PI/2})});for(let E of e.blocks)for(let P of[-1,1])for(let U=-2.95;U<3;U+=.85)Math.random()<.55&&y.length<165&&y.push({p:Z(E.cx+U+_e(-.1,.1),0,E.cz+P*1.82),a:_e(0,6),s:_e(.55,.95),rgb:[_e(.1,.26),_e(.17,.25),_e(.03,.06)],q:new xe,v:Z(),w:Z(),st:"still"})},S.crumb=(T,E,P,U)=>{let C=U?1:2;for(let I=0;I<C;I++){let F=m[c%v]||={p:Z(),v:Z(),w:Z(),q:new xe};c++,F.p.copy(T).add(Z(_e(-.12,.12),_e(-.06,.06),_e(-.12,.12))),F.v.copy(E).multiplyScalar(_e(.3,.75)).add(Z(_e(-.5,.5),_e(.1,.9),_e(-.5,.5))),F.w.set(_e(-6,6),_e(-6,6),_e(-6,6));let B=_e(.05,.15);F.s=[B*_e(.8,1.7),B*_e(.4,.9),B*_e(.7,1.3)],F.c=[Math.random(),Math.random(),Math.random(),P.l<5&&P.l!==2&&Math.random()<.5?10:8],F.live=!0}};let u=(T,E)=>{T.hurt=Math.max(T.hurt,Yt(E*.22,.25,.8))};S.fling=(T,E)=>{(T.st==="drive"||T.st==="still"||T.st==="hunt")&&(T.q.setFromAxisAngle(gs.set(0,1,0),T.a||0),T.p.y=Math.max(T.p.y,.03)),T.st="loose",T.v.copy(E),T.w.set(_e(-1,1),_e(-1,1),_e(-1,1)).multiplyScalar(2+E.length()*1.6),T.hot=0},S.find=(T,E,P=_)=>{let U=null,C=E;for(let I of P){if(I.gone||I.st==="held"||I.st==="sky")continue;let F=Fr.copy(I.p).setY(I.p.y+.04).distanceTo(T);F<C&&(C=F,U=I)}return U},S.step=(T,E)=>T.hurt<.95?(T.hurt=1,T.st=T.st==="loose"?"loose":"wreck",T.a!==void 0&&T.st==="wreck"&&T.q.setFromAxisAngle(gs.set(0,1,0),T.a),!0):!1;let d=0;return S.update=(T,E,P)=>{d++;for(let C=0;C<_.length;C++){let I=_[C];if(!I.gone){if(I.st==="drive"){let F=I.dir,B=I.ns?"z":"x",H=I.ns?_n:xn,G=I.want??I.max;if((C+d)%6===0){G=I.max;let W=E.x-I.p.x,$=E.z-I.p.z;(I.ns?Math.abs(W):Math.abs($))<.4&&(I.ns?$:W)*F>-.1&&(I.ns?$:W)*F<1.3&&(G=0);for(let rt of _){if(rt===I||rt.gone||rt.st==="held")continue;let mt=I.ns?rt.p.x-I.p.x:rt.p.z-I.p.z,It=(rt.p[B]-I.p[B])*F;Math.abs(mt)<.16&&It>0&&It<.55&&rt.p.y<.3&&!(rt.st==="drive"&&rt.ns!==I.ns&&It<.2)&&(G=Math.min(G,rt.st==="drive"&&rt.ns===I.ns&&It>.42?rt.sp:0))}I.want=G}I.sp+=Yt(G-I.sp,-T*2.2,T*.5),I.p[B]+=I.sp*F*T,I.p[B]*F>H&&(I.p[B]=-H*F)}else if(I.st==="loose"){I.v.y-=_c*T,I.v.multiplyScalar(1-T*.15),I.p.addScaledVector(I.v,T);let F=I.w.length();F>.01&&I.q.premultiply(Yo.setFromAxisAngle(gs.copy(I.w).divideScalar(F),F*T));let B=I.v.length();if(B>.9&&!I.dud&&e.solid($s.copy(I.p).setY(I.p.y+.04),.1)){if(u(I,B),P.crash(I,B,!0),I.thrown&&B>1.6){I.gone=!0;continue}I.v.multiplyScalar(-.25)}if(I.p.y<.02){if(I.p.y=.02,I.v.y<-.5&&(u(I,B),P.crash(I,B,!1),I.thrown&&B>2.2)){I.gone=!0;continue}if(I.v.y=Math.abs(I.v.y)*.28,I.v.x*=.7,I.v.z*=.7,I.w.multiplyScalar(.6),B<.35){I.st="wreck",I.thrown=!1,$s.set(0,1,0).applyQuaternion(I.q);let H=Math.abs($s.y)>.5?Z(0,Math.sign($s.y),0):$s.clone().setY(0).normalize();I.q.premultiply(Yo.setFromUnitVectors($s,H)),I.p.y=Math.abs(H.y)<.5?.06:H.y<0?.1*(1-I.hurt*.5):0}}(Math.abs(I.p.x)>60||Math.abs(I.p.z)>60)&&(I.gone=!0)}}}f.forEach(C=>C.forEach(I=>I.I.count=0));for(let C of _){if(C.gone)continue;let I=Math.hypot(C.p.x-E.x,C.p.z-E.z);if(I>26&&C.st!=="sky")continue;let F=f[C.t][I<3.2||C.st==="held"||C.st==="sky"?0:1],B=F.I.count;B>=F.I.instanceMatrix.count||(en.position.copy(C.p),C.st==="drive"||C.st==="still"||C.st==="hunt"?en.quaternion.setFromAxisAngle(gs.set(0,1,0),C.a):en.quaternion.copy(C.q),en.scale.setScalar(1),en.updateMatrix(),F.I.setMatrixAt(B,en.matrix),F.t.setXYZW(B,...C.rgb,C.hurt),F.I.count++)}f.forEach(C=>C.forEach(I=>{I.I.visible=I.I.count>0,I.I.instanceMatrix.needsUpdate=I.t.needsUpdate=!0}));let U=0;for(let C of y)if(!C.gone){if(C.st==="loose"&&(C.v.y-=_c*T,C.p.addScaledVector(C.v,T),C.q.premultiply(Yo.setFromAxisAngle(gs.copy(C.w).normalize(),C.w.length()*T)),C.p.y<-.4)){C.gone=!0;continue}Math.hypot(C.p.x-E.x,C.p.z-E.z)>11||(en.position.copy(C.p),C.st==="loose"?en.quaternion.copy(C.q):en.quaternion.setFromAxisAngle(gs.set(0,1,0),C.a),en.scale.setScalar(C.s),en.updateMatrix(),p.I.setMatrixAt(U,en.matrix),p.t.setXYZW(U++,...C.rgb,1))}p.I.count=U,p.I.instanceMatrix.needsUpdate=p.t.needsUpdate=!0;for(let C=0;C<m.length;C++){let I=m[C];if(!I.live)continue;I.v.y-=_c*T,I.p.addScaledVector(I.v,T);let F=I.w.length();F>.01&&I.q.premultiply(Yo.setFromAxisAngle(gs.copy(I.w).divideScalar(F),F*T));let B=I.s[1]*.35;I.p.y<B&&(I.p.y=B,I.v.y=Math.abs(I.v.y)*.2,I.v.x*=.6,I.v.z*=.6,I.w.multiplyScalar(.5),I.v.lengthSq()<.01&&(I.live=!1)),en.position.copy(I.p),en.quaternion.copy(I.q),en.scale.set(...I.s),en.updateMatrix(),R.I.setMatrixAt(C,en.matrix),R.t.setXYZW(C,...I.c)}R.I.count=m.length,R.I.instanceMatrix.needsUpdate=R.t.needsUpdate=!0},S.add=T=>{let E={v:Z(),w:Z(),q:new xe,hurt:0,sp:0,rgb:[.5,.5,.5],...T};return _.push(E),E},S}var Zi=(i,t)=>i+Math.random()*(t-i),ke=Z(),Ri=Z(),y0=new xe,M0=Z(0,1,0),Or=(i,t)=>Z(-xn+i*$n,0,-_n+t*Kn);function Iu(i,t,e,n,s){let a={tanks:[],ship:null};a.clear=()=>{a.tanks.length=0,a.ship=null},a.tank=o=>{let l=[];for(let x=0;x<=mi;x++)for(let p=0;p<=Ai;p++){let v=Or(x,p),M=Math.hypot(v.x-o.x,v.z-o.z);M>6&&M<17&&!a.tanks.some(R=>R.p.distanceTo(v)<2)&&l.push([x,p])}if(!l.length)return null;let h=l[Math.floor(Math.random()*l.length)],f=t.add({t:6,st:"hunt",p:Or(...h),a:Zi(0,6),n:h,fire:Zi(1.5,3)});return a.tanks.push(f),f},a.raise=o=>(a.ship=t.add({t:8,st:"sky",p:Z(o.x+16,5.1,o.z-14),a:0,hp:6,drop:4,turn:Math.random()*6,y:0}),a.ship),a.strike=(o,l=1)=>{let h=a.ship;if(!h||h.hp<=0)return!1;Ri.set(0,0,1).applyQuaternion(h.q),ke.copy(o).sub(h.p),ke.y-=.4;let f=Yt(ke.dot(Ri),-1.8,1.8);return ke.addScaledVector(Ri,-f).length()>.56?!1:(h.hp-=l,h.hot=1.2,n.boom(o.clone(),1.1),Lt.smash(o),s.shipHit(h),h.hp<=0&&(h.v.set(0,.1,0).addScaledVector(Ri,.9),h.t0=0,s.shipDown(h)),!0)};let r=(o,l,h)=>{let f=(l-o.a)%(Math.PI*2);return f>Math.PI&&(f-=Math.PI*2),f<-Math.PI&&(f+=Math.PI*2),o.a+=Yt(f,-h,h),Math.abs(f)};return a.update=(o,l,h)=>{for(let x=a.tanks.length-1;x>=0;x--){let p=a.tanks[x];if(p.gone||p.st!=="hunt"){p.scored||s.tank(p),a.tanks.splice(x,1);continue}p.fire-=o;let v=Math.hypot(l.x-p.p.x,l.z-p.p.z),M=v<4.6&&h;if(M)for(let R=1;R<9&&M;R++)i.solid(ke.copy(p.p).setY(.17).lerp(Ri.copy(l).setY(Math.max(.3,l.y-.25)),R/9))&&(M=!1);if(M){let R=r(p,Math.atan2(l.x-p.p.x,l.z-p.p.z),o*1.1);if(v>2.6&&p.p.addScaledVector(ke.set(Math.sin(p.a),0,Math.cos(p.a)),i.solid(Ri.copy(p.p).addScaledVector(ke,.5).setY(.1),.1)?0:o*.16),R<.12&&p.fire<0){p.fire=Zi(3,4.6);let m=ke.set(Math.sin(p.a),0,Math.cos(p.a)).multiplyScalar(.3).add(p.p).setY(.17).clone(),c=l.clone().add(Z(0,-.2,0)).sub(m).normalize().multiplyScalar(2.7);e.shell(m,c,p),n.boom(m,.35,c),Lt.cannon(m),p.p.addScaledVector(c,-.012)}p.to=null}else{if(!p.to){let c=null,_=1e9,y=[Math.round((p.p.x+xn)/$n),Math.round((p.p.z+_n)/Kn)],S=Or(...y);if(Math.hypot(S.x-p.p.x,S.z-p.p.z)>.3)c=y;else for(let[g,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=[y[0]+g,y[1]+u];if(d[0]<0||d[1]<0||d[0]>mi||d[1]>Ai)continue;let T=Or(...d),E=Math.hypot(T.x-l.x,T.z-l.z)+Math.random()*3;E<_&&(_=E,c=d)}p.to=c}let R=Or(...p.to);ke.copy(R).sub(p.p).setY(0);let m=ke.length();m<.06?p.to=null:r(p,Math.atan2(ke.x,ke.z),o*1.6)<.3&&p.p.addScaledVector(ke.divideScalar(m),Math.min(m,o*.5))}for(let R of t.cars)R!==p&&!R.gone&&R.t<6&&R.hurt<.95&&R.p.y<.1&&(R.st==="drive"||R.st==="still")&&Math.hypot(R.p.x-p.p.x,R.p.z-p.p.z)<.27&&(t.step(R),R.p.distanceTo(l)<5&&Lt.crunch(R.p,.5))}let f=a.ship;if(f)if(f.hot=Math.max(0,(f.hot||0)-o),f.hp>0){f.turn+=o*.16,ke.set(l.x+Math.sin(f.turn)*3.1,5+Math.sin(f.turn*3)*.15+Math.max(0,l.y-3.2),l.z+Math.cos(f.turn)*3.1).sub(f.p);let x=ke.length();if(f.v.lerp(ke.multiplyScalar(Math.min(1.5,x*.5)/(x||1)),1-Math.exp(-o)),f.p.addScaledVector(f.v,o),f.v.lengthSq()>.001&&r(f,Math.atan2(f.v.x,f.v.z),o*.5),f.q.setFromAxisAngle(M0,f.a),f.drop-=o,f.drop<0&&h&&Math.hypot(f.p.x-l.x,f.p.z-l.z)<4.6){f.drop=Zi(2.4,3.6);let p=f.p.clone();p.y-=.1;let v=2.1,M=Z((l.x-p.x)/v,(l.y-.2-p.y)/v+.5*1.1*v,(l.z-p.z)/v);e.shell(p,M,f,1.1),Lt.woosh(p)}(f.hp<4||f.hot>0)&&(f.y-=o)<0&&(f.y=.12,n.smoke(Z(Zi(-.2,.2),.5,Zi(-1.3,1.3)).applyQuaternion(f.q).add(f.p),f.v,1.9))}else{if(f.t0+=o,f.v.y-=.36*o,f.p.addScaledVector(f.v,o),f.q.multiply(y0.setFromAxisAngle(ke.set(1,0,.3).normalize(),o*.16)),f.hurt=Math.min(.5,f.t0*.12),(f.y-=o)<0){f.y=.13,Ri.set(0,.3,Zi(-1.8,1.8)).applyQuaternion(f.q).add(f.p),n.boom(Ri.clone(),Zi(.8,1.7));for(let x of[-1.6,-.8,0,.8,1.6])ke.set(0,.3,x).applyQuaternion(f.q).add(f.p),i.solid(ke,.4)&&(i.hit(ke.clone(),.5,f.v.clone().add(Z(0,-.5,0)),!0),Lt.wall(ke,.8))}if(f.p.y<.1){f.gone=!0;for(let x of[-1.6,-.8,0,.8,1.6])s.big(Ri.set(0,.2,x).applyQuaternion(f.q).add(f.p).clone(),x);a.ship=null,s.shipEnd(f)}}},a}var Ln=i=>document.getElementById(i),Ie=(i,t)=>i+Math.random()*(t-i),Oe=new Bo({antialias:!0,powerPreference:"high-performance"}),Dn=new ss,Ci=new fn(74,innerWidth/innerHeight,.05,700),Ee=new pn;Oe.toneMapping=On;Oe.outputColorSpace=Be;Oe.setPixelRatio(Math.min(devicePixelRatio,1.5));Oe.setSize(innerWidth,innerHeight);Oe.xr.enabled=!0;Oe.xr.setReferenceSpaceType("local-floor");Oe.xr.setFoveation(1);Oe.setClearColor("#c9a184");document.body.prepend(Oe.domElement);Dn.add(Ee);Ee.add(Ci);addEventListener("resize",()=>{Oe.xr.isPresenting||(Ci.aspect=innerWidth/innerHeight,Ci.updateProjectionMatrix(),Oe.setSize(innerWidth,innerHeight))});var vc=(i,t,e)=>{let n=Object.assign(document.createElement("canvas"),{width:e,height:Math.round(e*t/i)}),s=n.getContext("2d"),a=new os(n);a.colorSpace=Be,a.anisotropy=4;let r=new me(new qn(i,t),new wn({map:a,transparent:!0,side:Le})),o="";return r.draw=(l,h)=>{l!==o&&(o=l,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n.width,n.height),s.direction="rtl",s.textAlign="center",s.textBaseline="middle",h(s,n.width,n.height),a.needsUpdate=!0)},r},Qn=(i,t)=>i.font=`${t}px Secular, sans-serif`,S0=(i,t,e)=>{i.fillStyle="#3a2c25",i.fillRect(0,0,t,e),i.fillStyle="#f0e2c6",i.fillRect(t*.02,t*.02,t*.96,e-t*.04)},Zo=-.42,Pu=1.62;(async()=>{await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]);let i=await _u(Oe,Dn,L=>Ln("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.round(L*100)}%`),t=await vu(Dn),e=await yu(Dn,i),n,s,a,r={fury:0,rage:0,goal:null,alt:0,vy:0,boss:7e3,on:!1,score:0,best:+(localStorage.getItem("kong-best2")||0),hp:100,level:0,wait:0,chain:0,chainT:0,houses:0,cars:0,air:0,head:Z(0,Pu+Zo,0),t:0},o=vc(.74,.44,740),l=vc(.46,.17,736),h=vc(1.2,.24,900);Dn.add(o,l,h),l.renderOrder=7,l.material.depthTest=!1,h.visible=!1,h.renderOrder=8,h.material.depthTest=!1;let f=new me(new ls(.2,16,12),new Ke({uniforms:{a:{value:0},w:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,side:Ye,vertexShader:"varying vec3 p; void main(){ p=(modelViewMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float a,w; varying vec3 p; void main(){ float e=1.-max(0.,-normalize(p).z), k=w*smoothstep(.2,.42,e), h=a*smoothstep(.02,.45,e); gl_FragColor=vec4(.55*h,.02*h,.01*h,1.)*1.; gl_FragColor.a=max(k,h); }"}));f.renderOrder=20,f.visible=!1,Dn.add(f);let x=0,p=0,v=0,M=L=>{h.draw(L,(D,tt,st)=>{Qn(D,120);let lt=D.measureText(L).width;lt>tt*.92&&Qn(D,120*tt*.92/lt),D.lineJoin="round",D.lineWidth=16,D.strokeStyle="#2a1712",D.strokeText(L,tt/2,st/2),D.fillStyle="#ffe2ae",D.fillText(L,tt/2,st/2)}),p=1.8},R=()=>(u.share()*100).toFixed(1)+"%",m=()=>o.draw([r.t,r.score,r.best].join(),(L,D,tt)=>{S0(L,D,tt),L.fillStyle="#3a2420",r.t?(Qn(L,96),L.fillText(r.score.toLocaleString("en"),D/2,tt*.22),Qn(L,38),L.fillText(`\u05D1\u05EA\u05D9\u05DD ${r.houses} \xB7 \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA ${r.cars} \xB7 \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1 ${r.air}`,D/2,tt*.46),L.fillText(`\u05D4\u05E8\u05E1\u05EA ${R()} \u05DE\u05D4\u05E2\u05D9\u05E8 \xB7 \u05E9\u05D9\u05D0 ${r.best.toLocaleString("en")}`,D/2,tt*.62),Qn(L,44),L.fillStyle="#b0402a",L.fillText("\u05D0\u05D2\u05E8\u05D5\u05E3 \u05DC\u05E9\u05DC\u05D8, \u05D5\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD",D/2,tt*.84)):(Qn(L,80),L.fillText("\u05D4\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05D1\u05E2\u05D9\u05E8",D/2,tt*.2),Qn(L,44),L.fillText("\u05EA\u05DF \u05D0\u05D2\u05E8\u05D5\u05E3 \u05DC\u05E9\u05DC\u05D8 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC",D/2,tt*.43),Qn(L,29),L.fillStyle="#7a4a34",L.fillText("\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4: \u05EA\u05D5\u05E4\u05E1\u05D9\u05DD \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA \u05D5\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD, \u05D5\u05DE\u05D8\u05E4\u05E1\u05D9\u05DD \u05E2\u05DC \u05E7\u05D9\u05E8\u05D5\u05EA",D/2,tt*.62),L.fillText("A \u05D0\u05D5 X: \u05E7\u05E4\u05D9\u05E6\u05D4",D/2,tt*.75),L.fillText("\u05DB\u05E9\u05D4\u05E4\u05E1 \u05D4\u05D6\u05D4\u05D5\u05D1 \u05DE\u05DC\u05D0: \u05EA\u05D5\u05E4\u05E4\u05D9\u05DD \u05E2\u05DC \u05D4\u05D7\u05D6\u05D4",D/2,tt*.88))}),c=()=>l.draw([r.score,Math.ceil(r.hp),r.houses,Math.round(r.fury*40),Math.ceil(r.rage),r.goal?.text,r.goal?.have].join(),(L,D,tt)=>{L.fillStyle="rgba(30,20,16,.72)",L.beginPath(),L.roundRect(4,4,D-8,tt-8,34),L.fill(),L.fillStyle="#ffe9c8",Qn(L,66),L.fillText(r.score.toLocaleString("en"),D*.7,tt*.2),Qn(L,44),L.fillText("\u05D1\u05EA\u05D9\u05DD "+r.houses,D*.27,tt*.2),r.goal&&(Qn(L,40),L.fillStyle="#ffd36a",L.fillText(r.goal.text+(r.goal.need>1?` (${r.goal.have}/${r.goal.need})`:""),D/2,tt*.46)),L.fillStyle="rgba(255,255,255,.18)",L.fillRect(D*.07,tt*.64,D*.86,tt*.1),L.fillRect(D*.07,tt*.8,D*.86,tt*.1);let st=r.rage>0?r.rage/12:r.fury;L.fillStyle=r.rage>0?"#ff5a1e":"#ffb82e",L.fillRect(D*.07+D*.86*(1-st),tt*.8,D*.86*st,tt*.1),L.fillStyle=r.hp>35?"#86b84e":"#e2482c",L.fillRect(D*.07+D*.86*(1-r.hp/100),tt*.64,D*.86*r.hp/100,tt*.1)}),_=(L,D,tt)=>{let st=Oe.xr.getSession();if(st&&L)for(let lt of st.inputSources)lt.handedness===(L.left?"left":"right")&&lt.gamepad?.hapticActuators?.[0]?.pulse?.(D,tt)},y=(L,D)=>t.L.forEach(tt=>_(tt,L,D)),S=(L,D=0)=>{r.on&&(r.score+=Math.round(L),r.rage<=0&&r.fury<1&&(r.fury=Math.min(1,r.fury+L/2600))===1&&(M("\u05EA\u05D5\u05E4\u05E3 \u05E2\u05DC \u05D4\u05D7\u05D6\u05D4!"),Lt.good()),r.hp=Math.min(100,r.hp+D))},b=L=>L.distanceTo(r.head),g=0,u=wu(Dn,i,i.mat,{crumb(L,D,tt,st){n?.crumb(L,D,tt,st),b(L)<14&&g<7&&(g++,e.dust(L,st?.9:.6,D)),st||S(10,.3)},collapse(L,D){Lt.roar(L.c,Yt(D/60,.5,1.2)),r.shake=1},thud(L,D){for(let tt=0;tt<5;tt++)e.dust(Z(L.x+Ie(-.5,.5)*D.nx*.5,Math.max(.1,L.y),L.z+Ie(-.8,.8)),Ie(1.2,1.9),Z(Ie(-1.5,1.5),.3,Ie(-1.5,1.5)),tt*.05);Lt.wall(L,.9),b(L)<6&&y(.5,60)},down(L){L.src.scored||(L.src.scored=L.src.ny<2,L.src.scored&&(r.houses++,U("house"),L.src.full>=11&&U("tower"),S(200+L.full*25,6),r.on&&(d(),M(r.chain>1?"\u05E8\u05E6\u05E3 "+r.chain:"\u05D1\u05E0\u05D9\u05D9\u05DF \u05E0\u05E4\u05DC"))));for(let D=0;D<6;D++)e.dust(Z(L.c.x+Ie(-1,1),.2,L.c.z+Ie(-1,1)),2.2,Z(Ie(-2,2),.2,Ie(-2,2)),D*.07);y(.8,160)}}),d=()=>{r.chain=r.chainT>0?r.chain+1:1,r.chainT=4,S(40*(r.chain-1))};n=Cu(Dn,i,u,e),s=await Eu(Dn,e,i,u);let T=[["cars","\u05DC\u05DE\u05E2\u05D5\u05DA 6 \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA",6],["house","\u05DC\u05D4\u05E4\u05D9\u05DC 3 \u05D1\u05EA\u05D9\u05DD",3],["tower","\u05DC\u05D4\u05E4\u05D9\u05DC \u05DE\u05D2\u05D3\u05DC \u05D2\u05D1\u05D5\u05D4",1],["air","\u05DC\u05D4\u05E4\u05D9\u05DC 3 \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1",3],["bull","\u05DC\u05D6\u05E8\u05D5\u05E7 \u05DE\u05DB\u05D5\u05E0\u05D9\u05EA \u05E2\u05DC \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1",1],["tank","\u05DC\u05E8\u05E1\u05E7 2 \u05D8\u05E0\u05E7\u05D9\u05DD",2],["gas","\u05DC\u05E4\u05D5\u05E6\u05E5 2 \u05DE\u05DB\u05DC\u05D9\u05D5\u05EA \u05D3\u05DC\u05E7",2],["roof","\u05DC\u05D8\u05E4\u05E1 \u05DC\u05D2\u05D2 \u05D2\u05D1\u05D5\u05D4",1],["slam","\u05DC\u05E7\u05E4\u05D5\u05E5 \u05DE\u05D2\u05D2 \u05DC\u05E8\u05D7\u05D5\u05D1",1],["parry","\u05DC\u05D4\u05D7\u05D6\u05D9\u05E8 \u05E4\u05D2\u05D6 \u05D1\u05D0\u05D2\u05E8\u05D5\u05E3",1],["catch","\u05DC\u05EA\u05E4\u05D5\u05E1 \u05DE\u05D8\u05D5\u05E1 \u05D0\u05D5 \u05DE\u05E1\u05D5\u05E7 \u05D1\u05D9\u05D3",1]],E="",P=()=>{let L=T.filter(tt=>tt[0]!==E&&(r.t>60||!["tank","parry","air","bull","catch","slam"].includes(tt[0]))),D=L[Math.floor(Math.random()*L.length)];E=D[0],r.goal={key:D[0],text:D[1],need:D[2],have:0}},U=L=>{let D=r.goal;!r.on||!D||D.key!==L||D.have>=D.need||++D.have===D.need&&(r.goal=null,r.pause=2.5,r.tasks=(r.tasks||0)+1,S(750,30),r.rage<=0&&(r.fury=Math.min(1,r.fury+.35)),M("\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D4\u05D5\u05E9\u05DC\u05DE\u05D4! +750"),Lt.good())},C=(L,D=1,tt=Z())=>{e.boom(L,D,tt),e.burst(L,tt,["#33302c","#6a6a68","#8d2f26"],20,.7)},I=(L,D)=>{if(!L.scored){if(L.scored=!0,L.t===6){U("tank"),S(400,8),r.on&&M("\u05D8\u05E0\u05E7!"),C(L.p.clone().setY(L.p.y+.1),1.1);return}if(L.t===7)return B(L,.02);r.cars++,U("cars"),S(D,2)}},F=[],B=(L,D)=>{L.lit||(L.lit=!0,L.scored=!0,F.push([L,D]))},H=(L,D,tt=1)=>{for(let st=0;st<9;st++){let lt=st/9*6.283;e.dust(Z(L.x+Math.sin(lt)*D*.4,L.y+.05,L.z+Math.cos(lt)*D*.4),1.1*tt,Z(Math.sin(lt)*4,.3,Math.cos(lt)*4))}Lt.step(L,1.3),Lt.wall(L,.5),y(1,140);for(let st of n.cars){if(st.gone||st.st==="held"||st.st==="sky"||Math.abs(st.p.y-L.y)>.6)continue;let lt=Math.hypot(st.p.x-L.x,st.p.z-L.z);if(lt>D)continue;let zt=1-lt/D;st.t===6&&zt<.3||(n.fling(st,Z((st.p.x-L.x)/(lt+.1),0,(st.p.z-L.z)/(lt+.1)).multiplyScalar(1.6*tt*(.4+zt)).add(Z(0,.9+1.5*zt*tt,0))),st.hurt=Math.max(st.hurt,.35),I(st,50))}for(let st of n.woods)st.st==="still"&&Math.hypot(st.p.x-L.x,st.p.z-L.z)<D&&(st.st="loose",st.q.setFromAxisAngle(Z(0,1,0),st.a),st.v.set((st.p.x-L.x)*1.5,1.6,(st.p.z-L.z)*1.5),st.w.set(Ie(-4,4),0,Ie(-4,4)))},G=L=>{L.gone=!0;let D=L.p.clone().setY(Math.max(.1,L.p.y+.1));r.cars++,U("gas"),S(300,5);for(let tt=0;tt<3;tt++)e.boom(Z(Ie(-.3,.3),.15+tt*.22,Ie(-.3,.3)).add(D),2.3-tt*.35,Z(0,1.4,0));e.burst(D,Z(0,1.5,0),["#33302c","#a8a8a6","#8d2f26"],34,1.4),Lt.smash(D,1.2),Lt.fall(D,0),u.hit(D.clone().setY(.4),.72,Z(0,1.2,0)),H(D,1.5,1.1);for(let tt of n.cars)tt.t===7&&!tt.gone&&tt.p.distanceTo(D)<2.4&&B(tt,.35);for(let tt=s.L.length-1;tt>=0;tt--)s.L[tt].p.distanceTo(D)<1.5&&s.smash(tt,s.L[tt].p.clone(),Z(0,3,0),K,null);D.distanceTo(r.head)<1.2&&r.on&&(x=.7,r.hp-=4)},W={crash(L,D,tt){if(L.t===7)return B(L,.02);Lt.crunch(L.p,Yt(D*.4,.4,1.2)),e.burst(L.p,L.v,["#26282a","#9aa0a2"],12,.6),I(L,50),L.thrown&&D>1.6?(C(L.p.clone().setY(L.p.y+.08),.8),Lt.smash(L.p,.7),tt&&(u.hit(L.p,.34,L.v.clone().multiplyScalar(.5)),Lt.wall(L.p,.8))):tt&&D>2&&u.hit(L.p,.16,L.v.clone().multiplyScalar(.4))}},$=()=>{Ee.position.set(-xn+2*$n,Zo,-_n+4*Kn+.2),Ee.rotation.y=0,r.alt=r.vy=0},rt=Z(),mt=()=>{s.clear(),a.clear(),F.length=0;for(let L of[0,1])n.held[L]&&Zt(t.L[L],Z());for(let L of t.L)L.craft&&Dn.remove(L.craft.g),L.craft=null;if(r.t){u.fresh(),n.fresh();for(let L of u.blocks)for(let D of L.list)D.scored=!1}Object.assign(r,{on:!0,score:0,hp:100,level:0,wait:14,chain:0,chainT:0,houses:0,cars:0,air:0,t:.01,fury:0,rage:0,boss:7e3,tasks:0,tankT:6}),P(),o.visible=!1,c(),M("\u05DC\u05D4\u05E8\u05D5\u05E1!"),Lt.drum()},It=()=>{r.on=!1,s.clear(),r.goal=null,r.rage=0;for(let L of a.tanks)L.gone=!0;a.ship&&(a.ship.gone=!0),a.clear(),r.score>r.best&&(r.best=r.score,localStorage.setItem("kong-best2",r.best)),Lt.end(),m(),o.visible=!0,o.position.y=3,r.lock=1.5,M("\u05E0\u05D2\u05DE\u05E8")};for(let L of t.L)L.hair.geometry.setDrawRange(0,Math.floor(L.hair.geometry.index.count/3*.65)*3);$(),n.fresh();let K={kill(L,D,tt){r.air++,U("air"),d(),S(L.kind==="heli"?400:300,8),r.on&&M(L.kind==="heli"?"\u05DE\u05E1\u05D5\u05E7!":"\u05DE\u05D8\u05D5\u05E1!"),_(D,1,130)},away(){},into(L){u.hit(L.p,.3,L.v.clone().multiplyScalar(.4)),Lt.wall(L.p)},wreck(L,D){u.hit(L,.3,D.clone().multiplyScalar(.4));let tt=n.find(L,.4);tt&&(n.fling(tt,Z(Ie(-1,1),1.6,Ie(-1,1))),tt.hurt=.8,I(tt,50))},block(L){_(L,.35,30)},touch(L){_(L,.4,40)},hurt(){r.on&&(r.hp-=3,x=1,Lt.hurt(),y(.5,60))}};Object.assign(K,{shell(L,D){e.boom(L.clone(),.8),Lt.smash(L,.6),(D.back||L.distanceTo(r.head)>.9)&&u.hit(L,.3,D.v.clone().multiplyScalar(.3))},strike(L){if(a.strike(L,2))return!0;for(let tt=s.L.length-1;tt>=0;tt--)if(s.L[tt].p.distanceTo(L)<.38)return s.smash(tt,L.clone(),Z(0,2,0),K,null),!0;let D=n.find(L,.3);return D&&D.t!==7?(n.fling(D,Z(Ie(-1,1),2.2,Ie(-1,1))),D.hurt=.9,I(D,60),!0):D?(B(D,.02),!0):!1},parry(L){U("parry"),S(100),r.on&&M("\u05D4\u05D7\u05D6\u05E8\u05EA!"),Lt.smash(L.knuckle,.6),_(L,1,120)},crashed(L){u.hit(L.p,.55,L.v.clone().multiplyScalar(.4)),C(L.p.clone(),1.5),Lt.smash(L.p),Lt.wall(L.p);let D=n.find(L.p,.5);D&&(n.fling(D,Z(Ie(-1,1),1.8,Ie(-1,1))),I(D,50)),K.kill(L,null,0),a.strike(L.p,2)}});{let L=K.hurt;K.hurt=D=>{L(),D?.big&&r.on&&(r.hp-=6,K.shell(D.p,D))}}a=Iu(u,n,s,e,{tank(L){I(L,0)},shipHit(L){S(250,3),L.hp>0&&r.on&&M("\u05E4\u05D2\u05D9\u05E2\u05D4! \u05E0\u05E9\u05D0\u05E8\u05D5 "+Math.max(1,Math.ceil(L.hp))),y(.6,90)},shipDown(){M("\u05D4\u05D9\u05D0 \u05E0\u05D5\u05E4\u05DC\u05EA!"),Lt.howl()},big(L){for(let D=0;D<2;D++)e.boom(L.clone().add(Z(Ie(-.3,.3),D*.3,Ie(-.3,.3))),2.4,Z(0,1.5,0));u.hit(L,.8,Z(0,1.5,0)),Lt.fall(L,Math.random()*.3)},shipEnd(L){H(L.p.clone().setY(0),3,1.3),S(3e3,60),r.fury=1,r.boss=r.score+12e3,M("\u05E1\u05E4\u05D9\u05E0\u05EA \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4! +3000"),Lt.good()}});let gt=()=>{if(!(!r.on||r.fury<1||r.rage>0)){r.rage=12,r.fury=0,r.hp=100,Lt.howl(),M("\u05D6\u05E2\u05DD!"),H(Z(r.head.x,r.alt,r.head.z),2.8,1.5);for(let L=s.L.length-1;L>=0;L--)s.L[L].p.distanceTo(r.head)<2.6&&s.smash(L,s.L[L].p.clone(),s.L[L].p.clone().sub(r.head).normalize().multiplyScalar(4),K,null)}},Tt=()=>{r.ground&&(r.vy=3.1,r.ground=!1,Lt.woosh(r.head))},Dt=[0,1].map(L=>{let D=Oe.xr.getControllerGrip(L);return D.addEventListener("connected",tt=>{D.userData.side=tt.data.handedness,D.userData.src=tt.data}),D.addEventListener("disconnected",()=>{D.userData.side=null,D.userData.src=null}),Ee.add(D),D}),dt={},bt={yaw:0,pitch:-.12,punch:[0,0],on:!1,gT:0};addEventListener("mousemove",L=>{bt.on&&document.pointerLockElement&&(bt.yaw-=L.movementX*.0022,bt.pitch=Yt(bt.pitch-L.movementY*.0022,-1.3,1.2))});let Ne=L=>{if(bt.on){if(t.L[L].craft)return se(t.L[L],Z(0,.1,-1).applyQuaternion(ee).multiplyScalar(6));if(n.held[L])return Zt(t.L[L],Z(0,.12,-1).applyQuaternion(ee).multiplyScalar(5.5));bt.punch[L]<=0&&(bt.punch[L]=1)}};Oe.domElement.addEventListener("mousedown",L=>{bt.on&&!document.pointerLockElement&&Oe.domElement.requestPointerLock?.()?.catch?.(()=>{}),Ne(L.button===2?1:0)}),addEventListener("contextmenu",L=>L.preventDefault()),addEventListener("keydown",L=>{if(dt[L.code]=!0,L.code==="KeyQ"&&bt.on&&gt(),L.code==="KeyE"&&bt.on){let D=n.held[1]||t.L[1].craft?0:1,tt=s.grab(Nt.set(0,0,-.9).applyQuaternion(ee).add(r.head),1);if(tt)return Ft(t.L[D],tt);let st=n.find(Z(0,-.75,-.7).applyEuler(new Mn(0,bt.yaw,0)).add(r.head),.8);st&&!n.held[D]&&ge(t.L[D],st)}}),addEventListener("keyup",L=>{dt[L.code]=!1}),addEventListener("blur",()=>{for(let L in dt)dt[L]=!1});let Ft=(L,D)=>{L.craft=D,D.hq=L.quat.clone().invert().multiply(D.g.quaternion),Lt.crunch(L.pos),_(L,1,120),U("catch"),M(D.kind==="heli"?"\u05EA\u05E4\u05E1\u05EA \u05DE\u05E1\u05D5\u05E7!":"\u05EA\u05E4\u05E1\u05EA \u05DE\u05D8\u05D5\u05E1!")},se=(L,D)=>{let tt=L.craft;L.craft=null,s.hurl(tt,D),Lt.woosh(L.pos)},ge=(L,D)=>{n.held[L.left?0:1]=D,(D.st==="drive"||D.st==="still")&&D.q.setFromAxisAngle(Z(0,1,0),D.a),D.st="held",D.hq=L.quat.clone().invert().multiply(D.q),D.hurt=Math.max(D.hurt,.12),Lt.crunch(L.pos,.5),_(L,.7,60)},Zt=(L,D)=>{let tt=L.left?0:1,st=n.held[tt];st&&(n.held[tt]=null,n.fling(st,D),st.thrown=D.length()>1.2,st.thrown&&Lt.woosh(L.pos))},He=new Mn,ee=new xe,vn=new xe,Nt=Z(),hn=Z(),Te=Z(),nn=Z(),Pe=Z(),un=Z(),k=Z(),Qe=Z(),oe=Z(),re=Z(),ut=Z(),ye=0,Ot=0,Bt=0,N=0,w=0,X=0,ot=!1,it=0,ft=1,ct=null,j=0,nt=Z(),pt=0,Et=0,O={},et=new URLSearchParams(location.search).has("fps"),at=()=>{Ee.updateMatrixWorld(!0),r.head.copy(Ci.position).applyMatrix4(Ee.matrixWorld),ee.copy(Ee.quaternion).multiply(Ci.quaternion)},ht=(L,D)=>Math.abs(L)<xn+.3&&Math.abs(D)<_n+.3&&!u.solid(re.set(L,r.alt+.52,D),.2,Math.floor((r.alt+.02)/.24)+2)&&!u.solid(re.set(L,r.alt+1,D),.2,Math.floor((r.alt+.02)/.24)+2),xt=L=>{at(),Nt.copy(r.head),Ee.rotation.y+=L,at(),Ee.position.x+=Nt.x-r.head.x,Ee.position.z+=Nt.z-r.head.z;for(let D of t.L)D.hist.length=0};function yt(L){let D=Yt((L-Ot)/1e3||.014,.001,.05),tt=L-Ot;Ot=L,ye+=D,g=0;let st=Oe.xr.isPresenting;if(st&&tt<200){if(Bt=Zn(Bt,tt,.01),Bt>15.2&&ye>6&&N<2){N++,Bt=13;for(let V of t.L)V.hair.geometry.setDrawRange(0,Math.floor(V.hair.geometry.index.count/3*.65/2**N)*3)}w++,(X+=tt)>1e3&&(r.fps=Math.round(w/X*1e3),w=X=0,et&&M(r.fps+" / "+N))}let lt=0,zt=0,we=0;if(st){for(let V of Dt){let Rt=V.userData.src?.gamepad?.axes;if(!Rt)continue;let le=Rt[2]||0,De=Rt[3]||0;V.userData.side==="left"?(lt=le,zt=De):we=le}Math.abs(we)>.6?ot||(xt(-Math.sign(we)*Math.PI/6),ot=!0):Math.abs(we)<.3&&(ot=!1)}else Ci.position.set(0,Pu,0),Ci.rotation.set(bt.pitch,0,0),Ee.rotation.y=bt.yaw,lt=(dt.KeyD||dt.ArrowRight?1:0)-(dt.KeyA||dt.ArrowLeft?1:0),zt=(dt.KeyS||dt.ArrowDown?1:0)-(dt.KeyW||dt.ArrowUp?1:0);for(let V of st?Dt:[]){let Rt=V.userData.src?.gamepad?.buttons;if(!Rt)continue;let le=V.userData.side,De=!!Rt[4]?.pressed,We=!!Rt[5]?.pressed;De&&!O[le+"a"]&&Tt(),We&&!O[le+"b"]&&gt(),O[le+"a"]=De,O[le+"b"]=We}{at();let V=!1;if(!st&&dt.Space&&(Nt.set(0,0,-1).applyAxisAngle(Z(0,1,0),bt.yaw).multiplyScalar(.42).add(r.head).setY(r.alt+.6),u.solid(Nt,.1)?(V=!0,r.vy=1.5):Tt()),ct)r.vy=0,j=r.alt,r.ground=!1;else{let Rt=u.top(r.head.x,r.head.z,r.alt+.55);if(r.alt<.3&&Rt<=.5&&(Rt=0),r.alt>Rt+.012||r.vy>0){if(V||(r.vy-=4.8*D),r.alt+=r.vy*D,j=Math.max(j,r.alt),r.ground=!1,r.vy<=0&&r.alt<=Rt){let le=j-Rt,De=-r.vy;if(r.alt=Rt,r.vy=0,r.ground=!0,nt.set(0,0,0),le>.55){let We=Z(r.head.x,Rt,r.head.z);H(We,Yt(.6+le*.55,.7,2.6),Yt(.5+le*.3,.6,1.5)),Rt>0&&le>.9&&u.hit(We,.5,Z(0,1,0)),le>1.5&&(U("slam"),S(200),M("\u05E0\u05D7\u05D9\u05EA\u05D4!"))}else De>.5&&Lt.step(Z(r.head.x,Rt,r.head.z));j=Rt}}else r.alt=Math.min(Rt,r.alt+D*3.2),r.alt>Rt&&(r.alt=Rt),r.ground=!0,r.vy=0,j=r.alt,Rt>2.1&&U("roof")}Ee.position.y=Zo+r.alt,ct&&(lt=zt=0)}at(),Te.set(0,0,-1).applyQuaternion(ee);let Ve=Math.atan2(-Te.x,-Te.z),xs=Math.hypot(lt,zt);Qe.set(0,0,0),xs>.15&&Qe.set(lt,0,zt).multiplyScalar(Math.min(1,xs)/xs*(r.rage>0?2.1:1.6)).applyAxisAngle(Z(0,1,0),Ve),!r.ground&&!ct&&Qe.add(nt),k.lerp(Qe,1-Math.exp(-D*9));let _s=Ee.position.x,Jo=Ee.position.z;if(k.lengthSq()>1e-4){let V=r.head.x,Rt=r.head.z,le=!ht(V,Rt),De=V+k.x*D,We=Rt+k.z*D;(ht(De,Rt)||le)&&(Ee.position.x+=k.x*D),(ht(Ee.position.x-_s+V,We)||le)&&(Ee.position.z+=k.z*D)}at(),ht(r.head.x,r.head.z)?oe.copy(r.head):oe.lengthSq()&&oe.distanceTo(r.head)<.6&&(Ee.position.x+=(oe.x-r.head.x)*.3,Ee.position.z+=(oe.z-r.head.z)*.3,at()),ut.set(Ee.position.x-_s,0,Ee.position.z-Jo);let Ks=ut.length()/D;if(r.ground&&(it+=ut.length()),v=Zn(v,st?Yt((Ks+Math.abs(r.vy)*.7)/1.6)*.7:0,1-Math.exp(-D*6)),re.set(r.head.x,r.alt+.1,r.head.z),it>.62&&(it=0,Lt.step(re,.8),y(.18,25),e.dust(re.clone().add(Z(Ie(-.15,.15),0,Ie(-.15,.15))),.45)),(Ks>.15||ye<1)&&r.alt<.15){for(let V of n.cars)!V.gone&&V.st!=="held"&&V.st!=="sky"&&V.hurt<.95&&Math.hypot(V.p.x-r.head.x,V.p.z-r.head.z)<.24&&V.p.y<.2&&n.step(V)&&(Lt.crunch(V.p),e.burst(V.p,Z(0,.5,0),["#26282a","#9aa0a2"],14,.5),y(.6,70),I(V,50));for(let V of n.woods)V.st==="still"&&Math.hypot(V.p.x-r.head.x,V.p.z-r.head.z)<.24&&(V.st="loose",V.v.set(ut.x/D,.5,ut.z/D),V.w.set(ut.z,0,-ut.x).normalize().multiplyScalar(3),V.q.setFromAxisAngle(Z(0,1,0),V.a),S(5));u.solid(re,.2)&&(u.hit(re,.22,Z(ut.x/D,.6,ut.z/D).multiplyScalar(.6)),Lt.wall(re,.4))}nn.set(0,1,0).applyQuaternion(ee),Te.set(0,0,-1).applyQuaternion(ee),Lt.ears(r.head,Te,nn),i.update(ye,r.head);{let V=1;for(let Rt=1;Rt<7;Rt++)if(u.solid(Nt.copy(r.head).addScaledVector(i.sun,Rt*.45))){V=.16;break}ft=Zn(ft,V,1-Math.exp(-D*5)),i.light.intensity=5.2*ft}for(let V of t.L){V.rest-=D;let Rt=V.left?0:1,le=n.held[Rt],De=!1;if(st){let ne=Dt.find(de=>de.userData.side===(V.left?"left":"right"));if(V.on=!!ne?.visible,V.on){ne.updateMatrixWorld(),V.pos.setFromMatrixPosition(ne.matrixWorld),V.quat.setFromRotationMatrix(ne.matrixWorld).multiply(V.left?mc.left:mc.right);let de=ne.userData.src?.gamepad?.buttons,yn=Math.max(de?.[1]?.value||0,de?.[0]?.value||0);De=yn>.5,V.want=le?.55:Math.max(.35,yn),!le&&V.vel.length()>1.4&&(V.want=1)}}else{V.on=bt.on;let ne=bt.punch[Rt];ne>0&&(bt.punch[Rt]=ne-D*3.4);let de=ne>0?Math.sin(Yt(1-ne)**.62*Math.PI):0;if(un.set(V.side*.3,-.36+Math.sin(ye*1.6+Rt)*.008,-.5),hn.set(V.side*.04,-.04,-1),ne>.55){let yn=1.5;for(let Ji of[...s.L.map(gi=>gi.p),...o.visible?[o.position]:[]]){Pe.copy(Ji).sub(r.head);let gi=Pe.length();gi<yn&&Pe.normalize().dot(Te)>.72&&(yn=gi,bt.goal=Pe.clone().multiplyScalar(Math.min(gi+.12,1.35)).applyQuaternion(ee.clone().invert()),bt.gT=.35)}}(bt.gT-=D)>0&&bt.goal&&hn.copy(bt.goal),Pe.copy(un).lerp(hn,de),V.pos.copy(Pe).applyQuaternion(ee).add(r.head),He.set(.12+de*.1,V.side*.2+V.side*de*.1,V.side*-1+V.side*de*.6),V.quat.copy(ee).multiply(vn.setFromEuler(He)),V.want=le?.5:1,De=!!le}t.update(V,D,r.head,ee),V.vel.x-=ut.x/D,V.vel.z-=ut.z/D;let We=V.vel.length();if(V.craft){let ne=V.craft;ne.p.copy(Z(0,-.09,-.1).applyQuaternion(V.quat).add(V.pos)),ne.g.position.copy(ne.p),ne.g.quaternion.copy(V.quat).multiply(ne.hq),ne.g.userData.spin.rotateZ(D*9),ne.v.copy(V.vel),st||(De=!0),u.solid(ne.p,.12)&&We>1.1?(V.craft=null,Dn.remove(ne.g),K.crashed(ne),_(V,1,200)):De||se(V,V.vel.clone().multiplyScalar(1.9)),V.grab=De;continue}if(V.climb)if(!De||!u.solid(V.climb,.17))V.climb=null,ct===V&&(ct=t.L.find(ne=>ne.climb)||null,ct?ct.climb=ct.pos.clone():(r.vy=Yt(V.push.y*1.15,-1,3.4),nt.set(Yt(V.push.x,-1.6,1.6),0,Yt(V.push.z,-1.6,1.6))));else{if(ct===V){Nt.copy(V.climb).sub(V.pos).clampLength(0,.25),r.alt=Math.max(0,r.alt+Nt.y),Ee.position.y=Zo+r.alt;let ne=r.head.x,de=r.head.z;ht(ne+Nt.x,de+Nt.z)&&(Ee.position.x+=Nt.x,Ee.position.z+=Nt.z),V.push.lerp(Pe.copy(Nt).divideScalar(D),.3),at(),oe.copy(r.head)}V.grab=De;continue}if(le){le.p.copy(Z(0,-.07,-.06).applyQuaternion(V.quat).add(V.pos)),le.q.copy(V.quat).multiply(le.hq),le.p.sub(Z(0,.045,0).applyQuaternion(le.q)),De||Zt(V,V.vel.clone().multiplyScalar(1.9)),V.grab=De;continue}if(De&&(!V.grab||!r.ground)&&st){let ne=!V.grab&&s.grab(V.pos,.34);if(ne){Ft(V,ne),V.grab=!0;continue}let de=u.solid(V.pos,.13),yn=V.grab||ct&&de?null:n.find(V.pos,de?.26:.3)||V.pos.y<(de?.5:.75)&&n.find(Nt.copy(V.pos).setY(.06),.36);if(de&&!yn){V.climb=V.pos.clone(),V.push=Z(),ct=V,V.grab=!0,r.ground=!1,Lt.crunch(V.pos,.35),_(V,.5,50),e.dust(V.pos.clone(),.35);continue}if(yn){ge(V,yn),V.grab=!0;continue}}if(V.grab=De,!V.on||We<.9)continue;V.rest<=0&&We>1&&a.strike(V.knuckle,1)&&(V.rest=.3,_(V,1,160)),V.rest<=0&&V.vel.y<-1.7&&V.knuckle.y<r.alt+.17&&r.on&&(V.rest=.35,H(Z(V.knuckle.x,r.alt,V.knuckle.z),r.rage>0?1.7:.95,.8));let Nn=n.find(V.knuckle,.19);Nn&&V.rest<.05&&(n.fling(Nn,V.vel.clone().multiplyScalar(1.15).add(Z(0,.9,0))),Nn.hurt=Math.max(Nn.hurt,.45),Nn.dud=!1,Lt.crunch(Nn.p),e.burst(V.knuckle,V.vel,["#26282a","#9aa0a2"],16,.7),_(V,.9,80),I(Nn,60),V.rest=.12);let jn=n.find(V.knuckle,.3,n.woods);if(jn&&jn.st==="still"&&(jn.st="loose",jn.q.setFromAxisAngle(Z(0,1,0),jn.a),jn.v.copy(V.vel).multiplyScalar(.7).add(Z(0,.6,0)),jn.w.set(V.vel.z,0,-V.vel.x).normalize().multiplyScalar(5),S(5)),V.rest<=0&&We>(ct?2.8:1.05))for(let ne of[.5,1]){Nt.copy(V.last).lerp(V.knuckle,ne);let de=u.solid(Nt,.06);if(de){let yn=r.head.x<de.x||r.head.x>de.x+de.nx*.41333,Ji=r.head.z<de.z||r.head.z>de.z+de.nz*.41333;if((!yn&&!Ji?We:Math.max(yn?Math.abs(V.vel.x):0,Ji?Math.abs(V.vel.z):0))<(ct?2.4:.95))break;u.hit(Nt.addScaledVector(V.vel,.05/We),Yt(.12+We*.05,.17,.36)*(r.rage>0?1.7:1),V.vel.clone().clampLength(0,4).multiplyScalar(.7))&&(V.rest=.1,Lt.wall(V.knuckle,Yt(We*.3,.5,1.1)),e.burst(V.knuckle,V.vel.clone().multiplyScalar(-.2),["#9a8d7c","#6d4a3c","#b9c4c8"],12,.6),_(V,1,110));break}}}for(let V of n.cars)if(V.st==="loose"&&!V.gone&&V.v.lengthSq()>1){for(let Rt=s.L.length-1;Rt>=0;Rt--)if(s.L[Rt].p.distanceTo(V.p)<.36){V.gone=!0,I(V,50),C(V.p.clone(),1),s.smash(Rt,s.L[Rt].p.clone(),V.v.clone(),K,null),S(200),M("\u05D1\u05D5\u05DC!"),U("bull");break}}for(let V of n.cars)V.st==="loose"&&V.thrown&&!V.gone&&a.strike(V.p,1)&&(V.gone=!0,I(V,50));{Nt.set(-Math.sin(Ve)*.14,-.36,-Math.cos(Ve)*.14).add(r.head);let V=t.L.filter(Rt=>Rt.on&&Rt.pos.distanceTo(Nt)<.27&&Rt.vel.length()>.45);pt=Math.max(0,pt-D),V.length&&pt<=0&&st&&!t.L.some(Rt=>Rt.craft||Rt.climb||n.held[Rt.left?0:1])&&(pt=.16,Et++,r.bt=1.1,Lt.chest(),_(V[0],.7,50),Et>=4&&r.fury>=1&&(Et=0,gt())),(r.bt=(r.bt||0)-D)<0&&(Et=0)}for(let V=F.length-1;V>=0;V--)if((F[V][1]-=D)<0){let Rt=F[V][0];F.splice(V,1),Rt.gone||(n.held[0]===Rt&&(n.held[0]=null),n.held[1]===Rt&&(n.held[1]=null),G(Rt))}if(r.lock>0&&(r.lock-=D),o.visible&&(Nt.set(Math.sin(Ve)*-.82,r.head.y-.18,Math.cos(Ve)*-.82).add(rt.set(r.head.x,0,r.head.z)),(!r.set||o.position.distanceTo(Nt)>.55)&&(r.set=Nt.clone()),o.position.lerp(r.set,1-Math.exp(-D*6)),o.lookAt(r.head.x,o.position.y+.05,r.head.z),!(r.lock>0))){for(let V of t.L)if(V.on&&V.vel.length()>.8&&o.worldToLocal(Pe.copy(V.knuckle))&&Math.abs(Pe.x)<.42&&Math.abs(Pe.y)<.3&&Math.abs(Pe.z)<.13){Lt.smash(V.knuckle,.5),e.burst(V.knuckle,V.vel,["#f0e2c6","#3a2c25","#7a4a34"],30,.8),_(V,1,120),mt();break}}r.on&&(r.t+=D,r.chainT-=D,r.rage=Math.max(0,r.rage-D),!r.goal&&(r.pause=(r.pause||0)-D)<0&&P(),r.score>800&&(r.tankT-=D)<0&&(r.tankT=Ie(7,12),a.tanks.length<Math.min(4,1+Math.floor(r.level/2))&&a.tank(r.head)),!a.ship&&r.score>r.boss&&(a.raise(r.head),M("\u05E1\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8 \u05DE\u05EA\u05E7\u05E8\u05D1\u05EA!"),Lt.drum()),r.level=Math.floor(r.score/2500),r.wait-=D,r.wait<=0&&r.score>300&&(s.L.length<Math.min(4,1+Math.floor(r.level*.7))&&s.add(Math.random()<.5?"heli":"plane",r.level,r.head,Ve),r.wait=Ie(4,8)/(1+Math.min(r.level,9)*.12))),u.update(D),n.update(D,r.head,W),a.update(D,r.head,r.on),s.update(D,ye,r.head,t.L,K),r.on&&r.hp<=0?(r.hp=0,c(),It()):r.on&&(r.due=(r.due||0)-D)<0&&(r.due=.15,c()),e.update(D,r.head),l.visible=r.on,Nt.set(-Math.sin(Ve)*.8,0,-Math.cos(Ve)*.8).add(r.head),Nt.y=r.head.y-.47,l.position.lerp(Nt,l.position.distanceTo(Nt)>1?1:1-Math.exp(-D*9)),l.lookAt(r.head),p-=D,h.visible=p>0,h.visible&&(Nt.copy(Te).setY(0).normalize().multiplyScalar(1.9).add(r.head),Nt.y+=.5,h.position.lerp(Nt,p>1.7?1:.12),h.lookAt(r.head),h.material.opacity=Yt(p*2)),x=Math.max(0,x-D*1.8),f.visible=x>0||v>.02,f.material.uniforms.a.value=x*.8,f.material.uniforms.w.value=v,f.position.copy(r.head),(r.sh=(r.sh||0)-D)<0&&i.dirty&&(r.sh=.12,i.shade()),Oe.render(Dn,Ci)}m(),c(),Oe.setAnimationLoop(yt),Ln("say").textContent="\u05D0\u05EA\u05D4 \u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05E2\u05E0\u05E7\u05D9\u05EA \u05D1\u05E2\u05D9\u05E8 \u05E6\u05E4\u05D5\u05E4\u05D4. \u05D4\u05D5\u05E8\u05E1\u05D9\u05DD \u05D1\u05EA\u05D9\u05DD, \u05DE\u05D5\u05E2\u05DB\u05D9\u05DD \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA, \u05D5\u05DE\u05E4\u05D9\u05DC\u05D9\u05DD \u05DE\u05D8\u05D5\u05E1\u05D9\u05DD, \u05D8\u05E0\u05E7\u05D9\u05DD \u05D5\u05E1\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8.",Ln("how").textContent="\u05D1\u05DE\u05D7\u05E9\u05D1: W A S D \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD, \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DE\u05E1\u05EA\u05DB\u05DC, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05E9\u05DE\u05D0\u05DC\u05D9\u05EA \u05D5\u05D9\u05DE\u05E0\u05D9\u05EA \u05D4\u05DF \u05D4\u05D0\u05D2\u05E8\u05D5\u05E4\u05D9\u05DD, E \u05EA\u05D5\u05E4\u05E1 \u05DE\u05DB\u05D5\u05E0\u05D9\u05EA \u05D0\u05D5 \u05DE\u05D8\u05D5\u05E1 \u05D5\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D6\u05D5\u05E8\u05E7\u05EA, \u05E8\u05D5\u05D5\u05D7 \u05E7\u05D5\u05E4\u05E5 \u05D5\u05DE\u05D8\u05E4\u05E1, Q \u05D6\u05E2\u05DD.",Ln("pc").disabled=!1,Ln("pc").onclick=()=>{Lt.start(),bt.on=!0,Ln("page").hidden=!0,Ln("page").style.display="none",Oe.domElement.requestPointerLock?.()?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(Ln("vr").hidden=!1,Ln("vr").disabled=!1,Ln("vr").onclick=async()=>{Lt.start();let L=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor"]});Ln("page").style.display="none",bt.on=!1,L.addEventListener("end",()=>{Ln("page").style.display=""});try{L.supportedFrameRates?.includes(72)&&await L.updateTargetFrameRate(72)}catch{}await Oe.xr.setSession(L)}),window.kong={tick:yt,G:r,H:t,F:s,S:n,T:u,fx:e,r:Oe,cam:Ci,rig:Ee,scene:Dn,pc:bt,keys:dt,W:i,A:a,start:mt,ev:K,sign:o,take:ge,toss:Zt,seize:Ft,fly:se,roar:gt,jump:Tt,shock:H,burn:B,nextTask:P,info:()=>({climber:ct,peak:j})}})().catch(i=>{Ln("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
